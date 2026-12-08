import { useSyncExternalStore } from 'react'
import type { QuoteRequest } from './types'

/** Estado local del usuario. Se guarda solo en este navegador (localStorage). */
export interface AppState {
  readonly saved: readonly string[]
  readonly discarded: readonly string[]
  readonly quotes: readonly QuoteRequest[]
}

const STORAGE_KEY = 'paymex:v1'
const EMPTY: AppState = { saved: [], discarded: [], quotes: [] }

const isStringArray = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string')

function isQuote(v: unknown): v is QuoteRequest {
  if (typeof v !== 'object' || v === null) return false
  const q = v as Record<string, unknown>
  return (
    typeof q.id === 'string' &&
    typeof q.productId === 'string' &&
    typeof q.supplierId === 'string' &&
    typeof q.quantity === 'number' &&
    typeof q.notes === 'string' &&
    typeof q.createdAt === 'string'
  )
}

export function parseState(raw: string | null): AppState {
  if (!raw) return EMPTY
  try {
    const data: unknown = JSON.parse(raw)
    if (typeof data !== 'object' || data === null) return EMPTY
    const d = data as Record<string, unknown>
    return {
      saved: isStringArray(d.saved) ? d.saved : [],
      discarded: isStringArray(d.discarded) ? d.discarded : [],
      quotes: Array.isArray(d.quotes) ? d.quotes.filter(isQuote) : [],
    }
  } catch {
    // Datos corruptos: se descartan y se inicia con estado vacío.
    return EMPTY
  }
}

function load(): AppState {
  try {
    return parseState(window.localStorage.getItem(STORAGE_KEY))
  } catch {
    return EMPTY
  }
}

let state: AppState = typeof window === 'undefined' ? EMPTY : load()
const listeners = new Set<() => void>()

function setState(next: AppState): void {
  state = next
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Almacenamiento lleno o bloqueado: el estado sigue vivo en memoria.
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, () => state, () => EMPTY)
}

const without = (list: readonly string[], id: string): string[] => list.filter((x) => x !== id)

export const actions = {
  save(id: string): void {
    setState({ ...state, saved: [...without(state.saved, id), id], discarded: without(state.discarded, id) })
  },
  discard(id: string): void {
    setState({ ...state, discarded: [...without(state.discarded, id), id], saved: without(state.saved, id) })
  },
  unsave(id: string): void {
    setState({ ...state, saved: without(state.saved, id) })
  },
  resetRadar(): void {
    setState({ ...state, discarded: [] })
  },
  addQuote(quote: Omit<QuoteRequest, 'id' | 'createdAt'>): QuoteRequest {
    const created: QuoteRequest = {
      ...quote,
      id: `COT-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
    }
    setState({ ...state, quotes: [created, ...state.quotes] })
    return created
  },
  removeQuote(id: string): void {
    setState({ ...state, quotes: state.quotes.filter((q) => q.id !== id) })
  },
}
