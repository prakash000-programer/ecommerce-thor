import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import {
  formatPrice,
  getProductCategory,
  getProductStock,
} from "../utils/productUtils.js";
import ProductImage from "./ProductImage.jsx";

function getInitials(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);

  const category = getProductCategory(product);
  const stock = getProductStock(product);
  const detailPath = `/products/${encodeURIComponent(String(product.id))}`;

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleAddToCart() {
    if (!stock.canPurchase) {
      return;
    }
    addToCart(product);
    setJustAdded(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <article className="product-card">
      <Link
        className="product-image-link"
        to={`/product/${product.id}`}
        aria-label={`View details for ${product.name}`}
      >
        <div className="product-image" style={{ background: product.accent }}>
          {product.tag && <span className="product-tag">{product.tag}</span>}
          <span aria-hidden="true">{getInitials(product.name)}</span>
        </div>
      </Link>

      <div className="product-body">
        <div className="product-meta">
          <span>{product.category || "Featured"}</span>
          <span className="product-rating">★ {Number(product.rating || 4.8).toFixed(1)}</span>
        </div>
        <h3>
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="product-desc">{product.description}</p>
        <div className="product-card-footer">
          <strong className="price">${Number(product.price).toFixed(2)}</strong>
          <button type="button" className="btn-sm" onClick={() => addToCart(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
