import express from "express";
import {
    createCourse,
    getCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
    assignCourseToStudent,
} from "../controllers/courseController.js";

import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// Everyone logged in
router.get("/", protect, getCourses);
router.get("/:id", protect, getCourseById);

// Admin Only
router.post("/", protect, adminOnly, createCourse);
router.put("/:id", protect, adminOnly, updateCourse);
router.delete("/:id", protect, adminOnly, deleteCourse);

router.post(
    "/assign/:studentId/:courseId",
    protect,
    adminOnly,
    assignCourseToStudent
);

export default router;