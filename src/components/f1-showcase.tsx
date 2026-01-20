"use client";

import { Canvas } from "@react-three/fiber";
import { useGLTF, Stage, OrbitControls, Environment, PerspectiveCamera, ContactShadows } from "@react-three/drei";
import { Suspense, useState, useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";

function F1Model({ onHover }: { onHover: (hovered: boolean) => void }) {
    const { scene } = useGLTF("/cars/aston_martin_f1_amr23_2023.glb");
    
    return <primitive 
        object={scene} 
        onPointerOver={() => onHover(true)}
        onPointerOut={() => onHover(false)}
        scale={1}
    />;
}

export default function F1Showcase() {
    const [hovered, setHovered] = useState(false);
    const overlayRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (hovered) {
            // Animate IN
            const tl = gsap.timeline();
            
            // 1. Line grows
            tl.to(lineRef.current, {
                width: "150px",
                duration: 0.5,
                ease: "power2.out"
            })
            // 2. Content appears
            .fromTo(contentRef.current, 
                { opacity: 0, x: -20 },
                { opacity: 1, x: 0, duration: 0.5 },
                "-=0.2"
            );
        } else {
            // Animate OUT
            gsap.to(contentRef.current, {
                opacity: 0,
                x: -20,
                duration: 0.3
            });
            gsap.to(lineRef.current, {
                width: "0px",
                duration: 0.3,
                delay: 0.1
            });
        }
    }, [hovered]);

    return (
        <section className="relative h-[80vh] md:h-screen w-full bg-[#050505] overflow-hidden">
             {/* Text Content */}
            <div className="absolute top-12 left-4 md:top-24 md:left-24 z-10 pointer-events-none max-w-xl">
                <span className="block text-aston-green uppercase tracking-[0.2em] text-xs md:text-sm font-bold mb-2 md:mb-4">
                    Track to Road
                </span>
                <h2 className="font-serif text-5xl md:text-8xl text-white mb-6 leading-none">
                    AMR23
                </h2>
                <p className="text-titanium-grey text-base md:text-xl font-light leading-relaxed">
                    The pinnacle of motorsport engineering. The AMR23 brings Formula 1™ technology directly to our road cars, defining a new era of performance.
                </p>
            </div>

            {/* Lance Stroll Overlay */}
            <div 
                ref={overlayRef}
                className="absolute top-1/2 left-1/2 md:left-[60%] -translate-y-1/2 z-30 flex items-center pointer-events-none"
            >
                {/* Connection Line */}
                <div 
                    ref={lineRef} 
                    className="h-[1px] bg-aston-green w-0 shadow-[0_0_10px_#bdff00]"
                />
                
                {/* Pilot Info */}
                <div ref={contentRef} className="flex flex-col md:flex-row items-center gap-4 bg-black/80 backdrop-blur-md p-4 border border-white/10 rounded-r-lg opacity-0">
                    <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-aston-green">
                        <Image 
                            src="/piloto-Stroll-.png" 
                            alt="Lance Stroll" 
                            fill 
                            className="object-cover"
                        />
                    </div>
                    <div className="text-left">
                        <span className="block text-aston-green text-xs font-bold uppercase tracking-widest mb-1">F1 Driver</span>
                        <h3 className="text-2xl font-serif text-white leading-none mb-1">Lance Stroll</h3>
                        <p className="text-white/50 text-xs">Aston Martin Aramco Cognizant</p>
                    </div>
                </div>
            </div>

            <div className="w-full h-full absolute inset-0 cursor-move">
                <Canvas shadows dpr={[1, 2]} camera={{ position: [4, 2, 5], fov: 45 }}>
                    <Suspense fallback={null}>
                         <Stage environment="city" intensity={0.5} adjustCamera={1.2}>
                            <F1Model onHover={setHovered} />
                         </Stage>
                         
                         {/* Custom Lighting for Dramatic Effect */}
                         <ambientLight intensity={0.2} />
                         <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                         <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00665e" /> {/* Aston Green tint */}
                         
                         <ContactShadows resolution={1024} scale={10} blur={1} opacity={0.5} far={10} color="#000000" />
                    </Suspense>
                    <OrbitControls 
                        autoRotate={!hovered} // Stop rotation when hovering
                        autoRotateSpeed={0.8} 
                        enableZoom={false} 
                        maxPolarAngle={Math.PI / 2} 
                        minPolarAngle={Math.PI / 3}
                    />
                </Canvas>
            </div>
            
            {/* Overlay Gradient for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent pointer-events-none w-1/2" />
            
            {/* Background Texture */}
             <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.05] pointer-events-none mix-blend-overlay" />
        </section>
    );
}
