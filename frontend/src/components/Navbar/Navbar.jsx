import { useState, useEffect, useRef, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { CartContext } from "../../context/CartContext";
import {
    FiSearch,
    FiBell,
    FiHeart,
    FiShoppingBag,
    FiUser,
    FiX,
    FiMenu,
    FiLogOut,
    FiPackage,
    FiSliders,
} from "react-icons/fi";
import styles from "./Navbar.module.css";

// ── TECHIO Brand Logo with White 'T' & Gold Orbital Swoosh ─────────
const TechioLogoIcon = () => (
    <svg
        width="36"
        height="32"
        viewBox="0 0 38 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.techioIconSvg}
        aria-hidden="true"
    >
        <defs>
            <linearGradient id="orbitGoldGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C5A059" />
                <stop offset="35%" stopColor="#F5DF97" />
                <stop offset="70%" stopColor="#C5A059" />
                <stop offset="100%" stopColor="#8E6A21" />
            </linearGradient>
        </defs>

        {/* Back arc of the golden orbital swoosh (behind the T stem) */}
        <path
            d="M 11 11 C 15 5, 27 3, 33 8 C 37 11, 35 17, 28 22"
            stroke="url(#orbitGoldGrad)"
            strokeWidth="2.8"
            strokeLinecap="round"
        />

        {/* Crisp Solid White Letter 'T' */}
        <path
            d="M 4 6 L 32 6 L 32 12.5 L 21.5 12.5 L 21.5 30 L 14.5 30 L 14.5 12.5 L 4 12.5 Z"
            fill="#FFFFFF"
        />

        {/* Front arc of the golden orbital swoosh (across the front of the T stem) */}
        <path
            d="M 28 22 C 23 26, 15 30, 8 27 C 3 24, 4 18, 11 11"
            stroke="url(#orbitGoldGrad)"
            strokeWidth="2.8"
            strokeLinecap="round"
        />
    </svg>
);

const popularSearchCategories = [
    { label: "Mobiles", query: "Mobiles" },
    { label: "Laptops", query: "Laptops" },
    { label: "Televisions", query: "Televisions" },
    { label: "Refrigerators", query: "Refrigerators" },
    { label: "Washing Machines", query: "Washing Machines" },
    { label: "Air Conditioners", query: "Air Conditioners" },
    { label: "Kitchen Tech", query: "Kitchen Appliances" },
    { label: "Headphones", query: "Headphones" },
    { label: "Smartwatches", query: "Smartwatches" },
];

const mockNotifications = [
    {
        id: 1,
        title: "Welcome to TECHIO",
        desc: "Explore next-generation 3D smart electronics & connected living.",
        time: "Just now",
        unread: true,
    },
    {
        id: 2,
        title: "5-Star Inverter Appliance Drops",
        desc: "Exclusive energy-efficient refrigeration & cooling units now in stock.",
        time: "2 hrs ago",
        unread: true,
    },
    {
        id: 3,
        title: "Complimentary Express Delivery",
        desc: "Zero-contact white-glove shipping on all flagship workstation orders.",
        time: "1 day ago",
        unread: false,
    },
];

const Navbar = () => {
    const [keyword, setKeyword] = useState("");
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [notifications, setNotifications] = useState(mockNotifications);

    const { user, isAdmin, logout } = useContext(AuthContext);
    const { totalItems } = useContext(CartContext);
    const navigate = useNavigate();
    const location = useLocation();

    const searchInputRef = useRef(null);
    const notifRef = useRef(null);
    const userMenuRef = useRef(null);

    // Track scroll for subtle glass blur when moving down the page
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 25) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Focus input when search modal opens
    useEffect(() => {
        if (isSearchOpen && searchInputRef.current) {
            setTimeout(() => {
                searchInputRef.current?.focus();
            }, 100);
        }
    }, [isSearchOpen]);

    // Handle ESC key to close overlays
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setIsSearchOpen(false);
                setIsNotifOpen(false);
                setIsUserMenuOpen(false);
                setIsMobileMenuOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    // Click outside to close popovers
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (notifRef.current && !notifRef.current.contains(e.target)) {
                setIsNotifOpen(false);
            }
            if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
                setIsUserMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        const trimmed = keyword.trim();
        setIsSearchOpen(false);
        if (trimmed) {
            navigate(`/products?keyword=${encodeURIComponent(trimmed)}`);
        } else {
            navigate("/products");
        }
    };

    const handleCategoryClick = (categoryQuery) => {
        setIsSearchOpen(false);
        navigate(`/products?category=${encodeURIComponent(categoryQuery)}`);
    };

    const markAllNotificationsRead = () => {
        setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    };

    const unreadCount = notifications.filter((n) => n.unread).length;
    const isHomePage = location.pathname === "/";

    // Center Navigation Items: Home, Products, About, Contact
    const navLinks = [
        { label: "Home", path: "/", active: location.pathname === "/" },
        { label: "Products", path: "/products", active: location.pathname === "/products" },
        { label: "About", path: "/about", active: location.pathname === "/about" },
        { label: "Contact", path: "/#footer", active: false },
    ];

    const handleNavLinkClick = (e, path) => {
        setIsMobileMenuOpen(false);
        if (path.startsWith("/#")) {
            const targetId = path.replace("/#", "");
            const elOnCurrentPage = document.getElementById(targetId);
            if (elOnCurrentPage) {
                e.preventDefault();
                elOnCurrentPage.scrollIntoView({ behavior: "smooth" });
                return;
            }
            if (location.pathname !== "/") {
                navigate("/");
                setTimeout(() => {
                    const el = document.getElementById(targetId);
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 300);
            }
        }
    };

    return (
        <>
            <header className={`${styles.header} ${!isHomePage || isScrolled ? styles.headerScrolled : ""}`}>
                <div className={styles.navbarInner}>
                    {/* ── LEFT: TECHIO Brand Logo (White T, Gold Ring, White TECH, Gold IO) ── */}
                    <div className={styles.logoCol}>
                        <Link to="/" className={styles.brandLink} aria-label="TECHIO Home">
                            <TechioLogoIcon />
                            <div className={styles.brandDivider} aria-hidden="true"></div>
                            <div className={styles.brandText}>
                                <span className={styles.brandTech}>TECH</span>
                                <span className={styles.brandIo}>IO</span>
                            </div>
                        </Link>
                    </div>

                    {/* ── CENTER: Clean Navigation Links (Home, About, Services, Portfolio, Contact) ── */}
                    <nav className={styles.centerNav} aria-label="Main Navigation">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                to={link.path}
                                onClick={(e) => handleNavLinkClick(e, link.path)}
                                className={`${styles.navLink} ${link.active ? styles.activeNavLink : ""}`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* ── RIGHT: Clean Action Icons (Search, Bell, Heart, Cart, User) ── */}
                    <div className={styles.rightActionIcons}>
                        {/* 1. Search Icon */}
                        <button
                            type="button"
                            onClick={() => setIsSearchOpen(true)}
                            className={styles.iconBtn}
                            title="Search products"
                            aria-label="Search products"
                        >
                            <FiSearch size={20} />
                        </button>

                        {/* 2. Notification Bell */}
                        <div className={styles.iconContainer} ref={notifRef}>
                            <button
                                type="button"
                                onClick={() => setIsNotifOpen((prev) => !prev)}
                                className={styles.iconBtn}
                                title="Notifications"
                                aria-label="Notifications"
                            >
                                <FiBell size={20} />
                                {unreadCount > 0 && <span className={styles.notifDot}></span>}
                            </button>

                            {/* Notifications Popover Dropdown */}
                            {isNotifOpen && (
                                <div className={styles.notifDropdown}>
                                    <div className={styles.dropdownHeader}>
                                        <div className={styles.dropdownTitleGroup}>
                                            <span className={styles.dropdownTitle}>Notifications</span>
                                            {unreadCount > 0 && (
                                                <span className={styles.unreadBadge}>{unreadCount} new</span>
                                            )}
                                        </div>
                                        {unreadCount > 0 && (
                                            <button
                                                type="button"
                                                onClick={markAllNotificationsRead}
                                                className={styles.markReadBtn}
                                            >
                                                Mark read
                                            </button>
                                        )}
                                    </div>
                                    <div className={styles.notifList}>
                                        {notifications.map((n) => (
                                            <div
                                                key={n.id}
                                                className={`${styles.notifItem} ${n.unread ? styles.notifUnread : ""}`}
                                            >
                                                <div className={styles.notifItemHeader}>
                                                    <span className={styles.notifItemTitle}>{n.title}</span>
                                                    <span className={styles.notifTime}>{n.time}</span>
                                                </div>
                                                <p className={styles.notifDesc}>{n.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* 3. Wishlist / Heart Icon */}
                        <Link
                            to="/profile"
                            className={styles.iconBtn}
                            title="Wishlist & Saved Items"
                            aria-label="Wishlist"
                        >
                            <FiHeart size={20} />
                        </Link>

                        {/* 4. Shopping Bag / Cart Icon */}
                        <Link
                            to="/cart"
                            className={styles.cartIconBtn}
                            title="Shopping Cart"
                            aria-label="Shopping Cart"
                        >
                            <FiShoppingBag size={20} />
                            {totalItems > 0 && (
                                <span className={styles.cartBadge}>{totalItems}</span>
                            )}
                        </Link>

                        {/* 5. User / Profile Icon */}
                        <div className={styles.iconContainer} ref={userMenuRef}>
                            {user ? (
                                <button
                                    type="button"
                                    onClick={() => setIsUserMenuOpen((prev) => !prev)}
                                    className={`${styles.iconBtn} ${isUserMenuOpen ? styles.activeUserIcon : ""}`}
                                    title={user.name || "My Account"}
                                    aria-label="User Account"
                                >
                                    <FiUser size={20} />
                                </button>
                            ) : (
                                <Link
                                    to="/login"
                                    className={styles.iconBtn}
                                    title="Sign In / Register"
                                    aria-label="Sign In"
                                >
                                    <FiUser size={20} />
                                </Link>
                            )}

                            {/* User Account Popover Dropdown */}
                            {isUserMenuOpen && user && (
                                <div className={styles.userDropdown}>
                                    <div className={styles.userProfileInfo}>
                                        <div className={styles.userName}>{user.name || "Customer"}</div>
                                        <div className={styles.userEmail}>{user.email}</div>
                                    </div>

                                    <div className={styles.userMenuLinks}>
                                        <Link
                                            to="/profile"
                                            onClick={() => setIsUserMenuOpen(false)}
                                            className={styles.userMenuItem}
                                        >
                                            <FiUser size={16} /> My Profile & Wishlist
                                        </Link>
                                        <Link
                                            to="/orders"
                                            onClick={() => setIsUserMenuOpen(false)}
                                            className={styles.userMenuItem}
                                        >
                                            <FiPackage size={16} /> My Orders
                                        </Link>
                                        {isAdmin && (
                                            <Link
                                                to="/admin"
                                                onClick={() => setIsUserMenuOpen(false)}
                                                className={styles.userMenuItemAdmin}
                                            >
                                                <FiSliders size={16} /> Admin Portal
                                            </Link>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setIsUserMenuOpen(false);
                                                logout();
                                            }}
                                            className={styles.userMenuLogout}
                                        >
                                            <FiLogOut size={16} /> Sign Out
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Mobile Hamburger Toggle */}
                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                            className={styles.mobileMenuToggle}
                            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                        >
                            {isMobileMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
                        </button>
                    </div>
                </div>

                {/* ── MOBILE SLIDE-DOWN NAVIGATION DRAWER ── */}
                {isMobileMenuOpen && (
                    <div className={styles.mobileNavDrawer}>
                        <nav className={styles.mobileNavList}>
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    to={link.path}
                                    onClick={(e) => handleNavLinkClick(e, link.path)}
                                    className={`${styles.mobileNavLink} ${link.active ? styles.mobileActiveLink : ""}`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                )}
            </header>

            {/* ── EXPANDABLE LUXURY SEARCH OVERLAY MODAL ── */}
            {isSearchOpen && (
                <div
                    className={styles.searchBackdrop}
                    onClick={() => setIsSearchOpen(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Search TECHIO Catalog"
                >
                    <div
                        className={styles.searchModalCard}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Search Input Row */}
                        <form onSubmit={handleSearchSubmit} className={styles.searchModalForm}>
                            <FiSearch className={styles.modalSearchIcon} size={22} />
                            <input
                                ref={searchInputRef}
                                type="text"
                                className={styles.modalSearchInput}
                                placeholder="Search premium tech, laptops, appliances, audio..."
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                            />
                            {keyword && (
                                <button
                                    type="button"
                                    onClick={() => setKeyword("")}
                                    className={styles.modalClearBtn}
                                    title="Clear search"
                                >
                                    <FiX size={18} />
                                </button>
                            )}
                            <button type="submit" className={styles.modalSubmitBtn}>
                                Search
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsSearchOpen(false)}
                                className={styles.modalCloseBtn}
                                title="Close search (Esc)"
                            >
                                <FiX size={20} />
                            </button>
                        </form>

                        {/* Quick Category Chips */}
                        <div className={styles.searchQuickLinks}>
                            <span className={styles.quickLabel}>Popular Categories:</span>
                            <div className={styles.categoryChips}>
                                {popularSearchCategories.map((cat) => (
                                    <button
                                        key={cat.label}
                                        type="button"
                                        onClick={() => handleCategoryClick(cat.query)}
                                        className={styles.categoryChip}
                                    >
                                        {cat.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
