// DidatiClick · A Matemática na Administração: utilidades extras da pasta adm/.
// Fatia de círculo: centro (cx, cy), raio r, ângulos a0 → a1 em graus (anti-horário a partir do eixo x).
function WEDGE(cx, cy, r, a0, a1, f, extra) { if (r <= 0) return ''; const p = a => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `<path d="M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${f}" ${extra || ''}/>`; }
// Seringa deitada: canto (x, y), comprimento L do corpo, altura h, capacidade cap (mL) e volume v (mL), com marcas de 0 a cap.
function SERINGA(x, y, L, h, cap, v) { const f = Math.min(1, v / cap); let s = RC(x, y, L, h, '#F3F8FB', 'stroke="#9FB4C4" stroke-width="2"') + RC(x, y + 3, L * f, h - 6, ORANGE);
  s += RC(x + L * f, y + 1, 5, h - 2, '#6B7280') + LN(x + L * f + 5, y + h / 2, x + L + 14, y + h / 2, '#6B7280', 3) + RC(x + L + 14, y - 4, 5, h + 8, '#6B7280') + LN(x, y + h / 2, x - 18, y + h / 2, '#6B7280', 1.5);
  const n = cap <= 1 ? 10 : cap <= 5 ? cap * 5 : cap; for (let k = 0; k <= n; k++) { const xx = x + L * k / n, big = k % (cap <= 1 ? 5 : cap <= 5 ? 5 : 5) == 0; s += LN(xx, y, xx, y + (big ? 8 : 4), NAVY, big ? 1.2 : 0.6); if (big) s += TX(xx, y - 4, vg(k * cap / n), { fs: 8 }); }
  if (v > cap + 1e-9) s += TX(x + L / 2, y + h + 16, 'não cabe numa seringa de ' + cap + ' mL', { fs: 10, c: '#B91C1C' }); else s += TX(x + L * f, y + h + 16, r2(v) + ' mL', { fs: 11, c: ORANGE });
  return s; }
// Números curtos para eixos: 54000 → "54 mil".
const KM = v => Math.abs(v) >= 1000 ? fmt(Math.round(v / 100) / 10) + ' mil' : fmt(Math.round(v * 100) / 100);
// Gráfico de funções. o = {W, H, xmax, ymin, ymax, dx, dy, rx, ry, fs: [[f, cor, nome]], pts: [[x, y, texto, cor, [dx, dy, âncora]?]], area: [f, g]}.
function GRAF(o) { const W = o.W || 340, H = o.H || 250, pl = 50, pr = 12, pt = 22, pb = 46, X = x => pl + (W - pl - pr) * x / o.xmax, Y = y => H - pb - (H - pt - pb) * (y - o.ymin) / (o.ymax - o.ymin);
  let s = RC(0, 0, W, H, '#fff', 'rx="10"') + `<defs><clipPath id="cpg"><rect x="${pl}" y="${pt}" width="${W - pl - pr}" height="${H - pt - pb}"/></clipPath></defs>`;
  for (let k = Math.ceil(o.ymin / o.dy); k * o.dy <= o.ymax + 1e-9; k++) { const y = k * o.dy; s += LN(pl, Y(y), W - pr, Y(y), '#EEF2F6', 1) + TX(pl - 4, Y(y) + 3, KM(y), { fs: 8, a: 'end', c: '#6B7280', w: 400 }); }
  for (let k = 0; k * o.dx <= o.xmax + 1e-9; k++) { const x = k * o.dx; s += LN(X(x), pt, X(x), H - pb, '#EEF2F6', 1) + TX(X(x), H - pb + 12, KM(x), { fs: 8, c: '#6B7280', w: 400 }); }
  let g = '';
  if (o.area) { const [f, h] = o.area, n = 100; for (let i = 0; i < n; i++) { const a = o.xmax * i / n, b = o.xmax * (i + 1) / n, c = f((a + b) / 2) > h((a + b) / 2) ? '#DDF0E3' : '#F9DEDA';
    g += `<polygon points="${X(a)},${Y(f(a))} ${X(b)},${Y(f(b))} ${X(b)},${Y(h(b))} ${X(a)},${Y(h(a))}" fill="${c}" stroke="${c}" stroke-width="0.8"/>`; } }
  (o.fs || []).forEach(q => { let p = ''; for (let i = 0; i <= 60; i++) { const x = o.xmax * i / 60; p += X(x).toFixed(1) + ',' + Y(q[0](x)).toFixed(1) + ' '; } g += `<polyline points="${p}" fill="none" stroke="${q[1]}" stroke-width="2.5"/>`; });
  s += `<g clip-path="url(#cpg)">${g}</g>` + LN(pl, pt, pl, H - pb, NAVY, 1.2) + LN(pl, Y(Math.max(o.ymin, 0)), W - pr, Y(Math.max(o.ymin, 0)), NAVY, 1.2);
  (o.pts || []).forEach(q => { if (q[0] < 0 || q[0] > o.xmax || q[1] < o.ymin || q[1] > o.ymax) return; const x = X(q[0]), y = Y(q[1]), dir = x > W * 0.6 ? 'end' : 'start';
    s += CIR(x, y, 4.5, q[3], 'stroke="#fff" stroke-width="1.5"'); if (q[2]) { const o4 = q[4] || [dir == 'end' ? -7 : 7, dir == 'end' ? -8 : 15, dir]; s += TX(x + o4[0], y + o4[1], q[2], { fs: 9, a: o4[2], c: q[3] }).replace('<text', '<text stroke="#fff" stroke-width="3" paint-order="stroke"'); } });
  s += TX(W - pr, H - pb + 24, o.rx || 'camisas (x)', { fs: 9, a: 'end', c: NAVY }) + TX(pl, pt - 8, o.ry || 'reais', { fs: 9, a: 'start', c: NAVY });
  let lx = 12; (o.fs || []).forEach(q => { if (!q[2]) return; s += RC(lx, H - 14, 12, 4, q[1]) + TX(lx + 16, H - 9, q[2], { fs: 9, a: 'start', c: q[1] }); lx += 22 + q[2].length * 5.2; });
  return SVG(W, H, s); }
