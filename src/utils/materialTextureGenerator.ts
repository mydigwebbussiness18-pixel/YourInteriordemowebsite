/**
 * Generates high-resolution tactile close-up material texture swatches
 * on HTML5 Canvas for the Materials & Finishes Showcase.
 */

export type MaterialSwatchKey =
  | 'marble'
  | 'wood'
  | 'laminate'
  | 'wall'
  | 'fabric'
  | 'lighting'
  | 'tile'
  | 'hardware';

const swatchCache = new Map<MaterialSwatchKey, string>();

export function getMaterialSwatchDataUrl(key: MaterialSwatchKey): string {
  const cached = swatchCache.get(key);
  if (cached) return cached;
  if (typeof document === 'undefined') return '';

  const w = 640;
  const h = 480;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  if (key === 'marble') {
    // Deep forest green & ivory veined marble
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#182b23');
    g.addColorStop(0.5, '#1e352b');
    g.addColorStop(1, '#112019');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (let v = 0; v < 14; v++) {
      ctx.beginPath();
      let x = (v * 67) % w;
      let y = 0;
      ctx.moveTo(x, y);
      for (let step = 0; step < 14; step++) {
        x += Math.sin(step * 0.9 + v) * 32 + 12;
        y += h / 12;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle =
        v % 3 === 0 ? 'rgba(214, 186, 138, 0.35)' : 'rgba(247, 244, 238, 0.22)';
      ctx.lineWidth = v % 2 === 0 ? 1.8 : 0.8;
      ctx.stroke();
    }
  } else if (key === 'wood') {
    // Fluted natural walnut timber slats
    const slats = 14;
    const sw = w / slats;
    for (let i = 0; i < slats; i++) {
      const gx = i * sw;
      const slatGrad = ctx.createLinearGradient(gx, 0, gx + sw, 0);
      slatGrad.addColorStop(0, '#2c1e15');
      slatGrad.addColorStop(0.25, '#593e2e');
      slatGrad.addColorStop(0.6, '#6e4e3b');
      slatGrad.addColorStop(0.9, '#3b281d');
      slatGrad.addColorStop(1, '#1e140e');
      ctx.fillStyle = slatGrad;
      ctx.fillRect(gx, 0, sw, h);

      ctx.strokeStyle = 'rgba(255,235,215,0.06)';
      for (let gLine = 0; gLine < 5; gLine++) {
        ctx.beginPath();
        const lx = gx + 6 + gLine * (sw / 6);
        ctx.moveTo(lx, 0);
        ctx.bezierCurveTo(lx + 3, h * 0.33, lx - 3, h * 0.66, lx, h);
        ctx.stroke();
      }
    }
  } else if (key === 'laminate') {
    // Matte architectural sage-charcoal fluted & silk laminate layers
    ctx.fillStyle = '#e8e2d6';
    ctx.fillRect(0, 0, w, h);
    const layers = [
      { x: 40, y: 40, w: 320, h: 400, c1: '#23362d', c2: '#182820' },
      { x: 180, y: 80, w: 300, h: 360, c1: '#6e8272', c2: '#566859' },
      { x: 320, y: 120, w: 280, h: 320, c1: '#d8cfc0', c2: '#c9beac' },
    ];
    layers.forEach((l) => {
      ctx.shadowColor = 'rgba(15,29,23,0.22)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetX = -8;
      ctx.shadowOffsetY = 12;
      const lg = ctx.createLinearGradient(l.x, l.y, l.x + l.w, l.y + l.h);
      lg.addColorStop(0, l.c1);
      lg.addColorStop(1, l.c2);
      ctx.fillStyle = lg;
      ctx.fillRect(l.x, l.y, l.w, l.h);
    });
    ctx.shadowColor = 'transparent';
  } else if (key === 'wall') {
    // Textured warm ivory limewash plaster
    const wg = ctx.createRadialGradient(w * 0.35, h * 0.3, 40, w * 0.5, h * 0.5, w * 0.8);
    wg.addColorStop(0, '#f3ede2');
    wg.addColorStop(0.6, '#e2d9c8');
    wg.addColorStop(1, '#cfc3ae');
    ctx.fillStyle = wg;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 45; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(110,80,61,0.06)';
      ctx.beginPath();
      ctx.ellipse(
        (i * 97) % w,
        (i * 59) % h,
        90 + (i % 50),
        35 + (i % 25),
        (i % 6) * 0.3,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  } else if (key === 'fabric') {
    // Sage green & warm bouclé linen weave
    ctx.fillStyle = '#738576';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 6) {
      ctx.fillStyle = y % 12 === 0 ? 'rgba(247,244,238,0.14)' : 'rgba(22,42,34,0.16)';
      ctx.fillRect(0, y, w, 3);
    }
    for (let x = 0; x < w; x += 6) {
      ctx.fillStyle = x % 12 === 0 ? 'rgba(247,244,238,0.11)' : 'rgba(22,42,34,0.12)';
      ctx.fillRect(x, 0, 3, h);
    }
  } else if (key === 'lighting') {
    // Warm architectural alabaster & brass cove illumination
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#161b18');
    bg.addColorStop(1, '#2a241d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    const glow = ctx.createRadialGradient(w * 0.5, h * 0.45, 16, w * 0.5, h * 0.45, 220);
    glow.addColorStop(0, 'rgba(255, 232, 186, 0.95)');
    glow.addColorStop(0.35, 'rgba(214, 186, 138, 0.45)');
    glow.addColorStop(1, 'rgba(214, 186, 138, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    // Brass ring silhouette
    ctx.strokeStyle = '#d6ba8a';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.45, 92, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#faf3e4';
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.45, 42, 0, Math.PI * 2);
    ctx.fill();
  } else if (key === 'tile') {
    // Travertine & modern porcelain slab joints
    ctx.fillStyle = '#ddd3c2';
    ctx.fillRect(0, 0, w, h);
    const tiles = [
      [0, 0, 318, 238],
      [322, 0, 318, 238],
      [0, 242, 210, 238],
      [214, 242, 426, 238],
    ];
    tiles.forEach(([tx, ty, tw, th], idx) => {
      const tg = ctx.createLinearGradient(tx, ty, tx + tw, ty + th);
      tg.addColorStop(0, idx % 2 === 0 ? '#ebe4d6' : '#e0d6c4');
      tg.addColorStop(1, '#cfc3ae');
      ctx.fillStyle = tg;
      ctx.fillRect(tx, ty, tw, th);
    });
  } else {
    // Brushed champagne gold & bronze architectural hardware
    const hg = ctx.createLinearGradient(0, 0, w, h);
    hg.addColorStop(0, '#27231e');
    hg.addColorStop(1, '#171a17');
    ctx.fillStyle = hg;
    ctx.fillRect(0, 0, w, h);
    const bar = ctx.createLinearGradient(180, 100, 240, 380);
    bar.addColorStop(0, '#e3cb9f');
    bar.addColorStop(0.5, '#b89458');
    bar.addColorStop(1, '#8c6d3b');
    ctx.fillStyle = bar;
    ctx.fillRect(210, 90, 24, 300);
    ctx.beginPath();
    ctx.arc(390, 240, 56, 0, Math.PI * 2);
    ctx.fill();
  }

  const url = canvas.toDataURL('image/jpeg', 0.88);
  swatchCache.set(key, url);
  return url;
}
