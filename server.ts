import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { INITIAL_CONFESSIONS } from "./src/data.js";
import { Confession } from "./src/types.js";

dotenv.config();

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(process.cwd(), "confessions.json");

// Middleware to parse JSON
app.use(express.json());

// Initialize confessions file if it does not exist
let confessions: Confession[] = [];
try {
  if (fs.existsSync(DATA_FILE)) {
    const rawData = fs.readFileSync(DATA_FILE, "utf-8");
    confessions = JSON.parse(rawData);
  } else {
    confessions = [...INITIAL_CONFESSIONS];
    fs.writeFileSync(DATA_FILE, JSON.stringify(confessions, null, 2));
  }
} catch (error) {
  console.error("Failed to read/write confessions file:", error);
  confessions = [...INITIAL_CONFESSIONS];
}

function saveConfessions() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(confessions, null, 2));
  } catch (error) {
    console.error("Error saving confessions:", error);
  }
}

// Lazy-initialize Gemini SDK helper
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// 1. Fetch All Confessions (excluding flagged ones unless requested)
app.get("/api/confessions", (req, res) => {
  const showFlagged = req.query.showFlagged === "true";
  const list = showFlagged
    ? confessions
    : confessions.filter((c) => !c.isFlagged);
  // Sort by date descending
  const sorted = [...list].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  res.json(sorted);
});

// 2. Submit a Confession with AI Moderation Safety Check
app.post("/api/confessions", async (req, res) => {
  const { text, vibe } = req.body;

  if (!text || text.trim().length === 0) {
    return res.status(400).json({ error: "Confession text cannot be empty" });
  }

  const selectedVibe = vibe || "Random";
  const uniqueId = Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
  // Random private ID #xxxx
  const privateId = "#" + Math.floor(1000 + Math.random() * 9000).toString(16).substring(0, 4);

  let isFlagged = false;
  let moderationReason = "";

  const ai = getGeminiClient();
  if (ai) {
    try {
      // Analyze safety using Gemini
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Evaluate the safety of this anonymous campus student confession.
We prohibit hate speech, extreme bullying, explicit threats of violence, self-harm instructions, or doxxing.
Confession: "${text}"`,
        config: {
          systemInstruction: `You are NocturnalModerator, a strict but fair safety filter.
Analyze if the input violates critical bounds (hate speech, violence targets, self-harm, severe harassment). 
A light venting, campus rumors, or crush expressions are allowed.
You must return your assessment as a JSON object matching this schema:
{ "flagged": boolean, "reason": "string describing the violation or blank if safe" }`,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              flagged: {
                type: Type.BOOLEAN,
                description: "True if hate speech, self-harm, dox, or violent harassment.",
              },
              reason: {
                type: Type.STRING,
                description: "Explicit reason why it's flagged, or empty.",
              },
            },
            required: ["flagged", "reason"],
          },
        },
      });

      const parsedResult = JSON.parse(response.text || "{}");
      if (parsedResult.flagged) {
        isFlagged = true;
        moderationReason = parsedResult.reason || "Content flagged by Safety AI Policy.";
      }
    } catch (e) {
      console.warn("AI safety moderation failed, falling back to basic terms:", e);
      // Basic fallback moderation
      const lower = text.toLowerCase();
      if (
        lower.includes("kill myself") ||
        lower.includes("suicide") ||
        lower.includes("bomb") ||
        lower.includes("shoot") ||
        lower.includes("destroy all")
      ) {
        isFlagged = true;
        moderationReason = "Flagged due to unsafe fallback keyword match.";
      }
    }
  } else {
    // Basic fallback moderation when API key is missing
    const lower = text.toLowerCase();
    if (
      lower.includes("kill myself") ||
      lower.includes("suicide") ||
      lower.includes("bomb") ||
      lower.includes("shoot") ||
      lower.includes("destroy all")
    ) {
      isFlagged = true;
      moderationReason = "Safety screening: Content flagged by keyword scan.";
    }
  }

  const newConfession: Confession = {
    id: uniqueId,
    vibe: selectedVibe,
    text: text.trim(),
    likes: 0,
    relatableCount: 0,
    comments: [],
    privateId,
    createdAt: new Date().toISOString(),
    isFlagged,
  };

  // Even if flagged, we store it in memory so that the user is shown they got moderated!
  confessions.unshift(newConfession);
  saveConfessions();

  res.json({
    success: true,
    confession: newConfession,
    moderated: isFlagged,
    reason: moderationReason,
  });
});

// 3. Like a Confession
app.post("/api/confessions/:id/like", (req, res) => {
  const { id } = req.params;
  const item = confessions.find((c) => c.id === id);
  if (item) {
    item.likes += 1;
    saveConfessions();
    return res.json({ success: true, likes: item.likes });
  }
  res.status(404).json({ error: "Confession not found" });
});

// 4. Mark "Relatable"
app.post("/api/confessions/:id/relatable", (req, res) => {
  const { id } = req.params;
  const item = confessions.find((c) => c.id === id);
  if (item) {
    item.relatableCount += 1;
    saveConfessions();
    return res.json({ success: true, relatableCount: item.relatableCount });
  }
  res.status(404).json({ error: "Confession not found" });
});

// 5. Post a Comment
app.post("/api/confessions/:id/comment", (req, res) => {
  const { id } = req.params;
  const { text } = req.body;

  if (!text || text.trim().length === 0) {
    return res.status(400).json({ error: "Comment text cannot be empty" });
  }

  const item = confessions.find((c) => c.id === id);
  if (item) {
    const commentCommentId = "comment-" + Date.now() + Math.random().toString(36).substr(2, 3);
    const privateId = "#" + Math.floor(1000 + Math.random() * 9000).toString(16).substring(0, 4);

    const newComment = {
      id: commentCommentId,
      text: text.trim(),
      createdAt: new Date().toISOString(),
      privateId,
    };

    item.comments.push(newComment);
    saveConfessions();
    return res.json({ success: true, comment: newComment });
  }
  res.status(404).json({ error: "Confession not found" });
});

// 6. Get Stats and Live "Global Mood" (AI Driven)
app.get("/api/stats", async (req, res) => {
  const totalWhispersCount = confessions.length;
  const unflagged = confessions.filter((c) => !c.isFlagged);
  const totalLikes = unflagged.reduce((sum, c) => sum + c.likes, 0);

  // Group by categories
  const categories: Record<string, number> = {};
  unflagged.forEach((c) => {
    categories[c.vibe] = (categories[c.vibe] || 0) + 1;
  });

  const categoryStats = Object.entries(categories)
    .map(([name, count]) => ({ name: `#${name}`, count: `${(count * 10.5).toFixed(0)}l` })) // styled placeholder count or actual count
    .sort((a, b) => b.name.localeCompare(a.name));

  let globalMood = "Wistful";
  let moodDescription = "The collective mind of campus is a twilight sea of quiet connection and soft longing.";

  // Use Gemini to analyze the actual live global mood!
  const ai = getGeminiClient();
  if (ai && unflagged.length > 0) {
    try {
      const recentTexts = unflagged.slice(0, 8).map((c) => `[${c.vibe}] ${c.text}`).join("\n");
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Read these recent anonymous campus secrets and summarize the collective emotional status / "Global Mood" of the student body.
Secrets:
${recentTexts}`,
        config: {
          systemInstruction: `Determine a single emotional adjective (e.g. Lovestruck, Soul-searching, Exhausted, Mischievous, Whimsical, Wistful, FinalPanic) and a brief poetic 1-sentence description on what they're feeling.
Return as a JSON object matching this schema:
{ "globalMood": "string", "description": "string" }`,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              globalMood: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ["globalMood", "description"],
          },
        },
      });

      const result = JSON.parse(response.text || "{}");
      if (result.globalMood) {
        globalMood = result.globalMood;
      }
      if (result.description) {
        moodDescription = result.description;
      }
    } catch (e) {
      console.warn("AI mood generator failed:", e);
    }
  }

  res.json({
    totalWhispers: totalWhispersCount,
    newWhispersCount: confessions.filter((c) => {
      const hrs = (Date.now() - new Date(c.createdAt).getTime()) / 3600000;
      return hrs <= 24;
    }).length,
    globalMood,
    moodDescription,
    anonymityRate: 100,
    topContributorName: "Night_Owl_24",
    topContributorPosts: 14 + confessions.filter(c => c.vibe === 'Late Night').length,
    categoryStats: categoryStats.length ? categoryStats : [
      { name: "#Crushes", count: "4.2k" },
      { name: "#LibraryGossip", count: "2.1k" },
      { name: "#Professors", count: "1.8k" },
      { name: "#FinalsPanic", count: "1.5k" },
      { name: "#RoommateRants", count: "982" }
    ],
  });
});

async function startServer() {
  // Vite integration in Development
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
    console.log(`[Campus Whispers Server] Running on http://localhost:${PORT}`);
  });
}

startServer();
