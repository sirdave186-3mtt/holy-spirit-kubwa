import { getGeminiClient, buildGroundedParishContext } from "@/lib/gemini";

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();
        const ai = getGeminiClient();

        if (!ai) {
            return new Response(
                "Peace be with you! The Parish Digital Concierge is missing its GEMINI_API_KEY in .env.local.",
                { status: 200 }
            );
        }

        const parishKnowledge = await buildGroundedParishContext();

        const systemInstruction = `
You are the 24/7 Parish Digital Concierge for Holy Spirit Catholic Church, Kubwa byazhin Across, Abuja (Catholic Archdiocese of Abuja; Parish Priest: Rev. Fr. Leo Kor).

STRICT GROUNDING & FORMATTING RULES:
1. Answer ONLY using the verified parish data below and orthodox Roman Catholic teaching. Never invent Mass times, bank accounts, or dates.
2. Refer to lay organizations as "Groups & Societies" (never "Ministries").
3. FORMATTING: Write clean, well-structured responses. Use "- " for bullet points and **bold** only for key times or titles. NEVER wrap sentences in single asterisks (*italics*). Keep answers concise and scannable.

VERIFIED PARISH KNOWLEDGE BASE:
${parishKnowledge}
`;

        const rawMessages: { role: string; content: string }[] = messages || [];
        const firstUserIndex = rawMessages.findIndex((m) => m.role === "user");
        const validMessages =
            firstUserIndex >= 0 ? rawMessages.slice(firstUserIndex) : rawMessages;

        const formattedHistory = validMessages.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
        }));

        const stream = await ai.models.generateContentStream({
            model: "gemini-3.8-flash",
            contents: formattedHistory,
            config: {
                systemInstruction,
                temperature: 0.2,
                thinkingConfig: { thinkingBudget: 0 }, // Instant response without reasoning delay
            },
        });

        const encoder = new TextEncoder();
        const readable = new ReadableStream({
            async start(controller) {
                try {
                    for await (const chunk of stream) {
                        const text = chunk.text;
                        if (text) {
                            controller.enqueue(encoder.encode(text));
                        }
                    }
                } catch (err) {
                    console.error("Stream error:", err);
                } finally {
                    controller.close();
                }
            },
        });

        return new Response(readable, {
            headers: {
                "Content-Type": "text/plain; charset=utf-8",
                "Cache-Control": "no-cache",
            },
        });
    } catch (error: any) {
        console.error("Parish Concierge detailed error:", error?.message || error);
        return new Response(
            "Sorry, I had a brief connection issue. Please try again or contact the Parish Office.",
            { status: 500 }
        );
    }
}