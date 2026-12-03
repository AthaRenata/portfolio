export function AltitudeHud({ sections, activeIndex, reducedMotion }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  
}
