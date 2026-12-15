// PRISMWRIGHT renderer — clean spacious board first: big perspective
// hue-pool tiles, few units, one rainbow beam, priced options below.
// Canvas 1024x640, classic script, no assets, no network.
const INK = '#263238';
const PAPER = '#fff8e7';
const HUE_FILL = { R: '#ef5350', O: '#ffa726', Y: '#ffee58', G: '#66bb6a',
  B: '#42a5f5', V: '#ab47bc', '.': '#f5f0e1' };
// Tile hues, 8 cols x 5 rows. Pools: red 5, green 6, blue 6,
// yellow 6, violet 6 — counted from this map, labelled on sheet.
const TILES = [
  'RRGYYVV.',
  'RRGBBYV.',
  'RGGBBYY.',
  '.GBB.YV.',
  '..G.VV..',
];
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function text(ctx, s, x, y, size, color, align, weight) {
  ctx.fillStyle = color;
  ctx.font = (weight || 800) + ' ' + size + 'px system-ui, sans-serif';
  ctx.textAlign = align || 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}
function pill(ctx, s, x, y, bg, fg, size) {
  ctx.font = '800 ' + (size || 13) + 'px system-ui, sans-serif';
  const w = ctx.measureText(s).width + 18;
  rr(ctx, x - w / 2, y - 13, w, 26, 13);
  ctx.fillStyle = bg; ctx.fill();
  ctx.strokeStyle = 'rgba(38,50,56,.35)'; ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, s, x, y + 1, size || 13, fg, 'center');
  return w;
}
const BOARD = { tl: [218, 122], tr: [798, 122], br: [862, 436], bl: [154, 436] };
const COLS = 8, ROWS = 5;
function boardPoint(u, v) {
  const topX = BOARD.tl[0] + (BOARD.tr[0] - BOARD.tl[0]) * u;
  const botX = BOARD.bl[0] + (BOARD.br[0] - BOARD.bl[0]) * u;
  const vv = Math.pow(v, 1.18);
  return [topX + (botX - topX) * vv,
    BOARD.tl[1] + (BOARD.bl[1] - BOARD.tl[1]) * vv];
}
function tileCenter(col, row) {
  return boardPoint((col + 0.5) / COLS, (row + 0.5) / ROWS);
}
function drawTile(ctx, col, row, fill) {
  const p1 = boardPoint(col / COLS, row / ROWS);
  const p2 = boardPoint((col + 1) / COLS, row / ROWS);
  const p3 = boardPoint((col + 1) / COLS, (row + 1) / ROWS);
  const p4 = boardPoint(col / COLS, (row + 1) / ROWS);
  ctx.beginPath();
  ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]);
  ctx.lineTo(p3[0], p3[1]); ctx.lineTo(p4[0], p4[1]);
  ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2.5; ctx.stroke();
}
function eyes(ctx, x, y, gap, r) {
  for (const dx of [-gap, gap]) {
    ctx.beginPath(); ctx.arc(x + dx, y, r, 0, 7);
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.beginPath(); ctx.arc(x + dx, y + 1, r * 0.45, 0, 7);
    ctx.fillStyle = INK; ctx.fill();
  }
}
function hpBar(ctx, x, y, frac, w) {
  rr(ctx, x - w / 2, y, w, 7, 3);
  ctx.fillStyle = 'rgba(38,50,56,.55)'; ctx.fill();
  rr(ctx, x - w / 2 + 1, y + 1, (w - 2) * frac, 5, 2);
  ctx.fillStyle = frac > 0.4 ? '#7ed957' : '#ff5964'; ctx.fill();
}
function drawFox(ctx, x, y, s) {
  ctx.beginPath(); ctx.ellipse(x, y, 27 * s, 25 * s, 0, 0, 7);
  ctx.fillStyle = '#e53935'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  for (const dx of [-18, 18]) {
    ctx.beginPath();
    ctx.moveTo(x + (dx - 9) * s, y - 16 * s);
    ctx.lineTo(x + dx * s, y - 42 * s);
    ctx.lineTo(x + (dx + 10) * s, y - 14 * s);
    ctx.closePath(); ctx.fillStyle = '#b71c1c'; ctx.fill(); ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(x, y + 10 * s, 14 * s, 11 * s, 0, 0, 7);
  ctx.fillStyle = '#fff3e0'; ctx.fill();
  eyes(ctx, x, y - 7 * s, 10 * s, 5.5 * s);
  ctx.beginPath(); ctx.ellipse(x, y + 7 * s, 5 * s, 3.5 * s, 0, 0, 7);
  ctx.fillStyle = INK; ctx.fill();
}
function drawBird(ctx, x, y, s) {
  ctx.beginPath(); ctx.ellipse(x, y, 24 * s, 27 * s, 0, 0, 7);
  ctx.fillStyle = '#43a047'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x - 20 * s, y + 4 * s, 10 * s, 18 * s, 0.5, 0, 7);
  ctx.fillStyle = '#2e7d32'; ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 20 * s, y - 8 * s); ctx.lineTo(x + 40 * s, y - 2 * s);
  ctx.lineTo(x + 20 * s, y + 5 * s); ctx.closePath();
  ctx.fillStyle = '#ffb703'; ctx.fill(); ctx.stroke();
  eyes(ctx, x + 4 * s, y - 12 * s, 9 * s, 5.5 * s);
}
function drawFrog(ctx, x, y, s) {
  ctx.beginPath(); ctx.ellipse(x, y, 28 * s, 23 * s, 0, 0, 7);
  ctx.fillStyle = '#fdd835'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  for (const dx of [-15, 15]) {
    ctx.beginPath(); ctx.arc(x + dx * s, y - 20 * s, 9 * s, 0, 7);
    ctx.fillStyle = '#fdd835'; ctx.fill(); ctx.stroke();
  }
  eyes(ctx, x, y - 20 * s, 15 * s, 6 * s);
  ctx.beginPath(); ctx.arc(x, y + 4 * s, 12 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
}
function drawBadger(ctx, x, y, s) {
  ctx.beginPath(); ctx.ellipse(x, y, 30 * s, 26 * s, 0, 0, 7);
  ctx.fillStyle = '#8e24aa'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y - 4 * s, 17 * s, 20 * s, 0, 0, 7);
  ctx.fillStyle = '#f3e5f5'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y - 12 * s, 6 * s, 13 * s, 0, 0, 7);
  ctx.fillStyle = '#4a148c'; ctx.fill();
  eyes(ctx, x, y - 6 * s, 10 * s, 5.5 * s);
  // the lens he holds up
  ctx.beginPath(); ctx.arc(x + 38 * s, y - 18 * s, 17 * s, 0, 7);
  ctx.fillStyle = 'rgba(179,229,252,.75)'; ctx.fill();
  ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 4; ctx.stroke();
}
function drawImp(ctx, x, y, s) {
  ctx.beginPath(); ctx.ellipse(x, y, 23 * s, 25 * s, 0, 0, 7);
  ctx.fillStyle = '#fb8c00'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  for (const dx of [-16, 16]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * s, y - 20 * s);
    ctx.lineTo(x + (dx * 1.5) * s, y - 40 * s);
    ctx.lineTo(x + (dx * 0.4) * s, y - 24 * s);
    ctx.closePath(); ctx.fillStyle = '#fff3e0'; ctx.fill(); ctx.stroke();
  }
  eyes(ctx, x, y - 6 * s, 9 * s, 5.5 * s);
}
function drawBoss(ctx, x, y, s) {
  // Mother Prism: a giant white crystal, rainbow seams, gold crown.
  ctx.beginPath();
  ctx.moveTo(x, y - 92 * s);
  ctx.lineTo(x + 52 * s, y - 18 * s);
  ctx.lineTo(x + 34 * s, y + 58 * s);
  ctx.lineTo(x - 34 * s, y + 58 * s);
  ctx.lineTo(x - 52 * s, y - 18 * s);
  ctx.closePath();
  const grad = ctx.createLinearGradient(x - 52 * s, y, x + 52 * s, y);
  grad.addColorStop(0, '#ffcdd2'); grad.addColorStop(0.35, '#fff9c4');
  grad.addColorStop(0.65, '#c8e6c9'); grad.addColorStop(1, '#bbdefb');
  ctx.fillStyle = grad; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = 'rgba(38,50,56,.35)'; ctx.lineWidth = 2;
  for (const dx of [-30, 0, 30]) {
    ctx.beginPath();
    ctx.moveTo(x, y - 92 * s);
    ctx.lineTo(x + dx * s, y + 58 * s);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(x - 20 * s, y - 92 * s); ctx.lineTo(x - 8 * s, y - 112 * s);
  ctx.lineTo(x + 4 * s, y - 94 * s); ctx.lineTo(x + 16 * s, y - 112 * s);
  ctx.lineTo(x + 22 * s, y - 90 * s); ctx.closePath();
  ctx.fillStyle = '#ffb703'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  eyes(ctx, x, y - 30 * s, 16 * s, 8 * s);
  ctx.beginPath(); ctx.arc(x, y - 2 * s, 11 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
}
function drawBoard(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, 640);
  grad.addColorStop(0, '#eceff1'); grad.addColorStop(1, '#cfd8dc');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 1024, 640);
  ctx.beginPath();
  ctx.moveTo(BOARD.bl[0] - 8, BOARD.bl[1]); ctx.lineTo(BOARD.br[0] + 8, BOARD.br[1]);
  ctx.lineTo(BOARD.br[0] + 8, BOARD.br[1] + 16); ctx.lineTo(BOARD.bl[0] - 8, BOARD.bl[1] + 16);
  ctx.closePath(); ctx.fillStyle = '#546e7a'; ctx.fill();
  for (let row = 0; row < ROWS; row++)
    for (let col = 0; col < COLS; col++)
      drawTile(ctx, col, row, HUE_FILL[TILES[row][col]]);
}
function unitAt(ctx, col, row, draw, s, label, hpFrac, labelBg) {
  const c = tileCenter(col, row);
  const x = c[0], y = c[1];
  ctx.beginPath(); ctx.ellipse(x, y + 26 * s, 34 * s, 10 * s, 0, 0, 7);
  ctx.fillStyle = 'rgba(38,50,56,.22)'; ctx.fill();
  draw(ctx, x, y, s);
  hpBar(ctx, x, y - 52 * s, hpFrac, 52);
  pill(ctx, label, x, y + 44 * s, labelBg || PAPER, INK, 12.5);
  return [x, y];
}
function poolLabels(ctx) {
  pill(ctx, 'RED POOL 5', 268, 140, '#c62828', '#ffffff', 12);
  pill(ctx, 'GREEN POOL 6', 408, 392, '#2e7d32', '#ffffff', 12);
  pill(ctx, 'BLUE POOL 6', 548, 206, '#1565c0', '#ffffff', 12);
  pill(ctx, 'YELLOW POOL 6', 662, 140, '#f9a825', INK, 12);
  pill(ctx, 'VIOLET POOL 6', 700, 424, '#6a1b9a', '#ffffff', 12);
}
function drawCover(ctx) {
  drawBoard(ctx);
  const options = pricedOptions();
  text(ctx, 'PRISMWRIGHT', 170, 34, 30, '#4a148c', 'left', 900);
  text(ctx, 'every tile is a colour — paint it, mix it, or clash with it',
    172, 62, 16, INK, 'left', 700);
  text(ctx, 'MOTHER PRISM FIRES BLUE: RED PIP TAKES 6x2=12 — DIES',
    452, 92, 19, '#b71c1c', 'center', 900);
  rr(ctx, 812, 14, 198, 74, 12);
  ctx.fillStyle = PAPER; ctx.fill();
  ctx.strokeStyle = '#b71c1c'; ctx.lineWidth = 2.5; ctx.stroke();
  text(ctx, 'PIP 11 HP -> DEAD', 911, 36, 19, '#b71c1c', 'center', 900);
  text(ctx, 'map 73 of 96 · turn 9', 911, 58, 14, INK, 'center', 700);
  text(ctx, 'blind clash 6x2=12', 911, 76, 13.5, INK, 'center', 700);
  const rail = [
    ['WREN', 'NOW · shot 11', '#c8e6c9'],
    ['MOTHER PRISM', 'FIRES BLUE', '#263238'],
    ['PIP', 'red · 11 HP', '#ffcdd2'],
    ['SORA', 'can MIX', '#fff9c4'],
    ['BRAM', 'holds LENS', '#e1bee7'],
  ];
  rail.forEach((item, i) => {
    const y = 122 + i * 64;
    rr(ctx, 14, y, 138, 54, 10);
    ctx.fillStyle = item[2]; ctx.fill();
    ctx.strokeStyle = 'rgba(38,50,56,.4)'; ctx.lineWidth = 1.5; ctx.stroke();
    const fg = item[2] === '#263238' ? '#ffd54f' : INK;
    text(ctx, item[0], 26, y + 18, 14, fg, 'left', 900);
    text(ctx, item[1], 26, y + 39, 12.5,
      item[2] === '#263238' ? '#ffffff' : INK, 'left', 700);
  });
  const wren = unitAt(ctx, 2, 2, drawBird, 1, 'WREN 16 · green', 0.8);
  const pip = unitAt(ctx, 4, 2, drawFox, 1.05, 'PIP 11 · red', 0.42, '#ffcdd2');
  unitAt(ctx, 5, 3, drawFrog, 0.95, 'SORA 14', 0.7);
  unitAt(ctx, 6, 3, drawBadger, 0.95, 'BRAM 18', 0.9);
  unitAt(ctx, 0, 3, drawImp, 0.85, 'EMBER 10', 0.5, '#ffe0b2');
  const bossC = tileCenter(7, 1);
  ctx.beginPath(); ctx.ellipse(bossC[0], bossC[1] + 62, 62, 13, 0, 0, 7);
  ctx.fillStyle = 'rgba(38,50,56,.22)'; ctx.fill();
  drawBoss(ctx, bossC[0], bossC[1] + 14, 0.92);
  pill(ctx, 'MOTHER PRISM 60', bossC[0], bossC[1] + 86, '#263238', '#ffd54f', 13);
  // rainbow beam: white splits, the blue band lands on Pip
  const bands = ['#ef5350', '#ffa726', '#ffee58', '#66bb6a', '#1e88e5', '#ab47bc'];
  bands.forEach((color, i) => {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = i === 4 ? 9 : 4;
    ctx.globalAlpha = i === 4 ? 1 : 0.55;
    ctx.moveTo(bossC[0] - 44, bossC[1] - 34 + (i - 2.5) * 7);
    ctx.lineTo(pip[0] + 16, pip[1] - 22 + (i - 2.5) * 5);
    ctx.stroke();
    ctx.globalAlpha = 1;
  });
  // plan line: Wren's pool-fed shot
  ctx.save();
  ctx.strokeStyle = '#2e7d32'; ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(wren[0] + 30, wren[1] - 16);
  ctx.quadraticCurveTo(600, 150, bossC[0] - 58, bossC[1] - 44);
  ctx.stroke(); ctx.restore();
  pill(ctx, 'PLAN: WREN shot 5+green pool 6=11', 400, 114, '#2e7d32', '#ffffff', 13);
  poolLabels(ctx);
  options.forEach((option, i) => {
    const x = 14 + i * 336, y = 462, w = 324, h = 104;
    rr(ctx, x, y, w, h, 12);
    ctx.fillStyle = PAPER; ctx.fill();
    ctx.strokeStyle = i === 2 ? '#6a1b9a' : 'rgba(38,50,56,.45)';
    ctx.lineWidth = i === 2 ? 3.5 : 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 26, y + 26, 16, 0, 7);
    ctx.fillStyle = '#263238'; ctx.fill();
    text(ctx, String(i + 1), x + 26, y + 27, 17, '#ffd54f', 'center', 900);
    text(ctx, option.verb, x + 52, y + 26, 18, INK, 'left', 900);
    text(ctx, option.line, x + 18, y + 56, 14, '#1565c0', 'left', 800);
    text(ctx, option.result, x + 18, y + 78, 14.5, INK, 'left', 800);
    text(ctx, option.price, x + 18, y + 97, 11.5, '#b71c1c', 'left', 700);
  });
  ctx.fillStyle = '#263238'; ctx.fillRect(0, 574, 1024, 66);
  text(ctx, 'PAINT · MIX · LENS · BLEACH · STAIN · SPLIT',
    512, 590, 19, '#ffd54f', 'center', 900);
  text(ctx, SCALE_LINE, 512, 612, 15, '#ffffff', 'center', 800);
  text(ctx, 'NO DICE · NO HIT% · pool, clash and mix printed exact before you confirm',
    512, 630, 12, '#b0bec5', 'center', 700);
}
function drawResolved(ctx) {
  drawBoard(ctx);
  text(ctx, 'LENS-SPLIT — THE BEAM BITES ITS OWNER', 512, 52, 30, '#4a148c', 'center', 900);
  text(ctx, 'Pip 11->5 · Mother Prism 60->42 · lens cracked, next beam unsplit',
    512, 86, 19, INK, 'center', 800);
  unitAt(ctx, 2, 2, drawBird, 1, 'WREN 16 · green', 0.8);
  unitAt(ctx, 4, 2, drawFox, 1.05, 'PIP 5 · red', 0.19, '#ffcdd2');
  unitAt(ctx, 6, 3, drawBadger, 0.95, 'BRAM 18 · rooted', 0.9);
  const bossC = tileCenter(7, 1);
  drawBoss(ctx, bossC[0], bossC[1] + 14, 0.92);
  pill(ctx, 'MOTHER PRISM 42', bossC[0], bossC[1] + 86, '#263238', '#ffd54f', 13);
  pill(ctx, 'REFLECTED 12 + VIOLET POOL 6 = 18', 512, 150, '#6a1b9a', '#ffffff', 15);
  poolLabels(ctx);
  ctx.fillStyle = '#263238'; ctx.fillRect(0, 574, 1024, 66);
  text(ctx, 'every mix re-prices the next beam', 512, 596, 20, '#ffd54f', 'center', 900);
  text(ctx, SCALE_LINE, 512, 622, 15, '#ffffff', 'center', 800);
}
function drawCodex(ctx) {
  ctx.fillStyle = '#fff8e7'; ctx.fillRect(0, 0, 1024, 640);
  text(ctx, 'PRISMWRIGHT CODEX — THREE LAWS', 512, 56, 32, '#4a148c', 'center', 900);
  const laws = [
    ['1 · POOL', 'Connected same-hue tiles are one pool.',
      'Stand in your pool: shot +pool size, shield = pool size.'],
    ['2 · CLASH', 'Beam damage = 6 x hue-distance on the 6-hue wheel.',
      'Same hue 0, neighbour 6, opposite 18. No dice, ever.'],
    ['3 · MIX', 'Yellow+blue=green, red+yellow=orange, blue+red=violet.',
      'A mixed pool shields, feeds shots, and re-prices every beam.'],
  ];
  laws.forEach((law, i) => {
    const y = 120 + i * 132;
    rr(ctx, 90, y, 844, 112, 14);
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.strokeStyle = 'rgba(38,50,56,.35)'; ctx.lineWidth = 2; ctx.stroke();
    text(ctx, law[0], 130, y + 34, 26, '#6a1b9a', 'left', 900);
    text(ctx, law[1], 130, y + 68, 20, INK, 'left', 800);
    text(ctx, law[2], 130, y + 94, 20, INK, 'left', 800);
  });
  text(ctx, 'PAINT · MIX · LENS · BLEACH · STAIN · SPLIT',
    512, 552, 22, '#4a148c', 'center', 900);
  text(ctx, SCALE_LINE, 512, 590, 16, INK, 'center', 800);
}
function drawLedger(ctx) {
  ctx.fillStyle = '#263238'; ctx.fillRect(0, 0, 1024, 640);
  text(ctx, 'CAMPAIGN LEDGER — 8 GALLERIES', 512, 56, 32, '#ffd54f', 'center', 900);
  DATA.galleries.forEach((gallery, i) => {
    const y = 104 + i * 54;
    rr(ctx, 150, y, 724, 44, 10);
    ctx.fillStyle = i < 6 ? '#37474f' : '#2e3b42'; ctx.fill();
    text(ctx, gallery, 185, y + 23, 20, '#ffffff', 'left', 900);
    text(ctx, '12 maps · 36 stars', 640, y + 23, 17, '#b0bec5', 'left', 800);
    text(ctx, i < 6 ? 'CLEARED' : (i === 6 ? 'MAP 73 NOW' : 'LOCKED'),
      850, y + 23, 15, i === 6 ? '#ffd54f' : '#90a4ae', 'center', 900);
  });
  text(ctx, SCALE_LINE, 512, 556, 16, '#ffffff', 'center', 800);
  text(ctx, '16 bosses fire coloured beams — every one can be clashed, mixed or split',
    512, 584, 15, '#b0bec5', 'center', 700);
}
