import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { products as initialProducts } from "../data/products"
import { api, apiRequest } from "../lib/api"

const StoreDataContext = createContext(null)
const PRODUCTS_KEY = "ll_store_products"
const ORDERS_KEY = "lakhnavi-orders"
const read = (key, fallback) => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback } catch { return fallback } }
const persist = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch {} }
const normalize = p => ({ ...p, id: String(p._id || p.id), image: p.image || p.images?.[0] || "", images: (p.images || []).slice(0, 10), price: Number(p.price || 0), oldPrice: Number(p.oldPrice || 0), stock: Number(p.stock || 0), rating: Number(p.rating || 0), reviewCount: Number(p.reviewCount || 0), status: p.status || (p.isActive === false ? "Archived" : "Active") })

export function StoreDataProvider({ children }) {
  const [products, setProducts] = useState(() => { const saved = read(PRODUCTS_KEY, null); return Array.isArray(saved) ? saved : initialProducts })
  const [orders, setOrders] = useState(() => read(ORDERS_KEY, []))
  const [productsReady, setProductsReady] = useState(false)

  async function refreshProducts(admin = false) {
    try {
      const data = admin ? await apiRequest("/products/admin-list") : await api.products("?limit=100")
      const list = (data.products || []).map(normalize)
      setProducts(list)
      persist(PRODUCTS_KEY, list)
      return list
    } catch (error) {
      console.warn("Product API unavailable; using cached catalogue.", error.message)
      return products
    } finally { setProductsReady(true) }
  }

  useEffect(() => { refreshProducts(false) }, [])

  async function addProduct(product) {
    const data = await apiRequest("/products", { method: "POST", body: JSON.stringify(product) })
    const saved = normalize(data.product)
    setProducts(current => { const next = [saved, ...current.filter(p => p.id !== saved.id)]; persist(PRODUCTS_KEY, next); return next })
    return saved
  }
  async function updateProduct(id, changes) {
    const data = await apiRequest(`/products/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(changes) })
    const saved = normalize(data.product)
    setProducts(current => { const next = current.map(p => p.id === String(id) ? saved : p); persist(PRODUCTS_KEY, next); return next })
    return saved
  }
  async function deleteProduct(id) {
    await apiRequest(`/products/${encodeURIComponent(id)}`, { method: "DELETE" })
    setProducts(current => { const next = current.filter(p => p.id !== String(id)); persist(PRODUCTS_KEY, next); return next })
  }
  function saveOrder(order) { const next = [order, ...orders.filter(item => item.id !== order.id)]; setOrders(next); persist(ORDERS_KEY, next) }
  function updateOrderStatus(id, status) { const next = orders.map(order => order.id === id ? { ...order, status, updatedAt: new Date().toISOString() } : order); setOrders(next); persist(ORDERS_KEY, next) }
  const value = useMemo(() => ({ products, orders, productsReady, refreshProducts, addProduct, updateProduct, deleteProduct, saveOrder, updateOrderStatus }), [products, orders, productsReady])
  return <StoreDataContext.Provider value={value}>{children}</StoreDataContext.Provider>
}
export function useStoreData() { const context = useContext(StoreDataContext); if (!context) throw new Error("useStoreData must be used inside StoreDataProvider"); return context }
