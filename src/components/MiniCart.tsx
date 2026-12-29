import { useEffect, useMemo, useState } from 'react'
import { COMBO_UPGRADES, formatUsd } from '../data/catalog'
import { useCart } from '../hooks/useCart'
import { buildWhatsAppMessage, buildWhatsAppUrl, lineMeta } from '../lib/whatsapp'

type MiniCartProps = {
  open: boolean
  onClose: () => void
}

export function MiniCart({ open, onClose }: MiniCartProps) {
  const { lines, count, total, setQty, remove, replace } = useCart()
  const [sector, setSector] = useState('')
  const [notes, setNotes] = useState('')
  const [previewOpen, setPreviewOpen] = useState(false)
  const [isGift, setIsGift] = useState(false)
  const [recipient, setRecipient] = useState('')
  const [dedication, setDedication] = useState('')

  const gift = useMemo(
    () => ({ enabled: isGift, recipient, dedication }),
    [isGift, recipient, dedication],
  )

  const message = useMemo(
    () => buildWhatsAppMessage(lines, sector, notes, gift),
    [lines, sector, notes, gift],
  )
  const href = buildWhatsAppUrl(message)

  const upgrades = useMemo(
    () =>
      lines.flatMap((line) => {
        const offer = COMBO_UPGRADES[line.id]
        if (!offer) return []
        return [{ productId: line.id, comboId: offer.comboId, copy: offer.copy }]
      }),
    [lines],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="drawer-head">
          <div>
            <h2 id="cart-title">Tu pedido</h2>
            <div className="count">
              {count} {count === 1 ? 'artículo' : 'artículos'}
            </div>
          </div>
          <button className="close" type="button" aria-label="Cerrar" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="drawer-body">
          {lines.length === 0 ? (
            <div className="empty-cart">Tu carrito está vacío. Agrega un combo o una botella para continuar.</div>
          ) : (
            <>
              <div className="items">
                {lines.map((line) => {
                  const meta = lineMeta(line.id)
                  if (!meta) return null
                  return (
                    <div className="cart-item" key={line.id}>
                      <div className={`thumb${meta.imageStyle === 'cutout' ? ' bottle' : ''}`}>
                        <img src={meta.image} alt="" />
                      </div>
                      <div>
                        <h3>
                          {meta.name}
                          <br />
                          {meta.detail}
                        </h3>
                        <div className="sub">{meta.subtitle}</div>
                        <div className="qty-row">
                          <div className="qty">
                            <button type="button" onClick={() => setQty(line.id, line.qty - 1)} aria-label="Quitar uno">
                              −
                            </button>
                            <b>{line.qty}</b>
                            <button type="button" onClick={() => setQty(line.id, line.qty + 1)} aria-label="Agregar uno">
                              +
                            </button>
                          </div>
                          <button
                            className="remove-icon"
                            type="button"
                            aria-label={`Quitar ${meta.name}`}
                            onClick={() => remove(line.id)}
                          >
                            ×
                          </button>
                        </div>
                      </div>
                      <div className="lineprice">{formatUsd(meta.price * line.qty)}</div>
                    </div>
                  )
                })}
              </div>
              {upgrades.map((offer) => (
                <button
                  key={offer.productId}
                  className="upgrade-banner"
                  type="button"
                  onClick={() => replace(offer.productId, offer.comboId)}
                >
                  <span className="upgrade-kicker">Combo</span>
                  <span>{offer.copy}</span>
                </button>
              ))}
              <div className="field">
                <label htmlFor="sector">
                  Sector o dirección en Manta <span style={{ color: '#94A3B8', fontWeight: 400 }}>(opcional)</span>
                </label>
                <input
                  id="sector"
                  value={sector}
                  onChange={(event) => setSector(event.target.value)}
                  placeholder="Ej. Tarqui, Manta"
                />
              </div>
              <div className="field">
                <label htmlFor="notes">
                  Notas para el pedido <span style={{ color: '#94A3B8', fontWeight: 400 }}>(opcional)</span>
                </label>
                <input
                  id="notes"
                  className="notes"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Ej. Entregar después de las 7 pm"
                />
              </div>
              <label className="gift-toggle">
                <input
                  type="checkbox"
                  checked={isGift}
                  onChange={(event) => setIsGift(event.target.checked)}
                />
                ¿Es un regalo?
              </label>
              {isGift ? (
                <>
                  <div className="field">
                    <label htmlFor="gift-recipient">
                      Nombre de quien recibe <span style={{ color: '#94A3B8', fontWeight: 400 }}>(opcional)</span>
                    </label>
                    <input
                      id="gift-recipient"
                      value={recipient}
                      onChange={(event) => setRecipient(event.target.value)}
                      placeholder="Nombre"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="gift-dedication">
                      Dedicatoria corta <span style={{ color: '#94A3B8', fontWeight: 400 }}>(opcional)</span>
                    </label>
                    <input
                      id="gift-dedication"
                      value={dedication}
                      onChange={(event) => setDedication(event.target.value)}
                      placeholder="Ej. Feliz cumpleaños"
                    />
                  </div>
                </>
              ) : null}
              <button
                className="preview-toggle"
                type="button"
                aria-expanded={previewOpen}
                onClick={() => setPreviewOpen((value) => !value)}
              >
                Ver vista previa del mensaje
              </button>
              {previewOpen ? (
                <div className="preview">
                  <div className="lbl">Así llegará tu mensaje</div>
                  <div className="bubble">{message}</div>
                </div>
              ) : null}
            </>
          )}
        </div>
        <div className="drawer-foot">
          <div className="ship-note">Costo de envío: se confirma por WhatsApp</div>
          <div className="sumrow">
            <span>Total</span>
            <strong>{formatUsd(total)}</strong>
          </div>
          <a
            className="wa"
            href={lines.length ? href : undefined}
            target="_blank"
            rel="noreferrer"
            aria-disabled={lines.length === 0}
            onClick={(event) => {
              if (!lines.length) event.preventDefault()
            }}
            style={lines.length ? undefined : { opacity: 0.45, pointerEvents: 'none' }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.38-1.4a10 10 0 0 0 4.66 1.18h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.76 14.02c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.93-4.36-.14-.19-1.17-1.55-1.17-2.96 0-1.4.74-2.09 1-2.38.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.81 2 .88 2.14.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.16-.3.37-.42.49-.14.14-.28.29-.12.56.16.28.71 1.17 1.53 1.9 1.05.93 1.94 1.22 2.21 1.36.28.14.44.12.6-.07.17-.19.7-.81.89-1.09.19-.28.37-.23.64-.14.26.1 1.67.79 1.96.93.28.14.47.21.54.33.07.12.07.68-.17 1.36z" />
            </svg>
            Enviar pedido por WhatsApp
          </a>
          <div className="note">Se abre WhatsApp con tu pedido ya escrito · +593 99 541 0442</div>
        </div>
      </aside>
    </>
  )
}
