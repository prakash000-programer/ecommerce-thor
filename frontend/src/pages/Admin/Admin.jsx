import { useState } from "react";
import { FALLBACK_PRODUCTS, SAMPLE_ORDERS } from "../../data/catalog.js";
import OrderManagement from "./OrderManagement.jsx";
import ProductManagement from "./ProductManagement.jsx";

export default function Admin() {
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [activeTab, setActiveTab] = useState("products");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("Admin authentication is not connected yet. Opening dashboard in UI preview mode.");
    setIsPreviewing(true);
  }

  if (isPreviewing) {
    const revenue = SAMPLE_ORDERS.reduce((sum, order) => sum + order.total, 0);

    return (
      <section>
        <div className="section-header">
          <div>
            <h2>Admin Dashboard</h2>
            <p className="section-subtitle">UI preview mode — connect backend auth &amp; APIs for live data.</p>
          </div>
          <button type="button" className="btn-secondary btn-sm" onClick={() => setIsPreviewing(false)}>
            Sign out
          </button>
        </div>

        {message && <div className="notice notice-info">{message}</div>}

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">Demo Revenue</div>
            <div className="kpi-value">${revenue.toFixed(0)}</div>
            <div className="kpi-delta">+12.4% vs last week</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Orders</div>
            <div className="kpi-value">{SAMPLE_ORDERS.length}</div>
            <div className="kpi-delta">2 pending shipment</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Products</div>
            <div className="kpi-value">{FALLBACK_PRODUCTS.length}</div>
            <div className="kpi-delta">1 low stock alert</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Conversion</div>
            <div className="kpi-value">3.8%</div>
            <div className="kpi-delta">+0.4% this month</div>
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Admin sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "products"}
            className={`chip${activeTab === "products" ? " active" : ""}`}
            onClick={() => setActiveTab("products")}
          >
            Products
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "orders"}
            className={`chip${activeTab === "orders" ? " active" : ""}`}
            onClick={() => setActiveTab("orders")}
          >
            Orders
          </button>
        </div>

        {activeTab === "products" ? <ProductManagement /> : <OrderManagement />}
      </section>
    );
  }

  return (
    <section className="admin-login">
      <div className="admin-login-intro">
        <span className="admin-mark" aria-hidden="true">T</span>
        <p className="admin-kicker">STORE CONTROL CENTER</p>
        <h1>Everything your store needs, in one place.</h1>
        <p className="admin-intro-copy">
          Sign in to manage products, track orders, and monitor your storefront performance.
        </p>
        <div className="admin-preview">
          <span className="admin-preview-dot" />
          <span>Admin workspace</span>
          <span className="admin-preview-label">Preview ready</span>
        </div>
      </div>

      <div className="admin-login-panel">
        <div className="admin-login-heading">
          <p className="admin-kicker">WELCOME BACK</p>
          <h2>Admin sign in</h2>
          <p>Enter your account details to continue.</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="admin-email">Email address</label>
            <input
              id="admin-email"
              name="email"
              type="email"
              className="input"
              autoComplete="username"
              placeholder="admin@thorstore.com"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              name="password"
              type="password"
              className="input"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
            />
          </div>

          <div style={{ display: "grid", gap: "0.6rem", marginTop: "1rem" }}>
            <button type="submit" className="btn-lg btn-block">Sign in to admin</button>
            <button
              type="button"
              className="btn-secondary btn-block"
              onClick={() => {
                setMessage("Viewing admin dashboard in demo mode.");
                setIsPreviewing(true);
              }}
            >
              Preview dashboard UI
            </button>
          </div>
        </form>
        <p className="admin-login-footnote">
          This sign-in screen is a UI starter. Authentication must be implemented on the backend before production.
        </p>
      </div>
    </section>
  );
}
