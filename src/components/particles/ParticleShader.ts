// Antigravity-Level Particle Shaders
// Sharp SDF rendering with depth-based size variation and controlled glow

export const particleVertexShader = `
  varying float vDepth;
  varying vec3 vColor;
  
  uniform float uTime;
  uniform float uPixelRatio;
  
  void main() {
    vColor = color;
    
    // Calculate depth
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mvPosition.z;
    
    // Size attenuation with depth hierarchy
    // Near particles: larger, Far particles: smaller (enhances depth perception)
    float baseSize = 4.0;
    float depthScale = 300.0 / max(vDepth, 1.0);
    
    // Size variation based on particle "importance" (encoded in color brightness)
    float importance = (vColor.r + vColor.g + vColor.b) / 3.0;
    float sizeMultiplier = 0.7 + importance * 0.6; // 0.7x to 1.3x
    
    gl_PointSize = baseSize * depthScale * sizeMultiplier * uPixelRatio;
    
    // Clamp size for performance and aesthetics
    gl_PointSize = clamp(gl_PointSize, 1.0, 12.0);
    
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const particleFragmentShader = `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uSharpness;
  varying float vDepth;
  varying vec3 vColor;
  
  void main() {
    // === SHARP CIRCLE RENDERING (SDF) ===
    // Calculate distance from center (0.5, 0.5)
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);
    
    // Signed-distance field: negative inside, positive outside
    float sdf = dist - 0.4; // Circle radius = 0.4
    
    // Sharp edge with controllable anti-aliasing
    // fwidth gives us pixel size for 1px anti-alias
    float edgeWidth = fwidth(sdf) * (1.0 - uSharpness * 0.9);
    float alpha = 1.0 - smoothstep(-edgeWidth, edgeWidth, sdf);
    
    // Discard fragments outside circle (performance optimization)
    if (alpha < 0.01) discard;
    
    // === DEPTH-BASED INTENSITY ===
    // Near particles: bright and opaque
    // Far particles: dim and transparent
    float depthFactor = clamp(1.0 - vDepth / 600.0, 0.0, 1.0);
    depthFactor = pow(depthFactor, 1.5); // Non-linear falloff for drama
    
    // === CONTROLLED GLOW (NO BLUR) ===
    // Inner core: full brightness
    // Outer ring: subtle glow via math, not post-processing
    float coreDist = dist / 0.4; // Normalized to circle radius
    float coreGlow = exp(-coreDist * 4.0); // Exponential falloff
    
    // === BREATHING PULSE (SUBTLE) ===
    // Phase offset per particle for non-uniform pulsing
    float pulsePhase = vColor.r * 6.28318; // Use color as phase seed
    float pulse = 0.85 + 0.15 * sin(uTime * 1.5 + pulsePhase);
    
    // === FINAL COMPOSITION ===
    float finalAlpha = alpha * depthFactor * pulse;
    vec3 finalColor = vColor * (0.7 + 0.3 * coreGlow); // Brighten core
    
    gl_FragColor = vec4(finalColor, finalAlpha);
  }
`;
