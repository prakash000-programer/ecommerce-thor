import { Route, Routes } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import Admin from "../pages/Admin/Admin.jsx";
import Cart from "../pages/Cart/Cart.jsx";
import Home from "../pages/Home/Home.jsx";
import Payment from "../pages/Payment/Payment.jsx";
import ProductDetail from "../pages/Product/ProductDetail.jsx";

export default function AppRoutes() {
  return (
    <>
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/admin" element={<Admin />} />
          <Route
            path="*"
            element={
              <div className="empty-state">
                <h2>Page not found</h2>
                <p>The page you requested does not exist.</p>
                <a className="button-link" href="/">Go home</a>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
