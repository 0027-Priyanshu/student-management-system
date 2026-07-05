import {
    createContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import api from "../services/api.js";
import type { User } from "../types/index.js";

interface LoginCredentials {
    email: string;
    password: string;
}

interface RegisterPayload {
    name: string;
    email: string;
    password: string;
    role: "Admin" | "Student";
}

interface AuthContextValue {
    user: User | null;
    loading: boolean;
    isAuthenticated: boolean;
    isAdmin: boolean;
    login: (credentials: LoginCredentials) => Promise<void>;
    register: (payload: RegisterPayload) => Promise<void>;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextValue>({
    user: null,
    loading: true,
    isAuthenticated: false,
    isAdmin: false,
    login: async () => {},
    register: async () => {},
    logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // Rehydrate the session from localStorage on first load so a page
    // refresh doesn't kick the user back to the login screen.
    useEffect(() => {
        const token = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        if (token && storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
            }
        }

        setLoading(false);
    }, []);

    // Listen for forced logouts triggered by the API layer (e.g. an
    // expired/invalid token returning a 401 from the backend).
    useEffect(() => {
        const handleForcedLogout = () => setUser(null);
        window.addEventListener("auth:logout", handleForcedLogout);
        return () =>
            window.removeEventListener("auth:logout", handleForcedLogout);
    }, []);

    const login = async (credentials: LoginCredentials) => {
        const { data } = await api.post("/auth/login", credentials);
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user);
    };

    const register = async (payload: RegisterPayload) => {
        const { data } = await api.post("/auth/register", payload);
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    const value: AuthContextValue = {
        user,
        loading,
        isAuthenticated: !!user,
        isAdmin: user?.role === "Admin",
        login,
        register,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
};
