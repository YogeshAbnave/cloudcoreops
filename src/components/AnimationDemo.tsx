import { useFirstVisit } from '../hooks/useFirstVisit';

export function AnimationDemo() {
  const [isFirstVisit, resetFirstVisit] = useFirstVisit();

  if (!isFirstVisit) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={resetFirstVisit}
          className="px-4 py-2 bg-brand-yellow text-brand-black text-sm font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Reset First Visit Animation
        </button>
      </div>
    );
  }

  return null;
}