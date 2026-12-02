import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import { NextResponse } from "next/server";



export async function getFeaturedProjects(){
  try{
    await connectDB();

    const projects = await Project.find({
      featured: true
    }).sort({createdAt: -1});

    return projects;

  }catch(e){
    console.error("Error in GetFeaturedProjects: ", e);

    NextResponse.json({
      success: false,
      message: "Internal Server Error"
    })
  }
}