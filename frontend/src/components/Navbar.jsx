import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { items } = useCart();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="navbar">
      <Link className="brand" to="/">Ecommerce Starter</Link>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/admin">Admin</NavLink>
        <NavLink to="/cart">Cart ({itemCount})</NavLink>
      </nav>
    </header>
  );
}
