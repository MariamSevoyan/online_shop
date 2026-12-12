import { useState, useMemo } from "react";
import ProductList from "./components/ProductList";
import "./Shop.css";

function Shop({ products }) {

const [search, setSearch] = useState("");
const [category, setCategory] = useState("All");
const [sort, setSort] = useState("default");

const categories = [
    "All",
    ...new Set(products.map((product) => product.category))
];

const filteredProducts = useMemo(() => {

    const result = products.filter((product) => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        const matchesCategory =
            category === "All" ||
            product.category === category;

        return matchesSearch && matchesCategory;
    });

    if (sort === "low-to-high") {
        result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high-to-low") {
        result.sort((a, b) => b.price - a.price);
    }

    return result;

}, [products, search, category, sort]);

return (
    <div className="shop-page">

        <h1>Our Collection</h1>

        <p>Discover your beauty with HUDA BEAUTY</p>

        <div className="shop-filters">

            <input
                className="search-input"
                type="search"
                placeholder="Search products..."
                aria-label="Search products"
                value={search}
                onChange={(event) =>
                    setSearch(event.target.value)
                }
            />

            <div className="category-buttons">

                {categories.map((item) => (
                    <button
                        key={item}
                        className={
                            category === item
                                ? "category-button active"
                                : "category-button"
                        }
                        onClick={() => setCategory(item)}
                    >
                        {item}
                    </button>
                ))}

            </div>

            <div className="sort-container">

                <label htmlFor="sort-price">
                    Sort by:
                </label>

                <select
                    id="sort-price"
                    className="sort-select"
                    value={sort}
                    onChange={(event) =>
                        setSort(event.target.value)
                    }
                >
                    <option value="default">
                        Default
                    </option>

                    <option value="low-to-high">
                        Price: Low to High
                    </option>

                    <option value="high-to-low">
                        Price: High to Low
                    </option>
                </select>

            </div>

            <p className="products-count">
                {filteredProducts.length} products found
            </p>

        </div>

        {filteredProducts.length > 0 ? (
            <ProductList
                products={filteredProducts}
                showHeading={false}
            />
        ) : (
            <p className="no-products">
                No products found.
            </p>
        )}

    </div>
);
}

export default Shop;