import { useState, useEffect, useContext, useRef } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import ProductCard from "../../components/ProductCard/ProductCard";
import { getAllProducts } from "../../services/productService";
import { getMyOrders } from "../../services/orderService";
import {
    FiSettings,
    FiChevronRight,
    FiMail,
    FiShoppingCart,
    FiHeart,
    FiMapPin,
    FiUser,
    FiPackage,
    FiShield,
    FiHeadphones,
    FiCamera,
    FiLogOut,
    FiEdit3,
    FiPlus,
    FiTrash2,
    FiCheck,
    FiSliders,
} from "react-icons/fi";
import styles from "./Profile.module.css";

// Scalloped crimson verified checkmark badge matching reference UI
const VerifiedBadgeIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M12 2L14.4 4.1L17.6 3.7L18.8 6.7L21.7 8.1L21 11.2L22.5 14L20.3 16.4L20.4 19.6L17.4 20.6L15.7 23.3L12.6 22.4L9.7 23.8L7.6 21.3L4.4 20.9L3.9 17.8L1.5 15.7L2.8 12.8L1.9 9.7L4.5 7.9L5.2 4.8L8.4 4.5L10.6 2.1L12 2Z"
            fill="#D81E42"
        />
        <path
            d="M8.7 12.4L10.9 14.6L15.5 9.8"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

// Crown glyph for membership pill badge
const CrownIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 18h18v2H3v-2zm0-2l2-9 5 4 2-6 2 6 5-4 2 9H3z" />
    </svg>
);

const ACCOUNT_TABS = [
    { id: "profile", label: "Profile", Icon: FiUser },
    { id: "orders", label: "My Orders", Icon: FiPackage },
    { id: "wishlist", label: "Wishlist", Icon: FiHeart },
    { id: "addresses", label: "Addresses", Icon: FiMapPin },
    { id: "security", label: "Security", Icon: FiShield },
    { id: "support", label: "Support", Icon: FiHeadphones },
];

const loadStoredMeta = (userKey, fallbackName) => {
    try {
        const rawMeta = localStorage.getItem(`electros_profile_meta_${userKey}`);
        const parsed = rawMeta ? JSON.parse(rawMeta) : {};
        return {
            displayName: parsed.displayName || fallbackName || "",
            phone: parsed.phone || "+91 98765 43210",
            location: parsed.location || "Perinthalmanna",
        };
    } catch {
        return {
            displayName: fallbackName || "",
            phone: "+91 98765 43210",
            location: "Perinthalmanna",
        };
    }
};

const loadStoredAddresses = (userKey) => {
    try {
        const rawAddresses = localStorage.getItem(`electros_addresses_${userKey}`);
        if (rawAddresses) return JSON.parse(rawAddresses);
    } catch {
        // fallback below
    }
    return [
        {
            id: "default-1",
            label: "Home",
            line: "TECHIO Heights, Bypass Road",
            city: "Perinthalmanna",
            pincode: "679322",
            isDefault: true,
        },
    ];
};

const Profile = () => {
    const { user, logout, isAdmin } = useContext(AuthContext);
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const fileInputRef = useRef(null);

    const tabParam = searchParams.get("tab") || "profile";
    const activeTab = ACCOUNT_TABS.some((t) => t.id === tabParam) ? tabParam : "profile";

    const [wishlistProducts, setWishlistProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // User-scoped persistent customization state (photo, editable profile fields, saved addresses)
    const userKey = user?._id || user?.email || "guest";
    const [avatarPhoto, setAvatarPhoto] = useState(
        () => localStorage.getItem(`electros_profile_photo_${userKey}`) || ""
    );
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [profileForm, setProfileForm] = useState(() =>
        loadStoredMeta(userKey, user?.name)
    );
    const [savedBannerMsg, setSavedBannerMsg] = useState("");

    const [addresses, setAddresses] = useState(() => loadStoredAddresses(userKey));
    const [newAddress, setNewAddress] = useState({
        label: "Home",
        line: "",
        city: "",
        pincode: "",
    });
    const [showAddressForm, setShowAddressForm] = useState(false);

    // Fetch live wishlist items & order history
    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }

        const fetchAccountData = async () => {
            try {
                setLoading(true);
                const [prodData, orderData] = await Promise.allSettled([
                    getAllProducts(),
                    getMyOrders(),
                ]);

                if (prodData.status === "fulfilled" && prodData.value?.success && prodData.value.products) {
                    const userWishlistIds = user.wishlist || [];
                    const matched = prodData.value.products.filter((p) =>
                        userWishlistIds.includes(p._id)
                    );
                    setWishlistProducts(matched);
                }

                if (orderData.status === "fulfilled" && orderData.value?.orders) {
                    setOrders(orderData.value.orders);
                } else if (orderData.status === "fulfilled" && Array.isArray(orderData.value)) {
                    setOrders(orderData.value);
                }
            } catch (err) {
                console.error("Failed to load account data:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchAccountData();
    }, [user, navigate]);

    const handleTabChange = (tabId) => {
        setSearchParams({ tab: tabId }, { replace: true });
    };

    const handlePhotoUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (ev) => {
            const img = new Image();
            img.onload = () => {
                // Downscale to crisp 360x360 JPEG before persisting in localStorage
                const canvas = document.createElement("canvas");
                const size = 360;
                canvas.width = size;
                canvas.height = size;
                const ctx = canvas.getContext("2d");
                const minSide = Math.min(img.width, img.height);
                const sx = (img.width - minSide) / 2;
                const sy = (img.height - minSide) / 2;
                ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
                const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
                setAvatarPhoto(dataUrl);
                try {
                    localStorage.setItem(`electros_profile_photo_${userKey}`, dataUrl);
                } catch (storageErr) {
                    console.warn("Could not persist avatar photo locally:", storageErr);
                }
                setSavedBannerMsg("Profile photo updated.");
                setTimeout(() => setSavedBannerMsg(""), 2500);
            };
            img.src = ev.target?.result;
        };
        reader.readAsDataURL(file);
    };

    const handleSaveProfile = (e) => {
        e.preventDefault();
        try {
            localStorage.setItem(`electros_profile_meta_${userKey}`, JSON.stringify(profileForm));
        } catch (err) {
            console.warn("Profile meta save failed:", err);
        }
        setIsEditingProfile(false);
        setSavedBannerMsg("Profile details updated.");
        setTimeout(() => setSavedBannerMsg(""), 2500);
    };

    const handleAddAddress = (e) => {
        e.preventDefault();
        if (!newAddress.line.trim() || !newAddress.city.trim()) return;
        const created = {
            id: `addr-${Date.now()}`,
            label: newAddress.label || "Home",
            line: newAddress.line.trim(),
            city: newAddress.city.trim(),
            pincode: newAddress.pincode.trim() || "679322",
            isDefault: addresses.length === 0,
        };
        const nextList = [...addresses, created];
        setAddresses(nextList);
        localStorage.setItem(`electros_addresses_${userKey}`, JSON.stringify(nextList));
        setNewAddress({ label: "Home", line: "", city: "", pincode: "" });
        setShowAddressForm(false);
    };

    const handleSetDefaultAddress = (addr) => {
        const nextList = addresses.map((item) => ({
            ...item,
            isDefault: item.id === addr.id,
        }));
        setAddresses(nextList);
        localStorage.setItem(`electros_addresses_${userKey}`, JSON.stringify(nextList));
        const updatedMeta = { ...profileForm, location: addr.city };
        setProfileForm(updatedMeta);
        localStorage.setItem(`electros_profile_meta_${userKey}`, JSON.stringify(updatedMeta));
    };

    const handleDeleteAddress = (addrId) => {
        const nextList = addresses.filter((item) => item.id !== addrId);
        setAddresses(nextList);
        localStorage.setItem(`electros_addresses_${userKey}`, JSON.stringify(nextList));
    };

    if (!user) return null;

    const effectiveName = profileForm.displayName || user.name || "Customer";
    const membershipText = isAdmin ? "Admin • Premium Member" : "Premium Member";

    return (
        <div className={styles.pageShell}>
            <div className={styles.container}>
                {/* ── MAIN BLUSH-ELEVATED ACCOUNT HERO CARD ────────────── */}
                <section className={styles.accountCard} aria-label="My Account Overview">
                    {/* Header Row: Crimson Accent Bar + My Account + Account Settings Pill */}
                    <div className={styles.cardTopHeader}>
                        <div className={styles.cardHeadingGroup}>
                            <span className={styles.crimsonVerticalBar} aria-hidden="true" />
                            <h1 className={styles.cardHeading}>My Account</h1>
                        </div>

                        <div className={styles.topHeaderActions}>
                            {isAdmin && (
                                <Link to="/admin" className={styles.adminQuickPill}>
                                    <FiSliders size={14} />
                                    <span>Admin Dashboard</span>
                                    <FiChevronRight size={14} />
                                </Link>
                            )}
                            <button
                                type="button"
                                onClick={() => handleTabChange("security")}
                                className={styles.settingsPillBtn}
                            >
                                <FiSettings size={15} />
                                <span>Account Settings</span>
                                <FiChevronRight size={15} />
                            </button>
                        </div>
                    </div>

                    {savedBannerMsg && (
                        <div className={styles.savedToast} role="status">
                            <FiCheck size={15} />
                            <span>{savedBannerMsg}</span>
                        </div>
                    )}

                    {/* Profile Hero Main Grid */}
                    <div className={styles.profileHeroRow}>
                        {/* Column 1: Circular Photo Avatar with Red Camera Floating Button */}
                        <div className={styles.avatarColumn}>
                            <div className={styles.avatarRingOuter}>
                                <div className={styles.avatarInnerCircle}>
                                    {avatarPhoto ? (
                                        <img
                                            src={avatarPhoto}
                                            alt={effectiveName}
                                            className={styles.avatarPhotoImg}
                                        />
                                    ) : (
                                        <span className={styles.avatarInitialText}>
                                            {effectiveName.charAt(0).toUpperCase()}
                                        </span>
                                    )}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className={styles.avatarCameraBadge}
                                    title="Change profile photo"
                                    aria-label="Change profile photo"
                                >
                                    <FiCamera size={16} />
                                </button>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handlePhotoUpload}
                                    className={styles.hiddenFileInput}
                                />
                            </div>
                        </div>

                        {/* Column 2: Name + Verified Badge + Email + Membership Pill + 3-Stat Bar */}
                        <div className={styles.identityColumn}>
                            <div className={styles.nameVerifiedRow}>
                                <h2 className={styles.profileName}>{effectiveName}</h2>
                                <span title="Verified Account">
                                    <VerifiedBadgeIcon />
                                </span>
                            </div>

                            <div className={styles.emailRow}>
                                <FiMail size={15} className={styles.emailIcon} />
                                <span className={styles.profileEmail}>{user.email}</span>
                            </div>

                            <div className={styles.memberBadgeRow}>
                                <span className={styles.memberPillBadge}>
                                    <CrownIcon />
                                    <span>{membershipText}</span>
                                </span>
                            </div>

                            {/* 3-Column Metrics Bar */}
                            <div className={styles.statsStrip}>
                                <button
                                    type="button"
                                    onClick={() => handleTabChange("orders")}
                                    className={styles.statBlock}
                                >
                                    <FiShoppingCart size={18} className={styles.statIcon} />
                                    <strong className={styles.statNumber}>{orders.length}</strong>
                                    <span className={styles.statCaption}>Total Orders</span>
                                </button>

                                <div className={styles.statDivider} aria-hidden="true" />

                                <button
                                    type="button"
                                    onClick={() => handleTabChange("wishlist")}
                                    className={styles.statBlock}
                                >
                                    <FiHeart size={18} className={styles.statIcon} />
                                    <strong className={styles.statNumber}>{wishlistProducts.length}</strong>
                                    <span className={styles.statCaption}>Wishlist</span>
                                </button>

                                <div className={styles.statDivider} aria-hidden="true" />

                                <button
                                    type="button"
                                    onClick={() => handleTabChange("addresses")}
                                    className={styles.statBlock}
                                >
                                    <FiMapPin size={18} className={styles.statIcon} />
                                    <strong className={styles.statLocationValue}>
                                        {profileForm.location}
                                    </strong>
                                    <span className={styles.statCaption}>Location</span>
                                </button>
                            </div>
                        </div>

                        {/* Column 3: Vertical Stack of 3 Action Pill Buttons */}
                        <div className={styles.verticalDividerCol} aria-hidden="true" />

                        <div className={styles.actionsColumn}>
                            <button
                                type="button"
                                onClick={() => {
                                    handleTabChange("profile");
                                    setIsEditingProfile((prev) => !prev);
                                }}
                                className={styles.primaryActionBtn}
                            >
                                <span className={styles.btnIconLabel}>
                                    <FiEdit3 size={16} />
                                    <span>Edit Profile</span>
                                </span>
                                <FiChevronRight size={16} />
                            </button>

                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className={styles.outlineActionBtn}
                            >
                                <FiCamera size={16} />
                                <span>Change Photo</span>
                            </button>

                            <button
                                type="button"
                                onClick={logout}
                                className={styles.softLogoutBtn}
                            >
                                <FiLogOut size={16} />
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>

                    {/* Floating Bottom 6-Tab Bar */}
                    <nav className={styles.tabsDock} aria-label="Account sections">
                        {ACCOUNT_TABS.map(({ id, label, Icon }, index) => {
                            const isActive = activeTab === id;
                            return (
                                <button
                                    key={id}
                                    type="button"
                                    onClick={() => handleTabChange(id)}
                                    className={`${styles.tabItemBtn} ${isActive ? styles.tabItemActive : ""} ${index > 0 ? styles.tabItemWithDivider : ""}`}
                                    aria-current={isActive ? "page" : undefined}
                                >
                                    <Icon size={18} className={styles.tabIcon} />
                                    <span className={styles.tabLabel}>{label}</span>
                                </button>
                            );
                        })}
                    </nav>
                </section>

                {/* ── DYNAMIC TAB WORKSPACE BELOW ACCOUNT CARD ─────────── */}
                <section className={styles.tabWorkspace}>
                    {activeTab === "profile" && (
                        <div className={styles.profileTabStack}>
                            {isEditingProfile && (
                                <form onSubmit={handleSaveProfile} className={styles.panelCard}>
                                    <div className={styles.panelHeader}>
                                        <h3 className={styles.panelTitle}>Edit Profile Details</h3>
                                        <button
                                            type="button"
                                            onClick={() => setIsEditingProfile(false)}
                                            className={styles.cancelInlineBtn}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                    <div className={styles.formGrid}>
                                        <label className={styles.fieldLabel}>
                                            Display Name
                                            <input
                                                type="text"
                                                value={profileForm.displayName}
                                                onChange={(e) =>
                                                    setProfileForm((p) => ({
                                                        ...p,
                                                        displayName: e.target.value,
                                                    }))
                                                }
                                                className={styles.textInput}
                                                required
                                            />
                                        </label>
                                        <label className={styles.fieldLabel}>
                                            Phone Number
                                            <input
                                                type="text"
                                                value={profileForm.phone}
                                                onChange={(e) =>
                                                    setProfileForm((p) => ({
                                                        ...p,
                                                        phone: e.target.value,
                                                    }))
                                                }
                                                className={styles.textInput}
                                            />
                                        </label>
                                        <label className={styles.fieldLabel}>
                                            City / Location
                                            <input
                                                type="text"
                                                value={profileForm.location}
                                                onChange={(e) =>
                                                    setProfileForm((p) => ({
                                                        ...p,
                                                        location: e.target.value,
                                                    }))
                                                }
                                                className={styles.textInput}
                                            />
                                        </label>
                                    </div>
                                    <div className={styles.formFooterActions}>
                                        <button type="submit" className={styles.saveCrimsonBtn}>
                                            Save Changes
                                        </button>
                                    </div>
                                </form>
                            )}

                            {/* Overview Summary Card */}
                            <div className={styles.panelCard}>
                                <div className={styles.panelHeader}>
                                    <h3 className={styles.panelTitle}>Account Information</h3>
                                    {!isEditingProfile && (
                                        <button
                                            type="button"
                                            onClick={() => setIsEditingProfile(true)}
                                            className={styles.editTextBtn}
                                        >
                                            <FiEdit3 size={14} /> Edit Details
                                        </button>
                                    )}
                                </div>
                                <div className={styles.infoGrid}>
                                    <div className={styles.infoTile}>
                                        <span className={styles.infoLabel}>Full Name</span>
                                        <span className={styles.infoValue}>{effectiveName}</span>
                                    </div>
                                    <div className={styles.infoTile}>
                                        <span className={styles.infoLabel}>Email Address</span>
                                        <span className={styles.infoValue}>{user.email}</span>
                                    </div>
                                    <div className={styles.infoTile}>
                                        <span className={styles.infoLabel}>Phone Number</span>
                                        <span className={styles.infoValue}>{profileForm.phone}</span>
                                    </div>
                                    <div className={styles.infoTile}>
                                        <span className={styles.infoLabel}>Primary Location</span>
                                        <span className={styles.infoValue}>{profileForm.location}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Wishlist Preview on Profile Tab */}
                            <div className={styles.panelCard}>
                                <div className={styles.panelHeader}>
                                    <h3 className={styles.panelTitle}>
                                        Saved in Wishlist ({wishlistProducts.length})
                                    </h3>
                                    <Link to="/products" className={styles.viewAllLink}>
                                        Explore Catalog →
                                    </Link>
                                </div>
                                {loading ? (
                                    <p className={styles.mutedMessage}>Loading wishlist items...</p>
                                ) : wishlistProducts.length === 0 ? (
                                    <div className={styles.emptyBox}>
                                        <p className={styles.mutedMessage}>
                                            You haven't added any products to your wishlist yet.
                                        </p>
                                    </div>
                                ) : (
                                    <div className={styles.productGrid}>
                                        {wishlistProducts.map((product) => (
                                            <ProductCard key={product._id} product={product} />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === "orders" && (
                        <div className={styles.panelCard}>
                            <div className={styles.panelHeader}>
                                <h3 className={styles.panelTitle}>My Orders ({orders.length})</h3>
                                <Link to="/orders" className={styles.viewAllLink}>
                                    Full Order History →
                                </Link>
                            </div>
                            {loading ? (
                                <p className={styles.mutedMessage}>Loading orders...</p>
                            ) : orders.length === 0 ? (
                                <div className={styles.emptyBox}>
                                    <p className={styles.mutedMessage}>
                                        You haven't placed any orders yet.
                                    </p>
                                    <Link to="/products" className={styles.saveCrimsonBtn}>
                                        Browse Smart Electronics
                                    </Link>
                                </div>
                            ) : (
                                <div className={styles.ordersList}>
                                    {orders.map((order) => (
                                        <div key={order._id} className={styles.orderRowCard}>
                                            <div>
                                                <div className={styles.orderIdText}>
                                                    Order #{order._id.slice(-8).toUpperCase()}
                                                </div>
                                                <div className={styles.orderMetaText}>
                                                    {new Date(order.createdAt).toLocaleDateString()} •{" "}
                                                    {order.orderItems?.length || 0} item(s)
                                                </div>
                                            </div>
                                            <div className={styles.orderRightSide}>
                                                <span className={styles.orderStatusBadge}>
                                                    {order.status || "Processing"}
                                                </span>
                                                <strong className={styles.orderTotalText}>
                                                    ₹{Number(order.totalPrice || 0).toLocaleString("en-IN")}
                                                </strong>
                                                <Link
                                                    to={`/orders/${order._id}`}
                                                    className={styles.orderDetailLink}
                                                >
                                                    Details →
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === "wishlist" && (
                        <div className={styles.panelCard}>
                            <div className={styles.panelHeader}>
                                <h3 className={styles.panelTitle}>
                                    My Wishlist ({wishlistProducts.length})
                                </h3>
                                <Link to="/products" className={styles.viewAllLink}>
                                    Continue Shopping →
                                </Link>
                            </div>
                            {loading ? (
                                <p className={styles.mutedMessage}>Loading wishlist items...</p>
                            ) : wishlistProducts.length === 0 ? (
                                <div className={styles.emptyBox}>
                                    <p className={styles.mutedMessage}>
                                        Your wishlist is currently empty. Save your favorite TECHIO products here.
                                    </p>
                                    <Link to="/products" className={styles.saveCrimsonBtn}>
                                        Discover Products
                                    </Link>
                                </div>
                            ) : (
                                <div className={styles.productGrid}>
                                    {wishlistProducts.map((product) => (
                                        <ProductCard key={product._id} product={product} />
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === "addresses" && (
                        <div className={styles.panelCard}>
                            <div className={styles.panelHeader}>
                                <h3 className={styles.panelTitle}>Saved Delivery Addresses</h3>
                                <button
                                    type="button"
                                    onClick={() => setShowAddressForm((p) => !p)}
                                    className={styles.editTextBtn}
                                >
                                    <FiPlus size={15} /> Add Address
                                </button>
                            </div>

                            {showAddressForm && (
                                <form onSubmit={handleAddAddress} className={styles.addressFormBox}>
                                    <div className={styles.formGrid}>
                                        <label className={styles.fieldLabel}>
                                            Label (Home / Office)
                                            <input
                                                type="text"
                                                value={newAddress.label}
                                                onChange={(e) =>
                                                    setNewAddress((a) => ({ ...a, label: e.target.value }))
                                                }
                                                className={styles.textInput}
                                            />
                                        </label>
                                        <label className={styles.fieldLabel}>
                                            Street / Building Address
                                            <input
                                                type="text"
                                                placeholder="House / Flat / Street"
                                                value={newAddress.line}
                                                onChange={(e) =>
                                                    setNewAddress((a) => ({ ...a, line: e.target.value }))
                                                }
                                                className={styles.textInput}
                                                required
                                            />
                                        </label>
                                        <label className={styles.fieldLabel}>
                                            City
                                            <input
                                                type="text"
                                                placeholder="City"
                                                value={newAddress.city}
                                                onChange={(e) =>
                                                    setNewAddress((a) => ({ ...a, city: e.target.value }))
                                                }
                                                className={styles.textInput}
                                                required
                                            />
                                        </label>
                                        <label className={styles.fieldLabel}>
                                            Postal Code
                                            <input
                                                type="text"
                                                placeholder="Postal Code"
                                                value={newAddress.pincode}
                                                onChange={(e) =>
                                                    setNewAddress((a) => ({ ...a, pincode: e.target.value }))
                                                }
                                                className={styles.textInput}
                                            />
                                        </label>
                                    </div>
                                    <div className={styles.formFooterActions}>
                                        <button type="submit" className={styles.saveCrimsonBtn}>
                                            Save Address
                                        </button>
                                    </div>
                                </form>
                            )}

                            <div className={styles.addressListGrid}>
                                {addresses.map((addr) => (
                                    <div
                                        key={addr.id}
                                        className={`${styles.addressCard} ${addr.isDefault ? styles.addressCardDefault : ""}`}
                                    >
                                        <div className={styles.addressTopRow}>
                                            <span className={styles.addressLabelPill}>{addr.label}</span>
                                            {addr.isDefault && (
                                                <span className={styles.defaultTag}>Default</span>
                                            )}
                                        </div>
                                        <p className={styles.addressLine}>{addr.line}</p>
                                        <p className={styles.addressCity}>
                                            {addr.city} - {addr.pincode}
                                        </p>
                                        <div className={styles.addressActions}>
                                            {!addr.isDefault && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleSetDefaultAddress(addr)}
                                                    className={styles.setDefaultBtn}
                                                >
                                                    Set Default Location
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteAddress(addr.id)}
                                                className={styles.deleteAddrBtn}
                                                aria-label="Remove address"
                                            >
                                                <FiTrash2 size={14} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === "security" && (
                        <div className={styles.panelCard}>
                            <div className={styles.panelHeader}>
                                <h3 className={styles.panelTitle}>Account Security & Preferences</h3>
                            </div>
                            <div className={styles.securityGrid}>
                                <div className={styles.securityItem}>
                                    <div>
                                        <h4 className={styles.securityTitle}>Email Verification</h4>
                                        <p className={styles.securityDesc}>
                                            Your email <strong>{user.email}</strong> is verified via OTP authentication.
                                        </p>
                                    </div>
                                    <span className={styles.verifiedTag}>Verified</span>
                                </div>
                                <div className={styles.securityItem}>
                                    <div>
                                        <h4 className={styles.securityTitle}>Account Role</h4>
                                        <p className={styles.securityDesc}>
                                            Signed in as <strong>{user.role?.toUpperCase() || "USER"}</strong>.
                                        </p>
                                    </div>
                                    {isAdmin && (
                                        <Link to="/admin" className={styles.orderDetailLink}>
                                            Open Admin Portal →
                                        </Link>
                                    )}
                                </div>
                                <div className={styles.securityItem}>
                                    <div>
                                        <h4 className={styles.securityTitle}>Session Management</h4>
                                        <p className={styles.securityDesc}>
                                            Sign out safely from your active browser session anytime.
                                        </p>
                                    </div>
                                    <button type="button" onClick={logout} className={styles.softLogoutBtnSmall}>
                                        Sign Out
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "support" && (
                        <div className={styles.panelCard}>
                            <div className={styles.panelHeader}>
                                <h3 className={styles.panelTitle}>TECHIO Priority Customer Support</h3>
                                <Link to="/about" className={styles.viewAllLink}>
                                    About TECHIO →
                                </Link>
                            </div>
                            <div className={styles.supportGrid}>
                                <div className={styles.supportCard}>
                                    <FiHeadphones size={22} className={styles.statIcon} />
                                    <h4 className={styles.securityTitle}>Concierge Helpdesk</h4>
                                    <p className={styles.securityDesc}>
                                        Available Mon–Sat, 9:00 AM – 8:00 PM IST for installation, warranty, and appliance care.
                                    </p>
                                </div>
                                <div className={styles.supportCard}>
                                    <FiPackage size={22} className={styles.statIcon} />
                                    <h4 className={styles.securityTitle}>Order & Delivery Help</h4>
                                    <p className={styles.securityDesc}>
                                        Track live shipments or inspect past invoices directly from your Orders dashboard.
                                    </p>
                                    <Link to="/orders" className={styles.orderDetailLink}>
                                        Track My Orders →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default Profile;
