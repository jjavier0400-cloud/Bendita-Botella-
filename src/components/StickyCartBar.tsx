import { formatUsd } from '../data/catalog'
import { useCart } from '../hooks/useCart'

type StickyCartBarProps = {
  visible: boolean
  onOpen: () => void
}

export function StickyCartBar({ visible, onOpen }: StickyCartBarProps) {
  const { count, total } = useCart()
  if (!visible || count < 1) return null

  return (
    <div className="sticky-cart-bar" role="region" aria-label="Resumen del pedido">
      <div>
        <div className="sticky-count">
          {count} {count === 1 ? 'artículo' : 'artículos'}
        </div>
        <div className="sticky-total">{formatUsd(total)}</div>
      </div>
      <button type="button" onClick={onOpen}>
        Ver pedido
      </button>
    </div>
  )
}
