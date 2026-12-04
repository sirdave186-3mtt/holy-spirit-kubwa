"use client";

import { Clock, Info } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { MassScheduleCategory } from "@/types/parish";

interface MassScheduleAccordionProps {
    schedules: MassScheduleCategory[];
    compact?: boolean;
}

export function MassScheduleAccordion({
    schedules,
    compact = false,
}: MassScheduleAccordionProps) {
    const displaySchedules = compact ? schedules.slice(0, 4) : schedules;

    return (
        <Accordion
            type="multiple"
            defaultValue={["sunday", "confession-benediction"]}
            className="w-full space-y-3"
        >
            {displaySchedules.map((group) => (
                <AccordionItem
                    key={group.id}
                    value={group.id}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white px-4 shadow-xs sm:px-6"
                >
                    <AccordionTrigger className="py-4 text-left hover:no-underline">
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
                            <span className="text-base font-bold text-[#8B1E1E] sm:text-lg">
                                {group.category}
                            </span>
                            {group.subtitle && (
                                <span className="text-xs font-normal text-slate-500 sm:text-sm">
                                    — {group.subtitle}
                                </span>
                            )}
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 pt-1">
                        <div className="divide-y divide-slate-100 border-t border-slate-100">
                            {group.items.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="flex flex-col justify-between gap-1.5 py-3 sm:flex-row sm:items-center"
                                >
                                    <div>
                                        <p className="font-semibold text-slate-900">
                                            {item.dayOrLabel}
                                        </p>
                                        {item.notes && (
                                            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                                                <Info className="h-3.5 w-3.5 shrink-0 text-[#7A1C1C]" />
                                                <span>{item.notes}</span>
                                            </p>
                                        )}
                                    </div>
                                    <Badge
                                        variant="secondary"
                                        className="w-fit bg-[#8B1E1E]/10 px-3 py-1 text-xs font-bold text-[#8B1E1E] sm:text-sm"
                                    >
                                        <Clock className="mr-1.5 h-3.5 w-3.5" />
                                        {item.time}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    );
}