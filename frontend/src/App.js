import React, { useEffect, useState } from 'react';
import { fetchProducts } from './services/api';

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <div>
      <h1>InventoryHub</h1>
      <ul>
        {products.map(p => (
          <li key={p.id}>{p.name} - Qty: {p.quantity}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
