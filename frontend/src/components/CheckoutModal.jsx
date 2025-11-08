// import React from 'react';
// export default function CheckoutModal({receipt, onClose}){
//   if (!receipt) return null;
//   return (
//     <div className="modal">
//       <div className="modal-content">
//         <h2>Receipt</h2>
//         <p>Total: ₹{receipt.total.toFixed(2)}</p>
//         <p>Time: {new Date(receipt.timestamp).toLocaleString()}</p>
//         <p>Name: {receipt.name}</p>
//         <p>Email: {receipt.email}</p>
//         <button onClick={onClose}>Close</button>
//       </div>
//     </div>
//   );
// }
import React from "react";
import "../styles/CheckoutModal.css"; 

export default function CheckoutModal({ receipt, onClose }) {
  if (!receipt) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2 className="modal-title">🧾 Order Receipt</h2>
        <div className="modal-body">
          <p>
            <strong>Total:</strong> ₹{receipt.total.toFixed(2)}
          </p>
          <p>
            <strong>Time:</strong> {new Date(receipt.timestamp).toLocaleString()}
          </p>
          <p>
            <strong>Name:</strong> {receipt.name}
          </p>
          <p>
            <strong>Email:</strong> {receipt.email}
          </p>
        </div>
        <button className="modal-close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
