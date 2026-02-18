import { vectorFlat } from './vectorFlat.js';

export const pixelArt = {
  id: 'pixelArt',
  mapRoleToToken: vectorFlat.mapRoleToToken,
  styleFor(geom, theme, dayNight) {
    const base = vectorFlat.styleFor.call(this, geom, theme, dayNight);
    return {
      ...base,
      strokeWidth: Math.max(1, (theme.numbers.outlineWidth ?? 1) + 0.5),
      opacity: 0.96,
      pixelSnap: true
    };
  },
  canvasPre(ctx) {
    ctx.imageSmoothingEnabled = false;
  },
  svgExtraDefs() { return ''; }
};
