import { initializeDB } from "../BE_2.1_HW2/db/db.connect.js";
import Hotel from "./models/hotels.models.js";

initializeDB();

const newHotel = {
  name: "New Hotel",
  category: ["Mid-Range"],
  location: "123 Main Street, Frazer Town",
  rating: 4.0,
  reviews: [],
  website: "https://hotel-example.com",
  phoneNumber: "+1234567890",
  checkInTime: "2:00 PM",
  checkOutTime: "12:00 PM",
  amenities: ["Laundry", "Room Service"],
  priceRange: "$$$ (31-60)",
  reservationsNeeded: true,
  isParkingAvailable: true,
  isWifiAvailable: true,
  isPoolAvailable: false,
  isSpaAvailable: false,
  isRestaurantAvailable: true,
  photos: [
    "https://example.com/hotel-photo1.jpg",
    "https://example.com/hotel-photo2.jpg",
  ],
};

async function createHotel(hotel) {
  try {
    const newHotelDoc = new Hotel(hotel);
    const savedHotel = await newHotelDoc.save();

    console.log("Hotel created successfully:");
    console.log(savedHotel);
  } catch (error) {
    console.error("Error creating hotel:", error);
  }
}

createHotel(newHotel);