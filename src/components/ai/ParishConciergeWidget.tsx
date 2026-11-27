"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, X, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ChatMessage {
    role: "user" | "assistant";
    content: string;
}

const QUICK_PROMPTS = [
    "What are Sunday Mass times?",
    "Requirements for Infant Baptism?",
    "How do I book a Mass Intention?",
    "When does CYON or Choir meet?",
];

// Renders clean structured text with bold highlights and bullet lists (zero raw asterisks)
function FormattedMessage({ text }: { text: string }) {
    const lines = text.split("\n");

    const renderInlineBold = (line: string) => {
        const cleaned = line.replace(/(?<!\*)\*(?!\*)/g, ""); // Strip stray single asterisks
        const parts = cleaned.split(/(\*\*[^*]+\*\*)/g);
        return parts.map((part, i) => {
            if (part.startsWith("**") && part.endsWith("**")) {
                return (
                    <strong key={i} className="font-semibold text-[#0F2342]">
                        {part.slice(2, -2)}
                    </strong>
                );
            }
            return <span key={i}>{part}</span>;
        });
    };

    return (
        <div className="space-y-1.5">
            {lines.map((rawLine, idx) => {
                const line = rawLine.trim();
                if (!line) return <div key={idx} className="h-1" />;

                if (line.startsWith("- ") || line.startsWith("* ") || line.startsWith("• ")) {
                    const itemContent = line.replace(/^[-*•]\s+/, "");
                    return (
                        <div key={idx} className="flex items-start gap-2 pl-1">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B1E1E]" />
                            <span className="flex-1">{renderInlineBold(itemContent)}</span>
                        </div>
                    );
                }

                return <p key={idx}>{renderInlineBold(line)}</p>;
            })}
        </div>
    );
}

export function ParishConciergeWidget() {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            role: "assistant",
            content:
                "Peace be with you! I am the Holy Spirit Parish Digital Concierge. Ask me about Mass & Confession times, Sacrament preparation, Groups & Societies, or this week's bulletin.",
        },
    ]);

    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, open]);

    const sendMessage = async (text: string) => {
        const trimmed = text.trim();
        if (!trimmed || loading) return;

        const updated: ChatMessage[] = [...messages, { role: "user", content: trimmed }];
        // Add empty assistant placeholder immediately for real-time streaming
        setMessages([...updated, { role: "assistant", content: "" }]);
        setInput("");
        setLoading(true);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: updated }),
            });

            if (!res.body) throw new Error("No response stream");

            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let accumulated = "";

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                accumulated += decoder.decode(value, { stream: true });
                setMessages((prev) => {
                    const copy = [...prev];
                    copy[copy.length - 1] = { role: "assistant", content: accumulated };
                    return copy;
                });
            }
        } catch {
            setMessages((prev) => {
                const copy = [...prev];
                copy[copy.length - 1] = {
                    role: "assistant",
                    content: "Unable to connect right now. Please try again shortly.",
                };
                return copy;
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {!open && (
                <button
                    onClick={() => setOpen(true)}
                    aria-label="Open Parish Digital Concierge"
                    className="fixed bottom-18 right-5 z-40 flex items-center gap-2 rounded-full bg-[#0F2342] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-slate-950/25 ring-1 ring-amber-300/30 transition-all hover:-translate-y-0.5 hover:bg-[#193663] sm:text-sm"
                >
                    <Sparkles className="h-4 w-4 text-amber-300" />
                    <span>Ask Parish AI</span>
                </button>
            )}

            {open && (
                <div className="fixed bottom-5 right-4 z-50 flex h-[480px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:right-5">
                    <div className="flex items-center justify-between bg-[#0F2342] px-4 py-3.5 text-white">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8B1E1E]">
                                <Sparkles className="h-4 w-4 text-amber-300" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold leading-tight">
                                    Parish Digital Concierge
                                </h3>
                                <p className="text-[11px] text-amber-300/90">
                                    Holy Spirit Catholic Church, Kubwa
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => setOpen(false)}
                            aria-label="Close Chat"
                            className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex items-start gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""
                                    }`}
                            >
                                <div
                                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs ${msg.role === "user"
                                            ? "bg-[#8B1E1E] text-white"
                                            : "bg-[#0F2342] text-amber-300"
                                        }`}
                                >
                                    {msg.role === "user" ? (
                                        <User className="h-3.5 w-3.5" />
                                    ) : (
                                        <Bot className="h-3.5 w-3.5" />
                                    )}
                                </div>
                                <div
                                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${msg.role === "user"
                                            ? "rounded-tr-none bg-[#8B1E1E] text-white"
                                            : "rounded-tl-none border border-slate-200 bg-white text-slate-800 shadow-2xs"
                                        }`}
                                >
                                    {msg.role === "assistant" ? (
                                        msg.content ? (
                                            <FormattedMessage text={msg.content} />
                                        ) : (
                                            <span className="italic text-slate-400">Typing...</span>
                                        )
                                    ) : (
                                        <p>{msg.content}</p>
                                    )}
                                </div>
                            </div>
                        ))}

                        {messages.length === 1 && (
                            <div className="flex flex-wrap gap-1.5 pt-2">
                                {QUICK_PROMPTS.map((q) => (
                                    <button
                                        key={q}
                                        onClick={() => sendMessage(q)}
                                        className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-[#0F2342] hover:border-[#0F2342] hover:bg-slate-100"
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            sendMessage(input);
                        }}
                        className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
                    >
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about Mass, Baptism, Bulletin..."
                            className="h-9 text-xs sm:text-sm"
                        />
                        <Button
                            type="submit"
                            size="icon"
                            disabled={loading || !input.trim()}
                            className="h-9 w-9 shrink-0 rounded-full bg-[#0F2342] text-white"
                        >
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </div>
            )}
        </>
    );
}