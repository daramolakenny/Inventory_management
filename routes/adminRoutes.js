import express from "express";
import authMiddleware from "../middleware/auth_middleware.js";
import adminMiddleware from "../middleware/admin_middleware.js";
import { Router } from "express";

const route = Router();

route.get("/admin", authMiddleware, adminMiddleware, (req, res) => {
    res.json({
        message : "Welcome to admin page."
    });
});

export default route;