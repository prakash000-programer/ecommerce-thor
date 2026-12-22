import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <div className="product-image" aria-hidden="true">Product</div>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <div className="product-card-footer">
        <strong>${Number(product.price).toFixed(2)}</strong>
        <button type="button" onClick={() => addToCart(product)}>Add to cart</button>
      </div>
    </article>
  );
}
