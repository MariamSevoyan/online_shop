import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext.jsx";
import { ThemeProvider } from "./context/ThemeContext";

import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
     <ThemeProvider>
      <CartProvider>
       <WishlistProvider>
    <App />
       </WishlistProvider>
      </CartProvider>
     </ThemeProvider>
   </BrowserRouter>
  </StrictMode>
);
  