# Ecommerce App — Forever 🛍️

Simple, single-line description:
A full-stack e-commerce sample app (backend + storefront + admin panel) built with Node, Express, MongoDB, React and Vite.

---

## Quick overview 🚀

- Backend: Node + Express API (MongoDB + Cloudinary + Stripe + Razorpay integrations)
- Frontend: React + Vite storefront (`/frontend`)
- Admin: React + Vite admin dashboard (`/admin`)

---

## Quick start (local) 🔧

1. Clone repository and open a terminal in the project root.

2. Start the backend:

```bash
cd backend
npm install
# dev (auto-restart):
npm run server
# or production start:
npm start
```

3. Start the storefront (in a separate shell):

```bash
cd frontend
npm install
npm run dev
```

4. Start the admin panel (in a separate shell):

```bash
cd admin
npm install
npm run dev
```

---

## Environment variables ⚙️

- Backend (examples; stored in `backend/.env`):
  - `MONGODB_URI` — e.g. `mongodb://localhost:27017`
  - `JWT_SECRET`
  - `ADMIN_EMAIL`, `ADMIN_PASSWORD`
  - `CLOUDINARY_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_SECRET_KEY`
  - `STRIPE_SECRET_KEY`
  - `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`
  - `PORT` (optional)

- Frontend (Vite): create `frontend/.env`
  - `VITE_BACKEND_URL=http://localhost:4000`
  - `VITE_RAZORPAY_KEY_ID=your_razorpay_key`

- Admin: create `admin/.env`
  - `VITE_BACKEND_URL=http://localhost:4000`

Note: Do not commit secrets. Restart dev servers after changing env files.

---

## Project structure 🔭

- `/backend` — Express API, controllers, models, routes, auth and payment code
- `/frontend` — Storefront React app (see `frontend/README.md` for details)
- `/admin` — Admin dashboard React app (see `admin/README.md` for details)
- `README.md` — this file (top-level summary)

---

## Where to find more details 📚

- Frontend README: `frontend/README.md` (setup, routes, env, payments)
- Admin README: `admin/README.md` (setup, routes, env, admin tips)
- Backend: inspect `backend/` source — envs and endpoints are defined in code; add a `backend/README.md` if you'd like a per-backend doc.

---

## Common tasks & commands ✅

- Lint frontend or admin: `cd frontend && npm run lint` / `cd admin && npm run lint`
- Start backend in dev: `cd backend && npm run server`
- Build for production: `npm run build` inside `frontend` or `admin` and deploy `dist/` to static host

---

