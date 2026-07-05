import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiSave } from "react-icons/fi";
import api from "../services/api.js";
import Layout from "../components/Layout.js";

interface CourseFormState {
    courseName: string;
    courseCode: string;
    description: string;
    duration: string;
}

const emptyForm: CourseFormState = {
    courseName: "",
    courseCode: "",
    description: "",
    duration: "",
};

const CourseForm = () => {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();

    const [form, setForm] = useState<CourseFormState>(emptyForm);
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isEdit) return;

        const fetchCourse = async () => {
            try {
                const { data } = await api.get(`/courses/${id}`);
                const course = data.course;
                setForm({
                    courseName: course.courseName,
                    courseCode: course.courseCode,
                    description: course.description,
                    duration: course.duration,
                });
            } catch (err: any) {
                setError(
                    err?.response?.data?.message ||
                        "Failed to load course details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [id, isEdit]);

    const updateField = (field: keyof CourseFormState, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        try {
            if (isEdit) {
                await api.put(`/courses/${id}`, form);
            } else {
                await api.post("/courses", form);
            }
            navigate("/courses");
        } catch (err: any) {
            setError(
                err?.response?.data?.message || "Failed to save course."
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
                    onClick={() => navigate("/courses")}
                >
                    <FiArrowLeft /> Back to Courses
                </button>
                <h2>{isEdit ? "Edit Course" : "Add Course"}</h2>
            </div>

            <div className="card form-card">
                {loading ? (
                    <p className="muted">Loading course details...</p>
                ) : (
                    <form onSubmit={handleSubmit}>
                        {error && <div className="form-error">{error}</div>}

                        <div className="form-grid">
                            <label className="field">
                                <span className="field-label">
                                    Course Name
                                </span>
                                <input
                                    type="text"
                                    value={form.courseName}
                                    onChange={(e) =>
                                        updateField(
                                            "courseName",
                                            e.target.value
                                        )
                                    }
                                    required
                                />
                            </label>

                            <label className="field">
                                <span className="field-label">
                                    Course Code
                                </span>
                                <input
                                    type="text"
                                    value={form.courseCode}
                                    onChange={(e) =>
                                        updateField(
                                            "courseCode",
                                            e.target.value
                                        )
                                    }
                                    required
                                />
                            </label>

                            <label className="field">
                                <span className="field-label">Duration</span>
                                <input
                                    type="text"
                                    placeholder="e.g. 6 months"
                                    value={form.duration}
                                    onChange={(e) =>
                                        updateField(
                                            "duration",
                                            e.target.value
                                        )
                                    }
                                    required
                                />
                            </label>

                            <label className="field field-span-2">
                                <span className="field-label">
                                    Description
                                </span>
                                <textarea
                                    value={form.description}
                                    onChange={(e) =>
                                        updateField(
                                            "description",
                                            e.target.value
                                        )
                                    }
                                    rows={4}
                                    required
                                />
                            </label>
                        </div>

                        <div className="form-actions">
                            <button
                                type="button"
                                className="btn btn-ghost"
                                onClick={() => navigate("/courses")}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={saving}
                            >
                                <FiSave />
                                {saving ? "Saving..." : "Save Course"}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </Layout>
    );
};

export default CourseForm;
