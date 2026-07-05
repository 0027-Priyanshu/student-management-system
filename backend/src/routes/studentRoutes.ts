import express from "express";
import {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,
} from "../controllers/studentController.js";

import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// All logged-in users
router.get("/", protect, getStudents);
router.get("/:id", protect, getStudentById);

// Admin only
router.post("/", protect, adminOnly, createStudent);
router.put("/:id", protect, adminOnly, updateStudent);
router.delete("/:id", protect, adminOnly, deleteStudent);

export default router;