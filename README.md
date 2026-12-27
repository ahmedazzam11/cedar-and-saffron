# Cedar & Saffron — Small-Batch Coffee Roasters

A complete storefront concept for a specialty coffee roaster: 60 real coffee
products, a dark forest-green interface with saffron and warm cream accents, a
floating three-bag hero carousel, an editorial coffee-swirl section, category
filters, search, sorting, quick view, a persistent shopping bag and a demo
checkout.

## Run locally

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## What is inside

- **60 coffees across six categories:** 24 single origins, 12 espresso blends,
  6 decafs, 6 cold brews, 6 rare reserve lots and 6 brew-and-gift sets. Each
  product has an origin, region, producer, process, altitude, roast level,
  tasting notes, score, price, weight, brew suggestion and description.
- **Hero carousel:** eight featured coffees, three bags on stage, handwritten
  callouts, auto-advance and manual controls.
- **Shop:** category filters, live search across names, origins, notes and
  processes, sorting, progressive loading and quick add.
- **Product detail:** full spec sheet and quantity picker in a modal.
- **Bag and demo checkout:** saved in `localStorage`; checkout validates the
  form and shows an order reference. No payment is taken and no server is used.
- **Story, brew guide, newsletter and footer** sections.
- **Responsive and accessible:** keyboard controls, focus styles, escape-to-close
  dialogs and reduced-motion support.

## Stack

React 18, Vite 6, Lucide icons and hand-written CSS. Product packaging is drawn
in CSS so every one of the 60 coffees gets its own label without heavy images.
Editorial photography lives in `public/images/`.

## Publish on GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site and deploys
`dist/` to GitHub Pages on every push to `main`.

Live site: https://ahmedazzam11.github.io/cedar-and-saffron/
