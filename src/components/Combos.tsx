import { COMBOS, formatUsd } from '../data/catalog'
import { AddControl } from './AddControl'

export function Combos() {
  return (
    <section className="section" id="combos">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="kicker">Combos especiales</div>
            <h2>Combos para la noche</h2>
          </div>
          <p className="section-note">
            Promociones de la casa, listas para agregar al carrito y pedir por WhatsApp.
          </p>
        </div>
        <div className="combos">
          {COMBOS.map((combo) => (
            <article className="combo reveal" key={combo.id}>
              <div className="photo">
                <span className="save">{combo.badge}</span>
                <img
                  src={combo.image}
                  alt={combo.name}
                  loading="lazy"
                  style={{
                    objectPosition: combo.objectPosition,
                    objectFit: combo.fit ?? 'cover',
                  }}
                />
                <div className="shade" />
              </div>
              <div className="body">
                <div className="meta">{combo.categoryLabel}</div>
                <h3>
                  {combo.shortName}
                  <br />
                  {combo.volumeLabel}
                </h3>
                <div className="row">
                  <div className="price">{formatUsd(combo.price)}</div>
                  <AddControl id={combo.id} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
