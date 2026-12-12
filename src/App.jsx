import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Loader from "./components/Loader";

import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Contact from "./pages/Contacts";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist.jsx";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

import products from "./data/products";

import "./App.css";

function App() {

const [loading, setLoading] = useState(true);

useEffect(() => {

    const timer = setTimeout(() => {
        setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);

}, []);

if (loading) {
    return <Loader />;
}

return (
    <div className="app">

        <Header />

        <Routes>

            <Route
                path="/"
                element={<Home products={products} />}
            />

            <Route
                path="/shop"
                element={<Shop products={products} />}
            />

            <Route
                path="/shop/:id"
                element={<ProductDetails products={products} />}
            />

            <Route
                path="/cart"
                element={<Cart />}
            />

            <Route
                path="/wishlist"
                element={<Wishlist />}
            />

            <Route
                path="/checkout"
                element={<Checkout />}
            />

            <Route
                path="/order-success"
                element={<OrderSuccess />}
            />

            <Route
                path="/about"
                element={<About />}
            />

            <Route
                path="/contact"
                element={<Contact />}
            />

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