import { Router } from "express";

import { adminMiddleWare } from "../../middleware/adminMiddleWare.js";
import { authMiddleWare } from "../../middleware/authMiddleWare.js";
import { createProduct, deleteProduct, getAllProduct, getAProduct, updateProduct } from "../../controllers/productController.js";

const router = Router();

router.get("/", getAllProduct);
router.get("/:id", getAProduct);
router.post("/",authMiddleWare,adminMiddleWare, createProduct);
router.put("/:id", authMiddleWare, adminMiddleWare, updateProduct);
router.delete("/:id", authMiddleWare, adminMiddleWare, deleteProduct);
export default router;
