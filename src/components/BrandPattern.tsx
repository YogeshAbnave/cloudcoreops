
import React from 'react';

interface BrandPatternProps {
    className?: string;
    opacity?: number;
}

export function BrandPattern({ className = "absolute inset-0", opacity = 0.05 }: BrandPatternProps) {
    return (
        <div className={`pointer-events-none overflow-hidden ${className}`}>
            <svg
                width="100%"
                height="100%"
                className="absolute inset-0 h-full w-full"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    {/* The Neural Grid Pattern Definition */}
                    <pattern
                        id="neural-grid"
                        x="0"
                        y="0"
                        width="60"
                        height="104" // Hexagon height approx
                        patternUnits="userSpaceOnUse"
                    >
                        {/* Hexagon Path - tiling logic */}
                        {/* A single hex node and connections to neighbors */}
                        <g fill="none" stroke="currentColor" strokeWidth="1" className="text-brand-yellow">
                            {/* Main vertical line */}
                            <path d="M30 0 V20" />
                            {/* Hexagon Top Half */}
                            <path d="M30 20 L55 35 V65 L30 80 L5 65 V35 L30 20 Z" />
                            {/* Connection to bottom */}
                            <path d="M30 80 V104" />
                        </g>

                        {/* Intersecting dots for "tech" feel */}
                        <circle cx="30" cy="20" r="1.5" fill="currentColor" className="text-brand-yellow" />
                        <circle cx="30" cy="80" r="1.5" fill="currentColor" className="text-brand-yellow" />
                        <circle cx="5" cy="35" r="1" fill="currentColor" className="text-brand-yellow opacity-50" />
                        <circle cx="55" cy="35" r="1" fill="currentColor" className="text-brand-yellow opacity-50" />
                    </pattern>

                    <mask id="fade-mask">
                        <linearGradient id="fade-grad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="white" stopOpacity="1" />
                            <stop offset="100%" stopColor="white" stopOpacity="0" />
                        </linearGradient>
                        <rect width="100%" height="100%" fill="url(#fade-grad)" />
                    </mask>
                </defs>

                {/* Fill with pattern using opacity for subtlety */}
                <rect width="100%" height="100%" fill="url(#neural-grid)" style={{ opacity }} mask="url(#fade-mask)" />

            </svg>
        </div>
    );
}
