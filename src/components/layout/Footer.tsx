import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PARISH_INFO } from "@/data/parish-placeholders";

export function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-[#8B1E1E] text-slate-200">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
                {/* Brand */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2.5">
                        <img
                            src="/images/church.ico"
                            alt="Holy Spirit Catholic Church Logo"
                            className="h-10 w-10 rounded-xl object-contain bg-white p-1"
                        />
                        <div>
                            <h3 className="font-bold text-white">{PARISH_INFO.name}</h3>
                            <p className="text-xs text-amber-300">{PARISH_INFO.archdiocese}</p>
                        </div>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300">
                        A vibrant Catholic community of faith, prayer, and service in Kubwa byazhin Across, Abuja.
                    </p>
                    <p className="text-xs text-slate-400">
                        Parish Priest: <strong className="text-white">{PARISH_INFO.parishPriest}</strong>
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-amber-300">
                        Parish Life
                    </h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/mass-times" className="hover:text-white">Mass & Confession Times</Link></li>
                        <li><Link href="/mass-times#sacraments" className="hover:text-white">Sacraments & Catechism</Link></li>
                        <li><Link href="/groups-societies" className="hover:text-white">Groups & Societies</Link></li>
                        <li><Link href="/clergy" className="hover:text-white">Clergy & PPC Leadership</Link></li>
                        <li><Link href="/institutions" className="hover:text-white">Institutions & Outstations</Link></li>
                    </ul>
                </div>

                {/* Resources */}
                <div>
                    <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-amber-300">
                        Resources & Giving
                    </h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/bulletin-news" className="hover:text-white">Weekly Parish Bulletin (PDF)</Link></li>
                        <li><Link href="/homilies" className="hover:text-white">Sunday Homilies</Link></li>
                        <li><Link href="/giving" className="hover:text-white">Parish Support & Bank Accounts</Link></li>
                        <li><Link href="/giving#mass-intention" className="hover:text-white">Book a Mass Intention</Link></li>
                        <li><Link href="/admin" className="text-slate-400 hover:text-white">Parish Admin Portal</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-amber-300">
                        Visit & Contact
                    </h4>
                    <ul className="space-y-2.5 text-sm text-slate-300">
                        <li className="flex items-start gap-2">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                            <span>{PARISH_INFO.fullAddress}</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Phone className="h-4 w-4 shrink-0 text-amber-300" />
                            <span>{PARISH_INFO.phone}</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Mail className="h-4 w-4 shrink-0 text-amber-300" />
                            <span>{PARISH_INFO.email}</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                            <span>{PARISH_INFO.officeHours}</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-400">
                © 2026 {PARISH_INFO.name}, Kubwa byazhin Across, Abuja. All Rights Reserved.
            </div>
        </footer>
    );
}