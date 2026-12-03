import { useState } from "react";
import { Routes, Route } from "react-router";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Contact from "./pages/contacts";

import products from "./data/products";
import "./App.css";

function App() {
const [cart, setCart] = useState([]);

function addToCart(product) {
setCart((prevCart) => {
const existingProduct = prevCart.find(
(item) => item.id === product.id
);

  if (existingProduct) {
    return prevCart.map((item) =>
      item.id === product.id
        ? {
            ...item,
            quantity: (item.quantity ?? 1) + 1
          }
        : item
    );
  }

  return [...prevCart, { ...product, quantity: 1 }];
});
}

function removeFromCart(id) {
setCart((prevCart) =>
prevCart.filter((product) => product.id !== id)
);
}

function updateQuantity(id, change) {
setCart((prevCart) =>
prevCart.map((product) =>
product.id === id
? {
...product,
quantity: Math.max(
1,
(product.quantity ?? 1) + change
)
}
: product
)
);
}

const cartCount = cart.reduce(
(total, product) => total + product.quantity,
0
);

return (

<div className="app">

    <Header cartCount={cartCount} />

    <Routes>

      <Route
        path="/"
        element={
          <Home
            products={products}
            onAddToCart={addToCart}
          />
        }
      />

      <Route
        path="/shop"
        element={
          <Shop
            products={products}
            onAddToCart={addToCart}
          />
        }
      />

      <Route
        path="/cart"
        element={
          <Cart
            cart={cart}
            onRemoveFromCart={removeFromCart}
            onUpdateQuantity={updateQuantity}
          />
        }
      />

      <Route path="/about" element={<About />} />

      <Route path="/contact" element={<Contact />} />

      <Route
        path="*"
        element={<h1>404 - Page Not Found</h1>}
      />

    </Routes>

    <Footer />

  </div>

);
}

export default App;