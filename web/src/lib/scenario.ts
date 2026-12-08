/**
 * Simulación de escenarios comerciales.
 *
 * Cada escenario combina: porcentaje vendido a precio completo, ajuste de precio,
 * retraso de llegada (una tendencia se enfría con el tiempo) y liquidación del
 * inventario sobrante. Resultado: ingreso, utilidad, margen y retorno.
 */

export const DEFAULT_CHANNEL_FEE_RATE = 0.15
/** Días de retraso en los que la demanda de una tendencia se pierde por completo. */
export const TREND_DECAY_DAYS = 150

export type ScenarioKey = 'pesimista' | 'base' | 'optimista'

export interface ScenarioAssumptions {
  readonly sellThrough: number
  readonly priceFactor: number
  readonly delayDays: number
  readonly liquidationFactor: number
}

export interface SimulationInput {
  readonly unitLandedMxn: number
  readonly retailPriceMxn: number
  readonly quantity: number
  readonly channelFeeRate?: number
}

export interface ScenarioResult {
  readonly key: ScenarioKey
  readonly unitsSold: number
  readonly unitsLiquidated: number
  readonly revenueMxn: number
  readonly costMxn: number
  readonly profitMxn: number
  readonly marginPct: number
  readonly roiPct: number
}

export const DEFAULT_SCENARIOS: Readonly<Record<ScenarioKey, ScenarioAssumptions>> = {
  pesimista: { sellThrough: 0.45, priceFactor: 0.85, delayDays: 30, liquidationFactor: 0.6 },
  base: { sellThrough: 0.75, priceFactor: 1, delayDays: 7, liquidationFactor: 0.8 },
  optimista: { sellThrough: 0.95, priceFactor: 1.05, delayDays: 0, liquidationFactor: 0.9 },
}

const clamp = (n: number, min: number, max: number): number => Math.min(max, Math.max(min, n))

export function simulateScenario(
  key: ScenarioKey,
  input: SimulationInput,
  assumptions: ScenarioAssumptions,
): ScenarioResult {
  if (input.quantity <= 0 || input.unitLandedMxn <= 0 || input.retailPriceMxn <= 0) {
    throw new RangeError('Cantidad, costo y precio deben ser mayores que cero')
  }
  const feeRate = input.channelFeeRate ?? DEFAULT_CHANNEL_FEE_RATE
  const decay = clamp(1 - assumptions.delayDays / TREND_DECAY_DAYS, 0, 1)
  const effectiveSellThrough = clamp(assumptions.sellThrough * decay, 0, 1)

  const unitsSold = Math.floor(input.quantity * effectiveSellThrough)
  const unitsLiquidated = input.quantity - unitsSold

  const fullPriceRevenue = unitsSold * input.retailPriceMxn * assumptions.priceFactor * (1 - feeRate)
  const liquidationRevenue = unitsLiquidated * input.unitLandedMxn * assumptions.liquidationFactor
  const revenueMxn = fullPriceRevenue + liquidationRevenue
  const costMxn = input.quantity * input.unitLandedMxn
  const profitMxn = revenueMxn - costMxn

  return {
    key,
    unitsSold,
    unitsLiquidated,
    revenueMxn: Math.round(revenueMxn),
    costMxn: Math.round(costMxn),
    profitMxn: Math.round(profitMxn),
    marginPct: revenueMxn > 0 ? profitMxn / revenueMxn : 0,
    roiPct: profitMxn / costMxn,
  }
}

export function simulateScenarios(
  input: SimulationInput,
  scenarios: Readonly<Record<ScenarioKey, ScenarioAssumptions>> = DEFAULT_SCENARIOS,
): readonly ScenarioResult[] {
  return (['pesimista', 'base', 'optimista'] as const).map((key) =>
    simulateScenario(key, input, scenarios[key]),
  )
}

export type Decision = 'participar' | 'lote-piloto' | 'no-participar'

export interface DecisionInput {
  readonly demandScore: number
  readonly baseMarginPct: number
  readonly pessimisticRoiPct: number
  readonly riskCount: number
}

export interface DecisionResult {
  readonly decision: Decision
  readonly reasons: readonly string[]
}

export const MIN_DEMAND_SCORE = 50
export const STRONG_DEMAND_SCORE = 70
export const MIN_BASE_MARGIN = 0.15
export const STRONG_BASE_MARGIN = 0.3
export const MAX_PESSIMISTIC_LOSS = -0.25
export const MAX_RISKS_FOR_FULL_ORDER = 3

/** Decide si conviene participar. "No participar" también es una buena decisión. */
export function decideParticipation(input: DecisionInput): DecisionResult {
  const blockers: string[] = []
  if (input.demandScore < MIN_DEMAND_SCORE) blockers.push('Señal de demanda insuficiente o inconsistente.')
  if (input.baseMarginPct < MIN_BASE_MARGIN) blockers.push('El margen del escenario base no cubre el riesgo.')
  if (input.pessimisticRoiPct < MAX_PESSIMISTIC_LOSS) blockers.push('La pérdida en escenario pesimista es demasiado alta.')
  if (blockers.length > 0) return { decision: 'no-participar', reasons: blockers }

  const strong =
    input.demandScore >= STRONG_DEMAND_SCORE &&
    input.baseMarginPct >= STRONG_BASE_MARGIN &&
    input.pessimisticRoiPct >= 0 &&
    input.riskCount <= MAX_RISKS_FOR_FULL_ORDER
  if (strong) {
    return {
      decision: 'participar',
      reasons: ['Demanda consistente.', 'Margen base sólido.', 'Sin pérdida en escenario pesimista.'],
    }
  }
  return {
    decision: 'lote-piloto',
    reasons: ['Oportunidad viable con incertidumbre: validar con un lote pequeño antes de escalar.'],
  }
}
