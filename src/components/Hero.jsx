import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowDown, ArrowUpRight, Star } from 'lucide-react'
import { FEATURED } from '../data/products.js'
import ProductBag from './ProductBag.jsx'
import { usePointerParallax, usePointerTilt } from '../hooks/useTilt.js'

export default function Hero({ onShopAll }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = FEATURED.length
  const heroRef = usePointerParallax()
  const stageRef = usePointerTilt({ max: 9, scale: 1.01 })

  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setIndex((v) => (v + 1) % total), 5600)
    return () => window.clearInterval(timer)
  }, [paused, total])

  const center = FEATURED[index]
  const left = FEATURED[(index - 1 + total) % total]
  const right = FEATURED[(index + 1) % total]
  const prev = () => setIndex((v) => (v - 1 + total) % total)
  const next = () => setIndex((v) => (v + 1) % total)

  return (
    <section
      className="hero"
      id="top"
      ref={heroRef}
      aria-label="Featured coffees"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-orb hero-orb--a" />
        <span className="hero-orb hero-orb--b" />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Small-batch coffee · Portland, OR
          </p>
          <h1>
            <span>Slow-roasted,</span>
            <br />
            <em>wildly fresh.</em>
          </h1>
          <p className="hero-lead">
            Sixty remarkable coffees from twelve growing regions. Roasted to order in small batches,
            rested for 48 hours, and shipped straight from our Portland roastery.
          </p>
          <div className="hero-actions">
            <button className="btn btn--primary" type="button" onClick={onShopAll}>
              Shop all 60 coffees <ArrowUpRight size={17} />
            </button>
            <a className="text-link" href="#craft">
              How we roast <ArrowDown size={15} />
            </a>
          </div>
          <div className="hero-proof">
            <div className="proof-stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p>
              <strong>4.9</strong> from 2,400+ coffee lovers · Roasted every Tuesday
            </p>
          </div>
        </div>

        <div className="hero-stage tilt" ref={stageRef}>
          <div className="stage-glow" aria-hidden="true" />
          <div className="stage-ring stage-ring--outer" aria-hidden="true" />
          <div className="stage-ring stage-ring--inner" aria-hidden="true" />

          <div className="stage-stamp" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="stampCircle" d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
              </defs>
              <text>
                <textPath href="#stampCircle" startOffset="0">
                  ROASTED TO ORDER · SMALL BATCH ·
                </textPath>
              </text>
            </svg>
            <span className="stamp-center">✦</span>
          </div>

          <div className="hero-bags" key={center.id}>
            <div className="hero-bag hero-bag--left">
              <ProductBag product={left} size="heroSide" />
            </div>
            <div className="hero-bag hero-bag--center">
              <ProductBag product={center} size="heroCenter" />
            </div>
            <div className="hero-bag hero-bag--right">
              <ProductBag product={right} size="heroSide" />
            </div>
          </div>

          <div className="stage-note stage-note--left" key={`note-l-${center.id}`} aria-hidden="true">
            <span>{center.notes[0]} &amp;</span>
            <span>{center.notes[1].toLowerCase()}</span>
            <svg className="note-arrow note-arrow--left" viewBox="0 0 120 46">
              <path d="M5 5c36 2 62 15 80 33" />
              <path d="M73 31l13 9 3-16" />
            </svg>
          </div>

          <div className="stage-note stage-note--right" key={`note-r-${center.id}`} aria-hidden="true">
            <span>roasted to</span>
            <span>order ✦</span>
            <svg className="note-arrow note-arrow--right" viewBox="0 0 120 46">
              <path d="M115 5c-36 2-62 15-80 33" />
              <path d="M47 31l-13 9-3-16" />
            </svg>
          </div>

          <div className="stage-beans" aria-hidden="true">
            <span className="bean bean--1" />
            <span className="bean bean--2" />
            <span className="bean bean--3" />
            <span className="bean bean--4" />
            <span className="bean bean--5" />
          </div>

          <div className="stage-cup" aria-hidden="true">
            <span className="cup-saucer" />
            <span className="cup-handle" />
            <span className="cup-body" />
          </div>

          <div className="stage-caption">
            <div className="stage-info" aria-live="polite">
              <span className="stage-index">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span className="stage-origin">
                {center.origin} · {center.region}
              </span>
            </div>
            <div className="stage-controls">
              <button type="button" onClick={prev} aria-label="Previous featured coffee">
                <ArrowLeft size={16} />
              </button>
              {FEATURED.map((product, i) => (
                <button
                  key={product.id}
                  type="button"
                  className={`dot ${i === index ? 'is-active' : ''}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${product.name}`}
                  aria-current={i === index}
                />
              ))}
              <button type="button" onClick={next} aria-label="Next featured coffee">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
