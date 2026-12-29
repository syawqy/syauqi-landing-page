import type { ReactNode, CSSProperties } from 'react';
import { useReveal } from '../hooks/useReveal';

/**
 * Reveal wrapper: a div with the .reveal class plus a viewport entrance animation.
 * ALL animated elements must go through this wrapper (not class="reveal" directly),
 * so the hook is attached and the IntersectionObserver is active.
 */
export default function Reveal({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}
