import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import api from "../services/api.js";
import Layout from "../components/Layout.js";
import SearchBar from "../components/SearchBar.js";
import CourseTable from "../components/CourseTable.js";
import { AuthContext } from "../context/AuthContext.js";
import type { Course } from "../types/index.js";

const Courses = () => {
    const { isAdmin } = useContext(AuthContext);
    const navigate = useNavigate();

    const [courses, setCourses] = useState<Course[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchCourses = async () => {
        setLoading(true);
        setError("");
        try {
            const { data } = await api.get("/courses");
            setCourses(data.courses);
        } catch (err: any) {
            setError(
                err?.response?.data?.message || "Failed to load courses."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    const handleDelete = async (course: Course) => {
        if (!window.confirm(`Delete course "${course.courseName}"?`)) return;

        try {
            await api.delete(`/courses/${course._id}`);
            fetchCourses();
        } catch (err: any) {
            alert(err?.response?.data?.message || "Failed to delete course.");
        }
    };

    const filteredCourses = courses.filter((course) => {
        const term = search.trim().toLowerCase();
        if (!term) return true;
        return (
            course.courseName.toLowerCase().includes(term) ||
            course.courseCode.toLowerCase().includes(term)
        );
    });

    return (
        <Layout>
            <div className="page-header page-header-row">
                <div>
                    <h2>Courses</h2>
                    <p className="page-subtitle">
                        {courses.length} course
                        {courses.length === 1 ? "" : "s"} in total
                    </p>
                </div>

                {isAdmin && (
                    <button
                        className="btn btn-primary"
                        onClick={() => navigate("/courses/new")}
                    >
                        <FiPlus /> Add Course
                    </button>
                )}
            </div>

            <div className="toolbar">
                <SearchBar
                    value={search}
                    onChange={setSearch}
                    placeholder="Search courses by name or code..."
                />
            </div>

            {error && <div className="form-error">{error}</div>}

            <div className="card">
                {loading ? (
                    <p className="muted">Loading courses...</p>
                ) : (
                    <CourseTable
                        courses={filteredCourses}
                        isAdmin={isAdmin}
                        onEdit={(course) =>
                            navigate(`/courses/edit/${course._id}`)
                        }
                        onDelete={handleDelete}
                    />
                )}
            </div>
        </Layout>
    );
};

export default Courses;
