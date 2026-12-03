import CartContent from "../components/Cart";

function Cart ({ cart, onRemoveFromCart, onUpdateQuantity }){
    return(
        <CartContent
        cart={cart}
        onRemoveFromCart={onRemoveFromCart}
        onUpdateQuantity={onUpdateQuantity}
        />
    );
}
export default Cart;