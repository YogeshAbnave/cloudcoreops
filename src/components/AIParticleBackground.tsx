import { useEffect, useRef, useMemo } from 'react';
import { ThreeParticleEngine } from './particles/ThreeParticleEngine';
import { useFirstVisit } from '../hooks/useFirstVisit';

export function AIParticleBackground() {
    const containerRef = useRef<HTMLDivElement>(null);
    const engineRef = useRef<ThreeParticleEngine | null>(null);
    const [isFirstVisit] = useFirstVisit();

    // Adaptive particle count based on viewport
    const particleCount = useMemo(() => {
        if (typeof window === 'undefined') return 800;
        const width = window.innerWidth;
        if (width >= 1024) return 2500;
        if (width >= 768) return 1500;
        return 800;
    }, []);

    // Respect reduced motion preference
    const prefersReducedMotion = useMemo(() => {
        if (typeof window === 'undefined') return false;
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }, []);

    useEffect(() => {
        if (prefersReducedMotion || !containerRef.current) {
            return;
        }

        // Initialize particle engine
        try {
            engineRef.current = new ThreeParticleEngine(
                containerRef.current,
                particleCount,
                isFirstVisit
            );
        } catch (error) {
            console.error('Failed to initialize particle engine:', error);
        }

        // Cleanup on unmount
        return () => {
            if (engineRef.current) {
                engineRef.current.destroy();
                engineRef.current = null;
            }
        };
    }, [particleCount, isFirstVisit, prefersReducedMotion]);

    if (prefersReducedMotion) {
        return null;
    }

    return (
        <div
            ref={containerRef}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0,
                pointerEvents: 'none'
            }}
        />
    );
}
