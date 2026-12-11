import { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllOrders, updateOrderStatus } from "../../services/orderService";
import { AuthContext } from "../../context/AuthContext";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import styles from "./AdminOrders.module.css";

const AdminOrders = () => {
    const { isAdmin } = useContext(AuthContext);
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const data = await getAllOrders();
            if (data.success) {
                setOrders(data.orders);
            }
        } catch (err) {
            console.error("Failed to load orders:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!isAdmin) {
            navigate("/");
            return;
        }
        fetchOrders();
    }, [isAdmin]);

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            const res = await updateOrderStatus(orderId, newStatus);
            if (res.success) {
                fetchOrders();
            }
        } catch (err) {
            alert("Failed to update status.");
        }
    };

    if (!isAdmin) return null;

    return (
        <AdminLayout>
            <h1 className={styles.title}>Manage Orders ({orders.length})</h1>

            <div className={styles.tableCard}>
                {loading ? (
                    <p>Loading orders...</p>
                ) : orders.length === 0 ? (
                    <p>No orders placed yet.</p>
                ) : (
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Total Price</th>
                                <th>Payment</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((o) => (
                                <tr key={o._id}>
                                    <td style={{ fontWeight: "700" }}>#{o._id.slice(-8)}</td>
                                    <td>
                                        <div style={{ fontWeight: "700" }}>{o.shippingAddress?.fullName}</div>
                                        <div style={{ fontSize: "0.8rem", color: "#64748b" }}>
                                            {o.shippingAddress?.phone}
                                        </div>
                                    </td>
                                    <td style={{ fontWeight: "800" }}>₹{o.totalPrice.toLocaleString()}</td>
                                    <td>{o.paymentMethod}</td>
                                    <td style={{ fontSize: "0.85rem", color: "#64748b" }}>
                                        {new Date(o.createdAt).toLocaleDateString()}
                                    </td>
                                    <td>
                                        <select
                                            className={styles.statusSelect}
                                            value={o.orderStatus}
                                            onChange={(e) => handleStatusChange(o._id, e.target.value)}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Processing">Processing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                    <td>
                                        <Link
                                            to={`/orders/${o._id}`}
                                            style={{
                                                fontSize: "0.85rem",
                                                color: "#2563eb",
                                                fontWeight: "700",
                                                textDecoration: "none",
                                            }}
                                        >
                                            View Details &rarr;
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminOrders;
