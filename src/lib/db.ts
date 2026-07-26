import mongoose from "mongoose";

// Direct MongoDB Atlas URI bypassing Windows DNS SRV query restrictions
const getMongoUri = (): string => {
  if (process.env.MONGODB_URI && process.env.MONGODB_URI.trim() !== "") {
    return process.env.MONGODB_URI.trim();
  }

  // Direct seed list connection for cluster0.ayblrox.mongodb.net
  return "mongodb://ilaiyaraja:Iraja2002%40@ac-b8sqs9o-shard-00-00.ayblrox.mongodb.net:27017,ac-b8sqs9o-shard-00-01.ayblrox.mongodb.net:27017,ac-b8sqs9o-shard-00-02.ayblrox.mongodb.net:27017/aurelle_cabs?tls=true&authSource=admin&retryWrites=true&w=majority";
};

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose | null> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache || { conn: null, promise: null };

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

export async function connectToDatabase(): Promise<typeof mongoose | null> {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (mongoose.connection.readyState === 1) {
    cached.conn = mongoose;
    return mongoose;
  }

  if (!cached.promise) {
    const opts: mongoose.ConnectOptions = {
      serverSelectionTimeoutMS: 4000, // Short timeout so fallback store activates seamlessly
      connectTimeoutMS: 4000,
      socketTimeoutMS: 10000,
      tls: true,
      tlsAllowInvalidCertificates: true,
      tlsAllowInvalidHostnames: true,
    };

    const targetUri = getMongoUri();

    cached.promise = mongoose
      .connect(targetUri, opts)
      .then((m) => {
        console.log("✅ Connected to MongoDB Cloud Atlas successfully!");
        return m;
      })
      .catch((err) => {
        console.warn("⚠️ MongoDB Cloud Atlas unavailable. Using in-memory store:", err.message);
        cached.promise = null;
        return null;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    cached.conn = null;
  }

  return cached.conn && mongoose.connection.readyState === 1 ? cached.conn : null;
}
