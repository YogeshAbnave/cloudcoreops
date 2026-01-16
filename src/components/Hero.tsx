import { IntelligenceViz } from './IntelligenceViz';
import { useFirstVisit } from '../hooks/useFirstVisit';
import { AIParticleBackground } from './AIParticleBackground';

export function Hero() {
  const [isFirstVisit] = useFirstVisit();

  return (
    <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-brand-charcoal text-white relative overflow-hidden">
      {/* 3D Particle Background Layer - Antigravity-style */}
      <AIParticleBackground />

      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `
          linear-gradient(0deg, transparent 24%, rgba(34, 211, 238, 0.05) 25%, rgba(34, 211, 238, 0.05) 26%, transparent 27%, transparent 74%, rgba(34, 211, 238, 0.05) 75%, rgba(34, 211, 238, 0.05) 76%, transparent 77%, transparent),
          linear-gradient(90deg, transparent 24%, rgba(34, 211, 238, 0.05) 25%, rgba(34, 211, 238, 0.05) 26%, transparent 27%, transparent 74%, rgba(34, 211, 238, 0.05) 75%, rgba(34, 211, 238, 0.05) 76%, transparent 77%, transparent)
        `,
        backgroundSize: '50px 50px',
      }} />

      <div className="absolute top-20 right-1/4 w-96 h-96 bg-brand-yellow opacity-5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-yellow opacity-5 rounded-full blur-3xl" />

      <div className="container-max relative z-10">
        <div className="mb-12 lg:mb-20">
          <div className="text-center mb-12">
            {/* AI Status Indicator with Enhanced Animation */}
            <div className={`inline-flex items-center gap-3 px-4 py-2 bg-brand-yellow bg-opacity-10 border border-brand-yellow border-opacity-20 rounded-full mb-6 ${isFirstVisit ? 'ai-shimmer-element' : ''
              }`} style={{ '--shimmer-delay': '2.0s' } as React.CSSProperties}>
              <div className={`w-2 h-2 bg-brand-yellow rounded-full ${isFirstVisit ? 'ai-intelligence-indicator' : 'animate-pulse'
                }`} />
              <span className="text-sm text-brand-yellow font-medium">AI-Powered Operations</span>
            </div>

            {/* Enhanced Headline with AI Reveal Animation */}
            <h1 className={`text-hero font-bold mb-6 leading-tight ${isFirstVisit ? 'ai-headline ai-hardware-accelerated' : ''
              }`}>
              Orchestrate Intelligence.
              <br />
              <span className={`glow-accent ${isFirstVisit ? 'ai-glow-accent-animated' : ''
                }`}>Scale Autonomously.</span>
            </h1>

            {/* Subtitle with Shimmer Effect */}
            <p className={`text-lg text-brand-light-grey mb-8 leading-relaxed max-w-prose mx-auto ${isFirstVisit ? 'ai-shimmer-element' : ''
              }`} style={{ '--shimmer-delay': '2.3s' } as React.CSSProperties}>
              Enterprise-grade AI systems that learn your operations, optimize in real-time, and evolve with your business.
            </p>

            {/* Enhanced CTA Buttons with Lift Animation */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className={`btn-primary ai-lift-element ${isFirstVisit ? 'ai-cta-primary ai-hardware-accelerated' : ''
                }`}>
                Activate Intelligence
              </button>
              <button className={`btn-secondary ai-lift-element ${isFirstVisit ? 'ai-cta-secondary ai-hardware-accelerated' : ''
                }`}>
                View Architecture
              </button>
            </div>
          </div>

          {/* Enhanced Intelligence Visualization */}
          <div className={isFirstVisit ? 'intelligence-viz-enhanced ai-hardware-accelerated' : ''}>
            <IntelligenceViz isFirstVisit={isFirstVisit} />
          </div>
        </div>

        {/* Enhanced Metrics with Staggered Animation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-divider">
          <div className={`group ${isFirstVisit ? 'ai-metric-group ai-hardware-accelerated' : ''}`}>
            <div className="metric-value mb-2 text-3xl lg:text-4xl">500+</div>
            <p className="text-sm text-brand-grey group-hover:text-brand-yellow transition-colors">Enterprise Active</p>
          </div>
          <div className={`group ${isFirstVisit ? 'ai-metric-group ai-hardware-accelerated' : ''}`}>
            <div className="metric-value mb-2 text-3xl lg:text-4xl">2.4K</div>
            <p className="text-sm text-brand-grey group-hover:text-brand-yellow transition-colors">AI Systems Deployed</p>
          </div>
          <div className={`group ${isFirstVisit ? 'ai-metric-group ai-hardware-accelerated' : ''}`}>
            <div className="metric-value mb-2 text-3xl lg:text-4xl">99.9%</div>
            <p className="text-sm text-brand-grey group-hover:text-brand-yellow transition-colors">Uptime Guaranteed</p>
          </div>
          <div className={`group ${isFirstVisit ? 'ai-metric-group ai-hardware-accelerated' : ''}`}>
            <div className="metric-value mb-2 text-3xl lg:text-4xl">48ms</div>
            <p className="text-sm text-brand-grey group-hover:text-brand-yellow transition-colors">Avg Response Time</p>
          </div>
        </div>
      </div>
    </section>
  );
}