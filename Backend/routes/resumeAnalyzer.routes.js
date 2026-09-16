import express from "express";
import multer from "multer";

import {
  postAnalyzeResume,
} from "../controllers/resumeAnalyzer.controller.js";

const router = express.Router();
const upload = multer({dest: "uploads/" });

router.post("/analyze-resume",upload.single("resume"), postAnalyzeResume);

export default router;