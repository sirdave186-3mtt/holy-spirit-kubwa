"use client";

import { CheckCircle2, CalendarClock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SacramentGuide } from "@/types/parish";

interface SacramentTabsProps {
    sacraments: SacramentGuide[];
}

export function SacramentTabs({ sacraments }: SacramentTabsProps) {
    return (
        <Tabs defaultValue={sacraments[0]?.slug} className="w-full">
            <TabsList className="mb-6 flex h-auto w-full flex-wrap justify-start gap-1.5 bg-slate-100 p-1.5">
                {sacraments.map((sac) => (
                    <TabsTrigger
                        key={sac.slug}
                        value={sac.slug}
                        className="rounded-lg px-3.5 py-2 text-xs font-semibold data-[state=active]:bg-[#1B365D] data-[state=active]:text-white sm:text-sm"
                    >
                        {sac.title.replace("Infant & Child ", "").replace(" (Adult Initiation)", "")}
                    </TabsTrigger>
                ))}
            </TabsList>

            {sacraments.map((sac) => (
                <TabsContent key={sac.slug} value={sac.slug}>
                    <Card className="border-slate-200 bg-white shadow-xs">
                        <CardHeader className="border-b border-slate-100 pb-4">
                            <CardTitle className="text-xl text-[#1B365D]">{sac.title}</CardTitle>
                            <CardDescription className="text-sm text-slate-600">
                                {sac.summary}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-5 pt-5">
                            <div>
                                <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-800">
                                    Parish Requirements & Preparation
                                </h4>
                                <ul className="space-y-2.5">
                                    {sac.requirements.map((req, index) => (
                                        <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700">
                                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7A1C1C]" />
                                            <span>{req}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex items-start gap-3 rounded-lg bg-amber-50/80 p-4 text-sm text-amber-950 border border-amber-200/70">
                                <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                                <div>
                                    <span className="font-semibold">Schedule & Registration: </span>
                                    {sac.scheduleNote}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            ))}
        </Tabs>
    );
}