import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Craft from './components/Craft.jsx'
import Shop from './components/Shop.jsx'
import Story from './components/Story.jsx'
import Brew from './components/Brew.jsx'
import Footer from './components/Footer.jsx'
import ProductModal from './components/ProductModal.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import { PRODUCTS, findProduct } from './data/products.js'

const BAG_KEY = 'cedar-saffron-bag-v1'
const TICKER = [
  'Single origin',
  'Espresso blends',
  'Rare reserve',
  'Decaf, done properly',
  'Cold brew',
  'Drip bags & gifts',
  'Roasted to order',
]

function loadBag() {
  try {
    const raw = window.localStorage.getItem(BAG_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item) => item && typeof item.id === 'string' && findProduct(item.id))
      .map((item) => ({
        id: item.id,
        qty: Math.min(12, Math.max(1, Math.round(Number(item.qty) || 1))),
      }))
  } catch {
    return []
  }
}

export default function App() {
  const [cart, setCart] = useState(loadBag)
  const [bagOpen, setBagOpen] = useState(false)
  const [quickView, setQuickView] = useState(null)
  const [toast, setToast] = useState(null)
  const [shopCategory, setShopCategory] = useState('all')
  const toastTimer = useRef(null)

  const detailed = useMemo(
    () =>
      cart
        .map((item) => {
          const product = findProduct(item.id)
          if (!product) return null
          return {
            ...product,
            qty: item.qty,
            tintIndex: PRODUCTS.findIndex((p) => p.id === product.id),
          }
        })
        .filter(Boolean),
    [cart],
  )

  const count = detailed.reduce((sum, item) => sum + item.qty, 0)
  const subtotal = detailed.reduce((sum, item) => sum + item.price * item.qty, 0)

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_KEY, JSON.stringify(cart))
    } catch {
      // Storage can be blocked in private windows; the bag still works for the session.
    }
  }, [cart])

  useEffect(() => {
    const locked = bagOpen || Boolean(quickView)
    document.body.classList.toggle('is-locked', locked)
    return () => document.body.classList.remove('is-locked')
  }, [bagOpen, quickView])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setBagOpen(false)
        setQuickView(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const showToast = useCallback((msg) => {
    setToast({ id: Date.now(), msg })
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2800)
  }, [])

  const addToCart = useCallback(
    (product, qty = 1, options = {}) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id)
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, qty: Math.min(12, item.qty + qty) } : item,
          )
        }
        return [...prev, { id: product.id, qty: Math.min(12, Math.max(1, qty)) }]
      })
      if (options.openBag) {
        setQuickView(null)
        setBagOpen(true)
      } else {
        showToast(`${product.name} added to your bag`)
      }
    },
    [showToast],
  )

  const updateQty = useCallback((id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id))
      return
    }
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, qty: Math.min(12, qty) } : item)))
  }, [])

  const removeItem = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])
  const closeBag = useCallback(() => setBagOpen(false), [])
  const closeQuickView = useCallback(() => setQuickView(null), [])

  const goToShop = useCallback((category = 'all') => {
    setShopCategory(category)
    window.setTimeout(() => {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 40)
  }, [])

  const handleSearch = useCallback(() => {
    setShopCategory('all')
    window.setTimeout(() => {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.setTimeout(() => document.getElementById('shop-search')?.focus({ preventScroll: true }), 650)
    }, 40)
  }, [])

  const browseFromCart = useCallback(() => {
    setBagOpen(false)
    window.setTimeout(() => {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 120)
  }, [])

  return (
    <>
      <Header bagCount={count} onOpenBag={() => setBagOpen(true)} onSearch={handleSearch} />

      <main>
        <Hero onShopAll={() => goToShop('all')} />

        <div className="ticker" role="marquee" aria-label="Our coffee range">
          <div className="ticker-track" aria-hidden="true">
            {[0, 1].map((group) => (
              <div className="ticker-group" key={group}>
                {TICKER.map((item) => (
                  <Fragment key={item}>
                    <span>{item}</span>
                    <i>✦</i>
                  </Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        <Craft onShop={() => goToShop('all')} />

        <Shop
          category={shopCategory}
          onCategoryChange={setShopCategory}
          onQuickView={setQuickView}
          onQuickAdd={(product) => addToCart(product, 1)}
        />

        <Story onShop={() => goToShop('all')} />

        <Brew onShop={() => goToShop('all')} />
      </main>

      <Footer onShopCategory={goToShop} />

      <ProductModal
        product={quickView}
        onClose={closeQuickView}
        onAdd={(product, qty) => addToCart(product, qty, { openBag: true })}
      />

      <CartDrawer
        open={bagOpen}
        items={detailed}
        count={count}
        subtotal={subtotal}
        onClose={closeBag}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onClear={clearCart}
        onBrowse={browseFromCart}
      />

      {toast && (
        <div className="toast" key={toast.id} role="status">
          <Check size={15} aria-hidden="true" />
          {toast.msg}
        </div>
      )}
    </>
  )
}
