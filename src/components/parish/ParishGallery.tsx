"use client";

import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Camera, Sparkles } from "lucide-react";

interface GalleryPhoto {
    id: number;
    src: string;
    alt: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = Array.from({ length: 12 }, (_, idx) => {
    const id = idx + 1;
    return {
        id,
        src: `/images/gallery/gallery-${id}.jpg`,
        alt: `Holy Spirit Catholic Church, Kubwa — Parish Life Photo ${id}`,
    };
});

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
                        Moments of Faith &amp; Community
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
                            aria-label={photo.alt}
                            className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#FDF2F2] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#8B1E1E]/40 hover:shadow-md"
                        >
                            {!hasFailed ? (
                                <img
                                    src={photo.src}
                                    alt={photo.alt}
                                    onError={() =>
                                        setFailedIds((prev) => ({ ...prev, [photo.id]: true }))
                                    }
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            ) : (
                                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-white via-[#FDF2F2] to-[#F9E2E2] p-4 text-center">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8B1E1E]/10 text-[#8B1E1E]">
                                        <Sparkles className="h-5 w-5" />
                                    </div>
                                </div>
                            )}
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
                        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-slate-950 shadow-2xl"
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
                                    alt={activePhoto.alt}
                                    className="h-full w-full object-contain"
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center p-8 text-center text-white">
                                    <Sparkles className="h-10 w-10 text-white/80" />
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
                    </div>
                </div>
            )}
        </section>
    );
}
