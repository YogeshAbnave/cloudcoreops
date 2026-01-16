import { Brain, Cloud, Zap, Database, Shield } from 'lucide-react';

export function AICapabilities() {
  const capabilities = [
    {
      id: 1,
      icon: Brain,
      title: 'AI Consulting',
      subtitle: 'Strategic AI Integration',
      description: 'Expert guidance to transform your business with intelligent systems.',
      features: [
        'AI strategy and roadmap development',
        'Technology assessment and selection',
        'Implementation planning',
        'ROI optimization consulting',
      ],
      metrics: { value: '47%', label: 'Efficiency Gain' },
    },
    {
      id: 2,
      icon: Cloud,
      title: 'Cloud Architecture & DevOps',
      subtitle: 'Infrastructure as Intelligence',
      description: 'Multi-cloud systems that think and evolve with your needs.',
      features: [
        'Dynamic resource allocation',
        'Cost optimization AI',
        'Intelligent load balancing',
        'Autonomous scaling systems',
      ],
      metrics: { value: '38%', label: 'Cost Reduction' },
    },
    {
      id: 3,
      icon: Zap,
      title: 'AI-Powered Web & Mobile Apps',
      subtitle: 'AI-Native Development',
      description: 'Build systems that learn, predict, and adapt in production.',
      features: [
        'Real-time ML inference',
        'Personalized user experiences',
        'Autonomous feature optimization',
        'Predictive interface rendering',
      ],
      metrics: { value: '3.2x', label: 'User Engagement' },
    },
    {
      id: 4,
      icon: Brain,
      title: 'Enterprise AI Automation',
      subtitle: 'Intelligent Process Automation',
      description: 'Automate complex workflows with AI-driven decision making.',
      features: [
        'Autonomous workflow orchestration',
        'Predictive systems optimization',
        'Real-time anomaly detection',
        'Intelligent decision automation',
      ],
      metrics: { value: '8.4x', label: 'Faster Deployment' },
    },
    {
      id: 5,
      icon: Database,
      title: 'Data Strategy & Engineering',
      subtitle: 'Foundation of Intelligence',
      description: 'Scalable data pipelines that clean, process, and serve data for AI models.',
      features: [
        'Real-time data processing',
        'Lakehouse architecture',
        'Data quality automation',
        'Unified data governance',
      ],
      metrics: { value: '99.9%', label: 'Data Integrity' },
    },
    {
      id: 6,
      icon: Shield,
      title: 'Security & Compliance',
      subtitle: 'Trust & Governance',
      description: 'Enterprise-grade security protocols ensuring your AI systems are safe and compliant.',
      features: [
        'Zero-trust architecture',
        'Regulatory compliance',
        'Model bias detection',
        'Automated security auditing',
      ],
      metrics: { value: '100%', label: 'Compliance Score' },
    },
  ];

  return (
    <section id="capabilities" className="section-spacing bg-brand-charcoal relative">
      <div className="container-max">
        <div className="mb-20">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-brand-yellow bg-opacity-10 border border-brand-yellow border-opacity-20 rounded-full mb-6">
            <div className="w-1.5 h-1.5 bg-brand-yellow rounded-full" />
            <span className="text-xs text-brand-yellow font-mono font-medium">CORE_SYSTEMS</span>
          </div>
          <h2 className="text-h2 font-bold mb-6">
            What We Do
          </h2>
          <p className="text-lg text-brand-light-grey max-w-prose">
            Comprehensive intelligence solutions that work as one integrated fabric.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, index) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.id}
                className="ai-card group"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <Icon className="w-8 h-8 text-brand-yellow mb-3" />
                    <h3 className="text-lg font-bold mb-1">{cap.title}</h3>
                    <p className="text-xs font-mono text-brand-grey uppercase tracking-wider">
                      {cap.subtitle}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-brand-yellow bg-opacity-10 flex items-center justify-center group-hover:bg-opacity-20 transition-all">
                    <span className="text-brand-yellow font-bold text-sm">{index + 1}</span>
                  </div>
                </div>

                <p className="text-brand-light-grey text-sm mb-6 leading-relaxed">
                  {cap.description}
                </p>

                <div className="space-y-3 mb-8 pb-8 border-b border-brand-yellow border-opacity-10">
                  {cap.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-brand-yellow rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-brand-grey">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-brand-yellow">{cap.metrics.value}</span>
                  <span className="text-xs text-brand-grey">{cap.metrics.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
