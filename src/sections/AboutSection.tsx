import React from 'react'

export const AboutSection: React.FC = () => {
  return (
    <section className="page-section-top bg-white">
      <div className="container container-narrow">
        <h2 className="mb-3 text-center text-md-start">Acerca del proyecto</h2>
        <p className="text-muted text-center text-md-start">
          Esta aplicación demuestra el consumo de una API REST usando una SPA con React.
        </p>

        <div className="row mt-4 g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title">Frontend</h5>
                <ul className="mb-0">
                  <li>React</li>
                  <li>TypeScript</li>
                  <li>Vite</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title">Estilos</h5>
                <ul className="mb-0">
                  <li>Bootstrap 5</li>
                  <li>CSS personalizado</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title">Consumo de API</h5>
                <ul className="mb-0">
                  <li>Fetch API</li>
                  <li>Manejo de errores y estados de carga</li>
                  <li>Paginación y modal de detalle</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
