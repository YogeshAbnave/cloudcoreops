export function FinalCTA() {
  return (
    <section className="section-spacing bg-brand-charcoal relative overflow-hidden">
      <div className="absolute inset-0 opacity-50" style={{
        backgroundImage: `
          linear-gradient(0deg, transparent 24%, rgba(252, 211, 77, 0.04) 25%, rgba(252, 211, 77, 0.04) 26%, transparent 27%, transparent 74%, rgba(252, 211, 77, 0.04) 75%, rgba(252, 211, 77, 0.04) 76%, transparent 77%, transparent),
          linear-gradient(90deg, transparent 24%, rgba(252, 211, 77, 0.04) 25%, rgba(252, 211, 77, 0.04) 26%, transparent 27%, transparent 74%, rgba(252, 211, 77, 0.04) 75%, rgba(252, 211, 77, 0.04) 76%, transparent 77%, transparent)
        `,
        backgroundSize: '60px 60px',
      }} />

      <div className="absolute top-10 right-1/3 w-96 h-96 bg-brand-yellow opacity-5 rounded-full blur-3xl" />

      <div className="container-prose mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-3 px-4 py-2 bg-brand-yellow bg-opacity-10 border border-brand-yellow border-opacity-20 rounded-full mb-8">
          <div className="w-1.5 h-1.5 bg-brand-yellow rounded-full animate-pulse" />
          <span className="text-xs text-brand-yellow font-mono font-medium">NEXT_STEP</span>
        </div>
        <h2 className="text-h2 font-bold mb-6">Activate Your Intelligence Advantage</h2>
        <p className="text-lg text-brand-light-grey mb-12 max-w-prose">
          Let our AI architects design a custom system for your enterprise. Built on proven methodology. Delivered with confidence.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn-primary">
            Activate Today
          </button>
          <button className="btn-secondary">
            View Technical Details
          </button>
        </div>
      </div>
    </section>
  );
}
