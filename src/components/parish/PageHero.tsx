import { LucideIcon } from "lucide-react";

interface PageHeroProps {
    badge: string;
    title: string;
    accentWord?: string;
    description: string;
    icon?: LucideIcon;
}

export function PageHero({
    badge,
    title,
    accentWord,
    description,
    icon: Icon,
}: PageHeroProps) {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2342] via-[#16325C] to-[#0B1930] py-12 text-center text-white sm:py-16">
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
            <div className="relative mx-auto max-w-3xl space-y-3 px-4 sm:px-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-white/5 px-3.5 py-1 text-xs font-medium text-amber-200">
                    {Icon && <Icon className="h-3.5 w-3.5 text-amber-300" />}
                    {badge}
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                    {title}{" "}
                    {accentWord && <span className="text-amber-300">{accentWord}</span>}
                </h1>
                <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    {description}
                </p>
            </div>
        </section>
    );
}