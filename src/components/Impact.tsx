export function Impact() {
  const outcomes = [
    {
      stat: '47%',
      label: 'Operations Cost Reduction',
      description: 'AI-driven optimization eliminates waste and inefficiency',
    },
    {
      stat: '3.2x',
      label: 'Faster Decision Cycles',
      description: 'Real-time intelligence accelerates critical business decisions',
    },
    {
      stat: '99.9%',
      label: 'Infrastructure Uptime',
      description: 'Predictive systems prevent failures before they occur',
    },
    {
      stat: '8.4x',
      label: 'Faster Time to Market',
      description: 'AI-accelerated development and deployment processes',
    },
  ];

  return (
    <section id="impact" className="section-spacing bg-brand-charcoal relative">
      <div className="container-max">
        <div className="mb-16">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-brand-yellow bg-opacity-10 border border-brand-yellow border-opacity-20 rounded-full mb-6">
            <div className="w-1.5 h-1.5 bg-brand-yellow rounded-full" />
            <span className="text-xs text-brand-yellow font-mono font-medium">ENTERPRISE_RESULTS</span>
          </div>
          <h2 className="text-h2 font-bold mb-4">Measurable Intelligence</h2>
          <p className="text-lg text-brand-light-grey max-w-prose">
            CloudCoreOps customers see immediate, quantifiable improvements across all operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {outcomes.map((outcome, i) => (
            <div key={i} className="group">
              <div className="glow-box group-hover:glow-accent transition-all">
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-4xl font-bold text-brand-yellow">{outcome.stat}</span>
                  <span className="stat-line w-12" />
                </div>
                <h3 className="font-bold text-lg mb-2">{outcome.label}</h3>
                <p className="text-brand-grey text-sm">{outcome.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-16 border-t border-divider">
          <h3 className="text-h3 font-bold mb-8">Industries We Serve</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {['Healthcare', 'FinTech', 'SaaS', 'Enterprise', 'Startups'].map((industry, i) => (
              <div key={i} className="group">
                <div className="glow-box text-center">
                  <div className="w-2 h-2 bg-brand-yellow rounded-full mx-auto mb-3" />
                  <h4 className="font-semibold text-sm">{industry}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-16 border-t border-divider">
          <div className="max-w-prose">
            <h3 className="text-h3 font-bold mb-4">Why Enterprise Teams Choose CloudCoreOps</h3>
            <div className="space-y-4">
              <p className="text-brand-light-grey">
                <span className="text-brand-yellow font-semibold">Proven Track Record:</span> From Fortune 500 to high-growth startups, enterprises trust our AI systems to power mission-critical operations.
              </p>
              <p className="text-brand-light-grey">
                <span className="text-brand-yellow font-semibold">Security by Design:</span> Zero-trust architecture, compliance-ready, and audited for the most demanding industries.
              </p>
              <p className="text-brand-light-grey">
                <span className="text-brand-yellow font-semibold">Continuous Evolution:</span> Your intelligence systems improve automatically. No maintenance burden, maximum results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
