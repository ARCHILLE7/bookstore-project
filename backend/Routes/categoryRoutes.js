import express from "express";
import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../Controllers/categoryControllers.js";

const router = express.Router();

router.get("/api/categories", getAllCategories);
router.get("/api/categories/:id", getCategoryById);
router.post("/api/categories", createCategory);
router.put("/api/categories/:id", updateCategory);
router.delete("/api/categories/:id", deleteCategory);

export default router;

