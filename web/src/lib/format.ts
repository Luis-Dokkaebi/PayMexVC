const mxn = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 })
const mxnCents = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 })
const usd = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 })
const int = new Intl.NumberFormat('es-MX')
const date = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short', year: 'numeric' })

export const fmtMxn = (n: number): string => mxn.format(n)
export const fmtMxnCents = (n: number): string => mxnCents.format(n)
export const fmtUsd = (n: number): string => usd.format(n)
export const fmtInt = (n: number): string => int.format(n)
export const fmtPct = (n: number): string => `${(n * 100).toFixed(1)} %`
export const fmtDate = (d: Date): string => date.format(d)
