import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../../components/ProductCard.jsx";
import { EmptyState, ErrorState, LoadingState } from "../../components/StatusState.jsx";
import { getProducts } from "../../services/api.js";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    getProducts({ signal: controller.signal })
      .then((data) => {
        setProducts(data);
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
  }, [reloadKey]);

  return (
    <section>
      <div className="hero">
        <p className="eyebrow">Your store starts here</p>
        <h1>A simple ecommerce starter</h1>
        <p>Browse our catalog, search by name, filter by category, and add items to your cart.</p>
        <div className="hero-actions">
          <Link className="button-link" to="/products">Browse all products</Link>
        </div>
      </div>

      <div className="section-heading">
        <h2>Featured Products</h2>
        <Link to="/products">View all products</Link>
      </div>

      {loading && <LoadingState message="Loading products..." />}

      {!loading && error && (
        <ErrorState
          title="Could not load products"
          message={`${error}. Check that the backend is running.`}
          onRetry={() => setReloadKey((key) => key + 1)}
        />
      )}

      {!loading && !error && products.length === 0 && (
        <EmptyState
          title="No products available yet"
          message="No products yet. Add sample products in the backend."
        />
      )}

      {!loading && !error && products.length > 0 && (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
