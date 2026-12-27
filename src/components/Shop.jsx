import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, Plus, Search, SlidersHorizontal, X } from 'lucide-react'
import { CATEGORIES, CATEGORY_LABELS, PRODUCTS, PRODUCT_COUNT, countByCategory, formatPrice } from '../data/products.js'
import ProductBag from './ProductBag.jsx'
import Reveal from './Reveal.jsx'
import { usePointerTilt } from '../hooks/useTilt.js'

export const TINTS = ['sand', 'sage', 'blush', 'cream', 'mist', 'honey']
const PAGE = 12
const ROAST_ORDER = { Light: 1, 'Light-Medium': 2, Medium: 3, 'Medium-Dark': 4, Dark: 5 }

function ProductCard({ product, index, onQuickView, onQuickAdd }) {
  const cardRef = usePointerTilt({ max: 9, scale: 1.025 })
  return (
    <article className="product-card tilt" ref={cardRef}>
      <div className={`product-visual tint--${TINTS[index % TINTS.length]}`}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <span className="product-score">{product.score} pts</span>
        <button
          className="product-bag-btn"
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.name}`}
        >
          <ProductBag product={product} size="card" />
        </button>
        <button
          className="quick-add"
          type="button"
          onClick={() => onQuickAdd(product)}
          aria-label={`Add ${product.name} to bag`}
          title="Quick add to bag"
        >
          <Plus size={18} strokeWidth={2.3} />
        </button>
        <span className="tilt-glare" aria-hidden="true" />
      </div>
      <div className="product-info">
        <div className="product-topline">
          <p className="product-kicker">
            {product.origin} · {product.process}
          </p>
          <span className="product-roast">{product.weight}</span>
        </div>
        <h3>
          <button type="button" onClick={() => onQuickView(product)}>
            {product.name}
          </button>
        </h3>
        <p className="product-notes">{product.notes.join(' · ')}</p>
        <div className="product-bottom">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button className="product-view" type="button" onClick={() => onQuickView(product)}>
            View details <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Shop({ category, onCategoryChange, onQuickView, onQuickAdd }) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [visible, setVisible] = useState(PAGE)

  useEffect(() => {
    setVisible(PAGE)
  }, [category, query, sort])

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = PRODUCTS.filter((p) => {
      const inCategory = category === 'all' || p.category === category
      if (!inCategory) return false
      if (!q) return true
      const haystack = [
        p.name,
        p.origin,
        p.region,
        p.producer,
        p.process,
        p.roast,
        p.notes.join(' '),
        CATEGORY_LABELS[p.category],
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })

    const out = [...filtered]
    if (sort === 'featured') out.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    if (sort === 'price-asc') out.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') out.sort((a, b) => b.price - a.price)
    if (sort === 'roast') out.sort((a, b) => ROAST_ORDER[a.roast] - ROAST_ORDER[b.roast])
    if (sort === 'score') out.sort((a, b) => b.score - a.score)
    return out
  }, [category, query, sort])

  const shown = Math.min(visible, list.length)
  const remaining = list.length - shown
  const hasFilters = category !== 'all' || query.trim() !== '' || sort !== 'featured'

  const resetFilters = () => {
    setQuery('')
    setSort('featured')
    onCategoryChange('all')
  }

  return (
    <section className="shop section" id="shop">
      <div className="container">
        <Reveal className="shop-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              The coffee cabinet
            </p>
            <h2 className="section-title">
              Sixty coffees.
              <br />
              <em>Zero filler.</em>
            </h2>
          </div>
          <div className="shop-head-side">
            <p className="lead">
              Every lot is traceable to a farm, mill or cooperative. From bright washed Ethiopians
              and syrupy Kenyan cups to rare Geishas, easy decafs and cold-brew blends — find the
              one that sounds like your morning.
            </p>
            <div className="shop-count" aria-label={`${PRODUCT_COUNT} real coffees in stock`}>
              <strong>{PRODUCT_COUNT}</strong>
              <span>
                real coffees
                <br />
                in stock
              </span>
            </div>
          </div>
        </Reveal>

        <div className="shop-toolbar">
          <div className="filter-chips" role="group" aria-label="Filter coffees by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`chip ${category === cat.id ? 'is-active' : ''}`}
                aria-pressed={category === cat.id}
                onClick={() => onCategoryChange(cat.id)}
              >
                {cat.label}
                <span>{countByCategory(cat.id)}</span>
              </button>
            ))}
          </div>
          <div className="shop-tools">
            <label className="search-field">
              <Search size={17} aria-hidden="true" />
              <input
                id="shop-search"
                type="search"
                placeholder="Search coffee, origin or notes…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search coffees"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                  <X size={15} />
                </button>
              )}
            </label>
            <label className="sort-field">
              <SlidersHorizontal size={15} aria-hidden="true" />
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort coffees">
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to high</option>
                <option value="price-desc">Price: High to low</option>
                <option value="roast">Roast: Light to dark</option>
                <option value="score">Highest rated</option>
              </select>
              <ChevronDown size={15} aria-hidden="true" />
            </label>
          </div>
        </div>

        <div className="shop-meta" aria-live="polite">
          <p>
            Showing <strong>{shown}</strong> of <strong>{list.length}</strong>{' '}
            {list.length === 1 ? 'coffee' : 'coffees'}
            {category !== 'all' ? ` in ${CATEGORY_LABELS[category]}` : ''}
            {query.trim() ? ` for “${query.trim()}”` : ''}
          </p>
          <span>Roasted fresh · Ships in 1–2 days</span>
        </div>

        {list.length > 0 ? (
          <div className="product-grid">
            {list.slice(0, shown).map((product, i) => (
              <Reveal key={product.id} delay={(i % 4) * 45}>
                <ProductCard
                  product={product}
                  index={PRODUCTS.findIndex((p) => p.id === product.id)}
                  onQuickView={onQuickView}
                  onQuickAdd={onQuickAdd}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-mark" aria-hidden="true">
              ✦
            </span>
            <h3>No coffee matches that search.</h3>
            <p>Try a different origin, roast or tasting note. Or start again with all 60 coffees.</p>
            <button className="btn btn--primary btn--small" type="button" onClick={resetFilters}>
              Show all 60 coffees
            </button>
          </div>
        )}

        {list.length > 0 && remaining > 0 && (
          <div className="shop-more">
            <button className="btn btn--primary" type="button" onClick={() => setVisible((v) => v + PAGE)}>
              Show {Math.min(PAGE, remaining)} more <ChevronDown size={16} />
            </button>
            <button className="text-link" type="button" onClick={() => setVisible(list.length)}>
              Show all {list.length}
            </button>
            <p>{remaining} still to explore</p>
          </div>
        )}

        {list.length > 0 && remaining === 0 && hasFilters && (
          <div className="shop-more shop-more--end">
            <button className="text-link" type="button" onClick={resetFilters}>
              Reset filters and view all 60
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
