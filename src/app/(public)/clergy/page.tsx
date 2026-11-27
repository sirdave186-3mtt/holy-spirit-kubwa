import { UserCheck, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CLERGY_AND_LEADERSHIP, PARISH_INFO } from "@/data/parish-placeholders";

export const metadata = {
    title: "Clergy & Leadership | Holy Spirit Catholic Church, Kubwa",
    description:
        "Meet Rev. Fr. Leo Kor, Assistant Priests, and the Parish Pastoral Council (PPC) of Holy Spirit Catholic Church, Kubwa byazhin Across.",
};

export default function ClergyPage() {
    const clergy = CLERGY_AND_LEADERSHIP.filter((p) => p.category === "Clergy");
    const ppc = CLERGY_AND_LEADERSHIP.filter((p) => p.category === "Parish Pastoral Council");

    return (
        <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-14">
            {/* Header */}
            <div className="space-y-3 border-b border-slate-200 pb-6">
                <Badge className="bg-[#7A1C1C]/10 text-[#7A1C1C] hover:bg-[#7A1C1C]/10">
                    Shepherds & Lay Leadership
                </Badge>
                <h1 className="text-3xl font-extrabold tracking-tight text-[#1B365D] sm:text-4xl">
                    Clergy & Parish Pastoral Council
                </h1>
                <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
                    Serving the spiritual, liturgical, and administrative needs of {PARISH_INFO.name}, {PARISH_INFO.locationTag}.
                </p>
            </div>

            {/* Parish Clergy */}
            <section className="space-y-6">
                <div className="flex items-center gap-2">
                    <UserCheck className="h-5 w-5 text-[#7A1C1C]" />
                    <h2 className="text-2xl font-bold text-[#1B365D]">Parish Clergy</h2>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                    {clergy.map((person) => (
                        <Card key={person.id} className="overflow-hidden border-slate-200 bg-white">
                            <div className="flex flex-col sm:flex-row">
                                {/* Portrait Placeholder */}
                                <div className="flex h-48 w-full shrink-0 items-center justify-center bg-gradient-to-br from-[#1B365D] to-[#0F2342] text-white sm:h-auto sm:w-44">
                                    {person.photoUrl ? (
                                        <img
                                            src={person.photoUrl}
                                            alt={person.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="text-center p-4">
                                            <span className="block text-2xl font-bold tracking-wider text-amber-300">
                                                {person.name
                                                    .split(" ")
                                                    .slice(0, 2)
                                                    .map((n) => n[0])
                                                    .join("")}
                                            </span>
                                            <span className="mt-1 block text-[10px] uppercase tracking-widest text-slate-300">
                                                Portrait Slot
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-1 flex-col justify-center p-5">
                                    <Badge variant="secondary" className="mb-2 w-fit bg-amber-100 text-amber-900">
                                        {person.role}
                                    </Badge>
                                    <h3 className="text-xl font-bold text-[#1B365D]">{person.name}</h3>
                                    {person.quoteOrBio && (
                                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                            {person.quoteOrBio}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Parish Pastoral Council (PPC) */}
            <section className="space-y-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <Shield className="h-5 w-5 text-[#7A1C1C]" />
                        <h2 className="text-2xl font-bold text-[#1B365D]">
                            Parish Pastoral Council (PPC)
                        </h2>
                    </div>
                    <p className="text-sm text-slate-600">
                        Consultative body assisting the Parish Priest in fostering pastoral activity across the parish.
                    </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {ppc.map((member) => (
                        <Card key={member.id} className="border-slate-200 bg-white">
                            <CardHeader className="pb-2">
                                <Badge variant="outline" className="w-fit text-xs text-[#7A1C1C] border-[#7A1C1C]/30">
                                    {member.role}
                                </Badge>
                                <CardTitle className="pt-2 text-lg text-[#1B365D]">
                                    {member.name}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-slate-600">{member.quoteOrBio}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
}