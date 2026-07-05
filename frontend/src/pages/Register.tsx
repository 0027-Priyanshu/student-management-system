import { useContext, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiLock, FiMail, FiUser, FiUserPlus } from "react-icons/fi";
import { AuthContext } from "../context/AuthContext.js";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<"Admin" | "Student">("Student");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await register({ name, email, password, role });
            navigate(role === "Admin" ? "/dashboard" : "/students");
        } catch (err: any) {
            setError(
                err?.response?.data?.message ||
                    "Could not create your account. Please try again."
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
                    <h1>Create an Account</h1>
                    <p>Register to access the Student Management System.</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {error && <div className="form-error">{error}</div>}

                    <label className="field">
                        <span className="field-label">Full Name</span>
                        <div className="field-input">
                            <FiUser />
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Jane Doe"
                                required
                                autoFocus
                            />
                        </div>
                    </label>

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
                                minLength={6}
                                required
                            />
                        </div>
                    </label>

                    <label className="field">
                        <span className="field-label">Role</span>
                        <select
                            value={role}
                            onChange={(e) =>
                                setRole(e.target.value as "Admin" | "Student")
                            }
                        >
                            <option value="Student">Student</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </label>

                    <button
                        type="submit"
                        className="btn btn-primary btn-block"
                        disabled={submitting}
                    >
                        <FiUserPlus />
                        {submitting ? "Creating account..." : "Create Account"}
                    </button>
                </form>

                <p className="auth-hint">
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
