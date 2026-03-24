import mongoose from "mongoose";

const foodTypeSchema = new mongoose.Schema(
  {
    typeName: {
      type: String,
      required: true,
      trim: true,
      maxLength: 250,
    },
  },
  { timestamps: true },
);

const FoodType = mongoose.model("FoodType", foodTypeSchema);
export default FoodType;
