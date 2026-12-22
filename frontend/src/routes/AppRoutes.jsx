import { Route, Routes } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import Admin from "../pages/Admin/Admin.jsx";
import Cart from "../pages/Cart/Cart.jsx";
import Home from "../pages/Home/Home.jsx";
import Payment from "../pages/Payment/Payment.jsx";
import ProductDetails from "../pages/ProductDetails/ProductDetails.jsx";
import Products from "../pages/Products/Products.jsx";

export default function AppRoutes() {
  return (
    <>
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:productId" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
