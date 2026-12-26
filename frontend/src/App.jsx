import { useEffect } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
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
import Offers from "./pages/Offers"
import Contact from "./pages/Contact"
import { CartProvider } from "./context/CartContext"
import { AccountProvider } from "./context/AccountContext"
import { WishlistProvider } from "./context/WishlistContext"
import { StoreDataProvider } from "./context/StoreDataContext"
import AdminLayout from "./admin/layouts/AdminLayout"
import AdminDashboard from "./admin/pages/AdminDashboard"
import AdminAnalytics from "./admin/pages/AdminAnalytics"
import AdminReports from "./admin/pages/AdminReports"
import AdminModulePage from "./admin/pages/AdminModulePage"
import Payments from "./admin/pages/Payments"
import Shipping from "./admin/pages/Shipping"
import Categories from "./admin/pages/Categories"
import AdminLogin from "./admin/pages/AdminLogin"


import Terms from "./pages/footer-pages/Terms"
import ShippingPolicy from "./pages/footer-pages/ShippingPolicy"
import ReturnPolicy from "./pages/footer-pages/ReturnPolicy"
import CancellationPolicy from "./pages/footer-pages/CancellationPolicy"
import PrivacyPolicy from "./pages/footer-pages/PrivacyPolicy"
import FAQ from "./pages/footer-pages/FAQ"
import Authenticity from "./pages/footer-pages/Authenticity"
import Careers from "./pages/footer-pages/Careers"
import TrackOrder from "./pages/footer-pages/TrackOrder"
import PaymentSecurity from "./pages/footer-pages/PaymentSecurity"
import Sitemap from "./pages/footer-pages/Sitemap"
import Blogs from "./pages/footer-pages/Blogs"
import OurCraft from "./pages/footer-pages/OurCraft"
import Testimonials from "./pages/footer-pages/Testimonials"
import OurHeritage from "./pages/footer-pages/OurHeritage"
import Sustainability from "./pages/footer-pages/Sustainability"
import SizeGuide from "./pages/footer-pages/SizeGuide"
import GrievanceRedressal from "./pages/footer-pages/GrievanceRedressal"

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    })
  }, [pathname])

  return null
}

import AccountLayout from "./pages/account/AccountLayout"
import Dashboard from "./pages/account/Dashboard"
import EditProfile from "./pages/account/EditProfile"
import AddressBook from "./pages/account/AddressBook"
import MyOrders from "./pages/account/MyOrders"
import OrderDetails from "./pages/account/OrderDetails"
import AccountTrackOrder from "./pages/account/TrackOrder"
import RaiseTicket from "./pages/account/RaiseTicket"
import MyTickets from "./pages/account/MyTickets"
import PrivacySecurity from "./pages/account/PrivacySecurity"
function StorePages() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop bannerKey="shopAll" />} />
        <Route path="/chikankari" element={<Shop initialCategory="Chikankari" bannerKey="chikankari" />} />
        <Route path="/sarees" element={<Shop initialCategory="Sarees" bannerKey="sarees" />} />
        <Route path="/festive" element={<Shop />} />\n        <Route path="/suits" element={<Shop initialCategory="Suits" bannerKey="suits" />} />\n        <Route path="/anarkali" element={<Shop initialCategory="Anarkali" bannerKey="anarkali" />} />\n        <Route path="/best-sellers" element={<Shop initialCollection="best-sellers" bannerKey="bestSellers" />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success/:id" element={<OrderSuccess />} />
        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
        <Route path="/forgot-password" element={<Auth mode="forgot" />} />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/new-arrivals" element={<Shop initialCollection="new-arrivals" bannerKey="newArrivals" />} />

        <Route path="/terms" element={<Terms />} />
        <Route path="/shipping-policy" element={<ShippingPolicy />} />
        <Route path="/return-policy" element={<ReturnPolicy />} />
        <Route path="/cancellation-policy" element={<CancellationPolicy />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/authenticity" element={<Authenticity />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/payment-security" element={<PaymentSecurity />} />
        <Route path="/sitemap" element={<Sitemap />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/our-craft" element={<OurCraft />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/our-heritage" element={<OurHeritage />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/size-guide" element={<SizeGuide />} />
        <Route path="/grievance-redressal" element={<GrievanceRedressal />} />

        <Route path="/account" element={<AccountLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<EditProfile />} />
          <Route path="addresses" element={<AddressBook />} />
          <Route path="orders" element={<MyOrders />} />
          <Route path="orders/:id" element={<OrderDetails />} />
          <Route path="track-order" element={<AccountTrackOrder />} />
          <Route path="raise-ticket" element={<RaiseTicket />} />
          <Route path="tickets" element={<MyTickets />} />
          <Route path="privacy" element={<PrivacySecurity />} />
        </Route>
        <Route path="*" element={<Home />} />
      </Routes>
    </MainLayout>
  )
}

function App() {
  return (
    <StoreDataProvider>
    <CartProvider>
      <WishlistProvider>
      <AccountProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="categories" element={<Categories />} />
            <Route path="shipping" element={<Shipping />} />
            <Route path="payments" element={<Payments />} />
            <Route path=":section" element={<AdminModulePage />} />
          </Route>
          <Route path="*" element={<StorePages />} />
        </Routes>
      </AccountProvider>
      </WishlistProvider>
    </CartProvider>
    </StoreDataProvider>
  )
}

export default App













