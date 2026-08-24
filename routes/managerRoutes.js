import express from "express";
import authMiddleware from "../middleware/auth_middleware.js";
import managerMiddleware from "../middleware/manager_middleware.js";
import { Router } from "express";

const route = Router();

route.get("/manager", authMiddleware, managerMiddleware, (req, res) => {
    res.json({
        message: "Welcome to Manager Page."
    })
});

export default route;