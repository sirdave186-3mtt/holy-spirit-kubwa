import Link from "next/link";
import { Clock, BookOpenCheck, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MassScheduleAccordion } from "@/components/parish/MassScheduleAccordion";
import { SacramentTabs } from "@/components/parish/SacramentTabs";
import {
    MASS_SCHEDULES,
    SACRAMENT_GUIDES,
    PARISH_INFO,
} from "@/data/parish-placeholders";

export const metadata = {
    title: "Mass Times & Sacraments | Holy Spirit Catholic Church, Kubwa",
    description:
        "Sunday Mass times, weekday Masses, Confession, Benediction, and Sacrament preparation guidelines at Holy Spirit Catholic Church, Kubwa byazhin Across, Abuja.",
};

export default function MassTimesPage() {
    return (
        <div className="space-y-14 pb-20">
            {/* Unified Navy Page Hero (Matches Homepage Aesthetic) */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2342] via-[#16325C] to-[#0B1930] py-12 text-center text-white sm:py-16">
                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
                <div className="relative mx-auto max-w-3xl space-y-3 px-4 sm:px-6">
                    <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-white/5 px-3.5 py-1 text-xs font-medium text-amber-200">
                        <Clock className="h-3.5 w-3.5 text-amber-300" />
                        Liturgical Worship & Sacramental Life
                    </div>
                    <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                        Mass Times & <span className="text-amber-300">Sacraments</span>
                    </h1>
                    <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                        Weekly Mass, Confession, and Eucharistic Adoration schedules alongside preparation guides for all Sacraments at {PARISH_INFO.locationTag}.
                    </p>
                </div>
            </section>

            {/* Centered Content Column */}
            <div className="mx-auto max-w-3xl space-y-14 px-4 sm:px-6">
                {/* Centered Collapsible Schedules */}
                <section aria-labelledby="schedules-heading" className="space-y-4">
                    <div className="text-center">
                        <span className="inline-block rounded-full bg-[#8B1E1E]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#8B1E1E]">
                            Weekly Schedule
                        </span>
                        <h2
                            id="schedules-heading"
                            className="mt-2 text-2xl font-extrabold text-[#0F2342]"
                        >
                            Mass, Confession & Benediction
                        </h2>
                    </div>
                    <MassScheduleAccordion schedules={MASS_SCHEDULES} />
                </section>

                {/* Centered Sacraments & Catechism Guides */}
                <section id="sacraments" aria-labelledby="sacraments-heading" className="space-y-5 pt-2">
                    <div className="space-y-1.5 text-center">
                        <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B1E1E]">
                            <BookOpenCheck className="h-4 w-4" />
                            Sacramental Preparation
                        </div>
                        <h2 id="sacraments-heading" className="text-2xl font-extrabold text-[#0F2342]">
                            Sacraments & RCIA Guidelines
                        </h2>
                        <p className="mx-auto max-w-lg text-sm text-slate-600">
                            Select a sacrament below to view required documents, catechism schedules, and registration timelines.
                        </p>
                    </div>

                    <SacramentTabs sacraments={SACRAMENT_GUIDES} />
                </section>

                {/* Emergency Sick Call / Office Note */}
                <section className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
                    <div>
                        <h3 className="font-bold text-[#0F2342]">
                            Need an Emergency Sick Call or Marriage Inquiry?
                        </h3>
                        <p className="text-sm text-slate-600">
                            Parish Office Hours: {PARISH_INFO.officeHours}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild variant="outline" className="rounded-full">
                            <Link href="/contact">
                                <PhoneCall className="mr-2 h-4 w-4" />
                                Contact Parish Office
                            </Link>
                        </Button>
                        <Button asChild className="rounded-full bg-[#8B1E1E] text-white hover:bg-[#6E1616]">
                            <Link href="/giving#mass-intention">Request Mass Intention</Link>
                        </Button>
                    </div>
                </section>
            </div>
        </div>
    );
}