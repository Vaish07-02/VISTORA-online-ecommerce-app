import { useState } from 'react';

import React from 'react';
import './assets/styles.css';

const labels = { idle: 'Add to Cart', busy: 'Adding…', added: '✓ Added to cart', failed: 'Failed, try again' };

function AddButton({ onAdd }) {
  const [state, setState] = useState('idle');
  const click = async () => {
    setState('busy');
    setState((await onAdd()) ? 'added' : 'failed');
    setTimeout(() => setState('idle'), 1800);
  };
  return (
    <button className={`add-to-cart-btn ${state}`} onClick={click} disabled={state === 'busy'} aria-live="polite">
      {labels[state]}
    </button>
  );
}

export function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return <p className="no-products">No products available.</p>;
  }

  return (
    <div className="product-list">
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.product_id} className="product-card">
            <img
              src={product.images[0]}
              alt={product.name}
              className="product-image"
              loading="lazy"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/150'; // Fallback image
              }}
            />
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <p className="product-price">₹{product.price}</p>
              <AddButton onAdd={() => onAddToCart(product.product_id)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}