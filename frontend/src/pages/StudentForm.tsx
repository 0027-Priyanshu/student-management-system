import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiSave } from "react-icons/fi";
import api from "../services/api.js";
import Layout from "../components/Layout.js";
import type { Course } from "../types/index.js";

interface StudentFormState {
    name: string;
    email: string;
    phone: string;
    gender: "Male" | "Female" | "Other";
    address: string;
    courses: string[];
}

const emptyForm: StudentFormState = {
    name: "",
    email: "",
    phone: "",
    gender: "Male",
    address: "",
    courses: [],
};

const StudentForm = () => {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();

    const [form, setForm] = useState<StudentFormState>(emptyForm);
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const { data } = await api.get("/courses");
                setCourses(data.courses);
            } catch {
                // Non-fatal: the form still works without course options.
            }
        };
        fetchCourses();
    }, []);

    useEffect(() => {
        if (!isEdit) return;

        const fetchStudent = async () => {
            try {
                const { data } = await api.get(`/students/${id}`);
                const student = data.student;
                setForm({
                    name: student.name,
                    email: student.email,
                    phone: student.phone,
                    gender: student.gender,
                    address: student.address,
                    courses: student.courses.map((c: Course) => c._id),
                });
            } catch (err: any) {
                setError(
                    err?.response?.data?.message ||
                        "Failed to load student details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchStudent();
    }, [id, isEdit]);

    const updateField = (
        field: keyof StudentFormState,
        value: string
    ) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const toggleCourse = (courseId: string) => {
        setForm((prev) => {
            const already = prev.courses.includes(courseId);
            return {
                ...prev,
                courses: already
                    ? prev.courses.filter((c) => c !== courseId)
                    : [...prev.courses, courseId],
            };
        });
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        try {
            if (isEdit) {
                await api.put(`/students/${id}`, form);
            } else {
                await api.post("/students", form);
            }
            navigate("/students");
        } catch (err: any) {
            setError(
                err?.response?.data?.message || "Failed to save student."
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <Layout>
            <div className="page-header">
                <button
                    className="btn btn-ghost"
                    onClick={() => navigate("/students")}
                >
                    <FiArrowLeft /> Back to Students
                </button>
                <h2>{isEdit ? "Edit Student" : "Add Student"}</h2>
            </div>

            <div className="card form-card">
                {loading ? (
                    <p className="muted">Loading student details...</p>
                ) : (
                    <form onSubmit={handleSubmit}>
                        {error && (
                            <div className="form-error">{error}</div>
                        )}

                        <div className="form-grid">
                            <label className="field">
                                <span className="field-label">Full Name</span>
                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={(e) =>
                                        updateField("name", e.target.value)
                                    }
                                    required
                                />
                            </label>

                            <label className="field">
                                <span className="field-label">Email</span>
                                <input
                                    type="email"
                                    value={form.email}
                                    onChange={(e) =>
                                        updateField("email", e.target.value)
                                    }
                                    required
                                />
                            </label>

                            <label className="field">
                                <span className="field-label">Phone</span>
                                <input
                                    type="tel"
                                    value={form.phone}
                                    onChange={(e) =>
                                        updateField("phone", e.target.value)
                                    }
                                    required
                                />
                            </label>

                            <label className="field">
                                <span className="field-label">Gender</span>
                                <select
                                    value={form.gender}
                                    onChange={(e) =>
                                        updateField("gender", e.target.value)
                                    }
                                >
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </label>

                            <label className="field field-span-2">
                                <span className="field-label">Address</span>
                                <textarea
                                    value={form.address}
                                    onChange={(e) =>
                                        updateField("address", e.target.value)
                                    }
                                    rows={3}
                                    required
                                />
                            </label>
                        </div>

                        <div className="field-label" style={{ marginTop: 16 }}>
                            Enrolled Courses
                        </div>
                        {courses.length === 0 ? (
                            <p className="muted">
                                No courses available yet.
                            </p>
                        ) : (
                            <div className="checkbox-grid">
                                {courses.map((course) => (
                                    <label
                                        className="checkbox-item"
                                        key={course._id}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={form.courses.includes(
                                                course._id
                                            )}
                                            onChange={() =>
                                                toggleCourse(course._id)
                                            }
                                        />
                                        <span>
                                            {course.courseName} (
                                            {course.courseCode})
                                        </span>
                                    </label>
                                ))}
                            </div>
                        )}

                        <div className="form-actions">
                            <button
                                type="button"
                                className="btn btn-ghost"
                                onClick={() => navigate("/students")}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={saving}
                            >
                                <FiSave />
                                {saving ? "Saving..." : "Save Student"}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </Layout>
    );
};

export default StudentForm;
