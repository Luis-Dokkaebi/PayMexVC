# Pay Mex — prototipo web

Prototipo para inversionistas de Pay Mex: inteligencia comercial, abastecimiento global y ejecución,
con la arquitectura de agentes de Kiilonova.

Todos los productos, proveedores, creadores y métricas son **datos de demostración**.

## Pantallas

- `#/` — tesis y cadena Descubrimiento → Entrega.
- `#/radar` — radar de oportunidades con tarjetas por deslizamiento (guardar, descartar, evidencia, cotizar).
- `#/producto/:id` — expediente: evidencia, proveedores, costo puesto en México, llegada estimada,
  simulación de escenarios y decisión (participar, lote piloto, no participar).
- `#/comparar` — oportunidades guardadas lado a lado.
- `#/operaciones` — solicitudes de cotización y seguimiento de pedidos.
- `#/agentes` — centro de control: meta-orquestador y 33 agentes (simulación).
- `#/inversionistas` — modelo de negocio, Kiilonova, qué demostrar y entregables.

## Desarrollo

```bash
npm install
npm run dev
npm test
npm run build
```

## Modelo de costo puesto

`src/lib/landedCost.ts`: valor en aduana = FOB + flete + seguro; IGI sobre valor en aduana;
DTA 8 al millar; IVA 16 % sobre (valor en aduana + IGI + DTA), acreditable. Las tasas de IGI por
producto son ilustrativas y deben validarse con un agente aduanal.

El estado del usuario (guardadas, descartadas, cotizaciones) se guarda solo en `localStorage`.
