export type Role = "Admin" | "Student";

export interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
}

export interface Course {
    _id: string;
    courseName: string;
    courseCode: string;
    description: string;
    duration: string;
    createdAt?: string;
}

export interface Student {
    _id: string;
    name: string;
    email: string;
    phone: string;
    gender: "Male" | "Female" | "Other";
    address: string;
    courses: Course[];
    createdAt?: string;
}

export interface StudentsResponse {
    success: boolean;
    totalStudents: number;
    currentPage: number;
    totalPages: number;
    students: Student[];
}

export interface CoursesResponse {
    success: boolean;
    count: number;
    courses: Course[];
}

export interface DashboardStats {
    totalStudents: number;
    totalCourses: number;
    recentStudents: Student[];
}
