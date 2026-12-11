import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    FiMenu,
    FiX,
    FiChevronLeft,
    FiChevronRight,
    FiHome,
} from "react-icons/fi";
import styles from "./AdminSidebar.module.css";

const navItems = [
    {
        title: "Dashboard",
        path: "/admin",
        icon: "📊",
    },
    {
        title: "Manage Products",
        path: "/admin/products",
        icon: "📦",
    },
    {
        title: "Manage Categories",
        path: "/admin/categories",
        icon: "🏷️",
    },
    {
        title: "Manage Orders",
        path: "/admin/orders",
        icon: "🛍️",
    },
    {
        title: "Users",
        path: "/admin/users",
        icon: "👥",
    },
    {
        title: "Auth Promo Banners",
        path: "/admin/auth-promo",
        icon: "🎨",
    },
];

const AdminSidebar = () => {
    const location = useLocation();
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

    const isExactOrChild = (itemPath) => {
        if (itemPath === "/admin") {
            return location.pathname === "/admin";
        }
        return location.pathname.startsWith(itemPath);
    };

    const activeItem = navItems.find((item) => isExactOrChild(item.path)) || navItems[0];

    // Close mobile drawer on Escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setIsMobileDrawerOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    // Lock body scroll only while mobile drawer is open
    useEffect(() => {
        if (!isMobileDrawerOpen) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = prevOverflow;
        };
    }, [isMobileDrawerOpen]);

    return (
        <>
            {/* ── MOBILE / TABLET TOP ADMIN BAR (<= 900px) ───────────── */}
            <div className={styles.mobileHeaderBar}>
                <div className={styles.mobileBarLeft}>
                    <button
                        type="button"
                        onClick={() => setIsMobileDrawerOpen(true)}
                        className={styles.mobileMenuBtn}
                        aria-label="Open admin menu"
                        aria-expanded={isMobileDrawerOpen}
                    >
                        <FiMenu size={20} />
                    </button>
                    <div className={styles.mobileTitleGroup}>
                        <span className={styles.mobileBrand}>Electros Admin</span>
                        <span className={styles.mobileActiveBadge}>{activeItem.title}</span>
                    </div>
                </div>

                <Link to="/" className={styles.mobileStorePill} title="Back to Main Store">
                    <FiHome size={15} />
                    <span>Store</span>
                </Link>
            </div>

            {/* ── MOBILE BACKDROP SCRIM ──────────────────────────────── */}
            {isMobileDrawerOpen && (
                <div
                    className={styles.drawerBackdrop}
                    onClick={() => setIsMobileDrawerOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* ── RESPONSIVE SIDEBAR (STICKY DESKTOP + SLIDE DRAWER MOBILE) ── */}
            <aside
                className={`${styles.sidebar} ${isCollapsed ? styles.sidebarCollapsed : ""} ${
                    isMobileDrawerOpen ? styles.sidebarMobileOpen : ""
                }`}
                aria-label="Admin navigation"
            >
                <div className={styles.titleBox}>
                    <div className={styles.titleTextWrap}>
                        <h2 className={styles.sidebarTitle}>Electros Admin</h2>
                        <p className={styles.sidebarSubtitle}>Control Panel</p>
                    </div>

                    {/* Desktop Collapse Button */}
                    <button
                        type="button"
                        onClick={() => setIsCollapsed((prev) => !prev)}
                        className={styles.collapseToggleBtn}
                        title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                    >
                        {isCollapsed ? <FiChevronRight size={17} /> : <FiChevronLeft size={17} />}
                    </button>

                    {/* Mobile Close Button */}
                    <button
                        type="button"
                        onClick={() => setIsMobileDrawerOpen(false)}
                        className={styles.mobileCloseBtn}
                        aria-label="Close admin menu"
                    >
                        <FiX size={20} />
                    </button>
                </div>

                <nav className={styles.navList}>
                    {navItems.map((item) => {
                        const isActive = isExactOrChild(item.path);
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsMobileDrawerOpen(false)}
                                title={isCollapsed ? item.title : undefined}
                                className={`${styles.navItem} ${isActive ? styles.activeNavItem : ""}`}
                            >
                                <span className={styles.navIcon} aria-hidden="true">
                                    {item.icon}
                                </span>
                                <span className={styles.navLabel}>{item.title}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className={styles.backToStore}>
                    <Link
                        to="/"
                        onClick={() => setIsMobileDrawerOpen(false)}
                        title={isCollapsed ? "Back to Main Store" : undefined}
                        className={styles.storeLink}
                    >
                        <span aria-hidden="true">🏠</span>
                        <span className={styles.storeLabel}>Back to Main Store</span>
                    </Link>
                </div>
            </aside>
        </>
    );
};

export default AdminSidebar;
