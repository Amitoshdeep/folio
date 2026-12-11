import mongoose, {
  Schema,
  InferSchemaType,
  Model,
} from "mongoose";

const GallerySchema = new Schema(
  {
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },

    publicId: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    width: {
      type: Number,
      required: true,
      min: 1,
    },

    height: {
      type: Number,
      required: true,
      min: 1,
    },

    caption: {
      type: String,
      trim: true,
      maxlength: 300,
      default: "",
    },

    likes: {
      type: Number,
      default: 0,
      min: 0,
    },

    likedBy: { type: [String], select: false },

    published: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

GallerySchema.index({
  published: 1,
  createdAt: -1,
  _id: -1,
});

export type GalleryDocument = InferSchemaType<
  typeof GallerySchema
>;

const Gallery =
  (mongoose.models.Gallery as Model<GalleryDocument>) ||
  mongoose.model<GalleryDocument>(
    "Gallery",
    GallerySchema
  );

export default Gallery;
