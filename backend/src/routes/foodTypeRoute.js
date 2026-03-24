import express from "express";
import {
  createNewFoodType,
  deleteFoodType,
  getAllFoodTypes,
  updateFoodType,
} from "../controllers/foodTypeController.js";

const router = express.Router();

router.post("/create", createNewFoodType);
router.put("/update/:foodTypeId", updateFoodType);
router.delete("/delete/:foodTypeId", deleteFoodType);
router.get("/", getAllFoodTypes);

export default router;
