import React from 'react'
import umgLogo from '../assets/umg-logo.png'

export const HomeSection: React.FC = () => {
  return (
    <section className="page-section bg-light">
      <div className="container container-narrow">
        <div className="row align-items-center g-4">
          <div className="col-12 col-md-3 text-center">
            <img
              src={umgLogo}
              alt="Logo UMG"
              className="home-logo img-fluid mb-3 mb-md-0"
            />
          </div>
          <div className="col-12 col-md-9">
            <h1 className="mb-3">Consumo de API con React + TypeScript</h1>
            <p className="lead mb-1"><strong>Nombre:</strong> Daniel Antonio Ojeda Martinez</p>
            <p className="lead mb-1"><strong>Carnet:</strong> 1790-22-8309</p>
            <p className="mb-0"><strong>Correo:</strong> dojedam@miumg.edu.gt</p>
          </div>
        </div>
      </div>
    </section>
  )
}
