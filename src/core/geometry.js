import { tileToScreen } from './iso.js';

export function isoDiamond(x, y, z, tileBase) {
  const { tileW, tileH, elevationStep } = tileBase;
  const top = tileToScreen(x, y, z, tileW, tileH, elevationStep);
  const right = tileToScreen(x + 1, y, z, tileW, tileH, elevationStep);
  const bottom = tileToScreen(x + 1, y + 1, z, tileW, tileH, elevationStep);
  const left = tileToScreen(x, y + 1, z, tileW, tileH, elevationStep);
  return [top, right, bottom, left];
}

export function prism({ x, y, z, w, d, h }, tileBase, roleBase = 'building') {
  const { tileW, tileH, elevationStep } = tileBase;
  const t = (tx, ty, tz) => tileToScreen(tx, ty, tz, tileW, tileH, elevationStep);
  const p000 = t(x, y, z);
  const pW00 = t(x + w, y, z);
  const p0D0 = t(x, y + d, z);
  const pWD0 = t(x + w, y + d, z);
  const p00H = t(x, y, z + h);
  const pW0H = t(x + w, y, z + h);
  const p0DH = t(x, y + d, z + h);
  const pWDH = t(x + w, y + d, z + h);

  return [
    { type: 'poly', points: [p00H, pW0H, pWDH, p0DH], role: `${roleBase}.roof` },
    { type: 'poly', points: [p00H, p0DH, p0D0, p000], role: `${roleBase}.wall.left` },
    { type: 'poly', points: [p00H, pW0H, pW00, p000], role: `${roleBase}.wall.right` }
  ];
}

export function translateGeometry(geometry, dx, dy) {
  return geometry.map((g) => ({
    ...g,
    points: g.points ? g.points.map((p) => ({ x: p.x + dx, y: p.y + dy })) : undefined
  }));
}
