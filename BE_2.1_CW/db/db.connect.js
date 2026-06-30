import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const mongoUri = process.env.MONGO_URI;

const initializeDB = async() => {
    try{
        await mongoose.connect(mongoUri);
        console.log("Connected to MongoDB");    
    }catch(err){
        console.error("Error connecting to MongoDB:", err);
    }
};

export {initializeDB};