/**
 * Holds the app's single Lenis instance so components outside App.jsx can drive
 * scrolling through it.
 *
 * Native hash links (href="#about") do not animate while Lenis owns the scroll
 * position, so the navbar routes through scrollToSection instead.
 */
let lenis = null;

export function setLenis(instance) {
  lenis = instance;
}

/**
 * Scrolls to a section by id. Falls back to native smooth scrolling when Lenis
 * is not running, which is the case under prefers-reduced-motion.
 */
export function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;

  if (lenis) {
    lenis.scrollTo(target, { offset: 0, duration: 1.2 });
  } else {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
}
