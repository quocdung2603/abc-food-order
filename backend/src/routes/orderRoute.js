import express from "express";
import {
  changeOrderStatus,
  createNewOrder,
  deleteOrder,
  getAllOrders,
  updateOrder,
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/create", createNewOrder);
router.put("/update/:orderId", updateOrder);
router.delete("/delete/:orderId", deleteOrder);
router.get("/", getAllOrders);
router.patch("/status/:orderId", changeOrderStatus);

export default router;
