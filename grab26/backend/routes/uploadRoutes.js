
import express from "express";
import upload from "../middleware/upload.js";
import { uploadImage } from "../controllers/uploadController.js";

const router = express.Router();

// Add your admin/vendor authentication and
// authorization middleware before the upload handler.

router.post("/image", upload.single("image"), uploadImage);

export default router;
