import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY } from '../data/catalog'

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <img className="logo" src="/images/logo-stacked-white.png" alt="Bendita Botella" />
          <div className="foot-cols">
            <div>
              <h4>Tienda</h4>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                {INSTAGRAM_HANDLE}
              </a>
              <p>Manta, Ecuador</p>
            </div>
            <div>
              <h4>Pedidos</h4>
              <p>WhatsApp</p>
              <a href="https://wa.me/593995410442">{WHATSAPP_DISPLAY}</a>
            </div>
          </div>
        </div>
        <div className="legal">
          <span>Prohibida la venta de bebidas alcohólicas a menores de 18 años. Consume con moderación.</span>
          <span>© Bendita Botella</span>
        </div>
      </div>
    </footer>
  )
}
