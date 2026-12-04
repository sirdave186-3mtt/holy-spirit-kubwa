import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
    const authHeader = req.headers.get("authorization");
    if (
        process.env.CRON_SECRET &&
        authHeader !== `Bearer ${process.env.CRON_SECRET}`
    ) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey =
        process.env.SUPABASE_SERVICE_ROLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
        return NextResponse.json(
            { ok: false, error: "Missing Supabase credentials" },
            { status: 500 }
        );
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    const { error } = await supabase
        .from("bulletins")
        .select("id", { count: "exact", head: true });

    if (error) {
        console.error("Supabase keep-alive error:", error.message);
        return NextResponse.json(
            { ok: false, error: error.message },
            { status: 500 }
        );
    }

    return NextResponse.json({
        ok: true,
        message: "Supabase keep-alive ping succeeded",
        timestamp: new Date().toISOString(),
    });
}