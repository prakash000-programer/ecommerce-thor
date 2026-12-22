import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";

export default function Cart() {
  const { items, removeFromCart } = useCart();
  const total = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

  return (
    <section>
      <h1>Your cart</h1>
      {items.length === 0 ? (
        <p>Your cart is empty. <Link to="/">Browse products</Link>.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.id}>
                <span>{item.name} × {item.quantity}</span>
                <span>${(Number(item.price) * item.quantity).toFixed(2)}</span>
                <button type="button" onClick={() => removeFromCart(item.id)}>Remove</button>
              </li>
            ))}
          </ul>
          <p className="cart-total">Total: ${total.toFixed(2)}</p>
          <Link className="button-link" to="/payment">Continue to checkout</Link>
        </>
      )}
    </section>
  );
}
