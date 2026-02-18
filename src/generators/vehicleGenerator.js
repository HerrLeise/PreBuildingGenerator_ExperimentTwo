import { prism } from '../core/geometry.js';

export function generateVehicleGeometry(assetModel) {
  const { tileBase, elevation, generatorParams } = assetModel;
  const vehicleType = generatorParams.vehicleType ?? 'car';
  const bodyLength = Number(generatorParams.bodyLength ?? (vehicleType === 'truck' ? 2.2 : 1.4));
  const bodyWidth = Number(generatorParams.bodyWidth ?? 0.9);
  const hasCargo = Boolean(generatorParams.cargoBox);

  const geometry = [];
  geometry.push(...prism({ x: 0, y: 0, z: elevation, w: bodyLength, d: bodyWidth, h: 0.45 }, tileBase, 'vehicle.body'));
  geometry.push(...prism({ x: 0.2, y: 0.1, z: elevation + 0.45, w: bodyLength * 0.5, d: bodyWidth * 0.8, h: 0.25 }, tileBase, 'vehicle.cabin'));

  if (vehicleType === 'truck' && hasCargo) {
    geometry.push(...prism({ x: bodyLength * 0.55, y: 0.06, z: elevation + 0.45, w: bodyLength * 0.42, d: bodyWidth * 0.86, h: 0.3 }, tileBase, 'vehicle.cargo'));
  }

  const wheels = [
    { x: 0.15, y: -0.05 },
    { x: bodyLength - 0.28, y: -0.05 },
    { x: 0.15, y: bodyWidth - 0.1 },
    { x: bodyLength - 0.28, y: bodyWidth - 0.1 }
  ];
  wheels.forEach((w) => {
    geometry.push(...prism({ x: w.x, y: w.y, z: elevation - 0.02, w: 0.14, d: 0.14, h: 0.16 }, tileBase, 'vehicle.wheel'));
  });

  return geometry;
}
