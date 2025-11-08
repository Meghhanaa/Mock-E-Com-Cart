// import React, {useEffect, useState} from 'react';

// export default function Cart({onCheckout, cartRefresh}){
//   const [cart, setCart] = useState({items:[], total:0});
//   const [loading, setLoading] = useState(true);
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');

//   const load = () => {
//     setLoading(true);
//     fetch('http://localhost:5000/api/cart').then(r=>r.json()).then(data=> setCart(data)).catch(e=>console.error(e)).finally(()=>setLoading(false));
//   };
//   useEffect(()=> { load(); }, [cartRefresh]);

//   const removeItem = (id) => {
//     fetch(`http://localhost:5000/api/cart/${id}`, {method:'DELETE'}).then(()=>load());
//   };
//   const updateQty = (id, qty) => {
//     if (qty < 1) return;
//     fetch(`http://localhost:5000/api/cart/${id}`, {method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({qty})}).then(()=>load());
//   };
//   const checkout = () => {
//     const payload = {cartItems: cart.items.map(i=>({id:i.productId, productId:i.productId, qty:i.qty})), name, email};
//     fetch('http://localhost:5000/api/checkout', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)})
//       .then(r=>r.json()).then(res=> {
//         onCheckout(res.receipt);
//         load();
//       });
//   };

//   if (loading) return <p>Loading cart...</p>;
//   return (
//     <div>
//       <h2>Your Cart</h2>
//       {cart.items.length===0 && <p>Cart is empty</p>}
//       <ul>
//         {cart.items.map(it=> (
//           <li key={it.id}>
//             {it.name} - ₹{it.price} x 
//             <button onClick={()=>updateQty(it.id, it.qty-1)}>-</button>
//             <span>{it.qty}</span>
//             <button onClick={()=>updateQty(it.id, it.qty+1)}>+</button>
//             = ₹{(it.qty*it.price).toFixed(2)}
//             <button onClick={()=>removeItem(it.id)}>Remove</button>
//           </li>
//         ))}
//       </ul>
//       <h3>Total: ₹{cart.total.toFixed(2)}</h3>

//       <div className="checkout-form">
//         <h3>Checkout</h3>
//         <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
//         <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
//         <button onClick={checkout} disabled={cart.items.length===0}>Place order (mock)</button>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import "../styles/Cart.css"; // <-- Import the CSS file

export default function Cart({ onCheckout, cartRefresh }) {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const load = () => {
    setLoading(true);
    fetch("http://localhost:5000/api/cart")
      .then((r) => r.json())
      .then((data) => setCart(data))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  };
  useEffect(() => {
    load();
  }, [cartRefresh]);

  const removeItem = (id) => {
    fetch(`http://localhost:5000/api/cart/${id}`, { method: "DELETE" }).then(() =>
      load()
    );
  };
  const updateQty = (id, qty) => {
    if (qty < 1) return;
    fetch(`http://localhost:5000/api/cart/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ qty }),
    }).then(() => load());
  };
  const checkout = () => {
    const payload = {
      cartItems: cart.items.map((i) => ({
        id: i.productId,
        productId: i.productId,
        qty: i.qty,
      })),
      name,
      email,
    };
    fetch("http://localhost:5000/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((r) => r.json())
      .then((res) => {
        onCheckout(res.receipt);
        load();
      });
  };

  if (loading) return <p className="loading-text">Loading cart...</p>;

  return (
    <div className="cart-container">
      <h2 className="cart-title">🛒 Your Shopping Cart</h2>

      {cart.items.length === 0 ? (
        <p className="empty-text">Your cart is currently empty.</p>
      ) : (
        <ul className="cart-list">
          {cart.items.map((it) => (
            <li key={it.id} className="cart-item">
              <div className="item-details">
                <h4>{it.name}</h4>
                <p>₹{it.price.toFixed(2)}</p>
              </div>
              <div className="item-actions">
                <button onClick={() => updateQty(it.id, it.qty - 1)}>-</button>
                <span className="qty">{it.qty}</span>
                <button onClick={() => updateQty(it.id, it.qty + 1)}>+</button>
                <p className="item-total">
                  ₹{(it.qty * it.price).toFixed(2)}
                </p>
                <button className="remove-btn" onClick={() => removeItem(it.id)}>
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <h3 className="cart-total">Total: ₹{cart.total.toFixed(2)}</h3>

      <div className="checkout-form">
        <h3>Checkout</h3>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          className="checkout-btn"
          onClick={checkout}
          disabled={cart.items.length === 0}
        >
          Place Order (Mock)
        </button>
      </div>
    </div>
  );
}
