import { memo } from "react";
import { Link } from "react-router";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "./ProductCard.css";

function ProductCard({ product }) {

const { addToCart } = useCart();

const { toggleWishlist, isFavorite } = useWishlist();

const favorite = isFavorite(product.id);

return (
    <div className="product-card">

        <button
            className={`favorite-button ${favorite ? "active" : ""}`}
            onClick={() => toggleWishlist(product)}
            aria-label={favorite ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={favorite}
        >
            <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill={favorite ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.7"
            >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
        </button>

        <Link
            to={`/shop/${product.id}`}
            className="product-image-wrapper"
        >
            <img
                src={product.image}
                alt={product.name}
                className="product-image"
            />
        </Link>

        <div className="product-info">

            <p className="brand">HUDA BEAUTY</p>

            <Link
                to={`/shop/${product.id}`}
                className="product-name-link"
            >
                <h3>{product.name}</h3>
            </Link>

            <p className="product-price">
                ${Number(product.price).toFixed(2)}
            </p>

            <button
                className="add-to-cart"
                onClick={() => addToCart(product)}
            >
                ADD TO CART
            </button>

        </div>

    </div>
);
}

export default memo(ProductCard);