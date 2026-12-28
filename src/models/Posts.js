import mongoose from "mongoose";
const { Schema } = mongoose;

// 1. Define the Schema
const post = new Schema(
  {
    // Id: {type: String, required: true, unique: true, trim: true},
    createdAt: { type: Date, default: Date.now },
    postedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      trim: true,
    },
    replayId: { type: String, required: false, trim: true },
    description: { type: String, required: false, maxlength: 280 },
    imagePath: { type: String, trim: true },
    likedBy: [{ type: Schema.Types.ObjectId, ref: "User" }],
    rePosts: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  {
    timestamps: true,
  },
);

// 2. Compile the Schema into a Model
const Posts = mongoose.model("Posts", post);

export default Posts;
