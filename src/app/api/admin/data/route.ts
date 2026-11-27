import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { BULLETINS, HOMILIES } from "@/data/parish-placeholders";

export async function GET() {
    const supabase = getSupabaseAdmin();

    if (!supabase) {
        return NextResponse.json({
            connected: false,
            intentions: [
                {
                    id: "demo-1",
                    intention_type: "Thanksgiving & Birthday Blessings",
                    intention_details: "Thanksgiving to God for family protection and birthday blessings for Mrs. Grace Adeyemi.",
                    preferred_date: "2026-11-29",
                    preferred_mass_time: "8:30 AM Sunday Mass",
                    requester_name: "Mr. Samuel Adeyemi",
                    requester_phone: "0803 123 4567",
                    stipend_reference: "GTB-883920",
                    status: "Pending",
                    created_at: new Date().toISOString(),
                },
            ],
            bulletins: BULLETINS,
            homilies: HOMILIES,
        });
    }

    const [intentionsRes, bulletinsRes, homiliesRes] = await Promise.all([
        supabase.from("mass_intentions").select("*").order("created_at", { ascending: false }),
        supabase.from("bulletins").select("*").order("created_at", { ascending: false }),
        supabase.from("homilies").select("*").order("created_at", { ascending: false }),
    ]);

    return NextResponse.json({
        connected: true,
        intentions: intentionsRes.data || [],
        bulletins: bulletinsRes.data?.length ? bulletinsRes.data : BULLETINS,
        homilies: homiliesRes.data?.length ? homiliesRes.data : HOMILIES,
    });
}