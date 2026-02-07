import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initializeDb } from "./db.js";
import moodRoutes from "./routes/moods.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/moods", moodRoutes);

app.get("/", (req, res) => {
  res.json({ status: "API is running", message: "Mental Health API v1.0" });
});

(async () => {
  try {
    await initializeDb();
    
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running on port ${process.env.PORT}`);
      console.log(`📍 Test: http://localhost:${process.env.PORT}`);
      console.log(`📊 API Docs: http://localhost:${process.env.PORT}/api/moods`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
})();
