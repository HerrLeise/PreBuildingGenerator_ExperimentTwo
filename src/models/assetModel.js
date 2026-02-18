export function createAssetModel(overrides = {}) {
  return {
    id: overrides.id ?? crypto.randomUUID(),
    category: overrides.category ?? 'building',
    seed: overrides.seed ?? '1001',
    tileBase: overrides.tileBase ?? { tileW: 64, tileH: 32, elevationStep: 16 },
    footprint: overrides.footprint ?? { wTiles: 2, dTiles: 2 },
    elevation: Number.isInteger(overrides.elevation) ? overrides.elevation : 0,
    generatorParams: overrides.generatorParams ?? {},
    themeId: overrides.themeId ?? 'default',
    stylePackId: overrides.stylePackId ?? 'vectorFlat',
    dayNight: typeof overrides.dayNight === 'number' ? overrides.dayNight : 0.5,
    timestamp: overrides.timestamp ?? Date.now()
  };
}
