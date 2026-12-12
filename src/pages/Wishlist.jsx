import { Link } from "react-router";
import { useWishlist } from "../context/WishlistContext";
import ProductList from "../components/ProductList";
import "./Wishlist.css";

function Wishlist() {

const { wishlist } = useWishlist();

return (
    <section className="wishlist-page">

        <h1>MY WISHLIST</h1>

        <p className="wishlist-subtitle">
            YOUR FAVORITE BEAUTY ESSENTIALS
        </p>

        {wishlist.length === 0 ? (
            <div className="empty-wishlist">

                <span className="empty-heart">♡</span>

                <h2>Your wishlist is empty</h2>

                <p>
                    Save your favorite beauty products here.
                </p>

                <Link
                    to="/shop"
                    className="explore-button"
                >
                    EXPLORE COLLECTION
                </Link>

            </div>
        ) : (
            <>
                <p className="wishlist-products-count">
                    {wishlist.length} favorite products
                </p>

                <ProductList
                    products={wishlist}
                    showHeading={false}
                />
            </>
        )}

    </section>
);
}

export default Wishlist;