import { Link } from "react-router";
import "./OrderSuccess.css";

function OrderSuccess() {
return (
<section className="order-success-page">

        <div className="order-success-card">

            <div className="success-icon">
                ✓
            </div>

            <h1>THANK YOU!</h1>

            <h2>Your order has been placed</h2>

            <p>
                Thank you for shopping with HUDA BEAUTY.
                Your beauty journey starts here!
            </p>

            <Link
                to="/shop"
                className="continue-shopping-button"
            >
                CONTINUE SHOPPING
            </Link>

            <Link
                to="/"
                className="back-home-link"
            >
                Back to Home
            </Link>

        </div>

    </section>
);
}

export default OrderSuccess;