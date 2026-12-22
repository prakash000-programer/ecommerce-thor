import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";
import { getProductById } from "../../services/api.js";

function getInitials(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getProductById(id).then((item) => {
      if (!active) return;
      setProduct(item);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <p className="section-subtitle">Loading product details...</p>;
  }

  if (!product) {
    return (
      <div className="empty-state">
        <h2>Product not found</h2>
        <p>The item you are looking for is unavailable or was removed.</p>
        <Link className="button-link" to="/">Back to shop</Link>
      </div>
    );
  }

  return (
    <section>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Shop</Link>
        <span aria-hidden="true">/</span>
        <span>{product.category || "Featured"}</span>
        <span aria-hidden="true">/</span>
        <span>{product.name}</span>
      </nav>

      <div className="detail-grid">
        <div className="detail-media" style={{ background: product.accent }} aria-hidden="true">
          {getInitials(product.name)}
        </div>

        <div className="detail-info">
          <div className="product-meta">
            <span>{product.category || "Featured"}</span>
            <span className="product-rating">
              ★ {Number(product.rating || 4.8).toFixed(1)} ({product.reviews || 24} reviews)
            </span>
          </div>
          <h1>{product.name}</h1>
          <div className="detail-price">${Number(product.price).toFixed(2)}</div>
          <p className="detail-desc">{product.description}</p>

          {Array.isArray(product.features) && product.features.length > 0 && (
            <ul className="feature-list">
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          )}

          <div className="detail-actions">
            <div className="qty-control" aria-label="Quantity">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>
            <button
              type="button"
              className="btn-lg"
              onClick={() => addToCart(product, quantity)}
            >
              Add to cart — ${(Number(product.price) * quantity).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
