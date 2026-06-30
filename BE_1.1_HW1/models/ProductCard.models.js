import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
     name: {
    type: String,
    required: true
  },
  category: {
    type: String
  },
  description: {
    type: String
  },
  price: {
    type: Number,
    required: true
  },
  colors: [String],   // ['red', 'blue', 'green']
  sizes: [Number],    // [7, 8, 9, 10, 11]
  image: {
    type: String
  },
  isNew: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

const ProductCard = mongoose.model("ProductCard", carSchema);

export default ProductCard;