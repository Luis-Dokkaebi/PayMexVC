/**
 * Costo puesto en México (landed cost) — modelo de estimación.
 *
 * Valor en aduana = mercancía FOB + flete internacional + seguro.
 * IGI = arancel sobre valor en aduana.
 * DTA = derecho de trámite aduanero (8 al millar del valor en aduana).
 * IVA de importación = 16 % sobre (valor en aduana + IGI + DTA). Normalmente acreditable.
 *
 * Todas las cifras son estimaciones: no sustituyen la clasificación
 * arancelaria ni la cotización de un agente aduanal.
 */

export const DTA_RATE = 0.008
export const IVA_RATE = 0.16
export const DEFAULT_INSURANCE_RATE = 0.005
export const DEFAULT_BROKER_FEE_MXN = 4500
export const DEFAULT_LOCAL_FREIGHT_MXN = 3800
export const DEFAULT_FX_MXN_PER_USD = 18.5
export const CUSTOMS_CLEARANCE_DAYS = 4
export const LOCAL_DELIVERY_DAYS = 3

export interface LandedCostInput {
  readonly fobUnitUsd: number
  readonly quantity: number
  readonly freightUnitUsd: number
  readonly igiRate: number
  readonly fxMxnPerUsd: number
  readonly insuranceRate?: number
  readonly brokerFeeMxn?: number
  readonly localFreightMxn?: number
}

export interface LandedCostBreakdown {
  readonly merchandiseMxn: number
  readonly freightMxn: number
  readonly insuranceMxn: number
  readonly customsValueMxn: number
  readonly igiMxn: number
  readonly dtaMxn: number
  readonly ivaMxn: number
  readonly brokerFeeMxn: number
  readonly localFreightMxn: number
  /** Total sin IVA (IVA acreditable). */
  readonly totalMxn: number
  /** Desembolso total incluyendo IVA de importación. */
  readonly cashOutlayMxn: number
  readonly unitMxn: number
}

function assertPositive(value: number, field: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${field} debe ser un número mayor que cero`)
  }
}

function assertNonNegative(value: number, field: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${field} no puede ser negativo`)
  }
}

const round2 = (n: number): number => Math.round(n * 100) / 100

export function calculateLandedCost(input: LandedCostInput): LandedCostBreakdown {
  const insuranceRate = input.insuranceRate ?? DEFAULT_INSURANCE_RATE
  const brokerFeeMxn = input.brokerFeeMxn ?? DEFAULT_BROKER_FEE_MXN
  const localFreightMxn = input.localFreightMxn ?? DEFAULT_LOCAL_FREIGHT_MXN

  assertPositive(input.fobUnitUsd, 'Precio FOB')
  assertPositive(input.quantity, 'Cantidad')
  assertPositive(input.fxMxnPerUsd, 'Tipo de cambio')
  assertNonNegative(input.freightUnitUsd, 'Flete')
  assertNonNegative(input.igiRate, 'IGI')
  assertNonNegative(insuranceRate, 'Seguro')
  assertNonNegative(brokerFeeMxn, 'Honorarios del agente aduanal')
  assertNonNegative(localFreightMxn, 'Flete local')

  const fx = input.fxMxnPerUsd
  const merchandiseMxn = input.fobUnitUsd * input.quantity * fx
  const freightMxn = input.freightUnitUsd * input.quantity * fx
  const insuranceMxn = (merchandiseMxn + freightMxn) * insuranceRate
  const customsValueMxn = merchandiseMxn + freightMxn + insuranceMxn
  const igiMxn = customsValueMxn * input.igiRate
  const dtaMxn = customsValueMxn * DTA_RATE
  const ivaMxn = (customsValueMxn + igiMxn + dtaMxn) * IVA_RATE
  const totalMxn = customsValueMxn + igiMxn + dtaMxn + brokerFeeMxn + localFreightMxn

  return {
    merchandiseMxn: round2(merchandiseMxn),
    freightMxn: round2(freightMxn),
    insuranceMxn: round2(insuranceMxn),
    customsValueMxn: round2(customsValueMxn),
    igiMxn: round2(igiMxn),
    dtaMxn: round2(dtaMxn),
    ivaMxn: round2(ivaMxn),
    brokerFeeMxn: round2(brokerFeeMxn),
    localFreightMxn: round2(localFreightMxn),
    totalMxn: round2(totalMxn),
    cashOutlayMxn: round2(totalMxn + ivaMxn),
    unitMxn: round2(totalMxn / input.quantity),
  }
}

export interface ArrivalEstimate {
  readonly totalDays: number
  readonly arrivalDate: Date
}

export function estimateArrival(
  productionDays: number,
  transitDays: number,
  from: Date = new Date(),
): ArrivalEstimate {
  assertNonNegative(productionDays, 'Días de producción')
  assertNonNegative(transitDays, 'Días de tránsito')
  const totalDays = productionDays + transitDays + CUSTOMS_CLEARANCE_DAYS + LOCAL_DELIVERY_DAYS
  const arrivalDate = new Date(from.getTime() + totalDays * 86_400_000)
  return { totalDays, arrivalDate }
}
