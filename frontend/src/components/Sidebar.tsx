import { useContext } from "react";
import { NavLink } from "react-router-dom";
import {
    FiGrid,
    FiUsers,
    FiBookOpen,
    FiUser,
} from "react-icons/fi";
import { AuthContext } from "../context/AuthContext.js";

const Sidebar = () => {
    const { isAdmin } = useContext(AuthContext);

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? "sidebar-link active" : "sidebar-link";

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <span className="sidebar-logo-mark">SMS</span>
            </div>

            <nav className="sidebar-nav">
                {isAdmin && (
                    <NavLink to="/dashboard" className={linkClass}>
                        <FiGrid /> <span>Dashboard</span>
                    </NavLink>
                )}
                <NavLink to="/students" className={linkClass}>
                    <FiUsers /> <span>Students</span>
                </NavLink>
                <NavLink to="/courses" className={linkClass}>
                    <FiBookOpen /> <span>Courses</span>
                </NavLink>
                <NavLink to="/profile" className={linkClass}>
                    <FiUser /> <span>Profile</span>
                </NavLink>
            </nav>
        </aside>
    );
};

export default Sidebar;
