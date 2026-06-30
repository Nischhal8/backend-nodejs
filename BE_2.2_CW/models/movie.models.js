import mongoose from "mongoose";

const MovieSchema = new mongoose.Schema({
   title:{
    type:String,
    required:true,
   },
   releaseYear:{
    type:Number,
    required:true,
   },
   genre:[
    {
        type:String,
        enum: ["Action", "Comedy", "Drama", "Horror", "Sci-Fi", "Romance", "Thriller", "Sports", "Musical", "Fantasy", "other"],
    }
   ],
    director:{
    type:String,
    required:true,
   },
   actors: [
    {
        type:String,
        required:true,
    }
   ], 
   language:{
    type:String,
    required:true,
    },
    country:{
        type:String,
        default:"India",
    },
    rating:{
        type:Number,
        min:0,
        max:10,
        default:0,
    },
    plot:{
        type:String,
    },
    awards:{
        type:String,
    },
    posterUrl:{
        type:String,
    },
    trailerUrl:{
        type:String,
    }, 

},
{
    timestamps:true,
});

const Movie = mongoose.model("Movie", MovieSchema);

export default Movie;
