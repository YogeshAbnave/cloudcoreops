/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // New AI Platform Color System
        // Backgrounds
        'bg-primary': '#0B1020',        // Deep Navy - Primary background
        'bg-secondary': '#0F172A',      // Dark Blue - Cards, panels, elevated surfaces

        // Accents
        'accent-primary': '#22D3EE',    // Electric Cyan - Primary CTAs, active states
        'accent-secondary': '#38BDF8',  // Neon Blue - Hover states, links

        // Text
        'text-primary': '#E5E7EB',      // White - Headings, body text
        'text-muted': '#94A3B8',        // Cool Gray - Labels, muted content

        // Legacy aliases (for backward compatibility during migration)
        'brand-black': '#0B1020',       // Maps to bg-primary
        'brand-charcoal': '#0F172A',    // Maps to bg-secondary
        'brand-grey': '#94A3B8',        // Maps to text-muted
        'brand-light-grey': '#E5E7EB',  // Maps to text-primary
        'brand-yellow': '#22D3EE',      // Maps to accent-primary (AI glow)

        // Semantic aliases
        'ai-glow': '#22D3EE',
        'ai-hover': '#38BDF8',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': ['56px', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'h1': ['48px', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'h2': ['36px', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'h3': ['28px', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'body': ['16px', { lineHeight: '1.5' }],
        'sm': ['14px', { lineHeight: '1.5' }],
      },
      spacing: {
        '13': '3.25rem',
        '14': '3.5rem',
        '15': '3.75rem',
        '16': '4rem',
      },
      maxWidth: {
        'container': '1280px',
        'prose': '800px',
      },
    },
  },
  plugins: [],
};
