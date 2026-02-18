import { createRng } from '../core/rng.js';
import { prism } from '../core/geometry.js';
import { tileToScreen } from '../core/iso.js';

export function generateBuildingGeometry(assetModel) {
  const { seed, tileBase, elevation, generatorParams } = assetModel;
  const rng = createRng(seed);
  const footprintWidth = Number(generatorParams.footprintWidth ?? assetModel.footprint.wTiles ?? 2);
  const footprintDepth = Number(generatorParams.footprintDepth ?? assetModel.footprint.dTiles ?? 2);
  const floors = Number(generatorParams.floors ?? 6);
  const facadeType = generatorParams.facadeType ?? 'mixed';
  const windowDensity = Number(generatorParams.windowDensity ?? 0.7);
  const roofType = generatorParams.roofType ?? 'flat';
  const solarPanels = Boolean(generatorParams.solarPanels);
  const rooftopEquipment = Boolean(generatorParams.rooftopEquipment);

  const geometry = prism({ x: 0, y: 0, z: elevation, w: footprintWidth, d: footprintDepth, h: floors }, tileBase, 'building');

  const floorHeight = 1;
  for (let fx = 0; fx < footprintWidth; fx += 1) {
    for (let f = 1; f < floors; f += floorHeight) {
      if (rng.next() > windowDensity) continue;
      const p1 = tileToScreen(fx + 0.15, 0, elevation + f + 0.2, tileBase.tileW, tileBase.tileH, tileBase.elevationStep);
      const p2 = tileToScreen(fx + 0.85, 0, elevation + f + 0.2, tileBase.tileW, tileBase.tileH, tileBase.elevationStep);
      const p3 = tileToScreen(fx + 0.85, 0, elevation + f + 0.8, tileBase.tileW, tileBase.tileH, tileBase.elevationStep);
      const p4 = tileToScreen(fx + 0.15, 0, elevation + f + 0.8, tileBase.tileW, tileBase.tileH, tileBase.elevationStep);
      geometry.push({ type: 'poly', points: [p1, p2, p3, p4], role: facadeType === 'glass-heavy' ? 'building.window.glass' : 'building.window' });
    }
  }

  if (roofType === 'gable') {
    const a = tileToScreen(0, 0, elevation + floors, tileBase.tileW, tileBase.tileH, tileBase.elevationStep);
    const b = tileToScreen(footprintWidth, 0, elevation + floors, tileBase.tileW, tileBase.tileH, tileBase.elevationStep);
    const c = tileToScreen(footprintWidth / 2, footprintDepth / 2, elevation + floors + 1.2, tileBase.tileW, tileBase.tileH, tileBase.elevationStep);
    geometry.push({ type: 'poly', points: [a, b, c], role: 'building.roof.gable' });
  }

  if (roofType === 'glass') {
    geometry.push({ ...geometry[0], role: 'building.glass.roof' });
  }

  if (solarPanels) {
    const p1 = tileToScreen(0.2, 0.2, elevation + floors + 0.03, tileBase.tileW, tileBase.tileH, tileBase.elevationStep);
    const p2 = tileToScreen(footprintWidth - 0.2, 0.2, elevation + floors + 0.03, tileBase.tileW, tileBase.tileH, tileBase.elevationStep);
    const p3 = tileToScreen(footprintWidth - 0.2, footprintDepth - 0.5, elevation + floors + 0.03, tileBase.tileW, tileBase.tileH, tileBase.elevationStep);
    const p4 = tileToScreen(0.2, footprintDepth - 0.5, elevation + floors + 0.03, tileBase.tileW, tileBase.tileH, tileBase.elevationStep);
    geometry.push({ type: 'poly', points: [p1, p2, p3, p4], role: 'building.solar' });
  }

  if (rooftopEquipment) {
    geometry.push(...prism({ x: 0.2, y: 0.2, z: elevation + floors, w: 0.6, d: 0.6, h: 0.7 }, tileBase, 'building.equipment'));
  }

  return geometry;
}
