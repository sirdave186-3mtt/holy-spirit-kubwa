import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { sendMassIntentionEmail } from "@/lib/resend";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const {
            intentionType,
            intentionDetails,
            preferredDate,
            preferredMassTime,
            requesterName,
            requesterPhone,
            requesterEmail,
            stipendReference,
        } = body;

        if (!intentionDetails || !preferredDate || !requesterName || !requesterPhone) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const supabase = getSupabaseAdmin();
        if (supabase) {
            const { error } = await supabase.from("mass_intentions").insert({
                intention_type: intentionType,
                intention_details: intentionDetails,
                preferred_date: preferredDate,
                preferred_mass_time: preferredMassTime,
                requester_name: requesterName,
                requester_phone: requesterPhone,
                requester_email: requesterEmail || null,
                stipend_reference: stipendReference || null,
            });
            if (error) console.error("Supabase insert error:", error);
        }

        await sendMassIntentionEmail(body);

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("Mass intention route error:", err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    const { id, status } = await req.json();
    const supabase = getSupabaseAdmin();
    if (!supabase) return NextResponse.json({ success: true, mock: true });

    const { error } = await supabase
        .from("mass_intentions")
        .update({ status })
        .eq("id", id);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true });
}