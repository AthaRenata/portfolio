import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const threshold = window.innerHeight * 0.45;
      let current = 0;

      sectionIds.forEach((id, index) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < threshold) {
          current = index;
        }
      });

      setActiveIndex(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionIds]);

  return activeIndex;
}
