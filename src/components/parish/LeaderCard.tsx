"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LeaderProfile } from "@/types/parish";

export function LeaderCard({ person }: { person: LeaderProfile }) {
    const [imgError, setImgError] = useState(false);

    const initials = person.name
        .replace(/^(Rev\.|Fr\.|Mr\.|Mrs\.)\s+/gi, "")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((n) => n[0]?.toUpperCase())
        .join("");

    return (
        <Card className="overflow-hidden border-slate-200 bg-white shadow-xs transition-all hover:border-[#8B1E1E]/30 hover:shadow-md">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#8B1E1E] to-[#5C1212]">
                {person.photoUrl && !imgError ? (
                    <img
                        src={person.photoUrl}
                        alt={person.name}
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover object-top"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-white">
                        <span className="text-3xl font-extrabold tracking-wider text-white">
                            {initials}
                        </span>
                        <span className="mt-1 text-[10px] uppercase tracking-widest text-white/75">
                            {person.role}
                        </span>
                    </div>
                )}
            </div>

            <CardContent className="space-y-2 p-5">
                <Badge className="w-fit bg-[#FDF2F2] text-[#8B1E1E] hover:bg-[#FDF2F2]">
                    {person.role}
                </Badge>
                <h3 className="text-lg font-bold text-slate-900">{person.name}</h3>
                {person.quoteOrBio && (
                    <p className="text-sm leading-relaxed text-slate-600">
                        {person.quoteOrBio}
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
