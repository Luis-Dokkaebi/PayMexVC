/**
 * Nivel de certeza de cada dato. La plataforma debe distinguir siempre
 * entre datos verificados, estimaciones, hipótesis y demostraciones.
 */
export type EvidenceStatus = 'verificado' | 'estimado' | 'hipotesis' | 'demostracion'

export type Platform = 'TikTok' | 'Instagram' | 'Facebook' | 'Marketplace' | 'Búsquedas'

export interface Signal {
  readonly platform: Platform
  readonly kind: 'Publicación' | 'Comentario' | 'Creador' | 'Tendencia'
  readonly author: string
  readonly summary: string
  readonly metric: string
  readonly date: string
  readonly url: string | null
  readonly status: EvidenceStatus
}

export interface Supplier {
  readonly id: string
  readonly name: string
  readonly country: string
  readonly city: string
  readonly fobUnitUsd: number
  readonly moq: number
  readonly productionDays: number
  readonly qualityScore: number
  readonly certifications: readonly string[]
  readonly paymentTerms: string
  readonly status: EvidenceStatus
}

export interface Product {
  readonly id: string
  readonly name: string
  readonly glyph: string
  readonly hue: number
  readonly category: string
  readonly description: string
  readonly features: readonly string[]
  readonly origin: { readonly country: string; readonly city: string; readonly status: EvidenceStatus }
  readonly detectedIn: string
  readonly signals: readonly Signal[]
  readonly consumerQuestions: readonly string[]
  readonly feedback: { readonly positivePct: number; readonly themes: readonly string[]; readonly status: EvidenceStatus }
  readonly suppliers: readonly Supplier[]
  readonly freightUnitUsd: number
  readonly transitDays: number
  readonly shippingMode: string
  readonly igiPct: number
  readonly hsCode: string
  readonly retailPriceMxn: number
  readonly demandScore: number
  readonly season: string
  readonly risks: readonly string[]
  readonly opportunities: readonly string[]
}

export interface QuoteRequest {
  readonly id: string
  readonly productId: string
  readonly supplierId: string
  readonly quantity: number
  readonly notes: string
  readonly createdAt: string
}
