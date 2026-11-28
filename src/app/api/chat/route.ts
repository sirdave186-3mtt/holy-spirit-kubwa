import { NextResponse } from "next/server";
import { getGeminiClient, buildGroundedParishContext } from "@/lib/gemini";

export const maxDuration = 25;

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();
        const ai = getGeminiClient();

        if (!ai) {
            return NextResponse.json({
                reply:
                    "Peace be with you! The Parish Digital Concierge is missing its GEMINI_API_KEY in Vercel Environment Variables.",
            });
        }

        const parishKnowledge = await buildGroundedParishContext();

        const systemInstruction = `
You are the 24/7 Parish Digital Concierge for Holy Spirit Catholic Church, Azayapi / Kubwa byazhin Across, Abuja (Catholic Archdiocese of Abuja; Parish Priest: Rev. Fr. Leo Kor).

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

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 12000);

        try {
            const response = await ai.models.generateContent({
                model: "gemini-3.8-flash",
                contents: formattedHistory,
                config: {
                    systemInstruction,
                    temperature: 0.2,
                    thinkingConfig: { thinkingBudget: 0 },
                    abortSignal: controller.signal,
                },
            });

            clearTimeout(timeoutId);

            return NextResponse.json({
                reply:
                    response.text ||
                    "Peace be with you! How may I assist you with parish schedules or sacraments today?",
            });
        } catch (apiErr: any) {
            clearTimeout(timeoutId);
            console.error("Gemini API call error:", apiErr?.message || apiErr);
            return NextResponse.json({
                reply:
                    "Peace be with you! I am momentarily busy. Please try again in a few seconds or reach the Parish Office on WhatsApp.",
            });
        }
    } catch (error: any) {
        console.error("Parish Concierge route error:", error?.message || error);
        return NextResponse.json({
            reply:
                "Peace be with you! Unable to process that request right now. Please try again shortly.",
        });
    }
}