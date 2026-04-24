import React from 'react';

// Bug 9
function StarRating({ rating }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<span key={i} className="star filled">★</span>);
    } else if (rating >= i - 0.5) {
      stars.push(<span key={i} className="star half">☆</span>);
    } else {
      stars.push(<span key={i} className="star">★</span>);
    }
  }
  return (
    <div className="stars">
      {stars}
      <span className="rating-value">({rating})</span>
    </div>
  );
}

export default function ProductCard({ product, onAddToCart, inCart }) {
  return (
    <div className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
        <span className="product-category">{product.category}</span>
      </div>
      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <StarRating rating={product.rating} />
        <div className="product-footer">
          <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
          <button
            className={`add-btn ${inCart ? 'in-cart' : ''}`}
            onClick={() => onAddToCart(product)}
            disabled={inCart}
          >
            {inCart ? '✓ Added' : '+ Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
