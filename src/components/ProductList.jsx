import ProductCard from "./ProductCard";
import "./ProductList.css";

function ProductList({
products,
showHeading = true
}) {
return (
<section className="products-section">

        {showHeading && (
            <div className="products-heading">

                <span className="products-label">
                    BEAUTY ESSENTIALS
                </span>

                <h2>Our Best Sellers</h2>

                <div className="heading-line"></div>

                <p className="products-subtitle">
                    Discover our most loved beauty products
                </p>

            </div>
        )}

        {products.length === 0 ? (
            <p className="empty-products">
                No products found.
            </p>
        ) : (
            <div className="product-list">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>
        )}

    </section>
);
}

export default ProductList;