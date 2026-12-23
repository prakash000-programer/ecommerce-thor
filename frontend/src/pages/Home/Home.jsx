import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../../components/ProductCard.jsx";
import { EmptyState, ErrorState, LoadingState } from "../../components/StatusState.jsx";
import { getProducts } from "../../services/api.js";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [source, setSource] = useState("loading");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    let active = true;
    getProducts().then((result) => {
      if (!active) return;
      setProducts(result.products);
      setSource(result.source);
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.category || "Featured"));
    return ["All", ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchCat = category === "All" || (product.category || "Featured") === category;
      const matchQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating") {
      return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    return list;
  }, [products, category, search, sortBy]);

  return (
    <section>
      <div className="hero">
        <div>
          <span className="hero-badge">Winter Collection 2026</span>
          <h1>Designed for focus. Built to last.</h1>
          <p className="hero-copy">
            Discover curated audio, workspace, and carry essentials crafted with clean lines
            and reliable performance. Free shipping on orders over $150.
          </p>
          <div className="hero-actions">
            <a className="button-link btn-lg btn-hero-light" href="#catalog">
              Shop catalog
            </a>
            <Link className="button-link btn-lg btn-hero-outline" to="/admin">
              Admin portal
            </Link>
          </div>
        </div>

        <div className="hero-stats" aria-label="Store highlights">
          <div className="hero-stat-card">
            <strong>$150+</strong>
            <span>Free express shipping</span>
          </div>
          <div className="hero-stat-card">
            <strong>30-day</strong>
            <span>Hassle-free returns</span>
          </div>
          <div className="hero-stat-card">
            <strong>4.8 ★</strong>
            <span>Average customer rating</span>
          </div>
          <div className="hero-stat-card">
            <strong>2-year</strong>
            <span>Limited product warranty</span>
          </div>
        </div>
      </div>

      <div id="catalog" className="section-header">
        <div>
          <h2>Featured Products</h2>
          <p className="section-subtitle">
            Showing {filteredProducts.length} of {products.length} items
          </p>
        </div>
      </div>

      {source === "demo" && (
        <div className="notice notice-info" role="status">
          Showing demo storefront catalog. Start the backend API at <code>localhost:5000</code> to load live products.
        </div>
      )}

      <div className="toolbar">
        <div className="chip-group" role="tablist" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={`chip${category === cat ? " active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="toolbar-controls">
          <input
            type="search"
            className="input search-input"
            placeholder="Search products..."
            aria-label="Search products"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            className="select"
            aria-label="Sort products"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {source === "loading" ? (
        <p className="section-subtitle">Loading products...</p>
      ) : filteredProducts.length === 0 ? (
        <div className="empty-state">
          <h2>No matching products</h2>
          <p>Try clearing your search term or selecting a different category.</p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setCategory("All");
              setSearch("");
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
