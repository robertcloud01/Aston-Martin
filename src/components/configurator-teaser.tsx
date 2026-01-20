"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const paints = [
    { name: "Aston Racing Green", color: "#003A2F" },
    { name: "Jet Black", color: "#0B0B0B" },
    { name: "Lunar White", color: "#F5F5F5" },
    { name: "Scorpus Red", color: "#660000" },
];

export default function ConfiguratorTeaser() {
    const [selectedPaint, setSelectedPaint] = useState(paints[0]);

    return (
        <section className="relative w-full h-screen bg-neutral-900 overflow-hidden flex flex-col md:flex-row">
            {/* Preview Area */}
            <div className="flex-1 relative flex items-center justify-center bg-zinc-900 overflow-hidden transition-colors duration-1000"
                style={{ backgroundColor: selectedPaint.color === "#0B0B0B" ? "#1a1a1a" : "#000" }}>

                {/* This would be a 3D Canvas or layered images in production. 
                     For now, we use a CSS effect on the silhouette or a placeholder.
                 */}
                <div className="relative w-[80%] h-[50%] animate-fade-in">
                    <Image
                        src="/hero.png"
                        alt="Configuration Preview"
                        fill
                        className="object-contain mix-blend-screen opacity-90 transition-all duration-700"
                        style={{
                            filter: selectedPaint.name === "Scorpus Red" ? "sepia(1) saturate(5) hue-rotate(-50deg)" :
                                selectedPaint.name === "Aston Racing Green" ? "none" :
                                    selectedPaint.name === "Lunar White" ? "grayscale(1) brightness(1.5)" : "grayscale(1)"
                        }}
                    />
                </div>

                <div className="absolute top-12 left-12">
                    <h3 className="text-white/50 text-xs uppercase tracking-[0.2em] mb-2">Configuration</h3>
                    <p className="text-white text-3xl font-serif">{selectedPaint.name}</p>
                </div>
            </div>

            {/* Controls */}
            <div className="w-full md:w-[400px] bg-white text-black p-12 flex flex-col justify-center z-10">
                <h2 className="font-serif text-4xl mb-2">Your Vision.</h2>
                <h2 className="font-serif text-4xl text-aston-green italic mb-12">Realized.</h2>

                <p className="text-sm uppercase tracking-widest text-titanium-grey mb-6">Select Paint</p>
                <div className="grid grid-cols-2 gap-4 mb-16">
                    {paints.map((paint) => (
                        <button
                            key={paint.name}
                            onClick={() => setSelectedPaint(paint)}
                            className={cn(
                                "flex items-center gap-4 p-2 border border-transparent hover:border-black/10 transition-all duration-300 rounded-lg group text-left",
                                selectedPaint.name === paint.name ? "bg-gray-100" : ""
                            )}
                        >
                            <span className="w-8 h-8 rounded-full shadow-inner border border-black/10" style={{ backgroundColor: paint.color }} />
                            <span className="text-sm font-medium text-black/80 group-hover:text-black">{paint.name}</span>
                        </button>
                    ))}
                </div>

                <button className="w-full py-4 border border-black text-black uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-colors duration-500">
                    Launch Full Configurator
                </button>
            </div>
        </section>
    );
}
