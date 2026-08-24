import { Router } from "express";
import { getAllUsers, getSingleUsers } from "../controllers/userController.js";
import authMiddleware from "../middleware/auth_middleware.js";
import adminMiddleware from "../middleware/admin_middleware.js";

const router = Router();

router.get("/getUsers", authMiddleware, adminMiddleware, getAllUsers);
router.get("/getSingleUser/:id", authMiddleware, adminMiddleware, getSingleUsers);

export default router;
