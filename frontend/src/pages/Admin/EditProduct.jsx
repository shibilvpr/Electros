import { useState, useEffect, useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getProductById, updateProduct } from "../../services/productService";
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

const EditProduct = () => {
    const { isAdmin } = useContext(AuthContext);
    const navigate = useNavigate();
    const { id } = useParams();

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

    // Images state
    const [newImageUrls, setNewImageUrls] = useState([""]);
    const [imageFiles, setImageFiles] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);
    const [existingImages, setExistingImages] = useState([]);

    // Category-keyed draft specification values (safely isolates values when category changes)
    const [attributesByCategory, setAttributesByCategory] = useState({});
    const [specErrors, setSpecErrors] = useState({});

    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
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
                console.error("Failed to fetch categories:", err);
            }
        };
        fetchCats();
    }, []);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setFetchLoading(true);
                const res = await getProductById(id);
                if (res.success && res.product) {
                    const p = res.product;
                    const loadedCat = p.category || "";
                    const mergedSavedSpecs = {
                        ...(p.categoryDetails || {}),
                        ...(p.attributes || {}),
                    };

                    setName(p.name || "");
                    setDescription(p.description || "");
                    setCategory(loadedCat);
                    setBrand(p.brand || "");
                    setPrice(p.price || "");
                    setOfferPrice(p.offerPrice || "");
                    setStock(p.stock || "");
                    setFeatured(p.featured || false);
                    setExistingImages(p.images || []);

                    if (loadedCat) {
                        setAttributesByCategory({ [loadedCat]: mergedSavedSpecs });
                    }
                }
            } catch (err) {
                console.error("Error loading product:", err);
                setError("Failed to load product details.");
            } finally {
                setFetchLoading(false);
            }
        };
        if (id) fetchProduct();
    }, [id]);

    const handleNewImageUrlChange = (index, value) => {
        const updated = [...newImageUrls];
        updated[index] = value;
        setNewImageUrls(updated);
    };

    const addNewImageUrlField = () => {
        setNewImageUrls([...newImageUrls, ""]);
    };

    const removeNewImageUrlField = (index) => {
        if (newImageUrls.length <= 1) {
            setNewImageUrls([""]);
        } else {
            setNewImageUrls(newImageUrls.filter((_, i) => i !== index));
        }
    };

    const removeExistingImage = (index) => {
        setExistingImages(existingImages.filter((_, i) => i !== index));
    };

    const handleCategoryChange = (e) => {
        const nextCat = e.target.value;
        setCategory(nextCat);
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
        setImagePreviews((prev) => [...prev, ...files.map((f) => URL.createObjectURL(f))]);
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

        const validation = validateCategorySpecifications(category, activeAttributes);
        if (!validation.isValid) {
            setSpecErrors(validation.errors);
            setError("Please complete all required specification fields for this category.");
            return;
        }

        try {
            setLoading(true);
            let uploadedImages = [...existingImages];

            newImageUrls.forEach((url, i) => {
                if (url && url.trim()) {
                    uploadedImages.push({
                        url: url.trim(),
                        public_id: "url_" + Date.now() + "_" + i,
                    });
                }
            });

            if (imageFiles.length > 0) {
                try {
                    const formData = new FormData();
                    imageFiles.forEach((file) => formData.append("images", file));
                    const uploadRes = await uploadProductImages(formData);
                    if (uploadRes.success && Array.isArray(uploadRes.images) && uploadRes.images.length > 0) {
                        uploadedImages = [...uploadRes.images, ...uploadedImages];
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

            const res = await updateProduct(id, productPayload);
            if (res.success) {
                setSuccess("Product updated successfully!");
                setTimeout(() => {
                    navigate("/admin/products");
                }, 1200);
            }
        } catch (err) {
            console.error("Edit product error:", err);
            setError(err.response?.data?.message || err.message || "Failed to update product.");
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
                    <h1 className={styles.title}>Edit Product</h1>
                    <Link to="/admin/products" className={styles.backLink}>
                        &larr; Back to Products
                    </Link>
                </div>

                {fetchLoading ? (
                    <div className={styles.formCard}>Loading product data...</div>
                ) : (
                    <div className={styles.formCard}>
                        {error && <div className={styles.errorMessage}>{error}</div>}
                        {success && <div className={styles.successMessage}>{success}</div>}

                        <form onSubmit={handleSubmit}>
                            <h2 className={styles.sectionTitle}>1. Basic Information</h2>

                            <div className={styles.formGrid}>
                                <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                                    <label className={styles.label}>Product Name *</label>
                                    <input
                                        type="text"
                                        required
                                        className={styles.input}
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
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                    />
                                </div>

                                <div className={styles.fieldGroup}>
                                    <label className={styles.label}>Offer / Special Price (₹)</label>
                                    <input
                                        type="number"
                                        className={styles.input}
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
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </div>

                                {existingImages.length > 0 && (
                                    <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                                        <label className={styles.label}>
                                            Current Product Photos ({existingImages.length})
                                        </label>
                                        <div className={styles.imagePreviewRow}>
                                            {existingImages.map((img, i) => (
                                                <div key={i} style={{ position: "relative", display: "inline-block" }}>
                                                    <img src={img.url} alt={`Existing ${i + 1}`} className={styles.previewThumb} />
                                                    <button
                                                        type="button"
                                                        onClick={() => removeExistingImage(i)}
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
                                                        title="Remove this photo"
                                                    >
                                                        ✕
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                                    <label className={styles.label}>Add More Product Photo URLs</label>
                                    <p className={styles.helperSubtext}>
                                        Add multiple photos so customers can view all product angles in the Details gallery.
                                    </p>

                                    {newImageUrls.map((url, idx) => (
                                        <div key={idx} className={styles.urlRow}>
                                            <input
                                                type="text"
                                                className={styles.input}
                                                placeholder={`Photo URL #${idx + 1} (e.g. https://images.unsplash.com/...)`}
                                                value={url}
                                                onChange={(e) => handleNewImageUrlChange(idx, e.target.value)}
                                            />
                                            {newImageUrls.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeNewImageUrlField(idx)}
                                                    className={styles.removeUrlBtn}
                                                    title="Remove URL"
                                                >
                                                    ✕
                                                </button>
                                            )}
                                        </div>
                                    ))}

                                    <button
                                        type="button"
                                        onClick={addNewImageUrlField}
                                        className={styles.addUrlBtn}
                                    >
                                        + Add Another Photo URL
                                    </button>

                                    <div className={styles.fileUploadBlock}>
                                        <label className={styles.label}>Or Upload New Photo Files (optional)</label>
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            className={styles.input}
                                            onChange={handleImageSelect}
                                        />
                                    </div>

                                    {(imagePreviews.length > 0 || newImageUrls.some((u) => u.trim())) && (
                                        <div style={{ marginTop: "0.85rem" }}>
                                            <label className={styles.label} style={{ display: "block", marginBottom: "0.35rem" }}>
                                                New Photos Preview:
                                            </label>
                                            <div className={styles.imagePreviewRow}>
                                                {newImageUrls
                                                    .filter((u) => u.trim())
                                                    .map((src, i) => (
                                                        <img
                                                            key={`new-url-${i}`}
                                                            src={src}
                                                            alt="New URL"
                                                            className={styles.previewThumb}
                                                            onError={(e) => {
                                                                e.target.style.display = "none";
                                                            }}
                                                        />
                                                    ))}
                                                {imagePreviews.map((src, i) => (
                                                    <div key={`new-file-${i}`} style={{ position: "relative", display: "inline-block" }}>
                                                        <img src={src} alt={`New File ${i + 1}`} className={styles.previewThumb} />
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
                                    {loading ? "Saving Changes..." : "Save Product Changes"}
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};

export default EditProduct;
