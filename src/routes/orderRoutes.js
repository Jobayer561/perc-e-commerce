import { Router } from "express";
import {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
} from "../controllers/orderController.js";
import { authMiddleWare } from "../middleware/authMiddleWare.js";
import { adminMiddleWare } from "../middleware/adminMiddleWare.js";
const router = Router();

router.get("/", authMiddleWare, getOrders);
router.get("/:id", authMiddleWare, getOrderById);
router.post("/", authMiddleWare, createOrder);
router.put("/:id", authMiddleWare, updateOrder);
router.delete("/:id", authMiddleWare, adminMiddleWare, deleteOrder);

export default router;
