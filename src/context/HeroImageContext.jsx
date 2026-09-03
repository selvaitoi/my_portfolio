import { useRef } from 'react';
import { HeroImageContext } from './heroImageContextValue';

/**
 * Provides the shared hero-portrait ref to Hero and Welcome.
 * The context object and its hook live in ./heroImageContextValue.js so this module
 * exports only a component and stays fast-refreshable.
 */
export function HeroImageProvider({ children }) {
  const heroImageRef = useRef(null);
  return (
    <HeroImageContext.Provider value={heroImageRef}>
      {children}
    </HeroImageContext.Provider>
  );
}

export default HeroImageProvider;
