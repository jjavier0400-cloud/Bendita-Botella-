type HeroProps = {
  onWhatsApp: () => void
}

export function Hero({ onWhatsApp }: HeroProps) {
  return (
    <section className="hero" id="inicio">
      <img
        className="hero-bg"
        src="/images/hero-vip.jpg"
        alt="Old Parr 12 en una sala, listo para el brindis"
        width={1920}
        height={1080}
      />
      <div className="hero-scrim" />
      <div className="hero-copy">
        <div className="eyebrow">Manta, Ecuador · Entrega a domicilio</div>
        <h1>
          Cuando el brindis
          <br />
          merece una bendición.
        </h1>
        <p className="sub">
          Licores nacionales e importados seleccionados. Arma tu pedido en segundos y recíbelo en casa.
        </p>
        <div className="hero-ctas">
          <a className="btn btn-primary" href="#catalogo">
            Explorar Catálogo
          </a>
          <button className="btn btn-ghost" type="button" onClick={onWhatsApp}>
            Pedir por WhatsApp
          </button>
        </div>
      </div>
    </section>
  )
}
