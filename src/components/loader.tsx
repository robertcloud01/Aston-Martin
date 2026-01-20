"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import CustomEase from "gsap/dist/CustomEase";

if (typeof window !== "undefined") {
    gsap.registerPlugin(CustomEase);
}

export default function Loader({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isHome = pathname === "/";
    const [loading, setLoading] = useState(isHome); // Only start loading if on home
    const containerRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // If not home, ensure loading is false and return
        if (!isHome) {
            setLoading(false);
            return;
        }

        const ctx = gsap.context(() => {
            // ... (rest of animation code)
            CustomEase.create("premium", "M0,0 C0.126,0.382 0.282,0.674 0.44,0.822 0.632,1.002 0.818,1.001 1,1");

            const tl = gsap.timeline({
                onComplete: () => {
                    gsap.to(containerRef.current, {
                        opacity: 0,
                        duration: 1.5,
                        ease: "expo.inOut",
                        onComplete: () => setLoading(false)
                    });
                }
            });

            // Initial States
            const wings = containerRef.current?.querySelectorAll(".logo-wings");
            wings?.forEach((wing) => {
                const length = (wing as SVGPathElement).getTotalLength();
                gsap.set(wing, {
                    strokeDasharray: length + 10,
                    strokeDashoffset: length + 10,
                    stroke: "#C7A14A",
                    strokeWidth: 1,
                    fillOpacity: 0,
                    filter: "drop-shadow(0 0 0px #C7A14A)"
                });
            });

            const texts = containerRef.current?.querySelectorAll(".logo-text");
            texts?.forEach((text) => {
                const length = (text as SVGPathElement).getTotalLength();
                gsap.set(text, {
                    strokeDasharray: length + 10,
                    strokeDashoffset: length + 10,
                    stroke: "#ffffff",
                    strokeWidth: 0.5,
                    fillOpacity: 0
                });
            });

            gsap.set(".laser-head", { opacity: 0, scale: 0 });
            gsap.set(gridRef.current, { opacity: 0, scale: 1.1 });

            // 1. Technical Initialization (Grid Flicker)
            tl.to(gridRef.current, {
                opacity: 0.15,
                scale: 1,
                duration: 2,
                ease: "power2.out"
            })
                .to(gridRef.current, {
                    opacity: 0.05,
                    duration: 0.1,
                    repeat: 3,
                    yoyo: true,
                    ease: "none"
                }, "-=1")

                // 2. Laser Draw Wings
                .to(".logo-wings", {
                    strokeDashoffset: 0,
                    duration: 3.5,
                    ease: "premium",
                }, "-=0.5")
                .to(".laser-head", {
                    opacity: 1,
                    scale: 1,
                    duration: 0.2
                }, "<")

                // 3. Technical Scan Line
                .to(".scan-line", {
                    top: "100%",
                    duration: 2,
                    ease: "none",
                    repeat: 0
                }, "-=3")

                // 4. Draw Text
                .to(".logo-text", {
                    strokeDashoffset: 0,
                    duration: 2.5,
                    ease: "power2.inOut",
                    stagger: 0.05
                }, "-=2")

                // 5. The "Fusion" Flash & Bloom
                .to(".logo-wings", {
                    stroke: "#fff",
                    filter: "drop-shadow(0 0 20px #fff)",
                    duration: 0.3
                }, "-=0.2")
                .to(".flash-overlay", {
                    opacity: 0.6,
                    duration: 0.2,
                    ease: "power4.in"
                })
                .to([".logo-wings", ".logo-text"], {
                    fill: "#ffffff",
                    fillOpacity: 1,
                    stroke: "#ffffff",
                    strokeWidth: 1.2,
                    duration: 0.5,
                    ease: "power2.out"
                })
                .to(".flash-overlay", {
                    opacity: 0,
                    duration: 1.2,
                    ease: "expo.out"
                })

                // 6. Finishing Shimmer & Exit Scale
                .to(".shimmer", {
                    xPercent: 200,
                    duration: 2,
                    ease: "power1.inOut"
                }, "-=0.8")
                .to(".svg-container", {
                    scale: 0.98,
                    opacity: 0.8,
                    duration: 1.5,
                    ease: "power2.inOut"
                }, "-=1");

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <>
            {loading && (
                <div
                    ref={containerRef}
                    className="fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center overflow-hidden"
                >
                    {/* Background Grid - Technical Blueprint */}
                    <div
                        ref={gridRef}
                        className="absolute inset-0 z-0 pointer-events-none opacity-0"
                        style={{
                            backgroundImage: `radial-gradient(circle at 1px 1px, #1a2a1a 1px, transparent 0)`,
                            backgroundSize: '40px 40px'
                        }}
                    />

                    {/* Scan Line */}
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-aston-green/20 z-10 scan-line" />

                    {/* Cinematic Grain/Noise */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-10 bg-[url('/noise.png')] mix-blend-overlay" />

                    {/* Flash Overlay */}
                    <div className="absolute inset-0 bg-white pointer-events-none flash-overlay mix-blend-screen opacity-0 z-[30]" />

                    <div className="svg-container relative z-20 w-full max-w-2xl h-auto aspect-[210/297] flex items-center justify-center filter drop-shadow-[0_0_30px_rgba(199,161,74,0.1)]">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 210 297"
                            className="w-full h-full overflow-visible"
                        >
                            <defs>
                                <linearGradient id="metal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#fff" />
                                    <stop offset="50%" stopColor="#d1d1d1" />
                                    <stop offset="100%" stopColor="#fff" />
                                </linearGradient>
                                <filter id="glow">
                                    <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                                    <feMerge>
                                        <feMergeNode in="coloredBlur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>

                            <g filter="url(#glow)">
                                <path
                                    className="logo-wings"
                                    fillRule="evenodd"
                                    d="M 118.1655,105.4771 H 97.307824 c 0.268018,-1.87385 -0.266882,-3.21167 -1.068663,-4.55062 C 94.90248,99.588664 93.029764,98.785747 90.62442,98.785747 H 9.8739064 c -1.33782,-0.268018 -1.87158,0.536035 -1.33782,1.873853 l 2.6733596,4.2826 c 0.26689,0.26688 0.53604,0.5349 1.33782,0.5349 h 1.6047 l 0.26688,1.07094 2.67336,4.01345 c 0.26802,0.53603 0.80178,0.80405 1.6047,0.53603 h 1.33668 l 2.1396,4.28147 c 0,0.26801 0.80178,0.53603 2.40648,1.0698 l 35.0274,9.63501 2.40648,4.28147 c 0.26802,0.80291 1.0698,1.60583 2.1396,1.87385 l 33.155814,8.56407 10.4277,-8.83209 10.42884,8.83209 33.15581,-8.56407 c 1.06866,-0.26802 1.87158,-1.07094 2.13846,-1.87385 l 2.40648,-4.28147 35.02854,-9.63501 c 1.60356,-0.5349 2.40648,-0.80292 2.40648,-1.0698 l 2.13846,-4.28147 h 1.33782 c 0.80064,0.26689 1.33554,0 1.60356,-0.53603 l 2.6745,-4.01345 0.26574,-1.07094 h 1.60356 c 0.80292,0 1.07094,-0.26802 1.33782,-0.5349 l 2.6745,-4.2826 c 0.5349,-1.337818 0,-2.141871 -1.33782,-1.873853 h -80.75165 c -2.67336,0 -4.54493,0.802917 -5.6136,2.140733 -0.80064,1.33895 -1.33781,2.67677 -1.06866,4.55062 z m -94.387614,10.7048 45.18822,-4.28259 m -28.87776,8.83321 27.00504,-6.15645 m -15.77556,9.36812 17.38026,-7.22625 m -9.09102,9.63501 11.49863,-7.22626 m -8.82413,12.04263 12.29928,-9.367 m -5.07984,11.77575 8.556115,-9.367 m -1.872716,10.97284 5.882759,-8.56407 m 0.801781,10.43905 3.743161,-8.5652 m 3.476279,10.43678 1.604698,-8.82981 m 5.614741,10.1699 v -8.56634 m 10.427706,0.26802 v -15.52232 m 83.96217,-0.26802 -45.45737,-4.28259 m 29.41152,8.83321 -27.53994,-6.15645 m 16.04358,9.36812 -17.64714,-7.49427 m 9.3579,9.90303 -11.49636,-7.22626 m 8.823,12.04263 -12.29928,-9.367 m 5.07984,11.77575 -8.82414,-9.63388 m 2.13846,11.23972 -6.1485,-8.56407 m -0.53717,10.43905 -3.74203,-8.5652 m -3.47514,10.43678 -1.60583,-8.82981 m -5.6136,10.70367 v -9.10125 m 78.61091,-20.60556 -50.53721,-2.40875 m -73.261924,11.50772 2.673365,-3.47855 m 0.533764,6.15532 4.27806,-6.42334 m -0.533764,9.10012 4.544943,-8.8321 m -0.266882,10.70595 4.546077,-10.70595 m 0.533764,13.11356 4.544942,-12.84668 m 1.604699,14.45252 2.941379,-14.7194 m 2.941377,15.79147 1.33668,-15.79147 m 39.84149,3.47855 -2.6745,-3.47855 m -0.5349,6.15532 -4.01004,-6.15532 m 0.26802,8.8321 -4.54721,-8.8321 m 0.26915,10.70595 -4.81296,-10.70595 m -0.26915,13.11356 -4.54494,-12.84668 m -1.60356,14.45252 -2.94138,-14.7194 m -2.94138,15.79147 -1.33781,-15.79147 m 90.1084,-11.24084 h -84.76054 m -99.467464,5.62042 50.2692,-2.40875 m -56.4177,-3.21167 H 97.30896"
                                />
                                <path
                                    className="logo-wings"
                                    fillRule="evenodd"
                                    d="m 56.665686,98.518865 c 4.27806,10.171045 10.9626,18.199075 20.053618,24.354395 9.359038,6.42334 19.785603,9.63615 31.016226,9.63615 11.22948,0 21.39029,-3.21281 30.7516,-9.36813 4.54494,-2.94366 8.28924,-6.69136 11.76211,-10.70594 3.47741,-4.01458 6.15078,-8.56407 8.29151,-13.649593"
                                />

                                {/* TEXT GEOMETRY (White stroke initially) */}
                                <path
                                    className="logo-text"
                                    fillRule="evenodd"
                                    d="m 41.691906,147.39233 6.15078,14.18449 h -2.1396 l -2.13846,-5.3524 h -5.07985 l -2.13959,5.3524 h -1.33668 l 6.14964,-14.18449 z m 1.6047,7.76116 -2.40762,-5.08666 -2.13846,5.08666 z m 12.5673,5.3524 c -0.80178,0.80292 -2.1396,1.33781 -3.47628,1.33781 l -1.87158,-0.26574 -1.33668,-1.07094 0.26801,-1.60583 h 0.26689 c 0.80178,1.33782 1.87158,2.14073 3.20826,2.14073 0.80178,0 1.33668,-0.26574 1.87158,-1.06866 0.5349,-0.5349 0.80178,-1.34009 0.80178,-2.14073 0,-0.80519 -0.26688,-1.34009 -0.80178,-1.87386 l -2.13846,-1.07093 c -1.0698,-0.26575 -1.87158,-0.80292 -2.1396,-1.06866 -0.80178,-0.80292 -1.06867,-1.60584 -1.06867,-2.40875 0,-1.34009 0.53377,-2.14301 1.33669,-2.94593 0.80291,-0.80291 1.60469,-1.06866 2.94138,-1.06866 1.33781,0 2.13959,0.26575 2.94137,1.06866 l -0.5349,1.60584 c -0.53489,-1.33782 -1.33668,-1.87158 -2.67336,-1.87158 -0.80178,0 -1.33668,0.26574 -1.60356,0.80291 -0.5349,0.26575 -0.80292,0.80292 -0.80292,1.60584 0,0.80292 0.26688,1.60583 0.80292,2.14073 l 2.40648,0.80292 c 0.80292,0.5349 1.6047,1.07093 2.1396,1.33782 0.5349,0.53717 0.80178,1.34008 0.80178,2.40875 a 4.4450034,4.4450034 0 0 1 -1.33895,3.20826 z m 13.1022,-12.31064 0.26688,0.80292 -4.27806,-0.26802 v 12.84667 h -1.87158 v -12.84667 l -4.54608,0.26802 0.26688,-0.80292 -0.26688,-0.53717 h 10.69572 z m 4.27692,11.24198 c 1.0698,1.06866 2.406479,1.60356 3.74316,1.60356 1.871581,0 3.476279,-0.80292 4.546078,-2.40875 0.802917,-1.33782 1.336681,-2.6745 1.068663,-4.01232 0,-1.87385 -0.266881,-3.47968 -1.068663,-4.55175 -1.069799,-1.33782 -2.40648,-2.14074 -4.279196,-2.14074 -1.87158,0 -3.209392,0.80292 -4.278062,2.14074 a 9.2522848,9.2522848 0 0 0 -1.33781,4.8175 c 0.002,1.87385 0.53717,3.47968 1.60583,4.55176 z m -3.74316,-4.81864 c 0,-2.14301 0.80292,-4.01459 2.13846,-5.35468 1.33782,-1.33781 3.2094,-1.87158 5.34786,-1.87158 2.139598,0 4.011179,0.5349 5.34786,1.60584 1.603562,1.33781 2.406479,2.94365 2.406479,5.3524 0,2.40875 -0.802917,4.01458 -2.139598,5.3524 -1.33668,1.33782 -3.208261,2.14073 -5.614741,2.14073 -2.13846,0 -4.01004,-0.53489 -5.34786,-1.87158 -1.33441,-1.34008 -2.13846,-3.2128 -2.13846,-5.35353 z m 29.947556,6.95823 H 98.644505 L 89.018586,150.604 h -0.266882 v 10.97282 H 87.68304 v -13.91874 h 0.801782 l 9.625919,10.43792 v -10.43792 h 1.336681 z m 10.694588,-13.9176 c 2.40648,4.55175 4.27919,8.02917 5.88503,10.70707 l 5.88276,-10.70707 h 0.26573 l 1.60357,13.91874 h -1.8693 l -1.06867,-10.43792 c -2.40648,4.54948 -4.27919,8.02917 -5.08211,10.1699 H 115.491 l -1.33554,-2.14073 -4.01232,-8.02917 -0.80064,10.43792 h -1.60584 l 2.1396,-13.91874 z m 27.0073,13.9176 h -1.06866 l -2.14073,-5.3524 h -5.34786 l -1.87158,5.3524 h -1.60357 l 6.41653,-14.18449 h 0.53717 l 5.88048,14.18449 z m -3.74429,-6.42333 -2.13847,-5.08666 -2.14073,5.08666 z m 8.55839,-6.69136 v 5.62042 l 2.67336,-0.26574 c 0.80065,-0.26802 1.33782,-0.53718 1.87158,-0.80292 l 0.80292,-1.87385 c 0,-1.60584 -0.80292,-2.40875 -2.40648,-2.67677 h -2.94138 z m 2.67222,-0.80291 c 2.94138,0 4.2792,1.07093 4.2792,3.21166 0,1.07094 -0.5349,1.87386 -1.33782,2.67677 -0.80064,0.5349 -1.60356,0.80292 -2.67336,1.07094 l 5.34559,6.95823 h -2.13846 l -5.34786,-6.69249 h -0.80065 v 6.69249 h -1.60583 v -13.91874 h 4.27919 z m 10.16082,13.9176 v -12.84667 l -4.27919,0.26802 v -1.34009 h 10.16082 v 1.34009 l -4.01005,-0.26802 v 12.84667 z m 10.16196,-13.9176 v 13.91874 h -1.87158 v -13.91874 z m 15.77442,13.9176 h -0.80292 L 170.30513,150.604 h -0.26802 v 10.97282 h -1.06866 v -13.91874 h 0.5349 l 9.8928,10.43792 v -10.43792 h 1.33782 v 13.91874 z"
                                />
                            </g>
                        </svg>

                        {/* Shimmer Overlay */}
                        <div className="absolute inset-0 pointer-events-none shimmer -translate-x-full">
                            <div className="w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12" />
                        </div>
                    </div>
                </div>
            )}
            {children}
        </>
    );
}
