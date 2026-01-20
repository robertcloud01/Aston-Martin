"use client";

import { useEffect, useState } from "react";

interface AstonMartinLogoProps {
    className?: string;
}

export default function AstonMartinLogo({ className }: AstonMartinLogoProps) {
    const [svgContent, setSvgContent] = useState<string>("");

    useEffect(() => {
        fetch("/aston-martin-seeklogo.svg")
            .then((res) => res.text())
            .then((data) => {
                // Parse the SVG string
                const parser = new DOMParser();
                const doc = parser.parseFromString(data, "image/svg+xml");
                const svg = doc.querySelector("svg");

                if (svg) {
                    // Remove fixed width/height to allow scaling via CSS
                    svg.removeAttribute("width");
                    svg.removeAttribute("height");
                    svg.setAttribute("width", "100%");
                    svg.setAttribute("height", "100%");
                    
                    // Find all paths
                    const paths = svg.querySelectorAll("path");
                    paths.forEach((path) => {
                        // The SVG contains multiple paths.
                        // The bottom text "ASTON MARTIN" is usually a separate path (or paths) at the end of the file.
                        // In the provided SVG structure, the text is black by default (no fill or fill="#000").
                        
                        // Heuristic: The text path is likely one of the paths that is NOT part of the wings complex shape.
                        // However, checking the SVG source, the text "ASTON MARTIN" at the bottom is a path with no fill (default black).
                        
                        // Let's try to target paths that are black (default) and turn them white IF they are the text.
                        // But wait, the wing lines are also black!
                        
                        // We need to differentiate.
                        // The text "ASTON MARTIN" at the bottom is physically located below the wings.
                        // We can check the 'd' attribute or bounding box if we were rendering, but here we are parsing text.
                        
                        // Looking at the raw SVG provided earlier:
                        // The last path `d="M62.708 145.131..."` corresponds to the text letters (A, S, T, O, N...).
                        // The wings are defined earlier.
                        
                        // Simple approach: The text is black. The wing lines are black.
                        // If we turn ALL black to white -> Wing lines disappear into white wings.
                        // BUT... the wings themselves (the white background part) is a path with fill="#FFF".
                        
                        // Wait, looking at the SVG structure:
                        // Path 1 (Wings Outline/Detail): fill not set (black).
                        // Path 2 (Wings Background): fill="#FFF".
                        // Path ... (Green Box): fill="url(#a)".
                        // Path ... (Text inside Green Box): fill="#FFF".
                        // Path (Bottom Text): fill not set (black).
                        
                        // The user wants ONLY the bottom text "ASTON MARTIN" to be white.
                        // The wing lines must remain black.
                        
                        // Since we can't easily identify which path is which without IDs, 
                        // and we know the bottom text is black, we have a dilemma.
                        
                        // However, the bottom text is usually the last path in the file or has a specific distinct shape.
                        // Let's look at the SVG data again.
                        // The bottom text path starts with "M62.708 145.131".
                        
                        const d = path.getAttribute("d");
                        if (d && d.startsWith("M62.708 145.131")) {
                             path.setAttribute("fill", "#ffffff");
                        }
                    });

                    setSvgContent(svg.outerHTML);
                }
            })
            .catch((err) => console.error("Error loading logo:", err));
    }, []);

    if (!svgContent) return null;

    return (
        <div 
            className={className} 
            dangerouslySetInnerHTML={{ __html: svgContent }} 
        />
    );
}
