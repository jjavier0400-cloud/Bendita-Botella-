import { VIP_ROWS } from '../data/catalog'

type VipSpotlightProps = {
  onViewVip: () => void
  onSelect: (productId: string) => void
}

export function VipSpotlight({ onViewVip, onSelect }: VipSpotlightProps) {
  return (
    <section className="vip" id="vip">
      <img
        className="vip-bg"
        src="/images/vip-spotlight-royal-salute.jpg"
        alt="Royal Salute 21 de la colección Reserva VIP"
        loading="lazy"
      />
      <div className="vip-scrim" />
      <div className="vip-wordmark" aria-hidden="true">
        RESERVA
      </div>
      <div className="vip-copy">
        <div className="vip-tag">Reserva VIP</div>
        <h2>
          Colección
          <br />
          Reserva VIP
        </h2>
        <p className="lead">
          Botellas de alta gama para el brindis que se recuerda. Selección premium de Bendita Botella.
        </p>
        <div className="vip-list">
          {VIP_ROWS.map((row) => (
            <button key={row.label} type="button" onClick={() => onSelect(row.productIds[0])}>
              <span>{row.label}</span>
              <span>{row.priceLabel}</span>
            </button>
          ))}
        </div>
        <button className="btn-outline" type="button" onClick={onViewVip}>
          Ver Reserva VIP
        </button>
      </div>
    </section>
  )
}
