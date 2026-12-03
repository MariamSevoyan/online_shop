import ProductList from "./components/ProductList";

function Shop({ products, onAddToCart }){
    return(
        <div className="shop-page">
            <h1>Our Collection</h1>
            <p>Discover your beauty with HUDA BEAUTY</p>

            <ProductList
             products={products}
             onAddToCart={onAddToCart}
             />
        </div>
    );
}
export default Shop;