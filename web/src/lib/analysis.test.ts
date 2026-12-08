import { describe, expect, test } from 'vitest'
import { AGENTS } from '../data/agents'
import { PRODUCTS, findProduct } from '../data/products'
import { analyzeProduct, recommendSupplier } from './analysis'
import { parseRoute } from './router'
import { parseState } from './store'

describe('recommendSupplier', () => {
  test('picks the cheapest supplier that meets minimum quality', () => {
    const product = findProduct('lampara-galaxia')!
    // Proveedor B es más barato pero no cumple calidad mínima (71).
    expect(recommendSupplier(product).id).toBe('sz-a')
  })
})

describe('analyzeProduct', () => {
  test('produces a decision for every demo product', () => {
    for (const product of PRODUCTS) {
      const a = analyzeProduct(product)
      expect(a.landed.unitMxn).toBeGreaterThan(0)
      expect(a.scenarios).toHaveLength(3)
      expect(['participar', 'lote-piloto', 'no-participar']).toContain(a.decision.decision)
    }
  })

  test('declining trend product is flagged as not worth participating', () => {
    const a = analyzeProduct(findProduct('licuadora-portatil')!)
    expect(a.decision.decision).toBe('no-participar')
  })

  test('respects explicit supplier and quantity', () => {
    const a = analyzeProduct(findProduct('lampara-galaxia')!, { supplierId: 'hk-c', quantity: 250 })
    expect(a.supplier.id).toBe('hk-c')
    expect(a.quantity).toBe(250)
  })
})

describe('agent architecture', () => {
  test('defines 33 specialised agents with unique ids', () => {
    expect(AGENTS).toHaveLength(33)
    expect(new Set(AGENTS.map((x) => x.id)).size).toBe(33)
  })
})

describe('parseRoute', () => {
  test('maps hashes to routes', () => {
    expect(parseRoute('')).toEqual({ name: 'home' })
    expect(parseRoute('#/radar')).toEqual({ name: 'radar' })
    expect(parseRoute('#/producto/termo-display')).toEqual({ name: 'product', id: 'termo-display', quote: false })
    expect(parseRoute('#/producto/termo-display?cotizar')).toEqual({ name: 'product', id: 'termo-display', quote: true })
    expect(parseRoute('#/producto/<script>')).toEqual({ name: 'not-found' })
    expect(parseRoute('#/nada')).toEqual({ name: 'not-found' })
  })
})

describe('parseState', () => {
  test('returns empty state for corrupt storage', () => {
    expect(parseState('{no-json')).toEqual({ saved: [], discarded: [], quotes: [] })
  })

  test('drops malformed entries', () => {
    const raw = JSON.stringify({ saved: ['a', 1], discarded: ['b'], quotes: [{ id: 'x' }] })
    expect(parseState(raw)).toEqual({ saved: [], discarded: ['b'], quotes: [] })
  })
})
