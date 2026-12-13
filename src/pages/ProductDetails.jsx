import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { useCart } from "../context/CartContext";
import ProductList from "../components/ProductList";
import "./ProductDetails.css";

function ProductDetails({ products }) {

const { id } = useParams();
const { addToCart } = useCart();

const [reviews, setReviews] = useState(() => {
    try {
        const savedReviews = JSON.parse(
            localStorage.getItem("reviews") || "{}"
        );

        return savedReviews || {};
    } catch {
        return {};
    }
});

const [rating, setRating] = useState(0);
const [reviewName, setReviewName] = useState("");
const [reviewText, setReviewText] = useState("");
const [reviewMessage, setReviewMessage] = useState("");

useEffect(() => {
    window.scrollTo(0, 0);

    setRating(0);
    setReviewName("");
    setReviewText("");
    setReviewMessage("");

}, [id]);
useEffect(() => {

if (!products.some(item => String(item.id) === id)) {
    return;
}

try {
    const saved = JSON.parse(
        localStorage.getItem("recentlyViewed") || "[]"
    );

    const recentlyViewed = Array.isArray(saved)
        ? saved
        : [];

    const updated = [
        id,
        ...recentlyViewed.filter(
            item => String(item) !== id
        )
    ].slice(0, 4);

    localStorage.setItem(
        "recentlyViewed",
        JSON.stringify(updated)
    );

} catch {
    localStorage.setItem(
        "recentlyViewed",
        JSON.stringify([id])
    );
}
}, [id, products]);

useEffect(() => {
    localStorage.setItem(
        "reviews",
        JSON.stringify(reviews)
    );
}, [reviews]);

const product = products.find(
    item => String(item.id) === id
);

if (!product) {
    return <h2>Product not found</h2>;
}

const productReviews = reviews[id] || [];

const averageRating = productReviews.length > 0
    ? (
        productReviews.reduce(
            (total, review) => total + review.rating,
            0
        ) / productReviews.length
    ).toFixed(1)
    : 0;

function handleReviewSubmit(event) {

    event.preventDefault();

    if (
        rating === 0 ||
        reviewName.trim() === "" ||
        reviewText.trim() === ""
    ) {
        setReviewMessage(
            "Please complete all review fields."
        );

        return;
    }

    const newReview = {
        id: crypto.randomUUID(),
        name: reviewName.trim(),
        rating: rating,
        text: reviewText.trim(),
        date: new Date().toLocaleDateString()
    };

    setReviews(prev => ({
        ...prev,
        [id]: [
            newReview,
            ...(prev[id] || [])
        ]
    }));

    setRating(0);
    setReviewName("");
    setReviewText("");

    setReviewMessage(
        "Thank you for your review!"
    );
}

const relatedProducts = products
    .filter(item =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 4);

return (

    <div className="product-details">

        <div className="breadcrumbs">

            <Link to="/">Home</Link>
            <span>/</span>

            <Link to="/shop">Shop</Link>
            <span>/</span>

            <span>{product.name}</span>

        </div>

        <div className="details-container">

            <div className="details-image">

                <img
                    src={product.image}
                    alt={product.name}
                />

            </div>

            <div className="details-info">

                <h4>HUDA BEAUTY</h4>

                <h1>{product.name}</h1>

                <span className="details-category">
                    {product.category}
                </span>

                <div className="product-rating">

                    <span className="rating-stars">
                        {"★".repeat(Math.round(averageRating))}
                        {"☆".repeat(5 - Math.round(averageRating))}
                    </span>

                    <span className="rating-count">
                        {averageRating} / 5
                        ({productReviews.length} reviews)
                    </span>

                </div>

                <h2>
                    ${Number(product.price).toFixed(2)}
                </h2>

                <div className="details-divider"></div>

                {product.description && (
                    <p className="details-description">
                        {product.description}
                    </p>
                )}

                <button
                    className="details-cart-button"
                    onClick={() => addToCart(product)}
                >
                    ADD TO CART
                    </button>

                <Link
                    to="/shop"
                    className="back-to-shop"
                >
                    ← Continue Shopping
                </Link>

            </div>

        </div>

        {/* PRODUCT REVIEWS */}

        <section className="reviews-section">

            <span className="reviews-label">
                YOUR BEAUTY EXPERIENCE
            </span>

            <h2>Customer Reviews</h2>

            <div className="reviews-line"></div>

            <p className="reviews-subtitle">
                Share your thoughts about this product
            </p>

            <div className="reviews-container">

                <form
                    className="review-form"
                    onSubmit={handleReviewSubmit}
                >

                    <h3>Write a Review</h3>

                    <label>Your Rating</label>

                    <div className="review-stars">

                        {[1, 2, 3, 4, 5].map(star => (

                            <button
                                key={star}
                                type="button"
                                aria-label={`${star} stars`}
                                aria-pressed={rating === star}
                                className={
                                    star <= rating
                                        ? "star-button active"
                                        : "star-button"
                                }
                                onClick={() => setRating(star)}
                            >
                                ★
                            </button>

                        ))}

                    </div>

                    <label htmlFor="review-name">
                        Your Name
                    </label>

                    <input
                        id="review-name"
                        type="text"
                        placeholder="Enter your name"
                        value={reviewName}
                        onChange={event =>
                            setReviewName(event.target.value)
                        }
                        maxLength={50}
                        required
                    />

                    <label htmlFor="review-text">
                        Your Review
                    </label>

                    <textarea
                        id="review-text"
                        placeholder="Share your experience..."
                        value={reviewText}
                        onChange={event =>
                            setReviewText(event.target.value)
                        }
                        rows={5}
                        maxLength={1000}
                        required
                    />

                    <button
                        type="submit"
                        className="submit-review-button"
                    >
                        SUBMIT REVIEW
                    </button>

                    {reviewMessage && (
                        <p
                            role="status"
                            className={
                                reviewMessage.startsWith("Thank")
                                    ? "review-message success"
                                    : "review-message error"
                            }
                        >
                            {reviewMessage}
                        </p>
                    )}

                </form>

                <div className="reviews-list">

                    <h3>
                        All Reviews ({productReviews.length})
                    </h3>

                    {productReviews.length === 0 ? (

                        <div className="empty-reviews">

                            <span>☆</span>

                            <h4>No reviews yet</h4>

                            <p>
                                Be the first to review this product.
                            </p>
                            </div>

                    ) : (

                        productReviews.map(review => (

                            <div
                                className="review-card"
                                key={review.id}
                            >

                                <div className="review-header">

                                    <h4>{review.name}</h4>

                                    <span className="review-date">
                                        {review.date}
                                    </span>

                                </div>

                                <div className="review-card-stars">
                                    {"★".repeat(review.rating)}
                                    {"☆".repeat(5 - review.rating)}
                                </div>

                                <p>{review.text}</p>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </section>

        {/* RELATED PRODUCTS */}

        {relatedProducts.length > 0 && (

            <section className="related-products">

                <span className="related-label">
                    DISCOVER MORE
                </span>

                <h2>You May Also Like</h2>

                <div className="related-line"></div>

                <p className="related-subtitle">
                    Complete your beauty collection
                </p>

                <ProductList
                    products={relatedProducts}
                    showHeading={false}
                />

            </section>

        )}

    </div>
);
}

export default ProductDetails;