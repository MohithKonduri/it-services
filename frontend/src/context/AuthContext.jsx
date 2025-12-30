import { createContext, useState, useEffect } from "react";
import api from "../api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const { data } = await api.post("/auth/login", { email, password });
            setUser(data);
            localStorage.setItem("user", JSON.stringify(data));
            return { success: true };
        } catch (error) {
            console.error("Login failed", error);
            return {
                success: false,
                message: error.response?.data?.message || "Login failed",
            };
        }
    };

    const loginDemo = (role) => {
        const demoUser = {
            id: 999,
            name: `Demo ${role.toUpperCase()}`,
            email: `${role}@demo.com`,
            role: role,
            department: role === 'hod' ? 'Computer Science' : null,
            token: 'demo_token'
        };
        setUser(demoUser);
        localStorage.setItem("user", JSON.stringify(demoUser));
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ user, login, loginDemo, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
