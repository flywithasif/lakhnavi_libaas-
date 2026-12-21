import { createContext, useContext, useMemo, useState } from "react"
import { products as initialProducts } from "../data/products"

const StoreDataContext = createContext(null)
const PRODUCTS_KEY = "ll_store_products"
const ORDERS_KEY = "lakhnavi-orders"

function read(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function persist(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function StoreDataProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const saved = read(PRODUCTS_KEY, null)
    return Array.isArray(saved) ? saved : initialProducts
  })

  const [orders, setOrders] = useState(() => {
    const saved = read(ORDERS_KEY, [])
    return Array.isArray(saved) ? saved : []
  })

  function saveProducts(next) {
    setProducts(next)
    persist(PRODUCTS_KEY, next)
  }

  function addProduct(product) {
    const next = {
      ...product,
      id: Math.max(0, ...products.map(item => Number(item.id) || 0)) + 1,
      createdAt: new Date().toISOString()
    }
    saveProducts([...products, next])
    return next
  }

  function updateProduct(id, changes) {
    saveProducts(products.map(item =>
      Number(item.id) === Number(id) ? { ...item, ...changes } : item
    ))
  }

  function deleteProduct(id) {
    saveProducts(products.filter(item => Number(item.id) !== Number(id)))
  }

  function saveOrder(order) {
    const next = [order, ...orders.filter(item => item.id !== order.id)]
    setOrders(next)
    persist(ORDERS_KEY, next)
  }

  function updateOrderStatus(id, status) {
    const next = orders.map(order =>
      order.id === id
        ? { ...order, status, updatedAt: new Date().toISOString() }
        : order
    )
    setOrders(next)
    persist(ORDERS_KEY, next)
  }

  const value = useMemo(() => ({
    products,
    orders,
    addProduct,
    updateProduct,
    deleteProduct,
    saveOrder,
    updateOrderStatus
  }), [products, orders])

  return (
    <StoreDataContext.Provider value={value}>
      {children}
    </StoreDataContext.Provider>
  )
}

export function useStoreData() {
  const context = useContext(StoreDataContext)
  if (!context) throw new Error("useStoreData must be used inside StoreDataProvider")
  return context
}
