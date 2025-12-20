import { Router } from "express";
import imageRoutes from "./imageRoute.js";
import variantRoutes from "./variantRoute.js";
import productRoute from "./productRoute.js";

const router = Router();
router.use("/image", imageRoutes);
router.use("/variant", variantRoutes);
router.use("/", productRoute);

export default router;
