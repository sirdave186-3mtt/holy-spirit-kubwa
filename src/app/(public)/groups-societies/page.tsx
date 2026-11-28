"use client";

import { useState, useMemo } from "react";
import { Users, Clock, MapPin, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHero } from "@/components/parish/PageHero";
import { GROUPS_AND_SOCIETIES, PARISH_INFO } from "@/data/parish-placeholders";

const CATEGORIES = [
    "All (30)",
    "Statutory & Council",
    "Liturgical & Service",
    "Devotional & Prayer",
    "Regional Communities",
    "Youth, Children & Catechism",
];

export default function GroupsSocietiesPage() {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All (30)");

    const filteredGroups = useMemo(() => {
        return GROUPS_AND_SOCIETIES.filter((group) => {
            const matchesCategory =
                selectedCategory === "All (30)" || group.category === selectedCategory;
            const query = search.toLowerCase().trim();
            const matchesSearch =
                !query ||
                group.name.toLowerCase().includes(query) ||
                group.acronym.toLowerCase().includes(query) ||
                group.meetingDayTime.toLowerCase().includes(query);
            return matchesCategory && matchesSearch;
        });
    }, [search, selectedCategory]);

    return (
        <div className="space-y-10 pb-20">
            <PageHero
                badge="Lay Apostolate & Fellowship"
                title="Parish Groups &"
                accentWord="Societies"
                description={`Explore all 30 recognized lay societies, devotional associations, and Catholic communities at ${PARISH_INFO.name}, Azayapi / Kubwa byazhin Across.`}
                icon={Users}
            />

            <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
                {/* Search & Category Filter Controls */}
                <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-6">
                    <div className="relative">
                        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by society name, acronym (e.g., CMO, CWO, CYON, CCRN), or meeting day..."
                            className="pl-10"
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map((category) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setSelectedCategory(category)}
                                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${selectedCategory === category
                                        ? "bg-[#0F2342] text-white"
                                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Directory Grid */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {filteredGroups.map((group) => (
                        <Card
                            key={group.id}
                            className="flex flex-col justify-between border-slate-200/90 bg-white shadow-2xs transition-shadow hover:shadow-md"
                        >
                            <CardHeader className="pb-3">
                                <div className="flex items-center justify-between gap-2">
                                    <Badge className="bg-[#8B1E1E]/10 text-[#8B1E1E] hover:bg-[#8B1E1E]/10">
                                        {group.category}
                                    </Badge>
                                    <span className="text-xs font-bold text-slate-400">
                                        #{group.id}
                                    </span>
                                </div>
                                <CardTitle className="pt-2 text-base font-bold leading-snug text-[#0F2342]">
                                    {group.name}
                                </CardTitle>
                                <p className="text-xs leading-relaxed text-slate-600">
                                    {group.description}
                                </p>
                            </CardHeader>

                            <CardContent className="space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-700">
                                <div className="flex items-start gap-2">
                                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B1E1E]" />
                                    <span className="font-semibold text-slate-900">
                                        {group.meetingDayTime}
                                    </span>
                                </div>
                                <div className="flex items-start gap-2 text-slate-500">
                                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                                    <span>{group.venue}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {filteredGroups.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                        No society or community matched &ldquo;{search}&rdquo;. Try clearing your filter or search term.
                    </div>
                )}
            </div>
        </div>
    );
}