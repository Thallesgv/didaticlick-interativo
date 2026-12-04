// Origami e Algoritmos (DidatiClick): motor de dobras planas, desenho do papel e dos fluxogramas.
// É o mesmo motor que gera os diagramas dos livros (origami/src/dobra.py), passado para JavaScript.
const ORI = (() => {
  const EPS = 1e-9;
  const cruz = (a, b, p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  const area = P => { let s = 0; for (let i = 0; i < P.length; i++) { const q = P[(i + 1) % P.length]; s += P[i][0] * q[1] - q[0] * P[i][1]; } return s / 2; };
  function corta(pts, a, b) {
    const e = [], d = [], n = pts.length;
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[(i + 1) % n], cp = cruz(a, b, p), cq = cruz(a, b, q);
      if (cp >= -EPS) e.push(p);
      if (cp <= EPS) d.push(p);
      if ((cp > EPS && cq < -EPS) || (cp < -EPS && cq > EPS)) { const t = cp / (cp - cq), r = [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]; e.push(r); d.push(r); }
    }
    const lim = P => P.length >= 3 && Math.abs(area(P)) > 1e-7 ? P : null;
    return [lim(e), lim(d)];
  }
  function refl(a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy, c = (dx * dx - dy * dy) / L2, s = 2 * dx * dy / L2;
    return [c, s, s, -c, a[0] - c * a[0] - s * a[1], a[1] - s * a[0] + c * a[1]];
  }
  const comp = (m, n) => [m[0] * n[0] + m[1] * n[2], m[0] * n[1] + m[1] * n[3], m[2] * n[0] + m[3] * n[2], m[2] * n[1] + m[3] * n[3], m[0] * n[4] + m[1] * n[5] + m[4], m[2] * n[4] + m[3] * n[5] + m[5]];
  const ap = (m, p) => [m[0] * p[0] + m[1] * p[1] + m[4], m[2] * p[0] + m[3] * p[1] + m[5]];
  const inv = m => { const det = m[0] * m[3] - m[1] * m[2], A = m[3] / det, B = -m[1] / det, C = -m[2] / det, D = m[0] / det; return [A, B, C, D, -(A * m[4] + B * m[5]), -(C * m[4] + D * m[5])]; };
  function sobrepoe(P, Q) {
    let R = P; const n = Q.length, s = area(Q) > 0 ? 1 : -1;
    for (let i = 0; i < n; i++) { let a = Q[i], b = Q[(i + 1) % n]; if (s < 0) [a, b] = [b, a]; R = corta(R, a, b)[0]; if (!R) return false; }
    return Math.abs(area(R)) > 1e-5;
  }
  const dentro = (P, q) => { const n = P.length, s = area(P) > 0 ? 1 : -1; for (let i = 0; i < n; i++) if (s * cruz(P[i], P[(i + 1) % n], q) < -1e-9) return false; return true; };

  class Papel {
    constructor(pts, cor) { this.f = [{ p: pts.map(q => q.slice()), cor: !!cor, z: 0, m: [1, 0, 0, 1, 0, 0], h: [] }]; this.v = []; this.n = 0; }
    copia() { const c = new Papel([[0, 0], [1, 0], [0, 1]]); c.f = JSON.parse(JSON.stringify(this.f)); c.v = JSON.parse(JSON.stringify(this.v)); c.n = this.n; return c; }
    _separa(a, b) {
      const novas = [];
      for (const fc of this.f) { const [e, d] = corta(fc.p, a, b); if (e) novas.push({ ...fc, p: e, lado: 'e' }); if (d) novas.push({ ...fc, p: d, lado: 'd' }); }
      return novas;
    }
    _quais(esq, quais) {
      if (quais === 'topo') return esq.filter(fc => !esq.some(g => g !== fc && g.z > fc.z && sobrepoe(fc.p, g.p)));
      if (quais === 'fundo') return esq.filter(fc => !esq.some(g => g !== fc && g.z < fc.z && sobrepoe(fc.p, g.p)));
      if (Array.isArray(quais)) {
        const [modo, S] = quais;
        if (modo === 'mov') return esq.filter(fc => fc.h.some(x => S.includes(x)));
        if (modo === 'movtodos') return esq.filter(fc => S.every(x => fc.h.includes(x)));
        if (modo === 'fixo') return esq.filter(fc => !fc.h.some(x => S.includes(x)));
      }
      return esq;
    }
    dobra(a, b, tipo, quais) {
      const novas = this._separa(a, b), esq = novas.filter(fc => fc.lado === 'e'), mov = this._quais(esq, quais || 'todas');
      for (const fc of mov) { const iv = inv(fc.m); this.v.push([ap(iv, a), ap(iv, b)]); }
      const R = refl(a, b), zs = novas.map(f => f.z), zmax = Math.max(...zs), zmin = Math.min(...zs), mz = mov.length ? mov.map(f => f.z) : [0];
      const Mx = Math.max(...mz), Mn = Math.min(...mz);
      for (const fc of mov) {
        fc.p = fc.p.slice().reverse().map(q => ap(R, q)); fc.m = comp(R, fc.m); fc.cor = !fc.cor; fc.h = fc.h.concat([this.n]);
        fc.z = tipo === 'vale' ? zmax + 1 + (Mx - fc.z) : zmin - 1 - (fc.z - Mn);
      }
      novas.forEach(f => delete f.lado); this.f = novas; this.n++; this._norm(); return this;
    }
    /** Dobra pela metade do caminho: t = 0 (antes) a 1 (depois). Só para desenhar a animação. */
    parcial(a, b, tipo, quais, t) {
      const novas = this._separa(a, b), esq = novas.filter(fc => fc.lado === 'e'), mov = new Set(this._quais(esq, quais || 'todas'));
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, k = Math.cos(Math.PI * t);
      const zs = novas.map(f => f.z), zmax = Math.max(...zs), zmin = Math.min(...zs);
      return novas.map(fc => {
        if (!mov.has(fc)) return { ...fc, anim: false };
        const p = fc.p.map(q => { const d = (q[0] - a[0]) * nx + (q[1] - a[1]) * ny; return [q[0] - nx * d * (1 - k), q[1] - ny * d * (1 - k)]; });
        return { ...fc, p, cor: t > 0.5 ? !fc.cor : fc.cor, z: t > 0.5 ? (tipo === 'vale' ? zmax + 1 + fc.z : zmin - 100 - fc.z) : fc.z, anim: true };
      });
    }
    vinca(a, b) { for (const fc of this.f) { const [e, d] = corta(fc.p, a, b); if (e && d) { const iv = inv(fc.m); this.v.push([ap(iv, a), ap(iv, b)]); } } return this; }
    vire() {
      const xs = this.f.flatMap(f => f.p.map(q => q[0])), cx = (Math.max(...xs) + Math.min(...xs)) / 2, R = [-1, 0, 0, 1, 2 * cx, 0];
      for (const fc of this.f) { fc.p = fc.p.slice().reverse().map(q => ap(R, q)); fc.m = comp(R, fc.m); fc.cor = !fc.cor; fc.z = -fc.z; }
      this._norm(); return this;
    }
    gire(g) {
      const xs = this.f.flatMap(f => f.p.map(q => q[0])), ys = this.f.flatMap(f => f.p.map(q => q[1]));
      const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2, t = g * Math.PI / 180, c = Math.cos(t), s = Math.sin(t);
      const R = [c, -s, s, c, cx - c * cx + s * cy, cy - s * cx - c * cy];
      for (const fc of this.f) { fc.p = fc.p.map(q => ap(R, q)); fc.m = comp(R, fc.m); }
      return this;
    }
    _norm() { const zs = [...new Set(this.f.map(f => f.z))].sort((x, y) => x - y), o = {}; zs.forEach((z, i) => o[z] = i); this.f.forEach(f => f.z = o[f.z]); }
    caixa() { const xs = this.f.flatMap(f => f.p.map(q => q[0])), ys = this.f.flatMap(f => f.p.map(q => q[1])); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
    camadas(q) { return this.f.filter(f => dentro(f.p, q)).length; }
  }

  function segmento(fc, a, b) {
    const P = fc.p, A = ap(fc.m, a), B = ap(fc.m, b); let t0 = 0, t1 = 1; const n = P.length, s = area(P) > 0 ? 1 : -1, dx = B[0] - A[0], dy = B[1] - A[1];
    for (let i = 0; i < n; i++) {
      const p = P[i], q = P[(i + 1) % n], nx = -(q[1] - p[1]) * s, ny = (q[0] - p[0]) * s, num = nx * (A[0] - p[0]) + ny * (A[1] - p[1]), den = nx * dx + ny * dy;
      if (Math.abs(den) < 1e-12) { if (num < -1e-9) return null; continue; }
      const t = -num / den; if (den > 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); if (t0 > t1 - 1e-6) return null;
    }
    return [[A[0] + t0 * dx, A[1] + t0 * dy], [A[0] + t1 * dx, A[1] + t1 * dy]];
  }

  function executa(m) {
    const p = new Papel(m.papel, false), est = [p.copia()];
    for (const s of m.passos) {
      if (s.acao === 'vale' || s.acao === 'montanha') p.dobra(s.a, s.b, s.acao, s.quais);
      else if (s.acao === 'vinco') p.vinca(s.a, s.b);
      else if (s.acao === 'vire') p.vire();
      else if (s.acao === 'gire') p.gire(s.graus);
      est.push(p.copia());
    }
    return est;
  }
  const uniao = est => { const c = est.map(e => e.caixa()); return [Math.min(...c.map(x => x[0])), Math.min(...c.map(x => x[1])), Math.max(...c.map(x => x[2])), Math.max(...c.map(x => x[3]))]; };

  /** Desenha o papel (lista de facetas) num SVG. o: {W, H, caixa, cor, passo, seta, mostrarLinha}. */
  function svg(facetas, vincos, o) {
    const W = o.W || 320, H = o.H || 320, [x0, y0, x1, y1] = o.caixa, mg = o.margem || 18;
    const e = Math.min((W - 2 * mg) / (x1 - x0), (H - 2 * mg) / (y1 - y0)), ox = W / 2 - e * (x0 + x1) / 2, oy = H / 2 + e * (y0 + y1) / 2;
    const T = q => [ox + e * q[0], oy - e * q[1]], f2 = v => Math.round(v * 10) / 10, pt = q => T(q).map(f2).join(',');
    let g = '';
    for (const fc of facetas.slice().sort((a, b) => a.z - b.z)) {
      g += `<polygon points="${fc.p.map(pt).join(' ')}" fill="${fc.cor ? o.cor : '#FFFFFF'}" stroke="#0E2354" stroke-width="1.4" stroke-linejoin="round"/>`;
      if (!fc.anim) for (const [a, b] of vincos) { const s = segmento(fc, a, b); if (s) { const A = T(s[0]), B = T(s[1]); if (Math.hypot(B[0] - A[0], B[1] - A[1]) > 3) g += `<line x1="${f2(A[0])}" y1="${f2(A[1])}" x2="${f2(B[0])}" y2="${f2(B[1])}" stroke="${fc.cor ? '#6B7280' : '#9CA3AF'}" stroke-width="0.8"/>`; } }
    }
    const s = o.passo;
    if (s && (s.acao === 'vale' || s.acao === 'montanha' || s.acao === 'vinco') && o.mostrarLinha !== false) {
      const pts = [];
      for (const fc of facetas) { const P = fc.p; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], c1 = cruz(s.a, s.b, p), c2 = cruz(s.a, s.b, q); if ((c1 >= 0) !== (c2 >= 0) || Math.abs(c1) < 1e-9) { const t = Math.abs(c1 - c2) > 1e-12 ? c1 / (c1 - c2) : 0; pts.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); } } }
      if (pts.length) {
        const dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, ts = pts.map(q => (q[0] - s.a[0]) * ux + (q[1] - s.a[1]) * uy);
        const t0 = Math.min(...ts), t1 = Math.max(...ts), ex = 0.06 * (t1 - t0 + 0.5), A = T([s.a[0] + (t0 - ex) * ux, s.a[1] + (t0 - ex) * uy]), B = T([s.a[0] + (t1 + ex) * ux, s.a[1] + (t1 + ex) * uy]);
        const vale = s.acao !== 'montanha';
        g += `<line x1="${f2(A[0])}" y1="${f2(A[1])}" x2="${f2(B[0])}" y2="${f2(B[1])}" stroke="${vale ? '#F7821F' : '#0E2354'}" stroke-width="2.6" stroke-dasharray="${vale ? '9 6' : '11 4 2.5 4'}"/>`;
      }
      if (s.seta && o.seta !== false) {
        const p = T(s.seta), q = T(ap(refl(s.a, s.b), s.seta)), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, cx = mx + (q[1] - p[1]) * 0.35, cy = my - (q[0] - p[0]) * 0.35;
        const cor = s.acao === 'vinco' ? '#F7821F' : '#0E2354';
        g += `<path d="M${f2(p[0])},${f2(p[1])} Q${f2(cx)},${f2(cy)} ${f2(q[0])},${f2(q[1])}" fill="none" stroke="${cor}" stroke-width="2.4" marker-end="url(#ponta${cor === '#0E2354' ? 'A' : 'L'})"/>`;
      }
    }
    return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg"><defs>` +
      `<marker id="pontaA" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#0E2354"/></marker>` +
      `<marker id="pontaL" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#F7821F"/></marker></defs>${g}</svg>`;
  }

  // ---------------------------------------------------------------- fluxogramas (SVG vertical)
  function quebra(txt, max) { const pal = txt.split(' '), ls = []; let cur = ''; for (const p of pal) { const t = (cur + ' ' + p).trim(); if (t.length <= max || !cur) cur = t; else { ls.push(cur); cur = p; } } if (cur) ls.push(cur); return ls; }
  /** nos: [{tipo: ini|fim|acao|dec|es|sub, txt, volta, rb, rl, lado:[txt,tipo]}]; ativo: índice aceso. */
  // coluna do ramo lateral: um ramo que envolve outros (sai antes e volta depois) vai mais para fora
  function coluna(nos, i) {
    const fim = k => nos[k].junta != null ? nos[k].junta : k + 1;
    const dentro = nos.map((n, k) => k).filter(k => k > i && nos[k].tipo === 'dec' && nos[k].lado && fim(k) <= fim(i));
    return dentro.length ? 1 + Math.max(...dentro.map(k => coluna(nos, k))) : 0;
  }
  function fluxo(nos, ativo, o) {
    o = o || {};
    const W = o.W || 300, wn = o.wn || 190, hn = 40, hd = 64, gap = 24, cx = o.cx || (nos.some(n => n.lado) ? wn / 2 + 14 : W / 2);
    const alt = nos.map(n => n.tipo === 'dec' ? hd : hn); let y = 10; const ys = [];
    nos.forEach((n, i) => { ys.push(y + alt[i] / 2); y += alt[i] + gap; });
    const H = y - gap + 12;
    let g = '';
    const seta = (x1, y1, x2, y2) => { g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0E2354" stroke-width="2" marker-end="url(#fA)"/>`; };
    for (let i = 0; i < nos.length - 1; i++) {
      if (nos[i].tipo === 'fim' || nos[i].fim_baixo) continue;
      seta(cx, ys[i] + alt[i] / 2, cx, ys[i + 1] - alt[i + 1] / 2 - 2);
      if (nos[i].tipo === 'dec') g += `<text x="${cx + 6}" y="${ys[i] + alt[i] / 2 + 13}" font-size="11" font-weight="700" fill="#F7821F" font-family="Poppins">${nos[i].rb || 'sim'}</text>`;
    }
    const texto = (x, yc, t, cor, max) => { const ls = [].concat(...t.split('\n').map(s => quebra(s, max))); const y0 = yc - (ls.length - 1) * 7 + 4; return ls.map((l, k) => `<text x="${x}" y="${y0 + k * 14}" font-size="12" font-weight="600" text-anchor="middle" fill="${cor}" font-family="Poppins">${l}</text>`).join(''); };
    const forma = (n, x, yc, w, h, on) => {
      const st = on ? 'stroke="#F7821F" stroke-width="4"' : '';
      if (n.tipo === 'ini' || n.tipo === 'fim') return `<rect x="${x - w / 2}" y="${yc - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#0E2354" ${st}/>` + texto(x, yc, n.txt, '#fff', 20);
      if (n.tipo === 'dec') return `<polygon points="${x},${yc - h / 2} ${x + w / 2},${yc} ${x},${yc + h / 2} ${x - w / 2},${yc}" fill="${on ? '#FDE9D8' : '#F7821F'}" ${on ? 'stroke="#F7821F" stroke-width="4"' : ''}/>` + texto(x, yc, n.txt, on ? '#0E2354' : '#fff', 16);
      if (n.tipo === 'es') return `<polygon points="${x - w / 2 + 12},${yc - h / 2} ${x + w / 2},${yc - h / 2} ${x + w / 2 - 12},${yc + h / 2} ${x - w / 2},${yc + h / 2}" fill="${on ? '#FDE9D8' : '#EEF2FB'}" stroke="${on ? '#F7821F' : '#0E2354'}" stroke-width="${on ? 4 : 1.6}"/>` + texto(x, yc, n.txt, '#0E2354', 24);
      const sub = n.tipo === 'sub' ? `<line x1="${x - w / 2 + 8}" y1="${yc - h / 2}" x2="${x - w / 2 + 8}" y2="${yc + h / 2}" stroke="#0E2354" stroke-width="1.6"/><line x1="${x + w / 2 - 8}" y1="${yc - h / 2}" x2="${x + w / 2 - 8}" y2="${yc + h / 2}" stroke="#0E2354" stroke-width="1.6"/>` : '';
      return `<rect x="${x - w / 2}" y="${yc - h / 2}" width="${w}" height="${h}" fill="${on ? '#FDE9D8' : '#fff'}" stroke="${on ? '#F7821F' : '#0E2354'}" stroke-width="${on ? 4 : 1.6}"/>` + sub + texto(x, yc, n.txt, '#0E2354', 26);
    };
    let Wf = W;
    nos.forEach((n, i) => {
      const w = n.tipo === 'dec' ? wn * 1.1 : (n.tipo === 'ini' || n.tipo === 'fim') ? wn * 0.6 : wn;
      g += forma(n, cx, ys[i], w, alt[i], i === ativo);
      if (n.tipo === 'dec' && n.volta != null) {
        const xr = cx + wn * 0.62 + 16, yj = ys[n.volta] - alt[n.volta] / 2 - gap / 2;
        g += `<polyline points="${cx + w / 2},${ys[i]} ${xr},${ys[i]} ${xr},${yj}" fill="none" stroke="#0E2354" stroke-width="2"/>`; seta(xr, yj, cx + 2, yj);
        g += `<text x="${cx + w / 2 + 4}" y="${ys[i] - 6}" font-size="11" font-weight="700" fill="#F7821F" font-family="Poppins">${n.rl || 'não'}</text>`;
        Wf = Math.max(Wf, xr + 10);
      } else if (n.tipo === 'dec' && n.lado) {
        const w2 = wn * 0.8, x2 = cx + w / 2 + 34 + w2 / 2 + coluna(nos, i) * (w2 + 22);
        seta(cx + w / 2, ys[i], x2 - w2 / 2 - 2, ys[i]);
        g += `<text x="${cx + w / 2 + 4}" y="${ys[i] - 6}" font-size="11" font-weight="700" fill="#F7821F" font-family="Poppins">${n.rl || 'não'}</text>`;
        g += forma({ tipo: n.lado[1], txt: n.lado[0] }, x2, ys[i], w2, hn, o.ativoLado === i);
        const jj = n.junta != null ? n.junta : i + 1; if (n.lado[1] !== 'fim' && jj < nos.length) { const yv = ys[jj] - alt[jj] / 2 - gap * 0.35; g += `<line x1="${x2}" y1="${ys[i] + hn / 2}" x2="${x2}" y2="${yv}" stroke="#0E2354" stroke-width="2"/>`; seta(x2, yv, cx + 2, yv); }
        Wf = Math.max(Wf, x2 + w2 / 2 + 6);
      }
    });
    return `<svg viewBox="0 0 ${Wf} ${H}" width="100%" style="max-width:${Wf}px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg"><defs><marker id="fA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#0E2354"/></marker></defs>${g}</svg>`;
  }

  /** Fluxograma automático de um modelo: INÍCIO, entrada, um retângulo por passo, saída, FIM. */
  function fluxoModelo(m) {
    return [{ tipo: 'ini', txt: 'INÍCIO' }, { tipo: 'es', txt: m.entrada || 'Pegue o papel' }].concat(m.passos.map(s => ({ tipo: 'acao', txt: s.curto || s.texto })))
      .concat([{ tipo: 'es', txt: (m.nome || 'Modelo') + ' pronto!' }, { tipo: 'fim', txt: 'FIM' }]);
  }

  return { Papel, executa, uniao, svg, fluxo, fluxoModelo, refl, ap };
})();

const ORI_CORES = { vermelho: '#D7263D', verde: '#1C9C8C', amarelo: '#FFD23F', azul: '#2F6FDB', marrom: '#9A6B3F', laranja: '#F78D33', roxo: '#7B4FB8' };
