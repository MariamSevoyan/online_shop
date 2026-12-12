import {
createContext,
useContext,
useState,
useEffect
} from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {

const [wishlist, setWishlist] = useState(() => {
    try {
        const savedWishlist = localStorage.getItem("wishlist");

        const parsedWishlist = savedWishlist
            ? JSON.parse(savedWishlist)
            : [];

        return Array.isArray(parsedWishlist)
            ? parsedWishlist
            : [];
    } catch {
        return [];
    }
});

useEffect(() => {
    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );
}, [wishlist]);

function toggleWishlist(product) {

    setWishlist((prevWishlist) => {

        const exists = prevWishlist.some(
            (item) => item.id === product.id
        );

        if (exists) {
            return prevWishlist.filter(
                (item) => item.id !== product.id
            );
        }

        return [...prevWishlist, product];
    });
}

function removeFromWishlist(id) {

    setWishlist((prevWishlist) =>
        prevWishlist.filter(
            (item) => item.id !== id
        )
    );
}

function isFavorite(id) {

    return wishlist.some(
        (item) => item.id === id
    );
}

const wishlistCount = wishlist.length;

return (
    <WishlistContext.Provider
        value={{
            wishlist,
            wishlistCount,
            toggleWishlist,
            removeFromWishlist,
            isFavorite
        }}
    >
        {children}
    </WishlistContext.Provider>
);
}

export function useWishlist() {
return useContext(WishlistContext);
}