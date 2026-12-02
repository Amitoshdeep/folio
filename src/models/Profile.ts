import mongoose, { Schema, InferSchemaType, Model } from "mongoose";

const SocialSchema = new Schema(
  {
    platform: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const ProfileSchema = new Schema(
  {
    _id: { type: String, required: true, default: "profile" },
    name: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    bio: { type: String, required: true, trim: true },
    avatar: { type: String, trim: true },
    resume: { type: String, trim: true },
    socials: { type: [SocialSchema], default: [] },
  },
  { timestamps: true }
);

export type ProfileDocument = InferSchemaType<typeof ProfileSchema>;

const Profile =
  (mongoose.models.Profile as Model<ProfileDocument>) ||
  mongoose.model<ProfileDocument>("Profile", ProfileSchema);

export default Profile;