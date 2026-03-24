import { ORDER_STATUS, PAYMENT_STATUS } from "../constants/order.constants.js";
import mongoose from "mongoose";
import Order from "../models/Order.js";
import {
  buildStatusUpdatePayload,
  buildUpdatedMessage,
  validateStatusChangeInput,
  validateStatusTransition,
} from "../utils/orderHelper.js";

export const createNewOrder = async (req, res) => {
  try {
    const { foodList, customerName } = req.body;

    if (!customerName?.trim()) {
      return res
        .status(400)
        .json({ message: "Tên khách hàng không được để trống" });
    }

    if (!Array.isArray(foodList) || foodList.length === 0) {
      return res.status(400).json({ message: "Danh sách món ăn đang trống" });
    }

    const hasInvalidItem = foodList.some(
      (item) =>
        !item?.foodId ||
        !Number.isFinite(Number(item.quantity)) ||
        Number(item.quantity) <= 0 ||
        !Number.isFinite(Number(item.unitPriceAtOrder)) ||
        Number(item.unitPriceAtOrder) < 0,
    );

    if (hasInvalidItem) {
      return res.status(400).json({
        message:
          "Danh sách món ăn không hợp lệ (foodId, quantity, unitPriceAtOrder)",
      });
    }

    const normalizedFoodList = foodList.map((item) => ({
      foodId: item.foodId,
      quantity: Number(item.quantity),
      unitPriceAtOrder: Number(item.unitPriceAtOrder),
      note: item.note,
    }));

    const calculatedTotalAmount = normalizedFoodList.reduce(
      (sum, item) => sum + item.quantity * item.unitPriceAtOrder,
      0,
    );

    const newOrder = await Order.create({
      customerName: customerName.trim(),
      totalAmount: calculatedTotalAmount,
      status: ORDER_STATUS.NEW,
      paymentStatus: PAYMENT_STATUS.UNPAID,
      foodList: normalizedFoodList,
    });

    return res.status(201).json({ newOrder });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi createNewOrder:", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const updateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { customerName, foodList } = req.body;

    const currentOrder = await Order.findById(orderId);
    if (!currentOrder) {
      return res.status(404).json({ message: "Đơn hàng không tồn tại" });
    }

    // Chỉ cho sửa nội dung đơn khi đơn còn ở trạng thái NEW
    if (currentOrder.status !== ORDER_STATUS.NEW) {
      return res.status(400).json({
        message: "Chỉ có thể chỉnh sửa đơn ở trạng thái NEW",
      });
    }

    const payload = {};

    if (customerName !== undefined) {
      if (!customerName?.trim()) {
        return res
          .status(400)
          .json({ message: "Tên khách hàng không được để trống" });
      }
      payload.customerName = customerName.trim();
    }

    if (foodList !== undefined) {
      if (!Array.isArray(foodList) || foodList.length === 0) {
        return res.status(400).json({ message: "Danh sách món ăn đang trống" });
      }

      const hasInvalidItem = foodList.some(
        (item) =>
          !item?.foodId ||
          !mongoose.Types.ObjectId.isValid(item.foodId) ||
          !Number.isFinite(Number(item.quantity)) ||
          Number(item.quantity) <= 0 ||
          !Number.isFinite(Number(item.unitPriceAtOrder)) ||
          Number(item.unitPriceAtOrder) < 0,
      );

      if (hasInvalidItem) {
        return res.status(400).json({
          message:
            "Danh sách món ăn không hợp lệ (foodId, quantity, unitPriceAtOrder)",
        });
      }

      const normalizedFoodList = foodList.map((item) => ({
        foodId: item.foodId,
        quantity: Number(item.quantity),
        unitPriceAtOrder: Number(item.unitPriceAtOrder),
        note: item.note,
      }));

      const calculatedTotalAmount = normalizedFoodList.reduce(
        (sum, item) => sum + item.quantity * item.unitPriceAtOrder,
        0,
      );

      payload.foodList = normalizedFoodList;
      payload.totalAmount = calculatedTotalAmount;
    }

    if (Object.keys(payload).length === 0) {
      return res.status(400).json({ message: "Không có dữ liệu để cập nhật" });
    }

    const updatedOrder = await Order.findByIdAndUpdate(orderId, payload, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({ updatedOrder });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi updateOrder:", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findByIdAndDelete(orderId);
    if (!order) {
      return res.status(404).json({ message: "Đơn hàng không tồn tại" });
    }

    return res.status(200).json({ message: "Đã xóa đơn hàng", order });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi deleteOrder:", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const changeOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, paymentStatus } = req.body;

    const inputError = validateStatusChangeInput(status, paymentStatus);
    if (inputError) {
      return res.status(400).json({ message: inputError });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Không tìm thấy đơn hàng" });
    }

    const transitionError = validateStatusTransition(order.status, status);
    if (transitionError) {
      return res.status(400).json({ message: transitionError });
    }

    const { payload, error: payloadError } = buildStatusUpdatePayload(
      order,
      status,
      paymentStatus,
    );
    if (payloadError) {
      return res.status(400).json({ message: payloadError });
    }

    const updatedOrder = await Order.findByIdAndUpdate(orderId, payload, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      message: buildUpdatedMessage(status, paymentStatus),
      order: updatedOrder,
    });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi confirmOrder:", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const {
      status,
      paymentStatus,
      customerName,
      page = 1,
      limit = 20,
    } = req.query;

    const filter = {};

    if (status) {
      filter.status = status;
    }

    if (paymentStatus) {
      filter.paymentStatus = paymentStatus;
    }

    if (customerName && customerName.trim().length > 0) {
      filter.customerName = customerName.trim();
    }

    const pageNumber = Math.max(Number(page) || 1, 1);
    const limitNumber = Math.min(Math.max(Number(limit) || 20, 1), 100);
    const skip = (pageNumber - 1) * limitNumber;

    const [orders, total] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNumber),
      Order.countDocuments(filter),
    ]);

    return res.status(200).json({
      total,
      page: pageNumber,
      limit: limitNumber,
      totalPages: Math.ceil(total / limitNumber),
      orders,
    });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi getAllOrders:", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};
