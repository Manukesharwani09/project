import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const uri = process.env.MONGODB_URI;
console.log("MongoDB URI:", uri); // Debugging line to check if URI is loaded
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const database = client.db("elevenlabs");
    const audiosCollection = database.collection("audios");

    // routes
    app.get("/api/audio", async (req, res) => {
      const { language } = req.query;

      try {
        const audioDoc = await audiosCollection.findOne({ language });

        if (!audioDoc) {
          return res
            .status(404)
            .json({ error: "Audio not found for the specified language" });
        }

        res.json({ url: audioDoc.audioUrl });
      } catch (err) {
        console.error("Database error:", err);
        res.status(500).json({ error: "Internal server error" });
      }
    });

    app.listen(port, () => {
      console.log(`🚀 Server running on port ${port}`);
    });
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB:", error);
    process.exit(1);
  }
}

run();

// optional: close MongoDB connection on app exit
process.on("SIGINT", async () => {
  await client.close();
  console.log("MongoDB connection closed");
  process.exit(0);
});
