import Link from "next/link";
import { Church, Target, Eye, ShieldCheck, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PARISH_INFO, CLERGY_AND_LEADERSHIP } from "@/data/parish-placeholders";

export const metadata = {
    title: "About the Parish | Holy Spirit Catholic Church, Kubwa",
    description:
        "Learn about the history, mission, vision, and Archdiocesan affiliation of Holy Spirit Catholic Church, Kubwa byazhin Across, Abuja.",
};

export default function AboutPage() {
    const parishPriest = CLERGY_AND_LEADERSHIP[0];

    return (
        <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-14">
            {/* Header */}
            <div className="space-y-3 border-b border-slate-200 pb-6">
                <Badge className="bg-[#8B1E1E]/10 text-[#8B1E1E] hover:bg-[#8B1E1E]/10">
                    {PARISH_INFO.archdiocese}
                </Badge>
                <h1 className="text-3xl font-extrabold tracking-tight text-[#8B1E1E] sm:text-4xl">
                    About {PARISH_INFO.name}
                </h1>
                <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
                    Rooted in Catholic tradition and united in the Holy Spirit, serving the faithful of {PARISH_INFO.locationTag}.
                </p>
            </div>

            {/* Parish History & Archdiocesan Affiliation */}
            <section className="grid gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A1C1C]">
                        <Church className="h-4 w-4" />
                        Our Story & Heritage
                    </div>
                    <h2 className="text-2xl font-bold text-[#8B1E1E]">
                        Growing Together in Faith at Kubwa byazhin Across
                    </h2>
                    <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                        <p>
                            {PARISH_INFO.name} was established to nurture the spiritual, sacramental, and pastoral needs of the rapidly growing Catholic community in Kubwa byazhin Across, Abuja. What began as a dedicated gathering of faithful families has blossomed into a vibrant parish home under the pastoral care of <strong>{PARISH_INFO.parishPriest}</strong>.
                        </p>
                        <p>
                            As an integral parish within the <strong>{PARISH_INFO.archdiocese}</strong>, we walk in full communion with the Universal Catholic Church—celebrating the Holy Eucharist, forming young and adult disciples through catechism, and extending Christian charity to neighbors in need across Bwari Area Council.
                        </p>
                        <p className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">
                            <strong>Note:</strong> Full historical milestones, founding dates, and archival parish photographs are being compiled with the Parish Pastoral Council for final publication.
                        </p>
                    </div>
                </div>

                {/* Mission & Vision Cards */}
                <div className="space-y-4 lg:col-span-5">
                    <Card className="border-slate-200 bg-white">
                        <CardHeader className="pb-2">
                            <CardTitle className="flex items-center gap-2 text-lg text-[#8B1E1E]">
                                <Target className="h-5 w-5 text-[#7A1C1C]" />
                                Our Mission
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm leading-relaxed text-slate-600">
                            To proclaim the Gospel of Jesus Christ through reverent Eucharistic worship, sound catechesis, vibrant family life, and compassionate outreach empowered by the Holy Spirit.
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200 bg-white">
                        <CardHeader className="pb-2">
                            <CardTitle className="flex items-center gap-2 text-lg text-[#8B1E1E]">
                                <Eye className="h-5 w-5 text-[#7A1C1C]" />
                                Our Vision
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm leading-relaxed text-slate-600">
                            To be a welcoming, Spirit-filled Catholic community in Kubwa where every household encounters Christ, deepens in holiness, and actively shares its gifts in service to God and society.
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200 bg-[#8B1E1E] text-white">
                        <CardHeader className="pb-2">
                            <CardTitle className="flex items-center gap-2 text-base">
                                <ShieldCheck className="h-5 w-5 text-amber-300" />
                                Archdiocese of Abuja
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-xs leading-relaxed text-slate-200">
                            Operating under the canonical jurisdiction and pastoral guidance of the Metropolitan Catholic Archdiocese of Abuja.
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Parish Leadership Teaser */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A1C1C]">
                            <Users className="h-4 w-4" />
                            Pastoral Governance
                        </div>
                        <h2 className="text-2xl font-bold text-[#8B1E1E]">
                            Clergy & Parish Pastoral Council
                        </h2>
                        <p className="max-w-xl text-sm text-slate-600">
                            Led by <strong>{parishPriest.name}</strong> ({parishPriest.role}) alongside our Parish Pastoral Council (PPC) and Laity leadership.
                        </p>
                    </div>
                    <Button asChild className="bg-[#8B1E1E] text-white hover:bg-[#132744]">
                        <Link href="/clergy">
                            Meet Our Clergy & PPC <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </section>
        </div>
    );
}