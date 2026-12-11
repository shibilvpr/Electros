import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("electros_cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem("electros_cart", JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, quantity = 1) => {
        setCartItems((prevItems) => {
            const existingIndex = prevItems.findIndex((item) => item.product === product._id);

            const effectivePrice = product.offerPrice > 0 ? product.offerPrice : product.price;
            const imageUrl = product.images && product.images.length > 0 ? product.images[0].url : "";

            if (existingIndex > -1) {
                const updated = [...prevItems];
                updated[existingIndex].qty += quantity;
                return updated;
            } else {
                return [
                    ...prevItems,
                    {
                        product: product._id,
                        name: product.name,
                        image: imageUrl,
                        price: effectivePrice,
                        originalPrice: product.price,
                        brand: product.brand,
                        category: product.category,
                        stock: product.stock,
                        qty: quantity,
                    },
                ];
            }
        });
    };

    const removeFromCart = (productId) => {
        setCartItems((prev) => prev.filter((item) => item.product !== productId));
    };

    const updateQuantity = (productId, newQty) => {
        if (newQty <= 0) {
            removeFromCart(productId);
            return;
        }
        setCartItems((prev) =>
            prev.map((item) =>
                item.product === productId ? { ...item, qty: newQty } : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shippingPrice = subtotal > 2000 || subtotal === 0 ? 0 : 99;
    const totalPrice = subtotal + shippingPrice;
    const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                subtotal,
                shippingPrice,
                totalPrice,
                totalItems,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
