import { DemoNotice, EvidenceBadge, ProductGlyph } from '../components/ui'
import { findProduct } from '../data/products'
import { fmtInt } from '../lib/format'
import { actions, useAppState } from '../lib/store'

const STAGES = ['Descubrimiento', 'Validación', 'Abastecimiento', 'Importación', 'Distribución', 'Entrega'] as const

interface DemoOrder {
  readonly id: string
  readonly productId: string
  readonly units: number
  readonly stage: number
  readonly status: string
  readonly next: string
}

const DEMO_ORDERS: readonly DemoOrder[] = [
  { id: 'OP-0142', productId: 'lampara-galaxia', units: 500, stage: 3, status: 'En tránsito marítimo', next: 'Arribo a Manzanillo; preparar pedimento.' },
  { id: 'OP-0139', productId: 'termo-display', units: 300, stage: 2, status: 'Muestra aprobada', next: 'Confirmar logo y pago de anticipo.' },
  { id: 'OP-0131', productId: 'soporte-auto', units: 500, stage: 4, status: 'En almacén', next: 'Surtir pedidos de 3 distribuidores.' },
  { id: 'OP-0127', productId: 'brochas-bambu', units: 300, stage: 5, status: 'Entregado', next: 'Medir recompra y devoluciones.' },
  { id: 'OP-0150', productId: 'tote-yute', units: 500, stage: 1, status: 'Validando señal', next: 'Esperar datos de temporada de primavera.' },
]

function Pipeline({ stage }: { readonly stage: number }) {
  return (
    <ol className="pipeline" aria-label={`Etapa actual: ${STAGES[stage]}`}>
      {STAGES.map((s, i) => (
        <li key={s} className={i < stage ? 'done' : i === stage ? 'current' : undefined}>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  )
}

export function Operations() {
  const { quotes } = useAppState()

  return (
    <div>
      <header className="page-head">
        <p className="eyebrow">Seguimiento de pedidos y operaciones</p>
        <h1>De la tendencia a la entrega.</h1>
        <DemoNotice />
      </header>

      <section className="block">
        <h2>Solicitudes de cotización ({quotes.length})</h2>
        {quotes.length === 0 ? (
          <p className="muted">
            Sin solicitudes. Abre un expediente desde el <a href="#/radar">radar</a> y solicita una cotización.
          </p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Folio</th>
                  <th>Producto</th>
                  <th>Proveedor</th>
                  <th className="num">Cantidad</th>
                  <th>Notas</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {quotes.map((q) => {
                  const product = findProduct(q.productId)
                  const supplier = product?.suppliers.find((s) => s.id === q.supplierId)
                  return (
                    <tr key={q.id}>
                      <td className="mono">{q.id}</td>
                      <td>{product ? <a href={`#/producto/${product.id}`}>{product.name}</a> : q.productId}</td>
                      <td>{supplier?.name ?? q.supplierId}</td>
                      <td className="num">{fmtInt(q.quantity)}</td>
                      <td>{q.notes || <span className="muted">—</span>}</td>
                      <td>{new Date(q.createdAt).toLocaleDateString('es-MX')}</td>
                      <td>
                        <span className="chip">En revisión por sourcing</span>
                      </td>
                      <td>
                        <button className="link-btn" onClick={() => actions.removeQuote(q.id)}>
                          Cancelar
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="block">
        <div className="row-between">
          <h2>Operaciones en curso</h2>
          <EvidenceBadge status="demostracion" />
        </div>
        <div className="orders">
          {DEMO_ORDERS.map((o) => {
            const product = findProduct(o.productId)
            if (!product) return null
            return (
              <article key={o.id} className="order">
                <div className="order-head">
                  <ProductGlyph product={product} size="sm" />
                  <div>
                    <p className="mono small">
                      {o.id} · {fmtInt(o.units)} u.
                    </p>
                    <h3>
                      <a href={`#/producto/${product.id}`}>{product.name}</a>
                    </h3>
                  </div>
                  <span className="chip">{o.status}</span>
                </div>
                <Pipeline stage={o.stage} />
                <p className="small">
                  <strong>Siguiente paso:</strong> {o.next}
                </p>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
