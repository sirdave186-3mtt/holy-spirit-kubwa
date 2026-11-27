import Link from "next/link";
import { Building2, Clock, Sparkles, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { INSTITUTIONS_AND_OUTSTATIONS, PARISH_INFO } from "@/data/parish-placeholders";

export const metadata = {
    title: "Parish Institutions & Outstations | Holy Spirit Catholic Church, Kubwa",
    description:
        "Directory of parish schools, adoration chapel, welfare facilities, and outstation communities of Holy Spirit Catholic Church, Kubwa.",
};

export default function InstitutionsPage() {
    return (
        <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
            {/* Header */}
            <div className="space-y-3 border-b border-slate-200 pb-6">
                <div className="flex flex-wrap items-center gap-2">
                    <Badge className="bg-amber-100 text-amber-900 hover:bg-amber-100">
                        <Clock className="mr-1.5 h-3 w-3" />
                        Coming Soon / Updating
                    </Badge>
                    <span className="text-xs text-slate-500">{PARISH_INFO.locationTag}</span>
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight text-[#1B365D] sm:text-4xl">
                    Parish Institutions & Outstations
                </h1>
                <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
                    Information on our Perpetual Adoration Chapel, parish educational/welfare institutions, and outstation Mass centers is currently being finalized with the Parish Office.
                </p>
            </div>

            {/* Modular Preview Cards */}
            <div className="grid gap-6 md:grid-cols-3">
                {INSTITUTIONS_AND_OUTSTATIONS.map((item) => (
                    <Card key={item.id} className="border-slate-200 bg-white">
                        <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold uppercase tracking-wider text-[#7A1C1C]">
                                    {item.type}
                                </span>
                                <Badge variant="outline" className="border-amber-300 bg-amber-50 text-amber-900 text-[11px]">
                                    {item.status}
                                </Badge>
                            </div>
                            <CardTitle className="pt-2 text-lg text-[#1B365D]">
                                {item.name}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm leading-relaxed text-slate-600">
                                {item.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Notice Banner */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1B365D]/10 text-[#1B365D]">
                        <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                        <h3 className="font-bold text-[#1B365D]">
                            Need Immediate Information on Outstations or Adoration?
                        </h3>
                        <p className="text-sm text-slate-600">
                            Reach out to the Parish Office or check the latest Weekly Bulletin for active schedules.
                        </p>
                    </div>
                </div>
                <Button asChild variant="outline" className="shrink-0">
                    <Link href="/contact">
                        Contact Parish Office <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>
        </div>
    );
}