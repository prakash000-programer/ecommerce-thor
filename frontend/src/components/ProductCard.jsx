import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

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
