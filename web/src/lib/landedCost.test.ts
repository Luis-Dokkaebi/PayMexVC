import { describe, expect, test } from 'vitest'
import {
  CUSTOMS_CLEARANCE_DAYS,
  LOCAL_DELIVERY_DAYS,
  calculateLandedCost,
  estimateArrival,
} from './landedCost'

describe('calculateLandedCost', () => {
  const base = {
    fobUnitUsd: 2,
    quantity: 1000,
    freightUnitUsd: 0.5,
    igiRate: 0.2,
    fxMxnPerUsd: 20,
    insuranceRate: 0,
    brokerFeeMxn: 1000,
    localFreightMxn: 1000,
  }

  test('computes customs value, duties and unit cost', () => {
    const r = calculateLandedCost(base)
    expect(r.merchandiseMxn).toBe(40_000)
    expect(r.freightMxn).toBe(10_000)
    expect(r.customsValueMxn).toBe(50_000)
    expect(r.igiMxn).toBe(10_000)
    expect(r.dtaMxn).toBe(400)
    expect(r.ivaMxn).toBe(9664)
    expect(r.totalMxn).toBe(62_400)
    expect(r.cashOutlayMxn).toBe(72_064)
    expect(r.unitMxn).toBe(62.4)
  })

  test('applies insurance over merchandise plus freight', () => {
    const r = calculateLandedCost({ ...base, insuranceRate: 0.01 })
    expect(r.insuranceMxn).toBe(500)
    expect(r.customsValueMxn).toBe(50_500)
  })

  test('uses defaults when optional costs are omitted', () => {
    const r = calculateLandedCost({ fobUnitUsd: 1, quantity: 100, freightUnitUsd: 0, igiRate: 0, fxMxnPerUsd: 10 })
    expect(r.brokerFeeMxn).toBeGreaterThan(0)
    expect(r.localFreightMxn).toBeGreaterThan(0)
  })

  test('throws when quantity is zero', () => {
    expect(() => calculateLandedCost({ ...base, quantity: 0 })).toThrow(RangeError)
  })

  test('throws when freight is negative', () => {
    expect(() => calculateLandedCost({ ...base, freightUnitUsd: -1 })).toThrow(RangeError)
  })
})

describe('estimateArrival', () => {
  test('adds production, transit, customs and local delivery days', () => {
    const from = new Date('2026-01-01T00:00:00Z')
    const r = estimateArrival(10, 30, from)
    const expected = 10 + 30 + CUSTOMS_CLEARANCE_DAYS + LOCAL_DELIVERY_DAYS
    expect(r.totalDays).toBe(expected)
    expect(r.arrivalDate.getTime() - from.getTime()).toBe(expected * 86_400_000)
  })

  test('rejects negative durations', () => {
    expect(() => estimateArrival(-1, 5)).toThrow(RangeError)
  })
})
