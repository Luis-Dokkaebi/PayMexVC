import type { ProductAnalysis } from '../lib/analysis'
import { fmtDate, fmtInt, fmtMxn, fmtMxnCents, fmtPct } from '../lib/format'
import { DTA_RATE, IVA_RATE } from '../lib/landedCost'
import type { Product } from '../lib/types'
import { DecisionPill, EvidenceBadge } from './ui'

interface CostPanelProps {
  readonly product: Product
  readonly analysis: ProductAnalysis
}

export function CostBreakdown({ product, analysis }: CostPanelProps) {
  const l = analysis.landed
  const rows: readonly [string, number][] = [
    ['Mercancía FOB', l.merchandiseMxn],
    ['Flete internacional', l.freightMxn],
    ['Seguro', l.insuranceMxn],
    ['Valor en aduana', l.customsValueMxn],
    [`IGI (${fmtPct(product.igiPct)} · partida ${product.hsCode})`, l.igiMxn],
    [`DTA (${(DTA_RATE * 1000).toFixed(0)} al millar)`, l.dtaMxn],
    ['Agente aduanal', l.brokerFeeMxn],
    ['Flete local a almacén', l.localFreightMxn],
  ]
  return (
    <div className="card">
      <div className="row-between">
        <h3>Costo puesto en México</h3>
        <EvidenceBadge status="estimado" />
      </div>
      <table className="table compact">
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label} className={label === 'Valor en aduana' ? 'subtotal' : undefined}>
              <td>{label}</td>
              <td className="num">{fmtMxn(value)}</td>
            </tr>
          ))}
          <tr className="total">
            <td>Costo total (sin IVA)</td>
            <td className="num">{fmtMxn(l.totalMxn)}</td>
          </tr>
          <tr>
            <td>IVA de importación {fmtPct(IVA_RATE)} (acreditable)</td>
            <td className="num">{fmtMxn(l.ivaMxn)}</td>
          </tr>
          <tr>
            <td>Desembolso total</td>
            <td className="num">{fmtMxn(l.cashOutlayMxn)}</td>
          </tr>
        </tbody>
      </table>
      <div className="unit-cost">
        <span>Costo unitario puesto en México</span>
        <strong>{fmtMxnCents(l.unitMxn)}</strong>
        <span className="muted small">
          Precio sugerido {fmtMxn(product.retailPriceMxn)} · margen bruto unitario {fmtPct(analysis.unitMarginPct)}
        </span>
      </div>
      <p className="muted small">
        Tasas ilustrativas. Validar fracción arancelaria vigente, regulaciones (NOM) y honorarios con un agente aduanal
        antes de comprar.
      </p>
    </div>
  )
}

export function ArrivalCard({ product, analysis }: CostPanelProps) {
  return (
    <div className="card">
      <div className="row-between">
        <h3>Tiempo estimado de llegada</h3>
        <EvidenceBadge status="estimado" />
      </div>
      <p className="big-number">{analysis.arrival.totalDays} días</p>
      <p className="muted small">Llegada estimada si se ordena hoy: {fmtDate(analysis.arrival.arrivalDate)}</p>
      <ul className="timeline">
        <li>Producción: {analysis.supplier.productionDays} días</li>
        <li>
          Tránsito: {product.transitDays} días · {product.shippingMode}
        </li>
        <li>Despacho aduanal y entrega local: {analysis.arrival.totalDays - analysis.supplier.productionDays - product.transitDays} días</li>
      </ul>
    </div>
  )
}

const SCENARIO_LABEL = { pesimista: 'Pesimista', base: 'Base', optimista: 'Optimista' } as const

export function ScenarioTable({ analysis }: { readonly analysis: ProductAnalysis }) {
  return (
    <div className="card">
      <div className="row-between">
        <h3>Simulación de escenarios · {fmtInt(analysis.quantity)} unidades</h3>
        <DecisionPill decision={analysis.decision.decision} />
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Escenario</th>
              <th className="num">Vendidas</th>
              <th className="num">Liquidadas</th>
              <th className="num">Ingreso</th>
              <th className="num">Utilidad</th>
              <th className="num">Margen</th>
              <th className="num">Retorno</th>
            </tr>
          </thead>
          <tbody>
            {analysis.scenarios.map((s) => (
              <tr key={s.key}>
                <td>{SCENARIO_LABEL[s.key]}</td>
                <td className="num">{fmtInt(s.unitsSold)}</td>
                <td className="num">{fmtInt(s.unitsLiquidated)}</td>
                <td className="num">{fmtMxn(s.revenueMxn)}</td>
                <td className={`num ${s.profitMxn < 0 ? 'neg' : 'pos'}`}>{fmtMxn(s.profitMxn)}</td>
                <td className="num">{fmtPct(s.marginPct)}</td>
                <td className="num">{fmtPct(s.roiPct)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="reasons">
        {analysis.decision.reasons.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <p className="muted small">
        Supuestos: comisión de canal 15 %, la demanda de una tendencia se enfría con cada día de retraso, el sobrante se
        liquida por debajo del costo. No es una promesa de ganancia.
      </p>
    </div>
  )
}
