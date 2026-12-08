import { Section } from '../components/ui'

const REVENUE = [
  ['Distribución comercial', 'Margen por comercialización y suministro de productos.'],
  ['Sourcing internacional', 'Búsqueda, evaluación y negociación con proveedores.'],
  ['Operación de importaciones', 'Coordinación documental, logística y seguimiento.'],
  ['Servicios empresariales', 'Abastecimiento para comercios, distribuidores y mayoristas.'],
  ['Inteligencia comercial', 'Acceso a análisis de tendencias, oportunidades y proveedores.'],
  ['Software', 'Herramientas y suscripciones para gestionar operaciones comerciales.'],
  ['Integraciones', 'Conexión con plataformas de comercio electrónico y sistemas empresariales.'],
] as const

const ADVANTAGES = [
  'Inteligencia de tendencias',
  'Identificación de demanda',
  'Búsqueda internacional de proveedores',
  'Comparación de abastecimiento',
  'Cálculo de costo puesto en destino',
  'Evaluación logística y aduanal',
  'Simulación económica',
  'Orquestación semántica',
  'Gobernanza y trazabilidad',
]

const PROOFS = [
  ['Las tendencias identificadas tienen evidencia verificable.', 'En construcción'],
  ['Los proveedores existen y pueden atender pedidos.', 'Pendiente'],
  ['Las cotizaciones corresponden a condiciones reales.', 'Pendiente'],
  ['El costo puesto en México está correctamente calculado.', 'Modelo implementado'],
  ['Los tiempos de entrega son defendibles.', 'Modelo implementado'],
  ['Los compradores están dispuestos a adquirir los productos.', 'Pendiente'],
  ['Existe margen después de considerar todos los costos.', 'Modelo implementado'],
  ['La operación puede repetirse y controlarse.', 'Pendiente'],
] as const

const COMMITMENTS = [
  ['Plataforma funcional de Pay Mex', 'Prototipo'],
  ['Dos orquestadores y sus flujos de subagentes', 'Diseño'],
  ['Radar de productos con fuentes verificables', 'Prototipo'],
  ['Expedientes digitales de productos y proveedores', 'Prototipo'],
  ['Cotización y costo puesto en México', 'Prototipo'],
  ['Simulación de escenarios comerciales', 'Prototipo'],
  ['Seguimiento de pedidos y operaciones', 'Prototipo'],
  ['Centro de control de agentes', 'Prototipo'],
  ['Documentación de arquitectura y seguridad', 'Pendiente'],
  ['Evidencia de pruebas y validación', 'En construcción'],
  ['Reportes de avance, riesgos y uso de recursos', 'Pendiente'],
  ['Gobierno corporativo y protección de propiedad intelectual', 'Pendiente'],
  ['Plan de expansión comercial y tecnológica', 'Pendiente'],
] as const

const statusClass = (s: string): string =>
  s === 'Modelo implementado' || s === 'Prototipo' ? 'chip chip-accent' : s === 'Pendiente' ? 'chip chip-muted' : 'chip'

export function Investors() {
  return (
    <div className="investors">
      <header className="page-head">
        <p className="eyebrow">Memorándum estratégico para inversionistas</p>
        <h1>No estamos construyendo una tienda que usa IA. Construimos infraestructura de comercio.</h1>
        <p className="lead">
          Pay Mex | Una compañía construida sobre inteligencia comercial, abastecimiento global y ejecución.
        </p>
        <nav className="toc" aria-label="Secciones">
          <a href="#/inversionistas" onClick={(e) => { e.preventDefault(); document.getElementById('modelo')?.scrollIntoView({ behavior: 'smooth' }) }}>Modelo</a>
          <a href="#/inversionistas" onClick={(e) => { e.preventDefault(); document.getElementById('kiilonova')?.scrollIntoView({ behavior: 'smooth' }) }}>Kiilonova</a>
          <a href="#/inversionistas" onClick={(e) => { e.preventDefault(); document.getElementById('demostrar')?.scrollIntoView({ behavior: 'smooth' }) }}>Qué demostrar</a>
          <a href="#/inversionistas" onClick={(e) => { e.preventDefault(); document.getElementById('compromisos')?.scrollIntoView({ behavior: 'smooth' }) }}>Compromisos</a>
        </nav>
      </header>

      <Section id="modelo" eyebrow="5 · Modelo de negocio" title="Ingresos conectados, no una sola transacción.">
        <div className="revenue">
          {REVENUE.map(([title, text], i) => (
            <article key={title} className="revenue-item">
              <span className="chain-index">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className="statement">La estrategia es una relación continua con compradores y empresas.</p>
      </Section>

      <Section id="kiilonova" eyebrow="6 · 7 · 8 · Kiilonova" title="Pay Mex es la aplicación. Kiilonova, la infraestructura.">
        <div className="grid-2">
          <div className="card">
            <h3>Pay Mex</h3>
            <p>Aplicación comercial con un mercado identificable: empresas y compradores que necesitan encontrar productos, abastecerse y distribuirlos.</p>
            <ul className="ticks">
              <li>Genera casos de uso comerciales.</li>
              <li>Opera problemas reales que mejoran los agentes.</li>
            </ul>
          </div>
          <div className="card">
            <h3>Kiilonova</h3>
            <p>Arquitectura reutilizable de agentes semánticos: interpretan información, despliegan subagentes, validan resultados y mantienen trazabilidad.</p>
            <ul className="ticks">
              <li>Aporta la tecnología de orquestación.</li>
              <li>Se extiende a otras industrias: refinación, construcción, integridad de datos en SAP y otros sistemas.</li>
            </ul>
          </div>
        </div>
        <div className="callout">
          <strong>Condición para el inversionista.</strong> Las relaciones comerciales reportadas de Kiilonova (refinación en
          Texas, construcción en Tamaulipas, integridad de datos en SAP) deben presentarse con documentación que acredite
          su naturaleza: contratos, pilotos, pruebas, autorizaciones o referencias verificables. La separación corporativa,
          los derechos sobre el software y las condiciones de uso entre ambas compañías deben quedar documentados.
        </div>
      </Section>

      <Section eyebrow="9 · Ventaja competitiva" title="La ventaja es conectar el descubrimiento con la ejecución.">
        <ol className="advantages">
          {ADVANTAGES.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ol>
      </Section>

      <Section id="demostrar" eyebrow="10 · Antes de escalar" title="Qué necesita demostrar Pay Mex.">
        <table className="table">
          <thead>
            <tr>
              <th>Hipótesis a demostrar</th>
              <th>Estado del prototipo</th>
            </tr>
          </thead>
          <tbody>
            {PROOFS.map(([text, status]) => (
              <tr key={text}>
                <td>{text}</td>
                <td>
                  <span className={statusClass(status)}>{status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted small">
          “Modelo implementado” significa que existe la herramienta de cálculo, no que esté validada con operaciones
          reales.
        </p>
      </Section>

      <Section id="compromisos" eyebrow="11 · Entregables" title="Qué nos comprometemos a entregar.">
        <ul className="commitments">
          {COMMITMENTS.map(([text, status]) => (
            <li key={text}>
              <span>{text}</span>
              <span className={statusClass(status)}>{status}</span>
            </li>
          ))}
        </ul>
        <p className="muted small">
          Hitos, fechas, métricas y condiciones definitivas se establecerán en un plan de trabajo aprobado por las partes.
        </p>
      </Section>

      <Section eyebrow="12 · Nuestra forma de construir" title="No vamos a confundir actividad con progreso.">
        <div className="phases">
          <div>
            <span className="chain-index">01</span>
            <h3>Confianza en los datos</h3>
          </div>
          <div>
            <span className="chain-index">02</span>
            <h3>Confianza en la operación</h3>
          </div>
          <div>
            <span className="chain-index">03</span>
            <h3>Escalabilidad</h3>
          </div>
        </div>
        <p>
          Mediremos el éxito por productos correctamente identificados, proveedores validados, costos calculados,
          compradores atendidos y operaciones que puedan repetirse. No por la cantidad de agentes, pantallas o
          integraciones anunciadas.
        </p>
      </Section>

      <Section eyebrow="13 · Tesis de inversión" title="Inteligencia para decidir y ejecutar mejor.">
        <p className="lead">
          El comercio internacional necesita más que catálogos y plataformas de pago: necesita inteligencia para decidir
          qué comprar, dónde comprarlo, cuánto cuesta realmente y cómo llevarlo al comprador. Pay Mex quiere convertirse
          en esa infraestructura comercial. Kiilonova proporciona la tecnología que coordina la inteligencia, los datos y
          los procesos que la hacen posible.
        </p>
        <p className="signature">
          PAY MEX — Encontramos la oportunidad. Encontramos el abastecimiento. Conectamos el comercio.
        </p>
      </Section>
    </div>
  )
}
