// import React, {useEffect, useState} from 'react';
// import Products from './components/Products';
// import Cart from './components/Cart';
// import CheckoutModal from './components/CheckoutModal';

// export default function App(){
//   const [view, setView] = useState('products');
//   const [cartRefresh, setCartRefresh] = useState(0);
//   const [receipt, setReceipt] = useState(null);

//   return (
//     <div className="container">
//       <header>
//         <h1>Vibe Commerce - Mock Cart</h1>
//         <nav>
//           <button onClick={()=>setView('products')}>Products</button>
//           <button onClick={()=>setView('cart')}>Cart</button>
//         </nav>
//       </header>

//       <main>
//         {view==='products' && <Products onAdd={()=>setCartRefresh(c=>c+1)} />}
//         {view==='cart' && <Cart onCheckout={(r)=>{setReceipt(r); setView('products');}} cartRefresh={cartRefresh} />}
//       </main>

//       <CheckoutModal receipt={receipt} onClose={()=>setReceipt(null)} />
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import Products from "./components/Products";
import Cart from "./components/Cart";
import CheckoutModal from "./components/CheckoutModal";
import "./styles.css"; // <-- new CSS file

export default function App() {
  const [view, setView] = useState("products");
  const [cartRefresh, setCartRefresh] = useState(0);
  const [receipt, setReceipt] = useState(null);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1 className="logo">Vibe Commerce</h1>
          <nav className="nav-buttons">
            <button
              className={`nav-btn ${view === "products" ? "active" : ""}`}
              onClick={() => setView("products")}
            >
              Products
            </button>
            <button
              className={`nav-btn ${view === "cart" ? "active" : ""}`}
              onClick={() => setView("cart")}
            >
              Cart
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {view === "products" && (
          <Products onAdd={() => setCartRefresh((c) => c + 1)} />
        )}
        {view === "cart" && (
          <Cart
            onCheckout={(r) => {
              setReceipt(r);
              setView("products");
            }}
            cartRefresh={cartRefresh}
          />
        )}
      </main>

      <CheckoutModal receipt={receipt} onClose={() => setReceipt(null)} />

      <footer className="app-footer">
        <p>© 2025 Vibe Commerce | Crafted with ❤️ by Meghana Tamrakar</p>
      </footer>
    </div>
  );
}
