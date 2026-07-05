import { FiEdit2, FiTrash2 } from "react-icons/fi";
import type { Student } from "../types/index.js";

interface StudentTableProps {
    students: Student[];
    isAdmin: boolean;
    onEdit: (student: Student) => void;
    onDelete: (student: Student) => void;
}

const StudentTable = ({
    students,
    isAdmin,
    onEdit,
    onDelete,
}: StudentTableProps) => {
    if (students.length === 0) {
        return <p className="empty-state">No students found.</p>;
    }

    return (
        <div className="table-wrapper">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Gender</th>
                        <th>Courses</th>
                        {isAdmin && <th className="actions-col">Actions</th>}
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student._id}>
                            <td data-label="Name">{student.name}</td>
                            <td data-label="Email">{student.email}</td>
                            <td data-label="Phone">{student.phone}</td>
                            <td data-label="Gender">{student.gender}</td>
                            <td data-label="Courses">
                                <div className="badge-list">
                                    {student.courses?.length ? (
                                        student.courses.map((course) => (
                                            <span
                                                className="badge"
                                                key={course._id}
                                            >
                                                {course.courseCode}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="muted">
                                            No courses
                                        </span>
                                    )}
                                </div>
                            </td>
                            {isAdmin && (
                                <td
                                    data-label="Actions"
                                    className="actions-col"
                                >
                                    <button
                                        className="icon-btn"
                                        title="Edit"
                                        onClick={() => onEdit(student)}
                                    >
                                        <FiEdit2 />
                                    </button>
                                    <button
                                        className="icon-btn danger"
                                        title="Delete"
                                        onClick={() => onDelete(student)}
                                    >
                                        <FiTrash2 />
                                    </button>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StudentTable;
