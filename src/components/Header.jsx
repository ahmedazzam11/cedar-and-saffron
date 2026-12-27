import { useEffect, useState } from 'react'
import { Menu, X, Search, ShoppingBag } from 'lucide-react'

const NAV = [
  { label: 'Shop', href: '#shop' },
  { label: 'Our craft', href: '#craft' },
  { label: 'Our story', href: '#story' },
  { label: 'Brew guide', href: '#brew' },
]

export default function Header({ bagCount, onOpenBag, onSearch }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth > 960 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <header className="site-head">
      <div className="announce">
        <div className="announce-track">
          <span>Free shipping on orders over $45</span>
          <i aria-hidden="true">✦</i>
          <span>Roasted to order every Tuesday</span>
          <i aria-hidden="true">✦</i>
          <span>60 coffees · 12 growing regions</span>
          <i aria-hidden="true">✦</i>
        </div>
      </div>

      <div className="nav-shell">
        <div className="container nav-row">
          <nav className="nav-links" aria-label="Primary">
            {NAV.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <a className="brand" href="#top" aria-label="Cedar and Saffron, back to top">
            <span className="brand-kicker">Small-batch coffee roasters</span>
            <span className="brand-word">
              Cedar <em>&amp;</em> Saffron
            </span>
            <span className="brand-kicker brand-kicker--last">Portland · Oregon · Est. 2019</span>
          </a>

          <div className="nav-actions">
            <button className="icon-btn" type="button" onClick={onSearch} aria-label="Search the 60 coffees">
              <Search size={20} strokeWidth={1.8} />
            </button>
            <button className="bag-btn" type="button" onClick={onOpenBag} aria-label={`Open bag, ${bagCount} items`}>
              <ShoppingBag size={17} strokeWidth={1.9} />
              <span>Bag</span>
              <span className="bag-count" key={bagCount}>
                {bagCount}
              </span>
            </button>
            <button
              className="icon-btn menu-btn"
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div id="mobile-menu" className="mobile-menu" hidden={!open}>
          {NAV.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
          <button
            type="button"
            className="mobile-search"
            onClick={() => {
              setOpen(false)
              onSearch()
            }}
          >
            <Search size={16} /> Search all 60 coffees
          </button>
          <p className="mobile-note">Roasted to order every Tuesday · Free shipping over $45</p>
        </div>
      </div>
    </header>
  )
}
