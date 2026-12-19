import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import {
  Heart, Minus, Plus, ShoppingBag, Star, Truck, Gift,
  ShieldCheck, Package, Headphones, ChevronDown, ChevronUp,
  Tag, ArrowRight
} from "lucide-react"
import { useStoreData } from "../context/StoreDataContext"
import { useCart } from "../context/CartContext"
import { useWishlist } from "../context/WishlistContext"
import ProductCard from "../components/product/ProductCard"

const money = value => Number(value || 0).toLocaleString("en-IN")
const reviewKey = id => `lakhnavi-reviews-${id}`

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()`r`n  const { products } = useStoreData()
  const product = products.find(item => item.id === Number(id))
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [size, setSize] = useState("M")
  const [reviews, setReviews] = useState([])
  const [coupon, setCoupon] = useState("")
  const [appliedCoupon, setAppliedCoupon] = useState(false)
  const [couponMessage, setCouponMessage] = useState("")
  const [openInfo, setOpenInfo] = useState("Product Information")
  const [reviewName, setReviewName] = useState("")
  const [reviewText, setReviewText] = useState("")
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewMessage, setReviewMessage] = useState("")

  const images = product
    ? [...new Set([product.image, ...(product.images || [])].filter(Boolean))].slice(0, 10)
    : []

  useEffect(() => {
    if (!product) return
    setSelectedImage(0)
    setQuantity(1)
    setSize("M")
    setCoupon("")
    setAppliedCoupon(false)
    setCouponMessage("")
    try {
      setReviews(JSON.parse(localStorage.getItem(reviewKey(product.id)) || "[]"))
    } catch {
      setReviews([])
    }
  }, [id])

  if (!product) {
    return (
      <div className="px-5 py-32 text-center">
        <h1 className="font-display text-4xl">Product not found</h1>
        <Link to="/shop" className="mt-6 inline-block underline">Back to collection</Link>
      </div>
    )
  }

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0

  const averageRating = reviews.length
    ? reviews.reduce((sum, item) => sum + Number(item.rating || 0), 0) / reviews.length
    : 0

  const finalPrice = appliedCoupon
    ? Math.round(product.price * 0.9)
    : product.price

  const relatedProducts = products
    .filter(item => item.id !== product.id && item.category === product.category)
    .slice(0, 4)

  const suggestedProducts = relatedProducts.length
    ? relatedProducts
    : products.filter(item => item.id !== product.id).slice(0, 4)

  function handleAdd() {
    for (let i = 0; i < quantity; i++) {
      addToCart({ ...product, price: finalPrice }, size)
    }
  }

  function handleBuyNow() {
    handleAdd()
    navigate("/cart")
  }

  function applyCoupon() {
    if (coupon.trim().toUpperCase() === "LIBAAS10") {
      setAppliedCoupon(true)
      setCouponMessage("10% discount applied successfully.")
    } else {
      setAppliedCoupon(false)
      setCouponMessage("Invalid coupon code.")
    }
  }

  function submitReview(event) {
    event.preventDefault()
    if (!reviewName.trim() || !reviewText.trim()) {
      setReviewMessage("Please enter your name and review.")
      return
    }

    const updated = [{
      id: Date.now(),
      name: reviewName.trim(),
      text: reviewText.trim(),
      rating: reviewRating,
      date: new Date().toLocaleDateString("en-IN")
    }, ...reviews]

    try {
      localStorage.setItem(reviewKey(product.id), JSON.stringify(updated))
      setReviews(updated)
      setReviewName("")
      setReviewText("")
      setReviewRating(5)
      setReviewMessage("Thank you! Your review has been added.")
    } catch {
      setReviewMessage("Unable to save your review.")
    }
  }

  const infoSections = [
    {
      title: "Product Information",
      content: (
        <>
          <p className="leading-8 text-brand-muted">
            {product.description || `Discover ${product.name}, an expression of Indian elegance inspired by traditional Lucknowi craftsmanship and designed for timeless occasion wear.`}
          </p>
          <div className="mt-5 space-y-3 text-sm">
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>SKU:</strong> {product.sku || `LL-${String(product.id).padStart(4, "0")}`}</p>
            <p><strong>Available Sizes:</strong> S, M, L, XL, XXL</p>
            <p><strong>Craft:</strong> Lucknowi-inspired ethnic wear</p>
            <p><strong>Care:</strong> Follow the garment care label. Handle delicate embroidery gently.</p>
          </div>
        </>
      )
    },
    {
      title: "Shipping Information",
      content: (
        <div className="space-y-3 leading-7 text-brand-muted">
          <p>Pan India delivery available.</p>
          <p>Shipping charges and estimated delivery details are shown at checkout.</p>
          <p>Cash on Delivery availability depends on your delivery PIN code.</p>
        </div>
      )
    },
    {
      title: "Returns & Customer Support",
      content: (
        <div className="space-y-3 leading-7 text-brand-muted">
          <p>Please review our return and exchange policy before placing your order.</p>
          <p>For order assistance, contact support@lakhnavilibaas.com.</p>
          <Link to="/return-policy" className="inline-block text-brand-burgundy underline">View Return Policy</Link>
        </div>
      )
    }
  ]

  return (
    <main className="bg-brand-ivory px-4 py-8 md:px-8 md:py-12">
      <div className="mx-auto max-w-[1450px]">
        <div className="mb-7 text-[10px] tracking-[0.15em] text-brand-muted">
          <Link to="/">HOME</Link> / <Link to="/shop">SHOP</Link> / {product.name.toUpperCase()}
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">

          {/* LEFT: PRODUCT GALLERY */}
          <div className="min-w-0 lg:sticky lg:top-8 lg:self-start">
            <div className="relative overflow-hidden bg-[#eee9e1]">
              {images.length > 0 ? (
                <img
                  key={images[selectedImage]}
                  src={images[selectedImage]}
                  alt={`${product.name} - image ${selectedImage + 1}`}
                  className="aspect-[4/5] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/5] items-center justify-center text-sm text-brand-muted">
                  Product image coming soon
                </div>
              )}

              {discount > 0 && (
                <span className="absolute left-4 top-4 bg-brand-burgundy px-3 py-2 text-xs text-white">
                  {discount}% OFF
                </span>
              )}

              <button
                onClick={() => toggleWishlist(product)}
                aria-label="Add to wishlist"
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white"
              >
                <Heart size={19} className={isWishlisted(product.id) ? "fill-brand-burgundy text-brand-burgundy" : ""} />
              </button>
            </div>

            {/* CLICKABLE THUMBNAILS */}
            {images.length > 0 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    onClick={() => setSelectedImage(index)}
                    aria-label={`View product image ${index + 1}`}
                    className={`w-24 shrink-0 overflow-hidden rounded-xl border-2 bg-white p-1 sm:w-28 ${
                      selectedImage === index ? "border-brand-burgundy" : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      className="aspect-square w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <p className="mt-2 text-center text-[9px] tracking-widest text-brand-muted">
              PRODUCT GALLERY Â· {images.length} IMAGE{images.length === 1 ? "" : "S"}
            </p>

            {/* BENEFITS UNDER GALLERY */}
            <div className="mt-8 grid grid-cols-3 rounded-2xl border border-[#e8e0d6] bg-white/60 py-5">
              <div className="flex flex-col items-center gap-2 border-r border-[#e8e0d6] px-2 text-center">
                <ShieldCheck className="text-brand-gold" size={23} />
                <span className="text-[10px] font-semibold sm:text-xs">Secure Shopping</span>
              </div>
              <div className="flex flex-col items-center gap-2 border-r border-[#e8e0d6] px-2 text-center">
                <Gift className="text-brand-gold" size={23} />
                <span className="text-[10px] font-semibold sm:text-xs">Thoughtful Gifting</span>
              </div>
              <div className="flex flex-col items-center gap-2 px-2 text-center">
                <Package className="text-brand-gold" size={23} />
                <span className="text-[10px] font-semibold sm:text-xs">Pan India Service</span>
              </div>
            </div>
          </div>

          {/* RIGHT: PRODUCT DETAILS */}
          <div className="min-w-0">
            <p className="inline-block rounded-full bg-[#f2e8dc] px-4 py-2 text-[9px] tracking-[0.18em] text-brand-gold">
              {product.category.toUpperCase()}
            </p>

            <h1 className="mt-5 font-display text-3xl leading-tight md:text-4xl">
              {product.name}
            </h1>
            {/* PRICE */}
            <div className="mt-6 border-y border-[#e8e0d6] py-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-semibold">â‚¹{money(finalPrice)}</span>
                {product.oldPrice && (
                  <>
                    <span className="text-sm text-brand-muted line-through">â‚¹{money(product.oldPrice)}</span>
                    <span className="rounded bg-[#edf5ed] px-2 py-1 text-[10px] font-semibold text-green-700">
                      Save â‚¹{money(product.oldPrice - product.price)}
                    </span>
                  </>
                )}
              </div>
              <p className="mt-2 text-[10px] text-brand-muted">Inclusive of applicable taxes</p>
<p className="mt-3 flex flex-wrap items-center gap-2 text-xs">
  {reviews.length > 0 ? (
    <>
      <span className="flex items-center gap-1 font-semibold text-brand-gold">
        <Star size={15} fill="currentColor" /> {averageRating.toFixed(1)}
      </span>
      <span className="text-brand-muted">({reviews.length} reviews)</span>
    </>
  ) : (
    <span className="text-brand-muted">No customer reviews yet</span>
  )}
</p>
            </div>

            {/* SERVICE HIGHLIGHTS */}
            <div className="grid grid-cols-2 gap-4 py-6">
              <div className="flex gap-3">
                <span className="rounded-lg bg-white p-2 text-brand-gold"><Truck size={19} /></span>
                <div><p className="text-xs font-semibold">Pan India Delivery</p><p className="mt-1 text-[10px] text-brand-muted">Delivery options at checkout</p></div>
              </div>
              <div className="flex gap-3">
                <span className="rounded-lg bg-white p-2 text-brand-gold"><Gift size={19} /></span>
                <div><p className="text-xs font-semibold">Made for Gifting</p><p className="mt-1 text-[10px] text-brand-muted">Thoughtful finds for every occasion</p></div>
              </div>
              <div className="flex gap-3">
                <span className="rounded-lg bg-white p-2 text-brand-gold"><ShieldCheck size={19} /></span>
                <div><p className="text-xs font-semibold">Secure Shopping</p><p className="mt-1 text-[10px] text-brand-muted">Safe shopping experience</p></div>
              </div>
              <div className="flex gap-3">
                <span className="rounded-lg bg-white p-2 text-brand-gold"><Headphones size={19} /></span>
                <div><p className="text-xs font-semibold">Customer Support</p><p className="mt-1 text-[10px] text-brand-muted">We're here to help</p></div>
              </div>
            </div>

            {/* SIZE */}
            <div className="border-t border-[#e8e0d6] py-5">
              <p className="text-[10px] tracking-widest">SELECT SIZE</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {["S", "M", "L", "XL", "XXL"].map(item => (
                  <button
                    key={item}
                    onClick={() => setSize(item)}
                    className={`h-11 min-w-11 border px-3 text-xs ${
                      size === item ? "border-brand-dark bg-brand-dark text-white" : "border-[#ded5c9] hover:border-brand-gold"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* QUANTITY */}
            <div className="flex items-center gap-5 py-4">
              <p className="text-[10px] tracking-widest">QUANTITY</p>
              <div className="flex items-center rounded-lg border border-[#ded5c9] bg-white">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3"><Minus size={13} /></button>
                <span className="min-w-8 text-center text-xs">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(10, quantity + 1))} className="p-3"><Plus size={13} /></button>
              </div>
              <span className="text-xs text-brand-muted">Total: â‚¹{money(finalPrice * quantity)}</span>
            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button onClick={handleAdd} className="flex items-center justify-center gap-2 rounded-xl bg-brand-dark px-3 py-4 text-[10px] tracking-wider text-white transition hover:bg-brand-burgundy">
                <ShoppingBag size={16} /> ADD TO BAG
              </button>
              <button onClick={handleBuyNow} className="flex items-center justify-center gap-2 rounded-xl bg-brand-burgundy px-3 py-4 text-[10px] tracking-wider text-white transition hover:opacity-90">
                BUY NOW <ArrowRight size={15} />
              </button>
            </div>

            <button
              onClick={() => toggleWishlist(product)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#ded5c9] bg-white/50 py-4 text-[10px] tracking-widest hover:border-brand-gold"
            >
              <Heart size={16} className={isWishlisted(product.id) ? "fill-brand-burgundy text-brand-burgundy" : ""} />
              {isWishlisted(product.id) ? "ADDED TO WISHLIST" : "ADD TO WISHLIST"}
            </button>

            {/* COUPON */}
            <div className="mt-6 rounded-xl border border-[#e8e0d6] bg-white/60 p-5">
              <p className="flex items-center gap-2 text-xs font-semibold"><Tag size={16} className="text-brand-gold" /> SPECIAL OFFER</p>
              <p className="mt-2 text-xs text-brand-muted">Use coupon LIBAAS10 to get 10% off this product.</p>
              <div className="mt-4 flex gap-2">
                <input
                  value={coupon}
                  onChange={event => setCoupon(event.target.value)}
                  placeholder="Enter coupon code"
                  className="min-w-0 flex-1 border border-[#ded5c9] bg-white px-3 py-3 text-xs outline-none"
                />
                <button onClick={applyCoupon} className="bg-brand-dark px-4 text-[10px] text-white">APPLY</button>
              </div>
              {couponMessage && <p className="mt-3 text-xs text-brand-burgundy">{couponMessage}</p>}
            </div>

            {/* ACCORDION INFORMATION */}
            <div className="mt-8 rounded-2xl border border-[#e8e0d6] bg-white/60 px-5">
              {infoSections.map(section => (
                <div key={section.title} className="border-b border-[#e8e0d6] last:border-0">
                  <button
                    onClick={() => setOpenInfo(openInfo === section.title ? "" : section.title)}
                    className="flex w-full items-center justify-between gap-3 py-5 text-left text-sm font-semibold"
                  >
                    {section.title}
                    {openInfo === section.title ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                  </button>
                  {openInfo === section.title && <div className="pb-6 text-sm">{section.content}</div>}
                </div>
              ))}
            </div>

            {/* CUSTOMER SUPPORT */}
            <div className="mt-6 rounded-xl border border-[#f0dfd3] bg-[#fff8f3] p-5">
              <div className="flex gap-3">
                <Headphones className="shrink-0 text-brand-burgundy" size={21} />
                <div>
                  <p className="text-xs font-semibold">Need help choosing?</p>
                  <p className="mt-2 text-xs leading-6 text-brand-muted">Our team is here to help you find something special.</p>
                  <Link to="/contact" className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-brand-burgundy">
                    Contact Us <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* RELATED PRODUCTS */}
        <section className="mt-24 border-t border-[#e8e0d6] pt-12">
          <p className="text-center text-[9px] tracking-[0.25em] text-brand-gold">CURATED FOR YOU</p>
          <h2 className="mt-3 text-center font-display text-4xl">You May Also Like</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {suggestedProducts.map(item => <ProductCard key={item.id} product={item} />)}
          </div>
        </section>
      </div>
    </main>
  )
}
