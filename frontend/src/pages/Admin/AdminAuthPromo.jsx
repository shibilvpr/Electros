import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import {
    getAuthPromoSlides,
    saveAuthPromoSlides,
    resetAuthPromoSlides,
} from "../../services/authPromoService";
import { FiPlus, FiTrash2, FiSave, FiRotateCcw, FiCheck, FiEye } from "react-icons/fi";
import styles from "./AdminAuthPromo.module.css";

const samplePresetImages = [
    { label: "Headphones / Electronics", url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80" },
    { label: "Smartwatch / Wearables", url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80" },
    { label: "Laptop / Computing", url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&auto=format&fit=crop&q=80" },
    { label: "Smartphone / 5G Mobile", url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80" },
    { label: "Robot Vacuum / Smart Home", url: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800&auto=format&fit=crop&q=80" },
    { label: "Mixer Grinder / Kitchen", url: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800&auto=format&fit=crop&q=80" },
];

const AdminAuthPromo = () => {
    const { isAdmin } = useContext(AuthContext);
    const [slides, setSlides] = useState([]);
    const [previewIndex, setPreviewIndex] = useState(0);
    const [saveStatus, setSaveStatus] = useState("");

    useEffect(() => {
        setSlides(getAuthPromoSlides());
    }, []);

    // Auto rotate preview
    useEffect(() => {
        if (!slides || slides.length === 0) return;
        const timer = setInterval(() => {
            setPreviewIndex((prev) => (prev + 1) % slides.length);
        }, 3600);
        return () => clearInterval(timer);
    }, [slides]);

    if (!isAdmin) return null;

    const handleFieldChange = (index, field, value) => {
        const updated = [...slides];
        updated[index] = { ...updated[index], [field]: value };
        setSlides(updated);
    };

    const handleAddSlide = () => {
        const newSlide = {
            id: "promo_" + Date.now(),
            badge: "New Category",
            tagline: "Exciting Tech, Fast Delivery",
            subtitle: "Discover selected gear and accessories",
            image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800",
        };
        const updated = [...slides, newSlide];
        setSlides(updated);
        setPreviewIndex(updated.length - 1);
    };

    const handleRemoveSlide = (index) => {
        if (slides.length <= 1) {
            alert("At least one promo slide must remain.");
            return;
        }
        const updated = slides.filter((_, i) => i !== index);
        setSlides(updated);
        setPreviewIndex(0);
    };

    const handleFileUpload = (index, e) => {
        const file = e.target.files[0];
        if (file) {
            const previewUrl = URL.createObjectURL(file);
            handleFieldChange(index, "image", previewUrl);
        }
    };

    const handleSave = () => {
        saveAuthPromoSlides(slides);
        setSaveStatus("Saved successfully! Login & Sign Up pages updated.");
        setTimeout(() => setSaveStatus(""), 4000);
    };

    const handleReset = () => {
        if (window.confirm("Reset all auth promo slides back to default?")) {
            const res = resetAuthPromoSlides();
            setSlides(res.slides);
            setPreviewIndex(0);
            setSaveStatus("Reset to default slides.");
            setTimeout(() => setSaveStatus(""), 4000);
        }
    };

    const activePreview = slides[previewIndex] || slides[0] || {};

    return (
        <AdminLayout>
            <div className={styles.container}>
                {/* Header */}
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Manage Auth Promo Banners</h1>
                        <p className={styles.subtitle}>
                            Customize the images, category badges, taglines, and subtitles shown on the Login & Sign Up pages.
                        </p>
                    </div>

                    <div className={styles.headerActions}>
                        <Link to="/login" target="_blank" className={styles.previewPageBtn}>
                            <FiEye size={16} /> View Login Page
                        </Link>
                        <button onClick={handleReset} className={styles.resetBtn}>
                            <FiRotateCcw size={16} /> Reset Defaults
                        </button>
                        <button onClick={handleSave} className={styles.saveBtn}>
                            <FiSave size={16} /> Save All Changes
                        </button>
                    </div>
                </div>

                {saveStatus && (
                    <div className={styles.statusToast}>
                        <FiCheck size={18} /> {saveStatus}
                    </div>
                )}

                {/* Main Content Layout: Editor on Left, Live Preview on Right */}
                <div className={styles.mainGrid}>
                    {/* Left: Slides Editor */}
                    <div className={styles.editorColumn}>
                        <div className={styles.columnHeader}>
                            <h2 className={styles.sectionTitle}>
                                Slides List ({slides.length})
                            </h2>
                            <button onClick={handleAddSlide} className={styles.addSlideBtn}>
                                <FiPlus size={16} /> Add New Slide
                            </button>
                        </div>

                        <div className={styles.slidesList}>
                            {slides.map((slide, index) => (
                                <div
                                    key={slide.id || index}
                                    className={`${styles.slideCard} ${
                                        previewIndex === index ? styles.activeEditingCard : ""
                                    }`}
                                >
                                    <div className={styles.slideCardTop}>
                                        <div className={styles.slideNumberBadge}>
                                            Slide #{index + 1}
                                        </div>
                                        <div className={styles.slideCardActions}>
                                            <button
                                                type="button"
                                                onClick={() => setPreviewIndex(index)}
                                                className={styles.viewSlideBtn}
                                                title="Preview this slide"
                                            >
                                                Preview in Box
                                            </button>
                                            {slides.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveSlide(index)}
                                                    className={styles.removeBtn}
                                                    title="Delete this slide"
                                                >
                                                    <FiTrash2 size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    {/* Fields */}
                                    <div className={styles.fieldsGrid}>
                                        {/* Image URL & File Upload */}
                                        <div className={styles.fullField}>
                                            <label className={styles.fieldLabel}>Image URL</label>
                                            <div style={{ display: "flex", gap: "0.5rem" }}>
                                                <input
                                                    type="text"
                                                    className={styles.input}
                                                    placeholder="https://images.unsplash.com/..."
                                                    value={slide.image || ""}
                                                    onChange={(e) =>
                                                        handleFieldChange(index, "image", e.target.value)
                                                    }
                                                />
                                                <label className={styles.fileUploadLabel}>
                                                    Upload File
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        style={{ display: "none" }}
                                                        onChange={(e) => handleFileUpload(index, e)}
                                                    />
                                                </label>
                                            </div>

                                            {/* Quick Sample Presets */}
                                            <div className={styles.presetRow}>
                                                <span style={{ fontSize: "0.72rem", color: "#64748b", fontWeight: "700" }}>
                                                    Quick Presets:
                                                </span>
                                                {samplePresetImages.map((preset) => (
                                                    <button
                                                        key={preset.label}
                                                        type="button"
                                                        className={styles.presetPill}
                                                        onClick={() => handleFieldChange(index, "image", preset.url)}
                                                    >
                                                        {preset.label.split(" / ")[0]}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Category Badge */}
                                        <div className={styles.halfField}>
                                            <label className={styles.fieldLabel}>Category Badge</label>
                                            <input
                                                type="text"
                                                className={styles.input}
                                                placeholder="e.g. Electronics & Tech"
                                                value={slide.badge || ""}
                                                onChange={(e) =>
                                                    handleFieldChange(index, "badge", e.target.value)
                                                }
                                            />
                                        </div>

                                        {/* Main Tagline */}
                                        <div className={styles.halfField}>
                                            <label className={styles.fieldLabel}>Tagline</label>
                                            <input
                                                type="text"
                                                className={styles.input}
                                                placeholder="e.g. Smart Gear, Delivered Fast"
                                                value={slide.tagline || ""}
                                                onChange={(e) =>
                                                    handleFieldChange(index, "tagline", e.target.value)
                                                }
                                            />
                                        </div>

                                        {/* Subtitle */}
                                        <div className={styles.fullField}>
                                            <label className={styles.fieldLabel}>Subtitle Description</label>
                                            <input
                                                type="text"
                                                className={styles.input}
                                                placeholder="e.g. Headphones, laptops, smartwatches & 4K tech gear"
                                                value={slide.subtitle || ""}
                                                onChange={(e) =>
                                                    handleFieldChange(index, "subtitle", e.target.value)
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Live Interactive Card Preview */}
                    <div className={styles.previewColumn}>
                        <div className={styles.stickyPreview}>
                            <h2 className={styles.sectionTitle}>Live Login/Signup Preview</h2>
                            <p className={styles.previewHint}>
                                Real-time display of the showcase card as seen by your customers:
                            </p>

                            <div className={styles.previewPhoneFrame}>
                                {/* Showcase Box Preview */}
                                <div className={styles.previewShowcaseBox}>
                                    <div className={styles.previewImgWrapper}>
                                        <img
                                            src={activePreview.image}
                                            alt={activePreview.badge}
                                            className={styles.previewImg}
                                            onError={(e) => {
                                                e.target.src = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800";
                                            }}
                                        />
                                        <div className={styles.previewBadge}>
                                            {activePreview.badge || "Category"}
                                        </div>
                                    </div>

                                    <h3 className={styles.previewTitle}>
                                        {activePreview.tagline || "Tagline"}
                                    </h3>
                                    <p className={styles.previewSub}>
                                        {activePreview.subtitle || "Subtitle"}
                                    </p>

                                    {/* Indicator Dots */}
                                    <div className={styles.previewDotsRow}>
                                        {slides.map((_, idx) => (
                                            <button
                                                key={idx}
                                                type="button"
                                                className={`${styles.previewDot} ${
                                                    idx === previewIndex ? styles.activePreviewDot : ""
                                                }`}
                                                onClick={() => setPreviewIndex(idx)}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div className={styles.phoneDummyInput}>
                                    <span style={{ fontSize: "0.8rem", color: "#94a3b8" }}>✉️ Email address</span>
                                </div>
                                <div className={styles.phoneDummyInput}>
                                    <span style={{ fontSize: "0.8rem", color: "#94a3b8" }}>🔒 Password</span>
                                </div>
                                <div className={styles.phoneDummyBtn}>
                                    <span>Log in &rarr;</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminAuthPromo;
