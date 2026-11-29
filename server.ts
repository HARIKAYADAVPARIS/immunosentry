import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { runAnalyzeRisk } from "./api/_analyzeRiskCore";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Secure API endpoint for irAE risk analysis with Living Knowledge Base
  app.post("/api/analyze-risk", async (req, res) => {
    try {
      const result = await runAnalyzeRisk(req.body);
      return res.json(result);
    } catch (error: any) {
      console.error("Clinical Risk Route Error:", error);
      const statusCode =
        typeof error?.message === "string" && error.message.startsWith("Missing required")
          ? 400
          : 500;
      return res.status(statusCode).json({ error: error.message || "Failed to analyze risk." });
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
