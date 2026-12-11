import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

const Footer = () => {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail("");
        }
    };

    return (
        <footer id="footer" className={styles.footer}>
            <div className={styles.container}>

                {/* Column 1 — Brand */}
                <div className={styles.brandCol}>
                    <div className={styles.logoWrap}>
                        <span className={styles.logoIcon}>⚡</span>
                        <span className={styles.logoText}>TECH<span style={{ color: "#C5A059" }}>IO</span></span>
                    </div>
                    <p className={styles.brandDesc}>
                        Your technology partner for smart electronics and gadgets.
                    </p>
                </div>

                {/* Column 2 — Quick Links */}
                <div className={styles.col}>
                    <h4 className={styles.colHeading}>Quick Links</h4>
                    <ul className={styles.linkList}>
                        <li><Link to="/" className={styles.link}>Home</Link></li>
                        <li><Link to="/products" className={styles.link}>Products</Link></li>
                        <li><Link to="/about" className={styles.link}>About Us</Link></li>
                        <li><Link to="/cart" className={styles.link}>My Cart</Link></li>
                        <li><Link to="/orders" className={styles.link}>My Orders</Link></li>
                        <li><Link to="/profile" className={styles.link}>My Account</Link></li>
                    </ul>
                </div>

                {/* Column 3 — Follow Us */}
                <div className={styles.col}>
                    <h4 className={styles.colHeading}>Follow Us</h4>
                    <div className={styles.socialRow}>
                        {/* Facebook */}
                        <a href="#" className={styles.socialBtn} aria-label="Facebook">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                            </svg>
                        </a>
                        {/* YouTube */}
                        <a href="#" className={styles.socialBtn} aria-label="YouTube">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
                            </svg>
                        </a>
                        {/* Instagram */}
                        <a href="#" className={styles.socialBtn} aria-label="Instagram">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                <circle cx="12" cy="12" r="4" />
                                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                            </svg>
                        </a>
                        {/* TikTok */}
                        <a href="#" className={styles.socialBtn} aria-label="TikTok">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.22 8.22 0 0 0 4.81 1.54V6.79a4.85 4.85 0 0 1-1.04-.1z" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Column 4 — Newsletter */}
                <div className={styles.col}>
                    <h4 className={styles.colHeading}>Newsletter</h4>
                    <p className={styles.newsletterDesc}>
                        Receive our best products and special offers.
                    </p>
                    {subscribed ? (
                        <p className={styles.subscribedMsg}>✓ Thank you for subscribing!</p>
                    ) : (
                        <form onSubmit={handleSubmit} className={styles.newsletterForm}>
                            <input
                                type="email"
                                className={styles.newsletterInput}
                                placeholder="Enter your email"
                                value={email}
                                required
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <button type="submit" className={styles.newsletterBtn} aria-label="Subscribe">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </button>
                        </form>
                    )}
                </div>
            </div>

            {/* Bottom bar */}
            <div className={styles.bottomBar}>
                <p>© {new Date().getFullYear()} TechNova. All rights reserved.</p>
                <div className={styles.bottomLinks}>
                    <a href="#" className={styles.bottomLink}>General Conditions</a>
                    <a href="#" className={styles.bottomLink}>Privacy Policy</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
