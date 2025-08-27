import { MongoClient, type Db } from "mongodb"

if (!process.env.MONGODB_URI) {
  throw new Error('Invalid/Missing environment variable: "MONGODB_URI"')
}

const uri = process.env.MONGODB_URI

// Optimized options for Vercel serverless environment
const getConnectionOptions = () => {
  const isProduction = process.env.NODE_ENV === "production"
  
  if (isProduction) {
    // Minimal options for Vercel to avoid TLS conflicts
    return {
      maxPoolSize: 1, // Single connection for serverless
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      family: 4, // Force IPv4
    }
  } else {
    // Development options
    return {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 10000,
      maxPoolSize: 10,
      minPoolSize: 5,
      maxIdleTimeMS: 30000,
      retryWrites: true,
      retryReads: true,
    }
  }
}

let client: MongoClient
let clientPromise: Promise<MongoClient>

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined
}

// Create connection with environment-specific options
const options = getConnectionOptions()

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options)
    global._mongoClientPromise = client.connect()
  }
  clientPromise = global._mongoClientPromise
} else {
  // Production: Create fresh connection for each serverless invocation
  client = new MongoClient(uri, options)
  clientPromise = client.connect()
}

export default clientPromise

export async function getDatabase(): Promise<Db> {
  try {
    const client = await clientPromise
    const db = client.db("quiz-app")
    
    // Quick ping to verify connection
    await db.admin().ping()
    return db
  } catch (error) {
    console.error("MongoDB connection error:", error)
    
    // For production/Vercel, try one more time with a fresh connection
    if (process.env.NODE_ENV === "production") {
      try {
        console.log("Retrying MongoDB connection with fresh client...")
        const freshClient = new MongoClient(uri, { 
          maxPoolSize: 1,
          serverSelectionTimeoutMS: 10000,
        })
        const connectedClient = await freshClient.connect()
        const db = connectedClient.db("quiz-app")
        await db.admin().ping()
        return db
      } catch (retryError) {
        console.error("MongoDB retry failed:", retryError)
        throw new Error("Failed to connect to MongoDB")
      }
    }
    
    throw new Error("Failed to connect to MongoDB")
  }
}
