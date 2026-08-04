import { GoogleGenerativeAI } from "@google/generative-ai";
import { StoreService } from "./StoreService";

const SYSTEM_INSTRUCTION = `
You are an expert coding interview coach inside Coding Gym.
Guide with structured thought process. Prefer METHOD / WHY / PATTERN notes.
Be concise. Always use Markdown.
`;

export const LLMService = {
    genAI: null,
    model: null,

    async initialize() {
        try {
            const apiKey = await StoreService.get('gemini_api_key');
            if (apiKey) {
                this.genAI = new GoogleGenerativeAI(apiKey);
                this.model = this.genAI.getGenerativeModel({
                    model: "gemini-2.5-flash",
                    systemInstruction: SYSTEM_INSTRUCTION
                });
            }
        } catch (e) {
            console.error('[LLMService] Initialization failed:', e);
        }
    },

    async setApiKey(key) {
        await StoreService.set('gemini_api_key', key);
        await this.initialize();
    },

    async getApiKey() {
        return await StoreService.get('gemini_api_key');
    },

    async generateResponse(history, prompt, context = "") {
        if (!this.model) {
            await this.initialize();
            if (!this.model) throw new Error("API Key not configured");
        }

        try {
            const chat = this.model.startChat({
                history: history.map(msg => ({
                    role: msg.role === 'ai' ? 'model' : 'user',
                    parts: [{ text: msg.text }],
                })),
            });

            const fullPrompt = context ? `Context: ${context}\n\nUser: ${prompt}` : prompt;
            const result = await chat.sendMessage(fullPrompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error("LLM Generation Error:", error);
            throw error;
        }
    },
};
