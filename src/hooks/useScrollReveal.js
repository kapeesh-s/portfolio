import { useEffect, useRef } from 'react';
import { useAnimation, useInView } from 'framer-motion';

export function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, {
    once: true,
    margin: '-50px',
    amount: 0.2,
    ...options,
  });

  useEffect(() => {
    if (isInView) {
      controls.start({ opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] } });
    }
  }, [controls, isInView]);

  return { ref, controls };
}
