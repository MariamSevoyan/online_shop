import {
createContext,
useState,
useContext,
useEffect,
useRef
} from "react";

import "./CartContext.css";

const CartContext = createContext(null);

export function CartProvider({ children }) {

const [cart, setCart] = useState(() => {
    try {
        const savedCart = localStorage.getItem("cart");

        const parsedCart = savedCart
            ? JSON.parse(savedCart)
            : [];

        return Array.isArray(parsedCart)
            ? parsedCart
            : [];

    } catch {
        return [];
    }
});

const [notification, setNotification] = useState(null);

const timerRef = useRef(null);

useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);

useEffect(() => {
    return () => clearTimeout(timerRef.current);
}, []);

function showNotification(product) {

    clearTimeout(timerRef.current);

    setNotification(product.name);

    timerRef.current = setTimeout(() => {
        setNotification(null);
    }, 3000);
}

function closeNotification() {
    clearTimeout(timerRef.current);
    setNotification(null);
}

function addToCart(product) {

    setCart((prevCart) => {

        const existingProduct = prevCart.find(
            (item) => item.id === product.id
        );

        if (existingProduct) {
            return prevCart.map((item) =>
                item.id === product.id
                    ? {
                        ...item,
                        quantity: (item.quantity ?? 1) + 1
                    }
                    : item
            );
        }

        return [
            ...prevCart,
            { ...product, quantity: 1 }
        ];
    });

    showNotification(product);
}

function removeFromCart(id) {

    setCart((prevCart) =>
        prevCart.filter(
            (product) => product.id !== id
        )
    );
}

function updateQuantity(id, change) {

    setCart((prevCart) =>
        prevCart.map((product) =>
            product.id === id
                ? {
                    ...product,
                    quantity: Math.max(
                        1,
                        (product.quantity ?? 1) + change
                    )
                }
                : product
        )
    );
}

const cartCount = cart.reduce(
    (total, product) =>
        total + (product.quantity ?? 1),
    0
);

return (
    <CartContext.Provider
        value={{
            cart,
            cartCount,
            addToCart,
            removeFromCart,
            updateQuantity
        }}
    >

        {children}

        {notification && (

            <div
                className="cart-notification"
                role="status"
            >

                <div className="notification-icon">
                    ✓
                </div>

                <div className="notification-content">

                    <h4>Added to Shopping Bag!</h4>

                    <p>{notification}</p>

                </div>

                <button
                    className="notification-close"
                    onClick={closeNotification}
                    aria-label="Close notification"
                >
                    ×
                </button>

            </div>

        )}

    </CartContext.Provider>
);
}

export function useCart() {
return useContext(CartContext);
}