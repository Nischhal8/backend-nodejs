import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
    fullName: String,
    username: String,
    profilePicUrl: String,
    bio: String,
    companyName: String,
    city: String,
    portfolioUrl: String,
    handle: String,
    followers: Number,
    following: Number,
    isOnline: Boolean,
});

const TwitterProfile = mongoose.model("TwitterProfile", profileSchema);

export default TwitterProfile