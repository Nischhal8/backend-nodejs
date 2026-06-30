import mongoose from "mongoose";

const creditCardSchema = new mongoose.Schema({
      bankName: {
    type: String,
    required: true
  },
  cardNumber: {
    type: String,
    required: true
  },
  cardHolderName: {
    type: String,
    required: true
  },
  expiryDate: {
    type: String,   // "12/66"
    required: true
  },
  cardType: {
    type: String   // e.g. "American Express", "Visa"
  }
}, { timestamps: true });

const CreditCard = mongoose.model("CreditCard", creditCardSchema);

export default CreditCard;