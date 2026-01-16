import React from 'react';

// Common types for logo props
interface LogoProps {
    className?: string;
    animate?: boolean;
}

// 1. Vertical Stacked Logo (Icon top, Text bottom) - Good for centered layouts/mobile drawers
// 1. Vertical Stacked Logo (Icon top, Text bottom) - Good for centered layouts/mobile drawers
import { Logo } from './Logo';

export function LogoVertical({ className = "h-32 w-auto", animate = false }: LogoProps) {
    return (
        <div className={`flex flex-col items-center gap-4 ${className}`}>
            <Logo className={`h-20 w-20 text-brand-yellow ${animate ? 'animate-pulse' : ''}`} />
            <div className="flex flex-col items-center">
                <span className="text-2xl font-bold text-white tracking-tight">Cloud<span className="text-brand-yellow">Core</span>Ops</span>
                <span className="text-xs text-brand-grey uppercase tracking-widest mt-1">Enterprise AI Platform</span>
            </div>
        </div>
    );
}

// 2. Monochrome/Solid Logo - Good for partner footers or print-friendly views
export function LogoMonochrome({ className = "h-8 w-auto", color = "currentColor" }: LogoProps & { color?: string }) {
    return (
        <div className={`flex items-center gap-2 ${className}`} style={{ color }}>
            <Logo className="h-full w-auto aspect-square text-current" />
            <span className="font-bold tracking-tight">CloudCoreOps</span>
        </div>
    );
}

// 3. "Powered By" Badge - Subtle attribution for embedded tools
export function LogoBadge({ className = "", animate = false }: LogoProps) {
    return (
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-charcoal border border-brand-grey/20 ${className}`}>
            <span className="text-[10px] text-brand-grey uppercase">Powered by</span>
            <Logo className="h-4 w-4 text-brand-yellow" />
            <span className="text-xs font-bold text-white">CCOPS</span>
        </div>
    );
}
