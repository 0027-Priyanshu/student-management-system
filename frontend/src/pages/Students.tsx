import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import api from "../services/api.js";
import Layout from "../components/Layout.js";
import SearchBar from "../components/SearchBar.js";
import Pagination from "../components/Pagination.js";
import StudentTable from "../components/StudentTable.js";
import { AuthContext } from "../context/AuthContext.js";
import type { Course, Student } from "../types/index.js";

const Students = () => {
    const { isAdmin } = useContext(AuthContext);
    const navigate = useNavigate();

    const [students, setStudents] = useState<Student[]>([]);
    const [courses, setCourses] = useState<Course[]>([]);
    const [search, setSearch] = useState("");
    const [courseFilter, setCourseFilter] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalStudents, setTotalStudents] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Load the course list once, used to populate the filter dropdown.
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const { data } = await api.get("/courses");
                setCourses(data.courses);
            } catch {
                // Non-fatal: the page still works without the filter options.
            }
        };
        fetchCourses();
    }, []);

    const fetchStudents = async () => {
        setLoading(true);
        setError("");
        try {
            const { data } = await api.get("/students", {
                params: {
                    page,
                    limit: 8,
                    search,
                    course: courseFilter || undefined,
                },
            });
            setStudents(data.students);
            setTotalPages(data.totalPages || 1);
            setTotalStudents(data.totalStudents || 0);
        } catch (err: any) {
            setError(
                err?.response?.data?.message || "Failed to load students."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page]);

    // Reset to page 1 whenever the search term or course filter changes,
    // then refetch.
    useEffect(() => {
        const timeout = setTimeout(() => {
            if (page !== 1) {
                setPage(1);
            } else {
                fetchStudents();
            }
        }, 300);
        return () => clearTimeout(timeout);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search, courseFilter]);

    const handleDelete = async (student: Student) => {
        if (!window.confirm(`Delete student "${student.name}"?`)) return;

        try {
            await api.delete(`/students/${student._id}`);
            fetchStudents();
        } catch (err: any) {
            alert(
                err?.response?.data?.message || "Failed to delete student."
            );
        }
    };

    return (
        <Layout>
            <div className="page-header page-header-row">
                <div>
                    <h2>Students</h2>
                    <p className="page-subtitle">
                        {totalStudents} student
                        {totalStudents === 1 ? "" : "s"} in total
                    </p>
                </div>

                {isAdmin && (
                    <button
                        className="btn btn-primary"
                        onClick={() => navigate("/students/new")}
                    >
                        <FiPlus /> Add Student
                    </button>
                )}
            </div>

            <div className="toolbar">
                <SearchBar
                    value={search}
                    onChange={setSearch}
                    placeholder="Search students by name..."
                />

                <select
                    className="filter-select"
                    value={courseFilter}
                    onChange={(e) => setCourseFilter(e.target.value)}
                    aria-label="Filter by course"
                >
                    <option value="">All Courses</option>
                    {courses.map((course) => (
                        <option key={course._id} value={course._id}>
                            {course.courseName} ({course.courseCode})
                        </option>
                    ))}
                </select>
            </div>

            {error && <div className="form-error">{error}</div>}

            <div className="card">
                {loading ? (
                    <p className="muted">Loading students...</p>
                ) : (
                    <>
                        <StudentTable
                            students={students}
                            isAdmin={isAdmin}
                            onEdit={(student) =>
                                navigate(`/students/edit/${student._id}`)
                            }
                            onDelete={handleDelete}
                        />
                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            onPageChange={setPage}
                        />
                    </>
                )}
            </div>
        </Layout>
    );
};

export default Students;
