import { useState, useEffect } from 'react';

const FIRST_VISIT_KEY = 'cloudcoreops_first_visit';

export function useFirstVisit(): [boolean, () => void] {
  const [isFirstVisit, setIsFirstVisit] = useState(false);

  useEffect(() => {
    const hasVisited = localStorage.getItem(FIRST_VISIT_KEY);
    
    if (!hasVisited) {
      setIsFirstVisit(true);
      localStorage.setItem(FIRST_VISIT_KEY, 'true');
    }
  }, []);

  const resetFirstVisit = () => {
    localStorage.removeItem(FIRST_VISIT_KEY);
    setIsFirstVisit(true);
  };

  return [isFirstVisit, resetFirstVisit];
}

export function useStaggeredAnimation(delay: number = 0) {
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldAnimate(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return shouldAnimate;
}