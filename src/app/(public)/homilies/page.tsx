"use client";

import { useState } from "react";
import { BookOpen, Play, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HOMILIES, PARISH_INFO } from "@/data/parish-placeholders";

export default function HomiliesPage() {
    const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

    return (
        <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
            <div className="space-y-3 border-b border-slate-200 pb-6">
                <Badge className="bg-[#8B1E1E]/10 text-[#8B1E1E] hover:bg-[#8B1E1E]/10">
                    Word of God & Reflection
                </Badge>
                <h1 className="text-3xl font-extrabold tracking-tight text-[#8B1E1E] sm:text-4xl">
                    Sunday Homilies & Reflections
                </h1>
                <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
                    Watch Sunday homilies from {PARISH_INFO.name} and reflect on AI-distilled spiritual takeaways and Sunday scripture readings.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                {HOMILIES.map((homily) => (
                    <Card key={homily.id} className="overflow-hidden border-slate-200/90 bg-white shadow-sm">
                        {/* Video Player / Facade */}
                        <div className="aspect-video w-full bg-slate-900">
                            {activeVideoId === homily.id ? (
                                <iframe
                                    className="h-full w-full"
                                    src={`https://www.youtube.com/embed/${homily.youtubeId}?autoplay=1&rel=0`}
                                    title={homily.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            ) : (
                                <button
                                    onClick={() => setActiveVideoId(homily.id)}
                                    className="group flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#8B1E1E] to-[#1D3E70] p-6 text-center text-white"
                                >
                                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-amber-400 text-[#8B1E1E] shadow-lg transition-transform group-hover:scale-110">
                                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                                    </div>
                                    <span className="text-sm font-bold">{homily.liturgicalSunday}</span>
                                    <span className="mt-1 text-xs text-slate-300">Click to Watch Homily</span>
                                </button>
                            )}
                        </div>

                        <CardHeader className="pb-3">
                            <div className="flex items-center justify-between text-xs text-slate-500">
                                <span>{homily.date}</span>
                                <span className="font-semibold text-[#8B1E1E]">{homily.preacher}</span>
                            </div>
                            <CardTitle className="pt-1 text-xl font-bold text-[#8B1E1E]">
                                {homily.title}
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                                <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8B1E1E]">
                                    <Sparkles className="h-3.5 w-3.5" />
                                    Key Spiritual Takeaways
                                </p>
                                <ul className="space-y-2 text-sm text-slate-700">
                                    {homily.aiTakeaways.map((point, idx) => (
                                        <li key={idx} className="flex items-start gap-2">
                                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B1E1E]" />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                                {homily.scriptureReadings.map((reading) => (
                                    <Badge key={reading} variant="outline" className="text-xs">
                                        <BookOpen className="mr-1 h-3 w-3 text-[#8B1E1E]" />
                                        {reading}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}