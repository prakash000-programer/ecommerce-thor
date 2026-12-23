import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { itemCount } = useCart();

  return (
    <div className="navbar-wrap">
      <header className="navbar">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>Thor Store</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/" end>
            Shop
          </NavLink>
          <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/admin">
            Admin
          </NavLink>
          <Link className="cart-pill" to="/cart" aria-label={`Cart with ${itemCount} items`}>
            <span>Cart</span>
            <span className="cart-badge">{itemCount}</span>
          </Link>
        </nav>
      </header>
    </div>
  );
}
