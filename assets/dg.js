// Laboratório de régua e compasso da série Desenho Geométrico (DidatiClick).
// Lê os roteiros de data/dg_cons.js (gerados pelo mesmo programa que desenha as figuras do livro).
// Modo Assistir: passo a passo, com os pontos dados arrastáveis. Modo Construir: régua e compasso na tela, a página confere.
(() => {
'use strict';
const $ = i => document.getElementById(i);
const q = new URLSearchParams(location.search);
const NAVY = '#0E2354', LAR = '#F7821F', CINZA = '#B6BECB', VERDE = '#15803D', VERDEC = '#DCFCE7', PESS = '#FDE9D8', AZUL = '#2457D6';
const nf = (v, c = 1) => (Math.round(v * 10 ** c) / 10 ** c).toString().replace('.', ',');
const temOpc = op => op.length > 0 && op[op.length - 1] !== null && typeof op[op.length - 1] === 'object' && !Array.isArray(op[op.length - 1]);
const opts = op => temOpc(op) ? op[op.length - 1] : {};
const args = op => temOpc(op) ? op.slice(0, -1) : op;

// ------------------------------------------------------------------ geometria
function inter(g1, g2, k) {
  if (g1[0] === 'L' && g2[0] === 'C') return inter(g2, g1, k);
  if (g1[0] === 'L' && g2[0] === 'L') {
    const [x1, y1] = g1[1], [x2, y2] = g1[2], [x3, y3] = g2[1], [x4, y4] = g2[2];
    const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4); if (Math.abs(d) < 1e-12) return null;
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d; return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
  }
  if (g1[0] === 'C' && g2[0] === 'L') {
    const [cx, cy] = g1[1], r = g1[2], [ax, ay] = g2[1], [bx, by] = g2[2];
    const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L;
    const t0 = (cx - ax) * ux + (cy - ay) * uy, px = ax + t0 * ux, py = ay + t0 * uy;
    const h2 = r * r - ((cx - px) ** 2 + (cy - py) ** 2); if (h2 < -1e-9) return null;
    const h = Math.sqrt(Math.max(h2, 0)); return [px + k * h * ux, py + k * h * uy];
  }
  if (g1[0] === 'C' && g2[0] === 'C') {
    const [x1, y1] = g1[1], r1 = g1[2], [x2, y2] = g2[1], r2 = g2[2];
    const d = Math.hypot(x2 - x1, y2 - y1); if (d < 1e-12 || d > r1 + r2 + 1e-9 || d < Math.abs(r1 - r2) - 1e-9) return null;
    const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(r1 * r1 - a * a, 0));
    const ux = (x2 - x1) / d, uy = (y2 - y1) / d, mx = x1 + a * ux, my = y1 + a * uy;
    return [mx - k * h * uy, my + k * h * ux];
  }
  return null;
}
function avalia(C, pos) {
  const g = {};
  for (const [, ops] of C.passos) for (const op of ops) {
    const a = args(op), t = a[0], n = a[1];
    if (t === 'P') g[n] = ['P', (pos && pos[n]) || [a[2], a[3]]];
    else if (t === 'S' || t === 'R' || t === 'SR') g[n] = ['L', g[a[2]][1], g[a[3]][1], t];
    else if (t === 'C') { const o = g[a[2]][1], p = g[a[3]][1]; g[n] = ['C', o, Math.hypot(p[0] - o[0], p[1] - o[1])]; }
    else if (t === 'CN') g[n] = ['C', g[a[2]][1], a[3]];
    else if (t === 'CT') { const o = g[a[2]][1], p = g[a[3]][1], r = g[a[4]][1]; g[n] = ['C', o, Math.hypot(r[0] - p[0], r[1] - p[1])]; }
    else if (t === 'I') { const p = inter(g[a[2]], g[a[3]], a.length > 4 ? a[4] : 1); if (!p) return { erro: n }; g[n] = ['P', p]; }
    else if (t === 'Pol') g[n] = ['Pol', a[2].map(x => g[x][1])];
    else if (t === 'Ang') g[n] = ['Ang', g[a[2]][1], g[a[3]][1], g[a[4]][1]];
  }
  return g;
}
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
function angulo(p, o, q) { let t = (Math.atan2(q[1] - o[1], q[0] - o[0]) - Math.atan2(p[1] - o[1], p[0] - o[0])) * 180 / Math.PI; t = ((t % 360) + 360) % 360; return Math.min(t, 360 - t); }

// ------------------------------------------------------------------ desenho (SVG)
const SVGNS = 'http://www.w3.org/2000/svg';
function el(tag, at, pai) { const e = document.createElementNS(SVGNS, tag); for (const k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
let V = null;   // viewport: {x0, y0, esc, W, H}
function viewport(C) {
  const g = avalia(C), pts = [];
  for (const n in g) { const o = g[n]; if (o[0] === 'P') pts.push(o[1]); else if (o[0] === 'L') pts.push(o[1], o[2]); else if (o[0] === 'C') pts.push([o[1][0] - o[2] * .35, o[1][1]], [o[1][0] + o[2] * .35, o[1][1]]); }
  let x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0])), y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
  const m = Math.max(x1 - x0, y1 - y0) * .22 + .4; x0 -= m; x1 += m; y0 -= m; y1 += m;
  const W = 640, esc = W / (x1 - x0), H = Math.min(Math.max((y1 - y0) * esc, 320), 760);
  return { x0, y0: (y0 + y1) / 2 - H / esc / 2, esc, W, H };
}
const SX = p => (p[0] - V.x0) * V.esc, SY = p => V.H - (p[1] - V.y0) * V.esc;
const M = (x, y) => [x / V.esc + V.x0, (V.H - y) / V.esc + V.y0];
function recorta(p, q, semi) {
  const x0 = V.x0, x1 = V.x0 + V.W / V.esc, y0 = V.y0, y1 = V.y0 + V.H / V.esc, dx = q[0] - p[0], dy = q[1] - p[1], ts = [];
  if (Math.abs(dx) > 1e-12) ts.push((x0 - p[0]) / dx, (x1 - p[0]) / dx);
  if (Math.abs(dy) > 1e-12) ts.push((y0 - p[1]) / dy, (y1 - p[1]) / dy);
  const ok = ts.filter(t => { const x = p[0] + t * dx, y = p[1] + t * dy; return x >= x0 - 1e-6 && x <= x1 + 1e-6 && y >= y0 - 1e-6 && y <= y1 + 1e-6; });
  if (ok.length < 2) return null; let a = Math.min(...ok), b = Math.max(...ok); if (semi) a = Math.max(a, 0); if (b <= a) return null;
  return [[p[0] + a * dx, p[1] + a * dy], [p[0] + b * dx, p[1] + b * dy]];
}
function linha(s, o, cor, w, tr) {
  let p = o[1], q = o[2];
  if (o[3] === 'R' || o[3] === 'SR') { const r = recorta(p, q, o[3] === 'SR'); if (!r) return; [p, q] = r; }
  el('line', { x1: SX(p), y1: SY(p), x2: SX(q), y2: SY(q), stroke: cor, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-dasharray': tr || '' }, s);
}
function circ(s, o, cor, w, tr, faixas) {
  const c = o[1], r = o[2];
  if (!faixas) { el('circle', { cx: SX(c), cy: SY(c), r: r * V.esc, fill: 'none', stroke: cor, 'stroke-width': w, 'stroke-dasharray': tr || '' }, s); return; }
  for (const [a0, a1] of faixas) {
    let d = ''; for (let i = 0; i <= 40; i++) { const t = (a0 + (a1 - a0) * i / 40) * Math.PI / 180; const p = [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; d += (i ? 'L' : 'M') + SX(p).toFixed(1) + ' ' + SY(p).toFixed(1); }
    el('path', { d, fill: 'none', stroke: cor, 'stroke-width': w, 'stroke-dasharray': tr || '' }, s);
  }
}
function ponto(s, p, cor, nome, r) {
  el('circle', { cx: SX(p), cy: SY(p), r: r || 5, fill: cor, stroke: '#fff', 'stroke-width': 2 }, s);
  if (nome) { const t = el('text', { x: SX(p) + 9, y: SY(p) - 9, 'font-size': 15, 'font-weight': 700, fill: cor, 'font-family': 'Poppins,sans-serif' }, s); t.textContent = nome; }
}
function faixasDe(C, g, n, o) {
  if (o.maior) { const [cx, cy] = g[n][1], pa = g[o.maior[0]][1], pb = g[o.maior[1]][1];
    const aa = Math.atan2(pa[1] - cy, pa[0] - cx) * 180 / Math.PI, ab = Math.atan2(pb[1] - cy, pb[0] - cx) * 180 / Math.PI, s = ((ab - aa) % 360 + 360) % 360;
    return s > 180 ? [[aa, aa + s]] : [[ab, ab + 360 - s]]; }
  if (o.cheia) return null;
  const [cx, cy] = g[n][1], angs = [];
  for (const [, ops] of C.passos) for (const op of ops) { const a = args(op); if (a[0] === 'I' && (a[2] === n || a[3] === n) && g[a[1]]) angs.push(Math.atan2(g[a[1]][1][1] - cy, g[a[1]][1][0] - cx) * 180 / Math.PI); }
  if (!angs.length) return null;
  return angs.map(a => [a - (o.abre || 18), a + (o.abre || 18)]);
}

// ------------------------------------------------------------------ o compasso desenhado (ponta seca em c, grafite em q; coordenadas de tela)
function compasso(s, c, q, opac) {
  const [cx, cy] = c, [px, py] = q, d = Math.hypot(px - cx, py - cy);
  let L = Math.max(d * .62, 78); if (d / 2 > L * .97) L = d / 2 / .97;
  const h = Math.sqrt(Math.max(L * L - d * d / 4, 0));
  let nx = 0, ny = -1;
  if (d > 1e-6) { nx = -(py - cy) / d; ny = (px - cx) / d; if (ny > 0 || (Math.abs(ny) < 1e-9 && nx > 0)) { nx = -nx; ny = -ny; } }
  const hx = (cx + px) / 2 + nx * h, hy = (cy + py) / 2 + ny * h;
  const g = el('g', { opacity: opac == null ? 1 : opac, 'pointer-events': 'none' }, s);
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  // sombra leve
  el('line', { x1: hx + 3, y1: hy + 4, x2: cx + 3, y2: cy + 4, stroke: 'rgba(0,0,0,.12)', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
  el('line', { x1: hx + 3, y1: hy + 4, x2: px + 3, y2: py + 4, stroke: 'rgba(0,0,0,.12)', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
  // perna da ponta seca: haste metálica e agulha
  const a1 = lerp([hx, hy], [cx, cy], .86);
  el('line', { x1: hx, y1: hy, x2: a1[0], y2: a1[1], stroke: '#7C8796', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  el('line', { x1: hx, y1: hy, x2: a1[0], y2: a1[1], stroke: '#C9D1DC', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g);
  el('line', { x1: a1[0], y1: a1[1], x2: cx, y2: cy, stroke: '#374151', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g);
  // perna do lápis: haste, porta-grafite amarelo e ponta de grafite
  const b1 = lerp([hx, hy], [px, py], .62), b2 = lerp([hx, hy], [px, py], .9);
  el('line', { x1: hx, y1: hy, x2: b1[0], y2: b1[1], stroke: '#7C8796', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  el('line', { x1: hx, y1: hy, x2: b1[0], y2: b1[1], stroke: '#C9D1DC', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g);
  el('line', { x1: b1[0], y1: b1[1], x2: b2[0], y2: b2[1], stroke: '#F5B82E', 'stroke-width': 9, 'stroke-linecap': 'butt' }, g);
  el('line', { x1: b2[0], y1: b2[1], x2: px, y2: py, stroke: '#E9C9A0', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  const b3 = lerp(b2, [px, py], .55);
  el('line', { x1: b3[0], y1: b3[1], x2: px, y2: py, stroke: '#1F2937', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, g);
  // articulação e cabo
  el('line', { x1: hx, y1: hy, x2: hx + nx * 26, y2: hy + ny * 26, stroke: '#4B5563', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  el('circle', { cx: hx + nx * 28, cy: hy + ny * 28, r: 5, fill: '#F7821F' }, g);
  el('circle', { cx: hx, cy: hy, r: 9, fill: '#374151' }, g);
  el('circle', { cx: hx, cy: hy, r: 3.2, fill: '#C9D1DC' }, g);
  el('circle', { cx: px, cy: py, r: 2.5, fill: '#1F2937' }, g);
}
// corta as faixas de um arco na fração t (0 a 1) do comprimento total; devolve as faixas e o ângulo onde o grafite está
function parcial(fx, t) {
  const tot = fx.reduce((s, [a, b]) => s + (b - a), 0); let falta = tot * t; const out = []; let ang = fx[0][0];
  for (const [a, b] of fx) { if (falta <= 0) break; const e = Math.min(b, a + falta); out.push([a, e]); ang = e; falta -= (e - a); }
  return { fx: out, ang };
}
const VEL = 1100;   // ms para cada arco do compasso
let anim = null;    // {passo, t0}
function anima() { anim = { passo, t0: performance.now() }; const f = () => { if (!anim || modo !== 'assistir') return; desenhaAssistir(); if (anim && performance.now() - anim.t0 < anim.dur) requestAnimationFrame(f); else { anim = null; desenhaAssistir(); } }; requestAnimationFrame(f); }

// ------------------------------------------------------------------ página
const C = (window.DGC || {})[q.get('c')];
if (!C) { document.querySelector('main').innerHTML = '<div class="card"><p>Construção não encontrada.</p></div>'; return; }
$('title').textContent = C.t; document.title = C.t + ' · DidatiClick';
const dados0 = {}; for (const op of C.passos[0][1]) { const a = args(op); if (a[0] === 'P') dados0[a[1]] = [a[2], a[3]]; }
let pos = JSON.parse(JSON.stringify(dados0)), passo = 0, modo = q.get('modo') === 'construir' ? 'construir' : 'assistir';
V = viewport(C);
const svg = el('svg', { viewBox: `0 0 ${V.W} ${V.H}`, width: '100%' }, $('tela'));
svg.style.touchAction = 'none'; svg.style.background = '#fff'; svg.style.borderRadius = '12px';
const camada = el('g', {}, svg);

function rotulo(n) { return (C.rot && n in C.rot) ? C.rot[n] : n; }

function desenhaAssistir() {
  camada.innerHTML = '';
  let g = avalia(C, pos);
  if (g.erro) { $('aviso').innerHTML = `<div class="msg bad">Com os pontos nessa posição, a construção não fecha (os arcos não se cortam). Arraste de volta.</div>`; g = avalia(C, last); }
  else { $('aviso').innerHTML = ''; last = JSON.parse(JSON.stringify(pos)); }
  const final = passo === C.passos.length - 1, it = [];
  C.passos.slice(0, passo + 1).forEach(([, ops], k) => ops.forEach(op => {
    const a = args(op), o = opts(op);
    let papel = (a[0] === 'P' && k === 0) || o.papel === 'dado' ? 'dado' : (o.papel === 'res' && final) ? 'res' : k === passo ? 'novo' : 'velho';
    it.push([papel, a, o]);
  }));
  const cor = { dado: NAVY, velho: CINZA, novo: LAR, res: VERDE }, larg = { dado: 2.5, velho: 1.4, novo: 3, res: 3.5 };
  for (const [papel, a] of it) if (a[0] === 'Pol' && papel !== 'velho') el('polygon', { points: g[a[1]][1].map(p => SX(p) + ',' + SY(p)).join(' '), fill: papel === 'res' ? VERDEC : PESS }, camada);
  const ord = { velho: 0, dado: 1, res: 2, novo: 3 };
  // círculos do passo atual: o compasso traça um de cada vez
  const novos = it.filter(([papel, a]) => (papel === 'novo' || (papel === 'res' && C.passos[passo][1].some(op => args(op)[1] === a[1]))) && g[a[1]] && g[a[1]][0] === 'C');
  let T = 1;
  if (anim && anim.passo === passo && novos.length) { anim.dur = VEL * novos.length; T = Math.min((performance.now() - anim.t0) / anim.dur, 1); }
  let pose = null;
  for (const [papel, a, o] of it.slice().sort((x, y) => ord[x[0]] - ord[y[0]])) {
    const ob = g[a[1]]; if (!ob) continue;
    if (ob[0] === 'L') linha(camada, ob, cor[papel], larg[papel]);
    else if (ob[0] === 'C') {
      let fx = faixasDe(C, g, a[1], o);
      const i = novos.findIndex(x => x[1] === a);
      if (i >= 0) {
        const ti = Math.max(0, Math.min(T * novos.length - i, 1));
        const base = fx || [[0, 360]], pr = parcial(base, ti);
        if (ti <= 0) continue;
        fx = ti < 1 ? pr.fx : fx;
        if (ti < 1 || i === novos.length - 1) { const t = pr.ang * Math.PI / 180; pose = [ob[1], [ob[1][0] + ob[2] * Math.cos(t), ob[1][1] + ob[2] * Math.sin(t)]]; }
      }
      circ(camada, ob, cor[papel], larg[papel], papel === 'res' || papel === 'dado' || o.solido ? '' : '7 5', fx);
    }
  }
  for (const [papel, a] of it) if (a[0] === 'P' || a[0] === 'I') {
    const p = g[a[1]][1], nm = rotulo(a[1]);
    ponto(camada, p, { dado: NAVY, velho: '#8A94A6', novo: LAR, res: VERDE }[papel], nm && !nm.startsWith('_') ? nm : '', papel === 'dado' ? 8 : 5);
  }
  if (pose && $('vercomp').checked) compasso(camada, [SX(pose[0]), SY(pose[0])], [SX(pose[1]), SY(pose[1])], T < 1 ? 1 : .9);
  // alças dos pontos dados
  for (const n in dados0) { const p = g[n][1]; const h = el('circle', { cx: SX(p), cy: SY(p), r: 18, fill: 'transparent', style: 'cursor:grab' }, camada); h.dataset.n = n; }
  $('passos').innerHTML = C.passos.map(([t], k) => `<div class="${k < passo ? 'feito' : k === passo ? 'agora' : ''}"><b>${k + 1}.</b> ${t}</div>`).join('');
  $('num').textContent = `Passo ${passo + 1} de ${C.passos.length}`;
  medidas(g);
}
let last = JSON.parse(JSON.stringify(pos));
function medidas(g) {
  const L = (C.med || []).map(m => m[0] === 'd' ? `${m[1]}${m[2]} = <b>${nf(dist(g[m[1]][1], g[m[2]][1]))}</b>` : `ângulo ${m[1]}${m[2]}${m[3]} = <b>${nf(angulo(g[m[1]][1], g[m[2]][1], g[m[3]][1]))}°</b>`);
  $('med').innerHTML = L.length ? 'Medidas agora: ' + L.join(' · ') : '';
}

// ------------------------------------------------------------------ arrastar os dados
let arrasta = null;
function ptTela(ev) { const r = svg.getBoundingClientRect(); return [(ev.clientX - r.left) * V.W / r.width, (ev.clientY - r.top) * V.H / r.height]; }
svg.addEventListener('pointerdown', ev => {
  const [x, y] = ptTela(ev);
  if (modo === 'assistir') {
    let melhor = null, dm = 24;
    for (const n in pos) { const p = pos[n], d = Math.hypot(SX(p) - x, SY(p) - y); if (d < dm) { dm = d; melhor = n; } }
    if (melhor) { arrasta = melhor; svg.setPointerCapture(ev.pointerId); }
  } else clique(x, y);
});
svg.addEventListener('pointermove', ev => {
  const [x, y] = ptTela(ev);
  if (modo === 'assistir' && arrasta) { pos[arrasta] = M(x, y); desenhaAssistir(); }
  if (modo === 'construir') { mouse = [x, y]; desenhaConstruir(); }
});
svg.addEventListener('pointerup', () => { arrasta = null; });

// ------------------------------------------------------------------ modo Construir
let objs = [], pts = [], ferramenta = 'compasso', cliques = [], mouse = null, pista = 0, feito = false;
// pts: pontos conhecidos [{p, nome}] (dados + interseções que o aluno marcou ou que surgem)
function dadosObjs() {
  const g = avalia(C, pos), out = [];
  for (const op of C.passos[0][1]) { const a = args(op); if (a[0] !== 'P' && a[0] !== 'Pol' && a[0] !== 'Ang') out.push({ g: g[a[1]], dado: true }); }
  return out;
}
function conhecidos() {
  const g = avalia(C, pos), L = [];
  for (const n in dados0) L.push({ p: g[n][1], nome: rotulo(n), dado: true });
  const todos = dadosObjs().concat(objs);
  for (let i = 0; i < todos.length; i++) for (let j = i + 1; j < todos.length; j++) for (const k of [1, -1]) {
    const p = inter(todos[i].g, todos[j].g, k); if (!p) continue;
    if (!dentro(todos[i].g, p) || !dentro(todos[j].g, p)) continue;
    if (!L.some(x => dist(x.p, p) < 1e-6)) L.push({ p });
    if (todos[i].g[0] === 'L' && todos[j].g[0] === 'L') break;
  }
  for (const x of livres) if (!L.some(y => dist(y.p, x) < 1e-6)) L.push({ p: x, livre: true });
  return L;
}
let livres = [];
function dentro(o, p) {   // segmento e semirreta só valem no pedaço desenhado
  if (o[0] !== 'L' || o[3] === 'R') return true;
  const [a, b] = [o[1], o[2]], t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2);
  return t >= -1e-6 && (o[3] === 'SR' || t <= 1 + 1e-6);
}
function pega(x, y) {
  let melhor = null, dm = 16;
  for (const k of conhecidos()) { const d = Math.hypot(SX(k.p) - x, SY(k.p) - y); if (d < dm) { dm = d; melhor = k.p; } }
  return melhor;
}
const precisa = { compasso: 2, transportar: 3, regua: 2, segmento: 2, medir: 2 };
const instr = {
  compasso: ['Toque onde vai a ponta seca.', 'Toque no ponto até onde o compasso abre.'],
  transportar: ['Toque no 1º ponto da medida que vai copiar.', 'Toque no 2º ponto da medida.', 'Toque onde vai a ponta seca.'],
  regua: ['Toque no 1º ponto da reta.', 'Toque no 2º ponto.'],
  segmento: ['Toque no 1º ponto do segmento.', 'Toque no 2º ponto.'],
  medir: ['Toque no 1º ponto.', 'Toque no 2º ponto.']
};
function clique(x, y) {
  if (feito) return;
  let p = pega(x, y);
  const livre = !p;
  if (livre) {
    // ponto qualquer: só vale para a abertura do compasso ou ponto sobre o papel (avisa)
    p = M(x, y);
  }
  cliques.push(p);
  if (livre && ferramenta !== 'compasso') livres.push(p);
  if (cliques.length === precisa[ferramenta]) {
    const c = cliques;
    const a0 = (cc, pp) => Math.atan2(pp[1] - cc[1], pp[0] - cc[0]) * 180 / Math.PI;
    if (ferramenta === 'compasso') objs.push({ g: ['C', c[0], dist(c[0], c[1])], t0: performance.now(), a0: a0(c[0], c[1]) });
    else if (ferramenta === 'transportar') objs.push({ g: ['C', c[2], dist(c[0], c[1])], t0: performance.now(), a0: 0 });
    else if (ferramenta === 'regua') { if (dist(c[0], c[1]) > 1e-6) objs.push({ g: ['L', c[0], c[1], 'R'] }); }
    else if (ferramenta === 'segmento') { if (dist(c[0], c[1]) > 1e-6) objs.push({ g: ['L', c[0], c[1], 'S'] }); }
    else if (ferramenta === 'medir') $('regua').innerHTML = `Distância medida: <b>${nf(dist(c[0], c[1]))} cm</b>`;
    cliques = [];
    confere();
  }
  desenhaConstruir();
}
function igual(a, b) {
  const tol = .03;
  if (a[0] === 'P' && b[0] === 'P') return dist(a[1], b[1]) < tol;
  if (a[0] === 'C' && b[0] === 'C') return dist(a[1], b[1]) < tol && Math.abs(a[2] - b[2]) < tol;
  if (a[0] === 'L' && b[0] === 'L') {
    const sobre = (p, l) => { const [u, v] = [l[1], l[2]]; return Math.abs((v[0] - u[0]) * (p[1] - u[1]) - (v[1] - u[1]) * (p[0] - u[0])) / dist(u, v) < tol; };
    return sobre(a[1], b) && sobre(a[2], b);
  }
  return false;
}
function confere() {
  const g = avalia(C, pos); if (g.erro) return;
  const tem = C.alvo.map(n => {
    const o = g[n];
    if (o[0] === 'P') return conhecidos().some(k => igual(['P', k.p], o));
    return objs.some(u => igual(u.g, o));
  });
  const n = tem.filter(x => x).length;
  if (n === C.alvo.length) {
    feito = true;
    const lances = objs.length;
    const med = lances <= C.lances ? '🥇 Medalha de ouro: o menor número de traços!' : lances <= C.lances + 2 ? '🥈 Medalha de prata.' : '🥉 Medalha de bronze. Tente com menos traços.';
    $('aviso').innerHTML = `<div class="msg ok"><b>Construção certa!</b> Você usou ${lances} traço${lances > 1 ? 's' : ''} (régua e compasso). A construção do livro usa ${C.lances}. ${med}</div>`;
    desenhaConstruir(true);
  } else $('aviso').innerHTML = '';
}
function desenhaConstruir(mostraAlvo) {
  camada.innerHTML = '';
  const g = avalia(C, pos);
  if (mostraAlvo) for (const n of C.alvo) { const o = g[n]; if (o[0] === 'L') linha(camada, o, VERDE, 6); else if (o[0] === 'C') circ(camada, o, VERDE, 6, '', faixasDe(C, g, n, {})); }
  for (const d of dadosObjs()) d.g[0] === 'L' ? linha(camada, d.g, NAVY, 2.5) : circ(camada, d.g, NAVY, 2.5);
  let poseC = null;
  objs.forEach((u, i) => {
    if (u.g[0] === 'L') { linha(camada, u.g, AZUL, 2); return; }
    if (u.t0 && i === objs.length - 1) {
      const t = Math.min((performance.now() - u.t0) / VEL, 1), pr = parcial([[u.a0, u.a0 + 360]], t), a = pr.ang * Math.PI / 180;
      circ(camada, u.g, LAR, 2, '7 5', t < 1 ? pr.fx : null);
      poseC = [u.g[1], [u.g[1][0] + u.g[2] * Math.cos(a), u.g[1][1] + u.g[2] * Math.sin(a)]];
      if (t < 1) requestAnimationFrame(() => desenhaConstruir(mostraAlvo));
    } else circ(camada, u.g, LAR, 2, '7 5');
  });
  // prévia do traço
  if (mouse && cliques.length) {
    const m = M(...mouse), c = cliques;
    if (ferramenta === 'compasso' && c.length === 1) circ(camada, ['C', c[0], dist(c[0], m)], LAR, 1.5, '3 4');
    if (ferramenta === 'transportar' && c.length === 2) circ(camada, ['C', m, dist(c[0], c[1])], LAR, 1.5, '3 4');
    if ((ferramenta === 'regua' || ferramenta === 'segmento' || ferramenta === 'medir') && c.length === 1) linha(camada, ['L', c[0], m, ferramenta === 'regua' ? 'R' : 'S'], AZUL, 1.5, '3 4');
  }
  for (const k of conhecidos()) ponto(camada, k.p, k.dado ? NAVY : '#8A94A6', k.nome || '', k.dado ? 7 : 4.5);
  for (const p of cliques) ponto(camada, p, LAR, '', 7);
  if ($('vercomp').checked && (ferramenta === 'compasso' || ferramenta === 'transportar')) {
    const c = cliques, m = mouse;
    if (ferramenta === 'compasso' && c.length === 1 && m) compasso(camada, [SX(c[0]), SY(c[0])], m);
    else if (ferramenta === 'transportar' && c.length === 1 && m) compasso(camada, [SX(c[0]), SY(c[0])], m);
    else if (ferramenta === 'transportar' && c.length === 2) {
      const r = dist(c[0], c[1]) * V.esc;
      if (m) compasso(camada, m, [m[0] + r, m[1]]); else compasso(camada, [SX(c[0]), SY(c[0])], [SX(c[1]), SY(c[1])]);
    } else if (poseC && !c.length) compasso(camada, [SX(poseC[0]), SY(poseC[0])], [SX(poseC[1]), SY(poseC[1])], .9);
  }
  $('instr').textContent = feito ? 'Pronto! Use "Recomeçar" para tentar com menos traços.' : instr[ferramenta][cliques.length];
  $('cont').textContent = `Traços: ${objs.length} · meta: ${C.lances}`;
}

// ------------------------------------------------------------------ controles
function trocaModo(m) {
  modo = m; cliques = [];
  for (const k of ['assistir', 'construir']) { $('tab-' + k).classList.toggle('on', k === m); $('pn-' + k).classList.toggle('hide', k !== m); }
  $('aviso').innerHTML = '';
  m === 'assistir' ? desenhaAssistir() : desenhaConstruir();
}
$('tab-assistir').onclick = () => trocaModo('assistir');
$('tab-construir').onclick = () => trocaModo('construir');
$('prox').onclick = () => { if (passo < C.passos.length - 1) { passo++; anima(); } desenhaAssistir(); };
$('ant').onclick = () => { if (passo > 0) passo--; anim = null; desenhaAssistir(); };
$('repete').onclick = () => { anima(); };
$('vercomp').onchange = () => { modo === 'assistir' ? desenhaAssistir() : desenhaConstruir(); };
$('zero').onclick = () => { passo = 0; desenhaAssistir(); };
$('tudo').onclick = () => { passo = C.passos.length - 1; desenhaAssistir(); };
$('orig').onclick = () => { pos = JSON.parse(JSON.stringify(dados0)); desenhaAssistir(); };
document.querySelectorAll('#ferr button').forEach(b => b.onclick = () => {
  ferramenta = b.dataset.f; cliques = [];
  document.querySelectorAll('#ferr button').forEach(x => x.classList.toggle('on', x === b)); desenhaConstruir();
});
$('desfaz').onclick = () => { if (cliques.length) cliques.pop(); else objs.pop(); feito = false; $('aviso').innerHTML = ''; desenhaConstruir(); };
$('limpa').onclick = () => { objs = []; cliques = []; livres = []; feito = false; pista = 0; $('pistas').innerHTML = ''; $('aviso').innerHTML = ''; $('regua').innerHTML = ''; desenhaConstruir(); };
$('pista').onclick = () => {
  if (pista < C.passos.length - 1) pista++;
  $('pistas').innerHTML = C.passos.slice(1, pista + 1).map(([t], k) => `<div class="msg info"><b>Pista ${k + 1}:</b> ${t}</div>`).join('');
};
$('ver').onclick = () => { trocaModo('assistir'); passo = C.passos.length - 1; desenhaAssistir(); };
trocaModo(modo);
window.__dg = { clique, SX, SY, get objs() { return objs; }, get feito() { return feito; }, set ferramenta(f) { ferramenta = f; }, aviso: () => $('aviso').textContent, C };
})();
