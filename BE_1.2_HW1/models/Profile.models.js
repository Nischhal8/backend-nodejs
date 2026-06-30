import mongoose from "mongoose";

const ProfileSchema = mongoose.Schema({
    fullName:{
        type: String,
        required: true
    },
    username:{
        type: String,
        required: true,
        unique: true
    },
    bio:{
        type: String,
        default: ""
    },
    profilePicUrl:{
        type: String,
        default: ""
    },
    followingCount:{
        type: Number,
        default: 0
    },
    followerCount:{
        type: Number,
        default: 0
    },
    companyName:{
        type: String,
        default: ""
    },
    location:{
        type: String,
        default: ""
    },
    portfolioUrl:{
        type: String,
        default: ""
    }
}, { timestamps: true });

const Profile = mongoose.model("Profile", ProfileSchema);

export default Profile;
