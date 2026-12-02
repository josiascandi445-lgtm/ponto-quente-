import { useEffect, useRef } from 'react';
import { animate, useReducedMotion } from 'framer-motion';
import { formatKz } from '../utils/format';

// Contador animado: o valor "corre" do anterior para o novo (respeita prefers-reduced-motion).
export default function AnimatedNumber({ value, format = formatKz, duration = 0.55, className }) {
  const ref = useRef(null);
  const current = useRef(value);
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (reduce || current.current === value) {
      current.current = value;
      node.textContent = format(value);
      return undefined;
    }
    const controls = animate(current.current, value, {
      duration,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (v) => { current.current = v; node.textContent = format(v); },
      onComplete: () => { current.current = value; node.textContent = format(value); },
    });
    return () => controls.stop();
  }, [value, reduce, duration, format]);

  return <span ref={ref} className={className} aria-label={format(value)}>{format(value)}</span>;
}
