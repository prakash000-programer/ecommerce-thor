import { useState } from "react";
import { FALLBACK_PRODUCTS, SAMPLE_ORDERS } from "../../data/catalog.js";

export default function ProductManagement() {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Accessories");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("10");

  function handleAdd(event) {
    event.preventDefault();
    if (!name.trim() || !price) return;
    setProducts((current) => [
      {
        id: `custom-${Date.now()}`,
        name: name.trim(),
        category,
        price: Number(price),
        stock: Number(stock) || 0,
        description: "Added in admin preview.",
      },
      ...current,
    ]);
    setName("");
    setPrice("");
    setStock("10");
  }

  function handleRemove(id) {
    setProducts((current) => current.filter((item) => item.id !== id));
  }

  return (
    <div style={{ display: "grid", gap: "1.25rem" }}>
      <form className="card" onSubmit={handleAdd}>
        <h3>Add Product (Preview)</h3>
        <div className="form-grid" style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr auto", alignItems: "end" }}>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="prod-name">Product name</label>
            <input
              id="prod-name"
              className="input"
              placeholder="e.g. Terra Laptop Stand"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="prod-cat">Category</label>
            <select
              id="prod-cat"
              className="select"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="Audio">Audio</option>
              <option value="Wearables">Wearables</option>
              <option value="Workspace">Workspace</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="prod-price">Price ($)</label>
            <input
              id="prod-price"
              type="number"
              min="0"
              step="0.01"
              className="input"
              placeholder="79.00"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              required
            />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="prod-stock">Stock</label>
            <input
              id="prod-stock"
              type="number"
              min="0"
              className="input"
              value={stock}
              onChange={(event) => setStock(event.target.value)}
              required
            />
          </div>
          <button type="submit">Add</button>
        </div>
      </form>

      <div className="card">
        <h3>Product Catalog ({products.length})</h3>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => {
                const lowStock = (product.stock ?? 0) <= 6;
                return (
                  <tr key={product.id}>
                    <td><strong>{product.name}</strong></td>
                    <td>{product.category}</td>
                    <td>${Number(product.price).toFixed(2)}</td>
                    <td>{product.stock ?? 0}</td>
                    <td>
                      <span className={`status-pill ${lowStock ? "status-low-stock" : "status-in-stock"}`}>
                        {lowStock ? "Low stock" : "In stock"}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn-danger btn-sm"
                        onClick={() => handleRemove(product.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
