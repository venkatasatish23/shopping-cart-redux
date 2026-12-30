
import React from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>NEON<span> SHOPPING CART</span></h1>
        <p>Your next-generation shopping experience</p>
      </header>
      <main>
        <ProductList />
      <Cart />
      </main>
    </div>
  );
}

export default App;
