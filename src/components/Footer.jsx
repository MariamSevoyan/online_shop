import { useState } from "react";
import { Link } from "react-router";
import "./Footer.css";

function Footer() {
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [message, setMessage] = useState("");

const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim()) {
        setMessage("Please enter your name.");
        return;
    }

    setMessage(`Thank you, ${name}! Your form has been submitted.`);

    setName("");
    setEmail("");
    setPhone("");
};

return (
    <footer className="footer">

        <div className="newsletter">
            <h2>Join Our Beauty Club</h2>

            <p>
                Sign up for exclusive offers
                and beauty updates.
            </p>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter your name"
                    aria-label="Name"
                    value={name}
                    onChange={(event) =>
                        setName(event.target.value)
                    }
                    required
                />

                <input
                    type="email"
                    placeholder="Enter your email address"
                    aria-label="Email address"
                    value={email}
                    onChange={(event) =>
                        setEmail(event.target.value)
                    }
                    required
                />

                <input
                    type="tel"
                    placeholder="Enter your phone number"
                    aria-label="Phone number"
                    value={phone}
                    onChange={(event) =>
                        setPhone(event.target.value)
                    }
                    pattern="[+]?[0-9]{8,15}"
                    title="Enter 8 to 15 digits, with an optional +"
                    required
                />

                <button type="submit">
                    SUBMIT
                </button>

            </form>

            {message && (
                <p className="subscribe-message" role="status">
                    {message}
                </p>
            )}
        </div>

        <div className="footer-content">

            <div className="footer-brand">
                <Link to="/" className="footer-logo">
                    HUDA BEAUTY
                </Link>

                <p>
                    Discover your beauty.
                    Express yourself.
                    Embrace your confidence.
                </p>
            </div>

            <div className="footer-column">
                <h3>Explore</h3>

                <Link to="/">Home</Link>
                <Link to="/about">About Us</Link>
                <Link to="/shop">Shop</Link>
            </div>

            <div className="footer-column">
                <h3>Customer Care</h3>

                <Link to="/contact">Contact Us</Link>
                <Link to="/cart">Shopping Bag</Link>
            </div>

        </div>

        <div className="footer-bottom">
            <p className="copyright">
                © {new Date().getFullYear()} HUDA BEAUTY.
                Educational Project.
            </p>

            <p>Beauty Begins With You ♡</p>
        </div>

    </footer>
);
}

export default Footer;