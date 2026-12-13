import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

const discountCodes = {
BEAUTY10: 10,
HUDA20: 20,
WELCOME15: 15
};

function Checkout() {

const { cart, removeFromCart } = useCart();
const navigate = useNavigate();

const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: ""
});

const [discountCode, setDiscountCode] = useState("");
const [discount, setDiscount] = useState(0);
const [discountMessage, setDiscountMessage] = useState("");

const totalPrice = cart.reduce(
    (total, product) =>
        total + Number(product.price) * product.quantity,
    0
);

const discountAmount = totalPrice * discount / 100;

const finalPrice = totalPrice - discountAmount;

function applyDiscount() {

    const code = discountCode.trim().toUpperCase();

    if (Object.hasOwn(discountCodes, code)) {

        setDiscount(discountCodes[code]);

        setDiscountMessage(
            `${discountCodes[code]}% discount applied successfully!`
        );

    } else {

        setDiscount(0);

        setDiscountMessage("Invalid discount code.");

    }
}

function removeDiscount() {

    setDiscount(0);
    setDiscountCode("");
    setDiscountMessage("");

}

function handleChange(event) {

    const { name, value } = event.target;

    setFormData(prev => ({
        ...prev,
        [name]: value
    }));
}

function handleSubmit(event) {

    event.preventDefault();

    if (cart.length === 0) return;

    cart.forEach(product => {
        removeFromCart(product.id);
    });

    navigate("/order-success");
}

if (cart.length === 0) {

    return (
        <div className="checkout-empty">

            <h1>Your shopping bag is empty</h1>

            <Link to="/shop">
                Continue Shopping
            </Link>

        </div>
    );
}

return (

    <section className="checkout-page">

        <h1>CHECKOUT</h1>

        <p className="checkout-subtitle">
            COMPLETE YOUR BEAUTY ORDER
        </p>

        <form
            className="checkout-container"
            onSubmit={handleSubmit}
        >

            <div className="checkout-form">

                <h2>Shipping Information</h2>

                <label>Full Name</label>

                <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                />

                <label>Email Address</label>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label>Phone Number</label>

                <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />

                <label>City</label>

                <input
                    type="text"
                    name="city"
                    placeholder="Enter your city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                />

                <label>Shipping Address</label>

                <input
                    type="text"
                    name="address"
                    placeholder="Enter your address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                />

            </div>

            <div className="order-summary">

                <h2>Order Summary</h2>

                {cart.map(product => (

                    <div
                    className="checkout-product"
                        key={product.id}
                    >

                        <img
                            src={product.image}
                            alt={product.name}
                        />

                        <div className="checkout-product-info">

                            <h3>{product.name}</h3>

                            <p>
                                Quantity: {product.quantity}
                            </p>

                            <p>
                                $
                                {(
                                    Number(product.price) *
                                    product.quantity
                                ).toFixed(2)}
                            </p>

                        </div>

                    </div>

                ))}

                <div className="discount-section">

                    <label htmlFor="discount-code">
                        Discount Code
                    </label>

                    <div className="discount-input-group">

                        <input
                            id="discount-code"
                            type="text"
                            placeholder="Enter discount code"
                            value={discountCode}
                            onChange={event => {
                                setDiscountCode(event.target.value);
                                setDiscount(0);
                                setDiscountMessage("");
                            }}
                            onKeyDown={event => {
                                if (event.key === "Enter") {
                                    event.preventDefault();
                                    applyDiscount();
                                }
                            }}
                        />

                        <button
                            type="button"
                            className="apply-discount-button"
                            onClick={applyDiscount}
                        >
                            APPLY
                        </button>

                    </div>

                    {discountMessage && (

                        <p
                            role="status"
                            className={
                                discount > 0
                                    ? "discount-message success"
                                    : "discount-message error"
                            }
                        >
                            {discountMessage}
                        </p>

                    )}

                    {discount > 0 && (

                        <button
                            type="button"
                            className="remove-discount-button"
                            onClick={removeDiscount}
                        >
                            Remove discount
                        </button>

                    )}

                </div>

                <div className="price-summary">

                    <div className="price-row">

                        <span>Subtotal</span>

                        <span>
                            ${totalPrice.toFixed(2)}
                        </span>

                    </div>

                    {discount > 0 && (

                        <div className="price-row discount-row">

                            <span>
                                Discount ({discount}%)
                            </span>

                            <span>
                                -${discountAmount.toFixed(2)}
                            </span>

                        </div>

                    )}

                </div>

                <div className="checkout-total">

                    <span>Total</span>

                    <strong>
                        ${finalPrice.toFixed(2)}
                    </strong>

                </div>

                <button
                type="submit"
                    className="place-order-button"
                >
                    PLACE ORDER
                </button>

                <Link
                    to="/cart"
                    className="back-to-cart"
                >
                    ← Back to Shopping Bag
                </Link>

            </div>

        </form>

    </section>
);
}

export default Checkout;