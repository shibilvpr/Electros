import { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAdminStats } from "../../services/productService";
import { AuthContext } from "../../context/AuthContext";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import styles from "./AdminDashboard.module.css";

const AdminDashboard = () => {
    const { isAdmin } = useContext(AuthContext);
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalProducts: 0,
        totalOrders: 0,
        totalUsers: 0,
        totalRevenue: 0,
    });

    const [lowStockProducts, setLowStockProducts] = useState([]);
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isAdmin) {
            navigate("/");
            return;
        }

        const fetchStats = async () => {
            try {
                setLoading(true);
                const data = await getAdminStats();
                if (data.success) {
                    setStats(data.stats);
                    setLowStockProducts(data.lowStockProducts);
                    setRecentOrders(data.recentOrders);
                }
            } catch (err) {
                console.error("Failed to load admin dashboard stats:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, [isAdmin]);

    if (!isAdmin) return null;

    return (
        <AdminLayout>
            <div className={styles.header}>
                <h1 className={styles.title}>Dashboard Overview</h1>
                <Link
                    to="/admin/products/add"
                    style={{
                        backgroundColor: "#2563eb",
                        color: "#fff",
                        padding: "0.75rem 1.25rem",
                        borderRadius: "10px",
                        fontWeight: "700",
                        textDecoration: "none",
                    }}
                >
                    + Add New Product
                </Link>
            </div>

            {loading ? (
                <p>Loading dashboard metrics...</p>
            ) : (
                <>
                    {/* Stats Cards */}
                    <div className={styles.statsGrid}>
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>Total Products</span>
                            <span className={styles.statValue}>{stats.totalProducts}</span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>Total Orders</span>
                            <span className={styles.statValue}>{stats.totalOrders}</span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>Total Registered Users</span>
                            <span className={styles.statValue}>{stats.totalUsers}</span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>Total Revenue</span>
                            <span className={styles.statValue} style={{ color: "#16a34a" }}>
                                ₹{stats.totalRevenue.toLocaleString()}
                            </span>
                        </div>
                    </div>

                    {/* Section Grid: Recent Orders & Low Stock */}
                    <div className={styles.sectionGrid}>
                        {/* Recent Orders */}
                        <div className={styles.tableCard}>
                            <h2 className={styles.tableTitle}>Recent Orders</h2>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer</th>
                                        <th>Total</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentOrders.length === 0 ? (
                                        <tr>
                                            <td colSpan="4">No orders placed yet.</td>
                                        </tr>
                                    ) : (
                                        recentOrders.map((ord) => (
                                            <tr key={ord._id}>
                                                <td style={{ fontWeight: "700" }}>#{ord._id.slice(-6)}</td>
                                                <td>{ord.user?.name || "Guest"}</td>
                                                <td>₹{ord.totalPrice.toLocaleString()}</td>
                                                <td>
                                                    <span
                                                        style={{
                                                            padding: "0.25rem 0.5rem",
                                                            borderRadius: "6px",
                                                            fontSize: "0.75rem",
                                                            fontWeight: "700",
                                                            backgroundColor:
                                                                ord.orderStatus === "Delivered" ? "#dcfce7" : "#eff6ff",
                                                            color: ord.orderStatus === "Delivered" ? "#16a34a" : "#2563eb",
                                                        }}
                                                    >
                                                        {ord.orderStatus}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Low Stock Alerts */}
                        <div className={styles.tableCard}>
                            <h2 className={styles.tableTitle}>Low Stock Products (&le; 5)</h2>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Product Name</th>
                                        <th>Category</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {lowStockProducts.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" style={{ color: "#16a34a", fontWeight: "600" }}>
                                                All products have healthy inventory levels!
                                            </td>
                                        </tr>
                                    ) : (
                                        lowStockProducts.map((prod) => (
                                            <tr key={prod._id}>
                                                <td style={{ fontWeight: "700" }}>{prod.name}</td>
                                                <td>{prod.category}</td>
                                                <td>₹{prod.price.toLocaleString()}</td>
                                                <td style={{ color: "#ef4444", fontWeight: "800" }}>{prod.stock} left</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </AdminLayout>
    );
};

export default AdminDashboard;
