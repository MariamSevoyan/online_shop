import { useEffect } from "react";
import { useParams, Link } from "react-router";
import { useCart } from "../context/CartContext";
import ProductList from "../components/ProductList";
import "./ProductDetails.css";

function ProductDetails({ products }) {

const { id } = useParams();
const { addToCart } = useCart();

useEffect(() => {
    window.scrollTo(0, 0);
}, [id]);

const product = products.find(
    item => String(item.id) === id
);

if (!product) {
    return <h2>Product not found</h2>;
}

const relatedProducts = products
    .filter(item =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 4);

return (
    <div className="product-details">

        <div className="breadcrumbs">

            <Link to="/">Home</Link>
            <span>/</span>

            <Link to="/shop">Shop</Link>
            <span>/</span>

            <span>{product.name}</span>

        </div>

        <div className="details-container">

            <div className="details-image">

                <img
                    src={product.image}
                    alt={product.name}
                />

            </div>

            <div className="details-info">

                <h4>HUDA BEAUTY</h4>

                <h1>{product.name}</h1>

                <span className="details-category">
                    {product.category}
                </span>

                <h2>
                    ${Number(product.price).toFixed(2)}
                </h2>

                <div className="details-divider"></div>

                {product.description && (
                    <p className="details-description">
                        {product.description}
                    </p>
                )}

                <button
                    className="details-cart-button"
                    onClick={() => addToCart(product)}
                >
                    ADD TO CART
                </button>

                <Link
                    to="/shop"
                    className="back-to-shop"
                >
                    ← Continue Shopping
                </Link>

            </div>

        </div>

        {relatedProducts.length > 0 && (

            <section className="related-products">

                <span className="related-label">
                    DISCOVER MORE
                </span>

                <h2>You May Also Like</h2>

                <div className="related-line"></div>

                <p className="related-subtitle">
                    Complete your beauty collection
                </p>

                <ProductList
                    products={relatedProducts}
                    showHeading={false}
                />

            </section>

        )}

    </div>
);
}

export default ProductDetails;