import { HeartHandshake, ShieldCheck, CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BankCopyCard } from "@/components/parish/BankCopyCard";
import { GuidedMassIntentionForm } from "@/components/forms/GuidedMassIntentionForm";
import { GIVING_ACCOUNTS, PARISH_INFO } from "@/data/parish-placeholders";

export const metadata = {
    title: "Parish Support & Mass Intentions | Holy Spirit Catholic Church, Kubwa",
    description:
        "Official parish bank accounts for Offertory, Building Fund, Harvest, Mass Stipends, and online Mass Intention booking.",
};

export default function GivingPage() {
    const enablePaystack = process.env.NEXT_PUBLIC_ENABLE_PAYSTACK === "true";

    return (
        <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-14">
            {/* Header */}
            <div className="space-y-3 border-b border-slate-200 pb-6">
                <Badge className="bg-[#8B1E1E]/10 text-[#8B1E1E] hover:bg-[#8B1E1E]/10">
                    Stewardship & Generosity
                </Badge>
                <h1 className="text-3xl font-extrabold tracking-tight text-[#8B1E1E] sm:text-4xl">
                    Parish Support & Mass Intentions
                </h1>
                <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
                    Support the mission, liturgical life, and development projects of {PARISH_INFO.name}, {PARISH_INFO.locationTag} via direct bank transfer.
                </p>
            </div>

            {/* Official Parish Bank Accounts */}
            <section className="space-y-5">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <h2 className="text-xl font-bold text-[#8B1E1E]">
                        Official Parish Bank Accounts
                    </h2>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                        <ShieldCheck className="h-4 w-4" />
                        Tap &ldquo;Copy&rdquo; for 1-click account number transfer
                    </span>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    {GIVING_ACCOUNTS.map((acc) => (
                        <BankCopyCard key={acc.id} account={acc} />
                    ))}
                </div>

                {/* Modular Paystack Gateway Slot (Ready when Parish activates online card payments) */}
                {enablePaystack && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#8B1E1E]">
                            <CreditCard className="h-4 w-4 text-[#8B1E1E]" />
                            Online Card / USSD Giving (Paystack)
                        </div>
                    </div>
                )}
            </section>

            {/* Guided Mass Intention Request Section */}
            <section id="mass-intention" className="mx-auto max-w-3xl scroll-mt-24 space-y-4 pt-2">
                <div className="text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B1E1E]/10 px-3 py-1 text-xs font-bold text-[#8B1E1E]">
                        <HeartHandshake className="h-3.5 w-3.5" />
                        Eucharistic Offerings
                    </span>
                    <h2 className="mt-2 text-2xl font-extrabold text-[#8B1E1E]">
                        Book a Holy Mass Intention
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                        After transferring your Mass stipend to the Mass Stipends account above, submit your intention details below.
                    </p>
                </div>

                <GuidedMassIntentionForm />
            </section>
        </div>
    );
}