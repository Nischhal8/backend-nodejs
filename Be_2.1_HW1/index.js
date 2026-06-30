import { initializeDB } from "../BE_2.1_HW/db/db.connect.js";
import Movie from "./models/Movie.models.js";

initializeDB();

const newRestaurant = {
  name: "Cha Cha",
  cuisine: ["Spanish"],
  location: "123 Main Street, Anytown",
  rating: 4.0,
  reviews: [],
  website: "https://example.com",
  phoneNumber: "+1234567890",
  openHours: "Mon-Sun: 11:00 AM - 10:00 PM",
  priceRange: "$$ (11-30)",
  reservationsNeeded: true,
  isDeliveryAvailable: true,
  menuUrl: "https://example.com/menu",
  photos: ["https://example.com/photo1.jpg", "https://example.com/photo2.jpg"],
};

async function createRestaurant(restaurant) {
    try {
        const newRestaurantDoc = new Restaurant(restaurant);
        const saveRestaurant = await newRestaurantDoc.save();
        console.log("Restaurant created successfully", saveRestaurant);
    } catch (error) {
        console.error("Error creating restaurant:", error);
    }
}

createRestaurant(newRestaurant);
