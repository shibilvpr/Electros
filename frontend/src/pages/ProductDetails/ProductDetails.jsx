import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    FiChevronLeft,
    FiChevronRight,
    FiStar,
    FiHeart,
    FiCheck,
    FiFacebook,
    FiTwitter,
    FiShare2,
} from "react-icons/fi";
import { FaPinterestP, FaInstagram } from "react-icons/fa";
import { getProductById } from "../../services/productService";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";
import Loader3D from "../../components/Loader3D/Loader3D";
import ParallaxTilt from "../../components/Parallax/ParallaxTilt";
import { fallbackProducts, getNormalizedImages } from "../../data/fallbackProducts";
import { formatSpecificationEntries } from "../../config/categorySpecs";
import styles from "./ProductDetails.module.css";

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState("");
    const [qty, setQty] = useState(1);
    const [copiedShare, setCopiedShare] = useState(false);

    const { addToCart } = useContext(CartContext);
    const { user, toggleWishlist } = useContext(AuthContext);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                let resolvedProduct = null;
                const data = await getProductById(id);
                if (data.success && data.product) {
                    resolvedProduct = data.product;
                } else {
                    resolvedProduct = fallbackProducts.find((p) => p._id === id || p.sku === id) || fallbackProducts[0];
                }
                setCurrentImageIndex(0);
                setProduct(resolvedProduct);
                if (resolvedProduct?.options?.length > 0) {
                    setSelectedOption(resolvedProduct.options[0]);
                } else if (resolvedProduct?.category === "Electronics") {
                    setSelectedOption("128 GB Standard");
                } else {
                    setSelectedOption("Standard");
                }
            } catch (error) {
                console.warn("Product API load fallback:", error);
                const match = fallbackProducts.find((p) => p._id === id || p.sku === id) || fallbackProducts[0];
                setProduct(match);
                setSelectedOption(match?.options?.[0] || "Standard");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const images = getNormalizedImages(product);

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    // Keyboard navigation for photo carousel
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "ArrowLeft") {
                setCurrentImageIndex((prev) => (prev === 0 ? Math.max(0, images.length - 1) : prev - 1));
            } else if (e.key === "ArrowRight") {
                setCurrentImageIndex((prev) => (prev >= images.length - 1 ? 0 : prev + 1));
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [images.length]);

    if (loading) {
        return (
            <div className={styles.container} style={{ textAlign: "center", padding: "6rem 0" }}>
                <Loader3D size="lg" text="Loading Product Details in 3D..." />
            </div>
        );
    }

    if (!product) {
        return (
            <div className={styles.container} style={{ textAlign: "center", padding: "5rem 0" }}>
                <h2>Product not found.</h2>
            </div>
        );
    }

    const hasOffer = product.offerPrice > 0 && product.offerPrice < product.price;
    const currentPrice = hasOffer ? product.offerPrice : product.price;
    const originalPrice = product.price;
    const discountPercent = hasOffer
        ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
        : 0;

    const isWishlisted = user?.wishlist?.includes(product._id);
    const stockCount = product.stock !== undefined ? product.stock : 24;
    const inStock = stockCount > 0;

    const ratingVal = product.rating || 4.8;
    const reviewsCount = product.reviewsCount || 245;

    const optionsList =
        product.options && product.options.length > 0
            ? product.options
            : ["30 ml", "60ml", "80ml", "100ml"];

    const optionsLabel = product.optionsLabel || "Size/Volume";
    const skuCode = product.sku || `GRFR${String(product._id).slice(-6).toUpperCase() || "6554BHGJ"}`;
    const tagsList = product.tags || [product.category, product.brand || "Premium", "Best Seller"];

    const handleAddToCart = () => {
        addToCart({ ...product, selectedOption }, qty);
    };

    const handleBuyNow = () => {
        addToCart({ ...product, selectedOption }, qty);
        navigate("/checkout");
    };

    const handleCopyShare = () => {
        navigator.clipboard?.writeText(window.location.href);
        setCopiedShare(true);
        setTimeout(() => setCopiedShare(false), 2000);
    };

    // Structured category attributes merged with legacy categoryDetails
    const mergedSpecs = {
        ...(product.categoryDetails || {}),
        ...(product.attributes || {}),
    };
    const specEntries = formatSpecificationEntries(product.category, mergedSpecs);

    return (
        <div className={styles.container}>
            <div className={styles.productLayout}>
                {/* ── LEFT COLUMN: INTERACTIVE PHOTO GALLERY ── */}
                <div className={styles.gallery}>
                    {/* Main Photo Showcase with 3D Parallax & Slider Chevrons */}
                    <div className={styles.mainImageWrapper}>
                        <ParallaxTilt maxTilt={6} perspective={1100} scale={1.02} glare={true}>
                            <div className={styles.mainImageContainer}>
                                <img
                                    src={images[currentImageIndex]}
                                    alt={`${product.name} - Photo ${currentImageIndex + 1}`}
                                    className={styles.mainImage}
                                    key={currentImageIndex}
                                />
                            </div>
                        </ParallaxTilt>

                        {/* Navigation Chevron Left */}
                        <button
                            type="button"
                            className={`${styles.navArrow} ${styles.prevArrow}`}
                            onClick={prevImage}
                            aria-label="Previous photo"
                        >
                            <FiChevronLeft size={22} />
                        </button>

                        {/* Navigation Chevron Right */}
                        <button
                            type="button"
                            className={`${styles.navArrow} ${styles.nextArrow}`}
                            onClick={nextImage}
                            aria-label="Next photo"
                        >
                            <FiChevronRight size={22} />
                        </button>

                        {/* Photo Index Badge */}
                        <span className={styles.photoCountBadge}>
                            {currentImageIndex + 1} / {images.length}
                        </span>

                        {hasOffer && (
                            <span className={styles.galleryDiscountBadge}>
                                {discountPercent}% OFF
                            </span>
                        )}
                    </div>

                    {/* Thumbnail Selector Row (Shows 4 photos of this product) */}
                    <div className={styles.thumbnailRow}>
                        {images.map((imgUrl, idx) => (
                            <button
                                key={idx}
                                type="button"
                                className={`${styles.thumbnailCard} ${
                                    currentImageIndex === idx ? styles.activeThumbnail : ""
                                }`}
                                onClick={() => setCurrentImageIndex(idx)}
                                onMouseEnter={() => setCurrentImageIndex(idx)}
                                aria-label={`View photo ${idx + 1}`}
                            >
                                <img
                                    src={imgUrl}
                                    alt={`${product.name} thumbnail ${idx + 1}`}
                                    className={styles.thumbImg}
                                />
                            </button>
                        ))}
                    </div>
                </div>

                {/* ── RIGHT COLUMN: PRODUCT DETAILS & PURCHASE OPTIONS ── */}
                <div className={styles.details}>
                    {/* Category Header */}
                    <span className={styles.categorySubtext}>{product.category}</span>

                    {/* Product Title + In Stock Pill Badge */}
                    <div className={styles.titleRow}>
                        <h1 className={styles.title}>{product.name}</h1>
                        {inStock ? (
                            <span className={styles.inStockBadge}>In Stock</span>
                        ) : (
                            <span className={styles.outOfStockBadge}>Out of Stock</span>
                        )}
                    </div>

                    {/* Star Rating Row */}
                    <div className={styles.ratingRow}>
                        <div className={styles.stars}>
                            {[...Array(5)].map((_, i) => (
                                <FiStar
                                    key={i}
                                    className={i < Math.floor(ratingVal) ? styles.starFilled : styles.starEmpty}
                                />
                            ))}
                        </div>
                        <span className={styles.ratingScore}>{ratingVal}</span>
                        <span className={styles.reviewCount}>({reviewsCount} Reviews)</span>
                    </div>

                    {/* Price Row */}
                    <div className={styles.priceRow}>
                        <span className={styles.currentPrice}>₹{currentPrice.toLocaleString()}</span>
                        {hasOffer && (
                            <span className={styles.originalPrice}>₹{originalPrice.toLocaleString()}</span>
                        )}
                    </div>

                    {/* Description Paragraph */}
                    <p className={styles.description}>{product.description}</p>

                    {/* Variant / Option Selector (e.g. Size/Volume pills) */}
                    <div className={styles.optionsSection}>
                        <span className={styles.optionsLabel}>{optionsLabel}</span>
                        <div className={styles.optionsPillRow}>
                            {optionsList.map((opt) => (
                                <button
                                    key={opt}
                                    type="button"
                                    className={`${styles.optionPill} ${
                                        selectedOption === opt ? styles.activeOptionPill : ""
                                    }`}
                                    onClick={() => setSelectedOption(opt)}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quantity + Add to Cart + Buy Now + Wishlist Row */}
                    <div className={styles.purchaseActionRow}>
                        {/* Quantity Pill Counter */}
                        <div className={styles.quantityCounter}>
                            <button
                                type="button"
                                className={styles.qtyBtn}
                                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                                aria-label="Decrease quantity"
                            >
                                -
                            </button>
                            <span className={styles.qtyDisplay}>{qty}</span>
                            <button
                                type="button"
                                className={styles.qtyBtn}
                                onClick={() => setQty((prev) => Math.min(stockCount, prev + 1))}
                                aria-label="Increase quantity"
                            >
                                +
                            </button>
                        </div>

                        {/* Add to Cart Button */}
                        <button
                            type="button"
                            onClick={handleAddToCart}
                            disabled={!inStock}
                            className={styles.addToCartBtn}
                        >
                            Add To Cart
                        </button>

                        {/* Buy Now Button */}
                        <button
                            type="button"
                            onClick={handleBuyNow}
                            disabled={!inStock}
                            className={styles.buyNowBtn}
                        >
                            Buy Now
                        </button>

                        {/* Wishlist Heart Button */}
                        <button
                            type="button"
                            onClick={() => toggleWishlist(product._id)}
                            className={`${styles.wishlistIconBtn} ${
                                isWishlisted ? styles.wishlistIconActive : ""
                            }`}
                            title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                            aria-label="Wishlist"
                        >
                            <FiHeart size={20} />
                        </button>
                    </div>

                    {/* Divider */}
                    <div className={styles.divider} />

                    {/* Metadata: SKU, Tags, Share */}
                    <div className={styles.metaInfo}>
                        <div className={styles.metaItem}>
                            <span className={styles.metaLabel}>SKU :</span>
                            <span className={styles.metaValue}>{skuCode}</span>
                        </div>

                        <div className={styles.metaItem}>
                            <span className={styles.metaLabel}>Tags :</span>
                            <span className={styles.metaValue}>{tagsList.join(", ")}</span>
                        </div>

                        <div className={styles.metaItem}>
                            <span className={styles.metaLabel}>Share :</span>
                            <div className={styles.shareIconsRow}>
                                <button
                                    type="button"
                                    className={styles.shareBtn}
                                    title="Share on Facebook"
                                    onClick={() =>
                                        window.open(
                                            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                                                window.location.href
                                            )}`,
                                            "_blank"
                                        )
                                    }
                                >
                                    <FiFacebook size={15} />
                                </button>
                                <button
                                    type="button"
                                    className={styles.shareBtn}
                                    title="Share on Twitter"
                                    onClick={() =>
                                        window.open(
                                            `https://twitter.com/intent/tweet?url=${encodeURIComponent(
                                                window.location.href
                                            )}&text=${encodeURIComponent(product.name)}`,
                                            "_blank"
                                        )
                                    }
                                >
                                    <FiTwitter size={15} />
                                </button>
                                <button
                                    type="button"
                                    className={styles.shareBtn}
                                    title="Share on Pinterest"
                                    onClick={() =>
                                        window.open(
                                            `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
                                                window.location.href
                                            )}&media=${encodeURIComponent(images[0])}&description=${encodeURIComponent(
                                                product.name
                                            )}`,
                                            "_blank"
                                        )
                                    }
                                >
                                    <FaPinterestP size={14} />
                                </button>
                                <button
                                    type="button"
                                    className={styles.shareBtn}
                                    title="Share on Instagram"
                                    onClick={handleCopyShare}
                                >
                                    <FaInstagram size={15} />
                                </button>
                                <button
                                    type="button"
                                    className={styles.shareBtn}
                                    title={copiedShare ? "Link Copied!" : "Copy Link"}
                                    onClick={handleCopyShare}
                                >
                                    {copiedShare ? <FiCheck size={15} color="#16a34a" /> : <FiShare2 size={15} />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Specifications Details Section below */}
            {specEntries.length > 0 && (
                <div className={styles.specificationsSection}>
                    <h3 className={styles.specTitle}>{product.category} Specifications</h3>
                    <div className={styles.specGrid}>
                        {specEntries.map(({ key, label, value }) => (
                            <div key={key} className={styles.specItem}>
                                <div className={styles.specKey}>{label}</div>
                                <div className={styles.specValue}>{value}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductDetails;
