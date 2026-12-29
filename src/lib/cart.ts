export type CartLine = {
  id: string
  qty: number
}

export const CART_STORAGE_KEY = 'bb-cart-v1'
export const AGE_STORAGE_KEY = 'bb-age-verified'

export function readCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartLine[]
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((line) => line && typeof line.id === 'string' && line.qty > 0)
      .map((line) => ({ id: line.id, qty: Math.min(99, Math.floor(line.qty)) }))
  } catch {
    return []
  }
}

export function writeCart(lines: CartLine[]) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines))
}
