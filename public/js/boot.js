// Runs before first paint (small, render-blocking on purpose): marks the page as able to play
// its one-time visuals, so they start from their first frame instead of flashing the end state.
// Reduced motion or no IntersectionObserver: nothing is marked and every visual shows finished.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('live-ready');
}
