import { NextResponse } from "next/server";
import { Type } from "@google/genai";
import { getGeminiClient } from "@/lib/gemini";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File | null;
        const title = (formData.get("title") as string) || "Weekly Parish Bulletin";
        const sundayDate = (formData.get("sundayDate") as string) || "This Sunday";

        if (!file) {
            return NextResponse.json({ error: "No PDF file uploaded" }, { status: 400 });
        }

        const ai = getGeminiClient();
        if (!ai) {
            return NextResponse.json(
                { error: "GEMINI_API_KEY is missing in .env.local" },
                { status: 500 }
            );
        }

        const arrayBuffer = await file.arrayBuffer();
        const base64Pdf = Buffer.from(arrayBuffer).toString("base64");

        const response = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: [
                {
                    inlineData: {
                        mimeType: "application/pdf",
                        data: base64Pdf,
                    },
                },
                "Extract the top 3 to 5 urgent parish announcements from this Catholic parish weekly bulletin PDF, plus a clean plain-text summary of all dates, feast days, society meetings, and notices so our Parish AI Concierge can answer parishioner questions accurately.",
            ],
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        notices: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "Top 3-5 concise parish announcements for the website homepage.",
                        },
                        extractedText: {
                            type: Type.STRING,
                            description: "Clean summary of all schedules, notices, and events in the bulletin.",
                        },
                    },
                    required: ["notices", "extractedText"],
                },
            },
        });

        const parsed = JSON.parse(response.text || "{}");
        const notices: string[] = parsed.notices || [];
        const extractedText: string = parsed.extractedText || "";

        let publicPdfUrl = "/sample-bulletin.pdf";
        const supabase = getSupabaseAdmin();

        if (supabase) {
            const filePath = `bulletin-${Date.now()}.pdf`;
            const { error: uploadError } = await supabase.storage
                .from("bulletins")
                .upload(filePath, Buffer.from(arrayBuffer), {
                    contentType: "application/pdf",
                });

            if (!uploadError) {
                const { data: urlData } = supabase.storage
                    .from("bulletins")
                    .getPublicUrl(filePath);
                publicPdfUrl = urlData.publicUrl;
            }

            await supabase.from("bulletins").insert({
                title,
                sunday_date: sundayDate,
                pdf_url: publicPdfUrl,
                urgent_notices: notices,
                raw_extracted_text: extractedText,
            });
        }

        return NextResponse.json({
            success: true,
            notices,
            pdfUrl: publicPdfUrl,
        });
    } catch (error) {
        console.error("Bulletin parse error:", error);
        return NextResponse.json(
            { error: "Failed to parse bulletin PDF" },
            { status: 500 }
        );
    }
}