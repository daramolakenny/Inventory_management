import express from "express";
import { getSuppliers, createSuppliers, getSingleSupplier, updatedSuppliers, deletedSuppliers } from "../controllers/supplierController.js";
import { Router } from "express";
import route from "./adminRoutes.js";

const router = Router();

router.get("/getSuppliers", getSuppliers);
router.post("/createSupplier", createSuppliers);
router.get("/getSingleSupplier/:id", getSingleSupplier);
router.put("/updatedSuppliers/:id", updatedSuppliers);
router.delete("/deletedSupplier/:id", deletedSuppliers);

export default router;