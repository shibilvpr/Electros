import { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllProducts, deleteProduct } from "../../services/productService";
import { AuthContext } from "../../context/AuthContext";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import styles from "./AdminProducts.module.css";

const AdminProducts = () => {
    const { isAdmin } = useContext(AuthContext);
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const data = await getAllProducts();
            if (data.success) {
                setProducts(data.products);
            }
        } catch (err) {
            console.error("Error loading admin products:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!isAdmin) {
            navigate("/");
            return;
        }
        fetchProducts();
    }, [isAdmin]);

    const handleDelete = async (id, name) => {
        if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
            try {
                const res = await deleteProduct(id);
                if (res.success) {
                    fetchProducts();
                }
            } catch (err) {
                alert("Failed to delete product.");
            }
        }
    };

    if (!isAdmin) return null;

    return (
        <AdminLayout>
            <div className={styles.header}>
                <h1 className={styles.title}>Manage Products</h1>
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

            <div className={styles.tableCard}>
                {loading ? (
                    <p>Loading products...</p>
                ) : products.length === 0 ? (
                    <p>No products found in database.</p>
                ) : (
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((p) => (
                                <tr key={p._id}>
                                    <td>
                                        <img
                                            src={
                                                p.images && p.images.length > 0
                                                    ? p.images[0].url
                                                    : "https://via.placeholder.com/50"
                                            }
                                            alt={p.name}
                                            className={styles.thumb}
                                        />
                                    </td>
                                    <td>
                                        <div className={styles.productName}>{p.name}</div>
                                        <span style={{ fontSize: "0.8rem", color: "#64748b" }}>{p.brand}</span>
                                    </td>
                                    <td>{p.category}</td>
                                    <td style={{ fontWeight: "700" }}>₹{p.price.toLocaleString()}</td>
                                    <td>
                                        <span
                                            style={{
                                                fontWeight: "700",
                                                color: p.stock > 5 ? "#16a34a" : "#ef4444",
                                            }}
                                        >
                                            {p.stock} units
                                        </span>
                                    </td>
                                    <td>
                                        <div className={styles.actions}>
                                            {/* Edit */}
                                            <Link
                                                to={`/admin/products/edit/${p._id}`}
                                                className={styles.editBtn}
                                                title="Edit Product"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                                            </Link>
                                            {/* Delete */}
                                            <button
                                                onClick={() => handleDelete(p._id, p.name)}
                                                className={styles.deleteBtn}
                                                title="Delete Product"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg>
                                            </button>
                                            {/* View */}
                                            <Link
                                                to={`/product/${p._id}`}
                                                className={styles.viewBtn}
                                                title="View Product"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                                            </Link>
                                        </div>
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

export default AdminProducts;
