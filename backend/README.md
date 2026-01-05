# E-commerce App — Backend

## Overview 🔧
This is the backend server for the E-commerce App. It is built with Node.js, Express and MongoDB. Key features include user authentication, product management, cart handling, order placement (COD, Stripe, Razorpay), Cloudinary image uploads, and admin endpoints for product and order management.

---

## Table of Contents
- Overview
- Tech Stack
- Getting Started
  - Prerequisites
  - Install & Run
- Environment Variables
- Available Scripts
- API Endpoints
  - User
  - Product
  - Cart
  - Order
- Folder Structure
- Notes & Known Issues
- Contribution
- License

---

## Tech Stack
- Node.js (ES Modules)
- Express
- MongoDB (Mongoose)
- Cloudinary (image upload)
- Stripe & Razorpay (payments)
- JWT for authentication
- Multer for file uploads

---

## Getting Started 🚀
### Prerequisites
- Node.js (>=16)
- npm
- MongoDB instance (Atlas or local)

### Install
1. From the `backend` folder:

```bash
npm install
```

2. Create a `.env` file in the `backend` directory with the values described below.

### Run
- Start server:

```bash
npm run start
# or (development with auto-reload)
npm run server
```

The server listens on `PORT` (defaults to `4000`), and exposes APIs under `/api/*`.

---

## Environment Variables
Create a `.env` file and set the following variables (example values shown):

```
PORT=4000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net
JWT_SECRET=your_jwt_secret
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_api_secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=adminpassword
STRIPE_SECRET_KEY=sk_test_...
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=... 
```

Notes:
- `MONGODB_URI` should be the connection string to your MongoDB; database `e-commerce` is appended by the code.
- Keep secrets private and do not commit `.env` to version control.

---

## Available Scripts
- `npm run start` — start server with Node
- `npm run server` — run server with `nodemon` for development

---

## API Endpoints 📡
Base API path: `/api`

### User
- POST `/api/user/register` — Register new user
  - Body: `{ name, email, password }`
  - Returns: `{ success, token }` on success
- POST `/api/user/login` — Login user
  - Body: `{ email, password }`
  - Returns: `{ success, token }`
- POST `/api/user/admin-login` — Admin login
  - Body: `{ email, password }`
  - Returns: `{ success, token }` if credentials match `ADMIN_*` env values

### Product
- POST `/api/product/add` — Add product (admin only)
  - Protected by admin token
  - Multipart/form-data with fields: `name`, `description`, `price`, `category`, `subCategory`, `sizes` (JSON string), `bestseller`, and file fields `image1..image4`
- POST `/api/product/remove` — Remove product (admin only)
  - Body: `{ id }`
- POST `/api/product/single` — Get single product
  - Body: `{ productId }`
- GET `/api/product/list` — Get all products

### Cart
- POST `/api/cart/get` — Get user cart
  - Headers: `token`
  - Body: `{ userId }` (server populates userId from token)
- POST `/api/cart/add` — Add item to cart
  - Headers: `token`
  - Body: `{ userId, itemId, size }`
- POST `/api/cart/update` — Update cart quantity
  - Headers: `token`
  - Body: `{ userId, itemId, size, quantity }`

### Order
- POST `/api/order/place` — Place order (COD)
  - Headers: `token`
  - Body: `{ userId, items, amount, address }`
- POST `/api/order/stripe` — Place order (Stripe)
  - Headers: `token`
  - Body: `{ userId, items, amount, address }`
- POST `/api/order/razorpay` — Place order (Razorpay)
  - Headers: `token`
  - Body: `{ userId, items, amount, address }`
- POST `/api/order/list` — Get all orders (admin)
- POST `/api/order/status` — Update order status (admin)
- POST `/api/order/userrorders` — Get orders of a user (protected)
- POST `/api/order/verifyStripe` — Verify Stripe payment
- POST `/api/order/verifyRazorpay` — Verify Razorpay payment

> Tip: Provide `token` header (JWT) received on login for protected routes.

---

## Folder Structure
```
backend/
├─ config/         # DB and Cloudinary setup
├─ controllers/    # Route handlers
├─ middleware/     # Auth and file upload
├─ models/         # Mongoose models
├─ routes/         # Express routers
└─ server.js        # App entrypoint
```

---

## Notes & Known Issues ⚠️
I found a few issues in the codebase that you may want to address:
- `routes/userRoute.js` — Duplicate registration route declared twice. Remove the duplicate.
- `routes/cartRoute.js` — Syntax/import issues (`import express from express;` should be `import express from 'express';`, `express.router()` should be `express.Router()`, and controller import paths/extensions should match project). This prevents the cart router from working.
- `routes/orderRoute.js` — Typo: endpoint `/userrorders` should be `/userorders` and `adminAuth` is imported from `middleware/auth.js` instead of `middleware/adminAuth.js`.

These are not part of the README itself but are documented here so developers know what to fix.

---

## Contribution
Feel free to open issues or submit PRs. When adding features, include tests and update documentation.

---

## License
This project is provided as-is. Add a license if needed.

---

If you want, I can also fix the small route and syntax issues I mentioned and add tests or examples for common workflows. ✅
