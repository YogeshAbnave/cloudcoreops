
export function Logo({ className = "h-8 w-auto", ...props }: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-labelledby="logoTitle"
        >
            <title id="logoTitle">CloudCoreOps Logo</title>
            <defs>
                {/* Enhanced Neon Glow Filter */}
                <filter id="neon-glow-strong" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                    <feComposite in="coloredBlur" in2="SourceGraphic" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
                </filter>
            </defs>

            {/* ORIGINAL CONCEPT REFINED: Symmetrical Cloud-Circuit Hexagon */}

            <g className="text-brand-yellow" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">

                {/* 1. Outer Hexagon Container - Bold & Consistent */}
                <path
                    d="M50 5 L88.97 27.5 V72.5 L50 95 L11.03 72.5 V27.5 Z"
                    strokeWidth="3"
                    className="drop-shadow-[0_0_8px_rgba(34,211,238,0.5)] transition-all duration-500"
                />

                {/* 2. The Cloud "Brain" - Geometric & Symmetrical */}
                <path
                    d="M32 45 C32 38 38 34 44 34 H56 C62 34 68 38 68 45 C68 47.5 67 50 65 52 C65 52 68 53 70 56 C72 59 71 63 68 65 H32 C29 63 28 59 30 56 C32 53 35 52 35 52 C33 50 32 47.5 32 45 Z"
                    strokeWidth="2.5"
                    fill="none"
                    className="opacity-90"
                />

                {/* 3. The "Tree/Circuit" Connections - Strictly Vertical/Horizontal for Consistency */}

                {/* Central Trunk */}
                <path d="M50 65 V95" strokeWidth="2.5" />
                <circle cx="50" cy="80" r="2.5" fill="currentColor" />

                {/* Left Branch */}
                <path d="M40 65 V75 L25 83" strokeWidth="2" />
                <circle cx="25" cy="83" r="2" fill="currentColor" />

                {/* Right Branch */}
                <path d="M60 65 V75 L75 83" strokeWidth="2" />
                <circle cx="75" cy="83" r="2" fill="currentColor" />

                {/* Top Data Feeds */}
                <path d="M50 34 V15" strokeWidth="2" />
                <circle cx="50" cy="15" r="2" fill="currentColor" />

                {/* Internal Cloud Nodes - Symmetrical */}
                <circle cx="42" cy="48" r="1.5" fill="currentColor" className="animate-pulse" />
                <circle cx="58" cy="48" r="1.5" fill="currentColor" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
                <circle cx="50" cy="58" r="2" fill="#22D3EE" filter="url(#neon-glow-strong)" />

            </g>

        </svg>
    );
}
