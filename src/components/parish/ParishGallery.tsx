"use client";

import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Camera, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface GalleryPhoto {
    id: number;
    src: string;
    caption: string;
    category: "Liturgy & Worship" | "Parish Community" | "Sacraments" | "Societies";
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
    {
        id: 1,
        src: "/images/gallery/gallery-1.jpg",
        caption: "Holy Spirit Catholic Church Sanctuary & Main Altar",
        category: "Liturgy & Worship",
    },
    {
        id: 2,
        src: "/images/gallery/gallery-2.jpg",
        caption: "Sunday Eucharistic Celebration with the Parish Faithful",
        category: "Liturgy & Worship",
    },
    {
        id: 3,
        src: "/images/gallery/gallery-3.jpg",
        caption: "Parish Choir Leading Liturgical Praise & Worship",
        category: "Liturgy & Worship",
    },
    {
        id: 4,
        src: "/images/gallery/gallery-4.jpg",
        caption: "Infant Baptism & Welcoming New Members into the Church",
        category: "Sacraments",
    },
    {
        id: 5,
        src: "/images/gallery/gallery-5.jpg",
        caption: "First Holy Communion & Catechism Candidates",
        category: "Sacraments",
    },
    {
        id: 6,
        src: "/images/gallery/gallery-6.jpg",
        caption: "Sacrament of Confirmation & Youth Faith Formation",
        category: "Sacraments",
    },
    {
        id: 7,
        src: "/images/gallery/gallery-7.jpg",
        caption: "Parish Pastoral Council & Community Fellowship",
        category: "Parish Community",
    },
    {
        id: 8,
        src: "/images/gallery/gallery-8.jpg",
        caption: "Harvest & Thanksgiving Celebration at Kubwa byazhin Across",
        category: "Parish Community",
    },
    {
        id: 9,
        src: "/images/gallery/gallery-9.jpg",
        caption: "Catholic Men Organization (CMO) & Catholic Women Organization (CWO)",
        category: "Societies",
    },
    {
        id: 10,
        src: "/images/gallery/gallery-10.jpg",
        caption: "Catholic Youth Organization of Nigeria (CYON) Outreach",
        category: "Societies",
    },
    {
        id: 11,
        src: "/images/gallery/gallery-11.jpg",
        caption: "Altar Servers & Liturgical Procession",
        category: "Liturgy & Worship",
    },
    {
        id: 12,
        src: "/images/gallery/gallery-12.jpg",
        caption: "Corpus Christi & Parish Eucharistic Procession",
        category: "Parish Community",
    },
];

export function ParishGallery() {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [failedIds, setFailedIds] = useState<Record<number, boolean>>({});

    const handleNext = useCallback(() => {
        setSelectedIndex((prev) =>
            prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
    }, []);

    const handlePrev = useCallback(() => {
        setSelectedIndex((prev) =>
            prev === null
                ? null
                : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
    }, []);

    useEffect(() => {
        if (selectedIndex === null) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedIndex(null);
            if (e.key === "ArrowRight") handleNext();
            if (e.key === "ArrowLeft") handlePrev();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [selectedIndex, handleNext, handlePrev]);

    const activePhoto = selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

    return (
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F2] px-3 py-1 text-xs font-semibold text-[#8B1E1E]">
                        <Camera className="h-3.5 w-3.5" />
                        Parish Life Gallery
                    </div>
                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                        Moments of Faith & Community
                    </h2>
                    <p className="max-w-2xl text-sm text-slate-600">
                        Click any photo to view it in full screen.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {GALLERY_PHOTOS.map((photo, idx) => {
                    const hasFailed = failedIds[photo.id];
                    return (
                        <button
                            key={photo.id}
                            type="button"
                            onClick={() => setSelectedIndex(idx)}
                            className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#8B1E1E]/40 hover:shadow-md"
                        >
                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FDF2F2]">
                                {!hasFailed ? (
                                    <img
                                        src={photo.src}
                                        alt={photo.caption}
                                        onError={() =>
                                            setFailedIds((prev) => ({ ...prev, [photo.id]: true }))
                                        }
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-white via-[#FDF2F2] to-[#F9E2E2] p-4 text-center">
                                        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#8B1E1E]/10 text-[#8B1E1E]">
                                            <Sparkles className="h-5 w-5" />
                                        </div>
                                        <span className="text-xs font-semibold text-[#8B1E1E]">
                                            Photo {photo.id} of 12
                                        </span>
                                        <span className="mt-0.5 text-[11px] text-slate-500">
                                            {photo.category}
                                        </span>
                                    </div>
                                )}
                                <Badge className="absolute left-3 top-3 bg-white/95 text-[10px] font-semibold text-[#8B1E1E] shadow-xs hover:bg-white">
                                    {photo.category}
                                </Badge>
                            </div>
                            <div className="p-3.5">
                                <p className="line-clamp-2 text-xs font-medium leading-relaxed text-slate-700 group-hover:text-[#8B1E1E]">
                                    {photo.caption}
                                </p>
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Lightbox Modal */}
            {activePhoto && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
                    onClick={() => setSelectedIndex(null)}
                >
                    <div
                        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedIndex(null)}
                            aria-label="Close lightbox"
                            className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2 text-white transition hover:bg-[#8B1E1E]"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        <div className="relative flex aspect-[16/10] w-full items-center justify-center bg-slate-950">
                            {!failedIds[activePhoto.id] ? (
                                <img
                                    src={activePhoto.src}
                                    alt={activePhoto.caption}
                                    className="h-full w-full object-contain"
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center p-8 text-center text-white">
                                    <Sparkles className="mb-3 h-10 w-10 text-white/80" />
                                    <p className="text-base font-semibold">{activePhoto.caption}</p>
                                    <p className="mt-1 text-xs text-white/70">
                                        {activePhoto.category} • Photo {activePhoto.id} of 12
                                    </p>
                                </div>
                            )}

                            <button
                                type="button"
                                onClick={handlePrev}
                                aria-label="Previous photo"
                                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white transition hover:bg-[#8B1E1E]"
                            >
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            <button
                                type="button"
                                onClick={handleNext}
                                aria-label="Next photo"
                                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white transition hover:bg-[#8B1E1E]"
                            >
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-5 py-3.5">
                            <div>
                                <Badge className="mb-1 bg-[#FDF2F2] text-[#8B1E1E] hover:bg-[#FDF2F2]">
                                    {activePhoto.category}
                                </Badge>
                                <p className="text-sm font-semibold text-slate-900">
                                    {activePhoto.caption}
                                </p>
                            </div>
                            <span className="text-xs font-medium text-slate-500">
                                {selectedIndex! + 1} / {GALLERY_PHOTOS.length}
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
