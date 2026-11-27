import { getSupabaseAdmin } from "@/lib/supabase/server";
import { BULLETINS, HOMILIES } from "@/data/parish-placeholders";
import { BulletinItem, HomilyItem } from "@/types/parish";

export async function getLiveBulletins(): Promise<BulletinItem[]> {
    const supabase = getSupabaseAdmin();
    if (!supabase) return BULLETINS;

    try {
        const { data, error } = await supabase
            .from("bulletins")
            .select("*")
            .order("created_at", { ascending: false });

        if (error || !data || data.length === 0) return BULLETINS;

        return data.map((row: any) => ({
            id: row.id,
            title: row.title,
            sundayDate: row.sunday_date,
            pdfUrl: row.pdf_url,
            urgentNotices: row.urgent_notices || [],
        }));
    } catch {
        return BULLETINS;
    }
}

export async function getLiveHomilies(): Promise<HomilyItem[]> {
    const supabase = getSupabaseAdmin();
    if (!supabase) return HOMILIES;

    try {
        const { data, error } = await supabase
            .from("homilies")
            .select("*")
            .order("created_at", { ascending: false });

        if (error || !data || data.length === 0) return HOMILIES;

        return data.map((row: any) => ({
            id: row.id,
            title: row.title,
            date: row.date,
            liturgicalSunday: row.liturgical_sunday,
            preacher: row.preacher,
            youtubeId: row.youtube_id,
            scriptureReadings: row.scripture_readings || [],
            aiTakeaways: row.ai_takeaways || [],
        }));
    } catch {
        return HOMILIES;
    }
}