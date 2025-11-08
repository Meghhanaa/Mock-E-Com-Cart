// import React, {useEffect, useState} from 'react';

// export default function Products({onAdd}){
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   useEffect(()=> {
//     fetch('http://localhost:5000/api/products')
//       .then(r=>r.json())
//       .then(data=> setProducts(data))
//       .catch(e=> console.error(e))
//       .finally(()=> setLoading(false));
//   },[]);
//   const add = (id) => {
//     fetch('http://localhost:5000/api/cart', {
//       method:'POST', headers:{'Content-Type':'application/json'},
//       body: JSON.stringify({productId:id, qty:1})
//     }).then(()=> onAdd());
//   };
//   if (loading) return <p>Loading...</p>;
//   return (
//     <div className="grid">
//       {products.map(p => (
//         <div key={p.id} className="card">
//           <h3>{p.name}</h3>
//           <p>₹{p.price}</p>
//           <button onClick={()=>add(p.id)}>Add to cart</button>
//         </div>
//       ))}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import "../styles/Products.css"; // <-- import the CSS file

export default function Products({ onAdd }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((r) => r.json())
      .then((data) => setProducts(data))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const add = (id) => {
    fetch("http://localhost:5000/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: id, qty: 1 }),
    }).then(() => onAdd());
  };

  if (loading)
    return <p className="loading-text">Loading products...</p>;

  return (
    <div className="products-container">
      <h2 className="products-title">🛍️ Available Products</h2>

      <div className="products-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <div className="product-image">
              <span className="image-placeholder">Image</span>
            </div>
            <h3 className="product-name">{p.name}</h3>
            <p className="product-price">₹{p.price.toFixed(2)}</p>
            <button className="add-btn" onClick={() => add(p.id)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

