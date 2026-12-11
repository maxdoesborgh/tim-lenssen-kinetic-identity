/**
 * Preload fonts (Google Fonts via the CSS Font Loading API)
 * Replaces the original Typekit loader.
 */
export const preloadFonts = () => {
  return document.fonts && document.fonts.ready
    ? document.fonts.ready
    : Promise.resolve();
};
