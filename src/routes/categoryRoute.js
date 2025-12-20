import { Router } from "express";

import {
  getACategory,
  getAllCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";
import { authMiddleWare } from "../middleware/authMiddleWare.js";
import { adminMiddleWare } from "../middleware/adminMiddleWare.js";
const router = Router();

router.get("/", getAllCategory);
router.get("/:id", getACategory);
router.post("/", authMiddleWare, adminMiddleWare, createCategory);
router.put("/:id", authMiddleWare, adminMiddleWare, updateCategory);
router.delete("/:id", authMiddleWare, adminMiddleWare, deleteCategory);

export default router;
