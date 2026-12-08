import { useEffect } from 'react'
import { Layout } from './components/Layout'
import { useRoute } from './lib/router'
import type { Route } from './lib/router'
import { Agents } from './pages/Agents'
import { Compare } from './pages/Compare'
import { Home } from './pages/Home'
import { Investors } from './pages/Investors'
import { NotFound } from './pages/NotFound'
import { Operations } from './pages/Operations'
import { Product } from './pages/Product'
import { Radar } from './pages/Radar'

function Page({ route }: { readonly route: Route }) {
  switch (route.name) {
    case 'home':
      return <Home />
    case 'radar':
      return <Radar />
    case 'product':
      return <Product key={route.id} id={route.id} quote={route.quote} />
    case 'compare':
      return <Compare />
    case 'agents':
      return <Agents />
    case 'operations':
      return <Operations />
    case 'investors':
      return <Investors />
    default:
      return <NotFound />
  }
}

export default function App() {
  const route = useRoute()
  const pageKey = route.name === 'product' ? `product-${route.id}` : route.name
  const keepScroll = route.name === 'product' && route.quote

  useEffect(() => {
    // La solicitud de cotización hace su propio desplazamiento hacia el formulario.
    if (!keepScroll) window.scrollTo(0, 0)
  }, [pageKey, keepScroll])

  return (
    <Layout route={route}>
      <Page route={route} />
    </Layout>
  )
}
