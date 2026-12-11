import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiShield, FiLock, FiTruck, FiRotateCcw } from "react-icons/fi";
import Hero from "../../components/Hero/Hero";
import FeaturePromo from "../../components/FeaturePromo/FeaturePromo";
import CategorySlider from "../../components/CategorySlider/CategorySlider";
import ProductCard from "../../components/ProductCard/ProductCard";
import Loader3D from "../../components/Loader3D/Loader3D";
import ParallaxBackground from "../../components/Parallax/ParallaxBackground";
import { getAllProducts } from "../../services/productService";
import { getAllCategories } from "../../services/categoryService";
import { fallbackProducts } from "../../data/fallbackProducts";
import styles from "./Home.module.css";

const Home = () => {
    const [categories, setCategories] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("All");
    const [bannerOffset, setBannerOffset] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const fetchHomeData = async () => {
            try {
                setLoading(true);

                // Fetch categories and products in parallel
                const [catRes, prodRes] = await Promise.all([
                    getAllCategories().catch(() => null),
                    getAllProducts().catch(() => null),
                ]);

                if (catRes && catRes.success) {
                    setCategories(catRes.categories);
                }

                if (prodRes && prodRes.success && prodRes.products && prodRes.products.length > 0) {
                    setAllProducts(prodRes.products);
                } else {
                    setAllProducts(fallbackProducts);
                }
            } catch (error) {
                console.error("Failed to load home data:", error);
                setAllProducts(fallbackProducts);
            } finally {
                setLoading(false);
            }
        };

        fetchHomeData();
    }, []);


    // Fallback default categories if none loaded from API
    const defaultCategories = [
        {
            _id: "cat_mobiles",
            name: "Mobiles",
            subtitle: "Flagship Smartphones & 5G Tech",
            image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80",
        },
        {
            _id: "cat_laptops",
            name: "Laptops",
            subtitle: "High Performance Ultrabooks & Gaming Rigs",
            image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&auto=format&fit=crop&q=80",
        },
        {
            _id: "cat_computers",
            name: "Computers",
            subtitle: "Desktops, Workstations & 4K Monitors",
            image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80",
        },
        {
            _id: "cat_televisions",
            name: "Televisions",
            subtitle: "4K OLED, QLED & Smart Home Theaters",
            image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800&auto=format&fit=crop&q=80",
        },
        {
            _id: "cat_refrigerators",
            name: "Refrigerators",
            subtitle: "Multi-Door Frost Free Refrigerators",
            image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&auto=format&fit=crop&q=80",
        },
        {
            _id: "cat_washers",
            name: "Washing Machines",
            subtitle: "Front Load & AI Inverter Washers",
            image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800&auto=format&fit=crop&q=80",
        },
        {
            _id: "cat_ac",
            name: "Air Conditioners",
            subtitle: "Smart Inverter Split & Dual Cool ACs",
            image: "https://images.unsplash.com/photo-1614633833026-072044813589?w=800&auto=format&fit=crop&q=80",
        },
        {
            _id: "cat_kitchen",
            name: "Kitchen Appliances",
            subtitle: "Microwaves, Air Fryers & Coffee Makers",
            image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
        },
        {
            _id: "cat_headphones",
            name: "Headphones",
            subtitle: "Active Noise Cancelling & Studio Audio",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
        },
        {
            _id: "cat_smartwatches",
            name: "Smartwatches",
            subtitle: "Fitness Trackers & Cellular Watches",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
        },
        {
            _id: "cat_accessories",
            name: "Electronic Accessories",
            subtitle: "Fast Chargers, Docks, Cables & Hubs",
            image: "https://images.unsplash.com/photo-1544652478-6653e09f18a2?w=800&auto=format&fit=crop&q=80",
        },
    ];

    const displayCategories = categories.length > 0 ? categories : defaultCategories;

    const filterTabs = [
        "All",
        ...displayCategories.map((c) => c.name),
    ];

    // Filter products dynamically based on selected tab
    const getFilteredProducts = () => {
        const sourceProducts = allProducts.length > 0 ? allProducts : fallbackProducts;

        if (activeTab === "All") {
            return sourceProducts;
        }

        const filtered = sourceProducts.filter((product) => {
            const catName = typeof product.category === "object" ? product.category?.name : product.category;
            if (!catName) return false;
            return (
                catName.toLowerCase().includes(activeTab.toLowerCase()) ||
                activeTab.toLowerCase().includes(catName.toLowerCase())
            );
        });

        // If specific category yields no database product, return matching fallbacks for seamless UI
        if (filtered.length === 0) {
            return fallbackProducts.filter((p) =>
                p.category.toLowerCase().includes(activeTab.toLowerCase()) ||
                activeTab.toLowerCase().includes(p.category.toLowerCase())
            );
        }

        return filtered;
    };

    const displayedProducts = getFilteredProducts();

    return (
        <div className={styles.homePageWrapper}>
            {/* Ambient Parallax Background Layer */}
            <ParallaxBackground />

            {/* PART 1: Interactive Day & Night Luxury Living Room Hero */}
            <Hero />

            <div className={styles.home}>
                {/* PART 2: Dynamic Bento Feature Promo Showcase */}
                <FeaturePromo products={allProducts} />

                {/* PART 3: Shop by Category Slider */}
                <section id="categories" className={`${styles.section} ${styles.categoriesSection}`}>
                    <div className={styles.sectionHeader}>
                        <div>
                            <h2 className={styles.sectionTitle}>Shop by Category</h2>
                            <p className={styles.sectionSubtitle}>
                                Explore premium electronics, smart home appliances, and computing gear.
                            </p>
                        </div>
                    </div>
                    <CategorySlider categories={displayCategories} />
                </section>
            </div>

            {/* PART 4: Full-Bleed Sage Green Products Showcase Section */}
            <section className={styles.productsShowcaseSection}>
                <div className={styles.productsShowcaseInner}>
                    <div className={styles.productsHeaderRow}>
                        <div className={styles.productsTitleCol}>
                            <div className={styles.productsEyebrowRow}>
                                <span className={styles.productsEyebrow}>OUR PRODUCTS</span>
                                <span className={styles.productsEyebrowRule} aria-hidden="true"></span>
                            </div>
                            <h2 className={styles.productsHeroTitle}>
                                THE RIGHT PAIR.
                                <br />
                                EVERY STEP.
                            </h2>
                        </div>

                        {/* Category Filter Pills */}
                        <div className={styles.showcasePillsRow}>
                            {filterTabs.map((tab) => (
                                <button
                                    key={tab}
                                    type="button"
                                    className={`${styles.showcasePill} ${
                                        activeTab === tab ? styles.showcaseActivePill : ""
                                    }`}
                                    onClick={() => setActiveTab(tab)}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Dynamic 4-Column Product Grid */}
                    {loading ? (
                        <Loader3D size="md" text="Loading Smart Products..." />
                    ) : (
                        <div className={styles.showcaseProductGrid}>
                            {displayedProducts.map((product) => (
                                <ProductCard key={product._id} product={product} variant="showcase" />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <div className={styles.home}>

            {/* PART 5: Editorial Special Offer & Trust Section */}
            <section
                className={styles.editorialOfferSection}
                onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width - 0.5;
                    const y = (e.clientY - rect.top) / rect.height - 0.5;
                    setBannerOffset({ x, y });
                }}
                onMouseLeave={() => setBannerOffset({ x: 0, y: 0 })}
            >
                {/* Left Column: Sculpted Organic Image Frame */}
                <div className={styles.editorialMediaCol}>
                    <div className={styles.sculptedFrameOuter}>
                        <div className={styles.sculptedImageBox}>
                            <img
                                src="/offers-banner.png"
                                alt="Special Offers"
                                className={styles.sculptedImg}
                                style={{
                                    transform: `translate3d(${bannerOffset.x * -14}px, ${bannerOffset.y * -10}px, 0) scale(1.04)`,
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Center Column: Pill Badge, Serif Headline, Description & Pill CTA */}
                <div
                    className={styles.editorialCenterCol}
                    style={{
                        transform: `translate3d(${bannerOffset.x * 8}px, ${bannerOffset.y * 5}px, 0)`,
                    }}
                >
                    <span className={styles.editorialPill}>
                        <span className={styles.editorialPillDot} aria-hidden="true"></span>
                        Special Offer
                    </span>
                    <h2 className={styles.editorialTitle}>
                        Upgrade Your
                        <br />
                        Everyday
                    </h2>
                    <p className={styles.editorialDesc}>
                        Discover selected smart electronics, home appliances, and high-performance
                        computing devices at special prices. Hurry up and grab the best deals!
                    </p>
                    <Link to="/products" className={styles.editorialBtn}>
                        <span>Explore Special Offers</span>
                        <span className={styles.editorialBtnArrow} aria-hidden="true">&rarr;</span>
                    </Link>
                </div>

                {/* Subtle Vertical Hairline Divider */}
                <div className={styles.editorialDivider} aria-hidden="true"></div>

                {/* Right Column: Vertical Trust Features List */}
                <div className={styles.editorialTrustCol}>
                    <div className={styles.editorialTrustItem}>
                        <div className={styles.editorialTrustIcon}><FiShield /></div>
                        <div>
                            <p className={styles.trustTitle}>Original Products</p>
                            <p className={styles.trustSub}>Manufacturer guarantee</p>
                        </div>
                    </div>
                    <div className={styles.editorialTrustItem}>
                        <div className={styles.editorialTrustIcon}><FiTruck /></div>
                        <div>
                            <p className={styles.trustTitle}>Fast Delivery</p>
                            <p className={styles.trustSub}>Nationwide shipping</p>
                        </div>
                    </div>
                    <div className={styles.editorialTrustItem}>
                        <div className={styles.editorialTrustIcon}><FiLock /></div>
                        <div>
                            <p className={styles.trustTitle}>Secure Payment</p>
                            <p className={styles.trustSub}>100% reliable</p>
                        </div>
                    </div>
                    <div className={styles.editorialTrustItem}>
                        <div className={styles.editorialTrustIcon}><FiRotateCcw /></div>
                        <div>
                            <p className={styles.trustTitle}>Customer Support</p>
                            <p className={styles.trustSub}>Always here for you</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </div>
    );
};

export default Home;
