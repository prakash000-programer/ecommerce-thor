import { useState } from "react";

export default function Admin() {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("Admin authentication is not connected yet. Configure a secure backend login to continue.");
  }

  return (
    <section className="admin-login">
      <div className="admin-login-intro">
        <span className="admin-mark" aria-hidden="true">A</span>
        <p className="admin-kicker">STORE CONTROL CENTER</p>
        <h1>Everything your store needs, in one place.</h1>
        <p className="admin-intro-copy">
          Sign in to manage products, keep an eye on orders, and take care of your store.
        </p>
        <div className="admin-preview">
          <span className="admin-preview-dot" />
          <span>Admin workspace</span>
          <span className="admin-preview-label">Secure access</span>
        </div>
      </div>

      <div className="admin-login-panel">
        <div className="admin-login-heading">
          <p className="admin-kicker">WELCOME BACK</p>
          <h2>Admin sign in</h2>
          <p>Enter your account details to continue.</p>
        </div>
        <form className="admin-login-form" onSubmit={handleSubmit}>
          <label htmlFor="admin-email">Email address</label>
          <input
            id="admin-email"
            name="email"
            type="email"
            autoComplete="username"
            placeholder="you@store.com"
            required
          />

          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
          />

          <button type="submit">Sign in to admin</button>
          {message && <p className="admin-login-message" role="status">{message}</p>}
        </form>
        <p className="admin-login-footnote">
          This sign-in screen is a UI starter. Authentication must be implemented on the backend.
        </p>
      </div>
    </section>
  );
}
