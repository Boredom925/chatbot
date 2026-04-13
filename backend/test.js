import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();

async function run() {
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });
    
    console.log("ai instance:", typeof ai.chats);
    
    const chat = ai.chats.create({
      model: 'gemini-flash-latest',
      config: {
        systemInstruction: "You are a helpful, smart, and friendly assistant.",
      }
    });

    const response = await chat.sendMessage({ message: "Hello" });
    console.log(response.text);
  } catch (err) {
    console.error("Test failed:", err);
  }
}
run();
