
import { useMemo, useState } from "react";
import {
  Search, ShoppingBag, Heart, Menu, X, ArrowUpRight,
  ChevronDown, Instagram, Plus, Minus, Trash2, SlidersHorizontal
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

const products = [
  { id: 1, name: "Noor-e-Chikankari Set", category: "Chikankari", price: 4290, old: 5490, image: "photo-1610030469983-98e550d6193c", tag: "BESTSELLER" },
  { id: 2, name: "The Gulab Anarkali", category: "Chikankari", price: 5890, old: 6990, image: "photo-1583391733956-6c78276477e7", tag: "NEW ARRIVAL" },
  { id: 3, name: "Mehr Banarasi Saree", category: "Sarees", price: 8490, old: 9990, image: "photo-1610189012906-4c8b8e7f7b1d", tag: "EXCLUSIVE" },
  { id: 4, name: "Ivory Heritage Suit", category: "Chikankari", price: 3690, old: 4590, image: "photo-1590736969955-71cc94901144", tag: "HANDCRAFTED" },
  { id: 5, name: "Rose Gold Tissue Saree", category: "Sarees", price: 7290, old: 8990, image: "photo-1617627143750-d86bc21e42bb", tag: "LIMITED" },
  { id: 6, name: "Mughal Garden Suit", category: "Chikankari", price: 4990, old: 5990, image: "photo-1594633312681-425c7b97ccd1", tag: "POPULAR" },
  { id: 7, name: "The Royal Zari Saree", category: "Sarees", price: 9490, old: 11990, image: "photo-1609357605129-26f69add5d6e", tag: "PREMIUM" },
  { id: 8, name: "Pearl White Co-ord", category: "Chikankari", price: 3290, old: 3990, image: "photo-1585487000160-6ebcfceb0d03", tag: "NEW" },
];

const photo = (id, width = 700) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

function App() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [drawer, setDrawer] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  const visibleProducts = useMemo(() => {
    let list = products.filter(p =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [category, search, sort]);

  const addToCart = (product) => {
    setCart(old => {
      const found = old.find(p => p.id === product.id);
      return found
        ? old.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p)
        : [...old, { ...product, qty: 1 }];
    });
    setDrawer("cart");
  };

  const updateQty = (id, amount) =>
    setCart(old => old.map(p =>
      p.id === id ? { ...p, qty: p.qty + amount } : p
    ).filter(p => p.qty > 0));

  const toggleWishlist = (product) =>
    setWishlist(old => old.some(p => p.id === product.id)
      ? old.filter(p => p.id !== product.id)
      : [...old, product]);

  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

  const goToShop = (cat = "All") => {
    setCategory(cat);
    setMobileMenu(false);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site-shell">
      <div className="announcement">
        COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹2,999
        <span> · </span> MADE WITH LOVE IN INDIA
      </div>

      <header className="navbar">
        <button className="icon-btn mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu">
          {mobileMenu ? <X /> : <Menu />}
        </button>
        <nav className={`nav-links ${mobileMenu ? "nav-open" : ""}`}>
          <button onClick={() => goToShop("All")}>SHOP ALL</button>
          <button onClick={() => goToShop("Chikankari")}>CHIKANKARI</button>
          <button onClick={() => goToShop("Sarees")}>SAREES</button>
          <a href="#story" onClick={() => setMobileMenu(false)}>OUR STORY</a>
        </nav>
        <a className="brand" href="#">
          <span className="brand-name">LAKHNAVI LIBAAS</span>
          <span className="brand-sub">THE ART OF ELEGANCE</span>
        </a>
        <div className="nav-actions">
          <button className="icon-btn search-toggle" onClick={() => setDrawer(drawer === "search" ? "" : "search")} aria-label="Search"><Search /></button>
          <button className="icon-btn wishlist-toggle" onClick={() => setDrawer("wishlist")} aria-label="Wishlist"><Heart /><sup>{wishlist.length || ""}</sup></button>
          <button className="icon-btn" onClick={() => setDrawer("cart")} aria-label="Shopping bag"><ShoppingBag /><sup>{cart.reduce((s,p) => s + p.qty, 0) || ""}</sup></button>
        </div>
      </header>

      <main>
        <section className="hero">
          <img className="hero-image" src={photo("photo-1610030469983-98e550d6193c", 1800)} alt="Indian luxury ethnic fashion" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <span className="eyebrow light">ROOTED IN HERITAGE · MADE FOR TODAY</span>
            <h1>Elegance, woven<br /><em>through generations.</em></h1>
            <p>Discover the timeless artistry of Lucknowi craftsmanship.</p>
            <button className="gold-button" onClick={() => goToShop("All")}>DISCOVER THE COLLECTION <ArrowUpRight size={16} /></button>
          </div>
          <span className="hero-index">01 — THE HERITAGE EDITION</span>
        </section>

        <section className="intro-section">
          <span className="eyebrow">A LEGACY OF GRACE</span>
          <h2>Some things are never<br /><em>out of fashion.</em></h2>
          <p>Inspired by the timeless beauty of Lucknow, every piece tells a story of delicate craftsmanship, thoughtful details and effortless femininity.</p>
          <span className="ornament">✳</span>
        </section>

        <section className="category-section">
          <div className="section-heading">
            <div><span className="eyebrow">CURATED FOR YOU</span><h2>Explore our <em>world</em></h2></div>
            <span className="section-note">CRAFTED TO BE CHERISHED</span>
          </div>
          <div className="category-grid">
            <button className="category-card" onClick={() => goToShop("Chikankari")}>
              <img src={photo("photo-1610030469983-98e550d6193c")} alt="Chikankari collection" />
              <span className="category-caption"><small>THE ART OF EMBROIDERY</small><strong>Chikankari</strong><span>EXPLORE COLLECTION ↗</span></span>
            </button>
            <button className="category-card" onClick={() => goToShop("Sarees")}>
              <img src={photo("photo-1617627143750-d86bc21e42bb")} alt="Saree collection" />
              <span className="category-caption"><small>AN ETERNAL CLASSIC</small><strong>Sarees</strong><span>EXPLORE COLLECTION ↗</span></span>
            </button>
          </div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading shop-heading">
            <div><span className="eyebrow">THE SIGNATURE COLLECTION</span><h2>Pieces to <em>adore.</em></h2></div>
            <p>Thoughtfully selected. Beautifully made.</p>
          </div>
          <div className="shop-toolbar">
            <div className="filter-tabs">
              {["All", "Chikankari", "Sarees"].map(c => <button key={c} className={category === c ? "active" : ""} onClick={() => setCategory(c)}>{c === "All" ? "ALL PIECES" : c.toUpperCase()}</button>)}
            </div>
            <label className="sort-select"><SlidersHorizontal size={15} /><select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option></select></label>
          </div>
          <div className="product-grid">
            {visibleProducts.map((p, i) => (
              <motion.article className="product-card" key={p.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * .07 }}>
                <div className="product-image-wrap">
                  <img src={photo(p.image)} alt={p.name} loading="lazy" />
                  <span className="product-tag">{p.tag}</span>
                  <button className={`heart-button ${wishlist.some(w => w.id === p.id) ? "hearted" : ""}`} onClick={() => toggleWishlist(p)} aria-label="Add to wishlist"><Heart size={18} fill={wishlist.some(w => w.id === p.id) ? "currentColor" : "none"} /></button>
                  <button className="quick-add" onClick={() => addToCart(p)}>ADD TO BAG <Plus size={15} /></button>
                </div>
                <div className="product-info"><span>{p.category.toUpperCase()}</span><h3>{p.name}</h3><div className="price">₹{p.price.toLocaleString("en-IN")} <del>₹{p.old.toLocaleString("en-IN")}</del></div></div>
              </motion.article>
            ))}
          </div>
          {visibleProducts.length === 0 && <p className="empty-state">No pieces found. Try another search.</p>}
          <div className="center-action"><button className="outline-button" onClick={() => {setCategory("All");setSearch("");}}>VIEW ALL COLLECTIONS <ArrowUpRight size={16} /></button></div>
        </section>

        <section className="craft-section" id="story">
          <div className="craft-image"><img src={photo("photo-1590736969955-71cc94901144", 1000)} alt="Indian traditional craft" /></div>
          <div className="craft-copy"><span className="eyebrow">THE SOUL OF LUCKNOW</span><h2>Not just clothing.<br /><em>A piece of heritage.</em></h2><p>From the intricate stitches of Chikankari to the timeless drape of a saree, we celebrate the hands, stories and traditions behind every creation.</p><a href="#shop" className="text-link">DISCOVER OUR STORY <ArrowUpRight size={16} /></a></div>
        </section>

        <section className="promise-strip">
          <div><span>✳</span><strong>TIMELESS CRAFT</strong><small>Tradition in every detail</small></div>
          <div><span>◇</span><strong>THOUGHTFULLY CURATED</strong><small>Made to make you feel special</small></div>
          <div><span>♡</span><strong>MADE WITH LOVE</strong><small>Celebrating Indian artistry</small></div>
        </section>

        <section className="newsletter">
          <span className="eyebrow">A NOTE FROM LAKHNAVI LIBAAS</span>
          <h2>A little beauty in<br /><em>your inbox.</em></h2>
          <p>Be the first to discover new collections and timeless inspirations.</p>
          <form onSubmit={e => {e.preventDefault(); alert("Thank you for joining us!");}}><input type="email" placeholder="Your email address" required /><button type="submit">SUBSCRIBE <ArrowUpRight size={15} /></button></form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand"><div className="brand-name">LAKHNAVI LIBAAS</div><p>Where heritage meets the art of modern elegance.</p><a href="#instagram"><Instagram size={18} /></a></div>
          <div><strong>EXPLORE</strong><a href="#shop">Shop all</a><a href="#shop" onClick={() => setCategory("Chikankari")}>Chikankari</a><a href="#shop" onClick={() => setCategory("Sarees")}>Sarees</a></div>
          <div><strong>HELP & INFORMATION</strong><a href="#contact">Contact us</a><a href="#shipping">Shipping & returns</a><a href="#faq">FAQs</a></div>
          <div><strong>THE BRAND</strong><a href="#story">Our story</a><a href="#craft">Our craftsmanship</a><a href="#privacy">Privacy policy</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 LAKHNAVI LIBAAS. ALL RIGHTS RESERVED.</span><span>MADE WITH ♡ IN INDIA</span></div>
      </footer>

      <AnimatePresence>
        {drawer && <><motion.div className="drawer-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setDrawer("")} /><motion.aside className="drawer" initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{type:"tween",duration:.3}}>
          <div className="drawer-header"><h2>{drawer === "cart" ? "Your Bag" : drawer === "wishlist" ? "Your Wishlist" : "Search"}</h2><button className="icon-btn" onClick={() => setDrawer("")}><X /></button></div>
          {drawer === "search" ? <div className="search-panel"><input autoFocus placeholder="Search your favourite pieces..." value={search} onChange={e => setSearch(e.target.value)} /><button onClick={() => {setDrawer("");goToShop("All");}}>SEARCH <ArrowUpRight size={15}/></button></div> : null}
          {drawer === "cart" && <div className="drawer-items">{cart.length === 0 ? <p className="empty-state">Your bag is waiting for something beautiful.</p> : cart.map(p => <div className="drawer-product" key={p.id}><img src={photo(p.image,200)} alt={p.name}/><div><h3>{p.name}</h3><p>₹{p.price.toLocaleString("en-IN")}</p><div className="quantity"><button onClick={() => updateQty(p.id,-1)}><Minus size={13}/></button>{p.qty}<button onClick={() => updateQty(p.id,1)}><Plus size={13}/></button><button className="remove" onClick={() => updateQty(p.id,-p.qty)}><Trash2 size={14}/></button></div></div></div>)}</div>}
          {drawer === "wishlist" && <div className="drawer-items">{wishlist.length === 0 ? <p className="empty-state">Your wishlist is waiting for a little love.</p> : wishlist.map(p => <div className="drawer-product" key={p.id}><img src={photo(p.image,200)} alt={p.name}/><div><h3>{p.name}</h3><p>₹{p.price.toLocaleString("en-IN")}</p><button className="move-to-bag" onClick={() => addToCart(p)}>ADD TO BAG</button></div></div>)}</div>}
          {drawer === "cart" && cart.length > 0 && <div className="drawer-total"><div><span>Subtotal</span><strong>₹{total.toLocaleString("en-IN")}</strong></div><small>Shipping and taxes calculated at checkout.</small><button onClick={() => alert("Checkout UI will be connected in the next phase.")}>PROCEED TO CHECKOUT <ArrowUpRight size={16}/></button></div>}
        </motion.aside></>}
      </AnimatePresence>
    </div>
  );
}

export default App;
