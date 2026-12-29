import { useEffect, useRef } from 'react';

/**
 * Port of the scroll-reveal behavior from the vanilla version:
 * - elements already in view on mount are shown immediately
 * - other elements are observed and get the "in" class when entering the viewport (threshold .12)
 * - safety net: everything is shown at most 2.5 seconds after load
 *
 * StrictMode note: the effect runs twice (mount-unmount-mount).
 * The "in" class is never removed during cleanup, so the final result stays correct.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // already shown (e.g. StrictMode remount) · nothing to do
    if (el.classList.contains('in')) return;

    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      el.classList.add('in');
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('in');
      return;
    }

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);

    const safety = setTimeout(() => el.classList.add('in'), 2500);
    return () => {
      io.disconnect();
      clearTimeout(safety);
    };
  }, []);

  return ref;
}
