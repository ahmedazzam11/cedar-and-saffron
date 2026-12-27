import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'

const STATS = [
  { value: '12', label: 'Growing regions' },
  { value: '28', label: 'Producing partners' },
  { value: '60', label: 'Coffees in the cabinet' },
  { value: '86+', label: 'Minimum cupping score' },
]

export default function Story({ onShop }) {
  return (
    <section className="story section" id="story">
      <div className="container story-grid">
        <Reveal className="story-media" tilt tiltMax={5}>
          <div className="story-photo">
            <img
              src={`${import.meta.env.BASE_URL}images/farm.jpg`}
              alt="Ripe coffee cherries on a branch above a misty highland coffee farm at golden hour"
              loading="lazy"
            />
          </div>
          <div className="story-badge">
            <span className="story-badge-mark" aria-hidden="true">
              ✦
            </span>
            <div>
              <strong>12 regions</strong>
              <span>28 producing partners</span>
            </div>
          </div>
          <div className="story-card">
            <span className="story-card-kicker">Direct since 2019</span>
            <p>We pay above the Fairtrade floor and publish what we pay for every lot.</p>
          </div>
        </Reveal>

        <Reveal className="story-copy" delay={100}>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            From the highlands
          </p>
          <h2 className="section-title">
            Good coffee starts with <em>good company.</em>
          </h2>
          <p className="lead">
            We buy small, pay well and stay close to the people who grow our coffee. No faceless
            middlemen, no mystery blends, no coffee that has been waiting around since last spring.
          </p>
          <p className="story-p">
            Our green buyer visits every partner during harvest, tastes every lot on the table and
            only brings home coffees that make us stop and pour a second cup. That is how a cabinet
            of 60 begins — one remarkable farm at a time.
          </p>

          <div className="story-stats">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="story-actions">
            <button className="btn btn--primary" type="button" onClick={onShop}>
              Shop the harvest <ArrowUpRight size={17} />
            </button>
            <a className="text-link" href="#brew">
              Learn to brew <ArrowRight size={15} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
