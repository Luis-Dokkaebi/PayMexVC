import { DEFAULT_FX_MXN_PER_USD, calculateLandedCost, estimateArrival } from './landedCost'
import type { ArrivalEstimate, LandedCostBreakdown } from './landedCost'
import { decideParticipation, simulateScenarios } from './scenario'
import type { DecisionResult, ScenarioResult } from './scenario'
import type { Product, Supplier } from './types'

export const MIN_ACCEPTABLE_QUALITY = 75

export interface ProductAnalysis {
  readonly supplier: Supplier
  readonly quantity: number
  readonly landed: LandedCostBreakdown
  readonly arrival: ArrivalEstimate
  readonly scenarios: readonly ScenarioResult[]
  readonly decision: DecisionResult
  readonly unitMarginPct: number
}

/** Proveedor sugerido: el más barato entre los que cumplen calidad mínima. */
export function recommendSupplier(product: Product): Supplier {
  const qualified = product.suppliers.filter((s) => s.qualityScore >= MIN_ACCEPTABLE_QUALITY)
  const pool = qualified.length > 0 ? qualified : product.suppliers
  return [...pool].sort((a, b) => a.fobUnitUsd - b.fobUnitUsd)[0]
}

export interface AnalysisOptions {
  readonly supplierId?: string
  readonly quantity?: number
  readonly fxMxnPerUsd?: number
}

export function analyzeProduct(product: Product, options: AnalysisOptions = {}): ProductAnalysis {
  const supplier =
    product.suppliers.find((s) => s.id === options.supplierId) ?? recommendSupplier(product)
  const quantity = options.quantity ?? supplier.moq
  const landed = calculateLandedCost({
    fobUnitUsd: supplier.fobUnitUsd,
    quantity,
    freightUnitUsd: product.freightUnitUsd,
    igiRate: product.igiPct,
    fxMxnPerUsd: options.fxMxnPerUsd ?? DEFAULT_FX_MXN_PER_USD,
  })
  const scenarios = simulateScenarios({
    unitLandedMxn: landed.unitMxn,
    retailPriceMxn: product.retailPriceMxn,
    quantity,
  })
  const [pessimistic, base] = scenarios
  const decision = decideParticipation({
    demandScore: product.demandScore,
    baseMarginPct: base.marginPct,
    pessimisticRoiPct: pessimistic.roiPct,
    riskCount: product.risks.length,
  })
  return {
    supplier,
    quantity,
    landed,
    arrival: estimateArrival(supplier.productionDays, product.transitDays),
    scenarios,
    decision,
    unitMarginPct: (product.retailPriceMxn - landed.unitMxn) / product.retailPriceMxn,
  }
}
