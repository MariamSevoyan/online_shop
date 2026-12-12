import { Link } from "react-router";
import "./About.css";

function About() {
return (
<div className="about-page">

        <section className="about-hero">

            <span>DISCOVER OUR STORY</span>

            <h1>About Us</h1>

            <div className="about-line"></div>

            <p>Beauty begins with confidence.</p>

        </section>

        <section className="about-story">

            <div className="about-image">
                <img
                    src="https://i.pinimg.com/736x/c3/8b/f4/c38bf44db665875e0685e59185a990d4.jpg"
                    alt="HUDA BEAUTY cosmetics"
                />
            </div>

            <div className="about-content">

                <span>OUR STORY</span>

                <h2>More Than Beauty</h2>

                <p>
                    Welcome to our HUDA BEAUTY collection,
                    where makeup meets creativity and
                    self-expression.
                </p>

                <p>
                    We believe that beauty is about
                    expressing your individuality and
                    feeling confident in your own way.
                </p>

                <p>
                    Explore our collection of makeup
                    essentials and discover products
                    that inspire your creativity.
                </p>

                <Link
                    to="/shop"
                    className="about-button"
                >
                    EXPLORE COLLECTION →
                </Link>

            </div>

        </section>

        <section className="about-values">

            <span>WHAT WE BELIEVE IN</span>

            <h2>Our Values</h2>

            <div className="about-line"></div>

            <div className="values-grid">

                <div className="value-card">
                    <div className="value-icon">◇</div>
                    <h3>Quality</h3>
                    <p>
                        Discover carefully selected
                        beauty essentials.
                    </p>
                </div>

                <div className="value-card">
                    <div className="value-icon">♡</div>
                    <h3>Confidence</h3>
                    <p>
                        Celebrate your individuality
                        and express yourself freely.
                    </p>
                </div>

                <div className="value-card">
                    <div className="value-icon">✧</div>
                    <h3>Creativity</h3>
                    <p>
                        Explore new looks and enjoy
                        the art of makeup.
                    </p>
                </div>

            </div>

        </section>

        <section className="about-banner">

            <h2>Beauty Without Limits</h2>

            <p>
                Express yourself. Embrace your individuality.
            </p>

            <Link to="/shop" className="about-button">
                SHOP NOW →
            </Link>

        </section>

    </div>
);
}

export default About;