import { getProduct, getProductById, createProduct, updatedProduct, deleteProduct, getProductOverview } from "../controllers/productController.js";
import { Router } from "express";

const router = Router();

router.get("/getProducts", getProduct);
router.get("/getProduct/:id", getProductById);
router.get("/overview", getProductOverview);

router.post("/createProduct", createProduct);

router.put("/updatedProduct/:id", updatedProduct);

router.delete("/deleteProduct/:id", deleteProduct);


export default router;