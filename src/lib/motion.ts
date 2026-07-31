export const getMotionDurations = (reducedMotion: boolean) => ({
  fast: reducedMotion ? 0 : 0.2,
  medium: reducedMotion ? 0 : 0.35,
  slow: reducedMotion ? 0 : 0.55,
});
