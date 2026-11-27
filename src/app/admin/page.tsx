"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Cross,
    FileUp,
    Inbox,
    BookOpen,
    Sparkles,
    CheckCircle2,
    Lock,
    ArrowLeft,
    Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ParishAdminPage() {
    const [unlocked, setUnlocked] = useState(false);
    const [pin, setPin] = useState("");
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<any>({ connected: false, intentions: [], bulletins: [], homilies: [] });

    // Bulletin AI Sync State
    const [bulletinTitle, setBulletinTitle] = useState("");
    const [bulletinDate, setBulletinDate] = useState("");
    const [bulletinFile, setBulletinFile] = useState<File | null>(null);
    const [parsingBulletin, setParsingBulletin] = useState(false);
    const [parsedNotices, setParsedNotices] = useState<string[]>([]);

    // Homily AI Summarizer State
    const [homilyTitle, setHomilyTitle] = useState("");
    const [homilySunday, setHomilySunday] = useState("");
    const [homilyYoutube, setHomilyYoutube] = useState("");
    const [homilyNotes, setHomilyNotes] = useState("");
    const [summarizing, setSummarizing] = useState(false);
    const [generatedTakeaways, setGeneratedTakeaways] = useState<string[]>([]);

    const loadDashboard = async () => {
        setLoading(true);
        const res = await fetch("/api/admin/data");
        const json = await res.json();
        setData(json);
        setLoading(false);
    };

    useEffect(() => {
        if (unlocked) loadDashboard();
    }, [unlocked]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (pin === "2026" || pin.length >= 4) {
            setUnlocked(true);
        }
    };

    const updateIntentionStatus = async (id: string, status: string) => {
        await fetch("/api/intentions", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, status }),
        });
        setData((prev: any) => ({
            ...prev,
            intentions: prev.intentions.map((item: any) =>
                item.id === id ? { ...item, status } : item
            ),
        }));
    };

    const handleParseBulletin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!bulletinFile) return;
        setParsingBulletin(true);
        try {
            const formData = new FormData();
            formData.append("file", bulletinFile);
            formData.append("title", bulletinTitle || "Weekly Parish Bulletin");
            formData.append("sundayDate", bulletinDate || "This Sunday");

            const res = await fetch("/api/ai/parse-bulletin", {
                method: "POST",
                body: formData,
            });
            const json = await res.json();
            if (json.notices) {
                setParsedNotices(json.notices);
                loadDashboard();
            }
        } finally {
            setParsingBulletin(false);
        }
    };

    const handleSummarizeHomily = async (e: React.FormEvent) => {
        e.preventDefault();
        setSummarizing(true);
        try {
            const res = await fetch("/api/ai/summarize-homily", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: homilyTitle,
                    liturgicalSunday: homilySunday,
                    youtubeUrl: homilyYoutube,
                    notes: homilyNotes,
                }),
            });
            const json = await res.json();
            if (json.takeaways) {
                setGeneratedTakeaways(json.takeaways);
                loadDashboard();
            }
        } finally {
            setSummarizing(false);
        }
    };

    if (!unlocked) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0F2342] px-4">
                <Card className="w-full max-w-md border-0 shadow-2xl">
                    <CardHeader className="text-center">
                        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#8B1E1E] text-white">
                            <Lock className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-2xl font-extrabold text-[#0F2342]">
                            Parish Communications Portal
                        </CardTitle>
                        <CardDescription>
                            Holy Spirit Catholic Church, Kubwa byazhin Across
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div>
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                                    Enter Parish Staff PIN (Default: 2026)
                                </label>
                                <Input
                                    type="password"
                                    required
                                    placeholder="••••"
                                    value={pin}
                                    onChange={(e) => setPin(e.target.value)}
                                    className="mt-1.5 text-center text-lg tracking-widest"
                                />
                            </div>
                            <Button type="submit" className="w-full rounded-full bg-[#0F2342] text-white">
                                Access Dashboard
                            </Button>
                            <div className="text-center">
                                <Link href="/" className="text-xs text-slate-500 hover:underline">
                                    ← Back to Parish Website
                                </Link>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] pb-16">
            {/* Admin Top Bar */}
            <header className="border-b border-slate-200 bg-[#0F2342] px-4 py-4 text-white sm:px-6">
                <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8B1E1E]">
                            <Cross className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                            <h1 className="truncate text-base font-bold sm:text-lg">
                                Parish Admin Dashboard
                            </h1>
                            <p className="text-xs text-slate-300">
                                Holy Spirit Catholic Church, Kubwa
                            </p>
                            <p className="mt-0.5 text-[11px] font-medium">
                                {data.connected ? (
                                    <span className="text-emerald-300">● Live Supabase Connected</span>
                                ) : (
                                    <span className="text-amber-300">● Preview Mode</span>
                                )}
                            </p>
                        </div>
                    </div>

                    <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="w-fit rounded-full border-white/25 bg-white/10 text-xs text-white hover:bg-white/20"
                    >
                        <Link href="/">
                            <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
                            View Live Site
                        </Link>
                    </Button>
                </div>
            </header>

            {/* Admin Tabs */}
            <main className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
                <Tabs defaultValue="intentions" className="space-y-6">
                    <TabsList className="grid h-auto w-full grid-cols-1 gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 sm:grid-cols-3">
                        <TabsTrigger
                            value="intentions"
                            className="justify-start gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold sm:justify-center sm:text-sm"
                        >
                            <Inbox className="h-4 w-4 shrink-0" />
                            <span>Mass Intentions ({data.intentions.length})</span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="bulletin"
                            className="justify-start gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold sm:justify-center sm:text-sm"
                        >
                            <FileUp className="h-4 w-4 shrink-0" />
                            <span>Smart Bulletin Sync</span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="homilies"
                            className="justify-start gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold sm:justify-center sm:text-sm"
                        >
                            <BookOpen className="h-4 w-4 shrink-0" />
                            <span>Homily AI Publisher</span>
                        </TabsTrigger>
                    </TabsList>
                    {/* TAB 1: MASS INTENTIONS INBOX */}
                    <TabsContent value="intentions" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg text-[#0F2342]">
                                    Submitted Mass Intentions
                                </CardTitle>
                                <CardDescription>
                                    Review parishioner Mass intention requests and mark them confirmed for the altar book.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {loading ? (
                                    <p className="text-sm text-slate-500">Loading intentions...</p>
                                ) : (
                                    data.intentions.map((item: any) => (
                                        <div
                                            key={item.id}
                                            className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                                        >
                                            <div className="space-y-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <Badge className="bg-[#0F2342] text-white">
                                                        {item.preferred_date} • {item.preferred_mass_time}
                                                    </Badge>
                                                    <Badge variant="outline">{item.intention_type}</Badge>
                                                    <Badge
                                                        className={
                                                            item.status === "Confirmed"
                                                                ? "bg-emerald-100 text-emerald-900"
                                                                : "bg-amber-100 text-amber-900"
                                                        }
                                                    >
                                                        {item.status}
                                                    </Badge>
                                                </div>
                                                <p className="pt-1 text-sm font-medium text-slate-900">
                                                    {item.intention_details}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    From: <strong>{item.requester_name}</strong> ({item.requester_phone})
                                                    {item.stipend_reference && ` • Ref: ${item.stipend_reference}`}
                                                </p>
                                            </div>

                                            <div className="flex shrink-0 gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => updateIntentionStatus(item.id, "Confirmed")}
                                                >
                                                    <CheckCircle2 className="mr-1.5 h-4 w-4 text-emerald-600" />
                                                    Confirm
                                                </Button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* TAB 2: SMART WEEKLY BULLETIN SYNC */}
                    <TabsContent value="bulletin">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg text-[#0F2342]">
                                    <Sparkles className="h-5 w-5 text-[#8B1E1E]" />
                                    Upload Weekly Bulletin PDF (Auto-Syncs Announcements & AI Concierge)
                                </CardTitle>
                                <CardDescription>
                                    Upload the Sunday PDF bulletin. AI will automatically extract the top announcements and update the 24/7 Parish Chatbot knowledge base.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleParseBulletin} className="space-y-4">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <Input
                                            required
                                            placeholder="Bulletin Title (e.g., 1st Sunday of Advent)"
                                            value={bulletinTitle}
                                            onChange={(e) => setBulletinTitle(e.target.value)}
                                        />
                                        <Input
                                            required
                                            placeholder="Sunday Date (e.g., November 29, 2026)"
                                            value={bulletinDate}
                                            onChange={(e) => setBulletinDate(e.target.value)}
                                        />
                                    </div>
                                    <Input
                                        type="file"
                                        accept="application/pdf"
                                        required
                                        onChange={(e) => setBulletinFile(e.target.files?.[0] || null)}
                                    />
                                    <Button
                                        type="submit"
                                        disabled={parsingBulletin}
                                        className="rounded-full bg-[#8B1E1E] text-white hover:bg-[#6E1616]"
                                    >
                                        {parsingBulletin ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                AI Parsing PDF...
                                            </>
                                        ) : (
                                            "Upload & Auto-Extract Notices"
                                        )}
                                    </Button>
                                </form>

                                {parsedNotices.length > 0 && (
                                    <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                                        <p className="mb-2 text-xs font-bold uppercase text-emerald-900">
                                            Extracted Parish Announcements:
                                        </p>
                                        <ul className="space-y-1.5 text-sm text-slate-800">
                                            {parsedNotices.map((n, i) => (
                                                <li key={i}>• {n}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* TAB 3: INTERACTIVE HOMILY SUMMARIZER */}
                    <TabsContent value="homilies">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg text-[#0F2342]">
                                    <Sparkles className="h-5 w-5 text-[#8B1E1E]" />
                                    Publish Sunday Homily with AI Spiritual Takeaways
                                </CardTitle>
                                <CardDescription>
                                    Paste the YouTube video link and brief homily notes or scripture readings—AI generates 3 concise spiritual takeaways automatically.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSummarizeHomily} className="space-y-4">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <Input
                                            required
                                            placeholder="Homily Title"
                                            value={homilyTitle}
                                            onChange={(e) => setHomilyTitle(e.target.value)}
                                        />
                                        <Input
                                            required
                                            placeholder="Liturgical Sunday (e.g., 1st Sunday of Advent)"
                                            value={homilySunday}
                                            onChange={(e) => setHomilySunday(e.target.value)}
                                        />
                                    </div>
                                    <Input
                                        required
                                        placeholder="YouTube Video URL or ID"
                                        value={homilyYoutube}
                                        onChange={(e) => setHomilyYoutube(e.target.value)}
                                    />
                                    <Textarea
                                        required
                                        rows={4}
                                        placeholder="Paste homily transcript, key points, or scripture readings here..."
                                        value={homilyNotes}
                                        onChange={(e) => setHomilyNotes(e.target.value)}
                                    />
                                    <Button
                                        type="submit"
                                        disabled={summarizing}
                                        className="rounded-full bg-[#0F2342] text-white"
                                    >
                                        {summarizing ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                Generating Takeaways...
                                            </>
                                        ) : (
                                            "Generate Takeaways & Publish"
                                        )}
                                    </Button>
                                </form>

                                {generatedTakeaways.length > 0 && (
                                    <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
                                        <p className="mb-2 text-xs font-bold uppercase text-[#0F2342]">
                                            Generated 3-Bullet Spiritual Takeaways:
                                        </p>
                                        <ul className="space-y-1.5 text-sm text-slate-700">
                                            {generatedTakeaways.map((t, i) => (
                                                <li key={i}>• {t}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    );
}