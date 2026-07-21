import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini if key exists
  const ai = process.env.GEMINI_API_KEY
    ? new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      })
    : null;

  // API Route: Recommendations
  app.post("/api/recommendations", async (req, res) => {
    try {
      const { weatherData, city } = req.body;
      if (!weatherData) {
        return res.status(400).json({ error: "No weather data provided" });
      }

      if (!ai) {
        // Fallback recommendations if Gemini key is missing
        return res.json({
          summary: "Weather insights are currently in manual mode.",
          alert: {
            severity: "info",
            message: "No immediate custom alerts. Connect a Gemini API key for intelligent, real-time climate trend forecasting and automated planning recommendations.",
          },
          categories: [
            {
              title: "General Recommendation",
              recommendation: "Check the 7-day forecast cards below for daily trends and prepare appropriately with layered clothing.",
              icon: "Shirt",
            },
            {
              title: "Outdoor Suitability",
              recommendation: "Review high/low temperatures and wind speeds before planning outdoor sports or travel.",
              icon: "Bike",
            },
          ],
          climateTrend: "Manual analysis active. Please check the charts below to inspect local thermal and precipitation curves.",
        });
      }

      // We will prompt Gemini to analyze the weatherData (current, hourly, daily, etc.)
      const prompt = `
        Analyze the following weather data for ${city || "the requested city"} and provide:
        1. A high-level climatology trend summary (e.g., is it unseasonably hot/cold, typical seasonal weather, or extreme?).
        2. Real-time precipitation alerts or safety/activity-planning notices based on the current and upcoming conditions.
        3. Simple, practical planning recommendations for the next 7 days (e.g., outdoor activities suitability, what to wear, driving/travel cautions, energy saving tips).
        4. Specific advice for vulnerable groups (children, elderly, pets) or gardening/farming if relevant to extreme temperatures/precipitation.

        Here is the JSON weather data:
        ${JSON.stringify(weatherData, null, 2)}

        Return your analysis formatted in clean JSON with the following structure:
        {
          "summary": "High-level visual summary text (max 2 sentences)",
          "alert": {
            "severity": "none" | "info" | "warning" | "danger",
            "message": "Detailed alert message or 'No immediate precipitation alerts.'"
          },
          "categories": [
            {
              "title": "Category title (e.g., Clothing & Gear, Outdoor Activities, Commute & Travel, Home & Garden)",
              "recommendation": "Detailed actionable recommendation text",
              "icon": "Lucide icon name representation (MUST be one of: Shirt, Bike, Car, Home, Shield, AlertTriangle, CloudRain, Sun, Wind)"
            }
          ],
          "climateTrend": "Short explanation (1-2 sentences) of the local climate trend shown in this forecast compared to general expectations."
        }
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const responseText = response.text || "{}";
      const result = JSON.parse(responseText.trim());
      res.json(result);
    } catch (error: any) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate recommendations" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
