import React, { useState } from 'react'
import { NavbarUMG } from './components/NavbarUMG'
import { HomeSection } from './sections/HomeSection'
import { AboutSection } from './sections/AboutSection'
import { ProductsSection } from './sections/ProductsSection'

type View = 'inicio' | 'acerca' | 'consumo'

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('inicio')

  const renderView = () => {
    switch (currentView) {
      case 'inicio':
        return <HomeSection />
      case 'acerca':
        return <AboutSection />
      case 'consumo':
        return <ProductsSection />
      default:
        return <HomeSection />
    }
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <NavbarUMG currentView={currentView} onNavigate={setCurrentView} />
      <main className="flex-grow-1">
        {renderView()}
      </main>
      <footer className="py-3 bg-dark text-light text-center mt-auto">
        <small>
          © {new Date().getFullYear()} Universidad Mariano Gálvez - Consumo API
        </small>
      </footer>
    </div>
  )
}

export default App
