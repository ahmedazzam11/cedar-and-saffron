import { useEffect, useRef, useState } from 'react'
import { Check, Coffee, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import ProductBag from './ProductBag.jsx'
import { CATEGORY_LABELS, PRODUCTS, formatPrice } from '../data/products.js'
import { usePointerTilt } from '../hooks/useTilt.js'

const TINTS = ['sand', 'sage', 'blush', 'cream', 'mist', 'honey']

export default function ProductModal({ product, onClose, onAdd }) {
  const [qty, setQty] = useState(1)
  const closeRef = useRef(null)
  const visualRef = usePointerTilt({ max: 6, scale: 1, enabled: Boolean(product) })

  useEffect(() => {
    setQty(1)
  }, [product?.id])

  useEffect(() => {
    if (!product) return
    const previous = document.activeElement
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [product, onClose])

  if (!product) return null

  const idx = PRODUCTS.findIndex((p) => p.id === product.id)
  const tint = TINTS[idx % TINTS.length]

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
        <button ref={closeRef} className="modal-close" type="button" onClick={onClose} aria-label="Close product details">
          <X size={20} />
        </button>

        <div className={`modal-visual tint--${tint} tilt`} ref={visualRef}>
          <span className="modal-visual-kicker">{CATEGORY_LABELS[product.category]}</span>
          <span className="modal-visual-score">{product.score} pts · {product.roast} roast</span>
          <div className="modal-bag">
            <ProductBag product={product} size="modal" />
          </div>
        </div>

        <div className="modal-body">
          <p className="product-kicker">
            {product.origin} · {product.region}
          </p>
          <h2 id="product-modal-title">{product.name}</h2>

          <div className="modal-notes">
            {product.notes.map((note) => (
              <span key={note}>{note}</span>
            ))}
          </div>

          <p className="modal-desc">{product.description}</p>

          <dl className="modal-specs">
            <div>
              <dt>Producer</dt>
              <dd>{product.producer}</dd>
            </div>
            <div>
              <dt>Process</dt>
              <dd>{product.process}</dd>
            </div>
            <div>
              <dt>Altitude</dt>
              <dd>{product.altitude}</dd>
            </div>
            <div>
              <dt>Roast</dt>
              <dd>{product.roast}</dd>
            </div>
            <div>
              <dt>Origin</dt>
              <dd>{product.origin}</dd>
            </div>
            <div>
              <dt>Bag size</dt>
              <dd>{product.weight}</dd>
            </div>
          </dl>

          <p className="modal-brew">
            <Coffee size={15} aria-hidden="true" />
            <span>
              <strong>Brew it:</strong> {product.brew}
            </span>
          </p>

          <div className="modal-buy">
            <div className="qty-stepper" role="group" aria-label="Quantity">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                disabled={qty <= 1}
              >
                <Minus size={15} />
              </button>
              <span aria-live="polite">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(12, q + 1))}
                aria-label="Increase quantity"
                disabled={qty >= 12}
              >
                <Plus size={15} />
              </button>
            </div>
            <button className="btn btn--primary modal-add" type="button" onClick={() => onAdd(product, qty)}>
              <ShoppingBag size={17} /> Add to bag · {formatPrice(product.price * qty)}
            </button>
          </div>

          <p className="modal-ship">
            <Check size={14} aria-hidden="true" /> In stock · Roasted to order · Ships in 1–2 business days
          </p>
        </div>
      </div>
    </div>
  )
}
