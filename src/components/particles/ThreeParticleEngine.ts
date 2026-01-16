import * as THREE from 'three';
import { createNoise3D } from 'simplex-noise';
import { particleVertexShader, particleFragmentShader } from './ParticleShader';

export class ThreeParticleEngine {
    private scene: THREE.Scene;
    private camera: THREE.PerspectiveCamera;
    private renderer: THREE.WebGLRenderer;
    private particles!: THREE.Points;
    private particleCount: number;
    private positions: Float32Array;
    private velocities: Float32Array;
    private colors: Float32Array;
    private noise3D: ReturnType<typeof createNoise3D>;
    private mouse: THREE.Vector2;
    private mouseInfluence: THREE.Vector3;
    private time: number;
    private animationId: number | null;
    private isFirstVisit: boolean;
    private container: HTMLElement;
    private seed: number = 12345; // Seeded RNG for deterministic initialization

    constructor(container: HTMLElement, particleCount: number, isFirstVisit: boolean = false) {
        this.container = container;
        this.particleCount = particleCount;
        this.isFirstVisit = isFirstVisit;
        this.time = 0;
        this.animationId = null;
        this.mouse = new THREE.Vector2(0, 0);
        this.mouseInfluence = new THREE.Vector3(0, 0, 100);
        this.noise3D = createNoise3D();

        // Initialize Three.js scene
        this.scene = new THREE.Scene();

        // Setup camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            container.clientWidth / container.clientHeight,
            0.1,
            1000
        );
        this.camera.position.z = 300;

        // Setup renderer
        this.renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: false,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(container.clientWidth, container.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(this.renderer.domElement);

        // Initialize particle system
        this.positions = new Float32Array(particleCount * 3);
        this.velocities = new Float32Array(particleCount * 3);
        this.colors = new Float32Array(particleCount * 3);

        this.initializeParticles();
        this.createParticleSystem();
        this.setupEventListeners();

        // Start animation
        this.animate();
    }

    private initializeParticles(): void {
        this.seed = 12345; // Reset seed for consistency

        for (let i = 0; i < this.particleCount; i++) {
            // Fibonacci sphere distribution for structured placement
            const fibIndex = i / this.particleCount;
            const fibTheta = fibIndex * Math.PI * (3.0 - Math.sqrt(5.0)); // Golden angle
            const fibY = 1 - (fibIndex * 2); // -1 to 1
            const fibRadius = Math.sqrt(1 - fibY * fibY);

            const theta = this.seededRandom() * Math.PI * 2;
            const phi = Math.acos(2 * this.seededRandom() - 1);
            const r = this.gaussianRandom(120, 40); // Tighter cluster

            // Blend Fibonacci (70%) and random (30%) for structured randomness
            const blend = 0.7;
            this.positions[i * 3] = r * (blend * fibRadius * Math.cos(fibTheta) + (1 - blend) * Math.sin(phi) * Math.cos(theta));
            this.positions[i * 3 + 1] = r * (blend * fibY + (1 - blend) * Math.sin(phi) * Math.sin(theta));
            this.positions[i * 3 + 2] = r * (blend * fibRadius * Math.sin(fibTheta) + (1 - blend) * Math.cos(phi));

            // Initial velocities
            this.velocities[i * 3] = 0;
            this.velocities[i * 3 + 1] = 0;
            this.velocities[i * 3 + 2] = 0;

            // Depth-based color assignment for visual hierarchy
            const z = this.positions[i * 3 + 2];
            const depthNorm = (z + 200) / 400; // Normalize to 0-1

            let r_color, g_color, b_color;
            if (depthNorm > 0.7) {
                // Front layer: bright Electric Cyan particles
                const isBright = this.seededRandom() < 0.3;
                // Electric Cyan (#22D3EE) = rgb(34, 211, 238) = (0.133, 0.827, 0.933)
                r_color = isBright ? 1.0 : 0.133;
                g_color = isBright ? 1.0 : 0.827;
                b_color = isBright ? 1.0 : 0.933;
            } else if (depthNorm > 0.4) {
                // Mid layer: Electric Cyan
                r_color = 0.133;
                g_color = 0.827;
                b_color = 0.933;
            } else {
                // Back layer: Neon Blue (#38BDF8) = rgb(56, 189, 248) = (0.220, 0.741, 0.973)
                const isDim = this.seededRandom() < 0.5;
                r_color = isDim ? 0.180 : 0.220;
                g_color = isDim ? 0.700 : 0.741;
                b_color = isDim ? 0.900 : 0.973;
            }

            this.colors[i * 3] = r_color;
            this.colors[i * 3 + 1] = g_color;
            this.colors[i * 3 + 2] = b_color;
        }
    }

    private createParticleSystem(): void {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));

        // Use ShaderMaterial for Antigravity-level sharp rendering
        const material = new THREE.ShaderMaterial({
            vertexShader: particleVertexShader,
            fragmentShader: particleFragmentShader,
            uniforms: {
                uColor: { value: new THREE.Color(0x22D3EE) },
                uTime: { value: 0 },
                uSharpness: { value: 0.85 }, // 0.85 = crisp but not aliased
                uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) }
            },
            transparent: true,
            blending: THREE.AdditiveBlending, // Keep for glow overlap
            depthWrite: false,
            depthTest: true, // Enable for proper Z-sorting
            vertexColors: true
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);

        console.log('✓ Antigravity-level particle system initialized with', this.particleCount, 'particles');
    }

    private setupEventListeners(): void {
        // Mouse movement
        const handleMouseMove = (event: MouseEvent) => {
            const rect = this.container.getBoundingClientRect();
            this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

            this.mouseInfluence.x = this.mouse.x * 200;
            this.mouseInfluence.y = this.mouse.y * 150;
        };

        // Window resize
        const handleResize = () => {
            const width = this.container.clientWidth;
            const height = this.container.clientHeight;

            this.camera.aspect = width / height;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(width, height);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', handleResize);

        // Store for cleanup
        (this.container as any)._particleListeners = {
            mousemove: handleMouseMove,
            resize: handleResize
        };
    }

    private seededRandom(): number {
        // Linear congruential generator (LCG) for deterministic randomness
        this.seed = (this.seed * 1664525 + 1013904223) % 4294967296;
        return this.seed / 4294967296;
    }

    private gaussianRandom(mean: number, stdDev: number): number {
        const u1 = this.seededRandom();
        const u2 = this.seededRandom();
        const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        return Math.abs(z0 * stdDev + mean);
    }

    private updatePhysics(delta: number): void {
        const time = this.time;

        for (let i = 0; i < this.particleCount; i++) {
            const i3 = i * 3;
            const x = this.positions[i3];
            const y = this.positions[i3 + 1];
            const z = this.positions[i3 + 2];

            // === FIELD 1: CURL NOISE (BASE FLOW) ===
            const noiseScale = 0.0015; // Slightly finer than before
            const timeScale = 0.0002;

            const nx = this.noise3D(x * noiseScale, y * noiseScale, z * noiseScale + time * timeScale);
            const ny = this.noise3D(x * noiseScale + 100, y * noiseScale, z * noiseScale + time * timeScale);
            const nz = this.noise3D(x * noiseScale, y * noiseScale + 100, z * noiseScale + time * timeScale);

            let vx = (nz - ny) * 0.3; // Reduced from 0.5 for subtlety
            let vy = (nx - nz) * 0.3;
            let vz = (ny - nx) * 0.3;

            // === FIELD 2: HARMONIC OSCILLATION (STRUCTURE) ===
            // Creates visible bands and flow patterns
            const harmonicAmp = 0.15;

            // Horizontal wave (Y-axis modulation)
            const wavePhaseY = x * 0.01 + time * 0.5;
            vy += Math.sin(wavePhaseY) * harmonicAmp;

            // Vertical wave (X-axis modulation)
            const wavePhaseX = y * 0.01 + time * 0.3;
            vx += Math.cos(wavePhaseX) * harmonicAmp;

            // Depth wave (creates Z-layering motion)
            const wavePhaseZ = (x * x + y * y) * 0.00005 + time * 0.4;
            vz += Math.sin(wavePhaseZ) * 0.1;

            // === FIELD 3: ORBITAL DRIFT (GLOBAL ROTATION) ===
            // Particles orbit around Y-axis at different rates based on radius
            const radius2D = Math.sqrt(x * x + z * z);
            const orbitalSpeed = 0.02 * (1.0 + radius2D * 0.001); // Faster at edges

            // Tangential velocity for circular motion
            const angle = Math.atan2(z, x);
            vx += -Math.sin(angle) * orbitalSpeed * radius2D * 0.01;
            vz += Math.cos(angle) * orbitalSpeed * radius2D * 0.01;

            // === FIELD 4: ATTRACTOR POINTS (EMERGENT CLUSTERING) ===
            // Create 3 invisible attractor points that drift over time
            const attractors = [
                {
                    x: Math.sin(time * 0.1) * 100,
                    y: Math.cos(time * 0.15) * 80,
                    z: Math.sin(time * 0.12) * 60,
                    s: 0.008
                },
                {
                    x: Math.cos(time * 0.13) * 120,
                    y: Math.sin(time * 0.11) * 90,
                    z: Math.cos(time * 0.09) * 70,
                    s: 0.006
                },
                {
                    x: Math.sin(time * 0.08) * 80,
                    y: Math.cos(time * 0.14) * 100,
                    z: Math.sin(time * 0.1) * 50,
                    s: 0.007
                }
            ];

            attractors.forEach(att => {
                const dx = att.x - x;
                const dy = att.y - y;
                const dz = att.z - z;
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (dist > 0 && dist < 200) {
                    const force = att.s * (1.0 - dist / 200);
                    vx += (dx / dist) * force;
                    vy += (dy / dist) * force;
                    vz += (dz / dist) * force;
                }
            });

            // === FIELD 5: CENTER GRAVITY WELL (CONTAINMENT) ===
            const distFromCenter = Math.sqrt(x * x + y * y + z * z);
            if (distFromCenter > 220) { // Tighter boundary
                const pullStrength = (distFromCenter - 220) * 0.0008;
                vx -= (x / distFromCenter) * pullStrength;
                vy -= (y / distFromCenter) * pullStrength;
                vz -= (z / distFromCenter) * pullStrength;
            }

            // === FIELD 6: MOUSE INTERACTION (ATTENTION MECHANISM) ===
            const dx = this.mouseInfluence.x - x;
            const dy = this.mouseInfluence.y - y;
            const dz = this.mouseInfluence.z - z;
            const distToMouse = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (distToMouse < 120) { // Reduced radius for precision
                const strength = Math.pow(1.0 - distToMouse / 120, 2) * 0.025;
                vx += (dx / distToMouse) * strength;
                vy += (dy / distToMouse) * strength;
                vz += (dz / distToMouse) * strength;
            }

            // === VELOCITY INTEGRATION ===
            this.velocities[i3] = vx;
            this.velocities[i3 + 1] = vy;
            this.velocities[i3 + 2] = vz;

            // === DAMPING (ENERGY CONSERVATION) ===
            this.velocities[i3] *= 0.96; // Stronger damping for stability
            this.velocities[i3 + 1] *= 0.96;
            this.velocities[i3 + 2] *= 0.96;

            // === POSITION UPDATE ===
            this.positions[i3] += this.velocities[i3] * delta * 60; // Normalize to 60fps
            this.positions[i3 + 1] += this.velocities[i3 + 1] * delta * 60;
            this.positions[i3 + 2] += this.velocities[i3 + 2] * delta * 60;
        }

        // Mark geometry for GPU update
        const positionAttribute = this.particles.geometry.getAttribute('position');
        (positionAttribute as THREE.BufferAttribute).needsUpdate = true;
    }

    private updateCamera(delta: number): void {
        const time = this.time;

        // === ORBITAL DRIFT (SLOW, ELEGANT) ===
        // Y-axis: primary rotation
        this.camera.rotation.y = Math.sin(time * 0.05) * 0.15; // ±8.6 degrees

        // X-axis: subtle tilt (breathing motion)
        this.camera.rotation.x = Math.sin(time * 0.08) * 0.05; // ±2.9 degrees

        // Z-axis: micro-roll (adds organic feel)
        this.camera.rotation.z = Math.sin(time * 0.06) * 0.02; // ±1.1 degrees

        // === POSITION DRIFT (PARALLAX) ===
        // Camera moves in Lissajous curve (figure-8 pattern)
        const driftX = Math.sin(time * 0.03) * 15;
        const driftY = Math.cos(time * 0.04) * 10;

        // === MOUSE PARALLAX (SUBTLE) ===
        // Camera follows mouse with heavy damping
        const targetX = this.mouse.x * 20 + driftX;
        const targetY = this.mouse.y * 15 + driftY;

        this.camera.position.x += (targetX - this.camera.position.x) * 0.02;
        this.camera.position.y += (targetY - this.camera.position.y) * 0.02;
    }

    private animate = (): void => {
        this.animationId = requestAnimationFrame(this.animate);

        const delta = 0.016; // ~60fps
        this.time += delta;

        // Update shader time uniform
        const material = this.particles.material as THREE.ShaderMaterial;
        if (material.uniforms && material.uniforms.uTime) {
            material.uniforms.uTime.value = this.time;
        }

        // Update physics
        this.updatePhysics(delta);

        // Update camera (multi-axis drift)
        this.updateCamera(delta);

        // Breathing pulse (reduced amplitude for subtlety)
        const breathingFrequency = 0.5;
        const breathingAmplitude = 0.03; // Reduced from 0.05
        const scale = 1 + Math.sin(this.time * breathingFrequency * Math.PI * 2) * breathingAmplitude;
        this.particles.scale.set(scale, scale, scale);

        // Render
        this.renderer.render(this.scene, this.camera);
    };

    public destroy(): void {
        // Stop animation
        if (this.animationId !== null) {
            cancelAnimationFrame(this.animationId);
        }

        // Remove event listeners
        const listeners = (this.container as any)._particleListeners;
        if (listeners) {
            window.removeEventListener('mousemove', listeners.mousemove);
            window.removeEventListener('resize', listeners.resize);
        }

        // Dispose Three.js resources
        this.particles.geometry.dispose();
        (this.particles.material as THREE.Material).dispose();
        this.renderer.dispose();

        // Remove canvas
        if (this.renderer.domElement.parentNode) {
            this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
        }
    }
}
