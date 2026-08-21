import { Router } from "express";
import uploadImage from "../controllers/image-controller";

const route = Router();

route.get("/", uploadImage);

export default route;