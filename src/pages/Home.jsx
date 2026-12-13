import { useState } from "react";
import { Link } from "react-router";
import Hero from "../components/Hero";
import ProductList from "../components/ProductList";
import "./Home.css";

function Home({ products }) {

const bestSellers = products.slice(0, 8);

const [recentlyViewed] = useState(() => {
    try {
        const saved = JSON.parse(
            localStorage.getItem("recentlyViewed") || "[]"
        );

        return Array.isArray(saved) ? saved : [];

    } catch {
        return [];
    }
});

const recentProducts = recentlyViewed
    .map(id =>
        products.find(product =>
            String(product.id) === String(id)
        )
    )
    .filter(Boolean)
    .slice(0, 4);

return (
    <>
        <Hero />

        <ProductList
            products={bestSellers}
        />

        <div className="view-all-container">

            <Link
                to="/shop"
                className="view-all-button"
            >
                VIEW ALL PRODUCTS →
            </Link>

        </div>

        {recentProducts.length > 0 && (

            <section className="recently-viewed">

                <span className="recently-viewed-label">
                    REDISCOVER YOUR FAVORITES
                </span>

                <h2>Recently Viewed</h2>

                <div className="recently-viewed-line"></div>

                <p className="recently-viewed-subtitle">
                    Take another look at the products you loved
                </p>

                <ProductList
                    products={recentProducts}
                    showHeading={false}
                />

            </section>

        )}

    </>
);
}

export default Home;