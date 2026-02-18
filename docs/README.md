# Isometric Asset Generator (Static)

A deterministic procedural single-asset generator for isometric city-scape workflows.

## Run locally

Use any static server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Features

- Deterministic generation from seed + params.
- Categories: building, road, vehicle.
- Style packs: vectorFlat, pixelArt, realisticLight.
- Theme import/export JSON; color tokens are theme-driven.
- Export: PNG, SVG, and Params JSON.
- Import params JSON for exact reproduction.
- Session gallery for quick recall.

## Architecture

- `src/core`: RNG, iso projection, geometry helpers, params IO.
- `src/generators`: deterministic geometry emitters.
- `src/stylepacks`: render rules and token mapping.
- `src/renderers`: canvas + SVG output.
- `src/ui`: controls, theme manager, gallery.
