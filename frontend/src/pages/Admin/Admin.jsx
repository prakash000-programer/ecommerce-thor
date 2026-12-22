import OrderManagement from "./OrderManagement.jsx";
import ProductManagement from "./ProductManagement.jsx";

export default function Admin() {
  return (
    <section>
      <h1>Admin</h1>
      <p className="notice">Starter page only. Add authentication and authorization before use.</p>
      <ProductManagement />
      <OrderManagement />
    </section>
  );
}
