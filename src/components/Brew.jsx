import { ArrowUpRight, Coffee, Droplets, Timer } from 'lucide-react'
import Reveal from './Reveal.jsx'

const STEPS = [
  {
    number: '01',
    icon: Coffee,
    title: 'Dose 18 g',
    text: 'Weigh 18 g of coffee and grind it medium-fine — about the texture of coarse sea salt.',
  },
  {
    number: '02',
    icon: Droplets,
    title: 'Bloom with 40 g',
    text: 'Pour 40 g of water at 94°C over the grounds. Wait 35 seconds while the coffee breathes.',
  },
  {
    number: '03',
    icon: Timer,
    title: 'Finish at 2:45',
    text: 'Pour in slow circles up to 300 g. Let it draw down, give the cup a swirl, and serve.',
  },
]

export default function Brew({ onShop }) {
  return (
    <section className="brew section" id="brew">
      <div className="container brew-grid">
        <Reveal className="brew-media" tilt tiltMax={5}>
          <img
            src={`${import.meta.env.BASE_URL}images/brew.jpg`}
            alt="Pour-over coffee brewing in a white ceramic dripper beside a cup of black coffee and scattered beans"
            loading="lazy"
          />
          <div className="brew-quote">
            “The best cup is the one you slow down for.”
            <span>— Maya, head roaster</span>
          </div>
        </Reveal>

        <Reveal className="brew-copy" delay={100}>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            The daily ritual
          </p>
          <h2 className="section-title">
            A better cup in <em>four quiet minutes.</em>
          </h2>
          <p className="lead">
            Great coffee does not need a laboratory. A scale, a kettle and a little patience will
            get you most of the way there. This is our house pour-over recipe — the one we use every
            morning at the roastery bar.
          </p>

          <ol className="brew-steps">
            {STEPS.map(({ number, icon: Icon, title, text }) => (
              <li className="brew-step" key={number}>
                <span className="brew-step-icon" aria-hidden="true">
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <div>
                  <span className="brew-step-number">Step {number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="brew-actions">
            <button className="btn btn--primary" type="button" onClick={onShop}>
              Find your brew <ArrowUpRight size={17} />
            </button>
            <span className="brew-note">Works beautifully with any light or medium roast.</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
