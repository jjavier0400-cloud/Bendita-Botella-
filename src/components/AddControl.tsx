import { useState } from 'react'
import { useCart } from '../hooks/useCart'

type AddControlProps = {
  id: string
}

export function AddControl({ id }: AddControlProps) {
  const { qtyOf, add, setQty } = useCart()
  const qty = qtyOf(id)
  const [added, setAdded] = useState(false)

  function handleAdd() {
    add(id)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 900)
  }

  if (qty > 0 && !added) {
    return (
      <div className="qty-mini" aria-label="Cantidad en el carrito">
        <button type="button" onClick={() => setQty(id, qty - 1)} aria-label="Quitar uno">
          −
        </button>
        <span>{qty}</span>
        <button type="button" onClick={() => setQty(id, qty + 1)} aria-label="Agregar uno">
          +
        </button>
      </div>
    )
  }

  return (
    <button className={`add${added ? ' added' : ''}`} type="button" onClick={handleAdd}>
      {added ? 'Agregado' : '+ Agregar'}
    </button>
  )
}
