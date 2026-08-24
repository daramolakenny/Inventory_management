import { Router } from "express";
import { getAllUsers, getSingleUsers, updatedUser, deleteUser } from "../controllers/userController.js";
import authMiddleware from "../middleware/auth_middleware.js";
import adminMiddleware from "../middleware/admin_middleware.js";

const router = Router();

router.get("/getUsers", authMiddleware, adminMiddleware, getAllUsers);
router.get("/getSingleUser/:id", authMiddleware, adminMiddleware, getSingleUsers);
router.put("/updateSingleUser/:id", authMiddleware, adminMiddleware, updatedUser);
router.delete("/deleteSingleUser/:id", authMiddleware, adminMiddleware, deleteUser);

export default router;
