import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} from "../../services/categoryService";
import { uploadProductImages } from "../../services/uploadService";
import { AuthContext } from "../../context/AuthContext";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import styles from "./AdminCategories.module.css";

const categoryPresets = [
    {
        name: "Mobiles",
        subtitle: "Flagship smartphones, 5G devices & flip phones",
        description: "Explore the latest Android & iOS smartphones with high-res cameras, OLED screens, and all-day battery life.",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Laptops",
        subtitle: "Ultrabooks, gaming rigs & creator workstations",
        description: "High-performance laptops equipped with cutting-edge processors, vivid Retina/OLED displays, and rapid SSDs.",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Computers",
        subtitle: "Custom desktop PCs, all-in-ones & monitors",
        description: "Powerful desktop computers, 4K gaming towers, and minimalist all-in-one workstations for home and office.",
        image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Televisions",
        subtitle: "4K OLED, QLED & Smart Google TVs",
        description: "Immersive cinematic 4K & 8K smart televisions featuring Dolby Vision, HDR10+, and high-fidelity soundbars.",
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Refrigerators",
        subtitle: "Double door, French door & smart inverter fridges",
        description: "Energy-efficient refrigerators with multi-air flow cooling, convertible compartments, and frost-free technology.",
        image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Washing Machines",
        subtitle: "Front load, top load & smart washer-dryers",
        description: "Advanced washing machines featuring inverter direct drive, steam hygiene wash, and 5-star BEE efficiency.",
        image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Air Conditioners",
        subtitle: "Split inverter, hot & cold, and smart Wi-Fi ACs",
        description: "Fast cooling inverter air conditioners with copper condenser coils, PM 2.5 filters, and silent operation.",
        image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Kitchen Appliances",
        subtitle: "Mixer grinders, air fryers & microwaves",
        description: "Premium 750W-1000W copper mixer grinders, digital air fryers, induction cooktops, and electric kettles.",
        image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Headphones",
        subtitle: "Active noise cancelling, studio & wireless audio",
        description: "High-resolution wireless over-ear headphones, gaming headsets, and studio monitors with spatial audio.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Smartwatches",
        subtitle: "AMOLED fitness trackers & GPS smart wearables",
        description: "Curved AMOLED smartwatches with continuous heart rate, SPO2 sensors, bluetooth calling, and waterproof builds.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Electronic Accessories",
        subtitle: "Fast GaN chargers, power banks & HDMI cables",
        description: "Essential cables, multi-port USB-C hubs, 65W GaN fast chargers, wireless charging pads, and protective sleeves.",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=900&auto=format&fit=crop&q=80",
    },
];

const AdminCategories = () => {
    const { isAdmin } = useContext(AuthContext);
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    // Modal states
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);

    // Form states
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [subtitle, setSubtitle] = useState("");
    const [image, setImage] = useState("");
    const [uploading, setUploading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState("");

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const data = await getAllCategories();
            if (data.success) {
                setCategories(data.categories);
            }
        } catch (err) {
            console.error("Error fetching categories:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!isAdmin) {
            navigate("/");
            return;
        }
        fetchCategories();
    }, [isAdmin]);

    const openAddModal = () => {
        setEditingId(null);
        setName("");
        setDescription("");
        setSubtitle("");
        setImage("");
        setFormError("");
        setIsModalOpen(true);
    };

    const openEditModal = (cat) => {
        setEditingId(cat._id);
        setName(cat.name);
        setDescription(cat.description || "");
        setSubtitle(cat.subtitle || "");
        setImage(cat.image || "");
        setFormError("");
        setIsModalOpen(true);
    };

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        try {
            setUploading(true);
            const formData = new FormData();
            formData.append("images", file);

            const res = await uploadProductImages(formData);
            if (res.success && res.images.length > 0) {
                setImage(res.images[0].url);
            }
        } catch (err) {
            alert("Failed to upload category image.");
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError("");

        if (!name || !image) {
            setFormError("Name and Image are required.");
            return;
        }

        try {
            setSubmitting(true);
            const payload = { name, description, subtitle, image };

            if (editingId) {
                const res = await updateCategory(editingId, payload);
                if (res.success) {
                    setIsModalOpen(false);
                    fetchCategories();
                }
            } else {
                const res = await createCategory(payload);
                if (res.success) {
                    setIsModalOpen(false);
                    fetchCategories();
                }
            }
        } catch (err) {
            setFormError(err.response?.data?.message || "Failed to save category.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id, name) => {
        if (window.confirm(`Are you sure you want to delete category "${name}"?`)) {
            try {
                const res = await deleteCategory(id);
                if (res.success) {
                    fetchCategories();
                }
            } catch (err) {
                alert("Failed to delete category.");
            }
        }
    };

    if (!isAdmin) return null;

    return (
        <AdminLayout>
            <div className={styles.container}>
                {/* Header */}
                <div className={styles.header}>
                    <div className={styles.titleGroup}>
                        <span className={styles.tagIcon}>🏷️</span>
                        <div>
                            <h1 className={styles.title}>Manage Categories</h1>
                            <p className={styles.subtitle}>Add, edit, or remove product categories</p>
                        </div>
                    </div>

                    <button onClick={openAddModal} className={styles.addBtn}>
                        <span>+</span> Add Category
                    </button>
                </div>

                {/* Categories Table Card */}
                <div className={styles.tableCard}>
                    {loading ? (
                        <p>Loading categories...</p>
                    ) : categories.length === 0 ? (
                        <p>No categories found. Click "+ Add Category" to create one.</p>
                    ) : (
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Slug</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categories.map((cat) => (
                                    <tr key={cat._id}>
                                        <td>
                                            <img src={cat.image} alt={cat.name} className={styles.categoryThumb} />
                                        </td>
                                        <td>
                                            <div className={styles.catName}>{cat.name}</div>
                                            <div style={{ fontSize: "0.8rem", color: "#64748b" }}>{cat.subtitle}</div>
                                        </td>
                                        <td>
                                            <span className={styles.catSlug}>{cat.slug || cat.name.toLowerCase()}</span>
                                        </td>
                                        <td>
                                            <div className={styles.actions}>
                                                <button
                                                    onClick={() => openEditModal(cat)}
                                                    className={styles.editBtn}
                                                    title="Edit Category"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(cat._id, cat.name)}
                                                    className={styles.deleteBtn}
                                                    title="Delete Category"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* Modal for Add / Edit Category */}
            {isModalOpen && (
                <div className={styles.modalBackdrop}>
                    <div className={styles.modal}>
                        <div className={styles.modalHeader}>
                            <h2 className={styles.modalTitle}>
                                {editingId ? "Edit Category" : "Add New Category"}
                            </h2>
                            <button onClick={() => setIsModalOpen(false)} className={styles.closeBtn}>
                                &times;
                            </button>
                        </div>

                        {formError && (
                            <div
                                style={{
                                    backgroundColor: "#fef2f2",
                                    color: "#ef4444",
                                    padding: "0.75rem",
                                    borderRadius: "10px",
                                    fontSize: "0.85rem",
                                    marginBottom: "1rem",
                                    fontWeight: "600",
                                }}
                            >
                                {formError}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            {/* Quick Electronics Category Presets */}
                            <div>
                                <label style={{ fontSize: "0.8rem", fontWeight: "750", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                    Quick Fill Electronics Presets:
                                </label>
                                <div className={styles.presetRow}>
                                    {categoryPresets.map((preset) => (
                                        <button
                                            key={preset.name}
                                            type="button"
                                            className={styles.presetBtn}
                                            onClick={() => {
                                                setName(preset.name);
                                                setSubtitle(preset.subtitle);
                                                setDescription(preset.description);
                                                setImage(preset.image);
                                            }}
                                        >
                                            {preset.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Category Name *</label>
                                <input
                                    type="text"
                                    required
                                    className={styles.input}
                                    placeholder="e.g. Mobiles, Laptops, Televisions"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Subtitle / Tagline</label>
                                <input
                                    type="text"
                                    className={styles.input}
                                    placeholder="e.g. Elegant collection of electronics"
                                    value={subtitle}
                                    onChange={(e) => setSubtitle(e.target.value)}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Category Image (Upload or Image URL) *</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileUpload}
                                    className={styles.input}
                                    style={{ marginBottom: "0.5rem" }}
                                />
                                {uploading && <p style={{ fontSize: "0.8rem", color: "#2563eb" }}>Uploading image to Cloudinary...</p>}
                                <input
                                    type="text"
                                    required
                                    className={styles.input}
                                    placeholder="https://images.unsplash.com/..."
                                    value={image}
                                    onChange={(e) => setImage(e.target.value)}
                                />

                                {image && (
                                    <img
                                        src={image}
                                        alt="Preview"
                                        style={{ width: "80px", height: "80px", borderRadius: "10px", marginTop: "0.5rem", objectFit: "cover" }}
                                    />
                                )}
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Description</label>
                                <textarea
                                    className={styles.textarea}
                                    placeholder="Brief description of products in this category..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>

                            <div className={styles.modalFooter}>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className={styles.cancelBtn}
                                >
                                    Cancel
                                </button>
                                <button type="submit" disabled={submitting || uploading} className={styles.saveBtn}>
                                    {submitting ? "Saving..." : editingId ? "Update Category" : "Add Category"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default AdminCategories;
