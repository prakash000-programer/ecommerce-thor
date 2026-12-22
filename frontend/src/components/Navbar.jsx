import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { items } = useCart();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="navbar">
      <Link className="brand" to="/">Ecommerce Starter</Link>
      <nav aria-label="Main navigation">
        <Link to="/">Home</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/cart">Cart ({itemCount})</Link>
      </nav>
    </header>
  );
}
