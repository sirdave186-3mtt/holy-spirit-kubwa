import { FileDown, Bell, CalendarDays, Image as ImageIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BULLETINS, PARISH_INFO } from "@/data/parish-placeholders";

export const metadata = {
    title: "Weekly Bulletin & News | Holy Spirit Catholic Church, Kubwa",
    description:
        "Download weekly PDF parish bulletins, read parish announcements, and view upcoming feast days and events.",
};

export default function BulletinNewsPage() {
    return (
        <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14">
            <div className="space-y-3 border-b border-slate-200 pb-6">
                <Badge className="bg-amber-100 text-amber-900 hover:bg-amber-100">
                    Parish Communications
                </Badge>
                <h1 className="text-3xl font-extrabold tracking-tight text-[#8B1E1E] sm:text-4xl">
                    Weekly Bulletin, News & Events
                </h1>
                <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
                    Stay updated with weekly parish bulletins, liturgical celebrations, and community events at {PARISH_INFO.name}.
                </p>
            </div>

            {/* Weekly Bulletins Archive */}
            <section className="space-y-5">
                <h2 className="text-xl font-bold text-[#8B1E1E]">Downloadable Weekly Bulletins</h2>
                <div className="grid gap-6">
                    {BULLETINS.map((bulletin) => (
                        <Card key={bulletin.id} className="border-slate-200/90 bg-white shadow-sm">
                            <CardHeader className="flex flex-col justify-between gap-4 border-b border-slate-100 sm:flex-row sm:items-center">
                                <div>
                                    <span className="text-xs font-semibold text-[#8B1E1E]">
                                        {bulletin.sundayDate}
                                    </span>
                                    <CardTitle className="mt-1 text-xl font-bold text-[#8B1E1E]">
                                        {bulletin.title}
                                    </CardTitle>
                                </div>
                                <Button asChild className="w-fit rounded-full bg-[#8B1E1E] text-white">
                                    <a href={bulletin.pdfUrl} download>
                                        <FileDown className="mr-2 h-4 w-4" />
                                        Download PDF Bulletin
                                    </a>
                                </Button>
                            </CardHeader>
                            <CardContent className="pt-5">
                                <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                                    <Bell className="h-3.5 w-3.5 text-[#8B1E1E]" />
                                    Key Highlights from this Bulletin
                                </p>
                                <ul className="grid gap-3 md:grid-cols-3">
                                    {bulletin.urgentNotices.map((notice, idx) => (
                                        <li
                                            key={idx}
                                            className="rounded-xl border border-slate-200/70 bg-slate-50 p-3.5 text-sm text-slate-700"
                                        >
                                            {notice}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Upcoming Parish Events & Photo Gallery Slots */}
            <section className="grid gap-6 md:grid-cols-2">
                <Card className="border-slate-200/90 bg-white">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg text-[#8B1E1E]">
                            <CalendarDays className="h-5 w-5 text-[#8B1E1E]" />
                            Upcoming Feast Days & Harvest Updates
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-slate-600">
                        <p>
                            • <strong>First Sunday of Advent:</strong> Beginning of the New Liturgical Year — Special Parish Blessing at all Masses.
                        </p>
                        <p>
                            • <strong>Annual Harvest & Thanksgiving:</strong> Bazaar dates and society thanksgiving schedules will be updated via the weekly bulletin.
                        </p>
                    </CardContent>
                </Card>

                <Card className="border-slate-200/90 bg-white">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg text-[#8B1E1E]">
                            <ImageIcon className="h-5 w-5 text-[#8B1E1E]" />
                            Parish Photo Gallery
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
                            Parish liturgical celebrations, confirmations, and harvest photo albums will appear here once uploaded by the Parish Communications Team.
                        </div>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}