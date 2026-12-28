import { useState } from 'react'
import { formatUsd } from '../data/catalog'
import { useCart } from '../hooks/useCart'

type HeaderProps = {
  onOpenCart: () => void
}

const LINKS = [
  { href: '#combos', label: 'Combos' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#vip', label: 'Reserva VIP' },
  { href: '#como', label: 'Cómo pedir' },
]

export function Header({ onOpenCart }: HeaderProps) {
  const { count, total } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <a href="#inicio" aria-label="Bendita Botella">
        <img className="brand-logo" src="/images/logo-horizontal-white.png" alt="Bendita Botella Liquor Store" />
      </a>
      <nav className={`nav${open ? ' open' : ''}`}>
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <button className="menu-btn" type="button" aria-label="Abrir menú" onClick={() => setOpen((v) => !v)}>
          ☰
        </button>
        <button className="cart-pill" type="button" onClick={onOpenCart}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 7h15l-1.4 8.2a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.7L6 7Z" />
            <path d="M6 7 5.2 4H3" />
            <circle cx="10" cy="20" r="1.2" />
            <circle cx="17.5" cy="20" r="1.2" />
          </svg>
          <span>Carrito</span>
          <span className="dot" />
          <span>{count}</span>
          <span className="dot" />
          <span className="sum">{formatUsd(total)}</span>
        </button>
      </div>
    </header>
  )
}
