export function SystemsArchitecture() {
  return (
    <section id="systems" className="section-spacing bg-brand-charcoal relative">
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: `
          linear-gradient(0deg, transparent 24%, rgba(252, 211, 77, 0.03) 25%, rgba(252, 211, 77, 0.03) 26%, transparent 27%, transparent 74%, rgba(252, 211, 77, 0.03) 75%, rgba(252, 211, 77, 0.03) 76%, transparent 77%, transparent),
          linear-gradient(90deg, transparent 24%, rgba(252, 211, 77, 0.03) 25%, rgba(252, 211, 77, 0.03) 26%, transparent 27%, transparent 74%, rgba(252, 211, 77, 0.03) 75%, rgba(252, 211, 77, 0.03) 76%, transparent 77%, transparent)
        `,
        backgroundSize: '40px 40px',
      }} />

      <div className="container-max relative z-10">
        <div className="mb-16">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-brand-yellow bg-opacity-10 border border-brand-yellow border-opacity-20 rounded-full mb-6">
            <div className="w-1.5 h-1.5 bg-brand-yellow rounded-full" />
            <span className="text-xs text-brand-yellow font-mono font-medium">ARCHITECTURE</span>
          </div>
          <h2 className="text-h2 font-bold mb-4">How We Work</h2>
          <p className="text-lg text-brand-light-grey max-w-prose">
            Your data flows through integrated AI systems. Real-time optimization. Predictive insights. Autonomous action.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mt-12">
          {['Discovery', 'Design', 'Build', 'Deploy', 'Optimize'].map((step, i) => (
            <div key={i} className="relative">
              <div className="glow-box">
                <div className="text-center">
                  <div className="inline-flex w-10 h-10 items-center justify-center rounded-full bg-brand-yellow bg-opacity-20 border border-brand-yellow border-opacity-50 mb-3">
                    <span className="text-xs font-bold text-brand-yellow">{i + 1}</span>
                  </div>
                  <h4 className="font-semibold text-sm">{step}</h4>
                  <p className="text-xs text-brand-grey mt-2">
                    {i === 0 && 'Understand your needs'}
                    {i === 1 && 'Architect the solution'}
                    {i === 2 && 'Develop with precision'}
                    {i === 3 && 'Launch seamlessly'}
                    {i === 4 && 'Continuous improvement'}
                  </p>
                </div>
              </div>
              {i < 4 && (
                <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-0.5 bg-gradient-to-r from-brand-yellow to-transparent" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 pt-16 border-t border-divider">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-bold text-brand-yellow mb-3 text-sm uppercase tracking-wide">Security First</h4>
              <p className="text-sm text-brand-grey">
                Enterprise-grade encryption, compliance certifications, and zero-trust architecture built into every layer.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-brand-yellow mb-3 text-sm uppercase tracking-wide">Infinite Scale</h4>
              <p className="text-sm text-brand-grey">
                Distributed systems designed for growth. From startup to Fortune 500, your AI infrastructure evolves.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-brand-yellow mb-3 text-sm uppercase tracking-wide">Always Learning</h4>
              <p className="text-sm text-brand-grey">
                Continuous optimization. Your systems improve every hour, every day, getting smarter with age.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
