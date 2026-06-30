import mongoose from "mongoose";
import { initializeDB } from "./dbConnect/db.connect.js";
import Book from "./models/Books.models.js";
import fs from "fs";

const jsonData = fs.readFileSync("./BooksData.json", "utf-8");
const books = JSON.parse(jsonData);

const seedData = async () => {
    try {
        await initializeDB();
        for (const book of books) {
            const newBook = new Book({
                title: book.title,
                author: book.author,
                publishedYear: book.publishedYear,
                genre: book.genre,
                language: book.language,
                country: book.country,
                rating: book.rating,
                summary: book.summary,
                coverImageUrl: book.coverImageUrl
            });
            await newBook.save();
        }
        console.log("Data seeding completed.");
      } catch (error) {
        console.error("Error occurred while seeding data:", error);
      } finally {
        await mongoose.connection.close();
    }
};

seedData();