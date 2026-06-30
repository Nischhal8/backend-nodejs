import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  user: {
    name: {
      type: String,
      required: true
    },
    profileImage: String
  },

  content: {
    text: {
      type: String
    },
    image: {
      type: String   // post image URL
    }
  },

  mentions: [String],   // ['@sunnywarmusic', '@belascola']
  hashtags: [String],   // ['#folkmusic', '#dtlaartsdistrict']

  likes: {
    type: Number,
    default: 0
  },
  commentsCount: {
    type: Number,
    default: 0
  },
  shares: {
    type: Number,
    default: 0
  }

}, { timestamps: true });

const Post = mongoose.model('Post', postSchema);
export default Post;
