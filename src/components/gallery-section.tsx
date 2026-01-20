"use client";

import { useRef, useState, useLayoutEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import AstonMartinLogo from "./aston-martin-logo";

// Register plugins inside component to avoid SSR issues if possible, 
// but usually safe to do outside if checked for window.
// We'll do it inside the effect or check window.
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, TextPlugin);
}

interface GallerySectionProps {
    images: string[];
    title?: string;
}

export default function GallerySection({ images, title = "Masterpieces" }: GallerySectionProps) {
    const [selectedImage, setSelectedImage] = useState<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const imagesRef = useRef<(HTMLDivElement | null)[]>([]);

    // Lightbox Controls
    const openLightbox = (index: number) => setSelectedImage(index);
    const closeLightbox = () => setSelectedImage(null);
    const nextImage = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (selectedImage !== null) setSelectedImage((selectedImage + 1) % images.length);
    };
    const prevImage = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (selectedImage !== null) setSelectedImage((selectedImage - 1 + images.length) % images.length);
    };

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Title Animation (Scramble/Typewriter)
            // We set the text content to empty initially via CSS or logic, then animate it.
            if (titleRef.current) {
                gsap.fromTo(titleRef.current, 
                    { 
                        opacity: 0,
                        text: { value: "" }
                    },
                    {
                        scrollTrigger: {
                            trigger: titleRef.current,
                            start: "top 85%",
                        },
                        duration: 2,
                        opacity: 1,
                        text: {
                            value: title.toUpperCase(),
                            delimiter: "",
                        },
                        ease: "none"
                    }
                );
            }

            // Subtitle Reveal
            if (subtitleRef.current) {
                gsap.from(subtitleRef.current, {
                    scrollTrigger: {
                        trigger: subtitleRef.current,
                        start: "top 90%",
                    },
                    y: 20,
                    opacity: 0,
                    duration: 1,
                    delay: 0.5,
                    ease: "power2.out"
                });
            }

            // 2. Images Parallax & Reveal
            imagesRef.current.forEach((container, i) => {
                if (!container) return;

                // Fade In Up
                gsap.from(container, {
                    scrollTrigger: {
                        trigger: container,
                        start: "top 95%",
                    },
                    y: 100,
                    opacity: 0,
                    duration: 1.2,
                    ease: "power3.out",
                    delay: (i % 3) * 0.1 // Stagger based on column position approx
                });

                // Internal Image Parallax (Image moves inside container)
                const img = container.querySelector("img");
                if (img) {
                    gsap.fromTo(img,
                        { scale: 1.15, y: -20 },
                        {
                            scale: 1,
                            y: 20,
                            ease: "none",
                            scrollTrigger: {
                                trigger: container,
                                start: "top bottom",
                                end: "bottom top",
                                scrub: 1
                            }
                        }
                    );
                }
            });

        }, containerRef);
        return () => ctx.revert();
    }, [title]);

    return (
        <section ref={containerRef} className="bg-[#050505] py-24 md:py-48 relative overflow-hidden">
            {/* --- Background Art Start --- */}
            
            {/* 1. Vertical Grid Lines */}
            <div 
                className="absolute inset-0 pointer-events-none z-0 opacity-20"
                style={{
                    backgroundImage: "linear-gradient(to right, #333 1px, transparent 1px)",
                    backgroundSize: "6rem 100%", // Vertical lines every 6rem
                    maskImage: "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
                    WebkitMaskImage: "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)"
                }}
            />

            {/* 2. Hexagonal Honeycomb Pattern (Sides) */}
            <div 
                className="absolute inset-0 pointer-events-none z-0 opacity-10"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='104' viewBox='0 0 60 104' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15zM30 104l25.98-15V59L30 44 4.02 59v30z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    maskImage: "radial-gradient(circle at center, transparent 40%, black 100%)", // Visible only on edges
                    WebkitMaskImage: "radial-gradient(circle at center, transparent 40%, black 100%)"
                }}
            />

            {/* 3. Central Glow/Vignette */}
            <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_90%)]" />

            {/* 4. Top Spotlight/Glow */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-[#bdff00] opacity-[0.02] blur-[120px] pointer-events-none z-0" />

            {/* --- Background Art End --- */}

            {/* Header Section */}
            <div className="container mx-auto px-4 md:px-8 mb-32 relative z-20">
                <div className="flex flex-col items-center text-center">
                    <p 
                        ref={subtitleRef} 
                        className="text-white/50 uppercase tracking-[0.4em] text-xs font-bold mb-6 font-sans"
                    >
                        Visual Experience
                    </p>
                    <h2 
                        ref={titleRef} 
                        className="font-cinzel text-5xl md:text-8xl text-[#bdff00] leading-tight font-bold drop-shadow-[0_0_15px_rgba(189,255,0,0.2)]"
                    >
                        {/* Text injected by GSAP */}
                    </h2>
                    <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#bdff00] to-transparent mt-8 opacity-50" />
                </div>
            </div>

            {/* Masonry Grid */}
            <div className="container mx-auto px-4 md:px-8 relative z-20">
                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {images.map((src, index) => (
                        <div
                            key={index}
                            ref={(el) => { if (el) imagesRef.current[index] = el }}
                            onClick={() => openLightbox(index)}
                            className="group relative w-full break-inside-avoid cursor-pointer"
                        >
                            {/* Card Container */}
                            <div className="relative w-full overflow-hidden bg-neutral-900/50 backdrop-blur-sm border border-white/5 transition-all duration-700 hover:border-[#bdff00]/50 hover:shadow-[0_0_30px_rgba(189,255,0,0.1)]">
                                
                                {/* Image Wrapper for Parallax */}
                                <div className="overflow-hidden aspect-[4/3] relative">
                                    <Image
                                        src={src}
                                        alt={`Gallery image ${index + 1}`}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-1000 ease-out grayscale-[0.8] group-hover:grayscale-0 group-hover:scale-105"
                                    />
                                </div>

                                {/* Overlay UI */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <span className="block w-8 h-[2px] bg-[#bdff00] mb-2" />
                                        <p className="text-white text-sm font-cinzel tracking-widest uppercase">
                                            View Fullscreen
                                        </p>
                                    </div>
                                </div>

                                {/* Corner Accents */}
                                <div className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                                    <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#bdff00]" />
                                    <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#bdff00]" />
                                    <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#bdff00]" />
                                    <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#bdff00]" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer Logo */}
            <div className="mt-40 flex flex-col items-center justify-center relative z-20 pb-20">
                <div className="relative w-48 h-16 md:w-64 md:h-20 opacity-90 hover:opacity-100 transition-opacity duration-500 mb-8">
                     <AstonMartinLogo className="w-full h-full" />
                </div>
                <p className="text-titanium-grey font-light tracking-[1em] uppercase text-[10px] md:text-xs opacity-50">
                    Power Beauty Soul
                </p>
            </div>

            {/* Lightbox */}
            {selectedImage !== null && (
                <div
                    className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-xl flex items-center justify-center animate-in fade-in duration-500"
                    onClick={closeLightbox}
                >
                    <button
                        onClick={closeLightbox}
                        className="absolute top-8 right-8 text-white/50 hover:text-[#bdff00] transition-colors z-[110]"
                    >
                        <X size={32} strokeWidth={1} />
                    </button>

                    <button
                        onClick={prevImage}
                        className="absolute left-4 md:left-10 text-white/20 hover:text-[#bdff00] transition-colors z-[110] p-4"
                    >
                        <ChevronLeft size={48} strokeWidth={0.5} />
                    </button>

                    <button
                        onClick={nextImage}
                        className="absolute right-4 md:right-10 text-white/20 hover:text-[#bdff00] transition-colors z-[110] p-4"
                    >
                        <ChevronRight size={48} strokeWidth={0.5} />
                    </button>

                    <div className="relative w-full h-full max-w-7xl max-h-[85vh] p-4 flex items-center justify-center">
                        <Image
                            src={images[selectedImage]}
                            alt="Full view"
                            fill
                            className="object-contain animate-in zoom-in-95 duration-500 drop-shadow-[0_0_50px_rgba(0,0,0,0.5)]"
                        />
                    </div>
                    
                    {/* Caption in Lightbox */}
                    <div className="absolute bottom-8 left-0 w-full text-center">
                         <p className="text-white/40 text-xs tracking-[0.3em] font-sans uppercase">
                             Image {selectedImage + 1} of {images.length}
                         </p>
                    </div>
                </div>
            )}
        </section>
    );
}
