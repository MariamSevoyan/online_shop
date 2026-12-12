import { Link } from "react-router";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
const { cart, removeFromCart, updateQuantity } = useCart();

const totalPrice = cart.reduce(
    (total, product) =>
        total + Number(product.price) * (product.quantity ?? 1),
    0
);

return (
    <section className="cart-page">

        <h1>SHOPPING BAG</h1>

        <p className="cart-subtitle">
            YOUR BEAUTY ESSENTIALS
        </p>

        {cart.length === 0 ? (
            <p className="empty-cart">
                Your shopping bag is empty.
            </p>
        ) : (
            <>
                <div className="cart-items">

                    {cart.map(product => (
                        <div
                            className="cart-item"
                            key={product.id}
                        >

                            <img
                                src={product.image}
                                alt={product.name}
                            />

                            <div className="cart-product-info">

                                <h3>{product.name}</h3>

                                <p>
                                    ${Number(product.price).toFixed(2)}
                                </p>

                                <div className="quantity-control">

                                    <button
                                        onClick={() =>
                                            updateQuantity(product.id, -1)
                                        }
                                    >
                                        −
                                    </button>

                                    <span>
                                        {product.quantity ?? 1}
                                    </span>

                                    <button
                                        onClick={() =>
                                            updateQuantity(product.id, 1)
                                        }
                                    >
                                        +
                                    </button>

                                </div>

                            </div>

                            <button
                                className="remove-button"
                                onClick={() =>
                                    removeFromCart(product.id)
                                }
                            >
                                Remove
                            </button>

                        </div>
                    ))}

                </div>

                <div className="cart-total">

                    <h2>
                        Total: ${totalPrice.toFixed(2)}
                    </h2>

                    <Link
                        to="/checkout"
                        className="checkout-button"
                        style={{
                            textDecoration: "none",
                            display: "inline-block",
                            textAlign: "center"
                        }}
                    >
                        PROCEED TO CHECKOUT
                    </Link>

                </div>
            </>
        )}

    </section>
);
}

export default Cart;