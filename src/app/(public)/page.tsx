"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Calendar,
    FileDown,
    Bell,
    ArrowRight,
    Play,
    MapPin,
    Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MassScheduleAccordion } from "@/components/parish/MassScheduleAccordion";
import {
    PARISH_INFO,
    MASS_SCHEDULES,
    BULLETINS,
} from "@/data/parish-placeholders";

export default function HomePage() {
    const [playVideo, setPlayVideo] = useState(false);
    const latestBulletin = BULLETINS[0];

    return (
        <div className="space-y-16 pb-20">
            {/* 1. HERO SECTION */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2342] via-[#16325C] to-[#0B1930] py-14 text-white sm:py-20">
                <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#8B1E1E]/20 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
                    <div className="space-y-6 lg:col-span-6">
                        <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-white/5 px-3.5 py-1 text-xs font-medium text-amber-200 backdrop-blur-xs">
                            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                            {PARISH_INFO.archdiocese}
                        </div>

                        <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl">
                            Welcome to{" "}
                            <span className="text-amber-300">{PARISH_INFO.name}</span>
                        </h1>

                        <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-200">
                            <span className="inline-flex items-center gap-1.5 text-amber-200">
                                <MapPin className="h-4 w-4 shrink-0" />
                                {PARISH_INFO.locationTag}
                            </span>
                            <span className="text-slate-500">•</span>
                            <span>Parish Priest: {PARISH_INFO.parishPriest}</span>
                        </p>

                        <p className="max-w-xl text-base leading-relaxed text-slate-300">
                            Encounter Christ in the Holy Eucharist, grow in vibrant Catholic fellowship, and serve our Kubwa community in the grace of the Holy Spirit.
                        </p>

                        <div className="flex flex-wrap items-center gap-3.5 pt-2">
                            <Button
                                asChild
                                size="lg"
                                className="rounded-full bg-[#8B1E1E] px-6 font-semibold text-white shadow-lg shadow-black/20 hover:bg-[#6E1616]"
                            >
                                <a href="#liturgical-schedule">
                                    <Calendar className="mr-2 h-4 w-4" />
                                    View Mass Times
                                </a>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="rounded-full border-white/25 bg-white/10 px-6 font-semibold text-white backdrop-blur-xs hover:bg-white/20 hover:text-white"
                            >
                                <a href={latestBulletin.pdfUrl} download>
                                    <FileDown className="mr-2 h-4 w-4" />
                                    Weekly Bulletin (PDF)
                                </a>
                            </Button>
                        </div>
                    </div>

                    {/* Parish Introductory Video Slot */}
                    <div className="lg:col-span-6">
                        <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950/80 shadow-2xl">
                            <div className="relative aspect-video w-full">
                                {playVideo ? (
                                    <iframe
                                        className="h-full w-full"
                                        src={`https://www.youtube.com/embed/${PARISH_INFO.introVideoYouTubeId}?autoplay=1&rel=0`}
                                        title="Welcome to Holy Spirit Catholic Church, Kubwa"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                ) : (
                                    <button
                                        onClick={() => setPlayVideo(true)}
                                        className="group relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-tr from-[#0B1930] via-[#1B365D] to-[#2B4C7E] p-6 text-center transition-all"
                                    >
                                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-[#0F2342] shadow-xl transition-transform group-hover:scale-110">
                                            <Play className="ml-1 h-7 w-7 fill-current" />
                                        </div>
                                        <span className="text-base font-bold text-white sm:text-lg">
                                            Watch Parish Welcome Message
                                        </span>
                                        <span className="mt-1 text-xs text-slate-300">
                                            {PARISH_INFO.parishPriest} • {PARISH_INFO.locationTag}
                                        </span>
                                    </button>
                                )}
                            </div>
                            <div className="flex items-center justify-between border-t border-white/10 bg-[#091528] px-5 py-3 text-xs text-slate-300">
                                <span className="font-medium text-white">Parish Introductory Video</span>
                                <span className="text-amber-300/90">Kubwa Biaji Across</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. CENTERED LITURGICAL SCHEDULE */}
            <section
                id="liturgical-schedule"
                className="mx-auto max-w-3xl scroll-mt-24 px-4 sm:px-6"
            >
                <div className="mb-8 text-center">
                    <span className="inline-block rounded-full bg-[#8B1E1E]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#8B1E1E]">
                        Liturgical Schedule
                    </span>
                    <h2 className="mt-2.5 text-2xl font-extrabold text-[#0F2342] sm:text-3xl">
                        Mass, Confession & Adoration Times
                    </h2>
                    <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
                        Join us for the Holy Eucharist and Sacraments at Kubwa Biaji Across. Tap any category below to view times.
                    </p>
                </div>

                <MassScheduleAccordion schedules={MASS_SCHEDULES} compact />

                <div className="mt-6 text-center">
                    <Link
                        href="/mass-times"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2342] hover:text-[#8B1E1E] hover:underline"
                    >
                        View Holy Days & Sacramental Preparation Guides
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </section>

            {/* 3. THIS WEEK'S PARISH ANNOUNCEMENTS */}
            <section className="mx-auto max-w-5xl px-4 sm:px-6">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-[#8B1E1E]">
                                <Bell className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-[#0F2342] sm:text-xl">
                                    This Week&apos;s Parish Announcements
                                </h2>
                                <p className="text-xs font-medium text-slate-500">{latestBulletin.sundayDate}</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                            <Button asChild size="sm" variant="outline" className="rounded-full">
                                <Link href="/bulletin-news">All News & Gallery</Link>
                            </Button>
                            <Button asChild size="sm" className="rounded-full bg-[#0F2342] text-white hover:bg-[#193663]">
                                <a href={latestBulletin.pdfUrl} download>
                                    <FileDown className="mr-1.5 h-4 w-4" />
                                    Download Bulletin
                                </a>
                            </Button>
                        </div>
                    </div>

                    <div className="mt-5 grid gap-4 md:grid-cols-3">
                        {latestBulletin.urgentNotices.map((notice, idx) => (
                            <div
                                key={idx}
                                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-sm leading-relaxed text-slate-700"
                            >
                                <span className="mb-1.5 inline-block rounded-md bg-[#8B1E1E]/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#8B1E1E]">
                                    Notice #{idx + 1}
                                </span>
                                <p>{notice}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}