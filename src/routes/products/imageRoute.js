import Router from "express";
import {
  createImage,
  deleteImage,
  getAllImage,
  getImageById,
  updateImage,
} from "../../controllers/product/index.js";
const router = Router();

router.get("/", getAllImage);
router.get("/:id", getImageById);
router.post("/", createImage);
router.put("/:id", updateImage);
router.delete("/:id", deleteImage);
export default router;
