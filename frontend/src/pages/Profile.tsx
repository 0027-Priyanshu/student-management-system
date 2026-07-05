import { useContext } from "react";
import { FiMail, FiShield, FiUser } from "react-icons/fi";
import Layout from "../components/Layout.js";
import { AuthContext } from "../context/AuthContext.js";

const Profile = () => {
    const { user } = useContext(AuthContext);

    const initials = user?.name
        ? user.name
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()
        : "?";

    return (
        <Layout>
            <div className="page-header">
                <h2>Profile</h2>
                <p className="page-subtitle">
                    Your account details on the Student Management System.
                </p>
            </div>

            <div className="card profile-card">
                <div className="profile-avatar">{initials}</div>

                <div className="profile-details">
                    <div className="profile-row">
                        <FiUser />
                        <div>
                            <div className="field-label">Name</div>
                            <div>{user?.name}</div>
                        </div>
                    </div>

                    <div className="profile-row">
                        <FiMail />
                        <div>
                            <div className="field-label">Email</div>
                            <div>{user?.email}</div>
                        </div>
                    </div>

                    <div className="profile-row">
                        <FiShield />
                        <div>
                            <div className="field-label">Role</div>
                            <div>
                                <span className="badge">{user?.role}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Profile;
