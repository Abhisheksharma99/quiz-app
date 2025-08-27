import { MongoClient } from "mongodb"
import dotenv from "dotenv"

// Load environment variables
dotenv.config()

const MONGODB_URI = process.env.MONGODB_URI
const DB_NAME = "quiz-app"
const COLLECTION_NAME = "quiz-results"

async function setupMongoDB() {
  if (!MONGODB_URI) {
    console.error("MONGODB_URI environment variable is not set")
    process.exit(1)
  }

  const client = new MongoClient(MONGODB_URI)

  try {
    console.log("🔄 Connecting to MongoDB...")
    await client.connect()

    const db = client.db(DB_NAME)
    console.log(`Connected to database: ${DB_NAME}`)

    // Create collection if it doesn't exist
    const collections = await db.listCollections({ name: COLLECTION_NAME }).toArray()

    if (collections.length === 0) {
      console.log(`🔄 Creating collection: ${COLLECTION_NAME}`)
      await db.createCollection(COLLECTION_NAME)
      console.log(`Collection created: ${COLLECTION_NAME}`)
    } else {
      console.log(`Collection already exists: ${COLLECTION_NAME}`)
    }

    const collection = db.collection(COLLECTION_NAME)

    // Create indexes for better performance
    console.log("🔄 Creating indexes...")

    // Index on email for faster lookups
    await collection.createIndex({ email: 1 })
    console.log("Created index on email field")

    // Index on completedAt for sorting and date queries
    await collection.createIndex({ completedAt: -1 })
    console.log("Created index on completedAt field")

    // Compound index for email and completedAt
    await collection.createIndex({ email: 1, completedAt: -1 })
    console.log("Created compound index on email and completedAt")

    // Get collection stats
    const documentCount = await collection.countDocuments()
    const indexInfo = await collection.listIndexes().toArray()
    console.log(`Collection stats:`)
    console.log(`   - Documents: ${documentCount}`)
    console.log(`   - Indexes: ${indexInfo.length}`)
    console.log(`   - Index names: ${indexInfo.map(idx => idx.name).join(', ')}`)

    console.log("MongoDB setup completed successfully!")
  } catch (error) {
    console.error("Error setting up MongoDB:", error)
    process.exit(1)
  } finally {
    await client.close()
    console.log("MongoDB connection closed")
  }
}

// Run the setup
setupMongoDB().catch(console.error)
