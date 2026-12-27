import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import ProductBag from './ProductBag.jsx'
import { formatPrice } from '../data/products.js'

const TINTS = ['sand', 'sage', 'blush', 'cream', 'mist', 'honey']
const EMPTY_FORM = { name: '', email: '', address: '', city: '', zip: '' }
const FREE_SHIPPING = 45
const SHIPPING_FEE = 5.5

export default function CartDrawer({ open, items, count, subtotal, onClose, onUpdateQty, onRemove, onClear, onBrowse }) {
  const [view, setView] = useState('bag')
  const [form, setForm] = useState(EMPTY_FORM)
  const [error, setError] = useState('')
  const [order, setOrder] = useState(null)
  const closeRef = useRef(null)
  const previousFocus = useRef(null)

  const shipping = subtotal >= FREE_SHIPPING || subtotal === 0 ? 0 : SHIPPING_FEE
  const total = subtotal + shipping

  useEffect(() => {
    if (!open) return
    setView('bag')
    setOrder(null)
    setError('')
    previousFocus.current = document.activeElement
    const timer = window.setTimeout(() => closeRef.current?.focus(), 120)
    return () => {
      window.clearTimeout(timer)
      if (previousFocus.current instanceof HTMLElement) previousFocus.current.focus()
    }
  }, [open])

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const placeOrder = (e) => {
    e.preventDefault()
    const clean = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]))
    if (!clean.name || !clean.address || !clean.city || !clean.zip || !/^\S+@\S+\.\S+$/.test(clean.email)) {
      setError('Please fill in every field and use a valid email address.')
      return
    }
    setError('')
    setOrder({
      id: `CS-${Date.now().toString(36).slice(-5).toUpperCase()}`,
      firstName: clean.name.split(/\s+/)[0],
      email: clean.email,
      count,
      total,
    })
    setForm(EMPTY_FORM)
    onClear()
    setView('done')
  }

  const heading =
    view === 'checkout' ? 'Almost golden.' : view === 'done' ? 'Thank you.' : count > 0 ? 'Your bag.' : 'Your bag.'
  const eyebrow = view === 'checkout' ? 'Checkout' : view === 'done' ? 'Order noted' : 'Your selection'

  return (
    <div className={`cart-layer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="scrim" onClick={onClose} />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag">
        <header className="cart-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              {eyebrow}
            </p>
            <h2>{heading}</h2>
          </div>
          <button ref={closeRef} className="cart-close" type="button" onClick={onClose} aria-label="Close bag">
            <X size={20} />
          </button>
        </header>

        {view === 'bag' && (
          <>
            {items.length === 0 ? (
              <div className="cart-empty">
                <span className="cart-empty-mark" aria-hidden="true">
                  ✦
                </span>
                <h3>Nothing steeping yet.</h3>
                <p>Explore 60 small-batch coffees and find your next golden cup.</p>
                <button className="btn btn--primary" type="button" onClick={onBrowse}>
                  Browse all 60 coffees
                </button>
              </div>
            ) : (
              <>
                <div className="cart-ship">
                  {subtotal >= FREE_SHIPPING ? (
                    <p>
                      <Check size={14} aria-hidden="true" /> You unlocked free shipping.
                    </p>
                  ) : (
                    <p>
                      Add <strong>{formatPrice(FREE_SHIPPING - subtotal)}</strong> more for free shipping.
                    </p>
                  )}
                  <div className="ship-bar" aria-hidden="true">
                    <span style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING) * 100)}%` }} />
                  </div>
                </div>

                <div className="cart-items">
                  {items.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className={`cart-thumb tint--${TINTS[item.tintIndex % TINTS.length]}`}>
                        <ProductBag product={item} size="mini" />
                      </div>
                      <div className="cart-item-main">
                        <div className="cart-item-top">
                          <h3>{item.name}</h3>
                          <button
                            type="button"
                            className="cart-remove"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Remove ${item.name} from bag`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <p className="cart-item-meta">
                          {item.weight} · {item.roast} roast
                        </p>
                        <div className="cart-item-bottom">
                          <div className="qty-stepper qty-stepper--sm" role="group" aria-label={`Quantity for ${item.name}`}>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, item.qty - 1)}
                              aria-label={item.qty === 1 ? `Remove ${item.name}` : `Decrease quantity of ${item.name}`}
                            >
                              <Minus size={13} />
                            </button>
                            <span>{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, item.qty + 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              disabled={item.qty >= 12}
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <span className="cart-line-price">{formatPrice(item.price * item.qty)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <footer className="cart-foot">
                  <div className="cart-row">
                    <span>Subtotal</span>
                    <strong>{formatPrice(subtotal)}</strong>
                  </div>
                  <div className="cart-row cart-row--muted">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                  </div>
                  <button className="btn btn--primary cart-checkout" type="button" onClick={() => setView('checkout')}>
                    Continue to checkout <ArrowRight size={17} />
                  </button>
                  <p className="cart-demo-note">Demo storefront · No payment is taken.</p>
                </footer>
              </>
            )}
          </>
        )}

        {view === 'checkout' && (
          <form className="checkout" onSubmit={placeOrder} noValidate>
            <button className="checkout-back" type="button" onClick={() => setView('bag')}>
              <ArrowLeft size={15} /> Back to bag
            </button>

            <div className="checkout-summary">
              <p>
                <strong>{count}</strong> {count === 1 ? 'coffee' : 'coffees'} · roasted to order
              </p>
              <div className="cart-row">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="cart-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              <div className="cart-row cart-row--total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
            </div>

            <div className="form-grid">
              <label className="checkout-field">
                <span>Full name</span>
                <input type="text" autoComplete="name" placeholder="Ava Morgan" value={form.name} onChange={setField('name')} required />
              </label>
              <label className="checkout-field">
                <span>Email</span>
                <input type="email" autoComplete="email" placeholder="ava@example.com" value={form.email} onChange={setField('email')} required />
              </label>
              <label className="checkout-field checkout-field--wide">
                <span>Street address</span>
                <input type="text" autoComplete="street-address" placeholder="24 Alder Lane" value={form.address} onChange={setField('address')} required />
              </label>
              <label className="checkout-field">
                <span>City</span>
                <input type="text" autoComplete="address-level2" placeholder="Portland" value={form.city} onChange={setField('city')} required />
              </label>
              <label className="checkout-field">
                <span>Postal code</span>
                <input type="text" autoComplete="postal-code" placeholder="97205" value={form.zip} onChange={setField('zip')} required />
              </label>
            </div>

            {error && (
              <p className="checkout-error" role="alert">
                {error}
              </p>
            )}

            <button className="btn btn--primary cart-checkout" type="submit">
              <ShoppingBag size={17} /> Place demo order · {formatPrice(total)}
            </button>
            <p className="cart-demo-note">This is a portfolio demo. No payment is collected and nothing is shipped.</p>
          </form>
        )}

        {view === 'done' && order && (
          <div className="order-done">
            <span className="done-mark" aria-hidden="true">
              <Check size={30} />
            </span>
            <p className="done-order">Order reference · {order.id}</p>
            <h3>Your golden cup is on its way, {order.firstName}.</h3>
            <p>
              We’ve noted <strong>{order.count}</strong> {order.count === 1 ? 'coffee' : 'coffees'} for a total of{' '}
              <strong>{formatPrice(order.total)}</strong>. Because this is a demo storefront, no payment was taken and
              no order will ship.
            </p>
            <div className="done-note">
              In a live shop, a payment link would go to <strong>{order.email}</strong>, and your coffee would roast on
              the next Tuesday roast day.
            </div>
            <button className="btn btn--primary" type="button" onClick={onBrowse}>
              Keep exploring the 60 coffees <ArrowRight size={17} />
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
