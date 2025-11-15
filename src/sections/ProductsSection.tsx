import React, { useEffect, useState } from 'react'
import { getProducts, getProductById } from '../api/productsApi'
import type { Product } from '../types/product'
import { ProductCard } from '../components/ProductCard'
import { ProductModal } from '../components/ProductModal'

const ITEMS_PER_PAGE = 15 // mínimo 15 elementos en la página

export const ProductsSection: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [currentPage, setCurrentPage] = useState(1)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selected, setSelected] = useState<Product | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [detailError, setDetailError] = useState<string | null>(null)

  // Cargar lista de cocteles
  useEffect(() => {
    const load = async () => {
      try {
        const data = await getProducts()
        setProducts(data)
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message)
        } else {
          setError('Error desconocido al cargar cocteles')
        }
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const visibleProducts = products.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const changePage = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
  }

  const handleCardClick = async (id: string) => {
    setIsModalOpen(true)
    setDetailLoading(true)
    setDetailError(null)
    setSelected(null)

    try {
      const drink = await getProductById(id)
      setSelected(drink)
    } catch (err: unknown) {
      if (err instanceof Error) {
        setDetailError(err.message)
      } else {
        setDetailError('Error desconocido al cargar el detalle')
      }
    } finally {
      setDetailLoading(false)
    }
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelected(null)
    setDetailError(null)
  }

  return (
    <section className="page-section-top bg-light">
      <div className="container">
        <h2>Consumo de API: Catálogo de cocteles</h2>
        <p className="text-muted">
          Ejemplo de consumo de la API TheCocktailDB. Haz clic en un cóctel para ver el detalle.
        </p>

        {loading && <p>Cargando cocteles...</p>}
        {error && <p className="text-danger">Error: {error}</p>}

        {!loading && !error && (
          <>
            <div className="row mt-4">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => handleCardClick(product.id)}
                />
              ))}

              {visibleProducts.length === 0 && (
                <p>No hay cocteles para mostrar.</p>
              )}
            </div>

            {/* Paginación */}
            {totalPages > 1 && (
              <nav aria-label="Navegación de página" className="mt-4">
                <ul className="pagination justify-content-center flex-wrap">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button
                      className="page-link"
                      onClick={() => changePage(currentPage - 1)}
                    >
                      Anterior
                    </button>
                  </li>

                  {Array.from({ length: totalPages }).map((_, index) => {
                    const page = index + 1
                    return (
                      <li
                        key={page}
                        className={`page-item ${
                          page === currentPage ? 'active' : ''
                        }`}
                      >
                        <button
                          className="page-link"
                          onClick={() => changePage(page)}
                        >
                          {page}
                        </button>
                      </li>
                    )
                  })}

                  <li
                    className={`page-item ${
                      currentPage === totalPages ? 'disabled' : ''
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => changePage(currentPage + 1)}
                    >
                      Siguiente
                    </button>
                  </li>
                </ul>
              </nav>
            )}
          </>
        )}

        <ProductModal
          isOpen={isModalOpen}
          product={selected}
          loading={detailLoading}
          error={detailError}
          onClose={handleCloseModal}
        />
      </div>
    </section>
  )
}
