const { GoogleGenerativeAI } = require("@google/generative-ai");
GEMINI_KEY = "AIzaSyDWXRykqO5H4mDkMuG2qCaVuPHTivUYm-4"

const genAI = new GoogleGenerativeAI(GEMINI_KEY);

async function* generateContentStream(medicalHistory, text) {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const fullUserPrompt = `
            Context: The following is the patient's medical history: ${medicalHistory}.
            Task: Act as a professional doctor. Understand the patient's problem and suggest exactly what to do.
            Constraint: First, ask specifically about the symptoms they are currently experiencing.
            Patient asks: ${text}
        `;

        const result = await model.generateContentStream(fullUserPrompt);

        for await (const chunk of result.stream) {
            const chunkText = chunk.text();
            if (chunkText) yield chunkText;
        }
    } catch (error) {
        console.error('Gemini Service Error:', error);
        throw error;
    }
}

module.exports = { generateContentStream };