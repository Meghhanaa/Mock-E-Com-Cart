const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const DB_PATH = path.join(__dirname, 'db.sqlite3');
const db = new sqlite3.Database(DB_PATH);

// Initialize tables and seed products
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY,
    name TEXT,
    price REAL
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    productId INTEGER,
    qty INTEGER,
    FOREIGN KEY(productId) REFERENCES products(id)
  )`);

  // Seed products if table empty
  db.get("SELECT COUNT(*) as cnt FROM products", (err, row) => {
    if (err) console.error(err);
    if (row && row.cnt === 0) {
      const products = [
        {id:1,name:'Vibe T-Shirt',price:299.00},
        {id:2,name:'Vibe Sneakers',price:2499.00},
        {id:3,name:'Vibe Headphones',price:1499.00},
        {id:4,name:'Vibe Mug',price:199.00},
        {id:5,name:'Vibe Backpack',price:1999.00},
        {id:6,name:'Vibe Sunglasses',price:799.00}
      ];
      const stmt = db.prepare("INSERT INTO products(id,name,price) VALUES (?,?,?)");
      products.forEach(p => stmt.run(p.id, p.name, p.price));
      stmt.finalize();
      console.log('Seeded products');
    }
  });
});

// GET /api/products
app.get('/api/products', (req,res) => {
  db.all("SELECT * FROM products", (err, rows) => {
    if (err) return res.status(500).json({error: err.message});
    res.json(rows);
  });
});

// GET /api/cart
app.get('/api/cart', (req,res) => {
  const sql = `SELECT cart.id, cart.productId, cart.qty, products.name, products.price
               FROM cart JOIN products ON cart.productId = products.id`;
  db.all(sql, (err, rows) => {
    if (err) return res.status(500).json({error: err.message});
    const total = rows.reduce((s,r)=> s + r.qty * r.price, 0);
    res.json({items: rows, total});
  });
});

// POST /api/cart : {productId, qty}
app.post('/api/cart', (req,res) => {
  const {productId, qty} = req.body;
  if (!productId || !qty) return res.status(400).json({error: 'productId and qty required'});
  // If item exists, update qty
  db.get("SELECT id, qty FROM cart WHERE productId = ?", [productId], (err,row) => {
    if (err) return res.status(500).json({error: err.message});
    if (row) {
      const newQty = row.qty + qty;
      db.run("UPDATE cart SET qty = ? WHERE id = ?", [newQty, row.id], function(err2){
        if (err2) return res.status(500).json({error: err2.message});
        res.json({message: 'updated', id: row.id, qty: newQty});
      });
    } else {
      db.run("INSERT INTO cart(productId, qty) VALUES (?,?)", [productId, qty], function(err3){
        if (err3) return res.status(500).json({error: err3.message});
        res.json({message: 'added', id: this.lastID});
      });
    }
  });
});

// DELETE /api/cart/:id
app.delete('/api/cart/:id', (req,res) => {
  const id = req.params.id;
  db.run("DELETE FROM cart WHERE id = ?", [id], function(err){
    if (err) return res.status(500).json({error: err.message});
    res.json({deleted: this.changes});
  });
});

// PUT /api/cart/:id to update qty
app.put('/api/cart/:id', (req,res) => {
  const id = req.params.id;
  const {qty} = req.body;
  if (qty == null) return res.status(400).json({error:'qty required'});
  db.run("UPDATE cart SET qty = ? WHERE id = ?", [qty, id], function(err){
    if (err) return res.status(500).json({error: err.message});
    res.json({updated: this.changes});
  });
});

// POST /api/checkout {cartItems, name, email}
app.post('/api/checkout', (req,res) => {
  const {cartItems, name, email} = req.body;
  if (!cartItems || !Array.isArray(cartItems)) return res.status(400).json({error: 'cartItems array required'});

  // compute total from DB to avoid client tampering
  const ids = cartItems.map(i => i.id);
  if (ids.length === 0) return res.status(400).json({error: 'empty cart'});
  const placeholders = ids.map(()=>'?').join(',');
  const sql = `SELECT id, price FROM products WHERE id IN (${placeholders})`;
  db.all(sql, ids, (err, rows) => {
    if (err) return res.status(500).json({error: err.message});
    const priceMap = {};
    rows.forEach(r=> priceMap[r.id]=r.price);
    let total = 0;
    cartItems.forEach(it => {
      const price = priceMap[it.productId] || 0;
      total += price * it.qty;
    });
    const receipt = {total, timestamp: new Date().toISOString(), name: name || null, email: email || null};
    // clear cart after checkout
    db.run("DELETE FROM cart", [], function(delErr){
      if (delErr) console.error('Error clearing cart:', delErr);
      res.json({receipt});
    });
  });
});

// health
app.get('/api/health', (req,res) => res.json({status:'ok'}));

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log('Server running on', PORT));
