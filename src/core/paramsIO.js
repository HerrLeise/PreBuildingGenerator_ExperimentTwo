import { createAssetModel } from '../models/assetModel.js';

export function exportParamsJSON(assetModel) {
  return JSON.stringify(assetModel, null, 2);
}

export function importParamsJSON(json) {
  const parsed = JSON.parse(json);
  return createAssetModel(parsed);
}
