import { useState, useContext, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
    FiUser,
    FiMail,
    FiLock,
    FiShield,
    FiEye,
    FiEyeOff,
    FiArrowRight,
    FiZap,
    FiCheckCircle,
} from "react-icons/fi";
import { AuthContext } from "../../context/AuthContext";
import { getAuthPromoSlides } from "../../services/authPromoService";
import styles from "../Login/Login.module.css";

const GoogleIcon = () => (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
    </svg>
);

const Signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [otp, setOtp] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [step, setStep] = useState("form"); // "form" | "otp"
    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [infoMsg, setInfoMsg] = useState("");
    const [loading, setLoading] = useState(false);

    // Dynamic slides managed in Admin Panel
    const [slides, setSlides] = useState(() => getAuthPromoSlides());
    const [activeSlide, setActiveSlide] = useState(0);

    const { sendOtpUser, registerUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const redirect = searchParams.get("redirect") || "/";

    useEffect(() => {
        const handleUpdate = () => {
            const updated = getAuthPromoSlides();
            setSlides(updated);
            setActiveSlide(0);
        };
        window.addEventListener("auth_promo_slides_updated", handleUpdate);
        return () => window.removeEventListener("auth_promo_slides_updated", handleUpdate);
    }, []);

    useEffect(() => {
        if (!slides || slides.length === 0) return;
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 3600);
        return () => clearInterval(timer);
    }, [slides]);

    // Step 1: Send OTP to email
    const handleSendOtp = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMsg("");

        if (password !== confirmPassword) {
            setError("Passwords do not match. Please verify.");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        setLoading(true);
        try {
            const res = await sendOtpUser(name, email, password);
            setSuccessMsg(res.message || `Verification OTP code sent to ${email}`);
            if (res.otpCode) {
                setOtp(res.otpCode);
            }
            setStep("otp");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to send verification code. Try again.");
        } finally {
            setLoading(false);
        }
    };

    // Step 2: Verify OTP and create account
    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMsg("");

        if (!otp.trim() || otp.trim().length !== 6) {
            setError("Please enter the complete 6-digit OTP code.");
            return;
        }

        setLoading(true);
        try {
            await registerUser(name, email, password, otp.trim());
            navigate(redirect);
        } catch (err) {
            setError(err.response?.data?.message || "Invalid or expired OTP code.");
        } finally {
            setLoading(false);
        }
    };

    // Resend OTP
    const handleResendOtp = async () => {
        setError("");
        setSuccessMsg("");
        setLoading(true);
        try {
            const res = await sendOtpUser(name, email, password);
            setSuccessMsg(res.message || "A fresh 6-digit OTP code has been sent!");
            if (res.otpCode) setOtp(res.otpCode);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to resend OTP code.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignup = () => {
        setInfoMsg("Google registration: Please fill in your name and email to proceed.");
        setTimeout(() => setInfoMsg(""), 4500);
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
                        <span className={styles.headlineAccent}>
                            {step === "form" ? "Started with Electros" : "Verified & Ready"}
                        </span>
                    </h1>

                    <div className={styles.accentBar} />

                    <p className={styles.subtext}>
                        {step === "form"
                            ? "Sign up to shop Electronics & Smart Appliances"
                            : `Enter the 6-digit verification code sent to ${email}`}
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

                {/* ── ALERTS / MESSAGES ── */}
                {error && <div className={styles.errorBox}>{error}</div>}
                {successMsg && <div className={styles.infoBox}><FiCheckCircle size={15} /> {successMsg}</div>}
                {infoMsg && <div className={styles.infoBox}><FiCheckCircle size={15} /> {infoMsg}</div>}

                {/* ── STEP 1: INITIAL SIGNUP FORM ── */}
                {step === "form" ? (
                    <form onSubmit={handleSendOtp} className={styles.form}>
                        {/* Name Input */}
                        <div className={styles.inputCard}>
                            <div className={styles.inputIconBox}>
                                <FiUser size={18} />
                            </div>
                            <input
                                type="text"
                                required
                                className={styles.textInput}
                                placeholder="Full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        {/* Email Input */}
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

                        {/* Password Input */}
                        <div className={styles.inputCard}>
                            <div className={styles.inputIconBox}>
                                <FiLock size={18} />
                            </div>
                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                minLength={6}
                                className={styles.textInput}
                                placeholder="Password (min. 6 characters)"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button
                                type="button"
                                className={styles.togglePasswordBtn}
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label="Toggle password"
                            >
                                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                            </button>
                        </div>

                        {/* Confirm Password Input */}
                        <div className={styles.inputCard}>
                            <div className={styles.inputIconBox}>
                                <FiShield size={18} />
                            </div>
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                required
                                minLength={6}
                                className={styles.textInput}
                                placeholder="Confirm password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                            <button
                                type="button"
                                className={styles.togglePasswordBtn}
                                onClick={() => setShowConfirmPassword((prev) => !prev)}
                                aria-label="Toggle confirm password"
                            >
                                {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                            </button>
                        </div>

                        {/* Primary Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={styles.submitBtn}
                        >
                            <span>{loading ? "Sending Code..." : "Create Account"}</span>
                            <FiArrowRight size={19} className={styles.btnArrow} />
                        </button>
                    </form>
                ) : (
                    /* ── STEP 2: 6-DIGIT OTP VERIFICATION FORM ── */
                    <form onSubmit={handleVerifyOtp} className={styles.form}>
                        <div className={styles.otpWrapper}>
                            <label style={{ fontSize: "0.88rem", fontWeight: "750", color: "#15803d" }}>
                                Enter 6-Digit Verification Code:
                            </label>
                            <input
                                type="text"
                                required
                                maxLength={6}
                                className={styles.otpInputLarge}
                                placeholder="••••••"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                autoFocus
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={styles.submitBtn}
                        >
                            <span>{loading ? "Verifying..." : "Verify & Complete"}</span>
                            <FiArrowRight size={19} className={styles.btnArrow} />
                        </button>

                        <div className={styles.resendContainer}>
                            <button
                                type="button"
                                onClick={() => setStep("form")}
                                className={styles.resendBtnLink}
                            >
                                ← Edit Info
                            </button>
                            <button
                                type="button"
                                onClick={handleResendOtp}
                                disabled={loading}
                                className={styles.resendBtnLink}
                            >
                                Resend Code
                            </button>
                        </div>
                    </form>
                )}

                {/* ── OR DIVIDER ── */}
                {step === "form" && (
                    <>
                        <div className={styles.dividerRow}>
                            <span className={styles.dividerLine} />
                            <span className={styles.dividerText}>Or</span>
                            <span className={styles.dividerLine} />
                        </div>

                        {/* ── GOOGLE BUTTON ── */}
                        <button
                            type="button"
                            onClick={handleGoogleSignup}
                            className={styles.googleBtn}
                        >
                            <GoogleIcon />
                            <span>Continue with Google</span>
                        </button>
                    </>
                )}

                {/* ── FOOTER ROW ── */}
                <div className={styles.footerRow}>
                    <span className={styles.footerPrompt}>Already have an account ?</span>
                    <Link to={`/login?redirect=${redirect}`} className={styles.footerActionLink}>
                        Log in
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Signup;
