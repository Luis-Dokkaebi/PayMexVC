import { useSyncExternalStore } from 'react'

export type Route =
  | { readonly name: 'home' }
  | { readonly name: 'radar' }
  | { readonly name: 'product'; readonly id: string; readonly quote: boolean }
  | { readonly name: 'compare' }
  | { readonly name: 'agents' }
  | { readonly name: 'operations' }
  | { readonly name: 'investors' }
  | { readonly name: 'not-found' }

const SLUG = /^[a-z0-9-]{1,64}$/

export function parseRoute(hash: string): Route {
  const [rawPath, query = ''] = hash.replace(/^#/, '').split('?')
  const path = rawPath.replace(/\/+$/, '') || '/'
  const parts = path.split('/').filter(Boolean)
  if (parts.length === 0) return { name: 'home' }
  const [head, arg] = parts
  switch (head) {
    case 'radar':
      return { name: 'radar' }
    case 'producto':
      return arg && SLUG.test(arg) ? { name: 'product', id: arg, quote: query === 'cotizar' } : { name: 'not-found' }
    case 'comparar':
      return { name: 'compare' }
    case 'agentes':
      return { name: 'agents' }
    case 'operaciones':
      return { name: 'operations' }
    case 'inversionistas':
      return { name: 'investors' }
    default:
      return { name: 'not-found' }
  }
}

function subscribe(cb: () => void): () => void {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => '')
  return parseRoute(hash)
}

export function navigate(path: string): void {
  window.location.hash = path
}
