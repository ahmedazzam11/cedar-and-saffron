// Draws a fully labelled coffee bag in CSS. No image assets are needed per product.
export default function ProductBag({ product, size = 'card', className = '' }) {
  const isDecaf = product.category === 'decaf'
  const sub =
    product.style === 'reserve'
      ? 'Rare Reserve · Micro Lot'
      : isDecaf
        ? 'Swiss Water Decaf'
        : product.category === 'brew'
          ? 'Small Batch · Brew & Gift'
          : 'Coffee Roasters'
  const originLine = `${product.origin} · ${product.process
    .replace(', coarse ground', '')
    .replace(' · filter bags', '')
    .replace(' · coarse ground + filter bag', '')}`
  const notes = product.notes.slice(0, 2).join(' · ')

  return (
    <div className={`bag bag--${product.bag} bag--${product.style} bag--${size} ${className}`} aria-hidden="true">
      <div className="bag-top" />
      <div className="bag-body">
        <div className="bag-label">
          <span className="bag-valve" />
          <div className="bag-brand">
            Cedar <i>&amp;</i> Saffron
          </div>
          <div className="bag-sub">{sub}</div>
          <span className="bag-rule" />
          <div className="bag-name">{product.short}</div>
          <div className="bag-origin">{originLine}</div>
          <div className="bag-notes">{notes}</div>
          <div className="bag-foot">
            <span>{product.roast}</span>
            <span>{product.weight}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
