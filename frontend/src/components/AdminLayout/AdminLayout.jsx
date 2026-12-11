import AdminSidebar from "../AdminSidebar/AdminSidebar";
import styles from "./AdminLayout.module.css";

const AdminLayout = ({ children }) => {
    return (
        <div className={styles.adminContainer}>
            <AdminSidebar />
            <main className={styles.contentArea}>{children}</main>
        </div>
    );
};

export default AdminLayout;
