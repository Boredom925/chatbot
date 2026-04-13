import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// We only keep a simple history cache here for demo purposes. 
// In production, use a database.
const conversations = new Map();

app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversationId } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const id = conversationId || 'default-session';
    
    // Initialize session if needed
    if (!conversations.has(id)) {
      conversations.set(id, ai.chats.create({
         model: 'gemini-flash-latest',
         config: {
           systemInstruction: "You are a helpful, smart, and friendly assistant.",
         }
      }));
    }

    const chat = conversations.get(id);

    // Send message to Gemini
    const response = await chat.sendMessage({ message });

    res.json({ 
      text: response.text, 
      conversationId: id 
    });

  } catch (error) {
    console.error('Error with Gemini API:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});
