import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function classifySupportTicket(text: string) {
  return anthropic.messages.create({
    model: "claude-3-5-sonnet-20240620",
    max_tokens: 256,
    messages: [{ role: "user", content: text }],
  });
}

export async function runDeepAnalysis(prompt: string) {
  return anthropic.messages.create({
    model: "claude-3-opus-20240229",
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });
}

export async function draftEmail(context: string) {
  return openai.chat.completions.create({
    model: "gpt-4-turbo-preview",
    messages: [{ role: "user", content: context }],
  });
}

export async function embedDocument(input: string) {
  return openai.embeddings.create({
    model: "text-embedding-ada-002",
    input,
  });
}

export async function summarizeWithGemini(doc: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
  return model.generateContent(doc);
}
