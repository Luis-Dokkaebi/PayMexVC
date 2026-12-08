import type { ReactNode } from 'react'
import type { Decision } from '../lib/scenario'
import type { EvidenceStatus, Product } from '../lib/types'

const EVIDENCE_LABEL: Readonly<Record<EvidenceStatus, string>> = {
  verificado: 'Verificado',
  estimado: 'Estimación',
  hipotesis: 'Hipótesis',
  demostracion: 'Demostración',
}

const EVIDENCE_HELP: Readonly<Record<EvidenceStatus, string>> = {
  verificado: 'Confirmado con documentación o fuente original.',
  estimado: 'Calculado con supuestos explícitos; puede cambiar.',
  hipotesis: 'Supuesto pendiente de validar.',
  demostracion: 'Dato ficticio para mostrar el funcionamiento de la plataforma.',
}

export function EvidenceBadge({ status }: { readonly status: EvidenceStatus }) {
  return (
    <span className={`badge badge-${status}`} title={EVIDENCE_HELP[status]}>
      {EVIDENCE_LABEL[status]}
    </span>
  )
}

export function EvidenceLegend() {
  const all: EvidenceStatus[] = ['verificado', 'estimado', 'hipotesis', 'demostracion']
  return (
    <ul className="legend">
      {all.map((s) => (
        <li key={s}>
          <EvidenceBadge status={s} />
          <span>{EVIDENCE_HELP[s]}</span>
        </li>
      ))}
    </ul>
  )
}

const DECISION_LABEL: Readonly<Record<Decision, string>> = {
  participar: 'Participar',
  'lote-piloto': 'Lote piloto',
  'no-participar': 'No participar',
}

export function DecisionPill({ decision }: { readonly decision: Decision }) {
  return <span className={`decision decision-${decision}`}>{DECISION_LABEL[decision]}</span>
}

export function ProductGlyph({ product, size = 'md' }: { readonly product: Product; readonly size?: 'sm' | 'md' | 'lg' }) {
  return (
    <div
      className={`glyph glyph-${size}`}
      style={{ background: `linear-gradient(135deg, hsl(${product.hue} 70% 32%), hsl(${(product.hue + 40) % 360} 75% 18%))` }}
      role="img"
      aria-label={`Imagen ilustrativa: ${product.name}`}
    >
      <span aria-hidden="true">{product.glyph}</span>
    </div>
  )
}

export function ScoreBar({ value, label }: { readonly value: number; readonly label: string }) {
  const tone = value >= 70 ? 'good' : value >= 50 ? 'mid' : 'low'
  return (
    <div className="score">
      <div className="score-head">
        <span>{label}</span>
        <strong>{value}/100</strong>
      </div>
      <div className="score-track" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} aria-label={label}>
        <div className={`score-fill score-${tone}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

export function Section({ eyebrow, title, children, id }: { readonly eyebrow?: string; readonly title: string; readonly children: ReactNode; readonly id?: string }) {
  return (
    <section className="section" id={id}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function DemoNotice() {
  return (
    <div className="demo-notice" role="note">
      <strong>Datos de demostración.</strong> Productos, proveedores, creadores y métricas son ficticios. Los cálculos
      usan supuestos explícitos y no constituyen una cotización ni una promesa de ganancia.
    </div>
  )
}
