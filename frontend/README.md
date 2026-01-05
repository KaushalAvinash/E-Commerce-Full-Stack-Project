# Frontend — Ecommerce App ⚡

A Vite + React frontend for the Ecommerce App. This README has a more detailed guide for local development, architecture, env variables, and common troubleshooting.

---

## Table of contents

- Quick start
- Scripts
- Environment variables
- Architecture & folder structure
- Routes & pages
- Context API (ShopContext)
- Payment integrations & backend endpoints
- Assets and images
- Linting, formatting & tooling
- Troubleshooting & common gotchas
- Build & deployment
- Development checklist & contribution tips

---

## Quick start 🔧

1. Install dependencies:

```bash
npm install
# or yarn / pnpm install
```

2. Start the dev server:

```bash
npm run dev
```

Open `http://localhost:5173` (Vite default) in your browser.

---

## Scripts (in `package.json`)

- `npm run dev` — start Vite dev server (hot reload)
- `npm run build` — production build (outputs `dist/`)
- `npm run preview` — preview production build locally
- `npm run lint` — run ESLint over the project

---

## Environment variables (Vite)

Create a `.env` file inside `frontend/` (DO NOT commit secrets). Example `.env`:

```env
VITE_BACKEND_URL=http://localhost:4000
VITE_RAZORPAY_KEY_ID=rzp_test_XXXXXXXXXXXX
```

Important variables used by the frontend:
- `VITE_BACKEND_URL` — Backend base URL used for API calls (e.g., product list, cart operations, order endpoints)
- `VITE_RAZORPAY_KEY_ID` — Razorpay **public** key used by the client-side checkout

Notes:
- Any env keys exposed to the browser must start with `VITE_`.
- Restart the dev server after changing `.env`.

---

## Architecture & folder structure 🔭

Important folders/files:

- `index.html` — App entry; includes Razorpay checkout script.
- `src/main.jsx` — React entry; wraps app with `ShopContext` and `BrowserRouter`.
- `src/App.jsx` — Route definitions and common layout (`Navbar`, `Footer`).
- `src/context/ShopContext.jsx` — Central context managing products, cart, token and API helpers.
- `src/pages/` — Page components (Home, Collection, Product, Cart, PlaceOrder, Login, Orders, Verify, etc.).
- `src/components/` — Reusable UI components (Navbar, Footer, CartTotal, SearchBar, ProductItem, etc.).
- `src/assets/` — Static images and sample product list (`assets.js` exports `assets` and sample `products`).
- `vite.config.js` & Tailwind config — Dev tooling and Tailwind CSS integration.

---

## Routes & pages 📍

Defined routes (see `src/App.jsx`):
- `/` — Home (Hero, Latest Collection, Best Seller)
- `/collection` — Product listing
- `/product/:productId` — Single product view
- `/cart` — Shopping cart
- `/place-order` — Checkout form & payment
- `/orders` — User orders
- `/login` — Sign in / register
- `/verify` — Stripe verification callback (used after Stripe checkout)

---

## Context API (ShopContext) 🔗

`ShopContext` exposes helpers and state commonly used throughout the app:
- `products` — Product list (fetched from backend `/api/product/list`)
- `cartItems`, `setCartItems` — Cart state keyed by productId and size
- `addToCart(itemId, size)` — Add an item to cart (syncs with backend if authenticated)
- `updateQuantity(itemId, size, quantity)` — Update quantity (syncs with backend if authenticated)
- `getCartCount()` — Total item count helper
- `getCartAmount()` — Cart subtotal (before delivery fee)
- `currency` and `delivery_fee`
- `backendUrl`, `navigate`, `token`, `setToken`

Tip: The app stores the JWT token in `localStorage` and loads it into `ShopContext` on start.

---

## Payment integrations & backend endpoints 💳

The frontend relies on these backend endpoints (copy/paste from usage in code):
- `GET /api/product/list` — fetch product catalog
- `POST /api/cart/add` — add item to user cart (auth)
- `POST /api/cart/update` — update cart item quantity (auth)
- `POST /api/cart/get` — get user cart (auth)
- `POST /api/user/register` — sign up
- `POST /api/user/login` — sign in
- `POST /api/order/place` — place COD order
- `POST /api/order/stripe` — create Stripe session
- `POST /api/order/razorpay` — create Razorpay order
- `POST /api/order/verifyRazorpay` — verify Razorpay payment
- `POST /api/order/verifyStripe` — verify Stripe payment (used in `/verify`)

Notes for payments:
- Razorpay: SDK script included in `index.html` and frontend uses `VITE_RAZORPAY_KEY_ID` plus backend-provided order payload. Use test keys in development.
- Stripe: Backend returns a `session_url` that the frontend redirects to. After payment, Stripe redirects back to `/verify` which calls `verifyStripe` endpoint.

---

## Assets & product fixtures 🖼️

- `src/assets/assets.js` exports an `assets` object (logos, icons) and a sample `products` array useful for local dev/pages before backend is available.
- Images live in `src/assets/` and are imported directly by components.


---

## Build  🚀

1. Build:

```bash
npm run build
```

2. Preview locally:

```bash
npm run preview
```

