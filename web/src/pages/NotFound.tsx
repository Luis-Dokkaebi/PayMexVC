export function NotFound() {
  return (
    <div className="empty-page">
      <h1>No encontramos esta página.</h1>
      <p className="muted">El enlace puede estar incompleto o el expediente ya no existe.</p>
      <a className="btn btn-primary" href="#/radar">
        Ir al radar
      </a>
    </div>
  )
}
