import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true, maxlength: 500 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

const postSchema = new mongoose.Schema(
  {
    image: {
      url: { type: String, required: true },
      publicId: { type: String, default: "" },
      width: { type: Number, default: 0 },
      height: { type: Number, default: 0 },
    },
    title: { type: String, required: true, trim: true, maxlength: 100, index: true },
    description: { type: String, default: "", trim: true, maxlength: 1000 },
    category: { type: String, required: true, trim: true, index: true },
    tags: [{ type: String, trim: true, lowercase: true, index: true }],
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    comments: [commentSchema],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  },
  { timestamps: true }
);

postSchema.index({ title: "text", description: "text", tags: "text", category: "text" });
postSchema.index({ createdAt: -1, category: 1 });

export default mongoose.model("Post", postSchema);
