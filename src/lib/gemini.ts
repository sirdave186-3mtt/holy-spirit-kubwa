import { GoogleGenAI } from "@google/genai";
import {
    PARISH_INFO,
    MASS_SCHEDULES,
    SACRAMENT_GUIDES,
    CLERGY_AND_LEADERSHIP,
    GROUPS_AND_SOCIETIES,
    GIVING_ACCOUNTS,
    BULLETINS,
} from "@/data/parish-placeholders";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey.includes("your_gemini")) {
        return null;
    }
    return new GoogleGenAI({ apiKey });
}

let cachedContext: { text: string; expiresAt: number } | null = null;

export async function buildGroundedParishContext(): Promise<string> {
    if (cachedContext && Date.now() < cachedContext.expiresAt) {
        return cachedContext.text;
    }

    let latestBulletinsText = BULLETINS.map(
        (b) => `Bulletin (${b.sundayDate} - ${b.title}): ${b.urgentNotices.join(" | ")}`
    ).join("\n");

    const supabase = getSupabaseAdmin();
    if (supabase) {
        try {
            const queryPromise = supabase
                .from("bulletins")
                .select("title, sunday_date, urgent_notices, raw_extracted_text")
                .order("created_at", { ascending: false })
                .limit(2);

            // Don't let slow DB latency delay the AI Concierge beyond 1,500ms
            const timeoutPromise = new Promise<{ data: null }>((resolve) =>
                setTimeout(() => resolve({ data: null }), 1500)
            );

            const { data } = (await Promise.race([queryPromise, timeoutPromise])) as any;

            if (data && data.length > 0) {
                latestBulletinsText = data
                    .map(
                        (b: any) =>
                            `Bulletin (${b.sunday_date} - ${b.title}):\nNotices: ${(b.urgent_notices || []).join(" | ")}\nFull Text: ${b.raw_extracted_text || ""}`
                    )
                    .join("\n\n");
            }
        } catch {
            // Fallback seamlessly to static placeholder bulletins
        }
    }

    const context = `
PARISH IDENTITY:
- Name: ${PARISH_INFO.name}
- Location: ${PARISH_INFO.fullAddress}
- Archdiocese: ${PARISH_INFO.archdiocese} (Local Ordinary: Most Rev. Dr. Ignatius Ayau Kaigama; Auxiliary Bishop: Most Rev. Dr. Anselm Umoren; Archbishop Emeritus: John Cardinal Onaiyekan)
- Parish Priest: ${PARISH_INFO.parishPriest}
- Office Hours: ${PARISH_INFO.officeHours}
- Phone: ${PARISH_INFO.phone} | WhatsApp: +${PARISH_INFO.whatsappNumber} | Email: ${PARISH_INFO.email}
- Social Media: Facebook (${PARISH_INFO.socials.facebook}) | Instagram (${PARISH_INFO.socials.instagram}) | YouTube (${PARISH_INFO.socials.youtube})

VERIFIED LITURGICAL & MASS SCHEDULES:
${MASS_SCHEDULES.map(
        (cat) =>
            `${cat.category}:\n` +
            cat.items.map((i) => `  - ${i.dayOrLabel}: ${i.time} ${i.notes ? `(${i.notes})` : ""}`).join("\n")
    ).join("\n")}

SACRAMENTAL PREPARATION & REQUIREMENTS:
${SACRAMENT_GUIDES.map(
        (s) =>
            `${s.title}: ${s.summary}\n  Requirements: ${s.requirements.join("; ")}\n  Schedule: ${s.scheduleNote}`
    ).join("\n")}

PARISH CLERGY & PASTORAL COUNCIL:
${CLERGY_AND_LEADERSHIP.map(
        (l) => `- ${l.name} — ${l.role}${l.quoteOrBio ? ` (${l.quoteOrBio})` : ""}`
    ).join("\n")}

PARISH GROUPS & SOCIETIES:
${GROUPS_AND_SOCIETIES.map(
        (g) => `- ${g.name} (${g.acronym || g.category}): Meets ${g.meetingDayTime} at ${g.venue}.`
    ).join("\n")}

OFFICIAL PARISH GIVING ACCOUNTS:
${GIVING_ACCOUNTS.map(
        (a) => `- ${a.purpose}: ${a.bankName} | ${a.accountName} | ${a.accountNumber}`
    ).join("\n")}

LATEST WEEKLY BULLETINS & ANNOUNCEMENTS:
${latestBulletinsText}
`.trim();

    cachedContext = { text: context, expiresAt: Date.now() + 5 * 60_000 };
    return context;
}