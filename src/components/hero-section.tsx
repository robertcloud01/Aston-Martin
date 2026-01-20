"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { cn } from "@/lib/utils";
import AstonMartinLogo from "./aston-martin-logo";

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const subtextRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // Image Zoom Effect
            tl.to(".hero-image", {
                scale: 1.1,
                duration: 10,
                ease: "none",
            }, 0);

            // Logo Animation
            tl.fromTo(".logo-anim", {
                y: -50,
                opacity: 0
            }, {
                y: 0,
                opacity: 1,
                duration: 1.5,
                ease: "power3.out"
            }, 0.5);

            tl.from(containerRef.current, {
                opacity: 0,
                duration: 1.5,
                ease: "power2.inOut",
            }, 0)
                .from(".hero-word", {
                    y: 150,
                    rotateX: -45,
                    opacity: 0,
                    duration: 1.5,
                    ease: "power4.out",
                    stagger: 0.2,
                    filter: "blur(20px)",
                }, "-=0.5")
                // Tagline Left (A symphony of power)
                .from(".tagline-left", {
                    x: -100,
                    opacity: 0,
                    duration: 1.5,
                    ease: "power3.out"
                }, "-=1")
                // Tagline Right (Engineered for the driven soul)
                .from(".tagline-right", {
                    x: 100,
                    opacity: 0,
                    duration: 1.5,
                    ease: "power3.out"
                }, "<"); // Run at same time as previous animation

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-piano-black"
        >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero.jpg"
                    alt="Aston Martin Silhouette"
                    fill
                    className="hero-image object-cover opacity-60 mix-blend-screen"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-piano-black via-transparent to-piano-black/50" />
            </div>

            <div className="absolute inset-0 opacity-10 bg-[url('/noise.png')] mix-blend-overlay z-10" />

            {/* Cinematic Lighting Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[50vh] bg-aston-green/20 blur-[120px] rounded-full opacity-60 z-10" />

            {/* Top Logo */}
            <div className="absolute top-8 md:top-12 left-1/2 -translate-x-1/2 z-30 logo-anim">
                <div className="relative w-40 h-16 md:w-56 md:h-20">
                    <AstonMartinLogo className="w-full h-full" />
                </div>
            </div>

            {/* Content */}
            <div className="relative z-20 text-center px-4 max-w-6xl mx-auto mt-20">
                <h1
                    ref={textRef}
                    className="font-cormorant text-6xl md:text-9xl text-pearl-white tracking-tight leading-none mb-12 drop-shadow-2xl overflow-hidden py-4"
                >
                    {"PURE INTENSITY.".split(" ").map((word, i) => (
                        <span key={i} className="inline-block mr-4 md:mr-8 hero-word">
                            {word}
                        </span>
                    ))}
                </h1>

                <div ref={subtextRef} className="flex flex-col items-center gap-12">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-titanium-grey text-xs md:text-sm tracking-[0.3em] uppercase font-light drop-shadow-md leading-relaxed opacity-90 overflow-hidden">
                        <span className="tagline-left inline-block">
                            A symphony of power.
                        </span>
                        <span className="hidden md:inline-block w-2 h-2 rounded-full bg-aston-green opacity-50 mx-2" />
                        <span className="tagline-right inline-block text-matte-gold font-medium">
                            Engineered for the driven soul.
                        </span>
                    </div>

                    <button
                        className="group relative px-8 py-3 overflow-hidden rounded-full border border-titanium-grey/30 hover:border-matte-gold/50 transition-all duration-500 backdrop-blur-sm"
                        aria-label="Discover the Machine"
                    >
                        <span className="relative z-10 font-sans text-xs tracking-widest uppercase text-pearl-white group-hover:text-black transition-colors duration-500">
                            Discover the Machine
                        </span>
                        <div className="absolute inset-0 bg-matte-gold transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out" />
                    </button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-pulse z-20">
                <span className="text-[10px] tracking-[0.3em] uppercase text-titanium-grey">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-titanium-grey to-transparent" />
            </div>
        </section>
    );
}
