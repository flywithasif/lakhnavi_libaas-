import { createContext, useContext, useMemo, useState } from "react"

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("lakhnavi-cart") || "[]")
    } catch {
      return []
    }
  })

  function save(next) {
    setItems(next)
    localStorage.setItem("lakhnavi-cart", JSON.stringify(next))
  }

  function addToCart(product, size = "M") {
    const existing = items.find(item => item.id === product.id && item.size === size)

    if (existing) {
      save(items.map(item =>
        item.id === product.id && item.size === size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      save([...items, { ...product, size, quantity: 1 }])
    }
  }

  function removeFromCart(id, size) {
    save(items.filter(item => !(item.id === id && item.size === size)))
  }

  function updateQuantity(id, size, quantity) {
    if (quantity < 1) return
    save(items.map(item =>
      item.id === id && item.size === size ? { ...item, quantity } : item
    ))
  }

  function clearCart() {
    save([])
  }

  const count = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0)

  const value = useMemo(() => ({
    items, count, subtotal, addToCart, removeFromCart, updateQuantity, clearCart
  }), [items, count, subtotal])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used inside CartProvider")
  return context
}
