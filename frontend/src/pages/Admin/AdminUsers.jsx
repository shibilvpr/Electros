import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { toggleUserBlock, deleteUser } from "../../services/authService";
import { AuthContext } from "../../context/AuthContext";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import styles from "./AdminOrders.module.css";

const AdminUsers = () => {
    const { user: currentUser, isAdmin } = useContext(AuthContext);
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const { data } = await api.get("/auth/users");
            if (data.success) {
                setUsers(data.users);
            }
        } catch (err) {
            console.error("Error fetching users:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!isAdmin) {
            navigate("/");
            return;
        }
        fetchUsers();
    }, [isAdmin]);

    const handleRoleChange = async (userId, newRole) => {
        try {
            setUpdatingId(userId);
            const { data } = await api.put(`/auth/users/${userId}/role`, { role: newRole });
            if (data.success) {
                fetchUsers();
            }
        } catch (err) {
            alert(err.response?.data?.message || "Failed to update user role.");
        } finally {
            setUpdatingId(null);
        }
    };

    const handleToggleBlock = async (targetUser) => {
        const actionText = targetUser.isBlocked ? "unblock" : "block";
        if (!window.confirm(`Are you sure you want to ${actionText} "${targetUser.name}"?`)) {
            return;
        }

        try {
            setUpdatingId(targetUser._id);
            const data = await toggleUserBlock(targetUser._id);
            if (data.success) {
                fetchUsers();
            }
        } catch (err) {
            alert(err.response?.data?.message || `Failed to ${actionText} user.`);
        } finally {
            setUpdatingId(null);
        }
    };

    const handleDeleteUser = async (targetUser) => {
        if (
            !window.confirm(
                `Are you sure you want to permanently DELETE user "${targetUser.name}" (${targetUser.email})?\nThis action CANNOT be undone.`
            )
        ) {
            return;
        }

        try {
            setUpdatingId(targetUser._id);
            const data = await deleteUser(targetUser._id);
            if (data.success) {
                fetchUsers();
            }
        } catch (err) {
            alert(err.response?.data?.message || "Failed to delete user.");
        } finally {
            setUpdatingId(null);
        }
    };

    if (!isAdmin) return null;

    return (
        <AdminLayout>
            <h1 className={styles.title}>Registered Users ({users.length})</h1>

            <div className={styles.tableCard}>
                {loading ? (
                    <p>Loading user list...</p>
                ) : (
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>User ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Role Action</th>
                                <th>Actions</th>
                                <th>Joined Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u) => {
                                const isSuperAdmin = u.email === "shibilvpr@gmail.com";
                                const isSelf = currentUser && currentUser._id === u._id;
                                const isProtected = isSuperAdmin || isSelf;

                                return (
                                    <tr key={u._id}>
                                        <td style={{ fontWeight: "700" }}>#{u._id.slice(-8)}</td>
                                        <td style={{ fontWeight: "700" }}>{u.name}</td>
                                        <td>{u.email}</td>
                                        <td>
                                            <span
                                                style={{
                                                    padding: "0.25rem 0.6rem",
                                                    borderRadius: "6px",
                                                    fontSize: "0.75rem",
                                                    fontWeight: "700",
                                                    backgroundColor: u.role === "admin" ? "#eff6ff" : "#f1f5f9",
                                                    color: u.role === "admin" ? "#2563eb" : "#475569",
                                                    textTransform: "uppercase",
                                                }}
                                            >
                                                {u.role}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={u.isBlocked ? styles.badgeBlocked : styles.badgeActive}>
                                                {u.isBlocked ? "Blocked" : "Active"}
                                            </span>
                                        </td>
                                        <td>
                                            {isSuperAdmin ? (
                                                <span style={{ fontSize: "0.8rem", color: "#16a34a", fontWeight: "700" }}>
                                                    🔒 Permanent Admin
                                                </span>
                                            ) : (
                                                <select
                                                    className={styles.statusSelect}
                                                    value={u.role}
                                                    disabled={updatingId === u._id}
                                                    onChange={(e) => handleRoleChange(u._id, e.target.value)}
                                                >
                                                    <option value="user">User</option>
                                                    <option value="admin">Admin</option>
                                                </select>
                                            )}
                                        </td>
                                        <td>
                                            {isProtected ? (
                                                <span style={{ fontSize: "0.8rem", color: "#94a3b8", fontWeight: "600" }}>
                                                    {isSuperAdmin ? "🔒 Protected" : "👤 Current Admin"}
                                                </span>
                                            ) : (
                                                <div className={styles.actionBtnGroup}>
                                                    <button
                                                        className={u.isBlocked ? styles.unblockBtn : styles.blockBtn}
                                                        disabled={updatingId === u._id}
                                                        onClick={() => handleToggleBlock(u)}
                                                    >
                                                        {u.isBlocked ? "Unblock" : "Block"}
                                                    </button>
                                                    <button
                                                        className={styles.deleteBtn}
                                                        disabled={updatingId === u._id}
                                                        onClick={() => handleDeleteUser(u)}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                        <td style={{ fontSize: "0.85rem", color: "#64748b" }}>
                                            {new Date(u.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminUsers;
