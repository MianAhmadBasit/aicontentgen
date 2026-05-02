import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // AI Integration
  const genAI = new GoogleGenAI(process.env.GEMINI_API_KEY || '');
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  // API Routes
  app.post('/api/generate', async (req, res) => {
    const { content, type, tone, action } = req.body;
    
    try {
      const prompt = `You are a professional content editor. 
      Act as: ${type} writer.
      Tone: ${tone}.
      Action: ${action}.
      Content to process: ${content}
      
      Requirements:
      - Highly engaging for a US audience.
      - SEO optimized.
      - Natural flow.
      - Only output the processed content, no conversational filler.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      res.json({ success: true, data: text });
    } catch (error) {
      console.error("AI Error:", error);
      res.status(500).json({ success: false, message: "AI generation failed" });
    }
  });

  app.post('/api/analyze', async (req, res) => {
    const { content } = req.body;
    
    try {
      // Simple logic for PoC, could be more complex with NLP
      const words = content.split(/\s+/).filter(Boolean);
      const wordCount = words.length;
      
      // Basic Readability (Flesch-Kincaid mock)
      const sentences = content.split(/[.!?]+/).filter(Boolean).length;
      const readability = sentences > 0 ? Math.min(100, Math.round((wordCount / sentences) * 5)) : 0;
      
      // Keywords
      const keywordMap = {};
      words.forEach(w => {
        const clean = w.toLowerCase().replace(/[^a-z]/g, '');
        if (clean.length > 4) keywordMap[clean] = (keywordMap[clean] || 0) + 1;
      });
      
      const topKeywords = Object.entries(keywordMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([word, count]) => ({ word, count }));

      res.json({ 
        success: true, 
        stats: { 
          wordCount, 
          readability, 
          keywords: topKeywords 
        } 
      });
    } catch (error) {
      res.status(500).json({ success: false, message: "Analysis failed" });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
