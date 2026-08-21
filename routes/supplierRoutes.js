import express from "express";
import { getSuppliers, createSuppliers, getSingleSupplier, updateSuppliers, deleteSuppliers } from "../controllers/supplierController.js";
import { Router } from "express";
import route from "./adminRoutes.js";

const router = Router();

router.get("/getSuppliers", getSuppliers);
router.post("/createSupplier", createSuppliers);
route.get("/getSingleSupplier", getSingleSupplier);
router.put("/updateSupplier/:id", updateSuppliers);
router.delete("/deleteSupplier/:id", deleteSuppliers);

export default router;