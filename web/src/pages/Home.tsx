import { EvidenceLegend, Section } from '../components/ui'

const CHAIN = [
  { step: 'Descubrimiento', text: 'Señales de mercado, creadores, comentarios y tendencias.' },
  { step: 'Validación', text: 'Consistencia de la señal, temporada y saturación.' },
  { step: 'Abastecimiento', text: 'Fabricantes comparados por precio, calidad, MOQ y riesgo.' },
  { step: 'Importación', text: 'Clasificación, impuestos, documentos y logística.' },
  { step: 'Distribución', text: 'Canales, compradores mayoristas y comercios.' },
  { step: 'Entrega', text: 'Seguimiento hasta el comprador final.' },
]

const PROBLEMS = [
  { title: 'Detecta el producto', gap: 'pero no sabe quién lo fabrica.' },
  { title: 'Encuentra un proveedor barato', gap: 'pero desconoce calidad, aranceles y tiempos reales.' },
  { title: 'Identifica demanda', gap: 'pero no sabe si seguirá ahí cuando llegue la mercancía.' },
]

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Memorándum estratégico para inversionistas</p>
          <h1>
            La nueva infraestructura <em>inteligente</em> del comercio internacional.
          </h1>
          <p className="lead">
            Pay Mex descubre qué productos tienen demanda, encuentra dónde abastecerse en mejores condiciones y coordina
            su llegada al mercado mexicano. No es otra tienda en línea: es una nueva forma de distribuir productos.
          </p>
          <div className="actions">
            <a className="btn btn-primary" href="#/radar">
              Abrir radar de oportunidades
            </a>
            <a className="btn btn-ghost" href="#/inversionistas">
              Leer la tesis de inversión
            </a>
          </div>
        </div>
        <aside className="hero-panel" aria-label="Los dos motores">
          <div className="engine engine-a">
            <span className="engine-tag">Motor 1</span>
            <h3>Descubre oportunidades</h3>
            <p>TikTok · Instagram · Facebook · otras fuentes autorizadas</p>
          </div>
          <div className="engine-link" aria-hidden="true">
            <span>cruce de demanda × costo real × logística × temporada × margen</span>
          </div>
          <div className="engine engine-b">
            <span className="engine-tag">Motor 2</span>
            <h3>Encuentra cómo abastecerlas</h3>
            <p>China · Hong Kong · Vietnam · India · Bangladesh</p>
          </div>
        </aside>
      </section>

      <Section eyebrow="1 · La oportunidad" title="La información está fragmentada. Cada error cuesta dinero.">
        <div className="problem-grid">
          {PROBLEMS.map((p) => (
            <article key={p.title} className="problem">
              <h3>Una empresa {p.title.toLowerCase()}…</h3>
              <p>{p.gap}</p>
            </article>
          ))}
        </div>
        <p className="statement">Pay Mex nace para conectar esas decisiones en una sola operación.</p>
      </Section>

      <Section eyebrow="4 · De la tendencia a la distribución" title="Resolvemos toda la cadena, no solo la moda.">
        <ol className="chain">
          {CHAIN.map((c, i) => (
            <li key={c.step}>
              <span className="chain-index">{String(i + 1).padStart(2, '0')}</span>
              <strong>{c.step}</strong>
              <p>{c.text}</p>
            </li>
          ))}
        </ol>
        <p className="muted">
          Una tendencia puede desaparecer. Un proveedor puede incumplir. Un margen puede desaparecer con impuestos,
          transporte y costos operativos. Por eso el sistema ayuda a decidir cuándo comprar, cuánto, dónde y{' '}
          <strong>cuándo es mejor no participar</strong>.
        </p>
      </Section>

      <Section eyebrow="3 · El producto" title="Cada oportunidad tiene un expediente con evidencia.">
        <div className="bento">
          <a className="bento-item bento-wide" href="#/radar">
            <h3>Radar de oportunidades</h3>
            <p>Tarjetas por deslizamiento: guardar, descartar, comparar, consultar evidencia o solicitar cotización.</p>
          </a>
          <a className="bento-item" href="#/comparar">
            <h3>Comparador</h3>
            <p>Costo puesto, margen, tiempo de llegada y decisión, lado a lado.</p>
          </a>
          <a className="bento-item" href="#/operaciones">
            <h3>Operaciones</h3>
            <p>Seguimiento de pedidos y solicitudes de cotización.</p>
          </a>
          <a className="bento-item bento-wide" href="#/agentes">
            <h3>Centro de control de agentes</h3>
            <p>33 agentes especializados coordinados por un meta-orquestador, con trazabilidad y supervisión humana.</p>
          </a>
        </div>
      </Section>

      <Section eyebrow="10 · Credibilidad" title="La credibilidad es parte del producto.">
        <p>
          El usuario no tiene que confiar en una afirmación publicitaria. Cada dato de la plataforma lleva una etiqueta
          que distingue lo verificado de lo estimado, lo hipotético y lo demostrativo.
        </p>
        <EvidenceLegend />
      </Section>
    </>
  )
}
