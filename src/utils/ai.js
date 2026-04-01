/**
 * Ollama AI Integration Utility
 */

const OLLAMA_URL = 'http://localhost:11434/api/generate';

/**
 * Generate a health nudge or advice using local Ollama
 * @param {string} prompt - The user query or context
 * @param {string} model - The ollama model to use (default: llama3)
 * @returns {Promise<string>} AI response
 */
export async function generateAIAdvice(prompt, model = 'llama3') {
    try {
        const response = await fetch(OLLAMA_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: model,
                prompt: `أنت مساعد صحي ذكي خبير. قدم نصيحة نصيرة ومحفزة باللغة العربية بناءً على السياق التالي: ${prompt}. اجعل النصيحة قصيرة جداً (أقل من 30 كلمة).`,
                stream: false
            }),
        });

        if (!response.ok) {
            throw new Error('Ollama connection failed');
        }

        const data = await response.json();
        return data.response;
    } catch (error) {
        console.error('Ollama Error:', error);
        return null;
    }
}

/**
 * Get personalized AI analysis based on current health metrics
 */
export async function getHealthAIAnalysis(user, metrics) {
    const prompt = `المستخدم: ${user.name}، الوزن: ${user.weight} كجم، الطول: ${user.height} سم، BMI: ${metrics.bmi} (${metrics.bmiClass.category}). الهدف: ${user.goal}.`;
    return generateAIAdvice(prompt);
}
