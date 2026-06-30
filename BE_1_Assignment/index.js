import mongoose from "mongoose";
import { initializeDB } from "./dbConnect/db.connect.js";
import Car from "./models/Car.models.js";
import fs from "fs";

const jsonData = fs.readFileSync("./Cars.json", "utf-8");
const cars = JSON.parse(jsonData);

const seedData = async () => {
    try {
        await initializeDB();
        for (const car of cars) {
            const newCar = new Car({
                brand: car.brand,
                model: car.model,
                year: car.year,
                bodyStyle: car.bodyStyle,
                fuelType: car.fuelType,
                transmission: car.transmission,
                engine: car.engine,
                mileage: car.mileage,
                color: car.color,
                price: car.price,
                condition: car.condition,
                description: car.description,
                photos: car.photos,
                inMarket: car.inMarket
            });
            await newCar.save();
        }
        console.log("Data seeding completed.");
      } catch (error) {
        console.error("Error occurred while seeding data:", error);
      } finally {
        await mongoose.connection.close();
    }
};

seedData();