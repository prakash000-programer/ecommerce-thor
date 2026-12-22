const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function getProducts({ signal } = {}) {
  const response = await fetch(`${API_URL}/products`, { signal });
  if (!response.ok) {
    throw new Error(`Could not load products (${response.status})`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Unexpected response format while loading products");
  }
  return data;
}

/**
 * Resolves a single product by ID using the existing GET /api/products endpoint.
 * Note: The backend does not yet expose GET /api/products/:id. Once that route
 * is added, this helper can switch to fetching `${API_URL}/products/${id}`.
 */
export async function getProductById(productId, { signal } = {}) {
  const normalizedId = String(productId ?? "").trim();
  if (!normalizedId) {
    return null;
  }

  const products = await getProducts({ signal });
  return products.find((item) => String(item?.id) === normalizedId) || null;
}
