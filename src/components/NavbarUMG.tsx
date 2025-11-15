import React from 'react'

type View = 'inicio' | 'acerca' | 'consumo'

interface Props {
  currentView: View
  onNavigate: (view: View) => void
}

export const NavbarUMG: React.FC<Props> = ({ currentView, onNavigate }) => {
  const handleClick = (view: View) => (e: React.MouseEvent) => {
    e.preventDefault()
    onNavigate(view)
  }

  const isActive = (view: View) =>
    view === currentView ? 'nav-link active' : 'nav-link'

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <a
          className="navbar-brand"
          href="#"
          onClick={handleClick('inicio')}
        >
          UMG API
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a
                href="#"
                className={isActive('inicio')}
                onClick={handleClick('inicio')}
              >
                Inicio
              </a>
            </li>
            <li className="nav-item">
              <a
                href="#"
                className={isActive('acerca')}
                onClick={handleClick('acerca')}
              >
                Acerca de
              </a>
            </li>
            <li className="nav-item">
              <a
                href="#"
                className={isActive('consumo')}
                onClick={handleClick('consumo')}
              >
                Consumo
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
