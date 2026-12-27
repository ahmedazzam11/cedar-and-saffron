import single from './single.js'
import espresso from './espresso.js'
import decaf from './decaf.js'
import cold from './cold.js'
import reserve from './reserve.js'
import brew from './brew.js'

export const CATEGORIES = [
  { id: 'all', label: 'All coffees' },
  { id: 'single', label: 'Single Origin' },
  { id: 'espresso', label: 'Espresso Blends' },
  { id: 'decaf', label: 'Decaf' },
  { id: 'cold', label: 'Cold Brew' },
  { id: 'reserve', label: 'Rare Reserve' },
  { id: 'brew', label: 'Brew & Gift' },
]

export const PRODUCTS = [...single, ...espresso, ...decaf, ...cold, ...reserve, ...brew]

export const PRODUCT_COUNT = PRODUCTS.length

export const FEATURED_IDS = ['s01', 's07', 's04', 'r01', 's10', 'r03', 's16', 's12']

export const FEATURED = FEATURED_IDS.map((id) => PRODUCTS.find((p) => p.id === id))

export const CATEGORY_LABELS = {
  single: 'Single Origin',
  espresso: 'Espresso Blend',
  decaf: 'Decaf',
  cold: 'Cold Brew',
  reserve: 'Rare Reserve',
  brew: 'Brew & Gift',
}

export function findProduct(id) {
  return PRODUCTS.find((p) => p.id === id)
}

export function formatPrice(value) {
  return `$${value.toFixed(2)}`
}

export function countByCategory(id) {
  if (id === 'all') return PRODUCTS.length
  return PRODUCTS.filter((p) => p.category === id).length
}
