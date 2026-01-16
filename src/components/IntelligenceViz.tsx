interface IntelligenceVizProps {
  isFirstVisit?: boolean;
}

export function IntelligenceViz({ isFirstVisit = false }: IntelligenceVizProps) {
  return (
    <div className="relative w-full h-80 lg:h-96 flex items-center justify-center">
      <svg className="w-full h-full max-w-2xl" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="neuralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.3" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="neuralGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Concentric Intelligence Rings */}
        <circle cx="200" cy="150" r="80" fill="none" stroke="rgba(34, 211, 238, 0.2)" strokeWidth="1" />
        <circle cx="200" cy="150" r="60" fill="none" stroke="rgba(34, 211, 238, 0.3)" strokeWidth="1" />
        <circle cx="200" cy="150" r="40" fill="none" stroke="rgba(34, 211, 238, 0.4)" strokeWidth="1" />

        {/* Central Intelligence Core */}
        <g filter="url(#glow)">
          <circle cx="200" cy="150" r="3" fill="#22D3EE" opacity="0.8" className={isFirstVisit ? 'ai-neural-element' : ''} />
        </g>

        {/* Neural Network Connections */}
        <g opacity="0.6">
          {/* Connection Nodes */}
          <circle cx="120" cy="80" r="2" fill="#22D3EE" opacity="0.7" />
          <circle cx="280" cy="100" r="2" fill="#22D3EE" opacity="0.7" />
          <circle cx="100" cy="200" r="2" fill="#22D3EE" opacity="0.7" />
          <circle cx="300" cy="220" r="2" fill="#22D3EE" opacity="0.7" />
          
          {/* Enhanced Neural Pathways */}
          <path 
            d="M 200 150 L 120 80" 
            stroke="url(#neuralGradient)" 
            strokeWidth="1.5" 
            fill="none"
            className={isFirstVisit ? 'neural-connection-animated' : ''}
            filter="url(#neuralGlow)"
          />
          <path 
            d="M 200 150 L 280 100" 
            stroke="url(#neuralGradient)" 
            strokeWidth="1.5" 
            fill="none"
            className={isFirstVisit ? 'neural-connection-animated' : ''}
            filter="url(#neuralGlow)"
            style={{ animationDelay: '2.4s' }}
          />
          <path 
            d="M 200 150 L 100 200" 
            stroke="url(#neuralGradient)" 
            strokeWidth="1.5" 
            fill="none"
            className={isFirstVisit ? 'neural-connection-animated' : ''}
            filter="url(#neuralGlow)"
            style={{ animationDelay: '2.6s' }}
          />
          <path 
            d="M 200 150 L 300 220" 
            stroke="url(#neuralGradient)" 
            strokeWidth="1.5" 
            fill="none"
            className={isFirstVisit ? 'neural-connection-animated' : ''}
            filter="url(#neuralGlow)"
            style={{ animationDelay: '2.8s' }}
          />
        </g>

        {/* Intelligence Pulse Ring */}
        <g opacity="0.4" className={isFirstVisit ? 'ai-intelligence-indicator' : 'animate-pulse'}>
          <circle cx="200" cy="150" r="50" fill="none" stroke="#22D3EE" strokeWidth="0.5" />
        </g>

        {/* AI Label with Enhanced Styling */}
        <text 
          x="200" 
          y="160" 
          textAnchor="middle" 
          fontSize="12" 
          fill="#22D3EE" 
          opacity="0.6" 
          className={isFirstVisit ? 'ai-neural-element' : 'shimmer-text'}
          filter="url(#glow)"
        >
          INTELLIGENCE
        </text>

        {/* Additional Neural Nodes for Complexity */}
        {isFirstVisit && (
          <g opacity="0.4">
            <circle cx="160" cy="100" r="1.5" fill="#22D3EE" opacity="0.5" className="ai-neural-element" style={{ animationDelay: '3.0s' }} />
            <circle cx="240" cy="180" r="1.5" fill="#22D3EE" opacity="0.5" className="ai-neural-element" style={{ animationDelay: '3.2s' }} />
            <circle cx="180" cy="200" r="1.5" fill="#22D3EE" opacity="0.5" className="ai-neural-element" style={{ animationDelay: '3.4s' }} />
            <circle cx="220" cy="120" r="1.5" fill="#22D3EE" opacity="0.5" className="ai-neural-element" style={{ animationDelay: '3.6s' }} />
          </g>
        )}
      </svg>

      {/* Enhanced Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className={`w-32 h-32 bg-gradient-to-br from-brand-yellow/10 to-transparent rounded-full blur-3xl ${
          isFirstVisit ? 'ai-intelligence-indicator' : 'animate-pulse'
        }`} />
      </div>

      {/* Floating Intelligence Particles */}
      {isFirstVisit && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-brand-yellow rounded-full opacity-60 ai-neural-element" style={{ animationDelay: '4.0s' }} />
          <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-brand-yellow rounded-full opacity-60 ai-neural-element" style={{ animationDelay: '4.2s' }} />
          <div className="absolute top-1/2 left-1/6 w-1 h-1 bg-brand-yellow rounded-full opacity-60 ai-neural-element" style={{ animationDelay: '4.4s' }} />
          <div className="absolute top-1/3 right-1/6 w-1 h-1 bg-brand-yellow rounded-full opacity-60 ai-neural-element" style={{ animationDelay: '4.6s' }} />
        </div>
      )}
    </div>
  );
}
