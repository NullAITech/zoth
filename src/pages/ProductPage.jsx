import React from 'react';
import { Link } from 'react-router-dom';
import { ProductShowcase } from '../components/ProductShowcase';
import { productById } from '../data/showcases';

export function ProductPage({ id }) {
  const product = productById(id);
  return (
    <div className="container">
      <ProductShowcase product={product} depth="page" />
      <p className="showcase-back">
        <Link to="/">All four parts of Zoth</Link>
      </p>
    </div>
  );
}
