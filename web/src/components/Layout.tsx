import { useState } from 'react'
import type { ReactNode } from 'react'
import type { Route } from '../lib/router'
import { useAppState } from '../lib/store'
import { Logo } from './Logo'

interface NavItem {
  readonly href: string
  readonly label: string
  readonly match: readonly Route['name'][]
}

const NAV: readonly NavItem[] = [
  { href: '#/', label: 'Inicio', match: ['home'] },
  { href: '#/radar', label: 'Radar', match: ['radar', 'product'] },
  { href: '#/comparar', label: 'Comparar', match: ['compare'] },
  { href: '#/operaciones', label: 'Operaciones', match: ['operations'] },
  { href: '#/agentes', label: 'Centro de agentes', match: ['agents'] },
  { href: '#/inversionistas', label: 'Inversionistas', match: ['investors'] },
]

export function Layout({ route, children }: { readonly route: Route; readonly children: ReactNode }) {
  const { saved, quotes } = useAppState()
  const [open, setOpen] = useState(false)

  const badgeFor = (href: string): number | null => {
    if (href === '#/comparar') return saved.length || null
    if (href === '#/operaciones') return quotes.length || null
    return null
  }

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#/" onClick={() => setOpen(false)}>
          <Logo className="brand-logo" title="" />
          <span>
            Pay Mex
            <small>con tecnología Kiilonova</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          Menú
        </button>
        <nav id="main-nav" className={open ? 'nav open' : 'nav'} aria-label="Principal">
          {NAV.map((item) => {
            const active = item.match.includes(route.name)
            const count = badgeFor(item.href)
            return (
              <a
                key={item.href}
                href={item.href}
                className={active ? 'active' : undefined}
                aria-current={active ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
                {count !== null && <span className="count">{count}</span>}
              </a>
            )
          })}
        </nav>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <div className="footer-brand">
          <Logo className="footer-logo" title="" />
          <div>
            <strong>PAY MEX</strong>
            <p>Encontramos la oportunidad. Encontramos el abastecimiento. Conectamos el comercio.</p>
          </div>
        </div>
        <p className="muted small">
          Prototipo para inversionistas. Datos de demostración. No prometemos ganancias: construimos herramientas para
          decidir con más información y control.
        </p>
      </footer>
    </div>
  )
}
