# Mock E-Com Backend
Node/Express + SQLite backend for the Mock E-Com Cart assignment.

## APIs
- GET /api/products
- POST /api/cart {productId, qty}
- DELETE /api/cart/:id
- PUT /api/cart/:id {qty}
- GET /api/cart
- POST /api/checkout {cartItems, name, email}

## Run
1. npm install
2. npm start
Server runs on http://localhost:5000
