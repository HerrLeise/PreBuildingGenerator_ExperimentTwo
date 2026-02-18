import { vectorFlat } from './vectorFlat.js';

export const realisticLight = {
  id: 'realisticLight',
  mapRoleToToken: vectorFlat.mapRoleToToken,
  styleFor(geom, theme, dayNight) {
    const base = vectorFlat.styleFor.call(this, geom, theme, dayNight);
    return {
      ...base,
      gradient: true,
      shadowOpacity: (theme.numbers.shadowOpacity ?? 0.18) * (0.6 + (1 - dayNight) * 0.6)
    };
  },
  svgExtraDefs() {
    return `<linearGradient id="isoGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.20"/><stop offset="100%" stop-color="#000000" stop-opacity="0.22"/></linearGradient>`;
  }
};
