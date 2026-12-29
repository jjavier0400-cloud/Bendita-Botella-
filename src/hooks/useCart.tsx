import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { COMBO_BY_ID, PRODUCT_BY_ID } from '../data/catalog'
import { readCart, writeCart, type CartLine } from '../lib/cart'

type CartContextValue = {
  lines: CartLine[]
  count: number
  total: number
  qtyOf: (id: string) => number
  add: (id: string) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  replace: (fromId: string, toId: string) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

function priceOf(id: string) {
  return COMBO_BY_ID[id]?.price ?? PRODUCT_BY_ID[id]?.price ?? 0
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() =>
    typeof window === 'undefined' ? [] : readCart(),
  )

  useEffect(() => {
    writeCart(lines)
  }, [lines])

  const add = useCallback((id: string) => {
    setLines((current) => {
      const existing = current.find((line) => line.id === id)
      if (existing) {
        return current.map((line) =>
          line.id === id ? { ...line, qty: Math.min(99, line.qty + 1) } : line,
        )
      }
      return [...current, { id, qty: 1 }]
    })
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    setLines((current) => {
      if (qty <= 0) return current.filter((line) => line.id !== id)
      return current.map((line) =>
        line.id === id ? { ...line, qty: Math.min(99, qty) } : line,
      )
    })
  }, [])

  const remove = useCallback((id: string) => {
    setLines((current) => current.filter((line) => line.id !== id))
  }, [])

  const replace = useCallback((fromId: string, toId: string) => {
    setLines((current) => {
      const from = current.find((line) => line.id === fromId)
      if (!from) return current
      const next =
        from.qty <= 1
          ? current.filter((line) => line.id !== fromId)
          : current.map((line) =>
              line.id === fromId ? { ...line, qty: line.qty - 1 } : line,
            )
      const existing = next.find((line) => line.id === toId)
      if (existing) {
        return next.map((line) =>
          line.id === toId ? { ...line, qty: Math.min(99, line.qty + 1) } : line,
        )
      }
      return [...next, { id: toId, qty: 1 }]
    })
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((sum, line) => sum + line.qty, 0)
    const total = lines.reduce((sum, line) => sum + priceOf(line.id) * line.qty, 0)
    return {
      lines,
      count,
      total,
      qtyOf: (id) => lines.find((line) => line.id === id)?.qty ?? 0,
      add,
      setQty,
      remove,
      replace,
      clear,
    }
  }, [lines, add, setQty, remove, replace, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
