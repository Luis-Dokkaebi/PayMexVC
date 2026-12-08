import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrivalCard, CostBreakdown, ScenarioTable } from '../components/CostPanel'
import { DemoNotice, EvidenceBadge, ProductGlyph, ScoreBar } from '../components/ui'
import { findProduct } from '../data/products'
import { analyzeProduct, recommendSupplier } from '../lib/analysis'
import { fmtInt, fmtUsd } from '../lib/format'
import { DEFAULT_FX_MXN_PER_USD } from '../lib/landedCost'
import { actions, useAppState } from '../lib/store'
import type { Product as ProductModel } from '../lib/types'
import { NotFound } from './NotFound'

const MAX_QUANTITY = 1_000_000
const MAX_NOTES = 500

function SignalsTable({ product }: { readonly product: ProductModel }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Fuente</th>
            <th>Tipo</th>
            <th>Autor</th>
            <th>Qué se observó</th>
            <th className="num">Métrica</th>
            <th>Fecha</th>
            <th>Enlace original</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {product.signals.map((s) => (
            <tr key={`${s.platform}-${s.author}-${s.date}`}>
              <td>{s.platform}</td>
              <td>{s.kind}</td>
              <td>{s.author}</td>
              <td>{s.summary}</td>
              <td className="num">{s.metric}</td>
              <td>{s.date}</td>
              <td>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">Abrir</a> : <span className="muted">No disponible en demo</span>}</td>
              <td>
                <EvidenceBadge status={s.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface QuoteFormProps {
  readonly product: ProductModel
  readonly supplierId: string
  readonly quantity: number
  readonly autoFocus: boolean
}

function QuoteForm({ product, supplierId, quantity, autoFocus }: QuoteFormProps) {
  const [notes, setNotes] = useState('')
  const [sentId, setSentId] = useState<string | null>(null)
  const ref = useRef<HTMLFormElement>(null)
  const supplier = product.suppliers.find((s) => s.id === supplierId)

  useEffect(() => {
    if (autoFocus) ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [autoFocus])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const created = actions.addQuote({ productId: product.id, supplierId, quantity, notes: notes.trim().slice(0, MAX_NOTES) })
    setSentId(created.id)
    setNotes('')
  }

  return (
    <form className="card quote" ref={ref} onSubmit={submit} id="cotizar">
      <h3>Solicitar cotización</h3>
      <p className="small">
        {fmtInt(quantity)} unidades a {supplier?.name}. La solicitud queda registrada en Operaciones.
      </p>
      <label>
        Notas para el equipo de sourcing
        <textarea
          value={notes}
          maxLength={MAX_NOTES}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ej. requerimos muestra previa, empaque en español, logo personalizado…"
        />
      </label>
      <button className="btn btn-primary" type="submit">
        Enviar solicitud
      </button>
      {sentId && (
        <p className="success" role="status">
          Solicitud {sentId} registrada. <a href="#/operaciones">Ver en Operaciones</a>
        </p>
      )}
    </form>
  )
}

export function Product({ id, quote }: { readonly id: string; readonly quote: boolean }) {
  const product = findProduct(id)
  const { saved } = useAppState()
  const [supplierId, setSupplierId] = useState(() => (product ? recommendSupplier(product).id : ''))
  const [quantityInput, setQuantityInput] = useState<string>('')
  const [fx, setFx] = useState(DEFAULT_FX_MXN_PER_USD)

  if (!product) return <NotFound />

  const supplier = product.suppliers.find((s) => s.id === supplierId) ?? recommendSupplier(product)
  const parsedQty = Number.parseInt(quantityInput, 10)
  const quantity = Number.isFinite(parsedQty) && parsedQty > 0 ? Math.min(parsedQty, MAX_QUANTITY) : supplier.moq
  const safeFx = Number.isFinite(fx) && fx > 0 ? fx : DEFAULT_FX_MXN_PER_USD
  const analysis = analyzeProduct(product, { supplierId: supplier.id, quantity, fxMxnPerUsd: safeFx })
  const isSaved = saved.includes(product.id)
  const belowMoq = quantity < supplier.moq

  return (
    <article className="dossier">
      <a className="back" href="#/radar">
        ← Volver al radar
      </a>
      <header className="dossier-head">
        <ProductGlyph product={product} size="lg" />
        <div>
          <p className="eyebrow">Expediente · {product.category}</p>
          <h1>{product.name}</h1>
          <p className="lead">{product.description}</p>
          <div className="actions">
            <button className={isSaved ? 'btn btn-ghost' : 'btn btn-primary'} onClick={() => (isSaved ? actions.unsave(product.id) : actions.save(product.id))}>
              {isSaved ? 'Quitar de guardadas' : 'Guardar'}
            </button>
            <a className="btn btn-ghost" href="#/comparar">
              Comparar
            </a>
            <a className="btn btn-ghost" href={`#/producto/${product.id}?cotizar`}>
              Solicitar cotización
            </a>
          </div>
        </div>
      </header>
      <DemoNotice />

      <div className="grid-3">
        <div className="card">
          <h3>Características</h3>
          <ul className="ticks">
            {product.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <div className="row-between">
            <h3>Origen</h3>
            <EvidenceBadge status={product.origin.status} />
          </div>
          <p className="big-number">{product.origin.country}</p>
          <p className="muted small">
            {product.origin.city}. La ubicación del fabricante se confirma solo al verificar al proveedor.
          </p>
        </div>
        <div className="card">
          <h3>Interés comercial</h3>
          <ScoreBar value={product.demandScore} label="Señal de demanda" />
          <p className="small">{product.detectedIn}</p>
          <p className="muted small">Temporada: {product.season}</p>
        </div>
      </div>

      <section className="block">
        <h2>Evidencia: publicaciones y señales</h2>
        <SignalsTable product={product} />
        <div className="grid-2">
          <div className="card">
            <h3>Preguntas de los consumidores</h3>
            <ul className="ticks">
              {product.consumerQuestions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <div className="row-between">
              <h3>Feedback público</h3>
              <EvidenceBadge status={product.feedback.status} />
            </div>
            <ScoreBar value={product.feedback.positivePct} label="Menciones positivas (%)" />
            <div className="chips">
              {product.feedback.themes.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <h2>Proveedores candidatos</h2>
        <fieldset className="suppliers">
          <legend className="sr-only">Selecciona un proveedor para calcular</legend>
          {product.suppliers.map((s) => (
            <label key={s.id} className={`supplier${s.id === supplier.id ? ' selected' : ''}`}>
              <input type="radio" name="supplier" value={s.id} checked={s.id === supplier.id} onChange={() => setSupplierId(s.id)} />
              <span className="supplier-name">
                {s.name}
                <EvidenceBadge status={s.status} />
              </span>
              <span className="supplier-meta">
                {s.city}, {s.country} · FOB {fmtUsd(s.fobUnitUsd)} · MOQ {fmtInt(s.moq)} · producción {s.productionDays} días
              </span>
              <span className="supplier-meta">
                Calidad {s.qualityScore}/100 · {s.certifications.join(', ')} · Pago: {s.paymentTerms}
              </span>
              {s.id === recommendSupplier(product).id && <span className="chip chip-accent">Sugerido</span>}
            </label>
          ))}
        </fieldset>
        <div className="inputs">
          <label>
            Cantidad (unidades)
            <input type="number" min={1} max={MAX_QUANTITY} inputMode="numeric" placeholder={String(supplier.moq)} value={quantityInput} onChange={(e) => setQuantityInput(e.target.value)} />
          </label>
          <label>
            Tipo de cambio MXN/USD
            <input type="number" min={1} step={0.05} value={fx} onChange={(e) => setFx(Number(e.target.value))} />
          </label>
        </div>
        {belowMoq && <p className="warn">La cantidad está por debajo del MOQ del proveedor ({fmtInt(supplier.moq)}). Requiere negociación.</p>}
      </section>

      <div className="grid-2 align-start">
        <CostBreakdown product={product} analysis={analysis} />
        <div className="stack">
          <ArrivalCard product={product} analysis={analysis} />
          <QuoteForm product={product} supplierId={supplier.id} quantity={quantity} autoFocus={quote} />
        </div>
      </div>

      <ScenarioTable analysis={analysis} />

      <div className="grid-2">
        <div className="card risk">
          <h3>Riesgos</h3>
          <ul className="ticks">
            {product.risks.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="card opp">
          <h3>Oportunidades</h3>
          <ul className="ticks">
            {product.opportunities.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
