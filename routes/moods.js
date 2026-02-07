import express from "express";
import { getDb } from "../db.js";
import { getAIResponse } from "../services/aiService.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { user_id, mood_text } = req.body;

    if (!user_id || !mood_text || mood_text.trim() === "") {
      return res.status(400).json({ error: "user_id and mood_text are required" });
    }

    const db = getDb();

    const [result] = await db.query(
      "INSERT INTO mood_entries (user_id, mood_text) VALUES (?, ?)",
      [user_id, mood_text]
    );

    const aiMessage = await getAIResponse(mood_text);
    await db.query(
      "INSERT INTO ai_responses (mood_entry_id, ai_message) VALUES (?, ?)",
      [result.insertId, aiMessage]
    );

    res.json({ 
      id: result.insertId, 
      message: "Mood saved successfully", 
      aiMessage
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const db = getDb();
    
    const [rows] = await db.query(`
      SELECT 
        m.id, 
        m.user_id,
        m.mood_text,
        m.created_at,
        a.ai_message
      FROM mood_entries m
      LEFT JOIN ai_responses a ON m.id = a.mood_entry_id
      ORDER BY m.created_at DESC
    `);

    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const db = getDb();
    
    const [rows] = await db.query(`
      SELECT 
        m.id, 
        m.user_id,
        m.mood_text,
        m.created_at,
        a.ai_message
      FROM mood_entries m
      LEFT JOIN ai_responses a ON m.id = a.mood_entry_id
      WHERE m.id = ?
    `, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Mood entry not found" });
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const db = getDb();

    await db.query("DELETE FROM ai_responses WHERE mood_entry_id = ?", [id]);

    const [result] = await db.query("DELETE FROM mood_entries WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Mood entry not found" });
    }

    res.json({ message: "Mood entry deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
