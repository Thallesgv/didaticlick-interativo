// DidatiClick · Construções Auxiliares: desenho geométrico em SVG com pontos que se arrastam.
// Coordenadas em pixels do viewBox (y para baixo).
const G = {
  NAVY: '#0E2354', OR: '#F7821F', BLUE: '#2457D6', GRAY: '#9CA3AF', LB: '#EEF3FF', PK: '#FDE9D8',
  d: (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]),
  mid: (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
  add: (a, v, k = 1) => [a[0] + v[0] * k, a[1] + v[1] * k],
  dir: deg => [Math.cos(deg * Math.PI / 180), -Math.sin(deg * Math.PI / 180)],
  ang(V, A, B) { const a = Math.atan2(A[1] - V[1], A[0] - V[0]), b = Math.atan2(B[1] - V[1], B[0] - V[0]); let d = Math.abs(a - b) * 180 / Math.PI; return d > 180 ? 360 - d : d; },
  inter(a, b, c, d) { const x1 = a[0], y1 = a[1], x2 = b[0], y2 = b[1], x3 = c[0], y3 = c[1], x4 = d[0], y4 = d[1];
    const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4); if (Math.abs(den) < 1e-9) return null;
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den; return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)]; },
  foot(p, a, b) { const ux = b[0] - a[0], uy = b[1] - a[1], t = ((p[0] - a[0]) * ux + (p[1] - a[1]) * uy) / (ux * ux + uy * uy); return [a[0] + ux * t, a[1] + uy * t]; },
  refl(p, a, b) { const f = G.foot(p, a, b); return [2 * f[0] - p[0], 2 * f[1] - p[1]]; },
  rot(p, c, deg) { const t = -deg * Math.PI / 180, dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(t) - dy * Math.sin(t), c[1] + dx * Math.sin(t) + dy * Math.cos(t)]; },
  area: P => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2,
  // ---- desenho
  seg: (a, b, c = '#0E2354', w = 2.2, dash = '') => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`,
  reta(a, b, c, w, dash, ext = 900) { const L = G.d(a, b) || 1, u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return G.seg(G.add(a, u, -ext), G.add(b, u, ext), c, w, dash); },
  poly: (P, fill = '#EEF3FF', c = '#0E2354', w = 2) => `<polygon points="${P.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="${fill}" fill-opacity=".85" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`,
  circ: (c, r, col = '#0E2354', fill = 'none', dash = '', w = 2) => `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" stroke="${col}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`,
  dot: (p, c = '#0E2354', r = 3.5) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${c}"/>`,
  txt: (p, s, c = '#0E2354', fs = 14, a = 'middle', w = 700) => `<text x="${p[0].toFixed(1)}" y="${(p[1] + fs * .35).toFixed(1)}" font-size="${fs}" font-weight="${w}" fill="${c}" text-anchor="${a}" font-family="Poppins,sans-serif">${s}</text>`,
  // rótulo de vértice empurrado para longe do ponto c (centro da figura)
  lab(p, s, c, k = 14, col = '#0E2354') { const L = G.d(p, c) || 1; return G.txt([p[0] + (p[0] - c[0]) / L * k, p[1] + (p[1] - c[1]) / L * k], s, col, 15); },
  // arco do ângulo AVB (o menor) com rótulo
  arc(V, A, B, r = 26, c = '#F7821F', lab = '', fill = '') {
    let a1 = Math.atan2(A[1] - V[1], A[0] - V[0]), a2 = Math.atan2(B[1] - V[1], B[0] - V[0]); let d = a2 - a1;
    while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    const n = 24; let pts = []; for (let i = 0; i <= n; i++) { const t = a1 + d * i / n; pts.push([V[0] + r * Math.cos(t), V[1] + r * Math.sin(t)]); }
    let g = fill ? `<path d="M${V[0]},${V[1]} L${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L')} Z" fill="${fill}" stroke="none"/>` : '';
    g += `<polyline points="${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="2.2"/>`;
    if (lab) { const tm = a1 + d / 2, rr = r + 10 + 3 * Math.max(0, String(lab).length - 3) + (Math.abs(d) < .7 ? 14 : 0); g += G.txt([V[0] + rr * Math.cos(tm), V[1] + rr * Math.sin(tm)], lab, c, 14); }
    return g;
  },
  rt(V, A, B, c = '#F7821F', z = 11) { const L1 = G.d(V, A), L2 = G.d(V, B), u = [(A[0] - V[0]) / L1, (A[1] - V[1]) / L1], v = [(B[0] - V[0]) / L2, (B[1] - V[1]) / L2];
    const p1 = G.add(V, u, z), p3 = G.add(V, v, z), p2 = G.add(p1, v, z); return `<polyline points="${p1} ${p2} ${p3}" fill="none" stroke="${c}" stroke-width="1.6"/>`; },
  alca: (p, k) => `<circle data-h="${k}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="20" fill="#F7821F" fill-opacity=".14" stroke="#F7821F" stroke-width="2" style="cursor:grab"/>` + G.dot(p, '#F7821F', 5),
  // ---- cena arrastável: o = {el, W, H, pts:{nome:[x,y]}, draw:()=>svg, lim:(nome,[x,y])=>[x,y], depois:()=>{}}
  cena(o) {
    const el = typeof o.el === 'string' ? document.getElementById(o.el) : o.el; let arr = null;
    el.innerHTML = `<svg viewBox="0 0 ${o.W} ${o.H}" width="${o.W}" style="max-width:100%;height:auto;touch-action:none"></svg>`;
    const s = el.querySelector('svg');
    function pinta() { s.innerHTML = o.draw(); if (o.depois) o.depois(); }
    function xy(ev) { const pt = s.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const q = pt.matrixTransform(s.getScreenCTM().inverse()); return [q.x, q.y]; }
    s.addEventListener('pointerdown', ev => { const h = ev.target.closest('[data-h]'); if (!h || (o.trava && o.trava())) return; arr = h.dataset.h; s.setPointerCapture(ev.pointerId); ev.preventDefault(); });
    s.addEventListener('pointermove', ev => { if (!arr) return; let p = xy(ev); p = [Math.max(6, Math.min(o.W - 6, p[0])), Math.max(6, Math.min(o.H - 6, p[1]))]; if (o.lim) p = o.lim(arr, p); if (p) { o.pts[arr] = p; pinta(); } });
    const solta = () => { arr = null; }; s.addEventListener('pointerup', solta); s.addEventListener('pointercancel', solta);
    o.pinta = pinta; pinta(); return o;
  },
  f1: v => String(Math.round(v * 10) / 10).replace('.', ','),
  g0: v => String(Math.round(v)) + '°',
};
