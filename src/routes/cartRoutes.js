import { Router } from "express";
import {
  getCart,
  addItemToCart,
  updateCartItem,
  clearCart,
  removeItemFromCart,
} from "../controllers/cartController.js";
import { authMiddleWare } from "../middleware/authMiddleWare.js";

const router = Router();

router.get("/", authMiddleWare, getCart);
router.post("/item", authMiddleWare, addItemToCart);
router.put("/item/:id", authMiddleWare, updateCartItem);
router.delete("/item/:id", authMiddleWare, removeItemFromCart);
router.delete("/clear", authMiddleWare, clearCart);

export default router;
