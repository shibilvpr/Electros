import { useState, useContext, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
    FiMail,
    FiLock,
    FiEye,
    FiEyeOff,
    FiArrowRight,
    FiZap,
    FiCheckCircle,
} from "react-icons/fi";
import { AuthContext } from "../../context/AuthContext";
import { getAuthPromoSlides } from "../../services/authPromoService";
import styles from "./Login.module.css";

const GoogleIcon = () => (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
    </svg>
);

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [infoMsg, setInfoMsg] = useState("");
    const [loading, setLoading] = useState(false);

    // Dynamic slides managed in Admin Panel
    const [slides, setSlides] = useState(() => getAuthPromoSlides());
    const [activeSlide, setActiveSlide] = useState(0);

    const { loginUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const redirect = searchParams.get("redirect") || "/";

    // Listen to admin promo slides updates
    useEffect(() => {
        const handleUpdate = () => {
            const updated = getAuthPromoSlides();
            setSlides(updated);
            setActiveSlide(0);
        };
        window.addEventListener("auth_promo_slides_updated", handleUpdate);
        return () => window.removeEventListener("auth_promo_slides_updated", handleUpdate);
    }, []);

    // Auto rotate showcase slides
    useEffect(() => {
        if (!slides || slides.length === 0) return;
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 3600);
        return () => clearInterval(timer);
    }, [slides]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setInfoMsg("");
        setLoading(true);

        try {
            await loginUser(email, password);
            navigate(redirect);
        } catch (err) {
            setError(err.response?.data?.message || "Invalid email or password. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        setInfoMsg("Google sign-in: Please enter your registered email and password.");
        setTimeout(() => setInfoMsg(""), 4500);
    };

    const handleForgotPassword = () => {
        setInfoMsg("To reset your password, contact support at support@electros.com or check your registered email.");
        setTimeout(() => setInfoMsg(""), 5000);
    };

    const currentSlide = slides[activeSlide] || slides[0] || {};

    return (
        <div className={styles.pageWrapper}>
            <div className={styles.authCard}>
                {/* ── TOP HEADER & BRANDING (CENTERED) ── */}
                <div className={styles.headerSection}>
                    <div className={styles.brandRow}>
                        <div className={styles.brandIconWrap}>
                            <FiZap size={18} />
                        </div>
                        <span className={styles.brandName}>
                            elec<span className={styles.brandDot}>t</span>ros
                        </span>
                    </div>

                    <h1 className={styles.headline}>
                        Let's get you <br />
                        <span className={styles.headlineAccent}>Started with Electros</span>
                    </h1>

                    <div className={styles.accentBar} />

                    <p className={styles.subtext}>
                        Sign in to shop Electronics & Smart Appliances
                    </p>
                </div>

                {/* ── CENTER E-COMMERCE SHOWCASE WITH MANAGED IMAGES ── */}
                {currentSlide && (
                    <div className={styles.showcaseBox}>
                        <div className={styles.showcaseIllustration}>
                            <div className={styles.showcaseImgWrapper}>
                                <img
                                    src={currentSlide.image}
                                    alt={currentSlide.badge || "Category"}
                                    className={styles.showcaseImg}
                                    key={currentSlide.image}
                                    onError={(e) => {
                                        e.target.src = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800";
                                    }}
                                />
                                <div className={styles.bagBadge}>
                                    {currentSlide.badge || "Electronics & Tech"}
                                </div>
                            </div>
                        </div>

                        <h3 className={styles.showcaseTitle}>{currentSlide.tagline}</h3>
                        <p className={styles.showcaseSubtitle}>{currentSlide.subtitle}</p>

                        {/* Pagination Indicator Dots */}
                        {slides.length > 1 && (
                            <div className={styles.dotsRow}>
                                {slides.map((_, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        className={`${styles.dot} ${idx === activeSlide ? styles.activeDot : ""}`}
                                        onClick={() => setActiveSlide(idx)}
                                        aria-label={`Slide ${idx + 1}`}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* ── NOTICES / MESSAGES ── */}
                {error && <div className={styles.errorBox}>{error}</div>}
                {infoMsg && <div className={styles.infoBox}><FiCheckCircle size={15} /> {infoMsg}</div>}

                {/* ── LOGIN FORM ── */}
                <form onSubmit={handleSubmit} className={styles.form}>
                    {/* Email Input Field */}
                    <div className={styles.inputCard}>
                        <div className={styles.inputIconBox}>
                            <FiMail size={18} />
                        </div>
                        <input
                            type="email"
                            required
                            className={styles.textInput}
                            placeholder="Email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    {/* Password Input Field with Show/Hide toggle */}
                    <div className={styles.inputCard}>
                        <div className={styles.inputIconBox}>
                            <FiLock size={18} />
                        </div>
                        <input
                            type={showPassword ? "text" : "password"}
                            required
                            className={styles.textInput}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button
                            type="button"
                            className={styles.togglePasswordBtn}
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                        </button>
                    </div>

                    {/* Forgot Password Link */}
                    <div className={styles.forgotRow}>
                        <button
                            type="button"
                            className={styles.forgotBtn}
                            onClick={handleForgotPassword}
                        >
                            Forgot password ?
                        </button>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={styles.submitBtn}
                    >
                        <span>{loading ? "Signing in..." : "Log in"}</span>
                        <FiArrowRight size={19} className={styles.btnArrow} />
                    </button>
                </form>

                {/* ── OR DIVIDER ── */}
                <div className={styles.dividerRow}>
                    <span className={styles.dividerLine} />
                    <span className={styles.dividerText}>Or</span>
                    <span className={styles.dividerLine} />
                </div>

                {/* ── GOOGLE BUTTON ── */}
                <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className={styles.googleBtn}
                >
                    <GoogleIcon />
                    <span>Continue with Google</span>
                </button>

                {/* ── FOOTER NAVIGATION LINK ── */}
                <div className={styles.footerRow}>
                    <span className={styles.footerPrompt}>Don't have an account ?</span>
                    <Link to={`/signup?redirect=${redirect}`} className={styles.footerActionLink}>
                        Create account
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
