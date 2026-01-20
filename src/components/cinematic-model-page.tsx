"use client";

import { useRef, useLayoutEffect, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cars } from "@/lib/cars";
import { TextPlugin } from "gsap/TextPlugin";
import GallerySection from "./gallery-section";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

interface CinematicModelPageProps {
    car: typeof cars[0];
}

export default function CinematicModelPage({ car }: CinematicModelPageProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const nameRef = useRef<HTMLSpanElement>(null);
    const carRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Animate Background Video Fade In
            gsap.from(".hero-video", {
                opacity: 0,
                duration: 2,
                ease: "power2.out"
            });

            // Animate car (Cut-out) - Subtle Parallax
            gsap.fromTo(carRef.current, 
                {
                    y: 200,
                    opacity: 0,
                    scale: 0.9
                },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 1.8,
                    delay: 0.5,
                    ease: "power3.out"
                }
            );

            // Animate ASTON MARTIN title
            gsap.from(titleRef.current, {
                y: 50,
                opacity: 0,
                duration: 1.2,
                delay: 1,
                ease: "power2.out"
            });

            // Scramble Text Animation for Car Name
            gsap.to(nameRef.current, {
                duration: 2,
                delay: 1.5,
                text: {
                    value: car.name.toUpperCase(),
                    delimiter: "",
                    padSpace: true
                },
                ease: "none"
            });
            
             // Animate stats
            gsap.from(".stat-item", {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                delay: 2.2,
                ease: "back.out(1.7)"
            });
            
            // Floating animation for car
            gsap.to(carRef.current, {
                y: -15,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 2.3
            });

            // Scroll indicator animation
            gsap.to(".scroll-indicator", {
                y: 10,
                opacity: 0.5,
                duration: 1.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

        }, containerRef);

        return () => ctx.revert();
    }, [car.name]);

    const stats = car.stats || {
        power: car.power,
        torque: "N/A",
        topSpeed: "N/A",
        weight: "N/A"
    };

    return (
        <div ref={containerRef} className="relative bg-[#092523] font-sans overflow-x-hidden">
            {/* Google Fonts Import */}
            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Orbitron:wght@400;700;900&display=swap');
                .font-cinzel { font-family: 'Cinzel', serif; }
                .font-tech { font-family: 'Orbitron', sans-serif; }
            `}</style>

            {/* HERO SECTION */}
            <div className="relative min-h-screen overflow-hidden flex flex-col justify-end pb-20">
                
                {/* Background Video Layer */}
                <div className="absolute inset-0 z-0 hero-video">
                    <div className="absolute inset-0 bg-black/40 z-10" /> {/* Overlay to darken video */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#092523] via-transparent to-transparent z-10" />
                    {car.video && (
                        <iframe
                            className="absolute inset-0 w-full h-full object-cover scale-150 pointer-events-none"
                            src={`https://www.youtube.com/embed/${car.video}?autoplay=1&mute=1&controls=0&loop=1&playlist=${car.video}&showinfo=0&rel=0&iv_load_policy=3&disablekb=1&modestbranding=1`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            title="Hero Video"
                        />
                    )}
                </div>

                {/* Racing Stripes Decoration (Subtle) */}
                <div className="absolute top-0 right-1/4 w-[1px] h-full bg-[#bdff00] opacity-20 skew-x-[-12deg] z-0" />

                {/* Main Content Area */}
                <div className="relative z-20 w-full">
                    
                    {/* Side Profile Car - Centered and Large */}
                    <div ref={carRef} className="relative w-full max-w-[95vw] mx-auto h-[50vh] md:h-[65vh] mb-4 pointer-events-none">
                        <Image
                            src={car.image}
                            alt={car.name}
                            fill
                            className="object-contain object-bottom drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                            priority
                        />
                    </div>

                    {/* Typography & Stats Footer */}
                    <div className="container mx-auto px-4 text-center">
                        <div className="mb-12 relative">
                            <h1 ref={titleRef} className="text-xl md:text-3xl font-cinzel text-white tracking-[0.5em] uppercase mb-2 opacity-80">
                                Aston Martin
                            </h1>
                            <div className="relative h-20 md:h-32 flex items-center justify-center overflow-hidden">
                                <span 
                                    ref={nameRef} 
                                    className="font-tech text-6xl md:text-9xl text-[#bdff00] tracking-tighter uppercase font-black italic drop-shadow-[0_0_15px_rgba(189,255,0,0.5)]"
                                >
                                    {/* Text will be scrambled here by GSAP */}
                                </span>
                            </div>
                        </div>

                        {/* Stats Bar - High Tech Style */}
                        <div className="border-t border-[#bdff00]/30 pt-8 flex flex-wrap justify-center gap-8 md:gap-20 items-center max-w-6xl mx-auto">
                            {[
                                { label: "Power", value: stats.power },
                                { label: "Torque", value: stats.torque },
                                { label: "Top Speed", value: stats.topSpeed },
                                { label: "Weight", value: stats.weight }
                            ].map((stat, i) => (
                                <div key={i} className="stat-item flex flex-col items-center group cursor-default">
                                    <span className="text-[10px] md:text-xs font-tech tracking-[0.2em] text-[#bdff00]/70 uppercase mb-1 group-hover:text-[#bdff00] transition-colors">
                                        {stat.label}
                                    </span>
                                    <span className="text-2xl md:text-4xl text-white font-cinzel font-bold group-hover:scale-110 transition-transform duration-300">
                                        {stat.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                
                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#bdff00] flex flex-col items-center gap-2 opacity-0 animate-fade-in delay-1000 z-30">
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Discover</span>
                    <div className="scroll-indicator w-[1px] h-12 bg-[#bdff00]"></div>
                </div>

                {/* Back Button */}
                 <div className="absolute top-8 left-8 z-50 mix-blend-difference">
                    <Link href="/" className="flex items-center gap-2 text-white hover:text-[#bdff00] transition-colors uppercase text-xs tracking-widest font-bold group">
                        <span className="group-hover:-translate-x-1 transition-transform">←</span> Back
                    </Link>
                </div>
            </div>

            {/* GALLERY SECTION */}
            <div className="relative z-20 bg-[#092523] border-t border-[#bdff00]/10">
                 <GallerySection images={car.gallery} title="Racing Gallery" />
            </div>
        </div>
    );
}
