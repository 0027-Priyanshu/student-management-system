import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiUsers, FiBookOpen, FiArrowRight } from "react-icons/fi";
import api from "../services/api.js";
import Layout from "../components/Layout.js";
import type { DashboardStats } from "../types/index.js";

const Dashboard = () => {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get("/dashboard");
                setStats(data.data);
            } catch (err: any) {
                setError(
                    err?.response?.data?.message ||
                        "Failed to load dashboard stats."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    return (
        <Layout>
            <div className="page-header">
                <h2>Dashboard</h2>
                <p className="page-subtitle">
                    A quick overview of your students and courses.
                </p>
            </div>

            {loading && <p className="muted">Loading dashboard...</p>}
            {error && <div className="form-error">{error}</div>}

            {stats && (
                <>
                    <div className="stat-grid">
                        <div className="stat-card">
                            <div className="stat-icon">
                                <FiUsers />
                            </div>
                            <div>
                                <div className="stat-value">
                                    {stats.totalStudents}
                                </div>
                                <div className="stat-label">
                                    Total Students
                                </div>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">
                                <FiBookOpen />
                            </div>
                            <div>
                                <div className="stat-value">
                                    {stats.totalCourses}
                                </div>
                                <div className="stat-label">
                                    Total Courses
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-header">
                            <h3>Recently Added Students</h3>
                            <Link to="/students" className="link-with-icon">
                                View all <FiArrowRight />
                            </Link>
                        </div>

                        {stats.recentStudents.length === 0 ? (
                            <p className="empty-state">No students yet.</p>
                        ) : (
                            <div className="table-wrapper">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Courses</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stats.recentStudents.map(
                                            (student) => (
                                                <tr key={student._id}>
                                                    <td data-label="Name">
                                                        {student.name}
                                                    </td>
                                                    <td data-label="Email">
                                                        {student.email}
                                                    </td>
                                                    <td data-label="Courses">
                                                        <div className="badge-list">
                                                            {student.courses
                                                                ?.length ? (
                                                                student.courses.map(
                                                                    (
                                                                        course
                                                                    ) => (
                                                                        <span
                                                                            className="badge"
                                                                            key={
                                                                                course._id
                                                                            }
                                                                        >
                                                                            {
                                                                                course.courseCode
                                                                            }
                                                                        </span>
                                                                    )
                                                                )
                                                            ) : (
                                                                <span className="muted">
                                                                    No courses
                                                                </span>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </>
            )}
        </Layout>
    );
};

export default Dashboard;
