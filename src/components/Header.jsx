import { Link, NavLink } from "react-router";
import "./Header.css";

function Header({ cartCount }) {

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

    <Link to="/cart" className="cart-button">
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