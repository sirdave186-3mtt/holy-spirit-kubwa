"use client";

import { MessageCircle } from "lucide-react";
import { PARISH_INFO } from "@/data/parish-placeholders";

export function FloatingWhatsApp() {
    const message = encodeURIComponent(
        "Peace be with you! I am reaching out from the Holy Spirit Catholic Church Kubwa website."
    );
    const url = `https://wa.me/${PARISH_INFO.whatsappNumber}?text=${message}`;

    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Parish Office on WhatsApp"
            className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-emerald-950/20 transition-all hover:-translate-y-0.5 hover:bg-[#15803D] sm:text-sm"
        >
            <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
            <span>WhatsApp Office</span>
        </a>
    );
}