import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";
import { createOrder } from "../../services/orderService";
import styles from "./Checkout.module.css";

const Checkout = () => {
    const { cartItems, subtotal, shippingPrice, totalPrice, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [shippingAddress, setShippingAddress] = useState({
        fullName: user?.name || "",
        email: user?.email || "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
    });

    const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setShippingAddress({
            ...shippingAddress,
            [e.target.name]: e.target.value,
        });
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setError("");

        if (!user) {
            navigate("/login?redirect=checkout");
            return;
        }

        if (
            !shippingAddress.fullName ||
            !shippingAddress.phone ||
            !shippingAddress.email ||
            !shippingAddress.address ||
            !shippingAddress.city ||
            !shippingAddress.state ||
            !shippingAddress.pincode
        ) {
            setError("Please complete all required shipping fields.");
            return;
        }

        try {
            setLoading(true);
            const orderData = {
                orderItems: cartItems,
                shippingAddress,
                paymentMethod,
                subtotal,
                shippingPrice,
                totalPrice,
            };

            const data = await createOrder(orderData);
            if (data.success && data.order) {
                clearCart();
                navigate(`/orders/${data.order._id}`);
            } else {
                setError(data.message || "Failed to place order.");
            }
        } catch (err) {
            console.error("Order submit error:", err);
            setError(err.response?.data?.message || "An error occurred while placing order.");
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className={styles.container} style={{ textAlign: "center", padding: "4rem 0" }}>
                <h2>No items in cart to checkout.</h2>
                <button
                    onClick={() => navigate("/products")}
                    className={styles.placeOrderBtn}
                    style={{ width: "auto", margin: "1rem auto 0" }}
                >
                    Browse Products
                </button>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.pageTitle}>Checkout</h1>

            {error && <div className={styles.errorMessage}>{error}</div>}

            <form onSubmit={handlePlaceOrder} className={styles.layout}>
                {/* Shipping Form */}
                <div className={styles.formCard}>
                    <h2 className={styles.sectionTitle}>1. Shipping Information</h2>

                    <div className={styles.formGrid}>
                        <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                            <label className={styles.label}>Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                required
                                className={styles.input}
                                value={shippingAddress.fullName}
                                onChange={handleChange}
                                placeholder="John Doe"
                            />
                        </div>

                        <div className={styles.fieldGroup}>
                            <label className={styles.label}>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                required
                                className={styles.input}
                                value={shippingAddress.email}
                                onChange={handleChange}
                                placeholder="john@example.com"
                            />
                        </div>

                        <div className={styles.fieldGroup}>
                            <label className={styles.label}>Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                required
                                className={styles.input}
                                value={shippingAddress.phone}
                                onChange={handleChange}
                                placeholder="+91 9876543210"
                            />
                        </div>

                        <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                            <label className={styles.label}>Delivery Address</label>
                            <input
                                type="text"
                                name="address"
                                required
                                className={styles.input}
                                value={shippingAddress.address}
                                onChange={handleChange}
                                placeholder="House No., Street Name, Apartment"
                            />
                        </div>

                        <div className={styles.fieldGroup}>
                            <label className={styles.label}>City</label>
                            <input
                                type="text"
                                name="city"
                                required
                                className={styles.input}
                                value={shippingAddress.city}
                                onChange={handleChange}
                                placeholder="Mumbai"
                            />
                        </div>

                        <div className={styles.fieldGroup}>
                            <label className={styles.label}>State</label>
                            <input
                                type="text"
                                name="state"
                                required
                                className={styles.input}
                                value={shippingAddress.state}
                                onChange={handleChange}
                                placeholder="Maharashtra"
                            />
                        </div>

                        <div className={styles.fieldGroup}>
                            <label className={styles.label}>Pincode</label>
                            <input
                                type="text"
                                name="pincode"
                                required
                                className={styles.input}
                                value={shippingAddress.pincode}
                                onChange={handleChange}
                                placeholder="400001"
                            />
                        </div>
                    </div>

                    <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>
                        2. Payment Method
                    </h2>

                    <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                        <label
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                padding: "0.85rem 1.25rem",
                                border: "1px solid #2563eb",
                                borderRadius: "10px",
                                backgroundColor: "#eff6ff",
                                cursor: "pointer",
                                fontWeight: "700",
                            }}
                        >
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="Cash on Delivery"
                                checked={paymentMethod === "Cash on Delivery"}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            />
                            💵 Cash on Delivery (COD)
                        </label>
                    </div>
                </div>

                {/* Summary Card */}
                <div className={styles.summaryCard}>
                    <h2 className={styles.sectionTitle}>Order Summary</h2>

                    <div className={styles.itemList}>
                        {cartItems.map((item) => (
                            <div key={item.product} className={styles.summaryItem}>
                                <img
                                    src={item.image || "https://via.placeholder.com/50"}
                                    alt={item.name}
                                    className={styles.itemThumb}
                                />
                                <div className={styles.itemInfo}>
                                    <div className={styles.itemTitle}>{item.name}</div>
                                    <div className={styles.itemQty}>Qty: {item.qty}</div>
                                </div>
                                <div className={styles.itemPrice}>₹{(item.price * item.qty).toLocaleString()}</div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.priceRow}>
                        <span>Subtotal</span>
                        <span>₹{subtotal.toLocaleString()}</span>
                    </div>

                    <div className={styles.priceRow}>
                        <span>Shipping</span>
                        <span>{shippingPrice === 0 ? "FREE" : `₹${shippingPrice}`}</span>
                    </div>

                    <div className={styles.totalRow}>
                        <span>Total Amount</span>
                        <span>₹{totalPrice.toLocaleString()}</span>
                    </div>

                    <button type="submit" disabled={loading} className={styles.placeOrderBtn}>
                        {loading ? "Placing Order..." : "Confirm & Place Order"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Checkout;
