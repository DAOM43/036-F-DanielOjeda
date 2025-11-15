import React from 'react'
import type { Product } from '../types/product'

interface Props {
  product: Product
  onClick: () => void
}

export const ProductCard: React.FC<Props> = ({ product, onClick }) => {
  return (
    <div className="col-sm-6 col-md-4 col-lg-3 mb-4">
      <div className="card h-100 product-card" onClick={onClick} role="button">
        <img
          src={product.thumbnail}
          className="card-img-top product-image"
          alt={product.name}
        />
        <div className="card-body d-flex flex-column">
          <h6
            className="card-title mb-2 text-truncate"
            title={product.name}
          >
            {product.name}
          </h6>

          <button
            type="button"
            className="btn btn-outline-primary btn-sm mt-auto"
          >
            Ver detalle
          </button>
        </div>
      </div>
    </div>
  )
}
