# BlueBerry - online grocery store front end

A grocery and food store front end built with React and Vite: home page, catalogue,
product page, compare, cart, wishlist and a small theme panel. It was my final project
for the frontend diploma at Bravo Company.

**Live demo:** https://nouramohamed7.github.io/blue-berry-ecommerce/

## What it does

- Home page with a hero slider, category slider, "day of the deal" with a rolling
  countdown, new arrivals with tabs and a vendors section
- Catalogue with a grid/list switch, category filters and sorting by name and price
- Category pages, and a product page with image thumbnails, rating, description and
  add to cart / compare / wishlist
- Cart with quantity control, a 3% discount and a delivery fee, kept in `localStorage`
- Wishlist and compare pages, also kept in `localStorage`
- About, contact, login and register pages
- Theme panel: 10 accent colours and a light/dark switch

## Tech

React 19, Vite 6, React Router 7 (hash router), Bootstrap 5, Swiper, framer-motion,
Axios, sweetalert2, react-hot-toast, react-icons, lottie-react. ESLint with the Vite
React config plus `eslint-plugin-react`.

## Data

There is no backend. The catalogue is the 24 products in `src/common/ProductJson.js`
merged with the public demo API at dummyjson.com, in
`src/context/DisplayProductsContext.jsx`. If that API cannot be reached the app falls
back to the 24 local products.

Login, register and the contact form are UI only: they do not send anything anywhere.
All images are stock images.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run lint
```

## Deploying to GitHub Pages

The demo is published from the `gh-pages` branch:

```bash
npm run deploy
```

`vite.config.js` sets `base: "/blue-berry-ecommerce/"` so the built asset paths match
`https://nouramohamed7.github.io/blue-berry-ecommerce/`. If the repository is ever
renamed, that base has to change with it, otherwise the live site loads without its
CSS and JavaScript.

## Project layout

```
src/
  common/     header, footer, product card, product data
  component/  pages and page sections
  context/    products, cart, compare, wishlist and theme contexts
  hooks/      cart totals helper, framer-motion menu animation
  layout/     shell with header, outlet and footer
  utils/      price and rating formatting
```
