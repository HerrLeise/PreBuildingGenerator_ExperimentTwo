function pickToken(theme, token, rngVal = 0) {
  const arr = theme.tokens[token] ?? theme.tokens['building.base'] ?? ['#888888'];
  return arr[Math.floor(rngVal * arr.length) % arr.length];
}

function shade(hex, factor) {
  const n = hex.replace('#', '');
  const vals = n.length === 3 ? n.split('').map((c) => parseInt(c + c, 16)) : [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
  const out = vals.map((v) => Math.max(0, Math.min(255, Math.round(v * factor))));
  return `#${out.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export const vectorFlat = {
  id: 'vectorFlat',
  mapRoleToToken(role) {
    if (role.startsWith('building')) return role.includes('glass') || role.includes('window') ? 'building.glass' : role.includes('accent') ? 'building.accent' : 'building.base';
    if (role.startsWith('road.marking')) return 'road.marking';
    if (role.startsWith('road.sidewalk')) return 'sidewalk';
    if (role.startsWith('road')) return 'road.asphalt';
    if (role.startsWith('vehicle.wheel')) return 'vehicle.tire';
    if (role.startsWith('vehicle.cabin')) return 'vehicle.glass';
    if (role.startsWith('vehicle')) return 'vehicle.body';
    return 'building.base';
  },
  styleFor(geom, theme, dayNight) {
    const base = pickToken(theme, this.mapRoleToToken(geom.role), geom.points?.[0]?.x ?? 0.5);
    const ambient = theme.numbers.ambient ?? 0.65;
    const factor = Math.max(0.25, ambient * (0.55 + dayNight * 0.9));
    return {
      fill: shade(base, factor),
      stroke: pickToken(theme, 'outline'),
      strokeWidth: theme.numbers.outlineWidth ?? 1,
      opacity: 1
    };
  },
  svgExtraDefs() { return ''; }
};
