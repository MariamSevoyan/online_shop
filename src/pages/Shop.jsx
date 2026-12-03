import ShopContent from "../Shop";

function Shop ({ products, onAddToCart }){
    return (
        <ShopContent
        products={products}
        onAddToCart={onAddToCart}
        />
    );
}
export default Shop;