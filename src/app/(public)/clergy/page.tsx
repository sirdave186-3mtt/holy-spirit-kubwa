import { Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LeaderCard } from "@/components/parish/LeaderCard";
import { CLERGY_AND_LEADERSHIP, PARISH_INFO } from "@/data/parish-placeholders";

export const metadata = {
    title: "Clergy & Leadership | Holy Spirit Catholic Church, Kubwa",
    description:
        "Meet Fr. Leo Kor, Catechist Mr. John Goje, and the Parish Pastoral Council (PPC) of Holy Spirit Catholic Church, Kubwa byazhin Across.",
};

export default function ClergyPage() {
    return (
        <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14">
            {/* Header */}
            <div className="space-y-3 border-b border-slate-200 pb-6">
                <Badge className="bg-[#FDF2F2] text-[#8B1E1E] hover:bg-[#FDF2F2]">
                    Shepherds & Lay Leadership
                </Badge>
                <h1 className="text-3xl font-extrabold tracking-tight text-[#8B1E1E] sm:text-4xl">
                    Clergy & Parish Pastoral Council
                </h1>
                <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
                    Serving the spiritual, liturgical, and administrative needs of {PARISH_INFO.name}, {PARISH_INFO.locationTag}.
                </p>
            </div>

            {/* 6 Verified Leaders Grid */}
            <section className="space-y-6">
                <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-[#8B1E1E]" />
                    <h2 className="text-2xl font-bold text-slate-900">
                        Parish Clergy & Pastoral Council
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {CLERGY_AND_LEADERSHIP.map((person) => (
                        <LeaderCard key={person.id} person={person} />
                    ))}
                </div>
            </section>
        </div>
    );
}
