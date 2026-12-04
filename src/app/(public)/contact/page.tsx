import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PARISH_INFO } from "@/data/parish-placeholders";

export const metadata = {
    title: "Contact & Location | Holy Spirit Catholic Church, Kubwa",
    description:
        "Find Holy Spirit Catholic Church in Kubwa Biaji Across, Abuja. View parish office hours, phone, email, WhatsApp Business, and Google Map.",
};

export default function ContactPage() {
    const whatsappUrl = `https://wa.me/${PARISH_INFO.whatsappNumber}?text=${encodeURIComponent(
        "Peace be with you! I am contacting Holy Spirit Catholic Church, Kubwa."
    )}`;

    return (
        <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
            <div className="space-y-3 border-b border-slate-200 pb-6">
                <Badge className="bg-[#8B1E1E]/10 text-[#8B1E1E] hover:bg-[#8B1E1E]/10">
                    Visit & Connect
                </Badge>
                <h1 className="text-3xl font-extrabold tracking-tight text-[#8B1E1E] sm:text-4xl">
                    Contact & Parish Location
                </h1>
                <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
                    We welcome your inquiries regarding sacraments, parish registration, sick calls, and pastoral appointments.
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
                {/* Contact Details */}
                <div className="space-y-5 lg:col-span-5">
                    <Card className="border-slate-200/90 bg-white shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg font-bold text-[#8B1E1E]">
                                Parish Office Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm text-slate-700">
                            <div className="flex items-start gap-3">
                                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8B1E1E]" />
                                <div>
                                    <p className="font-semibold text-slate-900">Parish Address</p>
                                    <p>{PARISH_INFO.fullAddress}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#8B1E1E]" />
                                <div>
                                    <p className="font-semibold text-slate-900">Office Hours</p>
                                    <p>{PARISH_INFO.officeHours}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#8B1E1E]" />
                                <div>
                                    <p className="font-semibold text-slate-900">Telephone</p>
                                    <p>{PARISH_INFO.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#8B1E1E]" />
                                <div>
                                    <p className="font-semibold text-slate-900">Official Email</p>
                                    <p>{PARISH_INFO.email}</p>
                                </div>
                            </div>

                            <div className="pt-2">
                                <Button asChild className="w-full rounded-full bg-[#16A34A] text-white hover:bg-[#15803D]">
                                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                                        <MessageCircle className="mr-2 h-4 w-4" />
                                        Chat on WhatsApp Business
                                    </a>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Official Social Channels */}
                    <Card className="border-slate-200/90 bg-white shadow-sm">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base font-bold text-[#8B1E1E]">
                                Official Parish Channels
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-2.5 text-xs font-semibold">
                            {[
                                { name: "WhatsApp Group", url: PARISH_INFO.socials.whatsappGroup },
                                { name: "YouTube Channel", url: PARISH_INFO.socials.youtube },
                                { name: "Facebook Page", url: PARISH_INFO.socials.facebook },
                                { name: "Instagram", url: PARISH_INFO.socials.instagram },
                            ].map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-700 hover:border-[#8B1E1E] hover:text-[#8B1E1E]"
                                >
                                    <span>{social.name}</span>
                                    <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                                </a>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Interactive Google Map */}
                <div className="lg:col-span-7">
                    <div className="h-full min-h-[400px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <iframe
                            src={PARISH_INFO.mapEmbedUrl}
                            className="h-full min-h-[420px] w-full border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Holy Spirit Catholic Church Kubwa Location Map"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}