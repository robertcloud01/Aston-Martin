"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { cars } from "@/lib/cars";
import { cn } from "@/lib/utils";
import gsap from "gsap";

const ModelCard = ({ 
    car, 
    isActive, 
    onActivate, 
    onDeactivate 
}: { 
    car: typeof cars[0], 
    isActive: boolean, 
    onActivate: () => void, 
    onDeactivate: () => void 
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        if (isActive && containerRef.current) {
            const ctx = gsap.context(() => {
                // Reset any existing animation
                gsap.killTweensOf(".letter-char");
                
                // Paramount-style animation: letters come from "behind" (scale 0, y negative)
                gsap.fromTo(".letter-char", 
                    { 
                        opacity: 0, 
                        scale: 0, 
                        y: -100, // Comes from above/behind the car body
                        rotationX: -45,
                    },
                    { 
                        opacity: 1, 
                        scale: 1, 
                        y: 0, 
                        rotationX: 0,
                        duration: 1.2, 
                        stagger: 0.05, 
                        ease: "elastic.out(1, 0.7)",
                        delay: 0.1
                    }
                );
            }, containerRef);
            return () => ctx.revert();
        }
    }, [isActive]);

    return (
        <div
            ref={containerRef}
            onMouseEnter={onActivate}
            onMouseLeave={onDeactivate}
            className={cn(
                "relative flex-1 transition-all duration-700 ease-in-out border-r border-white/10 overflow-hidden cursor-pointer group/card",
                isActive ? "flex-[3]" : "flex-1 opacity-60 hover:opacity-100"
            )}
        >
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-piano-black via-transparent to-transparent opacity-90" />
            </div>

            {/* Vertical Text (Inactive State) */}
            <div className={cn(
                "absolute bottom-8 left-8 transition-opacity duration-300",
                isActive ? "opacity-0" : "opacity-100"
            )}>
                <h3 className="font-serif text-2xl rotate-180 [writing-mode:vertical-rl] tracking-widest uppercase">
                    {car.name}
                </h3>
            </div>

            {/* Active Content */}
            <div className={cn(
                "absolute bottom-0 left-0 p-12 w-full transition-all duration-500 transform",
                isActive ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
            )}>
                <p className="text-aston-green uppercase tracking-widest text-sm mb-2">{car.tagline}</p>
                
                {/* Animated Title */}
                <h3 ref={titleRef} className="font-serif text-6xl mb-6 [perspective:1000px]">
                    {car.name.split("").map((char, i) => (
                        <span key={i} className="letter-char inline-block origin-bottom">
                            {char === " " ? "\u00A0" : char}
                        </span>
                    ))}
                </h3>

                <div className="flex gap-8 mb-8 text-titanium-grey">
                    <div>
                        <span className="block text-xs uppercase tracking-widest opacity-50">Power</span>
                        <span className="font-serif text-xl text-pearl-white">{car.power}</span>
                    </div>
                    <div>
                        <span className="block text-xs uppercase tracking-widest opacity-50">0-62mph</span>
                        <span className="font-serif text-xl text-pearl-white">{car.speed}</span>
                    </div>
                </div>

                <Link
                    href={`/models/${car.id}`}
                    className="inline-block px-8 py-3 border border-pearl-white/30 rounded-full hover:bg-pearl-white hover:text-piano-black transition-colors duration-300 uppercase tracking-widest text-xs"
                >
                    Explore Model
                </Link>
            </div>
        </div>
    );
};

export default function ModelShowcase() {
    const [activeId, setActiveId] = useState<string | null>(null);
    const visibleCars = cars.filter(c => !c.hidden);
    const surpriseCar = cars.find(c => c.id === "vulcan");

    return (
        <section className="bg-piano-black py-24 min-h-screen text-pearl-white">
            <div className="container mx-auto px-4 mb-16">
                <h2 className="font-serif text-5xl md:text-7xl mb-4">The Collection</h2>
                <p className="text-titanium-grey max-w-xl font-light">
                    A definitive lineup of the world's most beautiful and potent sports cars.
                </p>
            </div>

            {/* Main Collection */}
            <div className="flex flex-col md:flex-row w-full h-[80vh] overflow-hidden group border-b border-white/10">
                {visibleCars.map((car) => (
                    <ModelCard 
                        key={car.id} 
                        car={car} 
                        isActive={activeId === car.id}
                        onActivate={() => setActiveId(car.id)}
                        onDeactivate={() => setActiveId(null)}
                    />
                ))}
            </div>

            {/* Surprise / Special Edition Section (Vulcan) */}
            {surpriseCar && (
                <div className="relative w-full h-[60vh] overflow-hidden group/vulcan border-t-4 border-[#ff4400] mt-24">
                    <Link href={`/models/${surpriseCar.id}`} className="block w-full h-full relative">
                         {/* Background Image - Darkened initially */}
                        <div className="absolute inset-0 transition-transform duration-1000 group-hover/vulcan:scale-105">
                            <Image
                                src={surpriseCar.image}
                                alt={surpriseCar.name}
                                fill
                                className="object-cover grayscale group-hover/vulcan:grayscale-0 transition-all duration-700"
                            />
                            <div className="absolute inset-0 bg-black/80 group-hover/vulcan:bg-black/40 transition-colors duration-700" />
                        </div>

                        {/* Content */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                            <div className="text-center transform transition-all duration-700 group-hover/vulcan:scale-110">
                                <p className="text-[#ff4400] tracking-[1em] text-xs font-bold uppercase mb-4 animate-pulse">
                                    Top Secret // Track Only
                                </p>
                                <h2 className="text-6xl md:text-9xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-neutral-800 to-neutral-600 group-hover/vulcan:from-[#ff4400] group-hover/vulcan:to-orange-600 transition-all duration-500 font-sans stroke-white">
                                    {surpriseCar.name.toUpperCase()}
                                </h2>
                                <div className="h-[1px] w-0 group-hover/vulcan:w-full bg-[#ff4400] transition-all duration-700 mt-4 mx-auto" />
                            </div>

                             {/* Reveal Text */}
                             <div className="mt-12 opacity-0 group-hover/vulcan:opacity-100 transition-opacity duration-700 delay-100 translate-y-10 group-hover/vulcan:translate-y-0">
                                <span className="inline-block px-8 py-4 border border-[#ff4400] text-[#ff4400] uppercase tracking-widest text-sm hover:bg-[#ff4400] hover:text-black transition-colors font-bold">
                                    Unlock Protocol
                                </span>
                             </div>
                        </div>

                        {/* Glitch Overlay Effect (CSS based) */}
                        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay pointer-events-none" />
                    </Link>
                </div>
            )}
        </section>
    );
}
