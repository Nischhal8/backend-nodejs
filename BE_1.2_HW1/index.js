import mongoose from "mongoose";
import { initializeDB } from "./dbConnect/db.connect.js";
import Profile from "./models/Profile.models.js";
import fs from "fs";

const jsonData = fs.readFileSync("./ProfilesData.json", "utf-8");
const profiles = JSON.parse(jsonData);

const seedData = async () => {
    try {
        await initializeDB();
        for (const profile of profiles) {
            const newProfile = new Profile({
                fullName: profile.fullName,
                username: profile.username,
                bio: profile.bio,
                profilePicUrl: profile.profilePicUrl,
                followingCount: profile.followingCount,
                followerCount: profile.followerCount,
                companyName: profile.companyName,
                location: profile.location,
                portfolioUrl: profile.portfolioUrl
            });
            await newProfile.save();
        }
        console.log("Data seeding completed.");
      } catch (error) {
        console.error("Error occurred while seeding data:", error);
      } finally {
        await mongoose.connection.close();
    }
};

seedData();