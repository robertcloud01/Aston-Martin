"use client";

import { useEffect, useRef, useState } from "react";

interface CinematicVideoProps {
    videoId: string;
    title: string;
}

export default function CinematicVideo({ videoId, title }: CinematicVideoProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setIsPlaying(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.4 } // Start when 40% visible
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section className="container mx-auto px-4 py-12 md:py-24">
            <div 
                ref={containerRef}
                className="relative w-full aspect-video rounded-sm overflow-hidden bg-piano-black"
            >
                {isPlaying ? (
                    <iframe
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=1&rel=0&modestbranding=1&theme=dark`}
                        title={title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/5">
                        <span className="text-titanium-grey text-sm tracking-widest uppercase animate-pulse">
                            Loading Experience...
                        </span>
                    </div>
                )}
            </div>
            <p className="text-center text-titanium-grey mt-4 text-xs tracking-widest uppercase opacity-60">
                Cinematic Experience
            </p>
        </section>
    );
}
