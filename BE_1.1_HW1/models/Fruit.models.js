import mongoose from "mongoose";

const fruitSchema = new mongoose.Schema({
name: {
    type: String,
    required: true
  },
  description: String,
  image: String,

  nutrition: {
    calories: Number,
    carbohydrates: Number, // grams
    protein: Number,       // grams
    fat: Number            // grams
  },

  isFavorite: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

const Fruit = mongoose.model("Fruit", fruitSchema);

export default Fruit;