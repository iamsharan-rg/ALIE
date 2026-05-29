import { useEffect, useRef } from 'react';
import { animate } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  formatter?: (v: number) => string;
  duration?: number;
}

export function AnimatedNumber({
  value,
  formatter = (v: number) => Math.round(v).toString(),
  duration = 0.8,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const prevValueRef = useRef(0);

  useEffect(() => {
    const from = prevValueRef.current;
    const to = value;

    const controls = animate(from, to, {
      duration,
      ease: [0.16, 1, 0.3, 1], // easeOutExpo
      onUpdate(latest) {
        if (ref.current) {
          ref.current.textContent = formatter(latest);
        }
      },
    });

    prevValueRef.current = to;
    return () => controls.stop();
  }, [value, formatter, duration]);

  return <span ref={ref}>{formatter(value)}</span>;
}
