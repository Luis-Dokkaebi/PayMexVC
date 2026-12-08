import type { ReactNode } from 'react'
import { DecisionPill, DemoNotice, ProductGlyph } from '../components/ui'
import { PRODUCTS } from '../data/products'
import { analyzeProduct } from '../lib/analysis'
import { fmtInt, fmtMxn, fmtPct, fmtUsd } from '../lib/format'
import { actions, useAppState } from '../lib/store'

export function Compare() {
  const { saved } = useAppState()
  const items = PRODUCTS.filter((p) => saved.includes(p.id)).map((p) => ({ product: p, analysis: analyzeProduct(p) }))

  if (items.length === 0) {
    return (
      <div className="empty-page">
        <p className="eyebrow">Comparador</p>
        <h1>Guarda oportunidades para compararlas.</h1>
        <p className="muted">Desliza a la derecha en el radar o usa “Guardar” en un expediente.</p>
        <a className="btn btn-primary" href="#/radar">
          Abrir radar
        </a>
      </div>
    )
  }

  const best = Math.max(...items.map((i) => i.analysis.scenarios[1].profitMxn))

  type Row = readonly [string, (i: (typeof items)[number]) => ReactNode]
  const rows: readonly Row[] = [
    ['Decisión sugerida', (i) => <DecisionPill decision={i.analysis.decision.decision} />],
    ['Señal de demanda', (i) => `${i.product.demandScore}/100`],
    ['Proveedor sugerido', (i) => `${i.analysis.supplier.name}`],
    ['Origen', (i) => `${i.analysis.supplier.city}, ${i.analysis.supplier.country}`],
    ['Precio FOB', (i) => fmtUsd(i.analysis.supplier.fobUnitUsd)],
    ['MOQ', (i) => fmtInt(i.analysis.supplier.moq)],
    ['Costo puesto unitario', (i) => fmtMxn(i.analysis.landed.unitMxn)],
    ['Precio sugerido', (i) => fmtMxn(i.product.retailPriceMxn)],
    ['Inversión del lote (sin IVA)', (i) => fmtMxn(i.analysis.landed.totalMxn)],
    ['Utilidad escenario base', (i) => (
      <span className={i.analysis.scenarios[1].profitMxn === best ? 'pos strong' : undefined}>{fmtMxn(i.analysis.scenarios[1].profitMxn)}</span>
    )],
    ['Retorno pesimista', (i) => <span className={i.analysis.scenarios[0].roiPct < 0 ? 'neg' : 'pos'}>{fmtPct(i.analysis.scenarios[0].roiPct)}</span>],
    ['Llegada estimada', (i) => `${i.analysis.arrival.totalDays} días`],
    ['Riesgos identificados', (i) => String(i.product.risks.length)],
    ['Temporada', (i) => i.product.season],
  ]

  return (
    <div>
      <header className="page-head">
        <p className="eyebrow">Comparador</p>
        <h1>{items.length} oportunidades lado a lado.</h1>
        <p className="muted">Lote calculado al MOQ del proveedor sugerido. Ajusta cantidades en cada expediente.</p>
        <DemoNotice />
      </header>
      <div className="table-wrap">
        <table className="table compare">
          <thead>
            <tr>
              <th scope="col">Criterio</th>
              {items.map((i) => (
                <th key={i.product.id} scope="col">
                  <div className="compare-head">
                    <ProductGlyph product={i.product} size="sm" />
                    <a href={`#/producto/${i.product.id}`}>{i.product.name}</a>
                    <button className="link-btn" onClick={() => actions.unsave(i.product.id)}>
                      Quitar
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, render]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {items.map((i) => (
                  <td key={i.product.id}>{render(i)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
