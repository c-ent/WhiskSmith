/**
 * Procedural 2D canvas illustrations for every Whisksmith ingredient icon.
 * Renders onto a translucent dark-glass medallion texture (no OS emoji fallback).
 */
export function createIngredientTexture(THREE, symbol, size = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const x = canvas.getContext('2d');
  x.scale(size / 256, size / 256); // 256x256 logical coordinate space

  let seed = 137;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Subtle frosted dark-glass disc backing (blends into 3D glass medallion)
  const bg = x.createRadialGradient(104, 96, 12, 128, 128, 124);
  bg.addColorStop(0, 'rgba(62, 46, 36, 0.42)');
  bg.addColorStop(0.7, 'rgba(34, 24, 19, 0.32)');
  bg.addColorStop(1, 'rgba(20, 14, 11, 0.08)');
  x.fillStyle = bg;
  x.beginPath();
  x.arc(128, 128, 122, 0, Math.PI * 2);
  x.fill();

  const sh = (b, o, col = '#0d060277') => {
    x.shadowColor = col;
    x.shadowBlur = b;
    x.shadowOffsetY = o;
    x.shadowOffsetX = o * 0.25;
  };
  const nosh = () => {
    x.shadowColor = 'transparent';
    x.shadowBlur = 0;
    x.shadowOffsetX = 0;
    x.shadowOffsetY = 0;
  };
  const rrect = (px, py, w, h, r) => {
    x.beginPath();
    x.moveTo(px + r, py);
    x.arcTo(px + w, py, px + w, py + h, r);
    x.arcTo(px + w, py + h, px, py + h, r);
    x.arcTo(px, py + h, px, py, r);
    x.arcTo(px, py, px + w, py, r);
    x.closePath();
  };
  const drop = (cx, cy, r) => {
    x.save();
    sh(3, 1.5, '#0a281044');
    const dg = x.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.05, cx, cy, r);
    dg.addColorStop(0, '#ffffffea');
    dg.addColorStop(0.45, '#e9f9ee88');
    dg.addColorStop(1, '#ffffff18');
    x.fillStyle = dg;
    x.beginPath();
    x.arc(cx, cy, r, 0, 6.3);
    x.fill();
    nosh();
    x.fillStyle = '#ffffffef';
    x.beginPath();
    x.ellipse(cx - r * 0.32, cy - r * 0.32, r * 0.28, r * 0.16, -0.6, 0, 6.3);
    x.fill();
    x.restore();
  };
  const mintLeaf = (cx, cy, len, wid, rot, cTop, cMid, cBot) => {
    x.save();
    x.translate(cx, cy);
    x.rotate(rot);
    sh(10, 5, '#15281244');
    const drawShape = () => {
      x.beginPath();
      x.moveTo(-len, 0);
      const steps = 10;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const px = -len + 2 * len * t;
        const env = Math.sin(t * Math.PI) * Math.pow(1 - t * 0.22, 0.6);
        const py = -wid * env;
        const tooth = i < steps ? Math.sin(t * steps * Math.PI * 2) * 1.8 : 0;
        x.lineTo(px, py - Math.max(0, tooth));
      }
      for (let i = steps - 1; i >= 0; i--) {
        const t = i / steps;
        const px = -len + 2 * len * t;
        const env = Math.sin(t * Math.PI) * Math.pow(1 - t * 0.22, 0.6);
        const py = wid * env;
        const tooth = i > 0 ? Math.sin(t * steps * Math.PI * 2) * 1.8 : 0;
        x.lineTo(px, py + Math.max(0, tooth));
      }
      x.closePath();
    };
    drawShape();
    const lg = x.createLinearGradient(0, -wid, 0, wid);
    lg.addColorStop(0, cTop);
    lg.addColorStop(0.48, cMid);
    lg.addColorStop(0.52, cBot);
    lg.addColorStop(1, cMid);
    x.fillStyle = lg;
    x.fill();
    nosh();
    x.save();
    drawShape();
    x.clip();
    const sheen = x.createRadialGradient(-len * 0.25, -wid * 0.45, 4, 0, 0, len * 1.1);
    sheen.addColorStop(0, '#b8f27c66');
    sheen.addColorStop(0.6, '#ffffff00');
    sheen.addColorStop(1, '#06260b66');
    x.fillStyle = sheen;
    x.fillRect(-len - 4, -wid - 4, len * 2 + 8, wid * 2 + 8);
    x.strokeStyle = '#0c3d1488';
    x.lineWidth = 2.6;
    x.beginPath();
    x.moveTo(-len * 0.95, 0);
    x.quadraticCurveTo(0, -2, len * 0.92, 0);
    x.stroke();
    x.strokeStyle = '#b8f084bb';
    x.lineWidth = 1.4;
    x.beginPath();
    x.moveTo(-len * 0.95, -1);
    x.quadraticCurveTo(0, -3, len * 0.9, -1);
    x.stroke();
    for (let i = -3; i <= 3; i++) {
      const vx = i * len * 0.22;
      const ex = vx + len * 0.24;
      const ey = wid * 0.72 * Math.sin(((vx + len) / (2 * len)) * Math.PI);
      x.strokeStyle = '#0c3d1466';
      x.lineWidth = 1.4;
      x.beginPath();
      x.moveTo(vx, 0);
      x.quadraticCurveTo(vx + len * 0.1, ey * 0.45, ex, ey);
      x.moveTo(vx, 0);
      x.quadraticCurveTo(vx + len * 0.1, -ey * 0.45, ex, -ey);
      x.stroke();
    }
    x.restore();
    x.restore();
  };

  const star = (cx, cy, rOuter, rInner, points, colorTop, colorBot) => {
    x.save();
    x.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? rOuter : rInner;
      const a = (i * Math.PI) / points - Math.PI / 2;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) x.moveTo(px, py);
      else x.lineTo(px, py);
    }
    x.closePath();
    const sg = x.createLinearGradient(cx, cy - rOuter, cx, cy + rOuter);
    sg.addColorStop(0, colorTop);
    sg.addColorStop(1, colorBot);
    x.fillStyle = sg;
    x.fill();
    x.restore();
  };

  const A = {
    '🫐': () => {
      const berries = [
        [92, 162, 37, 0],
        [162, 154, 39, 0.4],
        [126, 102, 43, -0.2],
      ];
      berries.forEach(([cx, cy, r, rot], idx) => {
        x.save();
        sh(idx === 2 ? 16 : 12, idx === 2 ? 9 : 6, '#090e3052');
        const bg2 = x.createRadialGradient(cx - r * 0.32, cy - r * 0.36, r * 0.08, cx + r * 0.1, cy + r * 0.1, r * 1.05);
        bg2.addColorStop(0, '#98a9eb');
        bg2.addColorStop(0.28, '#4f61bd');
        bg2.addColorStop(0.68, '#26347d');
        bg2.addColorStop(1, '#141c4a');
        x.fillStyle = bg2;
        x.beginPath();
        x.arc(cx, cy, r, 0, 6.3);
        x.fill();
        nosh();
        x.save();
        x.beginPath();
        x.arc(cx, cy, r, 0, 6.3);
        x.clip();
        const bloom = x.createRadialGradient(cx - r * 0.25, cy - r * 0.25, 2, cx - r * 0.1, cy - r * 0.1, r * 0.92);
        bloom.addColorStop(0, '#cad6ff8f');
        bloom.addColorStop(0.45, '#7c91e038');
        bloom.addColorStop(1, '#141c4a00');
        x.fillStyle = bloom;
        x.fillRect(cx - r, cy - r, r * 2, r * 2);
        x.restore();
        const kx = cx + Math.sin(rot) * r * 0.12;
        const ky = cy - r * 0.48;
        x.save();
        x.translate(kx, ky);
        x.rotate(rot);
        x.fillStyle = '#101742';
        x.beginPath();
        for (let p = 0; p < 10; p++) {
          const pa = (p * Math.PI) / 5;
          const pr = p % 2 === 0 ? r * 0.25 : r * 0.13;
          x[p === 0 ? 'moveTo' : 'lineTo'](Math.cos(pa) * pr, Math.sin(pa) * pr * 0.68);
        }
        x.closePath();
        x.fill();
        x.strokeStyle = '#9cb0f288';
        x.lineWidth = 1.3;
        x.stroke();
        x.restore();
        x.fillStyle = '#ffffff6e';
        x.beginPath();
        x.ellipse(cx - r * 0.36, cy - r * 0.36, r * 0.18, r * 0.1, -0.6, 0, 6.3);
        x.fill();
        x.restore();
      });
    },

    '🍓': () => {
      x.save();
      sh(16, 8, '#3a081248');
      const body = () => {
        x.beginPath();
        x.moveTo(128, 214);
        x.bezierCurveTo(64, 180, 48, 116, 74, 86);
        x.bezierCurveTo(96, 64, 160, 64, 182, 86);
        x.bezierCurveTo(208, 116, 192, 180, 128, 214);
        x.closePath();
      };
      body();
      const rg = x.createRadialGradient(104, 104, 8, 128, 136, 92);
      rg.addColorStop(0, '#ff6678');
      rg.addColorStop(0.38, '#de2642');
      rg.addColorStop(0.8, '#a3122a');
      rg.addColorStop(1, '#6e091b');
      x.fillStyle = rg;
      x.fill();
      nosh();
      x.save();
      body();
      x.clip();
      for (let row = 0; row < 6; row++) {
        const y = 96 + row * 19;
        const t = (y - 84) / 126;
        const halfW = 54 * (1 - Math.pow(t, 1.35)) + 10;
        const cols = Math.max(2, Math.round(5 - t * 2.8));
        for (let col = 0; col < cols; col++) {
          const u = cols === 1 ? 0 : (col / (cols - 1) - 0.5) * 2;
          const sx = 128 + u * halfW + (row % 2 ? 6 : -6) * (1 - t);
          const sy = y + Math.abs(u) * 5;
          x.fillStyle = '#fff0b3';
          x.beginPath();
          x.ellipse(sx, sy, 2.1, 3.5, u * 0.35, 0, 6.3);
          x.fill();
        }
      }
      x.fillStyle = '#ffffffc4';
      x.beginPath();
      x.ellipse(89, 98, 5, 9, 0.45, 0, 6.3);
      x.fill();
      x.restore();
      for (let i = 0; i < 7; i++) {
        const ang = -2.5 + i * 0.82;
        mintLeaf(128 + Math.cos(ang) * 22, 79 + Math.sin(ang) * 9, 22, 7.5, ang, '#74c967', '#3b943f', '#1e6127');
      }
      x.restore();
    },

    '🌿': () => {
      x.save();
      sh(8, 4, '#142a1244');
      const stemG = x.createLinearGradient(123, 120, 133, 220);
      stemG.addColorStop(0, '#4aa34e');
      stemG.addColorStop(1, '#245e29');
      x.strokeStyle = stemG;
      x.lineWidth = 5.5;
      x.lineCap = 'round';
      x.beginPath();
      x.moveTo(128, 218);
      x.quadraticCurveTo(124, 174, 128, 124);
      x.stroke();
      nosh();
      mintLeaf(92, 154, 50, 25, -2.48, '#75cf77', '#3c9947', '#216b2c');
      mintLeaf(164, 152, 50, 25, 0.52, '#75cf77', '#3c9947', '#216b2c');
      mintLeaf(129, 96, 58, 30, -1.52, '#8bde82', '#49ad54', '#24732f');
      drop(118, 86, 4.2);
      drop(156, 144, 3.4);
      x.restore();
    },

    '🍋': () => {
      x.save();
      sh(16, 8, '#3a260044');
      const rind = x.createRadialGradient(110, 110, 12, 128, 128, 86);
      rind.addColorStop(0, '#ffe75c');
      rind.addColorStop(0.75, '#edb814');
      rind.addColorStop(1, '#c48a06');
      x.fillStyle = rind;
      x.beginPath();
      x.arc(128, 128, 84, 0, 6.3);
      x.fill();
      nosh();
      const pith = x.createRadialGradient(128, 128, 58, 128, 128, 76);
      pith.addColorStop(0, '#fffdf2');
      pith.addColorStop(0.82, '#f7edca');
      pith.addColorStop(1, '#e3ca7d');
      x.fillStyle = pith;
      x.beginPath();
      x.arc(128, 128, 75, 0, 6.3);
      x.fill();
      for (let i = 0; i < 8; i++) {
        const a0 = i * 0.785 + 0.07;
        const a1 = a0 + 0.64;
        const mid = (a0 + a1) / 2;
        x.save();
        x.beginPath();
        x.moveTo(128 + Math.cos(mid) * 8, 128 + Math.sin(mid) * 8);
        x.arc(128, 128, 65, a0, a1);
        x.closePath();
        const sg = x.createRadialGradient(128, 128, 8, 128, 128, 65);
        sg.addColorStop(0, '#fff082');
        sg.addColorStop(0.45, '#ffd32b');
        sg.addColorStop(1, '#e09d08');
        x.fillStyle = sg;
        x.fill();
        x.restore();
      }
      x.fillStyle = '#fffbe8';
      x.beginPath();
      x.arc(128, 128, 9, 0, 6.3);
      x.fill();
      const wet = x.createLinearGradient(76, 76, 142, 142);
      wet.addColorStop(0, '#ffffff58');
      wet.addColorStop(1, '#ffffff00');
      x.fillStyle = wet;
      x.beginPath();
      x.ellipse(106, 102, 42, 24, -0.65, 0, 6.3);
      x.fill();
      x.restore();
    },

    '🥭': () => {
      const chunk = (cx, cy, s, rot) => {
        x.save();
        x.translate(cx, cy);
        x.rotate(rot);
        sh(14, 7, '#3d1b0048');
        const pts = [
          [0, -s],
          [s * 0.88, -s * 0.46],
          [s * 0.86, s * 0.48],
          [0, s * 0.96],
          [-s * 0.86, s * 0.48],
          [-s * 0.88, -s * 0.46],
        ];
        x.beginPath();
        pts.forEach(([px, py], i) => {
          const nx = pts[(i + 1) % 6][0];
          const ny = pts[(i + 1) % 6][1];
          const mx = (px + nx) / 2;
          const my = (py + ny) / 2;
          if (i === 0) x.moveTo(mx, my);
          x.quadraticCurveTo(
            px,
            py,
            (pts[(i + 1) % 6][0] + pts[(i + 2) % 6][0]) / 2,
            (pts[(i + 1) % 6][1] + pts[(i + 2) % 6][1]) / 2,
          );
        });
        x.closePath();
        const base = x.createLinearGradient(-s, -s, s, s);
        base.addColorStop(0, '#ffda54');
        base.addColorStop(0.5, '#f59416');
        base.addColorStop(1, '#cc5e08');
        x.fillStyle = base;
        x.fill();
        nosh();
        x.fillStyle = '#ffffff66';
        x.beginPath();
        x.ellipse(-s * 0.22, -s * 0.52, s * 0.22, s * 0.08, -0.25, 0, 6.3);
        x.fill();
        x.restore();
      };
      chunk(128, 96, 44, -0.04);
      chunk(86, 152, 41, 0.14);
      chunk(169, 150, 43, -0.12);
    },

    '🍵': () => {
      x.save();
      sh(14, 8, '#1b24144a');
      x.fillStyle = '#404e35';
      rrect(94, 173, 68, 12, 4);
      x.fill();
      const bowl = () => {
        x.beginPath();
        x.moveTo(42, 116);
        x.bezierCurveTo(44, 198, 212, 198, 214, 116);
        x.closePath();
      };
      bowl();
      const bg2 = x.createLinearGradient(42, 116, 214, 190);
      bg2.addColorStop(0, '#758767');
      bg2.addColorStop(0.45, '#4c5c41');
      bg2.addColorStop(1, '#293422');
      x.fillStyle = bg2;
      x.fill();
      nosh();
      const rimG = x.createLinearGradient(42, 92, 214, 140);
      rimG.addColorStop(0, '#98ad84');
      rimG.addColorStop(0.5, '#6c805c');
      rimG.addColorStop(1, '#47573c');
      x.fillStyle = rimG;
      x.beginPath();
      x.ellipse(128, 116, 86, 27, 0, 0, 6.3);
      x.fill();
      const teaG = x.createRadialGradient(118, 117, 8, 128, 120, 74);
      teaG.addColorStop(0, '#9ee05c');
      teaG.addColorStop(0.55, '#62ad32');
      teaG.addColorStop(1, '#366e17');
      x.fillStyle = teaG;
      x.beginPath();
      x.ellipse(128, 121, 74, 18, 0, 0, 6.3);
      x.fill();
      for (let i = 0; i < 18; i++) {
        const a = rnd() * 6.28;
        const d = rnd();
        const bx = 126 + Math.cos(a) * d * 54;
        const by = 120 + Math.sin(a) * d * 11;
        const br = 1 + rnd() * 2.4;
        x.fillStyle = '#ccf59690';
        x.beginPath();
        x.arc(bx, by, br, 0, 6.3);
        x.fill();
      }
      x.restore();
    },

    '☕': () => {
      x.save();
      // Saucer
      sh(14, 8, '#0c050266');
      const sau = x.createLinearGradient(46, 178, 210, 198);
      sau.addColorStop(0, '#e8dcc8');
      sau.addColorStop(0.5, '#cbb99e');
      sau.addColorStop(1, '#8c785c');
      x.fillStyle = sau;
      x.beginPath();
      x.ellipse(128, 184, 78, 18, 0, 0, 6.3);
      x.fill();
      nosh();
      // Handle
      x.strokeStyle = '#d8cab4';
      x.lineWidth = 10;
      x.beginPath();
      x.arc(178, 136, 22, -Math.PI * 0.45, Math.PI * 0.45);
      x.stroke();
      // Cup body
      sh(10, 5, '#0c050255');
      const cupG = x.createLinearGradient(64, 102, 182, 182);
      cupG.addColorStop(0, '#f4ebdc');
      cupG.addColorStop(0.55, '#d5c4aa');
      cupG.addColorStop(1, '#927b5e');
      x.fillStyle = cupG;
      x.beginPath();
      x.moveTo(64, 106);
      x.bezierCurveTo(66, 188, 178, 188, 180, 106);
      x.closePath();
      x.fill();
      nosh();
      // Rim + Crema
      x.fillStyle = '#f2e8d9';
      x.beginPath();
      x.ellipse(122, 106, 58, 18, 0, 0, 6.3);
      x.fill();
      const cr = x.createRadialGradient(116, 106, 6, 122, 107, 52);
      cr.addColorStop(0, '#d89a56');
      cr.addColorStop(0.55, '#8c4b21');
      cr.addColorStop(1, '#3b1c0a');
      x.fillStyle = cr;
      x.beginPath();
      x.ellipse(122, 107, 50, 13, 0, 0, 6.3);
      x.fill();
      // Latte heart
      x.fillStyle = '#f7ebd4cc';
      x.beginPath();
      x.arc(116, 105, 5.5, 0, 6.3);
      x.arc(127, 105, 5.5, 0, 6.3);
      x.moveTo(111, 107);
      x.lineTo(121.5, 114);
      x.lineTo(132, 107);
      x.fill();
      // Steam wisps
      x.strokeStyle = 'rgba(255, 244, 224, 0.45)';
      x.lineWidth = 3;
      x.lineCap = 'round';
      [104, 124, 144].forEach((sx, idx) => {
        x.beginPath();
        x.moveTo(sx, 82);
        x.quadraticCurveTo(sx - 8, 66, sx + (idx % 2 ? 6 : -4), 48);
        x.stroke();
      });
      x.restore();
    },

    '🫖': () => {
      x.save();
      sh(14, 8, '#0c050255');
      // Spout
      x.strokeStyle = '#9a6842';
      x.lineWidth = 14;
      x.lineCap = 'round';
      x.beginPath();
      x.moveTo(76, 146);
      x.quadraticCurveTo(46, 132, 52, 104);
      x.stroke();
      // Handle
      x.strokeStyle = '#7c4f2e';
      x.lineWidth = 11;
      x.beginPath();
      x.arc(178, 136, 26, -Math.PI * 0.48, Math.PI * 0.48);
      x.stroke();
      // Teapot body
      const potG = x.createRadialGradient(108, 120, 10, 126, 142, 68);
      potG.addColorStop(0, '#d89b6a');
      potG.addColorStop(0.55, '#9d6239');
      potG.addColorStop(1, '#4f2c15');
      x.fillStyle = potG;
      x.beginPath();
      x.ellipse(126, 142, 56, 44, 0, 0, 6.3);
      x.fill();
      nosh();
      // Lid + knob
      x.fillStyle = '#b97b4c';
      x.beginPath();
      x.ellipse(126, 98, 30, 10, 0, 0, 6.3);
      x.fill();
      x.fillStyle = '#e5b787';
      x.beginPath();
      x.arc(126, 86, 8, 0, 6.3);
      x.fill();
      x.fillStyle = '#ffffff44';
      x.beginPath();
      x.ellipse(98, 124, 12, 22, 0.35, 0, 6.3);
      x.fill();
      x.restore();
    },

    '🧋': () => {
      x.save();
      sh(14, 8, '#0c050255');
      // Straw
      x.strokeStyle = '#d4a373';
      x.lineWidth = 10;
      x.lineCap = 'round';
      x.beginPath();
      x.moveTo(146, 48);
      x.lineTo(132, 110);
      x.stroke();
      // Cup
      const cup = x.createLinearGradient(82, 92, 174, 206);
      cup.addColorStop(0, '#f3d9b8');
      cup.addColorStop(0.5, '#d5a87a');
      cup.addColorStop(1, '#9c683d');
      x.fillStyle = cup;
      x.beginPath();
      x.moveTo(82, 92);
      x.lineTo(174, 92);
      x.lineTo(160, 204);
      x.lineTo(96, 204);
      x.closePath();
      x.fill();
      nosh();
      // Boba pearls at bottom
      for (let i = 0; i < 7; i++) {
        const px = 104 + (i % 4) * 16 + (i > 3 ? 8 : 0);
        const py = i > 3 ? 182 : 194;
        x.fillStyle = '#23161e';
        x.beginPath();
        x.arc(px, py, 7, 0, 6.3);
        x.fill();
        x.fillStyle = '#ffffff55';
        x.beginPath();
        x.arc(px - 2, py - 2, 2, 0, 6.3);
        x.fill();
      }
      // Dome lid
      x.fillStyle = 'rgba(255, 248, 238, 0.55)';
      x.beginPath();
      x.arc(128, 92, 46, Math.PI, 0);
      x.fill();
      x.restore();
    },

    '🍮': () => {
      x.save();
      sh(14, 8, '#1a0a0255');
      // Plate
      x.fillStyle = '#e8dcc8';
      x.beginPath();
      x.ellipse(128, 178, 76, 18, 0, 0, 6.3);
      x.fill();
      nosh();
      // Custard body
      const flan = x.createLinearGradient(78, 96, 178, 172);
      flan.addColorStop(0, '#ffe38a');
      flan.addColorStop(0.6, '#f2b84b');
      flan.addColorStop(1, '#c97b1e');
      x.fillStyle = flan;
      x.beginPath();
      x.moveTo(92, 96);
      x.lineTo(164, 96);
      x.lineTo(182, 170);
      x.quadraticCurveTo(128, 184, 74, 170);
      x.closePath();
      x.fill();
      // Caramel cap
      const car = x.createLinearGradient(90, 90, 166, 120);
      car.addColorStop(0, '#8f3b0d');
      car.addColorStop(1, '#4f1b05');
      x.fillStyle = car;
      x.beginPath();
      x.ellipse(128, 98, 38, 12, 0, 0, 6.3);
      x.fill();
      x.fillStyle = '#ffffff55';
      x.beginPath();
      x.ellipse(112, 96, 14, 4, -0.2, 0, 6.3);
      x.fill();
      x.restore();
    },

    '🍯': () => {
      x.save();
      sh(14, 8, '#2b120055');
      const pot = x.createRadialGradient(108, 126, 10, 128, 146, 62);
      pot.addColorStop(0, '#ffcf56');
      pot.addColorStop(0.55, '#e08e16');
      pot.addColorStop(1, '#8f4704');
      x.fillStyle = pot;
      x.beginPath();
      x.ellipse(128, 148, 56, 48, 0, 0, 6.3);
      x.fill();
      nosh();
      // Rim + golden drip
      x.fillStyle = '#d4821a';
      rrect(86, 94, 84, 18, 9);
      x.fill();
      x.fillStyle = '#ffb82e';
      x.beginPath();
      x.moveTo(98, 112);
      x.quadraticCurveTo(104, 142, 112, 112);
      x.quadraticCurveTo(126, 152, 136, 112);
      x.fill();
      x.fillStyle = '#ffffff66';
      x.beginPath();
      x.ellipse(100, 132, 10, 20, 0.35, 0, 6.3);
      x.fill();
      x.restore();
    },

    '🟤': () => {
      x.save();
      sh(14, 8, '#12060266');
      const orb = x.createRadialGradient(104, 102, 10, 128, 128, 72);
      orb.addColorStop(0, '#c67d47');
      orb.addColorStop(0.45, '#7a3d1a');
      orb.addColorStop(0.85, '#3b1908');
      orb.addColorStop(1, '#1e0b03');
      x.fillStyle = orb;
      x.beginPath();
      x.arc(128, 128, 68, 0, 6.3);
      x.fill();
      nosh();
      // Caramelized sugar crystals
      for (let i = 0; i < 16; i++) {
        const a = rnd() * 6.28;
        const d = rnd() * 48;
        x.fillStyle = i % 2 ? '#f4c28c66' : '#ffd8a844';
        x.fillRect(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 4, 4);
      }
      x.fillStyle = '#ffffff44';
      x.beginPath();
      x.ellipse(102, 100, 18, 10, -0.6, 0, 6.3);
      x.fill();
      x.restore();
    },

    '🍇': () => {
      x.save();
      const coords = [
        [102, 106, 22],
        [146, 106, 22],
        [124, 118, 22],
        [94, 136, 21],
        [154, 136, 21],
        [124, 146, 22],
        [108, 170, 20],
        [140, 170, 20],
        [124, 192, 19],
      ];
      coords.forEach(([cx, cy, r]) => {
        sh(8, 4, '#14052455');
        const gg = x.createRadialGradient(cx - 7, cy - 7, 2, cx, cy, r);
        gg.addColorStop(0, '#c48cf0');
        gg.addColorStop(0.45, '#7434a8');
        gg.addColorStop(1, '#331052');
        x.fillStyle = gg;
        x.beginPath();
        x.arc(cx, cy, r, 0, 6.3);
        x.fill();
        nosh();
        x.fillStyle = '#ffffff55';
        x.beginPath();
        x.arc(cx - r * 0.32, cy - r * 0.32, r * 0.22, 0, 6.3);
        x.fill();
      });
      x.strokeStyle = '#5c7c3e';
      x.lineWidth = 6;
      x.lineCap = 'round';
      x.beginPath();
      x.moveTo(126, 88);
      x.quadraticCurveTo(132, 68, 146, 60);
      x.stroke();
      x.restore();
    },

    '🧀': () => {
      x.save();
      sh(14, 8, '#2b1a0044');
      const wedge = x.createLinearGradient(64, 96, 192, 184);
      wedge.addColorStop(0, '#fff2b8');
      wedge.addColorStop(0.6, '#f2cc6b');
      wedge.addColorStop(1, '#c9932c');
      x.fillStyle = wedge;
      x.beginPath();
      x.moveTo(64, 132);
      x.lineTo(176, 86);
      x.lineTo(192, 152);
      x.lineTo(64, 178);
      x.closePath();
      x.fill();
      nosh();
      // Cream foam highlight
      x.fillStyle = '#fff9df';
      x.beginPath();
      x.moveTo(64, 132);
      x.lineTo(176, 86);
      x.lineTo(192, 112);
      x.lineTo(64, 146);
      x.closePath();
      x.fill();
      [
        [104, 156, 9],
        [144, 144, 12],
        [168, 134, 7],
      ].forEach(([hx, hy, hr]) => {
        x.fillStyle = '#b57b1c88';
        x.beginPath();
        x.arc(hx, hy, hr, 0, 6.3);
        x.fill();
      });
      x.restore();
    },

    '🌸': () => {
      x.save();
      x.translate(128, 128);
      for (let i = 0; i < 5; i++) {
        x.save();
        x.rotate((i * Math.PI * 2) / 5);
        sh(10, 4, '#45122644');
        const pg = x.createRadialGradient(0, -34, 4, 0, -46, 48);
        pg.addColorStop(0, '#ffe6ef');
        pg.addColorStop(0.55, '#f79ebe');
        pg.addColorStop(1, '#d95884');
        x.fillStyle = pg;
        x.beginPath();
        x.moveTo(0, 0);
        x.bezierCurveTo(-28, -22, -32, -68, -6, -78);
        x.lineTo(0, -68);
        x.lineTo(6, -78);
        x.bezierCurveTo(32, -68, 28, -22, 0, 0);
        x.fill();
        nosh();
        x.restore();
      }
      x.fillStyle = '#ffe285';
      x.beginPath();
      x.arc(0, 0, 12, 0, 6.3);
      x.fill();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5;
        x.strokeStyle = '#ffcf5c';
        x.lineWidth = 1.6;
        x.beginPath();
        x.moveTo(0, 0);
        x.lineTo(Math.cos(a) * 22, Math.sin(a) * 22);
        x.stroke();
        x.fillStyle = '#fff3b8';
        x.beginPath();
        x.arc(Math.cos(a) * 23, Math.sin(a) * 23, 2.6, 0, 6.3);
        x.fill();
      }
      x.restore();
    },

    '🍫': () => {
      x.save();
      x.translate(128, 128);
      x.rotate(-0.18);
      sh(14, 8, '#0c040166');
      const choc = x.createLinearGradient(-58, -74, 58, 74);
      choc.addColorStop(0, '#78472a');
      choc.addColorStop(0.5, '#4c2815');
      choc.addColorStop(1, '#261107');
      x.fillStyle = choc;
      rrect(-56, -72, 112, 144, 10);
      x.fill();
      nosh();
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 2; c++) {
          const bx = -46 + c * 48;
          const by = -62 + r * 44;
          x.fillStyle = '#5e341c';
          rrect(bx, by, 42, 36, 4);
          x.fill();
          x.strokeStyle = '#9e684466';
          x.lineWidth = 1.5;
          x.stroke();
        }
      }
      x.restore();
    },

    '🍃': () => {
      x.save();
      mintLeaf(112, 142, 54, 24, -0.85, '#9ec96e', '#5a8c3a', '#2c541a');
      mintLeaf(148, 112, 46, 20, 0.45, '#b6db84', '#6da149', '#386322');
      x.restore();
    },

    '🪵': () => {
      x.save();
      x.translate(128, 128);
      x.rotate(-0.45);
      sh(14, 8, '#14080255');
      const bark = x.createLinearGradient(-64, -22, 64, 22);
      bark.addColorStop(0, '#b57645');
      bark.addColorStop(0.5, '#7c4521');
      bark.addColorStop(1, '#47210b');
      x.fillStyle = bark;
      rrect(-68, -22, 136, 44, 16);
      x.fill();
      nosh();
      x.fillStyle = '#d49a68';
      x.beginPath();
      x.ellipse(60, 0, 10, 20, 0, 0, 6.3);
      x.fill();
      x.fillStyle = '#3b1908';
      x.beginPath();
      x.ellipse(60, 0, 4, 10, 0, 0, 6.3);
      x.fill();
      x.restore();
    },

    '🌱': () => {
      x.save();
      sh(8, 4, '#142a1244');
      x.strokeStyle = '#4aa34e';
      x.lineWidth = 6;
      x.lineCap = 'round';
      x.beginPath();
      x.moveTo(128, 200);
      x.quadraticCurveTo(126, 150, 128, 122);
      x.stroke();
      nosh();
      mintLeaf(98, 116, 38, 18, -2.55, '#a8eb8c', '#61ba58', '#2c7d32');
      mintLeaf(156, 108, 42, 20, -0.55, '#b8f29c', '#6ec962', '#338a39');
      x.restore();
    },

    '🧂': () => {
      x.save();
      const crystals = [
        [128, 116, 28, 0.2],
        [92, 146, 22, -0.4],
        [162, 144, 24, 0.55],
        [124, 164, 20, -0.15],
        [104, 100, 15, 0.4],
        [154, 104, 14, -0.3],
      ];
      crystals.forEach(([cx, cy, s, rot]) => {
        x.save();
        x.translate(cx, cy);
        x.rotate(rot);
        sh(10, 5, '#0c080544');
        const cg = x.createLinearGradient(-s, -s, s, s);
        cg.addColorStop(0, '#ffffff');
        cg.addColorStop(0.55, '#e6eef2');
        cg.addColorStop(1, '#a9bac4');
        x.fillStyle = cg;
        rrect(-s, -s, s * 2, s * 2, 4);
        x.fill();
        nosh();
        x.strokeStyle = '#ffffffcc';
        x.lineWidth = 1.5;
        x.stroke();
        x.restore();
      });
      x.restore();
    },

    '🚩': () => {
      x.save();
      sh(10, 5, '#0c050255');
      // Brass pole
      x.strokeStyle = '#e8c26a';
      x.lineWidth = 6;
      x.lineCap = 'round';
      x.beginPath();
      x.moveTo(86, 62);
      x.lineTo(86, 204);
      x.stroke();
      x.fillStyle = '#ffe28a';
      x.beginPath();
      x.arc(86, 58, 7, 0, 6.3);
      x.fill();
      // Pennant
      const fg = x.createLinearGradient(88, 68, 192, 134);
      fg.addColorStop(0, '#e85a4f');
      fg.addColorStop(1, '#9e2620');
      x.fillStyle = fg;
      x.beginPath();
      x.moveTo(88, 68);
      x.quadraticCurveTo(140, 82, 192, 98);
      x.quadraticCurveTo(140, 114, 88, 128);
      x.closePath();
      x.fill();
      nosh();
      x.restore();
    },

    '🧊': () => {
      x.save();
      x.translate(128, 128);
      x.rotate(-0.12);
      sh(14, 8, '#08182648');
      const iceG = x.createLinearGradient(-56, -56, 56, 56);
      iceG.addColorStop(0, '#eefaff');
      iceG.addColorStop(0.5, '#a8e0f7');
      iceG.addColorStop(1, '#58a8cc');
      x.fillStyle = iceG;
      rrect(-54, -54, 108, 108, 18);
      x.fill();
      nosh();
      x.strokeStyle = '#ffffffcc';
      x.lineWidth = 2.5;
      x.stroke();
      x.fillStyle = '#ffffff88';
      x.beginPath();
      x.ellipse(-20, -24, 22, 10, -0.5, 0, 6.3);
      x.fill();
      x.restore();
    },

    '⚫': () => {
      x.save();
      [
        [96, 152, 28],
        [158, 150, 28],
        [128, 104, 30],
      ].forEach(([cx, cy, r]) => {
        sh(12, 6, '#05020866');
        const pg = x.createRadialGradient(cx - r * 0.3, cy - r * 0.35, 3, cx, cy, r);
        pg.addColorStop(0, '#624b6e');
        pg.addColorStop(0.35, '#2b1d33');
        pg.addColorStop(1, '#0e0712');
        x.fillStyle = pg;
        x.beginPath();
        x.arc(cx, cy, r, 0, 6.3);
        x.fill();
        nosh();
        x.fillStyle = '#ffffff88';
        x.beginPath();
        x.ellipse(cx - r * 0.35, cy - r * 0.35, r * 0.22, r * 0.12, -0.6, 0, 6.3);
        x.fill();
      });
      x.restore();
    },

    '❄️': () => {
      x.save();
      x.translate(128, 128);
      sh(12, 4, '#08182644');
      x.strokeStyle = '#dff5ff';
      x.lineWidth = 6;
      x.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        x.save();
        x.rotate((i * Math.PI) / 3);
        x.beginPath();
        x.moveTo(0, 0);
        x.lineTo(0, -68);
        x.moveTo(-16, -42);
        x.lineTo(0, -54);
        x.lineTo(16, -42);
        x.stroke();
        x.restore();
      }
      nosh();
      x.restore();
    },

    '💎': () => {
      x.save();
      sh(14, 8, '#08182644');
      const gem = x.createLinearGradient(68, 72, 188, 188);
      gem.addColorStop(0, '#e8fbff');
      gem.addColorStop(0.5, '#7cd4f5');
      gem.addColorStop(1, '#2b7ba8');
      x.fillStyle = gem;
      x.beginPath();
      x.moveTo(92, 78);
      x.lineTo(164, 78);
      x.lineTo(192, 114);
      x.lineTo(128, 192);
      x.lineTo(64, 114);
      x.closePath();
      x.fill();
      nosh();
      x.strokeStyle = '#ffffffaa';
      x.lineWidth = 2;
      x.beginPath();
      x.moveTo(64, 114);
      x.lineTo(192, 114);
      x.moveTo(92, 78);
      x.lineTo(108, 114);
      x.lineTo(128, 192);
      x.lineTo(148, 114);
      x.lineTo(164, 78);
      x.stroke();
      x.restore();
    },

    '🍦': () => {
      x.save();
      sh(14, 8, '#14080244');
      // Whipped peak
      const cream = x.createRadialGradient(116, 112, 8, 128, 134, 68);
      cream.addColorStop(0, '#fffdf7');
      cream.addColorStop(0.7, '#f2e4cb');
      cream.addColorStop(1, '#cfb896');
      x.fillStyle = cream;
      [
        [128, 164, 54, 22],
        [128, 136, 42, 19],
        [128, 110, 30, 16],
      ].forEach(([cx, cy, rx, ry]) => {
        x.beginPath();
        x.ellipse(cx, cy, rx, ry, 0, 0, 6.3);
        x.fill();
      });
      x.beginPath();
      x.moveTo(106, 102);
      x.quadraticCurveTo(124, 54, 138, 66);
      x.quadraticCurveTo(148, 86, 150, 102);
      x.fill();
      nosh();
      x.restore();
    },

    '☁️': () => {
      x.save();
      sh(14, 8, '#14080244');
      const cl = x.createLinearGradient(68, 92, 188, 168);
      cl.addColorStop(0, '#ffffff');
      cl.addColorStop(1, '#e6dcd0');
      x.fillStyle = cl;
      [
        [94, 144, 30],
        [126, 122, 38],
        [162, 142, 28],
        [128, 150, 34],
      ].forEach(([cx, cy, r]) => {
        x.beginPath();
        x.arc(cx, cy, r, 0, 6.3);
        x.fill();
      });
      nosh();
      x.restore();
    },

    '🍪': () => {
      x.save();
      sh(14, 8, '#14080255');
      const ck = x.createRadialGradient(108, 108, 10, 128, 128, 72);
      ck.addColorStop(0, '#e8b97e');
      ck.addColorStop(0.65, '#b87a3d');
      ck.addColorStop(1, '#754418');
      x.fillStyle = ck;
      x.beginPath();
      x.arc(128, 128, 68, 0, 6.3);
      x.fill();
      nosh();
      [
        [102, 104, 8],
        [148, 102, 7],
        [124, 132, 9],
        [96, 148, 7],
        [154, 148, 8],
      ].forEach(([cx, cy, r]) => {
        x.fillStyle = '#3d1f0d';
        x.beginPath();
        x.arc(cx, cy, r, 0, 6.3);
        x.fill();
      });
      x.restore();
    },

    '🫧': () => {
      x.save();
      [
        [108, 144, 38],
        [158, 102, 24],
        [156, 164, 18],
      ].forEach(([cx, cy, r]) => {
        const bg2 = x.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
        bg2.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
        bg2.addColorStop(0.7, 'rgba(186, 232, 255, 0.22)');
        bg2.addColorStop(1, 'rgba(255, 198, 238, 0.55)');
        x.fillStyle = bg2;
        x.beginPath();
        x.arc(cx, cy, r, 0, 6.3);
        x.fill();
        x.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        x.lineWidth = 2;
        x.stroke();
        x.fillStyle = '#ffffffcc';
        x.beginPath();
        x.ellipse(cx - r * 0.35, cy - r * 0.35, r * 0.22, r * 0.11, -0.6, 0, 6.3);
        x.fill();
      });
      x.restore();
    },

    '✨': () => {
      x.save();
      sh(14, 0, '#ffd86e99');
      star(122, 134, 48, 13, 4, '#fff7cc', '#f2b84b');
      star(168, 88, 22, 6, 4, '#fff7cc', '#f2b84b');
      star(82, 92, 16, 4.5, 4, '#fff7cc', '#f2b84b');
      nosh();
      x.restore();
    },

    '🪩': () => {
      x.save();
      sh(14, 6, '#0c081455');
      const mb = x.createRadialGradient(104, 104, 8, 128, 128, 66);
      mb.addColorStop(0, '#ffffff');
      mb.addColorStop(0.5, '#b8c4d4');
      mb.addColorStop(1, '#4c5666');
      x.fillStyle = mb;
      x.beginPath();
      x.arc(128, 128, 64, 0, 6.3);
      x.fill();
      nosh();
      x.save();
      x.beginPath();
      x.arc(128, 128, 64, 0, 6.3);
      x.clip();
      x.strokeStyle = '#ffffff88';
      x.lineWidth = 1.5;
      for (let i = -3; i <= 3; i++) {
        x.beginPath();
        x.moveTo(64, 128 + i * 18);
        x.lineTo(192, 128 + i * 18);
        x.stroke();
        x.beginPath();
        x.ellipse(128, 128, Math.abs(i) * 20 + 6, 64, 0, 0, 6.3);
        x.stroke();
      }
      x.restore();
      star(84, 84, 16, 4, 4, '#ffffff', '#dce8ff');
      x.restore();
    },

    '🥤': () => {
      x.save();
      x.translate(128, 128);
      x.rotate(0.24);
      sh(10, 5, '#0c050255');
      x.fillStyle = '#f7efe2';
      rrect(-10, -76, 20, 152, 8);
      x.fill();
      nosh();
      x.save();
      rrect(-10, -76, 20, 152, 8);
      x.clip();
      x.fillStyle = '#d84a4a';
      for (let y = -80; y < 90; y += 28) {
        x.beginPath();
        x.moveTo(-14, y);
        x.lineTo(14, y + 12);
        x.lineTo(14, y + 24);
        x.lineTo(-14, y + 12);
        x.closePath();
        x.fill();
      }
      x.restore();
      x.restore();
    },

    '🎋': () => {
      x.save();
      sh(10, 5, '#0c180855');
      const bG = x.createLinearGradient(112, 68, 144, 198);
      bG.addColorStop(0, '#96d468');
      bG.addColorStop(1, '#447a26');
      x.fillStyle = bG;
      rrect(118, 66, 20, 132, 6);
      x.fill();
      nosh();
      x.strokeStyle = '#d4f0a8';
      x.lineWidth = 3;
      [108, 152].forEach((ny) => {
        x.beginPath();
        x.moveTo(116, ny);
        x.lineTo(140, ny);
        x.stroke();
      });
      mintLeaf(92, 98, 30, 10, -2.5, '#a8e678', '#5c9e34', '#2c5e14');
      mintLeaf(162, 134, 32, 10, -0.5, '#a8e678', '#5c9e34', '#2c5e14');
      x.restore();
    },

    '🌟': () => {
      x.save();
      sh(16, 0, '#ffd86eaa');
      star(128, 128, 66, 28, 5, '#fff5b8', '#e69b24');
      nosh();
      x.restore();
    },
  };

  (
    A[symbol] ||
    (() => {
      sh(12, 6);
      x.fillStyle = '#f5e6c8';
      x.font = '96px serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(symbol, 128, 134);
    })
  )();

  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
