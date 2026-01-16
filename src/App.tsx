import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AICapabilities } from './components/AICapabilities';
import { SystemsArchitecture } from './components/SystemsArchitecture';
import { Impact } from './components/Impact';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { AnimationDemo } from './components/AnimationDemo';

function App() {
  return (
    <div className="min-h-screen bg-brand-charcoal">
      <Header />
      <main className="pt-16 lg:pt-20">
        <Hero />
        <AICapabilities />
        <SystemsArchitecture />
        <Impact />
        <FinalCTA />
      </main>
      <Footer />
      <AnimationDemo />
    </div>
  );
}

export default App;
