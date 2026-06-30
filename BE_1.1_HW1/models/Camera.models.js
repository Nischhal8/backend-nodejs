import mongoose from "mongoose";

const cameraSchema = new mongoose.Schema({
    name: {
    type: String,
    required: true
  },
  description: String,

  price: {
    type: Number,
    required: true
  },
  originalPrice: Number,
  discountPercent: Number,

  rating: {
    type: Number,
    min: 0,
    max: 5
  },
  reviewsCount: Number,

  images: [String],  // multiple images

  tags: [String],    // ['Assured', 'Free Delivery', 'Lowest Price']

  stock: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

const Camera = mongoose.model("Camera", cameraSchema);

export default Camera;