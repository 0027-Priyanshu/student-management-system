import { Request, Response } from "express";
import { Student } from "../models/Student.js";

// Get All Students (Search + Filter + Pagination)
export const getStudents = async (req: Request, res: Response) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;
        const search = (req.query.search as string) || "";
        const course = req.query.course as string;

        const query: any = {};

        // Search by Name
        if (search) {
            query.name = {
                $regex: search,
                $options: "i",
            };
        }

        // Filter by Course
        if (course) {
            query.courses = course;
        }

        const totalStudents = await Student.countDocuments(query);

        const students = await Student.find(query)
            .populate("courses")
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalStudents,
            currentPage: page,
            totalPages: Math.ceil(totalStudents / limit),
            students,
        });
    } catch (error: any) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get Student By ID
export const getStudentById = async (
    req: Request,
    res: Response
) => {
    try {
        const student = await Student.findById(req.params.id).populate("courses");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        return res.status(200).json({
            success: true,
            student,
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Add Student
export const createStudent = async (
    req: Request,
    res: Response
) => {
    try {
        const student = await Student.create(req.body);

        return res.status(201).json({
            success: true,
            message: "Student created successfully",
            student,
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Update Student
export const updateStudent = async (
    req: Request,
    res: Response
) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Student updated successfully",
            student,
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Delete Student
export const deleteStudent = async (
    req: Request,
    res: Response
) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        await student.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Student deleted successfully",
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};