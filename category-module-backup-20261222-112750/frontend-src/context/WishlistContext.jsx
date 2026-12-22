import { createContext, useContext, useMemo, useState } from "react"

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("lakhnavi-wishlist") || "[]")
    } catch {
      return []
    }
  })

  function save(next) {
    setItems(next)
    localStorage.setItem("lakhnavi-wishlist", JSON.stringify(next))
  }

  function toggleWishlist(product) {
    const exists = items.some(item => item.id === product.id)
    save(exists ? items.filter(item => item.id !== product.id) : [...items, product])
  }

  function isWishlisted(id) {
    return items.some(item => item.id === id)
  }

  const value = useMemo(() => ({
    items, toggleWishlist, isWishlisted
  }), [items])

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) throw new Error("useWishlist must be used inside WishlistProvider")
  return context
}
