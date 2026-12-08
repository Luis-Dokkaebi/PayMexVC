import { describe, expect, test } from 'vitest'
import { decideParticipation, simulateScenario, simulateScenarios } from './scenario'

const input = { unitLandedMxn: 100, retailPriceMxn: 300, quantity: 100, channelFeeRate: 0 }

describe('simulateScenario', () => {
  test('sells all units at full price with no delay', () => {
    const r = simulateScenario('optimista', input, {
      sellThrough: 1,
      priceFactor: 1,
      delayDays: 0,
      liquidationFactor: 0,
    })
    expect(r.unitsSold).toBe(100)
    expect(r.revenueMxn).toBe(30_000)
    expect(r.costMxn).toBe(10_000)
    expect(r.profitMxn).toBe(20_000)
    expect(r.roiPct).toBe(2)
  })

  test('liquidates unsold units at a fraction of landed cost', () => {
    const r = simulateScenario('base', input, {
      sellThrough: 0.5,
      priceFactor: 1,
      delayDays: 0,
      liquidationFactor: 0.5,
    })
    expect(r.unitsSold).toBe(50)
    expect(r.unitsLiquidated).toBe(50)
    expect(r.revenueMxn).toBe(15_000 + 2_500)
  })

  test('delay cools the trend and reduces units sold', () => {
    const onTime = simulateScenario('base', input, { sellThrough: 1, priceFactor: 1, delayDays: 0, liquidationFactor: 0 })
    const late = simulateScenario('base', input, { sellThrough: 1, priceFactor: 1, delayDays: 75, liquidationFactor: 0 })
    expect(late.unitsSold).toBe(50)
    expect(late.profitMxn).toBeLessThan(onTime.profitMxn)
  })

  test('deducts channel fees from full-price revenue', () => {
    const r = simulateScenario('base', { ...input, channelFeeRate: 0.1 }, {
      sellThrough: 1,
      priceFactor: 1,
      delayDays: 0,
      liquidationFactor: 0,
    })
    expect(r.revenueMxn).toBe(27_000)
  })

  test('throws on non-positive quantity', () => {
    expect(() =>
      simulateScenario('base', { ...input, quantity: 0 }, { sellThrough: 1, priceFactor: 1, delayDays: 0, liquidationFactor: 0 }),
    ).toThrow(RangeError)
  })
})

describe('simulateScenarios', () => {
  test('returns ordered pessimistic, base and optimistic results', () => {
    const results = simulateScenarios(input)
    expect(results.map((r) => r.key)).toEqual(['pesimista', 'base', 'optimista'])
    expect(results[0].profitMxn).toBeLessThan(results[2].profitMxn)
  })
})

describe('decideParticipation', () => {
  test('recommends not participating when demand is weak', () => {
    const r = decideParticipation({ demandScore: 30, baseMarginPct: 0.5, pessimisticRoiPct: 0.2, riskCount: 1 })
    expect(r.decision).toBe('no-participar')
  })

  test('recommends not participating when base margin is thin', () => {
    const r = decideParticipation({ demandScore: 90, baseMarginPct: 0.05, pessimisticRoiPct: 0.1, riskCount: 1 })
    expect(r.decision).toBe('no-participar')
  })

  test('recommends participating when demand, margin and downside are strong', () => {
    const r = decideParticipation({ demandScore: 85, baseMarginPct: 0.4, pessimisticRoiPct: 0.05, riskCount: 2 })
    expect(r.decision).toBe('participar')
  })

  test('recommends a pilot batch in the middle ground', () => {
    const r = decideParticipation({ demandScore: 60, baseMarginPct: 0.2, pessimisticRoiPct: -0.1, riskCount: 4 })
    expect(r.decision).toBe('lote-piloto')
  })
})
