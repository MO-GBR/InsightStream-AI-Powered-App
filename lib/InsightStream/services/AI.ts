// AI - Gemini and Puter integration for content generation and sentiment analysis.
import { GoogleGenAI } from "@google/genai";
import OpenAI from "openai";
import { puter } from '@heyputer/puter.js';

// Load environment variables for API keys
const puterToken = process.env.PUTER_JS_AUTHENTICATION_TOKEN;
const key = process.env.GEMINI_API_KEY;

// Initialize Puter and OpenAI clients with the respective API keys
const AI_OPENAI = new OpenAI({
    baseURL: "https://api.puter.com/puterai/openai/v1/",
    apiKey: puterToken
});

// Initialize Google Gemini client with the API key
export const AI_GEMINI = new GoogleGenAI({
    apiKey: key
});

// Gemini - Generate content (Text)
export const generateContent_Gemini = async (prompt: string) => {
    try {
        const response = await AI_GEMINI.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        
        return response.text;
    } catch (error) {
        console.error('Error at AI_Gemini', error);
    }
};

// Open AI - Generate content (Text)
export const generateContent_OpenAI = async (prompt: string) => {
    try {
        const response = await AI_OPENAI.chat.completions.create({
            model: "gpt-4o",
            messages: [
                { role: "system", content: "You are a helpful assistant for brand monitoring and sentiment analysis." },
                { role: "user", content: prompt }
            ]
        });
        return response.choices[0].message.content;
    } catch (error) {
        console.error('Error at AI_OpenAI', error);
    }
};

// Puter AI - Generate content (Text)
export const generateContent_Puter = async (prompt: string) => {
    try {
        const response = await puter.ai.chat(prompt);
        return response;
    } catch (error) {
        console.error('Error at AI_Puter', error);
    }
};

// Open AI -  Embedding Text using Puter's embedding API
export async function embedChunks(chunks: string[]) {
    const embeddings = await AI_OPENAI.embeddings.create({
        model: "text-embedding-3-small",
        input: chunks,
    });
    return embeddings.data.map(e => e.embedding);
};

export async function embedQuery(query: string) {
    const res = await AI_OPENAI.embeddings.create({
        model: "text-embedding-3-small",
        input: query,
    });
    return res.data[0].embedding;
};

// Gemini - Embedding Text using Gemini's embedding API
export async function geminiEmbedChunks(chunks: string[]) {
    const response = await AI_GEMINI.models.embedContent({
        model: 'gemini-embedding-001',
        contents: chunks
    });
    return response.embeddings;
};

export async function geminiEmbedQuery(query: string) {
    const response = await AI_GEMINI.models.embedContent({
        model: 'gemini-embedding-001',
        contents: query
    });
    return response.embeddings[0].values;
};