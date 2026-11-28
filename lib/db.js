import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI;

let cached = global._vacantraMongoose;
if (!cached) cached = global._vacantraMongoose = { conn: null, promise: null };

export const hasDB = () => Boolean(process.env.MONGODB_URI);

export async function connectDB() {
  if (!uri) throw new Error('MONGODB_URI is not set. Add it to your .env.local file.');
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 8000 })
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

// Run a DB query without ever crashing a public page.
export async function safe(fn, fallback) {
  try {
    if (!hasDB()) return fallback;
    await connectDB();
    return await fn();
  } catch (err) {
    console.error('[db]', err.message);
    return fallback;
  }
}

export const plain = (doc) => JSON.parse(JSON.stringify(doc));
