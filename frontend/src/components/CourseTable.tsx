import { FiEdit2, FiTrash2 } from "react-icons/fi";
import type { Course } from "../types/index.js";

interface CourseTableProps {
    courses: Course[];
    isAdmin: boolean;
    onEdit: (course: Course) => void;
    onDelete: (course: Course) => void;
}

const CourseTable = ({
    courses,
    isAdmin,
    onEdit,
    onDelete,
}: CourseTableProps) => {
    if (courses.length === 0) {
        return <p className="empty-state">No courses found.</p>;
    }

    return (
        <div className="table-wrapper">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Course Name</th>
                        <th>Code</th>
                        <th>Duration</th>
                        <th>Description</th>
                        {isAdmin && <th className="actions-col">Actions</th>}
                    </tr>
                </thead>
                <tbody>
                    {courses.map((course) => (
                        <tr key={course._id}>
                            <td data-label="Course Name">
                                {course.courseName}
                            </td>
                            <td data-label="Code">
                                <span className="badge">
                                    {course.courseCode}
                                </span>
                            </td>
                            <td data-label="Duration">{course.duration}</td>
                            <td data-label="Description" className="truncate">
                                {course.description}
                            </td>
                            {isAdmin && (
                                <td
                                    data-label="Actions"
                                    className="actions-col"
                                >
                                    <button
                                        className="icon-btn"
                                        title="Edit"
                                        onClick={() => onEdit(course)}
                                    >
                                        <FiEdit2 />
                                    </button>
                                    <button
                                        className="icon-btn danger"
                                        title="Delete"
                                        onClick={() => onDelete(course)}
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

export default CourseTable;
