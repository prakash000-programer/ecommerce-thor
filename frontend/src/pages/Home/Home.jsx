import { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard.jsx";
import { getProducts } from "../../services/api.js";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((requestError) => setError(requestError.message));
  }, []);

  return (
    <section>
      <div className="hero">
        <p className="eyebrow">Your store starts here</p>
        <h1>A simple ecommerce starter</h1>
        <p>Build your storefront, product catalog, and checkout on top of this template.</p>
      </div>
      <h2>Products</h2>
      {error && <p role="alert">{error}. Check that the backend is running.</p>}
      {!error && products.length === 0 && <p>No products yet. Add sample products in the backend.</p>}
      <div className="product-grid">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}
