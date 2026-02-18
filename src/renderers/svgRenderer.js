export function renderToSVGString(width, height, geometry, theme, stylePack, dayNight = 0.5) {
  const defs = stylePack.svgExtraDefs?.() ?? '';
  const polygons = geometry.map((geom) => {
    if (geom.type !== 'poly' || !geom.points) return '';
    const style = stylePack.styleFor(geom, theme, dayNight);
    const points = geom.points.map((p) => `${(p.x + width / 2).toFixed(2)},${(p.y + height * 0.6).toFixed(2)}`).join(' ');
    const fill = style.gradient ? `url(#isoGrad)` : style.fill;
    return `<polygon points="${points}" fill="${fill}" stroke="${style.stroke}" stroke-width="${style.strokeWidth}" opacity="${style.opacity ?? 1}" />`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs>${defs}</defs>${polygons}</svg>`;
}

export function exportSVG(svg, fileName = 'asset.svg') {
  const blob = new Blob([svg], { type: 'image/svg+xml' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(a.href);
}
