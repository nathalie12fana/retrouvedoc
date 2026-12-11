import mongoose from "mongoose";

const cached = global._mongo || (global._mongo = { conn: null, promise: null });

export async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI manquant dans .env.local");
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
      .catch((e) => { cached.promise = null; throw e; }); // permet de réessayer si Mongo démarre plus tard
  }
  cached.conn = await cached.promise;
  return cached.conn;
}
