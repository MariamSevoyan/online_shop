import Hero from "../components/Hero";
import ProductList from "../components/ProductList";

function Home ({ products, onAddToCart }){
    return(
        <>
        <Hero />

        <ProductList
        products={products}
        onAddToCart={onAddToCart}
        />
        </>
    );
}
export default Home;