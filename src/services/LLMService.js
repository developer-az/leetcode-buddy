import { GoogleGenerativeAI } from "@google/generative-ai";
import { StoreService } from "./StoreService";

// Default system instruction for the "Thought Process"
const SYSTEM_INSTRUCTION = `
You are an expert coding interview coach. Your goal is to guide the user through solving a LeetCode problem using a structured "Thought Process".
Do not give the full solution immediately. Guide them step-by-step.
Be concise, encouraging, and technical.
ALWAYS use Markdown formatting. Use code blocks for code, bold for emphasis, and lists for steps.
`;

export const LLMService = {
    genAI: null,
    model: null,

    async initialize() {
        try {
            const apiKey = await StoreService.get('gemini_api_key');
            console.log('[LLMService] Initializing. Key found:', !!apiKey); // Do not log full key
            if (apiKey) {
                this.genAI = new GoogleGenerativeAI(apiKey);
                // User confirmed 2.5 Flash was working (logs verify it was recognized)
                this.model = this.genAI.getGenerativeModel({
                    model: "gemini-2.5-flash",
                    systemInstruction: SYSTEM_INSTRUCTION
                });
                console.log('[LLMService] Model initialized: gemini-2.5-flash');
            } else {
                console.warn('[LLMService] No API key found in store.');
            }
        } catch (e) {
            console.error('[LLMService] Initialization failed:', e);
        }
    },

    async setApiKey(key) {
        console.log('[LLMService] Setting new API key...');
        await StoreService.set('gemini_api_key', key);
        await this.initialize();
    },

    async getApiKey() {
        return await StoreService.get('gemini_api_key');
    },

    async generateResponse(history, prompt, context = "") {
        console.log('[LLMService] generateResponse called.');
        if (!this.model) {
            console.log('[LLMService] Model not ready, attempting initialize...');
            await this.initialize();
            if (!this.model) {
                console.error('[LLMService] Model still not ready after initialize.');
                throw new Error("API Key not configured");
            }
        }

        try {
            console.log('[LLMService] Generating content...');
            const chat = this.model.startChat({
                history: history.map(msg => ({
                    role: msg.role === 'ai' ? 'model' : 'user',
                    parts: [{ text: msg.text }],
                })),
            });

            const fullPrompt = context ? `Context: ${context}\n\nUser: ${prompt}` : prompt;
            const result = await chat.sendMessage(fullPrompt);
            const response = await result.response;
            console.log('[LLMService] Generation success.');
            return response.text();
        } catch (error) {
            console.error("LLM Generation Error:", error);
            throw error;
        }
    },

    // Helper to generate specific thought process steps
    async generateStepGuidance(step, problemData) {
        if (!this.model) return "Please configure your API Key in settings to get AI guidance.";

        const prompts = {
            understand: `Help me understand the problem "${problemData.title}". Break down the requirements and constraints briefly.`,
            plan: `What are some potential approaches to solve "${problemData.title}"? Compare time complexities.`,
            pseudocode: `Let's write pseudocode for the optimal approach for "${problemData.title}".`,
            code: `Review my code or help me write the actual solution in Python/JS/Java.`,
            review: `What are some edge cases we should test for "${problemData.title}"?`
        };

        try {
            const result = await this.model.generateContent(prompts[step] || prompts.understand);
            return result.response.text();
        } catch (e) {
            return "Error generating guidance. Please check your API key.";
        }
    }
};
