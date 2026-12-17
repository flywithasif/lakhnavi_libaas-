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
