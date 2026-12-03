import { memo } from "react";
import "./ProductCard.css";

function ProductCard({ product, onAddToCart }) {
return (
<div className="product-card">

        <div className="product-image-wrapper">

            <img
                src={product.image}
                alt={product.name}
                className="product-image"
            />

        </div>

        <div className="product-info">

            <p className="brand">HUDA BEAUTY</p>

            <h3>{product.name}</h3>

            <p className="product-price">
                ${Number(product.price).toFixed(2)}
            </p>

            <button
                className="add-to-cart"
                onClick={() => onAddToCart(product)}
            >
                ADD TO CART
            </button>

        </div>

    </div>
);
}

export default memo(ProductCard);