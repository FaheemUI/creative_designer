import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { handleCloneChat, handleCloneSpeak } from './lib/clone-service.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const siteDir = path.join(__dirname, 'site');

app.use(express.json({ limit: '100kb' }));

app.post('/api/clone', async (req, res) => {
  const result = await handleCloneChat({
    message: req.body?.message,
    history: req.body?.history,
    apiKey: process.env.GEMINI_API_KEY
  });
  return res.status(result.status).json(result.body);
});

app.post('/api/clone/speak', async (req, res) => {
  const result = await handleCloneSpeak({
    text: req.body?.text,
    apiKey: process.env.GEMINI_API_KEY
  });
  return res.status(result.status).json(result.body);
});

app.use(express.static(siteDir, {
  extensions: ['html'],
  setHeaders(res, filePath) {
    if (/\.(html|css|js)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));

app.get('*', (req, res) => {
  res.sendFile(path.join(siteDir, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Static portfolio server listening on http://0.0.0.0:${PORT}`);
});

