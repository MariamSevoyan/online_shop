import { Link } from "react-router";
import "./Hero.css";

function Hero() {
return (
<section className="hero">

        <div className="hero-content">

            <p className="hero-subtitle">
                COSMETICS • SKINCARE • MAKEUP
            </p>

            <h2>
                Beauty Begins
                <span> With You</span>
            </h2>

            <p className="hero-description">
                Discover your signature glow with
                HUDA BEAUTY. Explore our exclusive
                collection and find your favorites.
            </p>

            <Link to="/shop" className="hero-button">
                SHOP THE COLLECTION →
            </Link>

        </div>

        <div className="hero-image">
            <img
                src="/beauty.jpg"
                alt="HUDA BEAUTY Collection"
            />
        </div>

    </section>
);
}

export default Hero;