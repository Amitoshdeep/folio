import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if(!MONGODB_URI){
  throw new Error("MONGODB URI is missing in env");
}

type mongooseCache = {
  conn: typeof mongoose | null,
  promise: Promise<typeof mongoose> | null;
}

declare global{
  var mongooseCache: mongooseCache | undefined;
}

const cached = globalThis.mongooseCache ??= {
  conn: null,
  promise: null
};

export async function connectDB(){
  
  if(cached.conn){
    return cached.conn;
  }

  if(!cached.promise){
    cached.promise = mongoose.connect(MONGODB_URI);
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

}