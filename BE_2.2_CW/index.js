import { initializeDB } from "../BE_2.2_CW/db/db.connect.js";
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

async function readMovie(movieTitle){
    try {
        const movie = await Movie.findOne({title: movieTitle});
        console.log("Movie found:", movie);
    } catch (error) {
        console.error("Error reading movie:", error);
    }
}

// createMovie(newMovie);
readMovie("Kabhi Khushi Kabhie Gham");


async function getAllMovies(){
    try{
        const movies = await Movie.find();
        console.log("x------------------------x");
        console.log("All movies:", movies);
    }
    catch(error){
        console.error("Error fetching movies:", error);
    }
}

getAllMovies();


// get movie by director name

async function getMoviesByDirector(directorName){
    try{
        const movies = await Movie.findOne({director: directorName});
        console.log("x------------------------x");
        console.log(`Movies directed by ${directorName}:`, movies);
    }
    catch(error){
        console.error("Error fetching movies by director:", error);
    }
}

getMoviesByDirector("Aditya Chopra");