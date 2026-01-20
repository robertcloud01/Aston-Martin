"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function EngineeringSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<SVGPathElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate SVG Line
            if (lineRef.current) {
                const length = lineRef.current.getTotalLength();
                gsap.set(lineRef.current, { strokeDasharray: length, strokeDashoffset: length });

                gsap.to(lineRef.current, {
                    strokeDashoffset: 0,
                    duration: 2,
                    ease: "power2.inOut",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 60%",
                        end: "bottom 80%",
                        scrub: 1,
                    },
                });
            }

            // Animate Stats
            gsap.from(".stat-item", {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                }
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative w-full min-h-screen bg-piano-black flex items-center justify-center overflow-hidden py-24">
            {/* Background Grid - Engineering Blueprint Feel */}
            <div className="absolute inset-0 z-0 opacity-10"
                style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>

            <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-16">
                {/* Visuals */}
                <div className="flex-1 relative w-full h-[500px]">
                    {/* Animated Line Art representing chassis or aero flow */}
                    <svg viewBox="0 0 500 500" className="w-full h-full text-matte-gold opacity-80" fill="none" stroke="currentColor" strokeWidth="2">
                        <path
                            ref={lineRef}
                            d="M 50 400 Q 150 100 250 250 T 450 100" // Simple curve, replace with complex car outline for full effect
                        />
                        {/* Decorative circles */}
                        <circle cx="50" cy="400" r="4" fill="currentColor" className="animate-pulse" />
                        <circle cx="250" cy="250" r="4" fill="currentColor" className="animate-pulse delay-75" />
                        <circle cx="450" cy="100" r="4" fill="currentColor" className="animate-pulse delay-150" />
                    </svg>
                </div>

                {/* Content */}
                <div className="flex-1 text-pearl-white">
                    <h2 className="font-serif text-5xl mb-8">Performance <br /> <span className="text-matte-gold">Without Compromise</span></h2>
                    <p className="text-titanium-grey mb-12 max-w-md font-light">
                        Every component is optimized for weight, strength, and aerodynamic efficiency. This is engineering as an art form.
                    </p>

                    <div className="grid grid-cols-2 gap-8">
                        <div className="stat-item border-l border-matte-gold/30 pl-6">
                            <h4 className="text-3xl font-serif">50:50</h4>
                            <p className="text-xs uppercase tracking-widest text-titanium-grey mt-2">Weight Distribution</p>
                        </div>
                        <div className="stat-item border-l border-matte-gold/30 pl-6">
                            <h4 className="text-3xl font-serif">Active</h4>
                            <p className="text-xs uppercase tracking-widest text-titanium-grey mt-2">Aerodynamics</p>
                        </div>
                        <div className="stat-item border-l border-matte-gold/30 pl-6">
                            <h4 className="text-3xl font-serif">Carbon</h4>
                            <p className="text-xs uppercase tracking-widest text-titanium-grey mt-2">Monocoque Structure</p>
                        </div>
                        <div className="stat-item border-l border-matte-gold/30 pl-6">
                            <h4 className="text-3xl font-serif">F1™</h4>
                            <p className="text-xs uppercase tracking-widest text-titanium-grey mt-2">Derived Tech</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
