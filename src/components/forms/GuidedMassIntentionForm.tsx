"use client";

import { useState } from "react";
import { Send, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const INTENTION_TYPES = [
    "Thanksgiving & Birthday Blessings",
    "Repose of the Soul (Deceased)",
    "Special Intentions & Divine Guidance",
    "Healing & Recovery of the Sick",
    "Wedding Anniversary",
    "Journey Mercies",
];

export function GuidedMassIntentionForm() {
    const [step, setStep] = useState<1 | 2>(1);
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        intentionType: INTENTION_TYPES[0],
        intentionDetails: "",
        preferredDate: "",
        preferredMassTime: "6:30 AM Mass",
        requesterName: "",
        requesterPhone: "",
        requesterEmail: "",
        stipendReference: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await fetch("/api/intentions", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            if (res.ok) {
                setSubmitted(true);
            }
        } finally {
            setSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <Card className="border-emerald-200 bg-emerald-50/60">
                <CardContent className="space-y-4 py-10 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
                        <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-[#8B1E1E]">
                        Mass Intention Received
                    </h3>
                    <p className="mx-auto max-w-md text-sm text-slate-700">
                        Thank you, <strong>{form.requesterName}</strong>. Your Mass intention for{" "}
                        <strong>{form.preferredDate}</strong> ({form.preferredMassTime}) has been logged with the Parish Office.
                    </p>
                    <Button
                        variant="outline"
                        className="rounded-full"
                        onClick={() => {
                            setSubmitted(false);
                            setStep(1);
                        }}
                    >
                        Submit Another Intention
                    </Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="border-slate-200/90 bg-white shadow-sm">
            <CardHeader className="border-b border-slate-100">
                <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8B1E1E]">
                        <Sparkles className="h-3.5 w-3.5" />
                        Step {step} of 2
                    </span>
                </div>
                <CardTitle className="text-xl font-bold text-[#8B1E1E]">
                    Guided Mass Intention Request
                </CardTitle>
                <CardDescription>
                    Complete your prayer intention and schedule details below. Submissions are delivered directly to the Parish Office.
                </CardDescription>
            </CardHeader>

            <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-5">
                    {step === 1 ? (
                        <>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                    1. Select Intention Category
                                </label>
                                <div className="grid gap-2 sm:grid-cols-2">
                                    {INTENTION_TYPES.map((type) => (
                                        <button
                                            type="button"
                                            key={type}
                                            onClick={() => setForm({ ...form, intentionType: type })}
                                            className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all sm:text-sm ${form.intentionType === type
                                                    ? "border-[#8B1E1E] bg-[#8B1E1E] text-white"
                                                    : "border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100"
                                                }`}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                    2. Names & Prayer Intention Details *
                                </label>
                                <Textarea
                                    required
                                    rows={3}
                                    placeholder="e.g., Thanksgiving to God for successful surgery for Mr. & Mrs. Okonkwo and family..."
                                    value={form.intentionDetails}
                                    onChange={(e) => setForm({ ...form, intentionDetails: e.target.value })}
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                        3. Preferred Date *
                                    </label>
                                    <Input
                                        type="date"
                                        required
                                        value={form.preferredDate}
                                        onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                        4. Preferred Mass
                                    </label>
                                    <select
                                        value={form.preferredMassTime}
                                        onChange={(e) => setForm({ ...form, preferredMassTime: e.target.value })}
                                        className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                                    >
                                        <option>6:30 AM Mass</option>
                                        <option>9:30 AM Sunday Mass</option>
                                        <option>10:30 AM Sunday Mass</option>
                                        <option>6:00 PM Evening Mass</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-2 text-right">
                                <Button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    disabled={!form.intentionDetails || !form.preferredDate}
                                    className="rounded-full bg-[#8B1E1E] px-6 text-white"
                                >
                                    Continue to Contact & Stipend
                                </Button>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                        Your Full Name *
                                    </label>
                                    <Input
                                        required
                                        placeholder="e.g., Chinedu Eze"
                                        value={form.requesterName}
                                        onChange={(e) => setForm({ ...form, requesterName: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                        Phone / WhatsApp Number *
                                    </label>
                                    <Input
                                        required
                                        placeholder="e.g., 0803 000 0000"
                                        value={form.requesterPhone}
                                        onChange={(e) => setForm({ ...form, requesterPhone: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                        Email Address (Optional)
                                    </label>
                                    <Input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={form.requesterEmail}
                                        onChange={(e) => setForm({ ...form, requesterEmail: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                        Bank Transfer Ref / Sender Name
                                    </label>
                                    <Input
                                        placeholder="Optional transfer reference"
                                        value={form.stipendReference}
                                        onChange={(e) => setForm({ ...form, stipendReference: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <Button type="button" variant="outline" className="rounded-full" onClick={() => setStep(1)}>
                                    Back
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={submitting}
                                    className="rounded-full bg-[#8B1E1E] px-6 text-white hover:bg-[#6E1616]"
                                >
                                    <Send className="mr-2 h-4 w-4" />
                                    {submitting ? "Submitting..." : "Submit Mass Intention"}
                                </Button>
                            </div>
                        </>
                    )}
                </form>
            </CardContent>
        </Card>
    );
}