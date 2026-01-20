"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";
import AstonMartinLogo from "./aston-martin-logo";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function AboutSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const marqueeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Fade in text
            gsap.from(textRef.current, {
                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
            });

            // Marquee animation
            // Simple efficient CSS animation is often smoother for marquees, but we can add scroll velocity control here if desired.
            // For now we rely on CSS animate-marquee in globals or tailwind config.
            // Let's ensure we have the keyframes or use GSAP for it.

            // GSAP Marquee (Left to Right)
            if (marqueeRef.current) {
                gsap.to(marqueeRef.current, {
                    xPercent: -50,
                    ease: "none",
                    duration: 20,
                    repeat: -1,
                });
            }

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full bg-pearl-white text-piano-black overflow-hidden py-24 min-h-screen flex flex-col justify-center">
            <div className="container mx-auto px-4 mb-24">
                <div ref={textRef} className="max-w-4xl mx-auto text-center">
                    <h2 className="font-serif text-5xl md:text-7xl mb-8 leading-tight">
                        We don't build cars. <br />
                        <span className="text-aston-green italic">We craft legacy.</span>
                    </h2>
                    <p className="text-titanium-grey text-lg font-light leading-relaxed max-w-2xl mx-auto">
                        For over a century, Aston Martin has fused the latest technology with the finest hand-craftsmanship. Every curve is a deliberate act of design. Every engine note is a composed symphony.
                    </p>
                </div>
            </div>

            {/* Horizontal Legacy Strip */}
            <div className="relative w-full overflow-hidden whitespace-nowrap py-12 bg-piano-black text-pearl-white">
                <div ref={marqueeRef} className="flex gap-16 items-center pl-4 w-max">
                    {/* Content duplicated for seamless loop */}
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex gap-16 items-center">
                            <span className="text-8xl font-serif opacity-20 text-transparent" style={{ WebkitTextStroke: "1px #555" }}>1913</span>
                            <span className="text-xl tracking-widest uppercase">Lionel Martin & Robert Bamford</span>

                            <span className="text-8xl font-serif opacity-20 text-transparent" style={{ WebkitTextStroke: "1px #555" }}>1964</span>
                            <span className="text-xl tracking-widest uppercase">DB5 The Icon</span>

                            <span className="text-8xl font-serif opacity-20 text-transparent" style={{ WebkitTextStroke: "1px #555" }}>2025</span>
                            <span className="text-xl tracking-widest uppercase">The New Era</span>

                            <div className="w-24 h-12 relative opacity-100 mx-8">
                                <AstonMartinLogo className="w-full h-full" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 mt-24">
                <div className="h-[60vh] bg-gray-200 relative group overflow-hidden">
                    <Image
                        src="/cars/couro.jpg"
                        alt="Handstitched Leather"
                        fill
                        className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[2s] ease-out"
                    />
                    <div className="absolute inset-0 bg-titanium-grey/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
                    <div className="absolute bottom-8 left-8 z-20">
                        <h3 className="text-3xl font-serif text-white drop-shadow-lg">Handstitched Leather</h3>
                        <p className="text-sm mt-2 text-aston-green uppercase tracking-widest drop-shadow-md">Bridge of Weir</p>
                    </div>
                </div>
                <div className="h-[60vh] bg-black text-white relative group overflow-hidden flex items-center justify-center p-12">
                    <Image
                        src="/cars/valkyrie-bonito.jpg"
                        alt="Aston Martin Valkyrie"
                        fill
                        className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[2s] ease-out"
                    />
                    <div className="absolute inset-0 bg-aston-green/20 group-hover:bg-aston-green/10 transition-colors duration-500 z-10" />
                    <p className="relative z-20 text-3xl md:text-5xl font-serif text-center italic leading-relaxed drop-shadow-2xl">
                        "The most beautiful car in the world."
                    </p>
                </div>
            </div>
        </section>
    );
}
