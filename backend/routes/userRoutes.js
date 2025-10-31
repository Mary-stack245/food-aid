import express from "express";
import { getUsers, createUser } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Only admin can get all users
router.get("/", protect(["admin"]), getUsers);

// Any logged-in user can create a user
router.post("/", protect(), createUser);

export default router;

