import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../../components/ProductCard.jsx";
import ProductFilters from "../../components/ProductFilters.jsx";
import { EmptyState, ErrorState, LoadingState } from "../../components/StatusState.jsx";
import { getProducts } from "../../services/api.js";
import {
  ALL_CATEGORIES,
  SORT_OPTIONS,
  extractCategories,
  filterAndSortProducts,
} from "../../utils/productUtils.js";

const VALID_SORT_VALUES = new Set(SORT_OPTIONS.map((option) => option.value));

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const searchQuery = searchParams.get("search") || "";
  const selectedCategory = searchParams.get("category") || ALL_CATEGORIES;
  const rawSort = searchParams.get("sort") || "default";
  const sortBy = VALID_SORT_VALUES.has(rawSort) ? rawSort : "default";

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

  const categories = useMemo(() => extractCategories(products), [products]);

  const visibleProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        searchQuery,
        selectedCategory,
        sortBy,
      }),
    [products, searchQuery, selectedCategory, sortBy],
  );

  function updateParams(updates) {
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(updates)) {
      if (!value || (key === "category" && value === ALL_CATEGORIES) || (key === "sort" && value === "default")) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    }
    setSearchParams(next, { replace: true });
  }

  function handleClearAll() {
    setSearchParams({}, { replace: true });
  }

  return (
    <section className="catalog-page">
      <div className="catalog-header">
        <p className="eyebrow">Store Catalog</p>
        <h1>All Products</h1>
        <p className="catalog-subtitle">
          Browse our latest products, search by name, filter by category, and sort your results.
        </p>
      </div>

      {loading && <LoadingState message="Loading product catalog..." />}

      {!loading && error && (
        <ErrorState
          title="Unable to load products"
          message={`${error}. Please verify that the backend server is running and try again.`}
          onRetry={() => setReloadKey((key) => key + 1)}
        />
      )}

      {!loading && !error && products.length === 0 && (
        <EmptyState
          title="No products available"
          message="The catalog is currently empty. Add products in the backend and refresh this page."
          action={
            <button type="button" onClick={() => setReloadKey((key) => key + 1)}>
              Refresh catalog
            </button>
          }
        />
      )}

      {!loading && !error && products.length > 0 && (
        <>
          <ProductFilters
            searchQuery={searchQuery}
            onSearchChange={(value) => updateParams({ search: value })}
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={(value) => updateParams({ category: value })}
            sortBy={sortBy}
            onSortChange={(value) => updateParams({ sort: value })}
            resultCount={visibleProducts.length}
            totalCount={products.length}
            onClearAll={handleClearAll}
          />

          {visibleProducts.length === 0 ? (
            <EmptyState
              title="No matching products"
              message="Try adjusting your search query or clearing your active category filter."
              action={
                <button type="button" onClick={handleClearAll}>
                  Clear filters
                </button>
              }
            />
          ) : (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
