import { tileToScreen } from '../core/iso.js';

export function generateRoadGeometry(assetModel) {
  const { tileBase, elevation, generatorParams } = assetModel;
  const type = generatorParams.roadType ?? 'straight';
  const sidewalk = Boolean(generatorParams.sidewalk);
  const laneMarkings = Boolean(generatorParams.laneMarkings);
  const width = Number(generatorParams.widthTiles ?? 3);
  const length = Number(generatorParams.lengthTiles ?? 4);
  const t = (x, y, z) => tileToScreen(x, y, z, tileBase.tileW, tileBase.tileH, tileBase.elevationStep);
  const geometry = [];

  if (type === 'straight') {
    geometry.push({ type: 'poly', points: [t(0, 0, elevation), t(length, 0, elevation), t(length, width, elevation), t(0, width, elevation)], role: 'road.surface' });
  } else if (type === 'curve') {
    geometry.push({ type: 'poly', points: [t(0, 0, elevation), t(length, 0, elevation), t(length, 1, elevation), t(1, 1, elevation), t(1, width, elevation), t(0, width, elevation)], role: 'road.surface' });
  } else {
    geometry.push({ type: 'poly', points: [t(0, 1, elevation), t(length, 1, elevation), t(length, 2, elevation), t(0, 2, elevation)], role: 'road.surface' });
    geometry.push({ type: 'poly', points: [t(1, 0, elevation), t(2, 0, elevation), t(2, length, elevation), t(1, length, elevation)], role: 'road.surface' });
  }

  if (sidewalk) {
    geometry.push({ type: 'poly', points: [t(-0.2, -0.2, elevation + 0.04), t(length + 0.2, -0.2, elevation + 0.04), t(length + 0.2, width + 0.2, elevation + 0.04), t(-0.2, width + 0.2, elevation + 0.04)], role: 'road.sidewalk' });
  }

  if (laneMarkings) {
    for (let i = 0.6; i < length; i += 1) {
      geometry.push({ type: 'poly', points: [t(i, width / 2 - 0.05, elevation + 0.02), t(i + 0.4, width / 2 - 0.05, elevation + 0.02), t(i + 0.4, width / 2 + 0.05, elevation + 0.02), t(i, width / 2 + 0.05, elevation + 0.02)], role: 'road.marking' });
    }
  }

  return geometry;
}
