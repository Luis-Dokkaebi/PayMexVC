/**
 * Arquitectura de agentes de Pay Mex sobre Kiilonova:
 * 1 meta-orquestador coordina 33 agentes especializados en tres dominios.
 * El estado y la actividad mostrados en la app son una simulación.
 */

export type AgentDomain = 'oportunidades' | 'abastecimiento' | 'kiilonova'

export interface Agent {
  readonly id: string
  readonly name: string
  readonly domain: AgentDomain
  readonly role: string
  readonly isOrchestrator?: boolean
}

export const META_ORCHESTRATOR = {
  name: 'Meta-orquestador Kiilonova',
  role: 'Divide cada objetivo comercial en tareas, asigna agentes, valida resultados y conserva trazabilidad.',
}

export const DOMAIN_LABEL: Readonly<Record<AgentDomain, string>> = {
  oportunidades: 'Motor de oportunidades',
  abastecimiento: 'Motor de abastecimiento',
  kiilonova: 'Gobernanza y análisis (Kiilonova)',
}

const a = (id: string, name: string, domain: AgentDomain, role: string, isOrchestrator = false): Agent => ({
  id,
  name,
  domain,
  role,
  isOrchestrator,
})

export const AGENTS: readonly Agent[] = [
  a('op-00', 'Orquestador de oportunidades', 'oportunidades', 'Coordina la escucha de mercado y consolida señales por producto.', true),
  a('op-01', 'Escucha TikTok', 'oportunidades', 'Detecta publicaciones y creadores en fuentes autorizadas.'),
  a('op-02', 'Escucha Instagram', 'oportunidades', 'Analiza reels, publicaciones y menciones públicas.'),
  a('op-03', 'Escucha Facebook', 'oportunidades', 'Monitorea grupos públicos y Marketplace.'),
  a('op-04', 'Analista de creadores', 'oportunidades', 'Evalúa alcance, audiencia y consistencia de cada creador.'),
  a('op-05', 'Analista de comentarios', 'oportunidades', 'Clasifica sentimiento y temas del feedback público.'),
  a('op-06', 'Detector de preguntas', 'oportunidades', 'Extrae preguntas frecuentes de los consumidores.'),
  a('op-07', 'Identificador visual de producto', 'oportunidades', 'Reconoce el producto en imágenes y video.'),
  a('op-08', 'Puntuador de consistencia', 'oportunidades', 'Distingue señal sostenida de ruido viral.'),
  a('op-09', 'Analista de temporada', 'oportunidades', 'Cruza la demanda con el calendario comercial mexicano.'),
  a('op-10', 'Estimador de demanda MX', 'oportunidades', 'Estima volumen potencial en el mercado mexicano.'),
  a('op-11', 'Vigía de saturación', 'oportunidades', 'Mide competencia y caída de precios en canales de venta.'),
  a('ab-00', 'Orquestador de abastecimiento', 'abastecimiento', 'Despliega búsquedas por país y consolida cotizaciones.', true),
  a('ab-01', 'Buscador China', 'abastecimiento', 'Localiza fabricantes en clústeres industriales de China.'),
  a('ab-02', 'Buscador Hong Kong', 'abastecimiento', 'Evalúa empresas comercializadoras y consolidadores.'),
  a('ab-03', 'Buscador Vietnam', 'abastecimiento', 'Localiza fabricantes en Vietnam.'),
  a('ab-04', 'Buscador India', 'abastecimiento', 'Localiza fabricantes y artesanos en India.'),
  a('ab-05', 'Buscador Bangladesh', 'abastecimiento', 'Localiza fabricantes textiles y de fibras naturales.'),
  a('ab-06', 'Verificador de proveedores', 'abastecimiento', 'Valida existencia legal, antigüedad y referencias.'),
  a('ab-07', 'Comparador de cotizaciones', 'abastecimiento', 'Normaliza precios, MOQ e Incoterms.'),
  a('ab-08', 'Evaluador de calidad', 'abastecimiento', 'Gestiona muestras, inspecciones y certificaciones.'),
  a('ab-09', 'Negociador de condiciones', 'abastecimiento', 'Prepara propuestas de MOQ, pago y plazos.'),
  a('ab-10', 'Planificador logístico', 'abastecimiento', 'Compara rutas, modos de transporte y tiempos.'),
  a('ab-11', 'Clasificador arancelario', 'abastecimiento', 'Propone fracción arancelaria y regulaciones (NOM).'),
  a('kn-01', 'Calculadora de costo puesto', 'kiilonova', 'Calcula valor en aduana, IGI, DTA, IVA y costo unitario.'),
  a('kn-02', 'Simulador de escenarios', 'kiilonova', 'Proyecta resultados pesimista, base y optimista.'),
  a('kn-03', 'Analista de riesgos', 'kiilonova', 'Identifica riesgos comerciales, logísticos y regulatorios.'),
  a('kn-04', 'OCR documental', 'kiilonova', 'Lee facturas, packing lists, BL y certificados.'),
  a('kn-05', 'Grafo de conocimiento', 'kiilonova', 'Relaciona productos, proveedores, señales y operaciones.'),
  a('kn-06', 'Validador cruzado', 'kiilonova', 'Contrasta resultados entre agentes y fuentes.'),
  a('kn-07', 'Auditor de evidencia', 'kiilonova', 'Etiqueta cada dato: verificado, estimado, hipótesis o demostración.'),
  a('kn-08', 'Supervisor de gobernanza', 'kiilonova', 'Aplica políticas, permisos y aprobación humana.'),
  a('kn-09', 'Seguimiento de operaciones', 'kiilonova', 'Da seguimiento a pedidos, embarques y entregas.'),
]

export const ACTIVITY_TEMPLATES: readonly string[] = [
  'Escucha TikTok registró 14 publicaciones nuevas sobre "proyector galaxia".',
  'Puntuador de consistencia elevó la señal de "termo con pantalla" a 76/100.',
  'Verificador de proveedores solicitó licencia comercial a Proveedor demo D.',
  'Clasificador arancelario propuso la partida 9603 para brochas de bambú.',
  'Calculadora de costo puesto recalculó con tipo de cambio actualizado.',
  'Validador cruzado detectó discrepancia de MOQ entre dos cotizaciones.',
  'Auditor de evidencia marcó 3 datos como "hipótesis" pendientes de verificar.',
  'Supervisor de gobernanza retuvo una orden: requiere aprobación humana.',
  'OCR documental extrajo 42 partidas de un packing list.',
  'Vigía de saturación detectó caída de precio de 18 % en licuadoras portátiles.',
  'Simulador de escenarios recomendó "no participar" en licuadora portátil.',
  'Planificador logístico comparó LCL vs. aéreo para soporte de auto.',
  'Buscador Vietnam agregó 2 proveedores candidatos para termos.',
  'Analista de temporada señaló el pico de Día de las Madres para brochas.',
]
