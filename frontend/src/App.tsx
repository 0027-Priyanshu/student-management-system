import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import StudentForm from "./pages/StudentForm";
import Courses from "./pages/Courses";
import CourseForm from "./pages/CourseForm";
import Profile from "./pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>

                    <Route path="/" element={<Navigate to="/login" />} />

                    <Route path="/login" element={<Login />} />

                    <Route path="/register" element={<Register />} />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute adminOnly>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/students"
                        element={
                            <ProtectedRoute>
                                <Students />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/students/new"
                        element={
                            <ProtectedRoute adminOnly>
                                <StudentForm />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/students/edit/:id"
                        element={
                            <ProtectedRoute adminOnly>
                                <StudentForm />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/courses"
                        element={
                            <ProtectedRoute>
                                <Courses />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/courses/new"
                        element={
                            <ProtectedRoute adminOnly>
                                <CourseForm />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/courses/edit/:id"
                        element={
                            <ProtectedRoute adminOnly>
                                <CourseForm />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <Profile />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="*" element={<Navigate to="/login" />} />

                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
