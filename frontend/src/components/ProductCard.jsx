import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import {
  formatPrice,
  getProductCategory,
  getProductStock,
} from "../utils/productUtils.js";
import ProductImage from "./ProductImage.jsx";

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
      <Link className="product-card-media" to={detailPath} aria-label={`View ${product.name}`}>
        <ProductImage product={product} />
      </Link>

      <div className="product-card-body">
        <div className="product-card-tags">
          {category && <span className="badge badge-category">{category}</span>}
          {stock.label && (
            <span className={`badge badge-stock badge-${stock.status}`}>{stock.label}</span>
          )}
        </div>

        <h3 className="product-card-title">
          <Link to={detailPath}>{product.name}</Link>
        </h3>

        {product.description && (
          <p className="product-card-description">{product.description}</p>
        )}
      </div>

      <div className="product-card-footer">
        <strong className="product-price">{formatPrice(product.price)}</strong>
        <div className="product-card-actions">
          <Link className="button-link button-secondary button-sm" to={detailPath}>
            Details
          </Link>
          <button
            type="button"
            className="button-sm"
            onClick={handleAddToCart}
            disabled={!stock.canPurchase}
          >
            {!stock.canPurchase ? "Out of stock" : justAdded ? "Added" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
