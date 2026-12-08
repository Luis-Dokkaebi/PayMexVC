import { useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { DecisionPill, DemoNotice, ProductGlyph, ScoreBar } from '../components/ui'
import { PRODUCTS } from '../data/products'
import { analyzeProduct } from '../lib/analysis'
import { fmtMxn, fmtPct } from '../lib/format'
import { navigate } from '../lib/router'
import { actions, useAppState } from '../lib/store'
import type { Product } from '../lib/types'

const SWIPE_THRESHOLD_PX = 110
const FLING_MS = 220

type Direction = 'left' | 'right'

function RadarCard({ product, onDecide }: { readonly product: Product; readonly onDecide: (d: Direction) => void }) {
  const analysis = analyzeProduct(product)
  const [dx, setDx] = useState(0)
  const [flying, setFlying] = useState<Direction | null>(null)
  const [dragging, setDragging] = useState(false)
  const start = useRef<number | null>(null)

  const finish = (dir: Direction) => {
    setFlying(dir)
    window.setTimeout(() => onDecide(dir), FLING_MS)
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return
    start.current = e.clientX
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (start.current !== null) setDx(e.clientX - start.current)
  }
  const onPointerUp = () => {
    if (start.current === null) return
    start.current = null
    setDragging(false)
    if (dx > SWIPE_THRESHOLD_PX) finish('right')
    else if (dx < -SWIPE_THRESHOLD_PX) finish('left')
    else setDx(0)
  }
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') finish('right')
    if (e.key === 'ArrowLeft') finish('left')
    if (e.key === 'Enter' && e.target === e.currentTarget) navigate(`/producto/${product.id}`)
  }

  const offset = flying === 'right' ? 600 : flying === 'left' ? -600 : dx
  const hint = offset > 40 ? 'save' : offset < -40 ? 'discard' : null
  const base = analysis.scenarios[1]

  return (
    <div
      className={`swipe-card${dragging ? ' dragging' : ''}`}
      style={{ transform: `translateX(${offset}px) rotate(${offset / 22}deg)`, opacity: flying ? 0 : 1 }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      tabIndex={0}
      aria-label={`${product.name}. Flecha derecha para guardar, izquierda para descartar, Enter para abrir expediente.`}
    >
      {hint && <span className={`swipe-stamp stamp-${hint}`}>{hint === 'save' ? 'Guardar' : 'Descartar'}</span>}
      <ProductGlyph product={product} size="lg" />
      <div className="swipe-body">
        <div className="row-between">
          <span className="chip">{product.category}</span>
          <DecisionPill decision={analysis.decision.decision} />
        </div>
        <h2>{product.name}</h2>
        <p className="muted small">Detectado en: {product.detectedIn}</p>
        <ScoreBar value={product.demandScore} label="Señal de demanda" />
        <dl className="kpis">
          <div>
            <dt>Costo puesto (unidad)</dt>
            <dd>{fmtMxn(analysis.landed.unitMxn)}</dd>
          </div>
          <div>
            <dt>Precio sugerido</dt>
            <dd>{fmtMxn(product.retailPriceMxn)}</dd>
          </div>
          <div>
            <dt>Margen base</dt>
            <dd>{fmtPct(base.marginPct)}</dd>
          </div>
          <div>
            <dt>Llegada estimada</dt>
            <dd>{analysis.arrival.totalDays} días</dd>
          </div>
        </dl>
        <p className="small">
          Origen probable: {product.origin.city}, {product.origin.country} · {product.signals.length} señales ·{' '}
          {product.suppliers.length} proveedores candidatos
        </p>
      </div>
      <div className="swipe-actions">
        <button className="btn btn-danger" onClick={() => finish('left')} aria-label="Descartar">
          Descartar
        </button>
        <a className="btn btn-ghost" href={`#/producto/${product.id}`}>
          Ver evidencia
        </a>
        <a className="btn btn-ghost" href={`#/producto/${product.id}?cotizar`} onClick={() => actions.save(product.id)}>
          Cotizar
        </a>
        <button className="btn btn-primary" onClick={() => finish('right')} aria-label="Guardar">
          Guardar
        </button>
      </div>
    </div>
  )
}

export function Radar() {
  const { saved, discarded } = useAppState()
  const queue = PRODUCTS.filter((p) => !saved.includes(p.id) && !discarded.includes(p.id))
  const current = queue[0]
  const savedProducts = PRODUCTS.filter((p) => saved.includes(p.id))

  const decide = (product: Product, dir: Direction) => {
    if (dir === 'right') actions.save(product.id)
    else actions.discard(product.id)
  }

  return (
    <div className="radar">
      <header className="page-head">
        <p className="eyebrow">Radar de oportunidades</p>
        <h1>Desliza para decidir.</h1>
        <p className="muted">
          Derecha guarda, izquierda descarta. Cada tarjeta resume demanda, costo puesto en México, margen y la
          recomendación del sistema.
        </p>
        <DemoNotice />
      </header>

      <div className="radar-grid">
        <div className="deck" aria-live="polite">
          {current ? (
            <>
              {queue[1] && <div className="deck-shadow" aria-hidden="true" />}
              <RadarCard key={current.id} product={current} onDecide={(d) => decide(current, d)} />
              <p className="muted small center">
                {queue.length} {queue.length === 1 ? 'oportunidad pendiente' : 'oportunidades pendientes'}
              </p>
            </>
          ) : (
            <div className="deck-empty">
              <h2>Revisaste todas las oportunidades.</h2>
              <p className="muted">Compara las que guardaste o vuelve a revisar las descartadas.</p>
              <div className="actions">
                <a className="btn btn-primary" href="#/comparar">
                  Comparar guardadas
                </a>
                {discarded.length > 0 && (
                  <button className="btn btn-ghost" onClick={actions.resetRadar}>
                    Revisar descartadas ({discarded.length})
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        <aside className="panel">
          <h2>Guardadas ({savedProducts.length})</h2>
          {savedProducts.length === 0 && <p className="muted small">Aún no guardas oportunidades.</p>}
          <ul className="mini-list">
            {savedProducts.map((p) => (
              <li key={p.id}>
                <ProductGlyph product={p} size="sm" />
                <a href={`#/producto/${p.id}`}>{p.name}</a>
                <button className="link-btn" onClick={() => actions.unsave(p.id)} aria-label={`Quitar ${p.name}`}>
                  Quitar
                </button>
              </li>
            ))}
          </ul>
          {savedProducts.length > 1 && (
            <a className="btn btn-primary block" href="#/comparar">
              Comparar {savedProducts.length}
            </a>
          )}
        </aside>
      </div>
    </div>
  )
}
