import { Request, Response } from "express";
import { Course } from "../models/Course.js";
import { Student } from "../models/Student.js";

// Create Course
export const createCourse = async (req: Request, res: Response) => {
    try {
        const { courseName, courseCode, description, duration } = req.body;

        if (!courseName || !courseCode || !description || !duration) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const existingCourse = await Course.findOne({ courseCode });

        if (existingCourse) {
            return res.status(400).json({
                success: false,
                message: "Course code already exists",
            });
        }

        const course = await Course.create({
            courseName,
            courseCode,
            description,
            duration,
        });

        return res.status(201).json({
            success: true,
            message: "Course created successfully",
            course,
        });
    } catch (error: any) {
        console.error("CREATE COURSE ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get All Courses
export const getCourses = async (req: Request, res: Response) => {
    try {
        const courses = await Course.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: courses.length,
            courses,
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get Course By ID
export const getCourseById = async (req: Request, res: Response) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        return res.status(200).json({
            success: true,
            course,
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Update Course
export const updateCourse = async (req: Request, res: Response) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course updated successfully",
            course,
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Delete Course
export const deleteCourse = async (req: Request, res: Response) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        await course.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Course deleted successfully",
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Assign Course To Student
export const assignCourseToStudent = async (
    req: Request,
    res: Response
) => {
    try {
        const { studentId, courseId } = req.params;

        const student = await Student.findById(studentId);
        const course = await Course.findById(courseId);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        const alreadyAssigned = student.courses.some(
            (id: any) => id.toString() === courseId
        );

        if (alreadyAssigned) {
            return res.status(400).json({
                success: false,
                message: "Course already assigned",
            });
        }

        student.courses.push(course._id as any);

        await student.save();

        return res.status(200).json({
            success: true,
            message: "Course assigned successfully",
            student,
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};