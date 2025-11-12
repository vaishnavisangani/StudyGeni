// import express from "express";
// import {
//   register,
//   login,
//   getMe
// } from "../controllers/auth.controllers.js"; // Your auth controller
// import { protectRoute } from "../middleware/auth.middleware.js";

// const router = express.Router();

// // 🧩 Register a new user
// router.post("/register", register);

// // 🧩 Login existing user
// router.post("/login", login);

// // 🧩 Get current logged-in user info
// router.get("/me", protectRoute, getMe);

// export default router;


// // ai.routes.js
// import express from "express";
// import { protectRoute } from "../middleware/auth.middleware.js"; // Ensure only authorized users can access
// import { getFileSummary, getFileQuiz } from "../controllers/ai.controllers.js";

// const router = express.Router();

// // 🧩 Get AI-generated summary for a file
// // GET or POST depending on your frontend; usually GET for reading data
// router.get("/files/:fileId/summary", protectRoute, getFileSummary);

// // 🧩 Get AI-generated quiz for a file
// router.get("/files/:fileId/quiz", protectRoute, getFileQuiz);

// export default router;


import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { getFileSummary, getFileQuiz } from "../controllers/ai.controllers.js";

const router = express.Router();

/**
 * 🧠 AI Routes for StudyGeni
 * These routes require authentication (JWT)
 */

// ✅ Get AI-generated summary for a file
router.get("/summary/:fileId", protectRoute, getFileSummary);

// ✅ Get AI-generated quiz for a file
router.get("/quiz/:fileId", protectRoute, getFileQuiz);

export default router;