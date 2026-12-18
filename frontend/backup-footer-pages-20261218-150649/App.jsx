import { Routes, Route } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import Home from "./pages/Home"
import Shop from "./pages/Shop"
import ProductDetails from "./pages/ProductDetails"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import OrderSuccess from "./pages/OrderSuccess"
import Wishlist from "./pages/Wishlist"
import About from "./pages/About"
import Auth from "./pages/Auth"
import InformationPage from "./pages/InformationPage"
import Offers from "./pages/Offers"
import Contact from "./pages/Contact"
import { CartProvider } from "./context/CartContext"
import { WishlistProvider } from "./context/WishlistContext"

function StorePages() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/chikankari" element={<Shop initialCategory="Chikankari" />} />
        <Route path="/sarees" element={<Shop initialCategory="Sarees" />} />
        <Route path="/festive" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success/:id" element={<OrderSuccess />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/about" element={<About />} />
        <Route path="/terms" element={<InformationPage />} />
        <Route path="/shipping-policy" element={<InformationPage />} />
        <Route path="/return-policy" element={<InformationPage />} />
        <Route path="/cancellation-policy" element={<InformationPage />} />
        <Route path="/privacy-policy" element={<InformationPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<InformationPage />} />
        <Route path="/authenticity" element={<InformationPage />} />
        <Route path="/careers" element={<InformationPage />} />
        <Route path="/track-order" element={<InformationPage />} />
        <Route path="/payment-security" element={<InformationPage />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/new-arrivals" element={<Shop initialCollection="new-arrivals" />} />
        <Route path="/sitemap" element={<InformationPage />} />
        <Route path="/blogs" element={<InformationPage />} />
        <Route path="/our-craft" element={<InformationPage />} />
        <Route path="/testimonials" element={<InformationPage />} />
        <Route path="/our-heritage" element={<InformationPage />} />
        <Route path="/sustainability" element={<InformationPage />} />
        <Route path="/size-guide" element={<InformationPage />} />
        <Route path="/grievance-redressal" element={<InformationPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </MainLayout>
  )
}

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Routes>
          <Route path="/login" element={<Auth mode="login" />} />
          <Route path="/register" element={<Auth mode="register" />} />
          <Route path="/forgot-password" element={<Auth mode="forgot" />} />
          <Route path="*" element={<StorePages />} />
        </Routes>
      </WishlistProvider>
    </CartProvider>
  )
}

export default App




