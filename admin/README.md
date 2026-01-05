# Admin Panel — Ecommerce App (Forever Admin) ⚙️

This is the admin panel for the Ecommerce App — a lightweight Vite + React dashboard for managing products and orders.

---

## Quick start 🔧

1. Install dependencies:

```bash
npm install
# or
# yarn
# pnpm install
```

2. Start the dev server:

```bash
npm run dev
```

Open `http://localhost:5173` (default Vite admin port) in your browser.

---

## Scripts (in `package.json`)

- `npm run dev` — start Vite dev server (hot reload)
- `npm run build` — production build (outputs `dist/`)
- `npm run preview` — preview production build locally
- `npm run lint` — run ESLint over the codebase

---

## Environment variables

Create a `.env` file in the `admin/` folder. Example (already present in repo):

```
VITE_BACKEND_URL='http://localhost:4000'
```

- `VITE_BACKEND_URL` — base URL for backend API calls.
- Note: Remove quotes if your environment or deploy platform requires plain values: `VITE_BACKEND_URL=http://localhost:4000`.

---

## Architecture & important files 🗂️

- `index.html` — app entry
- `src/main.jsx` — React bootstrapping
- `src/App.jsx` — layout, token handling and routes
- `src/components/` — `Navbar`, `Sidebar`, `Login` components
- `src/pages/` — `Add` (add products), `List` (view/remove products), `Orders` (view and update order status)
- `src/assets/` — small set of admin images/icons used by UI
- `vite.config.js` — Vite configuration

---

## Routes & pages 📍

- `/add` — Add new product (images via file upload; uses FormData)
- `/list` — Product list with remove action
- `/orders` — Orders listing with status updates

---

## Backend API endpoints used 🔌

The admin panel expects these backend endpoints (see code references):

- `POST /api/user/admin` — admin login (returns token)
- `GET /api/product/list` — fetch all products
- `POST /api/product/add` — add product (multipart FormData; images fields: `image1`, `image2`, ...)
- `POST /api/product/remove` — remove product (body: `{ id }`)
- `POST /api/order/list` — fetch all orders (auth required)
- `POST /api/order/status` — update order status (body: `{ orderId, status }`)

Notes:
- All authenticated endpoints use a `token` header set from localStorage (see `App.jsx`).

---

## Important implementation details & tips 💡

- Authentication: Admin login stores token in `localStorage`. `App.jsx` reads token on mount and persists it if set.
- File Uploads: `Add.jsx` uses `FormData` to send images to the backend and shows previews using `URL.createObjectURL()`.
- Product sizes: Sizes are stored as a JSON string (`sizes` field) when submitting the product.
- Order updates: `Orders.jsx` calls `/api/order/status` to mutate status; the page refreshes order list after changes.
- Currency: `currency` constant is set in `App.jsx` (`'$'`).

---

## Accessibility & UX notes (possible improvements)

- Login form currently submits on button click but doesn't disable the submit button during requests. Consider adding loading states.
- The product list rendering in `List.jsx` uses a `.map()` but returns JSX inside the callback without an explicit `return` (fix needed). Also `currency` is referenced but not imported — consider adding `import { currency } from '../App'` or compute price display safely.
- Add confirmation modals for destructive actions (product removal).
- Add form validation for price (ensuring numeric) and required image checks.

---

## Troubleshooting & common gotchas ⚠️

- If the admin panel shows a blank login or fails to fetch data, verify `VITE_BACKEND_URL` and that the backend is running.
- CORS errors: Ensure backend is configured to accept requests from the dev server origin.
- File upload size: Large images may fail; check backend upload limits and storage configuration.

---

## Linting & formatting ✨

- ESLint is set up (`npm run lint`) — run it and fix reported issues.
- Tailwind classes are used in component styling; check `src/index.css` for Tailwind base imports.

---

## Build & deployment 🚀

1. Build:

```bash
npm run build
```

2. Preview locally:

```bash
npm run preview
```

3. Deploy `dist/` to any static host (Netlify, Vercel, S3, etc.). Ensure `VITE_BACKEND_URL` is set in the host environment.

---

