import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * useScrollReveal:
 * Automatically applies smooth blur + fade-in-up transitions to sections,
 * cards, and grids as the user scrolls down any page.
 */
export const useScrollReveal = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        el.classList.add('is-revealed');
      });
      return;
    }

    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;
    let safetyTimer: ReturnType<typeof setTimeout> | null = null;

    const registerElements = () => {
      if (!observer) return;

      const targets = document.querySelectorAll<HTMLElement>(
        'section:not(.no-scroll-reveal), .reveal-on-scroll, .scroll-fade-up, .card-luxury, .liquid-glass-card'
      );

      targets.forEach((el) => {
        if (el.dataset.revealBound === '1') return;
        el.dataset.revealBound = '1';

        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          el.classList.add('is-revealed');
        } else {
          el.classList.add('reveal-on-scroll');
          observer?.observe(el);
        }
      });

      document.querySelectorAll<HTMLElement>('section .grid > div').forEach((child, idx) => {
        if (child.dataset.revealBound === '1') return;
        child.dataset.revealBound = '1';

        const rect = child.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          child.classList.add('is-revealed');
        } else {
          child.classList.add('reveal-on-scroll');
          const delay = Math.min((idx % 4) * 0.07, 0.25);
          child.style.transitionDelay = `${delay}s`;
          observer?.observe(child);
        }
      });
    };

    const timer = setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.classList.add('is-revealed');
              observer?.unobserve(el);
            }
          });
        },
        {
          threshold: 0.04,
          rootMargin: '0px 0px -30px 0px',
        }
      );

      registerElements();

      const mainEl = document.querySelector('main');
      if (mainEl) {
        mutationObserver = new MutationObserver(() => {
          registerElements();
        });
        mutationObserver.observe(mainEl, { childList: true, subtree: true });
      }

      safetyTimer = setTimeout(() => {
        document.querySelectorAll('.reveal-on-scroll:not(.is-revealed)').forEach((el) => {
          el.classList.add('is-revealed');
        });
      }, 3200);
    }, 60);

    return () => {
      clearTimeout(timer);
      if (safetyTimer) clearTimeout(safetyTimer);
      observer?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [pathname]);
};

export default useScrollReveal;
