import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    FiArrowRight,
    FiAward,
    FiTag,
    FiShoppingCart,
    FiShield,
    FiHeadphones,
    FiTruck,
    FiHome,
    FiCompass,
    FiHeart,
    FiCheckCircle,
} from "react-icons/fi";
import styles from "./About.module.css";

const identityPillars = [
    {
        id: "vision",
        title: "Our Vision",
        description: "To be the most trusted and innovative electronics brand.",
        icon: "diamond",
    },
    {
        id: "mission",
        title: "Our Mission",
        description: "To deliver quality products with exceptional service.",
        icon: "rocket",
    },
    {
        id: "values",
        title: "Our Values",
        description: "Innovation, Integrity and Customer First.",
        icon: "handshake",
    },
    {
        id: "promise",
        title: "Our Promise",
        description: "Your satisfaction is our priority.",
        icon: "shield",
    },
];

const trustReasons = [
    {
        id: "quality",
        title: "Quality Products",
        subtitle: "Top Brands & Latest Tech",
        Icon: FiAward,
    },
    {
        id: "value",
        title: "Great Value",
        subtitle: "Competitive Prices",
        Icon: FiTag,
    },
    {
        id: "shopping",
        title: "Easy Shopping",
        subtitle: "Smooth Experience",
        Icon: FiShoppingCart,
    },
    {
        id: "payments",
        title: "Secure Payments",
        subtitle: "Safe & Reliable",
        Icon: FiShield,
    },
    {
        id: "support",
        title: "Customer Support",
        subtitle: "Always Here to Help",
        Icon: FiHeadphones,
    },
    {
        id: "delivery",
        title: "Reliable Delivery",
        subtitle: "On Time, Every Time",
        Icon: FiTruck,
    },
];

// Clean gold line icons matching the uploaded reference aesthetics
const PillarIcon = ({ type }) => {
    switch (type) {
        case "diamond":
            return <FiAward size={28} strokeWidth={1.7} />;
        case "rocket":
            return <FiCompass size={28} strokeWidth={1.7} />;
        case "handshake":
            return <FiHeart size={28} strokeWidth={1.7} />;
        case "shield":
        default:
            return <FiCheckCircle size={28} strokeWidth={1.7} />;
    }
};

const About = () => {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, []);

    const scrollToIdentity = () => {
        const el = document.getElementById("about-identity");
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div className={styles.aboutPage}>
            {/* ── 1. DARK LUXURY SHOWROOM HERO BANNER ───────────────── */}
            <section className={styles.heroBanner} aria-label="About TECHIO Hero">
                <img
                    src="/images/about-showroom-hero.jpg"
                    alt="TECHIO luxury electronics showroom"
                    className={styles.heroBgImage}
                />
                <div className={styles.heroOverlay} />

                <div className={styles.heroInner}>
                    {/* Left Wall Emblem accent matching the reference composition */}
                    <motion.div
                        className={styles.heroBrandMark}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.65, ease: "easeOut" }}
                    >
                        <div className={styles.heroOrbitalBadge}>
                            <svg width="34" height="30" viewBox="0 0 38 34" fill="none" aria-hidden="true">
                                <path
                                    d="M 11 11 C 15 5, 27 3, 33 8 C 37 11, 35 17, 28 22"
                                    stroke="#E0B45A"
                                    strokeWidth="2.8"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M 4 6 L 32 6 L 32 12.5 L 21.5 12.5 L 21.5 30 L 14.5 30 L 14.5 12.5 L 4 12.5 Z"
                                    fill="#FFFFFF"
                                />
                                <path
                                    d="M 28 22 C 23 26, 15 30, 8 27 C 3 24, 4 18, 11 11"
                                    stroke="#E0B45A"
                                    strokeWidth="2.8"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>
                        <span className={styles.heroBrandLabel}>
                            TECH<span className={styles.goldText}>IO</span>
                        </span>
                    </motion.div>

                    {/* Centered Title & Subtitle */}
                    <motion.div
                        className={styles.heroTitleBlock}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <h1 className={styles.heroTitle}>About Us</h1>
                        <p className={styles.heroSubtitle}>
                            Technology That Makes Everyday Living Better.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ── 2. OUR STORY SECTION ─────────────────────────────── */}
            <section className={styles.storySection}>
                <div className={styles.container}>
                    <div className={styles.storyGrid}>
                        <motion.div
                            className={styles.storyContent}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.55 }}
                        >
                            <div className={styles.eyebrowRow}>
                                <span className={styles.eyebrowDash} aria-hidden="true" />
                                <span className={styles.eyebrowText}>Our Story</span>
                            </div>

                            <h2 className={styles.sectionHeading}>
                                From a Passion for Technology to a Smarter Home
                            </h2>

                            <p className={styles.sectionBody}>
                                TECHIO was founded with a simple vision — to make cutting-edge
                                electronics and home appliances accessible to every home. We
                                believe technology should be simple, affordable and reliable,
                                helping you live a smarter and more comfortable life.
                            </p>

                            <button
                                type="button"
                                onClick={scrollToIdentity}
                                className={styles.outlinePillBtn}
                            >
                                <span>Learn More</span>
                                <FiArrowRight size={15} />
                            </button>
                        </motion.div>

                        <motion.div
                            className={styles.storyVisualWrap}
                            initial={{ opacity: 0, scale: 0.97 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className={styles.storyBackdropShape} aria-hidden="true" />
                            <div className={styles.storyImageFrame}>
                                <img
                                    src="/images/living-room-day.png.png"
                                    alt="Modern connected living room powered by TECHIO"
                                    className={styles.storyImage}
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── 3. IDENTITY, VISION AND VALUES (DARK NAVY BAND) ───── */}
            <section id="about-identity" className={styles.identitySection}>
                <div className={styles.identityWaveOverlay} aria-hidden="true" />
                <div className={styles.container}>
                    <motion.div
                        className={styles.identityHeader}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.55 }}
                    >
                        <div className={`${styles.eyebrowRow} ${styles.eyebrowCentered}`}>
                            <span className={styles.eyebrowDashGold} aria-hidden="true" />
                            <span className={styles.eyebrowTextGold}>ABOUT TECHIO</span>
                        </div>
                        <h2 className={styles.identityHeading}>
                            Our Identity, Vision and{" "}
                            <span className={styles.goldAccentText}>Values</span>
                        </h2>
                    </motion.div>

                    <div className={styles.pillarsGrid}>
                        {identityPillars.map((pillar, idx) => (
                            <motion.div
                                key={pillar.id}
                                className={styles.pillarCard}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.45, delay: idx * 0.08 }}
                            >
                                <div className={styles.pillarIconWrap}>
                                    <PillarIcon type={pillar.icon} />
                                </div>
                                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                                <p className={styles.pillarDesc}>{pillar.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 4. WHY CHOOSE TECHIO (3x2 TRUST GRID) ──────────────── */}
            <section className={styles.whySection}>
                <div className={styles.container}>
                    <div className={styles.whyGrid}>
                        <motion.div
                            className={styles.whyContent}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.55 }}
                        >
                            <div className={styles.eyebrowRow}>
                                <span className={styles.eyebrowDash} aria-hidden="true" />
                                <span className={styles.eyebrowText}>Why Choose TECHIO?</span>
                            </div>

                            <h2 className={styles.sectionHeading}>
                                More Than a Store — A Trusted Partner
                            </h2>

                            <p className={styles.sectionBody}>
                                We are committed to providing the best electronics and home
                                appliances with unmatched quality, great value and dedicated
                                support.
                            </p>

                            <Link to="/products" className={styles.goldPillBtn}>
                                <span>Shop Now</span>
                                <FiArrowRight size={15} />
                            </Link>
                        </motion.div>

                        <div className={styles.trustBentoGrid}>
                            {trustReasons.map(({ id, title, subtitle, Icon }, idx) => (
                                <motion.div
                                    key={id}
                                    className={styles.trustCard}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                                >
                                    <div className={styles.trustIconBox}>
                                        <Icon size={20} strokeWidth={1.9} />
                                    </div>
                                    <div className={styles.trustTextWrap}>
                                        <h3 className={styles.trustTitle}>{title}</h3>
                                        <p className={styles.trustSubtitle}>{subtitle}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 5. BOTTOM ROUNDED SHOWCASE CTA BANNER ──────────────── */}
            <section className={styles.bottomCtaSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.ctaBannerCard}
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                    >
                        <img
                            src="/images/about-appliances-banner.jpg"
                            alt="TECHIO smart refrigerators, washers, TVs, and home appliances"
                            className={styles.ctaBgImage}
                        />
                        <div className={styles.ctaGradientMask} aria-hidden="true" />

                        <div className={styles.ctaContentCol}>
                            <div className={styles.ctaBrandBadge}>
                                <span className={styles.ctaHomeIcon}>
                                    <FiHome size={14} />
                                </span>
                                <span className={styles.ctaBrandWord}>TECHIO</span>
                            </div>

                            <h2 className={styles.ctaHeading}>
                                Smarter Choices.
                                <br />A Better Tomorrow.
                            </h2>

                            <Link to="/products" className={styles.goldPillBtnLarge}>
                                <span>Explore Products</span>
                                <FiArrowRight size={16} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;
