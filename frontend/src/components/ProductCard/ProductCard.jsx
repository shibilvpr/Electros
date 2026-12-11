import { useContext } from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart, FiShoppingBag, FiCamera, FiHeart } from "react-icons/fi";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";
import ParallaxTilt from "../Parallax/ParallaxTilt";
import styles from "./ProductCard.module.css";

const ProductCard = ({ product, variant = "default" }) => {
    const { addToCart } = useContext(CartContext);
    const { user, toggleWishlist } = useContext(AuthContext);

    if (!product) return null;

    const imageUrl =
        product.images && product.images.length > 0
            ? (typeof product.images[0] === "string" ? product.images[0] : product.images[0].url)
            : "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800";

    const categoryLabel =
        typeof product.category === "object" ? product.category?.name : product.category;

    const hasOffer = product.offerPrice > 0 && product.offerPrice < product.price;
    const currentPrice = hasOffer ? product.offerPrice : product.price;
    const discountPercent = hasOffer
        ? Math.round(((product.price - product.offerPrice) / product.price) * 100)
        : 0;

    const isWishlisted = user?.wishlist?.includes(product._id);
    const isShowcase = variant === "showcase";

    const handleWishlistClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product._id);
    };

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
    };

    if (isShowcase) {
        return (
            <ParallaxTilt
                className={styles.cardTiltWrapper}
                maxTilt={5}
                perspective={1100}
                scale={1.015}
                glare={false}
            >
                <div className={styles.showcaseCard}>
                    {/* Inset Rounded Image Frame */}
                    <div className={styles.showcaseImageBox}>
                        {hasOffer && (
                            <span className={styles.showcaseDiscountBadge}>
                                {discountPercent}% OFF
                            </span>
                        )}

                        <button
                            type="button"
                            className={`${styles.showcaseWishlistBtn} ${
                                isWishlisted ? styles.wishlistActive : ""
                            }`}
                            onClick={handleWishlistClick}
                            title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                            aria-label="Wishlist"
                        >
                            <FiHeart
                                size={16}
                                className={
                                    isWishlisted ? styles.showcaseHeartFilled : styles.showcaseHeartOutline
                                }
                            />
                        </button>

                        <Link to={`/product/${product._id}`} className={styles.imageLink}>
                            <img
                                src={imageUrl}
                                alt={product.name}
                                className={styles.image}
                                loading="lazy"
                            />
                        </Link>
                    </div>

                    {/* Showcase Card Content */}
                    <div className={styles.showcaseContent}>
                        <div className={styles.metaRow}>
                            <span className={styles.showcaseCategoryTag}>{categoryLabel}</span>
                            <span className={styles.showcaseBrand}>{product.brand}</span>
                        </div>

                        <Link to={`/product/${product._id}`}>
                            <h3 className={styles.showcaseTitle} title={product.name}>
                                {product.name}
                            </h3>
                        </Link>

                        <p className={styles.showcaseDescription}>{product.description}</p>

                        {/* Original Price first, then Bold Current Price */}
                        <div className={styles.showcasePriceRow}>
                            {hasOffer && (
                                <span className={styles.showcaseOriginalPrice}>
                                    ₹{product.price.toLocaleString()}
                                </span>
                            )}
                            <span className={styles.showcaseCurrentPrice}>
                                ₹{currentPrice.toLocaleString()}
                            </span>
                        </div>

                        <Link
                            to={`/product/${product._id}`}
                            className={styles.shopNowBtn}
                            aria-label={`Shop Now - ${product.name}`}
                        >
                            <FiShoppingBag size={15} />
                            <span>Shop Now</span>
                        </Link>
                    </div>
                </div>
            </ParallaxTilt>
        );
    }

    return (
        <ParallaxTilt
            className={styles.cardTiltWrapper}
            maxTilt={7}
            perspective={1100}
            scale={1.02}
            glare={true}
        >
            <div className={styles.card}>
                {/* ── Top Full-Bleed Image Container (Full on both sides) ── */}
                <div className={styles.imageContainer}>
                    {/* Discount Badge Top-Left */}
                    {hasOffer && (
                        <span className={styles.discountBadge}>
                            {discountPercent}% OFF
                        </span>
                    )}

                    {/* Wishlist Button Top-Right */}
                    <button
                        type="button"
                        className={`${styles.wishlistBtn} ${isWishlisted ? styles.wishlistActive : ""}`}
                        onClick={handleWishlistClick}
                        title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                        aria-label="Wishlist"
                    >
                        <FiHeart
                            size={18}
                            className={isWishlisted ? styles.heartFilled : styles.heartOutline}
                        />
                    </button>

                    {/* Full-Width Image linking to Product Details */}
                    <Link to={`/product/${product._id}`} className={styles.imageLink}>
                        <img
                            src={imageUrl}
                            alt={product.name}
                            className={styles.image}
                            loading="lazy"
                        />
                        {/* Photos Indicator Bottom-Right */}
                        <span className={styles.photosBadge}>
                            <FiCamera size={13} />
                            <span>Photos</span>
                        </span>
                    </Link>
                </div>

                {/* ── Card Content (Matching Clean White Background) ── */}
                <div className={styles.content}>
                    {/* Category Tag & Brand */}
                    <div className={styles.metaRow}>
                        <span className={styles.categoryTag}>{categoryLabel}</span>
                        <span className={styles.brand}>{product.brand}</span>
                    </div>

                    {/* Product Title */}
                    <Link to={`/product/${product._id}`}>
                        <h3 className={styles.title} title={product.name}>
                            {product.name}
                        </h3>
                    </Link>

                    {/* Short Description */}
                    <p className={styles.description}>
                        {product.description}
                    </p>

                    {/* Price & Strikethrough */}
                    <div className={styles.priceContainer}>
                        <span className={styles.currentPrice}>
                            ₹{currentPrice.toLocaleString()}
                        </span>
                        {hasOffer && (
                            <span className={styles.originalPrice}>
                                ₹{product.price.toLocaleString()}
                            </span>
                        )}
                    </div>

                    {/* Action Buttons: Details + Add to Cart */}
                    <div className={styles.actionRow}>
                        <Link to={`/product/${product._id}`} className={styles.viewBtn}>
                            Details
                        </Link>
                        <button
                            type="button"
                            onClick={handleAddToCart}
                            className={styles.cartBtn}
                            aria-label="Add to cart"
                        >
                            <FiShoppingCart size={16} />
                            <span>Add to Cart</span>
                        </button>
                    </div>
                </div>
            </div>
        </ParallaxTilt>
    );
};

export default ProductCard;
