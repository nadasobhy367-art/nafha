import * as React from "react"
import { getProduct, priceFor } from "../data/products"

export type Line = { slug: string; size: number; qty: number }

type CartContextValue = {
  lines: Line[]
  open: boolean
  setOpen: (v: boolean) => void
  add: (slug: string, size: number, qty?: number) => void
  remove: (slug: string, size: number) => void
  setQty: (slug: string, size: number, qty: number) => void
  clear: () => void
  count: number
  subtotal: number
}

const CartContext = React.createContext<CartContextValue | null>(null)
const STORAGE_KEY = "nafha-cart-v1"

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = React.useState<Line[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      const parsed = raw ? JSON.parse(raw) : []
      return Array.isArray(parsed) ? parsed.filter((l: Line) => getProduct(l.slug)) : []
    } catch {
      return []
    }
  })
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* ignore */
    }
  }, [lines])

  const add = React.useCallback((slug: string, size: number, qty = 1) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.slug === slug && l.size === size)
      if (i === -1) return [...prev, { slug, size, qty }]
      const next = [...prev]
      next[i] = { ...next[i], qty: next[i].qty + qty }
      return next
    })
  }, [])

  const remove = React.useCallback((slug: string, size: number) => {
    setLines((prev) => prev.filter((l) => !(l.slug === slug && l.size === size)))
  }, [])

  const setQty = React.useCallback((slug: string, size: number, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => !(l.slug === slug && l.size === size))
        : prev.map((l) => (l.slug === slug && l.size === size ? { ...l, qty } : l))
    )
  }, [])

  const clear = React.useCallback(() => setLines([]), [])

  const count = lines.reduce((n, l) => n + l.qty, 0)
  const subtotal = lines.reduce((sum, l) => {
    const p = getProduct(l.slug)
    return p ? sum + priceFor(p, l.size) * l.qty : sum
  }, 0)

  const value: CartContextValue = {
    lines,
    open,
    setOpen,
    add,
    remove,
    setQty,
    clear,
    count,
    subtotal,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = React.useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used inside CartProvider")
  return ctx
}
