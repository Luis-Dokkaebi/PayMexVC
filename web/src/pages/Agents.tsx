import { useEffect, useState } from 'react'
import { ACTIVITY_TEMPLATES, AGENTS, DOMAIN_LABEL, META_ORCHESTRATOR } from '../data/agents'
import type { AgentDomain } from '../data/agents'
import { EvidenceBadge } from '../components/ui'

const TICK_MS = 2600
const FEED_SIZE = 8
const DOMAINS: readonly AgentDomain[] = ['oportunidades', 'abastecimiento', 'kiilonova']

type AgentStatus = 'activo' | 'espera' | 'supervision'
const STATUS_LABEL: Readonly<Record<AgentStatus, string>> = {
  activo: 'Activo',
  espera: 'En espera',
  supervision: 'Requiere supervisión',
}

/** Estado simulado y determinista por agente y ciclo. */
function statusFor(index: number, tick: number): AgentStatus {
  const v = (index * 7 + tick * 3) % 11
  if (v === 0) return 'supervision'
  return v < 7 ? 'activo' : 'espera'
}

interface FeedEntry {
  readonly id: number
  readonly time: string
  readonly text: string
}

function makeEntry(tick: number): FeedEntry {
  return {
    id: tick,
    time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    text: ACTIVITY_TEMPLATES[tick % ACTIVITY_TEMPLATES.length],
  }
}

export function Agents() {
  const [tick, setTick] = useState(0)
  const [running, setRunning] = useState(true)
  const [feed, setFeed] = useState<readonly FeedEntry[]>(() => [makeEntry(0)])

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setTick((t) => t + 1)
      setFeed((f) => [makeEntry((f[0]?.id ?? 0) + 1), ...f].slice(0, FEED_SIZE))
    }, TICK_MS)
    return () => window.clearInterval(id)
  }, [running])

  const statuses = AGENTS.map((_, i) => statusFor(i, tick))
  const active = statuses.filter((s) => s === 'activo').length
  const supervision = statuses.filter((s) => s === 'supervision').length

  return (
    <div>
      <header className="page-head">
        <p className="eyebrow">Centro de control de agentes · Kiilonova</p>
        <h1>33 agentes especializados. Un meta-orquestador.</h1>
        <p className="muted">
          No buscamos multiplicar chatbots. Dividimos problemas comerciales complejos en tareas especializadas,
          verificables y supervisadas.
        </p>
        <div className="row-between wrap">
          <EvidenceBadge status="demostracion" />
          <button className="btn btn-ghost" onClick={() => setRunning((r) => !r)} aria-pressed={!running}>
            {running ? 'Pausar simulación' : 'Reanudar simulación'}
          </button>
        </div>
      </header>

      <div className="meta-orch">
        <div>
          <span className="engine-tag">Meta-orquestador</span>
          <h2>{META_ORCHESTRATOR.name}</h2>
          <p>{META_ORCHESTRATOR.role}</p>
        </div>
        <dl className="kpis">
          <div>
            <dt>Agentes</dt>
            <dd>{AGENTS.length}</dd>
          </div>
          <div>
            <dt>Activos</dt>
            <dd>{active}</dd>
          </div>
          <div>
            <dt>Supervisión humana</dt>
            <dd>{supervision}</dd>
          </div>
        </dl>
      </div>

      <div className="agents-layout">
        <div className="domains">
          {DOMAINS.map((domain) => (
            <section key={domain} className={`domain domain-${domain}`}>
              <h3>{DOMAIN_LABEL[domain]}</h3>
              <ul>
                {AGENTS.map((agent, i) => ({ agent, status: statuses[i] }))
                  .filter(({ agent }) => agent.domain === domain)
                  .map(({ agent, status }) => (
                    <li key={agent.id} className={agent.isOrchestrator ? 'agent orchestrator' : 'agent'}>
                      <span className={`dot dot-${status}`} title={STATUS_LABEL[status]} aria-label={STATUS_LABEL[status]} />
                      <div>
                        <strong>{agent.name}</strong>
                        <p>{agent.role}</p>
                      </div>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
        <aside className="panel feed">
          <h3>Actividad reciente</h3>
          <ol aria-live="polite">
            {feed.map((e) => (
              <li key={e.id}>
                <time className="mono small">{e.time}</time>
                <span>{e.text}</span>
              </li>
            ))}
          </ol>
          <h3>Capacidades de Kiilonova</h3>
          <ul className="chips">
            {[
              'Orquestación multiagente',
              'Razonamiento semántico',
              'OCR y documentos',
              'Recuperación de información',
              'Grafos de conocimiento',
              'Validación cruzada',
              'Supervisión y gobernanza',
              'Auditoría y evidencia',
              'Aprendizaje controlado',
            ].map((c) => (
              <li key={c} className="chip">
                {c}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  )
}
