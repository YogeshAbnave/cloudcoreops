import { Logo } from './Logo';
import { BrandPattern } from './BrandPattern';

export function Footer() {
  return (
    <footer className="relative bg-brand-charcoal border-t border-brand-yellow border-opacity-10 py-16 mt-20 overflow-hidden">
      <BrandPattern opacity={0.03} />
      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4 group cursor-default">
              <Logo className="w-10 h-10 text-brand-yellow" />
              <h3 className="text-xl font-bold tracking-tight">
                Cloud<span className="text-brand-yellow">Core</span>Ops
              </h3>
            </div>
            <p className="text-brand-grey text-sm">Enterprise AI and cloud systems.</p>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-brand-yellow mb-4 uppercase tracking-wide">Capabilities</h4>
            <ul className="space-y-2 text-sm text-brand-grey">
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Intelligence Layers</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Cloud Orchestration</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">AI Applications</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-brand-yellow mb-4 uppercase tracking-wide">Platform</h4>
            <ul className="space-y-2 text-sm text-brand-grey">
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Architecture</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Deployment</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Integration</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-brand-yellow mb-4 uppercase tracking-wide">Contact</h4>
            <ul className="space-y-2 text-sm text-brand-grey">
              <li><a href="mailto:contact.ccops@gmail.com" className="hover:text-brand-yellow transition-colors">contact.ccops@gmail.com</a></li>
              <li><a href="tel:+917350520555" className="hover:text-brand-yellow transition-colors">+91 7350520555</a></li>
              <li className="leading-relaxed">Sai Nagar, Gondhalenagar, Satavwadi,<br />Hadapsar, Pune, Maharashtra 411028</li>
            </ul>
            <div className="flex items-center gap-3 mt-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-brand-yellow bg-opacity-10 flex items-center justify-center hover:bg-opacity-20 transition-all" aria-label="LinkedIn">
                <svg className="w-4 h-4 text-brand-yellow" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a href="https://wa.me/917350520555" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-brand-yellow bg-opacity-10 flex items-center justify-center hover:bg-opacity-20 transition-all" aria-label="WhatsApp">
                <svg className="w-4 h-4 text-brand-yellow" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-brand-yellow mb-4 uppercase tracking-wide">Legal</h4>
            <ul className="space-y-2 text-sm text-brand-grey">
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Compliance</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-grey border-opacity-20 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-brand-grey">
            &copy; 2024 CloudCoreOps. All systems operational.
          </p>
          <div className="flex items-center gap-4 text-xs text-brand-grey">
            <span>Enterprise Grade</span>
            <span className="w-1 h-1 bg-brand-yellow rounded-full" />
            <span>AI-Native</span>
            <span className="w-1 h-1 bg-brand-yellow rounded-full" />
            <span>Always Learning</span>
          </div>
        </div>
      </div>
    </footer >
  );
}
