import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();

async function run() {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
  });
  
  try {
    const listResponse = await ai.models.list();
    for await (const model of listResponse) {
      console.log(model.name);
    }
  } catch (err) {
    console.error("Failed:", err);
  }
}
run();
