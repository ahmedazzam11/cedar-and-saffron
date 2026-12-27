import { ArrowUpRight, Check, Clock, Leaf, Truck } from 'lucide-react'
import ProductBag from './ProductBag.jsx'
import Reveal from './Reveal.jsx'
import { findProduct } from '../data/products.js'

const HERO_BAG = findProduct('r01')

const PILLS = [
  { className: 'craft-pill--1', icon: Check, label: 'Specialty grade', value: '86+ cupping score' },
  { className: 'craft-pill--2', icon: Leaf, label: 'Direct trade', value: '28 producing partners' },
  { className: 'craft-pill--3', icon: Clock, label: 'Rested 48 hours', value: 'Peak sweetness, every bag' },
  { className: 'craft-pill--4', icon: Truck, label: 'Roasted weekly', value: 'Ships every Wednesday' },
]

export default function Craft({ onShop }) {
  return (
    <section className="craft" id="craft">
      <img
        className="craft-bg"
        src={`${import.meta.env.BASE_URL}images/swirl.jpg`}
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
      <div className="craft-shade" aria-hidden="true" />

      <div className="container craft-inner">
        <Reveal className="craft-copy">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-line" />
            The Cedar standard
          </p>
          <h2 className="section-title">
            Roasted to order.
            <br />
            <em>Never on a shelf.</em>
          </h2>
          <p>
            We roast in 12 kg batches every Tuesday, then rest each coffee for 48 hours so the crema,
            aroma and sweetness settle into place. Nothing sits in a warehouse. Nothing is older than
            the week it was born.
          </p>
          <ul className="craft-points">
            <li>
              <span>01</span> Sourced directly from 28 producing partners across 12 regions.
            </li>
            <li>
              <span>02</span> Cupped and scored before a single bag is printed.
            </li>
            <li>
              <span>03</span> Compostable bags, recyclable tins, carbon-neutral shipping.
            </li>
          </ul>
          <button className="btn btn--ghost" type="button" onClick={onShop}>
            Shop this week’s roast <ArrowUpRight size={17} />
          </button>
        </Reveal>

        <Reveal className="craft-stage" delay={120} tilt tiltMax={7}>
          <div className="craft-bag-wrap">
            <ProductBag product={HERO_BAG} size="heroCenter" />
          </div>
          {PILLS.map(({ className, icon: Icon, label, value }) => (
            <div className={`craft-pill ${className}`} key={label}>
              <span className="craft-pill-icon">
                <Icon size={15} strokeWidth={2} />
              </span>
              <span className="craft-pill-text">
                <small>{label}</small>
                <strong>{value}</strong>
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
