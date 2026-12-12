import { Link } from "react-router";
import Hero from "../components/Hero";
import ProductList from "../components/ProductList";
import "./Home.css";

function Home({ products }) {

const bestSellers = products.slice(0, 8);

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
    </>
);
}

export default Home;