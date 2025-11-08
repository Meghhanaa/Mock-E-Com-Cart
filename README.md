# Mock E-Com Cart - Full project (frontend + backend)
Deadline stated: 08 November 2025

## Structure
/backend - Node/Express + SQLite
/frontend - React + Vite frontend

## Quick run (local)
1. Backend
   - cd backend
   - npm install
   - npm start
   Backend will run at http://localhost:5000

2. Frontend
   - cd frontend
   - npm install
   - npm run dev
   Frontend will run (Vite) at http://localhost:5173 (or printed port)
   Make sure backend is running at http://localhost:5000

## Notes
- Database is a SQLite file at /backend/db.sqlite3 created on first run.
- APIs:
  - GET /api/products
  - POST /api/cart {productId, qty}
  - DELETE /api/cart/:id
  - PUT /api/cart/:id {qty}
  - GET /api/cart
  - POST /api/checkout {cartItems, name, email}

## Deliverables included
- Source code for frontend and backend
- README files
- This zip package

## How I tested
- The frontend is configured to call backend on localhost:5000.
- Checkout clears the cart and returns a mock receipt with timestamp.

