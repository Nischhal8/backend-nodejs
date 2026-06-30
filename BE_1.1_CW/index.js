import mongoose from "mongoose";
import {initializeDB} from "./dbConnect/db.connect.js";
import Movie from "./models/Movie.models.js";
import fs from "fs";

const jsonData = fs.readFileSync("./movies.json", "utf-8");
const movies = JSON.parse(jsonData);

const seedData = async () => {
    try {
        await initializeDB();

        for (const movie of movies) {
            const newMovie = new Movie({
                title: movie.title,
                director: movie.director,
                releaseYear: movie.releaseYear,
                genre: movie.genre,
                rating: movie.rating,
                actors: movie.actors,
                language: movie.language,
                awards: movie.awards,
                posterUrl: movie.posterUrl,
                trailerUrl: movie.trailerUrl,
                plot: movie.plot,
                country: movie.country,
            });
            await newMovie.save();
        }
    } catch (error) {
        console.error("Error occurred while seeding data:", error);
    } finally {
        console.log("Data seeding completed.");
        await mongoose.connection.close();
    }
};

seedData();