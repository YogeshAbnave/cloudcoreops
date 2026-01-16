import { useRef, useEffect, useMemo } from 'react';
import { Vector3 } from 'three';
import { createNoise3D } from 'simplex-noise';

interface Particle {
    position: Vector3;
    velocity: Vector3;
    baseOpacity: number;
    color: number;
}

function gaussianRandom(mean: number, stdDev: number): number {
    const u1 = Math.random();
    const u2 = Math.random();
    const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    return z0 * stdDev + mean;
}

export function useParticlePhysics(particleCount: number, isFirstVisit: boolean) {
    const particlesRef = useRef<Particle[]>([]);
    const noise3D = useMemo(() => createNoise3D(), []);

    useEffect(() => {
        // Initialize particles with spherical Gaussian distribution
        particlesRef.current = Array.from({ length: particleCount }, () => {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = Math.abs(gaussianRandom(100, 50));

            return {
                position: new Vector3(
                    r * Math.sin(phi) * Math.cos(theta),
                    r * Math.sin(phi) * Math.sin(theta),
                    r * Math.cos(phi)
                ),
                velocity: new Vector3(0, 0, 0),
                baseOpacity: 0.6 + Math.random() * 0.4,
                color: Math.random() < 0.2 ? 0xFFFFFF : 0xFCD34D
            };
        });
    }, [particleCount]);

    const updatePhysics = (time: number, delta: number, mousePos: Vector3) => {
        particlesRef.current.forEach(particle => {
            // Curl noise motion (divergence-free flow)
            const noiseScale = 0.002;
            const timeScale = 0.0003;
            const speed = 0.5;

            const nx = noise3D(
                particle.position.x * noiseScale,
                particle.position.y * noiseScale,
                particle.position.z * noiseScale + time * timeScale
            );

            const ny = noise3D(
                particle.position.x * noiseScale + 100,
                particle.position.y * noiseScale,
                particle.position.z * noiseScale + time * timeScale
            );

            const nz = noise3D(
                particle.position.x * noiseScale,
                particle.position.y * noiseScale + 100,
                particle.position.z * noiseScale + time * timeScale
            );

            // Curl operation (∇ × F)
            particle.velocity.set(
                (nz - ny) * speed,
                (nx - nz) * speed,
                (ny - nx) * speed
            );

            // Center attraction (gravity well)
            const distFromCenter = particle.position.length();
            if (distFromCenter > 250) {
                const attraction = particle.position.clone().normalize().multiplyScalar(-0.01);
                particle.velocity.add(attraction);
            }

            // Mouse attraction (attention mechanism)
            const distToMouse = particle.position.distanceTo(mousePos);
            if (distToMouse < 150) {
                const strength = (1 - distToMouse / 150) * 0.02;
                const direction = mousePos.clone().sub(particle.position).normalize();
                particle.velocity.add(direction.multiplyScalar(strength));
            }

            // Velocity damping
            particle.velocity.multiplyScalar(0.98);

            // Update position
            particle.position.add(particle.velocity.clone().multiplyScalar(delta));
        });
    };

    return { particles: particlesRef.current, updatePhysics };
}
