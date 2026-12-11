import { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getMyOrders } from "../../services/orderService";
import { AuthContext } from "../../context/AuthContext";
import styles from "./Orders.module.css";

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate("/login?redirect=orders");
            return;
        }

        const fetchOrders = async () => {
            try {
                setLoading(true);
                const data = await getMyOrders();
                if (data.success) {
                    setOrders(data.orders);
                }
            } catch (err) {
                console.error("Failed to load orders:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [user]);

    const getStatusClass = (status) => {
        switch (status) {
            case "Pending":
                return styles.pending;
            case "Processing":
                return styles.processing;
            case "Shipped":
                return styles.shipped;
            case "Delivered":
                return styles.delivered;
            case "Cancelled":
                return styles.cancelled;
            default:
                return styles.pending;
        }
    };

    if (loading) {
        return (
            <div className={styles.container} style={{ textAlign: "center", padding: "4rem 0" }}>
                <h2>Loading your orders...</h2>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>My Orders ({orders.length})</h1>

            {orders.length === 0 ? (
                <div className={styles.emptyState}>
                    <h2>You haven't placed any orders yet.</h2>
                    <p>Explore our wide selection of tech and automotive gear to place your first order.</p>
                    <Link to="/products" className={styles.shopBtn}>
                        Shop Now &rarr;
                    </Link>
                </div>
            ) : (
                <div className={styles.ordersList}>
                    {orders.map((order) => (
                        <div key={order._id} className={styles.orderCard}>
                            <div className={styles.orderHeader}>
                                <div>
                                    <div className={styles.orderId}>Order #{order._id}</div>
                                    <div className={styles.orderDate}>
                                        Placed on {new Date(order.createdAt).toLocaleDateString()}
                                    </div>
                                </div>

                                <span className={`${styles.statusBadge} ${getStatusClass(order.orderStatus)}`}>
                                    {order.orderStatus}
                                </span>
                            </div>

                            {/* Item Thumbnails */}
                            <div className={styles.itemsRow}>
                                {order.orderItems.map((item, idx) => (
                                    <img
                                        key={idx}
                                        src={item.image || "https://via.placeholder.com/60"}
                                        alt={item.name}
                                        className={styles.itemThumb}
                                        title={`${item.name} (x${item.qty})`}
                                    />
                                ))}
                            </div>

                            <div className={styles.orderFooter}>
                                <div>
                                    <span style={{ fontSize: "0.85rem", color: "#64748b" }}>Total Amount: </span>
                                    <span className={styles.totalPrice}>₹{order.totalPrice.toLocaleString()}</span>
                                </div>

                                <Link to={`/orders/${order._id}`} className={styles.detailsBtn}>
                                    View Details &rarr;
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Orders;
