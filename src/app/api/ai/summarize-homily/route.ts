import { NextResponse } from "next/server";
import { Type } from "@google/genai";
import { getGeminiClient } from "@/lib/gemini";
import { getSupabaseAdmin } from "@/lib/supabase/server";

function extractYouTubeId(input: string): string {
    const match = input.match(
        /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/
    );
    return match ? match[1] : input.trim();
}

export async function POST(req: Request) {
    try {
        const { title, liturgicalSunday, youtubeUrl, notes } = await req.json();
        const ai = getGeminiClient();

        if (!ai) {
            return NextResponse.json(
                { error: "GEMINI_API_KEY is missing in .env.local" },
                { status: 500 }
            );
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: `Summarize this Catholic Sunday homily into exactly 3 concise, spiritually uplifting bullet takeaways and identify the scripture readings mentioned.\n\nTitle: ${title}\nLiturgical Sunday: ${liturgicalSunday}\nNotes/Transcript: ${notes}`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        takeaways: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "Exactly 3 concise spiritual takeaways from the homily.",
                        },
                        scriptureReadings: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "Scripture citations mentioned or associated with this Sunday.",
                        },
                    },
                    required: ["takeaways", "scriptureReadings"],
                },
            },
        });

        const parsed = JSON.parse(response.text || "{}");
        const takeaways: string[] = (parsed.takeaways || []).slice(0, 3);
        const scriptureReadings: string[] = parsed.scriptureReadings || [];
        const youtubeId = extractYouTubeId(youtubeUrl);

        const supabase = getSupabaseAdmin();
        if (supabase) {
            await supabase.from("homilies").insert({
                title,
                date: new Date().toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                }),
                liturgical_sunday: liturgicalSunday,
                preacher: "Rev. Fr. Leo Kor",
                youtube_id: youtubeId,
                scripture_readings: scriptureReadings,
                ai_takeaways: takeaways,
            });
        }

        return NextResponse.json({
            success: true,
            takeaways,
            scriptureReadings,
        });
    } catch (error) {
        console.error("Homily summarize error:", error);
        return NextResponse.json(
            { error: "Failed to summarize homily" },
            { status: 500 }
        );
    }
}