export function buildControls(container) {
  container.innerHTML = `
    <fieldset>
      <label>Category<select id="category"><option value="building">building</option><option value="road">road</option><option value="vehicle">vehicle</option></select></label>
      <label>Seed<input id="seed" type="text" value="1001" /></label>
      <div class="btn-row"><button id="reroll">Reroll Seed</button><button id="generate">Generate</button></div>
      <label>Tile Base<select id="tileBase"><option value="64x32">64x32</option><option value="64x64">64x64</option></select></label>
      <label>Style Pack<select id="stylePack"><option value="vectorFlat">vectorFlat</option><option value="pixelArt">pixelArt</option><option value="realisticLight">realisticLight</option></select></label>
      <label>Day/Night <input id="dayNight" type="range" min="0" max="1" step="0.01" value="0.5" /></label>
    </fieldset>

    <fieldset>
      <h4>Category Params</h4>
      <div id="categoryParams"></div>
    </fieldset>

    <fieldset>
      <h4>Theme</h4>
      <input id="themeFile" type="file" accept=".json,application/json" />
      <div class="btn-row"><button id="importTheme">Import Theme</button><button id="exportTheme">Export Theme</button></div>
    </fieldset>

    <fieldset>
      <h4>Export / Import</h4>
      <div class="btn-row-3"><button id="exportPng">PNG</button><button id="exportSvg">SVG</button><button id="exportParams">Params</button></div>
      <input id="paramsFile" type="file" accept=".json,application/json" />
      <button id="importParams">Import Params JSON</button>
    </fieldset>
  `;
}

export function renderCategoryParams(container, category, params = {}) {
  if (category === 'building') {
    container.innerHTML = `
      <label>Footprint Width<input id="p_footprintWidth" type="number" min="1" max="8" value="${params.footprintWidth ?? 2}" /></label>
      <label>Footprint Depth<input id="p_footprintDepth" type="number" min="1" max="8" value="${params.footprintDepth ?? 2}" /></label>
      <label>Floors<input id="p_floors" type="number" min="1" max="20" value="${params.floors ?? 6}" /></label>
      <label>Facade<select id="p_facadeType"><option>glass-heavy</option><option>concrete</option><option selected>mixed</option></select></label>
      <label>Window Density<input id="p_windowDensity" type="range" min="0" max="1" step="0.05" value="${params.windowDensity ?? 0.7}" /></label>
      <label>Roof<select id="p_roofType"><option>flat</option><option>gable</option><option>glass</option></select></label>
      <label><input id="p_solarPanels" type="checkbox" ${params.solarPanels ? 'checked' : ''}/> Solar Panels</label>
      <label><input id="p_rooftopEquipment" type="checkbox" ${params.rooftopEquipment ? 'checked' : ''}/> Rooftop Equipment</label>
    `;
  } else if (category === 'road') {
    container.innerHTML = `
      <label>Road Type<select id="p_roadType"><option>straight</option><option>curve</option><option>intersection</option></select></label>
      <label>Width Tiles<input id="p_widthTiles" type="number" min="2" max="8" value="${params.widthTiles ?? 3}" /></label>
      <label>Length Tiles<input id="p_lengthTiles" type="number" min="2" max="8" value="${params.lengthTiles ?? 4}" /></label>
      <label><input id="p_sidewalk" type="checkbox" ${params.sidewalk ? 'checked' : ''}/> Sidewalk</label>
      <label><input id="p_laneMarkings" type="checkbox" ${params.laneMarkings ? 'checked' : ''}/> Lane Markings</label>
    `;
  } else {
    container.innerHTML = `
      <label>Vehicle Type<select id="p_vehicleType"><option>car</option><option>truck</option></select></label>
      <label>Body Length<input id="p_bodyLength" type="number" min="1" max="3" step="0.1" value="${params.bodyLength ?? 1.4}" /></label>
      <label>Body Width<input id="p_bodyWidth" type="number" min="0.6" max="1.6" step="0.05" value="${params.bodyWidth ?? 0.9}" /></label>
      <label><input id="p_cargoBox" type="checkbox" ${params.cargoBox ? 'checked' : ''}/> Cargo Box</label>
    `;
  }
}
