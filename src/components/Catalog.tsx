import { CATEGORIES, PRODUCTS, VIP_PRICE_FLOOR, formatUsd, normalizeSearch, type Category } from '../data/catalog'
import { AddControl } from './AddControl'

type CatalogProps = {
  category: 'Todos' | Category
  query: string
  vipOnly: boolean
  onCategory: (category: 'Todos' | Category) => void
  onQuery: (query: string) => void
  onClearVip: () => void
}

export function Catalog({
  category,
  query,
  vipOnly,
  onCategory,
  onQuery,
  onClearVip,
}: CatalogProps) {
  const needle = normalizeSearch(query)
  const items = PRODUCTS.filter((product) => {
    if (vipOnly && !product.vip) return false
    if (category !== 'Todos' && product.category !== category) return false
    if (needle && !product.searchText.includes(needle)) return false
    return true
  })

  return (
    <section className="section" id="catalogo">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="kicker">Catálogo</div>
            <h2>Elige tu botella</h2>
          </div>
          <p className="section-note">Licores nacionales e importados, con precio en dólares.</p>
        </div>
        <div className="toolbar">
          <div className="pills">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                className={`pill${category === item && !vipOnly ? ' active' : ''}`}
                onClick={() => {
                  onClearVip()
                  onCategory(item)
                }}
              >
                {item}
              </button>
            ))}
            {vipOnly ? (
              <button type="button" className="pill active" onClick={onClearVip}>
                Reserva VIP
              </button>
            ) : null}
          </div>
          <label className="search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16.5 20 20.5" />
            </svg>
            <input
              value={query}
              onChange={(event) => onQuery(event.target.value)}
              placeholder="Buscar botella..."
              aria-label="Buscar botella"
            />
          </label>
        </div>
        {items.length === 0 ? (
          <div className="empty-catalog">No encontramos botellas con esa búsqueda.</div>
        ) : (
          <div className="grid">
            {items.map((product) => (
              <article className="card reveal" key={product.id} data-product-id={product.id}>
                <div className={`pedestal${product.price >= VIP_PRICE_FLOOR ? ' vip-tier' : ''}${product.imageStyle === 'photo' ? ' photo-card' : ''}`}>
                  {product.price >= VIP_PRICE_FLOOR ? <span className="vip-micro">VIP</span> : null}
                  {product.imageStyle === 'cutout' ? <span className="floor" /> : null}
                  <img
                    className={product.imageStyle}
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    style={product.objectPosition ? { objectPosition: product.objectPosition } : undefined}
                  />
                </div>
                <div className="info">
                  <div className="cat">{product.category}</div>
                  <h3>{product.name}</h3>
                  <div className="vol">{product.volumeLabel}</div>
                  <div className="row">
                    <div className="price">{formatUsd(product.price)}</div>
                    <AddControl id={product.id} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
