import FoodType from "../models/FoodType.js";

export const createNewFoodType = async (req, res) => {
  try {
    const { typeName } = req.body;
    if (!typeName) {
      return res.status(400).json({ message: "typeName không để trống" });
    }

    const foodType = await FoodType.create({
      typeName,
    });

    return res.status(200).json({ foodType });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi createNewFoodType:", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const updateFoodType = async (req, res) => {
  try {
    const { typeName } = req.body;
    const { foodTypeId } = req.params;
    if (!typeName) {
      return res.status(400).json({ message: "typeName không để trống" });
    }

    const foodType = await FoodType.findByIdAndUpdate(
      foodTypeId,
      {
        typeName,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!foodType) {
      return res.status(404).json({ message: "Không tìm thấy FoodType" });
    }

    return res.status(200).json({ foodType });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi updateFoodType:", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const deleteFoodType = async (req, res) => {
  try {
    const { foodTypeId } = req.params;
    const foodType = await FoodType.findByIdAndDelete(foodTypeId);

    if (!foodType) {
      return res.status(404).json({ message: "Không tìm thấy FoodType" });
    }

    return res.status(200).json({ foodType });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi deleteFoodType:", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const getAllFoodTypes = async (req, res) => {
  try {
    const foodTypes = await FoodType.find().sort({ createdAt: -1 });

    return res.status(200).json({
      total: foodTypes.length,
      foodTypes,
    });
  } catch (error) {
    console.error("Lỗi xảy ra khi gọi getAllFoodTypes:", error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
};
