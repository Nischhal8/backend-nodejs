import mongoose from "mongoose";

const BookSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: String,
        required: true,
        trim: true
    },
    publishedYear: {
        type: Number,
        required: true,
        min: 0
    },
    genre: {
        type: [String],
        default: []
    },
    language: {
        type: String,
        default: ""
    },
    country: {
        type: String,
        default: ""
    },
    rating: {
        type: Number,
        min: 0,
        max: 10
    },
    summary: {
        type: String,
        default: ""
    },
    coverImageUrl: {
        type: String,
          default: ""
    }
}, { timestamps: true });

const Book = mongoose.model("Book", BookSchema);

export default Book;
