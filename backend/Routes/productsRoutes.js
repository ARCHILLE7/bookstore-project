import express from "express";
import {
  Home,
  AllProduct,
  DeleteProduct,
  AddProduct,
  ModifyProduct,
  getProductById,
  likeProduct,
} from "../Controllers/productsControllers.js";

const router = express.Router();

router.get("/", Home);
router.get("/api/products", AllProduct);
router.get("/api/products/:id", getProductById);
router.delete("/api/products/:id", DeleteProduct);
router.post("/api/products", AddProduct);
router.put("/api/products/:id", ModifyProduct);
router.post("/api/products/:id/like", likeProduct);

export default router;
