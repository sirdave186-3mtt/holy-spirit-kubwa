import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ParishConciergeWidget } from "@/components/ai/ParishConciergeWidget";

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <ParishConciergeWidget />
            <FloatingWhatsApp />
        </div>
    );
}