"use client";

import { useState } from "react";
import { Copy, Check, Landmark } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GivingAccount } from "@/types/parish";

export function BankCopyCard({ account }: { account: GivingAccount }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(account.accountNumber);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    return (
        <Card className="flex flex-col justify-between border-slate-200/90 bg-white shadow-xs">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8B1E1E]">
                        <Landmark className="h-3.5 w-3.5" />
                        {account.bankName}
                    </span>
                </div>
                <CardTitle className="pt-1 text-lg font-bold text-[#8B1E1E]">
                    {account.purpose}
                </CardTitle>
                <p className="text-xs leading-relaxed text-slate-600">{account.description}</p>
            </CardHeader>

            <CardContent className="space-y-3 pt-2">
                <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        Account Name
                    </p>
                    <p className="text-sm font-semibold text-slate-900">{account.accountName}</p>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5">
                        <div>
                            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                                Account Number
                            </p>
                            <p className="font-mono text-lg font-extrabold tracking-wider text-[#8B1E1E]">
                                {account.accountNumber}
                            </p>
                        </div>

                        <Button
                            type="button"
                            size="sm"
                            onClick={handleCopy}
                            className={`rounded-full px-4 text-xs font-semibold transition-all ${copied
                                    ? "bg-emerald-600 text-white hover:bg-emerald-600"
                                    : "bg-[#8B1E1E] text-white hover:bg-[#1A3866]"
                                }`}
                        >
                            {copied ? (
                                <>
                                    <Check className="mr-1.5 h-3.5 w-3.5" />
                                    Copied
                                </>
                            ) : (
                                <>
                                    <Copy className="mr-1.5 h-3.5 w-3.5" />
                                    Copy
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}