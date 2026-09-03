import { createContext, useContext } from 'react';

/**
 * Holds the hero portrait's DOM node so Hero (which owns it) and Welcome
 * (which animates it into place on scroll) share one reference.
 *
 * Welcome previously reached for it with document.querySelector("#hero-image"),
 * which broke silently if the id changed or the sections were reordered.
 *
 * Kept in a .js file separate from the provider component so react-refresh can
 * still fast-refresh the component module.
 */
export const HeroImageContext = createContext(null);

/** Returns the shared ref, or null when used outside the provider. */
export function useHeroImageRef() {
  return useContext(HeroImageContext);
}
