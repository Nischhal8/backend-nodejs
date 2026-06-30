import { initializeDB } from "../BE_1.2_CW/db/db.connect.js";
import mongoose from "mongoose";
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
                releaseYear: movie.releaseYear,
                director: movie.director,
                genre: movie.genre,
                rating: movie.rating,
                actors: movie.actors,
                plot: movie.plot,
                language: movie.language,
                country: movie.country,
                awards: movie.awards,
                posterUrl: movie.posterUrl,
                trailerUrl: movie.trailerUrl
            });
            console.log(`Saving movie: ${movie.title}`);
            await newMovie.save();
        }

        console.log("Data seeded successfully");
    } catch (error) {
        console.error("Error seeding data:", error);
    }
};

seedData();