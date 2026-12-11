import { useState, useEffect, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getOrderById } from "../../services/orderService";
import { AuthContext } from "../../context/AuthContext";
import styles from "./Orders.module.css";

const OrderDetails = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }

        const fetchOrder = async () => {
            try {
                setLoading(true);
                const data = await getOrderById(id);
                if (data.success) {
                    setOrder(data.order);
                }
            } catch (err) {
                console.error("Failed to fetch order details:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [id, user]);

    if (loading) {
        return (
            <div className={styles.container} style={{ textAlign: "center", padding: "4rem 0" }}>
                <h2>Loading order details...</h2>
            </div>
        );
    }

    if (!order) {
        return (
            <div className={styles.container} style={{ textAlign: "center", padding: "4rem 0" }}>
                <h2>Order not found.</h2>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div style={{ marginBottom: "1.5rem" }}>
                <Link to="/orders" style={{ color: "#2563eb", fontWeight: "700", fontSize: "0.9rem" }}>
                    &larr; Back to My Orders
                </Link>
            </div>

            <div className={styles.orderCard} style={{ backgroundColor: "#ffffff", padding: "2.5rem" }}>
                <div className={styles.orderHeader}>
                    <div>
                        <h1 className={styles.title} style={{ marginBottom: "0.2rem" }}>
                            Order #{order._id}
                        </h1>
                        <p className={styles.orderDate}>
                            Placed on {new Date(order.createdAt).toLocaleString()}
                        </p>
                    </div>

                    <span
                        className={styles.statusBadge}
                        style={{
                            padding: "0.5rem 1rem",
                            fontSize: "0.9rem",
                            backgroundColor:
                                order.orderStatus === "Delivered"
                                    ? "#dcfce7"
                                    : order.orderStatus === "Cancelled"
                                        ? "#fef2f2"
                                        : "#e0f2fe",
                            color:
                                order.orderStatus === "Delivered"
                                    ? "#16a34a"
                                    : order.orderStatus === "Cancelled"
                                        ? "#ef4444"
                                        : "#0284c7",
                        }}
                    >
                        Status: {order.orderStatus}
                    </span>
                </div>

                {/* Shipping details */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", margin: "1.5rem 0", padding: "1.5rem", backgroundColor: "#f8fafc", borderRadius: "12px" }}>
                    <div>
                        <h3 style={{ fontSize: "1rem", fontWeight: "800", color: "#0f172a", marginBottom: "0.5rem" }}>
                            Shipping Address
                        </h3>
                        <p style={{ fontWeight: "700", color: "#334155" }}>{order.shippingAddress.fullName}</p>
                        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>{order.shippingAddress.address}</p>
                        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>
                            {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                        </p>
                        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>📞 {order.shippingAddress.phone}</p>
                    </div>

                    <div>
                        <h3 style={{ fontSize: "1rem", fontWeight: "800", color: "#0f172a", marginBottom: "0.5rem" }}>
                            Payment Information
                        </h3>
                        <p style={{ fontSize: "0.9rem", color: "#334155" }}>
                            Method: <strong>{order.paymentMethod}</strong>
                        </p>
                        <p style={{ fontSize: "0.9rem", color: "#334155" }}>
                            Payment Status: <strong>{order.paymentStatus}</strong>
                        </p>
                    </div>
                </div>

                {/* Items List */}
                <h3 style={{ fontSize: "1.1rem", fontWeight: "800", color: "#0f172a", marginBottom: "1rem" }}>
                    Ordered Items
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {order.orderItems.map((item, idx) => (
                        <div
                            key={idx}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "1rem",
                                padding: "0.85rem",
                                border: "1px solid #e2e8f0",
                                borderRadius: "10px",
                            }}
                        >
                            <img
                                src={item.image || "https://via.placeholder.com/60"}
                                alt={item.name}
                                style={{ width: "60px", height: "60px", objectFit: "contain", borderRadius: "8px", border: "1px solid #e2e8f0" }}
                            />
                            <div style={{ flex: 1 }}>
                                <Link to={`/product/${item.product}`} style={{ fontWeight: "700", color: "#0f172a" }}>
                                    {item.name}
                                </Link>
                                <div style={{ fontSize: "0.85rem", color: "#64748b" }}>
                                    ₹{item.price.toLocaleString()} x {item.qty}
                                </div>
                            </div>
                            <div style={{ fontWeight: "800", color: "#0f172a" }}>
                                ₹{(item.price * item.qty).toLocaleString()}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Price Breakdown */}
                <div style={{ marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "1px solid #e2e8f0", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", width: "260px" }}>
                        <span>Subtotal:</span>
                        <span>₹{order.subtotal.toLocaleString()}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", width: "260px" }}>
                        <span>Shipping:</span>
                        <span>{order.shippingPrice === 0 ? "FREE" : `₹${order.shippingPrice}`}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", width: "260px", fontSize: "1.2rem", fontWeight: "800", color: "#0f172a" }}>
                        <span>Grand Total:</span>
                        <span>₹{order.totalPrice.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetails;
