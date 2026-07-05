import mongoose, { Schema, Document } from "mongoose";

export interface ICourse extends Document {
    courseName: string;
    courseCode: string;
    description: string;
    duration: string;
}

const CourseSchema = new Schema<ICourse>(
    {
        courseName: {
            type: String,
            required: true,
            trim: true,
        },
        courseCode: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
        },
        duration: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

export const Course = mongoose.model<ICourse>("Course", CourseSchema);