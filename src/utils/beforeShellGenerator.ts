/**
 * Generates perspective-matched architectural bare-shell / pre-renovation
 * states on an offscreen HTML5 Canvas so every Before & After comparison
 * aligns structurally with its finished room geometry.
 */

export type RoomShellPreset =
  | 'bedroom'
  | 'kitchen'
  | 'apartment'
  | 'dining'
  | 'complete-home';

const shellCache = new Map<RoomShellPreset, string>();

function addPlasterNoise(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  intensity = 14
) {
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  let seed = 1337;
  for (let i = 0; i < data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const n = ((seed & 0xff) / 255 - 0.5) * intensity;
    data[i] = Math.max(0, Math.min(255, data[i] + n));
    data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n));
    data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n));
  }
  ctx.putImageData(imageData, 0, 0);
}

function drawPerspectiveGrid(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number,
  x4: number,
  y4: number,
  rows: number,
  cols: number,
  strokeStyle: string
) {
  ctx.save();
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = 1;
  for (let i = 0; i <= rows; i++) {
    const t = i / rows;
    const lx = x1 + (x4 - x1) * t;
    const ly = y1 + (y4 - y1) * t;
    const rx = x2 + (x3 - x2) * t;
    const ry = y2 + (y3 - y2) * t;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(rx, ry);
    ctx.stroke();
  }
  for (let j = 0; j <= cols; j++) {
    const s = j / cols;
    const tx = x1 + (x2 - x1) * s;
    const ty = y1 + (y2 - y1) * s;
    const bx = x4 + (x3 - x4) * s;
    const by = y4 + (y3 - y4) * s;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(bx, by);
    ctx.stroke();
  }
  ctx.restore();
}

export function getBareShellDataUrl(preset: RoomShellPreset): string {
  const cached = shellCache.get(preset);
  if (cached) return cached;

  if (typeof document === 'undefined') return '';

  const w = 1280;
  const h = 800;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Base raw cement plaster wall fill
  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, '#9a9b97');
  baseGrad.addColorStop(0.55, '#868883');
  baseGrad.addColorStop(1, '#6f716c');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  if (preset === 'bedroom') {
    // Matches luxury_bedroom_suite: large window on left, back-left corner, headboard wall on right
    // Ceiling slab
    ctx.fillStyle = '#7c7e79';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, 90);
    ctx.lineTo(440, 210);
    ctx.lineTo(0, 85);
    ctx.closePath();
    ctx.fill();

    // Left window opening
    const winGrad = ctx.createLinearGradient(0, 120, 220, 620);
    winGrad.addColorStop(0, '#dfe3dc');
    winGrad.addColorStop(1, '#b8bdb5');
    ctx.fillStyle = winGrad;
    ctx.beginPath();
    ctx.moveTo(20, 120);
    ctx.lineTo(240, 215);
    ctx.lineTo(240, 560);
    ctx.lineTo(20, 650);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3b3d3a';
    ctx.lineWidth = 8;
    ctx.stroke();

    // Right main bare plaster wall (future walnut & headboard wall)
    const wallGrad = ctx.createLinearGradient(440, 180, w, 650);
    wallGrad.addColorStop(0, '#8b8d87');
    wallGrad.addColorStop(1, '#757772');
    ctx.fillStyle = wallGrad;
    ctx.beginPath();
    ctx.moveTo(440, 210);
    ctx.lineTo(w, 90);
    ctx.lineTo(w, 690);
    ctx.lineTo(440, 535);
    ctx.closePath();
    ctx.fill();

    // Raw screed floor with daylight reflection from left window
    const floorGrad = ctx.createLinearGradient(0, 550, w, h);
    floorGrad.addColorStop(0, '#9ea099');
    floorGrad.addColorStop(0.5, '#7c7d78');
    floorGrad.addColorStop(1, '#686965');
    ctx.fillStyle = floorGrad;
    ctx.beginPath();
    ctx.moveTo(0, 660);
    ctx.lineTo(440, 535);
    ctx.lineTo(w, 690);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    drawPerspectiveGrid(ctx, 440, 535, w, 690, w, h, 0, h, 8, 10, 'rgba(30,32,30,0.08)');
    // Electrical conduit chases on headboard wall
    ctx.strokeStyle = 'rgba(42,44,40,0.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(640, 280);
    ctx.lineTo(640, 460);
    ctx.moveTo(980, 240);
    ctx.lineTo(980, 480);
    ctx.moveTo(640, 460);
    ctx.lineTo(980, 480);
    ctx.stroke();
  } else if (preset === 'kitchen') {
    // Matches luxury_modular_kitchen: frontal elevation, tall pantry on right, window opening far right, island footprint front
    ctx.fillStyle = '#8b8d88';
    ctx.fillRect(0, 0, w, 125); // ceiling soffit

    // Back wall bare plaster & brick chase
    ctx.fillStyle = '#7e807b';
    ctx.fillRect(140, 125, 980, 470);

    // Plumbing & drainage points in back wall + island floor stub
    ctx.strokeStyle = 'rgba(45,47,44,0.5)';
    ctx.lineWidth = 4;
    ctx.strokeRect(210, 165, 620, 170);
    ctx.strokeRect(860, 165, 220, 415);

    // Plumbing pipe stubs on wall
    ctx.fillStyle = '#4c4e4a';
    ctx.fillRect(590, 415, 16, 48);
    ctx.fillRect(635, 415, 16, 48);

    // Right garden window rough opening
    const rWin = ctx.createLinearGradient(1120, 110, w, 650);
    rWin.addColorStop(0, '#dde2da');
    rWin.addColorStop(1, '#aeb4aa');
    ctx.fillStyle = rWin;
    ctx.fillRect(1120, 115, 160, 535);
    ctx.strokeStyle = '#383a37';
    ctx.lineWidth = 6;
    ctx.strokeRect(1120, 115, 160, 535);

    // Raw concrete floor with island layout chalk markings
    const kFloor = ctx.createLinearGradient(0, 595, 0, h);
    kFloor.addColorStop(0, '#787a75');
    kFloor.addColorStop(1, '#636560');
    ctx.fillStyle = kFloor;
    ctx.fillRect(0, 595, w, h - 595);

    drawPerspectiveGrid(ctx, 140, 595, 1120, 595, w, h, 0, h, 6, 12, 'rgba(255,255,255,0.06)');
    // Island footprint chalk outline on screed floor
    ctx.setLineDash([10, 8]);
    ctx.strokeStyle = 'rgba(247,244,238,0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(285, 625, 760, 130);
    ctx.setLineDash([]);
  } else if (preset === 'dining') {
    // Matches luxury_villa_dining: tall windows left, double-height wall center, mezzanine balcony right
    ctx.fillStyle = '#8d8f8a';
    ctx.fillRect(0, 0, w, h);

    // Tall left window grid
    const dWin = ctx.createLinearGradient(0, 0, 340, 620);
    dWin.addColorStop(0, '#e3e6df');
    dWin.addColorStop(1, '#b7bdb3');
    ctx.fillStyle = dWin;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(340, 75);
    ctx.lineTo(340, 595);
    ctx.lineTo(0, 680);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3c3e3b';
    ctx.lineWidth = 7;
    ctx.stroke();

    // Double-height raw concrete center wall
    ctx.fillStyle = '#848681';
    ctx.fillRect(340, 0, 480, 600);

    // Right mezzanine concrete slab opening
    ctx.fillStyle = '#6c6e69';
    ctx.fillRect(820, 0, 460, 210);
    ctx.fillStyle = '#92948e';
    ctx.fillRect(820, 210, 460, 38); // slab edge
    ctx.fillStyle = '#767873';
    ctx.fillRect(820, 248, 460, 352);

    // Raw floor screed
    const dFloor = ctx.createLinearGradient(0, 595, w, h);
    dFloor.addColorStop(0, '#9fa199');
    dFloor.addColorStop(0.6, '#7b7d77');
    dFloor.addColorStop(1, '#666863');
    ctx.fillStyle = dFloor;
    ctx.beginPath();
    ctx.moveTo(0, 680);
    ctx.lineTo(340, 595);
    ctx.lineTo(w, 595);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    drawPerspectiveGrid(ctx, 340, 595, w, 595, w, h, 0, h, 7, 10, 'rgba(30,32,30,0.08)');
  } else {
    // Apartment & Complete Home panoramic architectural bare shell
    ctx.fillStyle = '#7e807b';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(960, 170);
    ctx.lineTo(320, 170);
    ctx.closePath();
    ctx.fill();

    // Left wall & balcony opening
    ctx.fillStyle = '#c8cdc4';
    ctx.beginPath();
    ctx.moveTo(40, 95);
    ctx.lineTo(290, 185);
    ctx.lineTo(290, 545);
    ctx.lineTo(40, 635);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3a3c39';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Back center bare wall
    ctx.fillStyle = '#898b85';
    ctx.fillRect(320, 170, 640, 390);

    // Right wall with conduit boxes
    ctx.fillStyle = '#747671';
    ctx.beginPath();
    ctx.moveTo(960, 170);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, h);
    ctx.lineTo(960, 560);
    ctx.closePath();
    ctx.fill();

    // Floor slab
    ctx.fillStyle = '#7b7d78';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(320, 560);
    ctx.lineTo(960, 560);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    drawPerspectiveGrid(ctx, 320, 560, 960, 560, w, h, 0, h, 8, 10, 'rgba(255,255,255,0.07)');
  }

  // Subtle architectural survey dimension lines across shell
  ctx.strokeStyle = 'rgba(247,244,238,0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(56, 48);
  ctx.lineTo(w - 56, 48);
  ctx.moveTo(56, 42);
  ctx.lineTo(56, 54);
  ctx.moveTo(w - 56, 42);
  ctx.lineTo(w - 56, 54);
  ctx.stroke();

  addPlasterNoise(ctx, w, h, 14);

  const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
  shellCache.set(preset, dataUrl);
  return dataUrl;
}
