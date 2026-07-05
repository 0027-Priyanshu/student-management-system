import { Request, Response } from "express";
import { Student } from "../models/Student.js";
import { Course } from "../models/Course.js";

export const getDashboardStats = async (
    req: Request,
    res: Response
) => {
    try {
        const totalStudents = await Student.countDocuments();

        const totalCourses = await Course.countDocuments();

        const recentStudents = await Student.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate("courses");

        res.status(200).json({
            success: true,
            data: {
                totalStudents,
                totalCourses,
                recentStudents,
            },
        });
    } catch (error: any) {
        console.error("Dashboard Error:", error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};