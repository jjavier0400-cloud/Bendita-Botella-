import {
  COMBO_BY_ID,
  PRODUCT_BY_ID,
  WHATSAPP_E164,
  formatUsd,
} from '../data/catalog'
import type { CartLine } from './cart'

export function lineMeta(id: string) {
  const combo = COMBO_BY_ID[id]
  if (combo) {
    return {
      kind: 'combo' as const,
      name: combo.shortName,
      detail: combo.volumeLabel,
      price: combo.price,
      image: combo.image,
      imageStyle: 'photo' as const,
      whatsappName: combo.whatsappName,
      subtitle: 'Combo especial',
    }
  }
  const product = PRODUCT_BY_ID[id]
  if (!product) return null
  return {
    kind: 'product' as const,
    name: product.name,
    detail: product.volumeLabel,
    price: product.price,
    image: product.image,
    imageStyle: product.imageStyle,
    whatsappName: `${product.name} ${product.volumeLabel}`,
    subtitle: `${product.category} · ${product.volumeLabel}`,
  }
}

export type GiftDetails = {
  enabled: boolean
  recipient: string
  dedication: string
}

export function buildWhatsAppMessage(
  lines: CartLine[],
  sector: string,
  notes: string,
  gift?: GiftDetails,
) {
  const items = lines
    .map((line) => {
      const meta = lineMeta(line.id)
      if (!meta) return null
      const lineTotal = meta.price * line.qty
      return `• ${line.qty} × ${meta.whatsappName} — ${formatUsd(lineTotal)}`
    })
    .filter(Boolean)

  const total = lines.reduce((sum, line) => {
    const meta = lineMeta(line.id)
    return sum + (meta ? meta.price * line.qty : 0)
  }, 0)

  const sectorText = sector.trim() || 'por confirmar'
  const parts = [
    'Hola, Bendita Botella. Quiero hacer este pedido:',
    '',
    ...items,
    '',
    `Total: ${formatUsd(total)}`,
    `Sector en Manta: ${sectorText}`,
  ]

  if (notes.trim()) {
    parts.push(`Notas: ${notes.trim()}`)
  }

  if (gift?.enabled) {
    parts.push('Es un regalo.')
    if (gift.recipient.trim()) {
      parts.push(`Para: ${gift.recipient.trim()}`)
    }
    if (gift.dedication.trim()) {
      parts.push(`Dedicatoria: ${gift.dedication.trim()}`)
    }
  }

  return parts.join('\n')
}

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(message)}`
}
