// All geometry lands on integer pixels, including the edges of sloped surfaces.
export function pixelCanvas(width, height, canvas = document.createElement('canvas')) {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  function rect(color, x, y, w = 1, h = 1) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function line(color, x, y, endX, endY, thick = 1) {
    const n = Math.ceil(Math.max(Math.abs(endX - x), Math.abs(endY - y))) || 1;
    for (let i = 0; i <= n; i++) {
      rect(color, x + (endX - x) * i / n, y + (endY - y) * i / n, thick, thick);
    }
  }

  function poly(color, points) {
    const ys = points.filter((_, i) => i % 2);
    for (let y = Math.floor(Math.min(...ys)); y < Math.max(...ys); y++) {
      const xs = [];
      for (let i = 0; i < points.length; i += 2) {
        const j = (i + 2) % points.length;
        const y0 = points[i + 1], y1 = points[j + 1];
        if ((y0 > y + 0.5) !== (y1 > y + 0.5)) {
          xs.push(Math.round(points[i] + (points[j] - points[i]) * (y + 0.5 - y0) / (y1 - y0)));
        }
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i < xs.length; i += 2) rect(color, xs[i], y, xs[i + 1] - xs[i]);
    }
  }

  function oval(color, x, y, rx, ry) {
    for (let i = -ry; i <= ry; i++) {
      const hw = Math.round(rx * Math.sqrt(1 - (i / (ry + 0.25)) ** 2));
      rect(color, x - hw, y + i, 2 * hw + 1);
    }
  }

  function sprite(rows, colors, x, y, scale = 1) {
    for (const [j, row] of rows.entries()) {
      for (let i = 0; i < row.length; i++) {
        const color = colors[row[i]];
        if (color) rect(color, x + i * scale, y + j * scale, scale, scale);
      }
    }
  }

  return { canvas, ctx, rect, line, poly, oval, sprite };
}

export function randomSource(seed) {
  return limit => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed / 2 ** 32) * limit);
  };
}
