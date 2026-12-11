import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import styles from "./Cart.module.css";

const Cart = () => {
    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        subtotal,
        shippingPrice,
        totalPrice,
    } = useContext(CartContext);

    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className={styles.container}>
                <div className={styles.emptyCart}>
                    <div className={styles.emptyIcon}>🛒</div>
                    <h2>Your cart is empty.</h2>
                    <p>Explore our electronics, automotive gear, and appliances to add items to your cart.</p>
                    <Link to="/products" className={styles.shopBtn}>
                        Start Shopping &rarr;
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.pageTitle}>Shopping Cart ({cartItems.length} items)</h1>

            <div className={styles.layout}>
                {/* Cart List */}
                <div className={styles.cartList}>
                    {cartItems.map((item) => (
                        <div key={item.product} className={styles.cartItem}>
                            <img
                                src={item.image || "https://via.placeholder.com/100?text=No+Image"}
                                alt={item.name}
                                className={styles.itemImage}
                            />

                            <div className={styles.itemDetails}>
                                <span className={styles.itemCategory}>{item.category}</span>
                                <h3 className={styles.itemName}>
                                    <Link to={`/product/${item.product}`}>{item.name}</Link>
                                </h3>
                                <p className={styles.itemBrand}>Brand: {item.brand}</p>
                                <p className={styles.itemPrice}>₹{item.price.toLocaleString()}</p>
                            </div>

                            {/* Quantity Adjuster */}
                            <div className={styles.qtyControls}>
                                <button
                                    className={styles.qtyBtn}
                                    onClick={() => updateQuantity(item.product, item.qty - 1)}
                                >
                                    -
                                </button>
                                <span className={styles.qtyValue}>{item.qty}</span>
                                <button
                                    className={styles.qtyBtn}
                                    onClick={() => updateQuantity(item.product, item.qty + 1)}
                                >
                                    +
                                </button>
                            </div>

                            {/* Remove button */}
                            <button
                                className={styles.removeBtn}
                                onClick={() => removeFromCart(item.product)}
                                title="Remove item"
                            >
                                🗑️
                            </button>
                        </div>
                    ))}
                </div>

                {/* Summary Card */}
                <div className={styles.summaryCard}>
                    <h2 className={styles.summaryTitle}>Order Summary</h2>

                    <div className={styles.summaryRow}>
                        <span>Subtotal</span>
                        <span>₹{subtotal.toLocaleString()}</span>
                    </div>

                    <div className={styles.summaryRow}>
                        <span>Shipping Fee</span>
                        <span>{shippingPrice === 0 ? "FREE" : `₹${shippingPrice}`}</span>
                    </div>

                    {subtotal <= 2000 && subtotal > 0 && (
                        <p style={{ fontSize: "0.8rem", color: "#2563eb", marginBottom: "0.75rem" }}>
                            💡 Add ₹{(2001 - subtotal).toLocaleString()} more for FREE shipping!
                        </p>
                    )}

                    <div className={styles.summaryTotal}>
                        <span>Total</span>
                        <span>₹{totalPrice.toLocaleString()}</span>
                    </div>

                    <button onClick={() => navigate("/checkout")} className={styles.checkoutBtn}>
                        Proceed to Checkout &rarr;
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
