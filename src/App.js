import React, { useState } from "react";
import "./App.css";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(cart.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) return removeItem(id);
    setCart(cart.map((item) =>
      item.id === id ? { ...item, qty } : item
    ));
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <div className="App">
      <header>
        <h1>🛒 Mini E-Commerce</h1>
        <p>{cart.length} items</p>
      </header>

      <main>
        <ProductList addToCart={addToCart} />
        <Cart cart={cart} updateQty={updateQty} removeItem={removeItem} />
      </main>
    </div>
  );
}
export default App;
