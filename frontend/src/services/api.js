const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function getProducts() {
  const response = await fetch(`${API_URL}/products`);
  if (!response.ok) {
    throw new Error(`Could not load products (${response.status})`);
  }
  return response.json();
}
