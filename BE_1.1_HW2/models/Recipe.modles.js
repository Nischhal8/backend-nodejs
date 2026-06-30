import mongoose from 'mongoose';

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  subtitle: {
    type: String,
    trim: true
  },
  image: {
    type: String   // image URL or file path
  },

  servings: {
    type: Number,
    required: true
  },
  prepTime: {
    type: Number   // in minutes
  },
  cookTime: {
    type: Number   // in minutes
  },

  ingredients: [{
    type: String,
    required: true
  }],

  directions: [{
    stepNumber: Number,
    instruction: String
  }],

  notes: {
    type: String
  }

}, { timestamps: true });

const Recipe = mongoose.model('Recipe', recipeSchema);

export default Recipe;
