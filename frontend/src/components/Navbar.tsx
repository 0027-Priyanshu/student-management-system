import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiChevronDown, FiLogOut, FiUser } from "react-icons/fi";
import { AuthContext } from "../context/AuthContext.js";

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    const initials = user?.name
        ? user.name
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()
        : "?";

    return (
        <header className="navbar">
            <div className="navbar-title">Student Management System</div>

            <div className="navbar-user">
                <button
                    className="navbar-user-trigger"
                    onClick={() => setMenuOpen((prev) => !prev)}
                >
                    <span className="avatar">{initials}</span>
                    <span className="navbar-user-info">
                        <span className="navbar-user-name">
                            {user?.name || "User"}
                        </span>
                        <span className="navbar-user-role">{user?.role}</span>
                    </span>
                    <FiChevronDown />
                </button>

                {menuOpen && (
                    <div className="navbar-dropdown">
                        <button
                            onClick={() => {
                                setMenuOpen(false);
                                navigate("/profile");
                            }}
                        >
                            <FiUser /> Profile
                        </button>
                        <button onClick={handleLogout}>
                            <FiLogOut /> Logout
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Navbar;
