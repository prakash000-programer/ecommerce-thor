import { FALLBACK_PRODUCTS, normalizeProduct } from "../data/catalog.js";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function getProducts() {
  try {
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) {
      throw new Error(`Could not load products (${response.status})`);
    }
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      return { products: FALLBACK_PRODUCTS, source: "demo" };
    }
    return {
      products: data.map((item, idx) => normalizeProduct(item, idx)),
      source: "api",
    };
  } catch {
    return { products: FALLBACK_PRODUCTS, source: "demo" };
  }
}

export async function getProductById(id) {
  const { products } = await getProducts();
  return products.find((product) => String(product.id) === String(id)) || null;
}
