"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Calendar,
    FileDown,
    Bell,
    ArrowRight,
    Clock,
    Sparkles,
    HeartHandshake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MassScheduleAccordion } from "@/components/parish/MassScheduleAccordion";
import { ParishGallery } from "@/components/parish/ParishGallery";
import {
    PARISH_INFO,
    MASS_SCHEDULES,
    BULLETINS,
} from "@/data/parish-placeholders";

export default function HomePage() {
    const [heroImgError, setHeroImgError] = useState(false);
    const latestBulletin = BULLETINS[0];

    return (
        <div className="space-y-16 pb-20">
            {/* 1. FULL-BLEED ST. JOHN'S-STYLE HERO SECTION */}
            <section className="relative flex min-h-[540px] items-center overflow-hidden bg-gradient-to-br from-[#8B1E1E] via-[#6E1616] to-[#3D0A0A] py-16 text-white sm:min-h-[600px] sm:py-24">
                {!heroImgError && (
                    <img
                        src="/images/overview.jpeg"
                        alt="Holy Spirit Catholic Church, Kubwa"
                        onError={() => setHeroImgError(true)}
                        className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                )}
                {/* Rich oxblood-tinted dark overlay for high-contrast white text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#2A0707]/90 via-[#4A0E0E]/80 to-[#2A0707]/65" />

                <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6">
                    <div className="mx-auto flex max-w-3xl flex-col items-center space-y-6 text-center">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-xs">
                            <Sparkles className="h-3.5 w-3.5 text-amber-200" />
                            <span>Catholic Archdiocese of Abuja • Azayapi / Kubwa byazhin Across</span>
                        </div>

                        <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Welcome to Holy Spirit Catholic Church
                        </h1>

                        <p className="mx-auto max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                            Encounter Christ in the Holy Eucharist, grow in vibrant Catholic fellowship, and serve our Kubwa community in the grace of the Holy Spirit.
                        </p>

                        {/* Quick Sunday Mass Schedule Pill */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#8B1E1E]/90 px-4 py-2 text-xs font-semibold text-white shadow-md backdrop-blur-xs sm:text-sm">
                            <Clock className="h-4 w-4 text-amber-200" />
                            <span>Sundays: 6:30 AM &amp; 9:30 AM</span>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                            <Button
                                asChild
                                size="lg"
                                className="rounded-full bg-[#8B1E1E] px-6 font-semibold text-white shadow-lg shadow-black/25 hover:bg-[#6E1616]"
                            >
                                <Link href="/mass-times">
                                    <Calendar className="mr-2 h-4 w-4" />
                                    Mass Times &amp; Sacraments
                                </Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="rounded-full border-white/40 bg-white px-6 font-semibold text-[#8B1E1E] shadow-lg shadow-black/15 hover:bg-[#FDF2F2] hover:text-[#6E1616]"
                            >
                                <Link href="/contact">
                                    <HeartHandshake className="mr-2 h-4 w-4" />
                                    Book a Mass Intention
                                </Link>
                            </Button>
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
                    <span className="inline-block rounded-full bg-[#FDF2F2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#8B1E1E]">
                        Liturgical Schedule
                    </span>
                    <h2 className="mt-2.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                        Mass, Confession &amp; Adoration Times
                    </h2>
                    <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
                        Join us for the Holy Eucharist and Sacraments at {PARISH_INFO.locationTag}. Tap any category below to view times.
                    </p>
                </div>

                <MassScheduleAccordion schedules={MASS_SCHEDULES} compact />

                <div className="mt-6 text-center">
                    <Link
                        href="/mass-times"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8B1E1E] hover:text-[#6E1616] hover:underline"
                    >
                        View Holy Days &amp; Sacramental Preparation Guides
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </section>

            {/* 3. 12-PHOTO PARISH LIFE GALLERY */}
            <ParishGallery />

            {/* 4. THIS WEEK'S PARISH ANNOUNCEMENTS */}
            <section className="mx-auto max-w-5xl px-4 sm:px-6">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2F2] text-[#8B1E1E]">
                                <Bell className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                                    This Week&apos;s Parish Announcements
                                </h2>
                                <p className="text-xs font-medium text-slate-500">{latestBulletin.sundayDate}</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                            <Button asChild size="sm" variant="outline" className="rounded-full border-[#8B1E1E]/30 text-[#8B1E1E] hover:bg-[#FDF2F2]">
                                <Link href="/bulletin-news">All News &amp; Gallery</Link>
                            </Button>
                            <Button asChild size="sm" className="rounded-full bg-[#8B1E1E] text-white hover:bg-[#6E1616]">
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
                                className="rounded-xl border border-slate-200/80 bg-[#FAF9F6] p-4 text-sm leading-relaxed text-slate-700"
                            >
                                <span className="mb-1.5 inline-block rounded-md bg-[#FDF2F2] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#8B1E1E]">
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
