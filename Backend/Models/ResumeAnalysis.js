
import mongoose from "mongoose";

const resumeAnalysisSchema = new mongoose.Schema({
    fileName: {
        type: String,
        required: true
    },

    jobDescription: {
        type: String,
        required: true
    },

    atsScore: {
        type: Number,
        min: 0,
        max: 100
    },

    missingSkills: {
        type: [String],
        default: []
    },

    suggestions: {
        type: [String],
        default: []
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

const ResumeAnalysis = mongoose.model(
    "ResumeAnalysis",
    resumeAnalysisSchema
);

export default ResumeAnalysis;
