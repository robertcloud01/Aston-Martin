"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function OwnerSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const imagesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax Background Text
            gsap.to(titleRef.current, {
                xPercent: -20,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                },
            });

            // Staggered Image Reveal
            const images = imagesRef.current?.querySelectorAll(".owner-image");
            if (images) {
                images.forEach((img, i) => {
                    gsap.fromTo(
                        img,
                        { y: 100, opacity: 0, rotation: i % 2 === 0 ? 5 : -5 },
                        {
                            y: 0,
                            opacity: 1,
                            rotation: 0,
                            duration: 1.5,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: img,
                                start: "top 85%",
                            },
                            delay: i * 0.2, // Stagger delay
                        }
                    );
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative min-h-screen bg-piano-black text-pearl-white overflow-hidden py-24"
        >
            {/* Dynamic Background Typography */}
            <h2
                ref={titleRef}
                className="absolute top-1/2 left-0 -translate-y-1/2 text-[20vw] font-serif opacity-5 whitespace-nowrap pointer-events-none select-none"
            >
                Vision & Legacy
            </h2>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">

                    {/* Left Column: Context Images */}
                    <div ref={imagesRef} className="flex flex-col gap-12 md:mt-24">
                        <div className="owner-image relative w-64 h-80 md:w-72 md:h-96 transform hover:scale-105 transition-transform duration-700">
                            <div className="absolute inset-0 bg-matte-gold/20 mix-blend-overlay z-10" />
                            <Image
                                src="/owner_family.png"
                                alt="Family Moments"
                                fill
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                            <p className="absolute -bottom-8 left-0 text-xs tracking-[0.2em] text-titanium-grey">
                                FAMILY LEGACY
                            </p>
                        </div>

                        <div className="owner-image relative w-56 h-56 md:ml-12 transform hover:scale-105 transition-transform duration-700">
                            <div className="absolute inset-0 bg-matte-gold/20 mix-blend-overlay z-10" />
                            <Image
                                src="/owner_dog.png"
                                alt="Loyal Companion"
                                fill
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                            <p className="absolute -bottom-8 right-0 text-xs tracking-[0.2em] text-titanium-grey text-right">
                                UNCONDITIONAL
                            </p>
                        </div>
                    </div>

                    {/* Center/Right: Main Portrait */}
                    <div className="relative">
                        {/* Decorative Elements */}
                        <div className="absolute -top-12 -left-12 w-24 h-24 border-t border-l border-matte-gold/30" />
                        <div className="absolute -bottom-12 -right-12 w-24 h-24 border-b border-r border-matte-gold/30" />

                        <div className="owner-image relative w-[80vw] h-[100vw] md:w-[500px] md:h-[650px] shadow-2xl shadow-black">
                            <Image
                                src="/owner_portrait.png"
                                alt="Lawrence Stroll"
                                fill
                                className="object-cover grayscale contrast-125"
                                priority
                            />
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-piano-black/80 via-transparent to-transparent opacity-60" />

                            <div className="absolute bottom-8 left-8 right-8">
                                <h3 className="text-3xl md:text-4xl font-serif mb-2">
                                    Lawrence Stroll
                                </h3>
                                <p className="text-white/60 text-sm tracking-widest uppercase mb-4">
                                    Executive Chairman
                                </p>
                                <p className="text-white/80 font-light leading-relaxed max-w-sm">
                                    "My vision is to establish Aston Martin as the world's most desirable, ultra-luxury British performance brand. We are crafting a legacy of winning—on the track and on the road."
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
