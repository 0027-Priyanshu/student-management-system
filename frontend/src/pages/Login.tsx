import { useContext, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiLock, FiMail, FiLogIn } from "react-icons/fi";
import { AuthContext } from "../context/AuthContext.js";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await login({ email, password });
            navigate("/dashboard");
        } catch (err: any) {
            setError(
                err?.response?.data?.message ||
                    "Invalid email or password. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-brand">
                    <span className="auth-brand-mark">SMS</span>
                    <h1>Student Management System</h1>
                    <p>Sign in to manage students, courses, and more.</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {error && <div className="form-error">{error}</div>}

                    <label className="field">
                        <span className="field-label">Email</span>
                        <div className="field-input">
                            <FiMail />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                                autoFocus
                            />
                        </div>
                    </label>

                    <label className="field">
                        <span className="field-label">Password</span>
                        <div className="field-input">
                            <FiLock />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </label>

                    <button
                        type="submit"
                        className="btn btn-primary btn-block"
                        disabled={submitting}
                    >
                        <FiLogIn />
                        {submitting ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                <p className="auth-hint">
                    Default admin login: <code>admin@gmail.com</code> /{" "}
                    <code>admin123</code>
                </p>

                <p className="auth-hint">
                    Don't have an account? <Link to="/register">Create one</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
