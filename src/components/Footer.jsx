import { useState } from 'react'
import { ArrowRight, Check, Mail } from 'lucide-react'
import { CATEGORIES, countByCategory } from '../data/products.js'

const EXPLORE = [
  { label: 'Our craft', href: '#craft' },
  { label: 'Our story', href: '#story' },
  { label: 'Brew guide', href: '#brew' },
  { label: 'Back to top', href: '#top' },
]

export default function Footer({ onShopCategory }) {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSent(true)
    setEmail('')
  }

  return (
    <footer className="site-foot" id="contact">
      <div className="container">
        <div className="foot-cta">
          <div className="foot-cta-copy">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-line" />
              Join the roast list
            </p>
            <h2>
              Your first golden cup <em>is waiting.</em>
            </h2>
          </div>
          <div className="newsletter">
            <p>
              Get 10% off your first bag, brew notes from the roastery and first pick of every
              reserve lot.
            </p>
            {sent ? (
              <p className="newsletter-done" role="status">
                <Check size={17} aria-hidden="true" /> You’re on the list. Your 10% code is on its way.
              </p>
            ) : (
              <form onSubmit={submit} noValidate>
                <label className="newsletter-field">
                  <Mail size={17} aria-hidden="true" />
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    aria-label="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit">
                    Get 10% off <ArrowRight size={16} />
                  </button>
                </label>
                {error ? (
                  <p className="newsletter-error" role="alert">
                    {error}
                  </p>
                ) : (
                  <span className="newsletter-note">No spam. Just good coffee, twice a month.</span>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="foot-grid">
          <div className="foot-brand">
            <a className="brand foot-logo" href="#top" aria-label="Cedar and Saffron, back to top">
              <span className="brand-kicker">Small-batch coffee roasters</span>
              <span className="brand-word">
                Cedar <em>&amp;</em> Saffron
              </span>
              <span className="brand-kicker">Portland · Oregon · Est. 2019</span>
            </a>
            <p className="foot-blurb">
              Sixty remarkable coffees from twelve growing regions, roasted to order in small batches
              and shipped fresh from Portland.
            </p>
          </div>

          <div className="foot-col">
            <h3>Shop</h3>
            <ul>
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button type="button" onClick={() => onShopCategory(cat.id)}>
                    {cat.label} <small>{countByCategory(cat.id)}</small>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="foot-col">
            <h3>Explore</h3>
            <ul>
              {EXPLORE.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="foot-col foot-col--visit">
            <h3>Visit the roastery</h3>
            <p>
              214 Alder Lane
              <br />
              Portland, Oregon 97205
            </p>
            <p>
              Wed–Sun · 8am–4pm
              <br />
              <a href="mailto:hello@cedarandsaffron.coffee">hello@cedarandsaffron.coffee</a>
            </p>
          </div>
        </div>

        <div className="foot-bottom">
          <p>© 2026 Cedar &amp; Saffron Coffee Roasters · Demo storefront.</p>
          <p>60 coffees · 12 origins · Roasted in Portland, Oregon</p>
        </div>
      </div>
    </footer>
  )
}
