import FoodType from "../models/FoodType.js";
import Food from "../models/Food.js";
import { uploadImageFromBuffer } from "../middlewares/uploadMiddleware.js";

export const createNewFood = async (req, res) => {
  try {
    const { foodTypeId, foodName, description, price, soldOut } = req.body;
    const file = req.file;

    if (!foodName || !foodTypeId || !price || !description) {
      return res
        .status(400)
        .json({ message: "Thông tin món ăn không được để trống" });
    }

    const normalizedSoldOut =
      soldOut === undefined ? false : soldOut === true || soldOut === "true";

    const foodType = await FoodType.findById(foodTypeId);

    if (!foodType) {
      return res.status(400).json({ message: "Không tìm được loại món ăn" });
    }

    const payload = {
      foodTypeId,
      foodName,
      description,
      price,
      soldOut: normalizedSoldOut,
      avatarUrl: null,
      avatarId: null,
    };

    if (file) {
      const uploadResult = await uploadImageFromBuffer(file.buffer);
      payload.avatarUrl = uploadResult.secure_url;
      payload.avatarId = uploadResult.public_id;
    }

    const food = await Food.create(payload);

    return res.status(201).json({ food });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi createNewFood: ", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const updateFood = async (req, res) => {
  try {
    const { foodTypeId, foodName, description, price, soldOut } = req.body;
    const { foodId } = req.params;
    const file = req.file;
    const normalizedSoldOut =
      soldOut === undefined
        ? undefined
        : soldOut === true || soldOut === "true";

    const payload = {
      foodTypeId,
      foodName,
      description,
      price,
      ...(normalizedSoldOut === undefined
        ? {}
        : { soldOut: normalizedSoldOut }),
    };

    if (file) {
      const uploadResult = await uploadImageFromBuffer(file.buffer);
      payload.avatarUrl = uploadResult.secure_url;
      payload.avatarId = uploadResult.public_id;
    }

    const food = await Food.findByIdAndUpdate(foodId, payload, {
      new: true,
      runValidators: true,
    });

    if (!food) {
      return res.status(404).json({ message: "Không tìm thấy " });
    }

    return res.status(200).json({ food });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi updateFood: ", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const deleteFood = async (req, res) => {
  try {
    const { foodId } = req.params;
    const food = await Food.findByIdAndDelete(foodId);
    if (!food) {
      return res.status(404).json({ message: "Không tìm thấy food" });
    }

    return res.status(200).json({ food });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi deleteFood: ", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const markAsSoldOut = async (req, res) => {
  try {
    const { status } = req.body;
    const { foodId } = req.params;

    const food = await Food.findByIdAndUpdate(
      foodId,
      { soldOut: status },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!food) {
      return res.status(404).json({ message: "Không tìm thấy food" });
    }

    return res.status(200).json({ food });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi markAsSoldOut: ", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const getAllFoods = async (req, res) => {
  try {
    const { foodTypeId, keyword, soldOut, page = 1, limit = 20 } = req.query;

    const filter = {};

    if (foodTypeId) {
      filter.foodTypeId = foodTypeId;
    }

    if (keyword) {
      filter.foodName = { $regex: keyword.trim(), $options: "i" };
    }

    if (soldOut === "true" || soldOut === "false") {
      filter.soldOut = soldOut === "true";
    }

    const pageNumber = Math.max(Number(page) || 1, 1);
    const limitNumber = Math.min(Math.max(Number(limit) || 20, 1), 100);
    const skip = (pageNumber - 1) * limitNumber;

    const [foods, total] = await Promise.all([
      Food.find(filter)
        .populate("foodTypeId", "typeName")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNumber),
      Food.countDocuments(filter),
    ]);

    return res.status(200).json({
      total,
      page: pageNumber,
      limit: limitNumber,
      totalPages: Math.ceil(total / limitNumber),
      foods,
    });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi getAllFoods: ", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};
