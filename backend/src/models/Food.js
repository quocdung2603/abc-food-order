import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    foodTypeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FoodType",
      required: true,
    },
    foodName: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxLength: 500,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    avatarUrl: {
      type: String, // link CDN để hiển thị hình
    },
    avatarId: {
      type: String, // Cloudinary public_id để xoá hình
    },
    soldOut: {
      type: Boolean,
      default: false,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Food = mongoose.model("Food", foodSchema);
export default Food;
