import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <strong>Thor Store</strong> — Modern everyday essentials.
        </div>
        <div className="footer-links">
          <Link to="/">Shop</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/payment">Checkout</Link>
          <Link to="/admin">Admin</Link>
        </div>
        <div>© {new Date().getFullYear()} Thor Store</div>
      </div>
    </footer>
  );
}
