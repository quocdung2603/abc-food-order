import mongoose from "mongoose";
import { ORDER_STATUS, PAYMENT_STATUS } from "../constants/order.constants.js";

export const foodList = new mongoose.Schema({
  foodId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Food",
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
  },
  unitPriceAtOrder: {
    type: Number,
    required: true,
    min: 0,
  },
  note: {
    type: String,
    trim: true,
    maxLength: 250,
  },
});

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: Object.values(ORDER_STATUS),
      default: ORDER_STATUS.NEW,
      required: true,
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    paymentStatus: {
      type: String,
      enum: Object.values(PAYMENT_STATUS),
      default: PAYMENT_STATUS.UNPAID,
      required: true,
    },
    paidAt: {
      type: Date,
    },
    confirmedAt: {
      type: Date,
    },
    printedKitchenBillAt: {
      type: Date,
    },
    printedCustomerBillAt: {
      type: Date,
    },
    foodList: {
      type: [foodList],
      default: [],
      validate: {
        validator: (items) => Array.isArray(items) && items.length > 0,
        message: "Đơn hàng phải có ít nhất 1 món ăn",
      },
    },
  },
  {
    timestamps: true,
  },
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
