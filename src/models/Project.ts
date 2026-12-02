import mongoose, { Schema, InferSchemaType, Model } from "mongoose";



const ProjectSchema = new Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  technologies: { type:[
    {type: String, trim: true}
  ], default: [] },
  github: {type: String, trim: true},
  website: {type: String, trim: true },
  featured: {type: Boolean, default: false }
}, { timestamps: true })

export type ProjectDocument = InferSchemaType<typeof ProjectSchema>;

const Project =
  (mongoose.models.Project as Model<ProjectDocument>) ||
  mongoose.model<ProjectDocument>("Project", ProjectSchema);

export default Project;