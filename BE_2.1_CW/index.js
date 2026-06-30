import { initializeDB } from "../BE_2.1_CW/db/db.connect.js";
import Movie from "./models/Movie.models.js";

initializeDB();

const newMovie = {
    title: "New Movie",
    releaseYear: 2023,
    genre: ["Drama"],
    director: "Aditya Chopra",
    actors: ["Actor1", "Actor2"],
    language: "Hindi",
    country: "India",
    rating: 6.1,
    plot: "A young man and woman fall in love on an Australia trip.",
    awards: "IFA Filmfare Awards",
    posterUrl: "https://example.com/new-poster1.jpg",
    trailerUrl: "https://example.com/new-trailer1.mp4"
};

async function createMovie(movie) {
    try {
        const newMovieDoc = new Movie(movie);
        const saveMovie = await newMovieDoc.save();
        console.log("Movie created successfully", saveMovie);
    } catch (error) {
        console.error("Error creating movie:", error);
    }
}

createMovie(newMovie);
