import mongoose, { Schema, InferSchemaType, Model } from "mongoose";


const BlogSchema = new Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, unique: true ,required: true, trim: true, lowercase: true },
  description: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  readingTime: { type: Number, required: true, min: 1},
  likes: { type: Number, default: 0, min: 0 },
  likedBy: { type: [String], select: false },
  published: { type: Boolean, default: false },
  publishedAt: { type: Date, default: null },
}, { timestamps: true })

export type BlogDocument = InferSchemaType<typeof BlogSchema>;

const Blog = 
  (mongoose.models.Blog as Model<BlogDocument>) ||
  mongoose.model<BlogDocument>("Blog", BlogSchema);

export default Blog;
