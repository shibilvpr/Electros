import { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { addProduct } from "../../services/productService";
import { uploadProductImages } from "../../services/uploadService";
import { getAllCategories } from "../../services/categoryService";
import { AuthContext } from "../../context/AuthContext";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import ProductSpecificationsForm from "../../components/ProductSpecificationsForm/ProductSpecificationsForm";
import {
    CATEGORY_SPECIFICATIONS,
    getSpecFieldsForCategory,
    validateCategorySpecifications,
} from "../../config/categorySpecs";
import styles from "./AddProduct.module.css";

// Build sanitized payload containing only fields relevant to the chosen category
const sanitizeCategoryAttributes = (category, rawValues = {}) => {
    const allowedKeys = new Set(getSpecFieldsForCategory(category).map((f) => f.name));
    const cleaned = {};

    Object.entries(rawValues).forEach(([key, val]) => {
        if (!allowedKeys.has(key)) return;
        if (Array.isArray(val)) {
            if (val.length > 0) cleaned[key] = val;
        } else if (typeof val === "boolean") {
            cleaned[key] = val;
        } else if (val !== undefined && val !== null && String(val).trim() !== "") {
            cleaned[key] = typeof val === "number" ? val : String(val).trim();
        }
    });

    return cleaned;
};

const AddProduct = () => {
    const { isAdmin } = useContext(AuthContext);
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);

    // Common fields state
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [brand, setBrand] = useState("");
    const [price, setPrice] = useState("");
    const [offerPrice, setOfferPrice] = useState("");
    const [stock, setStock] = useState("");
    const [featured, setFeatured] = useState(false);

    // Images state: multiple photo URLs and file uploads
    const [imageUrls, setImageUrls] = useState(["", "", "", ""]);
    const [imageFiles, setImageFiles] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);

    // Category-keyed draft specification values prevent cross-category stale pollution
    const [attributesByCategory, setAttributesByCategory] = useState({});
    const [specErrors, setSpecErrors] = useState({});

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const activeAttributes = category ? attributesByCategory[category] || {} : {};

    useEffect(() => {
        const fetchCats = async () => {
            try {
                const res = await getAllCategories();
                if (res.success && res.categories.length > 0) {
                    setCategories(res.categories);
                }
            } catch (err) {
                console.error("Failed to fetch categories in AddProduct:", err);
            }
        };
        fetchCats();
    }, []);

    const handleImageUrlChange = (index, value) => {
        const updated = [...imageUrls];
        updated[index] = value;
        setImageUrls(updated);
    };

    const addImageUrlField = () => {
        setImageUrls([...imageUrls, ""]);
    };

    const removeImageUrlField = (index) => {
        if (imageUrls.length <= 1) {
            setImageUrls([""]);
        } else {
            setImageUrls(imageUrls.filter((_, i) => i !== index));
        }
    };

    const handleCategoryChange = (e) => {
        const selectedCat = e.target.value;
        setCategory(selectedCat);
        setSpecErrors({});
    };

    const handleAttributesChange = (updatedAttrs) => {
        if (!category) return;
        setAttributesByCategory((prev) => ({
            ...prev,
            [category]: updatedAttrs,
        }));
        setSpecErrors((prev) => {
            const next = { ...prev };
            Object.keys(updatedAttrs).forEach((key) => {
                if (next[key]) delete next[key];
            });
            return next;
        });
    };

    const handleImageSelect = (e) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        setImageFiles((prev) => [...prev, ...files]);
        const previews = files.map((file) => URL.createObjectURL(file));
        setImagePreviews((prev) => [...prev, ...previews]);
        e.target.value = "";
    };

    const removeSelectedFile = (index) => {
        setImagePreviews((prev) => {
            if (prev[index]) URL.revokeObjectURL(prev[index]);
            return prev.filter((_, i) => i !== index);
        });
        setImageFiles((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!category) {
            setError("Please select a product category.");
            return;
        }

        // Validate required dynamic product specification fields
        const validation = validateCategorySpecifications(category, activeAttributes);
        if (!validation.isValid) {
            setSpecErrors(validation.errors);
            setError("Please complete all required specification fields for this category.");
            return;
        }

        try {
            setLoading(true);
            let uploadedImages = [];

            // Add all valid manual image URLs
            imageUrls.forEach((url, i) => {
                if (url && url.trim()) {
                    uploadedImages.push({
                        url: url.trim(),
                        public_id: "url_" + Date.now() + "_" + i,
                    });
                }
            });

            // Upload selected local image files (Cloudinary with local fallback)
            if (imageFiles.length > 0) {
                try {
                    const formData = new FormData();
                    imageFiles.forEach((file) => formData.append("images", file));

                    const uploadRes = await uploadProductImages(formData);
                    if (uploadRes.success && Array.isArray(uploadRes.images) && uploadRes.images.length > 0) {
                        uploadedImages = [...uploadedImages, ...uploadRes.images];
                    } else {
                        setError(uploadRes.message || "Failed to upload selected product images.");
                        return;
                    }
                } catch (uploadErr) {
                    console.error("Image upload failed:", uploadErr);
                    setError(
                        uploadErr.response?.data?.message ||
                        uploadErr.message ||
                        "Failed to upload selected product images. Please try again."
                    );
                    return;
                }
            }

            if (uploadedImages.length === 0) {
                uploadedImages.push({
                    url: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800",
                    public_id: "default_product",
                });
            }

            const structuredAttributes = sanitizeCategoryAttributes(category, activeAttributes);

            const productPayload = {
                name,
                description,
                category,
                brand,
                price: Number(price),
                offerPrice: offerPrice ? Number(offerPrice) : 0,
                stock: Number(stock),
                featured,
                images: uploadedImages,
                attributes: structuredAttributes,
                categoryDetails: structuredAttributes,
            };

            const res = await addProduct(productPayload);
            if (res.success) {
                setSuccess("Product added successfully!");
                setTimeout(() => {
                    navigate("/admin/products");
                }, 1200);
            }
        } catch (err) {
            console.error("Add product error:", err);
            setError(err.response?.data?.message || err.message || "Failed to add product.");
        } finally {
            setLoading(false);
        }
    };

    if (!isAdmin) return null;

    const categoryOptions = Array.from(
        new Set([
            ...categories.map((c) => c.name),
            ...Object.keys(CATEGORY_SPECIFICATIONS),
        ])
    );

    return (
        <AdminLayout>
            <div className={styles.container}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.title}>Add New Product</h1>
                    <Link to="/admin/products" className={styles.backLink}>
                        &larr; Back to Products
                    </Link>
                </div>

                <div className={styles.formCard}>
                    {error && <div className={styles.errorMessage}>{error}</div>}
                    {success && <div className={styles.successMessage}>{success}</div>}

                    <form onSubmit={handleSubmit}>
                        {/* Section 1: Common Fields */}
                        <h2 className={styles.sectionTitle}>1. Basic Information</h2>

                        <div className={styles.formGrid}>
                            <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                                <label className={styles.label}>Product Name *</label>
                                <input
                                    type="text"
                                    required
                                    className={styles.input}
                                    placeholder="e.g. AuraSound Pro Headphones"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            <div className={styles.fieldGroup}>
                                <label className={styles.label}>Category *</label>
                                <select
                                    required
                                    className={styles.select}
                                    value={category}
                                    onChange={handleCategoryChange}
                                >
                                    <option value="">-- Select Category --</option>
                                    {categoryOptions.map((catName) => (
                                        <option key={catName} value={catName}>
                                            {catName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className={styles.fieldGroup}>
                                <label className={styles.label}>Brand Name *</label>
                                <input
                                    type="text"
                                    required
                                    className={styles.input}
                                    placeholder="e.g. Sony, LG, Apple, Philips"
                                    value={brand}
                                    onChange={(e) => setBrand(e.target.value)}
                                />
                            </div>

                            <div className={styles.fieldGroup}>
                                <label className={styles.label}>Regular Price (₹) *</label>
                                <input
                                    type="number"
                                    required
                                    className={styles.input}
                                    placeholder="14999"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                />
                            </div>

                            <div className={styles.fieldGroup}>
                                <label className={styles.label}>Offer / Special Price (₹)</label>
                                <input
                                    type="number"
                                    className={styles.input}
                                    placeholder="11999 (optional)"
                                    value={offerPrice}
                                    onChange={(e) => setOfferPrice(e.target.value)}
                                />
                            </div>

                            <div className={styles.fieldGroup}>
                                <label className={styles.label}>Stock Quantity *</label>
                                <input
                                    type="number"
                                    required
                                    className={styles.input}
                                    placeholder="25"
                                    value={stock}
                                    onChange={(e) => setStock(e.target.value)}
                                />
                            </div>

                            <div className={styles.fieldGroup} style={{ justifyContent: "center" }}>
                                <label style={{ display: "flex", alignItems: "center", gap: "0.55rem", cursor: "pointer", fontWeight: "700", color: "#292329" }}>
                                    <input
                                        type="checkbox"
                                        checked={featured}
                                        onChange={(e) => setFeatured(e.target.checked)}
                                        style={{ accentColor: "#B82035", width: "17px", height: "17px" }}
                                    />
                                    Mark as Featured Product
                                </label>
                            </div>

                            <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                                <label className={styles.label}>Description *</label>
                                <textarea
                                    required
                                    className={styles.textarea}
                                    placeholder="Detailed description of features, benefits and build quality..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>

                            <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                                <label className={styles.label}>
                                    Product Photos (Multi-Photo Gallery for Product Details)
                                </label>
                                <p className={styles.helperSubtext}>
                                    Add photo URLs or upload local product images directly.
                                </p>

                                {imageUrls.map((url, idx) => (
                                    <div key={idx} className={styles.urlRow}>
                                        <input
                                            type="text"
                                            className={styles.input}
                                            placeholder={`Photo #${idx + 1} URL (e.g. https://images.unsplash.com/...)`}
                                            value={url}
                                            onChange={(e) => handleImageUrlChange(idx, e.target.value)}
                                        />
                                        {imageUrls.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeImageUrlField(idx)}
                                                className={styles.removeUrlBtn}
                                                title="Remove photo"
                                            >
                                                ✕
                                            </button>
                                        )}
                                    </div>
                                ))}

                                <button
                                    type="button"
                                    onClick={addImageUrlField}
                                    className={styles.addUrlBtn}
                                >
                                    + Add Another Photo URL
                                </button>

                                <div className={styles.fileUploadBlock}>
                                    <label className={styles.label}>Or Upload Photo Files Directly</label>
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        className={styles.input}
                                        onChange={handleImageSelect}
                                    />
                                </div>

                                {(imagePreviews.length > 0 || imageUrls.some((u) => u.trim())) && (
                                    <div style={{ marginTop: "0.85rem" }}>
                                        <label className={styles.label} style={{ display: "block", marginBottom: "0.35rem" }}>
                                            Photos Preview ({imageUrls.filter((u) => u.trim()).length + imagePreviews.length} photos added):
                                        </label>
                                        <div className={styles.imagePreviewRow}>
                                            {imageUrls
                                                .filter((u) => u.trim())
                                                .map((src, i) => (
                                                    <img
                                                        key={`url-${i}`}
                                                        src={src}
                                                        alt={`Photo ${i + 1}`}
                                                        className={styles.previewThumb}
                                                        onError={(e) => {
                                                            e.target.style.display = "none";
                                                        }}
                                                    />
                                                ))}
                                            {imagePreviews.map((src, i) => (
                                                <div key={`file-${i}`} style={{ position: "relative", display: "inline-block" }}>
                                                    <img src={src} alt={`Selected ${i + 1}`} className={styles.previewThumb} />
                                                    <button
                                                        type="button"
                                                        onClick={() => removeSelectedFile(i)}
                                                        style={{
                                                            position: "absolute",
                                                            top: "-6px",
                                                            right: "-6px",
                                                            width: "22px",
                                                            height: "22px",
                                                            borderRadius: "50%",
                                                            background: "#B82035",
                                                            color: "#ffffff",
                                                            border: "2px solid #ffffff",
                                                            cursor: "pointer",
                                                            fontSize: "11px",
                                                            fontWeight: "bold",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                                                        }}
                                                        title="Remove image"
                                                    >
                                                        ✕
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Section 2: Dynamic Configuration-Driven Product Specifications */}
                        <ProductSpecificationsForm
                            category={category}
                            attributes={activeAttributes}
                            onChange={handleAttributesChange}
                            errors={specErrors}
                        />

                        <div style={{ marginTop: "2rem", display: "flex", justifyContent: "flex-end" }}>
                            <button type="submit" disabled={loading} className={styles.submitBtn}>
                                {loading ? "Saving Product to TECHIO..." : "Save & Add Product"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AddProduct;
