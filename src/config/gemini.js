import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
    console.error("Error: Missing VITE_GEMINI_API_KEY. Set it in your .env file.");
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
});

const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
    responseMimeType: "text/plain",
};

// ✅ Accepts a prompt as input and returns the API response
async function run(prompt) {
    const chatSession = model.startChat({
        generationConfig,
        history: [],
    });

    try {
        console.log("Sending prompt:", prompt); // ✅ Log input
        const result = await chatSession.sendMessage(prompt);
        const responseText = await result.response.text();
        console.log("Response from Gemini:", responseText); // ✅ Log response
        return responseText; // ✅ Return the response
    } catch (error) {
        console.error("Error generating response:", error);
        return null;
    }
}

export default run;
