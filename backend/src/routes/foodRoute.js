import express from "express";
import {
  createNewFood,
  deleteFood,
  getAllFoods,
  markAsSoldOut,
  updateFood,
} from "../controllers/foodController.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = express.Router();

router.post("/create", upload.single("file"), createNewFood);
router.put("/update/:foodId", upload.single("file"), updateFood);
router.delete("/delete/:foodId", deleteFood);
router.patch("/update/sold-out/:foodId", markAsSoldOut);
router.get("/", getAllFoods);

export default router;
