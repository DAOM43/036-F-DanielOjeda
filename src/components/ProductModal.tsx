import React from 'react'
import type { Product } from '../types/product'

interface Props {
  isOpen: boolean
  product: Product | null
  loading: boolean
  error: string | null
  onClose: () => void
}

export const ProductModal: React.FC<Props> = ({
  isOpen,
  product,
  loading,
  error,
  onClose,
}) => {
  if (!isOpen) return null

  const title = product?.name ?? 'Detalle del cóctel'

  return (
    <div className="modal-backdrop-custom" onClick={onClose}>
      <div
        className="modal-dialog modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            {loading && <p>Cargando detalle...</p>}

            {!loading && error && (
              <p className="text-danger mb-0">{error}</p>
            )}

            {!loading && !error && product && (
              <>
                <img
                  src={product.thumbnail}
                  alt={product.name}
                  className="img-fluid mb-3 product-modal-image"
                />

                {product.category && (
                  <p>
                    <strong>Categoría:</strong> {product.category}
                  </p>
                )}

                {product.glass && (
                  <p>
                    <strong>Vaso / Cristalería:</strong> {product.glass}
                  </p>
                )}

                {product.instructions && (
                  <p className="mb-0">
                    <strong>Instrucciones:</strong> {product.instructions}
                  </p>
                )}
              </>
            )}
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
