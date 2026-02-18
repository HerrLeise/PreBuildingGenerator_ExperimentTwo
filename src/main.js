import { createAssetModel } from './models/assetModel.js';
import { TILE_BASES } from './core/iso.js';
import { exportParamsJSON, importParamsJSON } from './core/paramsIO.js';
import { generateBuildingGeometry } from './generators/buildingGenerator.js';
import { generateRoadGeometry } from './generators/roadGenerator.js';
import { generateVehicleGeometry } from './generators/vehicleGenerator.js';
import { vectorFlat } from './stylepacks/vectorFlat.js';
import { pixelArt } from './stylepacks/pixelArt.js';
import { realisticLight } from './stylepacks/realisticLight.js';
import { renderToCanvas, exportCanvasPNG } from './renderers/canvasRenderer.js';
import { renderToSVGString, exportSVG } from './renderers/svgRenderer.js';
import { buildControls, renderCategoryParams } from './ui/controls.js';
import { addGalleryItem } from './ui/gallery.js';
import { loadDefaultTheme, importThemeFromFile, exportTheme } from './ui/themeManager.js';

const canvas = document.getElementById('sceneCanvas');
const controlsRoot = document.getElementById('controls');
const galleryEl = document.getElementById('gallery');
const statusEl = document.getElementById('status');

buildControls(controlsRoot);
const categoryParamsEl = document.getElementById('categoryParams');

const stylePacks = { vectorFlat, pixelArt, realisticLight };
let themes = {};
let activeTheme;
let currentAsset = createAssetModel();
let currentGeometry = [];

function readCategoryParams(category) {
  const v = (id) => document.getElementById(id);
  if (category === 'building') {
    return {
      footprintWidth: Number(v('p_footprintWidth').value),
      footprintDepth: Number(v('p_footprintDepth').value),
      floors: Number(v('p_floors').value),
      facadeType: v('p_facadeType').value,
      windowDensity: Number(v('p_windowDensity').value),
      roofType: v('p_roofType').value,
      solarPanels: v('p_solarPanels').checked,
      rooftopEquipment: v('p_rooftopEquipment').checked
    };
  }
  if (category === 'road') {
    return {
      roadType: v('p_roadType').value,
      widthTiles: Number(v('p_widthTiles').value),
      lengthTiles: Number(v('p_lengthTiles').value),
      sidewalk: v('p_sidewalk').checked,
      laneMarkings: v('p_laneMarkings').checked
    };
  }
  return {
    vehicleType: v('p_vehicleType').value,
    bodyLength: Number(v('p_bodyLength').value),
    bodyWidth: Number(v('p_bodyWidth').value),
    cargoBox: v('p_cargoBox').checked
  };
}

function generateGeometry(asset) {
  if (asset.category === 'building') return generateBuildingGeometry(asset);
  if (asset.category === 'road') return generateRoadGeometry(asset);
  return generateVehicleGeometry(asset);
}

function render(asset) {
  window.__currentDayNight = asset.dayNight;
  currentGeometry = generateGeometry(asset);
  renderToCanvas(canvas, currentGeometry, activeTheme, stylePacks[asset.stylePackId]);
  statusEl.textContent = `Rendered ${asset.category} | seed ${asset.seed} | style ${asset.stylePackId}`;
}

function captureToGallery(asset) {
  const png = canvas.toDataURL('image/png');
  const snapshot = structuredClone(asset);
  addGalleryItem(galleryEl, {
    imageDataUrl: png,
    label: `${snapshot.category}-${snapshot.seed}`,
    onSelect: () => {
      loadAssetToUI(snapshot);
      currentAsset = snapshot;
      render(currentAsset);
    }
  });
}

function loadAssetToUI(asset) {
  document.getElementById('category').value = asset.category;
  document.getElementById('seed').value = asset.seed;
  document.getElementById('tileBase').value = `${asset.tileBase.tileW}x${asset.tileBase.tileH}`;
  document.getElementById('stylePack').value = asset.stylePackId;
  document.getElementById('dayNight').value = asset.dayNight;
  renderCategoryParams(categoryParamsEl, asset.category, asset.generatorParams);
}

function buildAssetFromUI() {
  const category = document.getElementById('category').value;
  const tileBaseKey = document.getElementById('tileBase').value;
  const generatorParams = readCategoryParams(category);
  return createAssetModel({
    id: crypto.randomUUID(),
    category,
    seed: document.getElementById('seed').value,
    tileBase: TILE_BASES[tileBaseKey],
    footprint: {
      wTiles: generatorParams.footprintWidth ?? 2,
      dTiles: generatorParams.footprintDepth ?? 2
    },
    elevation: 0,
    generatorParams,
    themeId: activeTheme.id,
    stylePackId: document.getElementById('stylePack').value,
    dayNight: Number(document.getElementById('dayNight').value),
    timestamp: Date.now()
  });
}

function downloadText(text, fileName) {
  const blob = new Blob([text], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(a.href);
}

function bindUI() {
  const categoryEl = document.getElementById('category');
  renderCategoryParams(categoryParamsEl, categoryEl.value, {});

  categoryEl.addEventListener('change', () => renderCategoryParams(categoryParamsEl, categoryEl.value, {}));

  document.getElementById('reroll').addEventListener('click', () => {
    document.getElementById('seed').value = String(Date.now());
  });

  document.getElementById('generate').addEventListener('click', () => {
    currentAsset = buildAssetFromUI();
    render(currentAsset);
    captureToGallery(currentAsset);
  });

  document.getElementById('exportPng').addEventListener('click', () => exportCanvasPNG(canvas, `${currentAsset.category}-${currentAsset.seed}.png`));
  document.getElementById('exportSvg').addEventListener('click', () => {
    const svg = renderToSVGString(canvas.width, canvas.height, currentGeometry, activeTheme, stylePacks[currentAsset.stylePackId], currentAsset.dayNight);
    exportSVG(svg, `${currentAsset.category}-${currentAsset.seed}.svg`);
  });
  document.getElementById('exportParams').addEventListener('click', () => downloadText(exportParamsJSON(currentAsset), `${currentAsset.category}-${currentAsset.seed}.params.json`));

  document.getElementById('importParams').addEventListener('click', async () => {
    const file = document.getElementById('paramsFile').files[0];
    if (!file) return;
    currentAsset = importParamsJSON(await file.text());
    if (themes[currentAsset.themeId]) activeTheme = themes[currentAsset.themeId];
    loadAssetToUI(currentAsset);
    render(currentAsset);
    captureToGallery(currentAsset);
  });

  document.getElementById('importTheme').addEventListener('click', async () => {
    const file = document.getElementById('themeFile').files[0];
    if (!file) return;
    const theme = await importThemeFromFile(file);
    themes[theme.id] = theme;
    activeTheme = theme;
    statusEl.textContent = `Imported theme: ${theme.name}`;
  });

  document.getElementById('exportTheme').addEventListener('click', () => exportTheme(activeTheme));
}

async function init() {
  activeTheme = await loadDefaultTheme();
  themes[activeTheme.id] = activeTheme;
  bindUI();
  currentAsset = buildAssetFromUI();
  render(currentAsset);
}

init();
