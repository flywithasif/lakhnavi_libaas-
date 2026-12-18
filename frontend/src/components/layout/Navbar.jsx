import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronRight
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

const navLinks = [
  { label: "HOME", to: "/" },
  { label: "SHOP ALL", to: "/shop" },
  { label: "NEW ARRIVALS", to: "/shop?collection=new-arrivals" },
  { label: "BEST SELLERS", to: "/shop?collection=best-sellers" },
  { label: "LAST PIECES", to: "/shop?collection=last-pieces" },
  { label: "SUITS", to: "/shop?category=Suits" },
  { label: "ANARKALI", to: "/shop?category=Anarkali" },
  { label: "SAREES", to: "/sarees" }
];

export default function Navbar() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const cartContext = useCart();
  const wishlistContext = useWishlist();

  const cartItems = cartContext?.items || [];
  const wishlistItems = wishlistContext?.wishlist || [];

  const cartCount = cartItems.reduce(
    (total, item) => total + (Number(item.quantity) || 1), 0
  );

  const wishlistCount = Array.isArray(wishlistItems)
    ? wishlistItems.length
    : 0;

  const handleSearch = (event) => {
    event.preventDefault();
    const query = search.trim();
    if (query) {
      navigate(`/shop?search=${encodeURIComponent(query)}`);
      setMobileOpen(false);
    }
  };

  return (
    <header className="relative z-40 w-full">
      {/* MAIN PEACH HEADER */}
      <div className="bg-[#02142E] border-b border-[#D8C9B9]">
        <div className="mx-auto grid max-w-[1800px] grid-cols-2 items-center gap-4 px-4 py-4 sm:px-7 lg:grid-cols-[190px_minmax(300px,1fr)_390px] lg:gap-6 lg:px-10 lg:py-5">

          {/* LOGO */}
          <Link to="/" className="flex w-fit shrink-0 items-center justify-center">
            <img
              src="/logo/logo.png"
              alt="Lakhnavi Libaas"
              className="h-[66px] w-[66px] object-contain sm:h-[72px] sm:w-[72px]"
            />
          </Link>

          {/* SEARCH BAR */}
          <form onSubmit={handleSearch} className="col-span-2 flex h-[42px] overflow-hidden rounded-xl border border-[#B79A70] bg-white shadow-sm sm:h-[42px] lg:col-span-1">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search for chikankari suits, sarees..."
              className="min-w-0 flex-1 bg-transparent px-4 text-sm text-[#38252A] outline-none placeholder:text-[#82716B] sm:px-6 sm:text-[15px]"
            />
            <button
              type="submit"
              className="flex shrink-0 items-center justify-center gap-2 bg-[#172640] px-4 text-sm font-medium text-white transition hover:bg-[#263B5B] sm:px-7"
            >
              <Search size={19} />
              <span className="hidden sm:inline">Search</span>
            </button>
          </form>

          {/* ACCOUNT / WISHLIST / CART */}
          <div className="hidden items-center justify-end gap-5 lg:flex xl:gap-7">

            <Link to="/login"
              style={{ color: "#FFFFFF" }}
              className="flex items-center gap-3 transition hover:opacity-80">
              <UserRound size={25} strokeWidth={1.8} color="#FFFFFF" />
              <span>
                <small style={{ color: "#FFFFFF" }} className="block text-[10px]">Hello, Sign in</small>
                <strong style={{ color: "#FFFFFF" }} className="text-[14px] font-semibold">Account</strong>
              </span>
            </Link>

            <Link to="/wishlist"
              style={{ color: "#FFFFFF" }}
              className="relative flex items-center gap-3 transition hover:opacity-80">
              <Heart size={29} strokeWidth={1.8} color="#FFFFFF" />
              <span>
                <small style={{ color: "#FFFFFF" }} className="block text-[10px]">Saved</small>
                <strong style={{ color: "#FFFFFF" }} className="text-[14px] font-semibold">Wishlist</strong>
              </span>
              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A65B43] px-1 text-[9px] text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link to="/cart"
              style={{ color: "#FFFFFF" }}
              className="relative flex items-center gap-3 transition hover:opacity-80">
              <ShoppingBag size={29} strokeWidth={1.8} color="#FFFFFF" />
              <span>
                <small style={{ color: "#FFFFFF" }} className="block text-[10px]">Shopping</small>
                <strong style={{ color: "#FFFFFF" }} className="text-[14px] font-semibold">Cart</strong>
              </span>
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C96A4B] px-1 text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            </Link>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="col-span-1 flex items-center justify-end gap-4 lg:hidden">
            <Link to="/wishlist" aria-label="Wishlist" className="relative text-[#38252A]">
              <Heart size={23} />
              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-2 rounded-full bg-[#172640] px-1.5 text-[9px] text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link to="/cart" aria-label="Cart" className="relative text-[#38252A]">
              <ShoppingBag size={23} />
              <span className="absolute -right-2 -top-2 rounded-full bg-[#172640] px-1.5 text-[9px] text-white">
                {cartCount}
              </span>
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="text-[#38252A]"
            >
              {mobileOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>
        </div>
      </div>

      {/* MINT GREEN NAVIGATION */}
      <nav className="hidden border-b border-[#E8BFB5] bg-[#F7DCD5] lg:block">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-5 overflow-x-auto px-8">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="group relative flex h-[42px] shrink-0 items-center text-[12px] font-semibold tracking-[0.6px] transition hover:text-[#D8BD83]" style={{ color: "#172640" }}
            >
              {item.label}
              <span className="absolute bottom-0 left-0 h-[3px] w-0 rounded-full bg-[#96764E] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="absolute left-0 top-full z-50 w-full border-t border-[#D8C4B5] bg-[#F7DCD5] px-5 py-4 shadow-xl lg:hidden">
          <div className="mb-4 grid grid-cols-2 gap-3">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg border border-[#D9B9A8] bg-white/60 p-3 text-sm font-medium text-[#38252A]"
            >
              <UserRound size={18} /> My Account
            </Link>
            <Link
              to="/cart"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg border border-[#D9B9A8] bg-white/60 p-3 text-sm font-medium text-[#38252A]"
            >
              <ShoppingBag size={18} /> My Cart
            </Link>
          </div>

          <div className="divide-y divide-[#DCC8BA]">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3 text-[13px] font-semibold tracking-wide text-[#38252A]"
              >
                {item.label}
                <ChevronRight size={16} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}













