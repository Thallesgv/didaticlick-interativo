// Ajudantes de geometria das apostilas de Matemática DidatiClick (6º ano): SVG, arrastar pontos, medidas.
(function (root) {
  const NS = 'http://www.w3.org/2000/svg';
  const C = {navy: '#0E2354', or: '#F7821F', bl: '#2457D6', gr: '#15803D', rd: '#B91C1C', gy: '#6B7280', lg: '#D7DEEA', pu: '#7A4BB5'};
  function el(tag, at, pai) { const e = document.createElementNS(NS, tag); for (const k in at || {}) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; }
  function svg(cont, w, h) { cont.innerHTML = ''; const s = el('svg', {viewBox: `0 0 ${w} ${h}`, width: '100%', style: 'touch-action:none;max-width:' + w + 'px;user-select:none'}, cont); s.W = w; s.H = h; return s; }
  function pos(s, ev) { const r = s.getBoundingClientRect(); return {x: (ev.clientX - r.left) * s.W / r.width, y: (ev.clientY - r.top) * s.H / r.height}; }
  // arrastar: os alvos são registrados a cada desenho; os eventos ficam no contêiner (que não é redesenhado),
  // assim o arraste continua mesmo quando o SVG é refeito a cada movimento.
  function arrasta(s, alvo, mover, fim) {
    const cont = s.parentNode; const c = alvo.querySelector('circle') || alvo;
    const a = {x: +c.getAttribute('cx'), y: +c.getAttribute('cy'), r: Math.max(+c.getAttribute('r') || 10, 22), mover, fim};
    alvo.style.cursor = 'grab';
    cont._alvos = (cont._alvos || []).filter(x => x.s === s); a.s = s; cont._alvos.push(a);
    if (cont._inst) return; cont._inst = true; cont.style.touchAction = 'none';
    let ativo = null, mov = false;
    cont.addEventListener('pointerdown', e => {
      const sv = cont.querySelector('svg'); if (!sv) return; const p = pos(sv, e);
      let best = null, bd = 1e9; (cont._alvos || []).forEach(x => { const d = Math.hypot(x.x - p.x, x.y - p.y); if (d < x.r && d < bd) { bd = d; best = x; } });
      if (best) { ativo = best; mov = false; cont.setPointerCapture(e.pointerId); e.preventDefault(); }
    });
    cont.addEventListener('pointermove', e => { if (!ativo) return; const sv = cont.querySelector('svg'); mov = true; ativo.mover(pos(sv, e)); });
    const solta = () => { if (ativo) { const f = ativo.fim, m = mov; ativo = null; f && f(m); } };
    cont.addEventListener('pointerup', solta); cont.addEventListener('pointercancel', solta);
  }
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  const f1 = v => (Math.round(v * 10) / 10).toString().replace('.', ',');
  // estende o segmento a-b até as bordas do retângulo w x h
  function estende(a, b, w, h) {
    const dx = b.x - a.x, dy = b.y - a.y; if (!dx && !dy) return [a, b];
    const ts = [];
    if (dx) { ts.push(-a.x / dx, (w - a.x) / dx); }
    if (dy) { ts.push(-a.y / dy, (h - a.y) / dy); }
    const ok = ts.map(t => ({t, x: a.x + t * dx, y: a.y + t * dy})).filter(p => p.x >= -0.5 && p.x <= w + 0.5 && p.y >= -0.5 && p.y <= h + 0.5).sort((p, q) => p.t - q.t);
    return [ok[0], ok[ok.length - 1]];
  }
  root.G = {el, svg, pos, arrasta, dist, lim, f1, estende, C};
})(window);
