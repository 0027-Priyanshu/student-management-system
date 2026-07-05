import mongoose, { Schema, Document } from "mongoose";

export interface IStudent extends Document {
    name: string;
    email: string;
    phone: string;
    gender: string;
    address: string;
    courses: mongoose.Types.ObjectId[];
    createdAt: Date;
}

const studentSchema = new Schema<IStudent>({
    name: {
        type: String,
        required: true,
        trim: true,
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },

    phone: {
        type: String,
        required: true,
    },

    gender: {
        type: String,
        required: true,
        enum: ["Male", "Female", "Other"],
    },

    address: {
        type: String,
        required: true,
    },

    courses: [
        {
            type: Schema.Types.ObjectId,
            ref: "Course",
        },
    ],

    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export const Student = mongoose.model<IStudent>("Student", studentSchema);