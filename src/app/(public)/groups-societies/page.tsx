"use client";

import { useState } from "react";
import { Users, Calendar, MapPin, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { GROUPS_AND_SOCIETIES, PARISH_INFO } from "@/data/parish-placeholders";

const CATEGORIES = ["All", "Statutory Bodies", "Liturgical", "Pious Societies"] as const;

export default function GroupsAndSocietiesPage() {
    const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredGroups = GROUPS_AND_SOCIETIES.filter((group) => {
        const matchesCategory =
            selectedCategory === "All" || group.category === selectedCategory;
        const matchesSearch =
            group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (group.acronym && group.acronym.toLowerCase().includes(searchQuery.toLowerCase())) ||
            group.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
            {/* Header */}
            <div className="space-y-3 border-b border-slate-200 pb-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#1B365D]/10 px-3 py-1 text-xs font-semibold text-[#1B365D]">
                    <Users className="h-3.5 w-3.5" />
                    Lay Apostolate & Fellowship
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight text-[#1B365D] sm:text-4xl">
                    Parish Groups & Societies
                </h1>
                <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
                    Every parishioner is invited to belong, grow in faith, and serve. Explore the recognized statutory bodies, liturgical groups, and pious societies at {PARISH_INFO.name}.
                </p>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${selectedCategory === cat
                                    ? "bg-[#1B365D] text-white"
                                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <Input
                        placeholder="Search CMO, Choir, Legion..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-white pl-9 text-sm"
                    />
                </div>
            </div>

            {/* Directory Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredGroups.map((group) => (
                    <Card key={group.id} className="flex flex-col justify-between border-slate-200 bg-white">
                        <CardHeader className="pb-3">
                            <div className="flex items-center justify-between gap-2">
                                <Badge variant="secondary" className="bg-slate-100 text-slate-700 text-[11px]">
                                    {group.category}
                                </Badge>
                                {group.acronym && (
                                    <Badge className="bg-[#7A1C1C] text-white text-xs">
                                        {group.acronym}
                                    </Badge>
                                )}
                            </div>
                            <CardTitle className="pt-2 text-lg text-[#1B365D]">
                                {group.name}
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <p className="text-sm leading-relaxed text-slate-600">
                                {group.description}
                            </p>

                            <div className="space-y-1.5 rounded-lg bg-slate-50 p-3 text-xs text-slate-700 border border-slate-100">
                                <div className="flex items-center gap-2 font-medium">
                                    <Calendar className="h-3.5 w-3.5 shrink-0 text-[#7A1C1C]" />
                                    <span>{group.meetingDayTime}</span>
                                </div>
                                <div className="flex items-center gap-2 text-slate-500">
                                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1B365D]" />
                                    <span>{group.venue}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {filteredGroups.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                    No parish group or society matched &ldquo;{searchQuery}&rdquo;. Try clearing your filter.
                </div>
            )}
        </div>
    );
}