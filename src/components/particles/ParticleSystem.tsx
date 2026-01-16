import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useParticlePhysics } from './useParticlePhysics';
import { particleVertexShader, particleFragmentShader } from './ParticleShader';
import gsap from 'gsap';

interface ParticleSystemProps {
    count: number;
    isFirstVisit: boolean;
}

export function ParticleSystem({ count, isFirstVisit }: ParticleSystemProps) {
    const pointsRef = useRef<THREE.Points>(null);
    const mouseRef = useRef(new THREE.Vector3(0, 0, 100));
    const timeRef = useRef(0);
    const physicsEnabledRef = useRef(!isFirstVisit);

    const { particles, updatePhysics } = useParticlePhysics(count, isFirstVisit);

    // Create geometry and material
    const { geometry, material } = useMemo(() => {
        const geo = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            positions[i * 3] = 0;
            positions[i * 3 + 1] = 0;
            positions[i * 3 + 2] = 0;

            // 80% yellow, 20% white
            const isWhite = Math.random() < 0.2;
            colors[i * 3] = isWhite ? 1 : 0.988;     // R
            colors[i * 3 + 1] = isWhite ? 1 : 0.827; // G
            colors[i * 3 + 2] = isWhite ? 1 : 0.302; // B
        }

        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const mat = new THREE.ShaderMaterial({
            vertexShader: particleVertexShader,
            fragmentShader: particleFragmentShader,
            uniforms: {
                uColor: { value: new THREE.Color(0xFCD34D) },
                uTime: { value: 0 }
            },
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            vertexColors: true
        });

        return { geometry: geo, material: mat };
    }, [count]);

    // First-visit initialization animation
    useEffect(() => {
        if (!isFirstVisit || !pointsRef.current) {
            physicsEnabledRef.current = true;
            return;
        }

        // Animate opacity from 0 to 1
        const startOpacity = { value: 0 };
        gsap.to(startOpacity, {
            value: 1,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => {
                if (material.uniforms.uOpacity) {
                    material.uniforms.uOpacity.value = startOpacity.value;
                }
            }
        });

        // Enable physics after animation
        setTimeout(() => {
            physicsEnabledRef.current = true;
        }, 2000);
    }, [isFirstVisit, material]);

    // Mouse tracking
    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            const x = (event.clientX / window.innerWidth) * 2 - 1;
            const y = -(event.clientY / window.innerHeight) * 2 + 1;
            mouseRef.current.set(x * 200, y * 150, 100);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    useFrame((state, delta) => {
        if (!pointsRef.current) return;

        timeRef.current += delta;
        material.uniforms.uTime.value = timeRef.current;

        // Update physics if enabled
        if (physicsEnabledRef.current) {
            updatePhysics(timeRef.current, delta, mouseRef.current);

            // Update positions
            const positions = geometry.attributes.position.array as Float32Array;
            particles.forEach((particle, i) => {
                positions[i * 3] = particle.position.x;
                positions[i * 3 + 1] = particle.position.y;
                positions[i * 3 + 2] = particle.position.z;
            });

            geometry.attributes.position.needsUpdate = true;
        }

        // Breathing pulse
        const breathingFrequency = 0.5;
        const breathingAmplitude = 0.05;
        const scale = 1 + Math.sin(timeRef.current * breathingFrequency * Math.PI * 2) * breathingAmplitude;
        pointsRef.current.scale.set(scale, scale, scale);

        // Camera rotation
        state.camera.rotation.y += 0.05 * delta;
    });

    return (
        <points ref={pointsRef}>
            <primitive object={geometry} attach="geometry" />
            <primitive object={material} attach="material" />
        </points>
    );
}
