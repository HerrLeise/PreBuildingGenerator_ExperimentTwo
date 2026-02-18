export function tileToScreen(x, y, z, tileW, tileH, elevationStep) {
  return {
    x: (x - y) * (tileW / 2),
    y: (x + y) * (tileH / 2) - z * elevationStep
  };
}

export function footprintBoundingBox(origin, footprint, tileBase) {
  const { tileW, tileH, elevationStep } = tileBase;
  const { wTiles, dTiles } = footprint;
  const pts = [
    tileToScreen(origin.x, origin.y, origin.z, tileW, tileH, elevationStep),
    tileToScreen(origin.x + wTiles, origin.y, origin.z, tileW, tileH, elevationStep),
    tileToScreen(origin.x, origin.y + dTiles, origin.z, tileW, tileH, elevationStep),
    tileToScreen(origin.x + wTiles, origin.y + dTiles, origin.z, tileW, tileH, elevationStep)
  ];
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  return {
    minX: Math.min(...xs),
    minY: Math.min(...ys),
    maxX: Math.max(...xs),
    maxY: Math.max(...ys)
  };
}

export const TILE_BASES = {
  '64x32': { tileW: 64, tileH: 32, elevationStep: 16 },
  '64x64': { tileW: 64, tileH: 64, elevationStep: 24 }
};
