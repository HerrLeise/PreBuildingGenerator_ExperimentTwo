export function renderToCanvas(canvas, geometry, theme, stylePack) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stylePack.canvasPre?.(ctx);
  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height * 0.6);

  const sorted = [...geometry].sort((a, b) => {
    const ay = a.points?.reduce((s, p) => s + p.y, 0) ?? 0;
    const by = b.points?.reduce((s, p) => s + p.y, 0) ?? 0;
    return ay - by;
  });

  for (const geom of sorted) {
    if (geom.type !== 'poly' || !geom.points) continue;
    const style = stylePack.styleFor(geom, theme, window.__currentDayNight ?? 0.5);
    ctx.beginPath();
    geom.points.forEach((p, i) => {
      const px = style.pixelSnap ? Math.round(p.x) : p.x;
      const py = style.pixelSnap ? Math.round(p.y) : p.y;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.closePath();

    if (style.gradient) {
      const ys = geom.points.map((p) => p.y);
      const grad = ctx.createLinearGradient(0, Math.min(...ys), 0, Math.max(...ys));
      grad.addColorStop(0, style.fill);
      grad.addColorStop(1, '#101820');
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = style.fill;
    }
    ctx.globalAlpha = style.opacity ?? 1;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = style.stroke;
    ctx.lineWidth = style.strokeWidth;
    ctx.stroke();
  }

  ctx.restore();
}

export function exportCanvasPNG(canvas, fileName = 'asset.png') {
  canvas.toBlob((blob) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(a.href);
  });
}
