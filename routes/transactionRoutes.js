import express from "express";
import { getTransactions, getPurchaseReport, getSalesReport, createTransaction } from "../controllers/transactionController.js";
import { Router } from "express";

const router = Router();

router.get("/", getTransactions);
router.get("/sales", getSalesReport);
router.get("/purchases", getPurchaseReport);
router.post("/", createTransaction);

export default router;