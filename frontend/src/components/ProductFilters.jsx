import { ALL_CATEGORIES, SORT_OPTIONS } from "../utils/productUtils.js";

export default function ProductFilters({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  resultCount,
  totalCount,
  onClearAll,
}) {
  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== ALL_CATEGORIES ||
    sortBy !== "default";

  return (
    <div className="catalog-controls" aria-label="Filter and sort products">
      <div className="catalog-toolbar">
        <div className="search-field">
          <label className="sr-only" htmlFor="product-search">
            Search products by name
          </label>
          <input
            id="product-search"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search products by name..."
            autoComplete="off"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
            >
              Clear
            </button>
          )}
        </div>

        <div className="filter-selects">
          <div className="select-field">
            <label htmlFor="product-category">Category</label>
            <select
              id="product-category"
              value={selectedCategory}
              onChange={(event) => onCategoryChange(event.target.value)}
            >
              <option value={ALL_CATEGORIES}>All categories</option>
              {selectedCategory !== ALL_CATEGORIES && !categories.includes(selectedCategory) && (
                <option value={selectedCategory}>{selectedCategory}</option>
              )}
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="select-field">
            <label htmlFor="product-sort">Sort by</label>
            <select
              id="product-sort"
              value={sortBy}
              onChange={(event) => onSortChange(event.target.value)}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {categories.length > 0 && (
        <div className="category-chips" role="group" aria-label="Filter by category">
          <button
            type="button"
            className={`chip ${selectedCategory === ALL_CATEGORIES ? "chip-active" : ""}`}
            onClick={() => onCategoryChange(ALL_CATEGORIES)}
            aria-pressed={selectedCategory === ALL_CATEGORIES}
          >
            All products
          </button>
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`chip ${isActive ? "chip-active" : ""}`}
                onClick={() => onCategoryChange(category)}
                aria-pressed={isActive}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="catalog-meta">
        <p aria-live="polite">
          Showing <strong>{resultCount}</strong> of <strong>{totalCount}</strong>{" "}
          {totalCount === 1 ? "product" : "products"}
          {categories.length === 0 && totalCount > 0 && (
            <span className="meta-hint"> · Categories will appear once provided by the API</span>
          )}
        </p>
        {hasActiveFilters && (
          <button type="button" className="text-button" onClick={onClearAll}>
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
