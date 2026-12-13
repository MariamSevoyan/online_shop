import { Link, NavLink } from "react-router";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useTheme } from "../context/ThemeContext";
import "./Header.css";

function Header() {

const { cartCount } = useCart();
const { wishlistCount } = useWishlist();
const { theme, toggleTheme } = useTheme();

const getLinkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

return (
    <header className="header">

        <div className="announcement-bar">
            BEAUTY BEGINS WITH YOU
        </div>

        <div className="header-top">

            <div className="header-space"></div>

            <Link to="/" className="logo">
                <h1>HUDA BEAUTY</h1>
            </Link>

            <div className="header-actions">

                <button
                    type="button"
                    className="theme-button"
                    onClick={toggleTheme}
                    aria-label={
                        theme === "light"
                            ? "Switch to dark mode"
                            : "Switch to light mode"
                    }
                >
                    {theme === "light" ? (
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        >
                            <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
                        </svg>
                    ) : (
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        >
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5" />
                        </svg>
                    )}
                </button>

                <Link
                    to="/wishlist"
                    className="wishlist-button"
                    aria-label="Wishlist"
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>

                    <span className="wishlist-count">
                        {wishlistCount}
                    </span>

                </Link>

                <Link
                    to="/cart"
                    className="cart-button"
                    aria-label="Shopping bag"
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    >
                        <path d="M4 7h16l1 14H3L4 7Z" />
                        <path d="M8 9V5a4 4 0 0 1 8 0v4" />
                    </svg>

                    <span className="cart-count">
                        {cartCount}
                    </span>

                </Link>

            </div>

        </div>

        <nav className="navigation">

            <NavLink to="/" end className={getLinkClass}>
                Home
            </NavLink>

            <NavLink to="/about" className={getLinkClass}>
            About Us
            </NavLink>

            <NavLink to="/shop" className={getLinkClass}>
                Shop
            </NavLink>

            <NavLink to="/contact" className={getLinkClass}>
                Contact
            </NavLink>

        </nav>

    </header>
);
}

export default Header;