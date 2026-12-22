import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductImage from "../../components/ProductImage.jsx";
import { EmptyState, ErrorState, LoadingState } from "../../components/StatusState.jsx";
import { useCart } from "../../context/CartContext.jsx";
import { getProductById } from "../../services/api.js";
import {
  formatPrice,
  getProductCategory,
  getProductStock,
} from "../../utils/productUtils.js";

export default function ProductDetails() {
  const { productId } = useParams();
  const { items, addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setNotFound(false);
    setProduct(null);
    setJustAdded(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    getProductById(productId, { signal: controller.signal })
      .then((found) => {
        if (!found) {
          setNotFound(true);
        } else {
          setProduct(found);
        }
        setLoading(false);
      })
      .catch((requestError) => {
        if (requestError.name === "AbortError") {
          return;
        }
        setError(requestError.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [productId, reloadKey]);

  if (loading) {
    return <LoadingState message="Loading product details..." />;
  }

  if (error) {
    return (
      <section className="product-details-page">
        <Link className="back-link" to="/products">
          &larr; Back to products
        </Link>
        <ErrorState
          title="Could not load product"
          message={`${error}. Please verify that the backend server is running.`}
          onRetry={() => setReloadKey((key) => key + 1)}
        />
      </section>
    );
  }

  if (notFound || !product) {
    return (
      <section className="product-details-page">
        <Link className="back-link" to="/products">
          &larr; Back to products
        </Link>
        <EmptyState
          title="Product not found"
          message="We could not find a product matching that ID. It may have been removed or the link may be invalid."
          action={
            <Link className="button-link" to="/products">
              Browse all products
            </Link>
          }
        />
      </section>
    );
  }

  const category = getProductCategory(product);
  const stock = getProductStock(product);
  const cartItem = items.find((item) => String(item.id) === String(product.id));
  const quantityInCart = cartItem ? cartItem.quantity : 0;

  function handleAddToCart() {
    if (!stock.canPurchase) {
      return;
    }
    addToCart(product);
    setJustAdded(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <section className="product-details-page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link className="back-link" to="/products">
          &larr; Back to products
        </Link>
      </nav>

      <div className="product-details-card">
        <ProductImage product={product} variant="detail" />

        <div className="product-details-info">
          <div className="product-card-tags">
            <span className="badge badge-category">
              {category || "Uncategorized"}
            </span>
            <span className={`badge badge-stock badge-${stock.status}`}>
              {stock.label || "Availability not specified"}
            </span>
          </div>

          <h1>{product.name}</h1>

          <p className="product-details-price">{formatPrice(product.price)}</p>

          <p className="product-details-description">
            {product.description || "No description is available for this product yet."}
          </p>

          <div className="product-details-meta">
            <div>
              <span className="meta-label">Product ID</span>
              <span className="meta-value">{product.id}</span>
            </div>
            <div>
              <span className="meta-label">Category</span>
              <span className="meta-value">{category || "Uncategorized"}</span>
            </div>
            <div>
              <span className="meta-label">Availability</span>
              <span className="meta-value">{stock.label || "Not specified"}</span>
            </div>
          </div>

          <div className="product-details-actions">
            <button
              type="button"
              className="button-lg"
              onClick={handleAddToCart}
              disabled={!stock.canPurchase}
            >
              {!stock.canPurchase
                ? "Out of stock"
                : justAdded
                  ? "Added to cart"
                  : "Add to cart"}
            </button>
            <Link className="button-link button-secondary button-lg" to="/cart">
              View cart{quantityInCart > 0 ? ` (${quantityInCart} in cart)` : ""}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
