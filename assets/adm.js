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
