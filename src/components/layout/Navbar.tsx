"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Menu,
    X,
    ChevronDown,
    HeartHandshake,
    Clock,
    Users,
    BookOpen,
    FileText,
    Building2,
    UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PARISH_INFO } from "@/data/parish-placeholders";

export function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<"parish" | "media" | null>(null);
    const pathname = usePathname();

    const isActive = (href: string) => pathname === href;

    return (
        <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
            {/* Slim Archdiocesan Top Bar */}
            <div className="bg-[#8B1E1E] px-4 py-1.5 text-[11px] tracking-wide text-slate-300 sm:text-xs">
                <div className="mx-auto flex max-w-7xl items-center justify-between">
                    <span className="truncate">
                        {PARISH_INFO.archdiocese} • <span className="text-white font-medium">Kubwa byazhin Across, Abuja</span>
                    </span>
                    <span className="hidden md:inline text-amber-300/95 font-medium">
                        Parish Priest: {PARISH_INFO.parishPriest}
                    </span>
                </div>
            </div>

            {/* Main Clean Single-Row Navigation */}
            <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
                {/* Brand Logo (No Wrapping) */}
                <Link href="/" className="flex shrink-0 items-center gap-3">
                    <img
                        src="/images/church.ico"
                        alt="Holy Spirit Catholic Church Logo"
                        className="h-10 w-10 rounded-xl object-contain bg-white p-0.5 shadow-sm ring-1 ring-black/5"
                    />
                    <div>
                        <span className="block whitespace-nowrap text-base font-extrabold tracking-tight text-[#8B1E1E] sm:text-lg">
                            Holy Spirit Catholic Church
                        </span>
                        <span className="block whitespace-nowrap text-[11px] font-medium text-slate-500">
                            Kubwa byazhin Across, Abuja
                        </span>
                    </div>
                </Link>

                {/* Streamlined Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-1">
                    <Link
                        href="/"
                        className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${isActive("/")
                            ? "bg-[#8B1E1E]/5 text-[#8B1E1E] font-semibold"
                            : "text-slate-600 hover:bg-slate-100/80 hover:text-[#8B1E1E]"
                            }`}
                    >
                        Home
                    </Link>

                    <Link
                        href="/mass-times"
                        className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${isActive("/mass-times")
                            ? "bg-[#8B1E1E]/5 text-[#8B1E1E] font-semibold"
                            : "text-slate-600 hover:bg-slate-100/80 hover:text-[#8B1E1E]"
                            }`}
                    >
                        Mass & Sacraments
                    </Link>

                    {/* Parish Life Dropdown */}
                    <div
                        className="relative"
                        onMouseEnter={() => setOpenDropdown("parish")}
                        onMouseLeave={() => setOpenDropdown(null)}
                    >
                        <button
                            onClick={() => setOpenDropdown(openDropdown === "parish" ? null : "parish")}
                            className="flex items-center gap-1 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-all hover:bg-slate-100/80 hover:text-[#8B1E1E]"
                        >
                            Parish Life
                            <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                        </button>

                        {openDropdown === "parish" && (
                            <div className="absolute left-0 top-full w-64 pt-1.5">
                                <div className="rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-xl shadow-slate-900/5">
                                    <Link
                                        href="/about"
                                        onClick={() => setOpenDropdown(null)}
                                        className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#8B1E1E]"
                                    >
                                        <BookOpen className="h-4 w-4 text-[#8B1E1E]" />
                                        <span>About the Parish</span>
                                    </Link>
                                    <Link
                                        href="/clergy"
                                        onClick={() => setOpenDropdown(null)}
                                        className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#8B1E1E]"
                                    >
                                        <UserCheck className="h-4 w-4 text-[#8B1E1E]" />
                                        <span>Clergy & Pastoral Council</span>
                                    </Link>
                                    <Link
                                        href="/groups-societies"
                                        onClick={() => setOpenDropdown(null)}
                                        className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#8B1E1E]"
                                    >
                                        <Users className="h-4 w-4 text-[#8B1E1E]" />
                                        <span>Groups & Societies</span>
                                    </Link>
                                    <Link
                                        href="/institutions"
                                        onClick={() => setOpenDropdown(null)}
                                        className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#8B1E1E]"
                                    >
                                        <span className="flex items-center gap-2.5">
                                            <Building2 className="h-4 w-4 text-[#8B1E1E]" />
                                            <span>Institutions & Outstations</span>
                                        </span>
                                        <Badge className="bg-amber-100 text-amber-900 hover:bg-amber-100 text-[10px] px-1.5 py-0">
                                            Soon
                                        </Badge>
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Media & Bulletin Dropdown */}
                    <div
                        className="relative"
                        onMouseEnter={() => setOpenDropdown("media")}
                        onMouseLeave={() => setOpenDropdown(null)}
                    >
                        <button
                            onClick={() => setOpenDropdown(openDropdown === "media" ? null : "media")}
                            className="flex items-center gap-1 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-all hover:bg-slate-100/80 hover:text-[#8B1E1E]"
                        >
                            Homilies & Bulletin
                            <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                        </button>

                        {openDropdown === "media" && (
                            <div className="absolute left-0 top-full w-60 pt-1.5">
                                <div className="rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-xl shadow-slate-900/5">
                                    <Link
                                        href="/homilies"
                                        onClick={() => setOpenDropdown(null)}
                                        className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#8B1E1E]"
                                    >
                                        <BookOpen className="h-4 w-4 text-[#8B1E1E]" />
                                        <span>Sunday Homilies</span>
                                    </Link>
                                    <Link
                                        href="/bulletin-news"
                                        onClick={() => setOpenDropdown(null)}
                                        className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#8B1E1E]"
                                    >
                                        <FileText className="h-4 w-4 text-[#8B1E1E]" />
                                        <span>Weekly Bulletin & News</span>
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    <Link
                        href="/contact"
                        className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${isActive("/contact")
                            ? "bg-[#8B1E1E]/5 text-[#8B1E1E] font-semibold"
                            : "text-slate-600 hover:bg-slate-100/80 hover:text-[#8B1E1E]"
                            }`}
                    >
                        Contact
                    </Link>
                </nav>

                {/* Single Clean Action CTA */}
                <div className="hidden sm:flex items-center gap-2.5">
                    <Button
                        asChild
                        size="sm"
                        className="rounded-full bg-[#8B1E1E] px-5 font-semibold text-white shadow-sm hover:bg-[#6E1616]"
                    >
                        <Link href="/giving">
                            <HeartHandshake className="mr-1.5 h-4 w-4" />
                            Give & Intentions
                        </Link>
                    </Button>
                </div>

                {/* Mobile Hamburger */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle Menu"
                    className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
                >
                    {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {/* Clean Mobile Drawer */}
            {mobileOpen && (
                <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden">
                    <div className="space-y-1">
                        {[
                            { label: "Home", href: "/" },
                            { label: "Mass Times & Sacraments", href: "/mass-times" },
                            { label: "About the Parish", href: "/about" },
                            { label: "Clergy & Pastoral Council", href: "/clergy" },
                            { label: "Groups & Societies", href: "/groups-societies" },
                            { label: "Sunday Homilies", href: "/homilies" },
                            { label: "Weekly Bulletin & News", href: "/bulletin-news" },
                            { label: "Institutions & Outstations (Updating)", href: "/institutions" },
                            { label: "Contact & Location", href: "/contact" },
                        ].map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${isActive(item.href)
                                    ? "bg-slate-100 text-[#8B1E1E] font-semibold"
                                    : "text-slate-700 hover:bg-slate-50"
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
                        <Button asChild variant="outline" className="w-full rounded-full border-[#8B1E1E] text-[#8B1E1E]">
                            <Link href="/mass-times" onClick={() => setMobileOpen(false)}>
                                <Clock className="mr-1.5 h-4 w-4" />
                                Mass Times
                            </Link>
                        </Button>
                        <Button asChild className="w-full rounded-full bg-[#8B1E1E] text-white">
                            <Link href="/giving" onClick={() => setMobileOpen(false)}>
                                Give / Intentions
                            </Link>
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
}