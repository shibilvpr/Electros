import { createContext, useState, useEffect } from "react";
import {
    login as loginApi,
    sendOtp as sendOtpApi,
    register as registerApi,
    getProfile as getProfileApi,
    toggleWishlist as toggleWishlistApi,
} from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("electros_user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [token, setToken] = useState(() => {
        return localStorage.getItem("electros_token") || null;
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            if (token) {
                try {
                    const data = await getProfileApi();
                    setUser(data.user);
                    localStorage.setItem("electros_user", JSON.stringify(data.user));
                } catch (error) {
                    console.error("Failed to restore session:", error);
                    logout();
                }
            }
            setLoading(false);
        };

        fetchUser();
    }, [token]);

    const loginUser = async (email, password) => {
        const data = await loginApi(email, password);
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem("electros_token", data.token);
        localStorage.setItem("electros_user", JSON.stringify(data.user));
        return data;
    };

    const sendOtpUser = async (name, email, password) => {
        return await sendOtpApi(name, email, password);
    };

    const registerUser = async (name, email, password, otp) => {
        const data = await registerApi(name, email, password, otp);
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem("electros_token", data.token);
        localStorage.setItem("electros_user", JSON.stringify(data.user));
        return data;
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem("electros_token");
        localStorage.removeItem("electros_user");
    };

    const toggleWishlist = async (productId) => {
        if (!token) return false;
        try {
            const data = await toggleWishlistApi(productId);
            const updatedUser = { ...user, wishlist: data.wishlist };
            setUser(updatedUser);
            localStorage.setItem("electros_user", JSON.stringify(updatedUser));
            return data;
        } catch (error) {
            console.error("Wishlist error:", error);
            return false;
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                loginUser,
                sendOtpUser,
                registerUser,
                logout,
                toggleWishlist,
                isAdmin: user?.role === "admin",
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
