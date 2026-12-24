// DidatiClick · Geografia: biblioteca comum das simulações (núcleo vindo da coleção de Física).
// F.<nome>(el, p) monta uma simulação "Escaneie e explore"; F.des.<nome> desenha e anima um desafio (exercício laranja).
// Mapas: MP.mundo e MP.brasil (dados em g-mapas.js, Natural Earth). Climograma: CLI.graf.
// Depende de assets/desafio.js ($, rnd, pick, shuffle, num, msg).
const F = { cenas: [], des: {} };
const CP = '#2457D6', CN = '#15803D', CT = '#7A4BB5', CF = '#F7821F', CR = '#DC2626', NV = '#0E2354', CZ = '#6B7280', CH = '#8A94A8', TL = '#0E9AA7', AZ = '#DCE6FB', VD = '#E3F2E6';
const nf = (x, d = 1) => { const r = Math.abs(x) < .5 * Math.pow(10, -d) ? 0 : x; return r.toLocaleString('pt-BR', { maximumFractionDigits: d }).replace('-', '−'); };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// ---------- desenho ----------
const G = {
  tx(c, x, y, s, o = {}) { c.fillStyle = o.c || NV; c.font = `${o.w || 600} ${Math.round((o.fs || 18) * 1.5)}px Poppins,sans-serif`; c.textAlign = o.a || 'center'; c.fillText(s, x, y); },
  ln(c, x1, y1, x2, y2, col = NV, w = 3, d) { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(d || []); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); },
  seta(c, x, y, dx, dy, col = CF, lab, o = {}) {
    const L = Math.hypot(dx, dy); if (L < 3) return; const u = dx / L, v = dy / L, w = o.w || 6, k = Math.min(L, 8 + 2 * w), bx = x + dx - u * k, by = y + dy - v * k, s = k * .5;
    G.ln(c, x, y, bx, by, col, w); c.fillStyle = col; c.beginPath(); c.moveTo(x + dx, y + dy); c.lineTo(bx - v * s, by + u * s); c.lineTo(bx + v * s, by - u * s); c.fill();
    if (lab) { const [ox, oy] = o.off || [u * 22, v * 20 + 6]; G.tx(c, x + dx + ox, y + dy + oy, lab, { c: col, fs: o.fs || 18, w: 700, a: o.a }); }
  },
  bloco(c, x, y, w, h, lab, cor = AZ, fs = 18) { c.fillStyle = cor; c.strokeStyle = NV; c.lineWidth = 3; c.beginPath(); c.roundRect(x - w / 2, y - h, w, h, 6); c.fill(); c.stroke(); if (lab) G.tx(c, x, y - h / 2 + 6, lab, { fs }); },
  chao(c, y, cam = 0, W = 800, passo = 40) { G.ln(c, 0, y, W, y, CH, 4); const o = ((cam % passo) + passo) % passo; for (let x = -o; x < W + 20; x += passo) G.ln(c, x + 12, y + 2, x, y + 14, CH, 2); },
  polia(c, x, y, r) { c.fillStyle = '#EEF1F6'; c.strokeStyle = NV; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.fillStyle = NV; c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); },
  bola(c, x, y, r, cor = CF, al = 1) { c.globalAlpha = al; c.fillStyle = cor; c.strokeStyle = NV; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.globalAlpha = 1; },
  // boneco: br = −1/1 braço para a esquerda/direita, 0 parado; lean = inclinação no topo
  gente(c, x, y, h, cor = NV, br = 0, lean = 0) {
    const sx = x + lean * .8, sy = y - h * .72, ox = x + lean * .25, oy = y - h * .42; c.strokeStyle = cor; c.lineWidth = h * .07; c.lineCap = 'round'; c.beginPath();
    c.moveTo(sx, sy); c.lineTo(ox, oy); c.lineTo(x - h * .12, y); c.moveTo(ox, oy); c.lineTo(x + h * .12, y);
    if (br) { c.moveTo(sx, sy + 3); c.lineTo(sx + br * h * .32, sy + h * .05); } else { c.moveTo(sx - h * .13, oy); c.lineTo(sx, sy + 3); c.lineTo(sx + h * .13, oy); } c.stroke(); c.lineCap = 'butt';
    c.fillStyle = cor; c.beginPath(); c.arc(x + lean, y - h * .88, h * .11, 0, 7); c.fill();
  },
  drone(c, x, y, k = 1, carga) { c.fillStyle = NV; c.beginPath(); c.roundRect(x - 26 * k, y - 10 * k, 52 * k, 20 * k, 8 * k); c.fill(); G.ln(c, x - 58 * k, y - 6 * k, x + 58 * k, y - 6 * k, NV, 4 * k); [-1, 1].forEach(s => G.ln(c, x + s * 58 * k - 24 * k, y - 14 * k, x + s * 58 * k + 24 * k, y - 14 * k, CZ, 4 * k)); if (carga) G.bloco(c, x, y + 38 * k, 34 * k, 26 * k, '', CF); },
  // gráfico: pts [[x,y]] em unidades; b = {x,y,w,h,xm,ym,y0,xl,yl,cor}
  graf(c, b, pts, extra) {
    const y0 = b.y0 || 0, X = v => b.x + v / b.xm * b.w, Y = v => b.y + b.h - (v - y0) / (b.ym - y0) * b.h; c.fillStyle = '#fff'; c.fillRect(b.x - 56, b.y - 34, b.w + 72, b.h + 66);
    const pa = (r) => { const p = Math.pow(10, Math.floor(Math.log10(r / 3))); return [1, 2, 5, 10, 20].map(k => k * p).find(k => r / k <= 4.01); };
    const sx = pa(b.xm), sy = pa(b.ym - y0);
    for (let v = 0; v <= b.xm + 1e-9; v += sx) { G.ln(c, X(v), b.y, X(v), b.y + b.h, '#E3E8F2', 1.5); G.tx(c, X(v), b.y + b.h + 24, nf(v, 2), { fs: 14, c: CZ, w: 500 }); }
    for (let v = Math.ceil(y0 / sy) * sy; v <= b.ym + 1e-9; v += sy) { G.ln(c, b.x, Y(v), b.x + b.w, Y(v), '#E3E8F2', 1.5); G.tx(c, b.x - 7, Y(v) + 7, nf(v, 2), { fs: 14, c: CZ, w: 500, a: 'right' }); }
    G.ln(c, b.x, b.y - 6, b.x, b.y + b.h, NV, 2.5); G.ln(c, b.x, Y(Math.max(0, y0)), b.x + b.w + 6, Y(Math.max(0, y0)), NV, 2.5); G.tx(c, b.x + 4, b.y - 11, b.yl, { fs: 14, a: 'left' }); G.tx(c, b.x + b.w + 8, b.y + b.h - 8, b.xl, { fs: 14, a: 'right' });
    if (pts && pts.length > 1) { c.strokeStyle = b.cor || CR; c.lineWidth = 4; c.beginPath(); pts.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](X(Math.min(p[0], b.xm)), Y(clamp(p[1], y0, b.ym)))); c.stroke(); }
    if (extra) extra(X, Y);
  }
};

// ---------- cena: canvas + controles + botões + leituras ----------
// o: {h, ctl:[[id,rótulo,min,max,passo,valor,unidade,casas]], sel:[[id,rótulo,[[valor,texto]]]], bt:[[id,texto,classe]], ler:s=>[[rótulo,valor]],
//     init(s) zera o movimento, step(s,dt), draw(c,s), on:{botão:(s,cena)}, muda(s,id)}
function cena(el, o) {
  const k = 'k' + F.cenas.length, s = { run: false, t: 0 };
  el.innerHTML = `<canvas id="${k}_cv" width="800" height="${o.h || 400}"></canvas><div class="ler" id="${k}_lr"></div><div class="row fb">${(o.bt || []).map(b => `<button id="${k}${b[0]}" class="${b[2] || 'or'}">${b[1]}</button>`).join('')}</div>` +
    (o.sel || []).map(x => `<div class="cs"><b>${x[1]}</b><div class="chips" id="${k}${x[0]}">${x[2].map((v, i) => `<button data-i="${i}">${v[1]}</button>`).join('')}</div></div>`).join('') +
    (o.ctl || []).map(x => `<label class="cl"><span>${x[1]} <b id="${k}${x[0]}_v"></b></span><input type="range" id="${k}${x[0]}" min="${x[2]}" max="${x[3]}" step="${x[4]}" value="${x[5]}" aria-label="${x[1]}"></label>`).join('') + `<div id="${k}_m"></div>`;
  const c = $(k + '_cv').getContext('2d'); let last = 0, lr = '';
  const me = {
    s, o, k, msg: (t, cl) => msg(k + '_m', t, cl),
    draw() { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#fff'; c.fillRect(0, 0, 800, o.h || 400); o.draw(c, s); if (o.ler) { const h = o.ler(s).map(r => `<div>${r[0]}<b>${r[1]}</b></div>`).join(''); if (h !== lr) $(k + '_lr').innerHTML = lr = h; } },
    tick(dt) { for (let i = 0; i < 4 && s.run; i++) { s.t += dt / 4; o.step(s, dt / 4, me); } me.draw(); },
    go() { if (s.run) return; s.run = true; last = 0; requestAnimationFrame(loop); },
    zera() { s.run = false; s.t = 0; me.msg(''); o.init && o.init(s, me); me.draw(); }
  };
  function loop(t) { if (!s.run) return; const dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t; me.tick(dt); if (s.run) requestAnimationFrame(loop); }
  (o.ctl || []).forEach(x => { const i = $(k + x[0]), m = () => { s[x[0]] = +i.value; $(k + x[0] + '_v').textContent = (x[7] < 0 ? String(Math.round(+i.value)) : nf(+i.value, x[7] === undefined ? 1 : x[7])) + (x[6] ? ' ' + x[6] : ''); }; m(); i.oninput = () => { m(); if (o.muda) o.muda(s, x[0], me); else me.zera(); me.draw(); }; me['set_' + x[0]] = v => { i.value = v; m(); }; });
  (o.sel || []).forEach(x => { const bs = [...$(k + x[0]).children], m = i => { s[x[0]] = x[2][i][0]; bs.forEach((b, j) => b.classList.toggle('on', i === j)); }; m(0); bs.forEach((b, i) => b.onclick = () => { m(i); if (o.muda) o.muda(s, x[0], me); else me.zera(); me.draw(); }); });
  (o.bt || []).forEach(b => $(k + b[0]).onclick = () => { (o.on && o.on[b[0]] || (b[0] === 'zera' ? me.zera : me.go))(s, me); me.draw(); });
  F.cenas.push(me); me.zera(); if (document.fonts) document.fonts.ready.then(() => me.draw()); return me;
}
const ZERA = ['zera', '↺ Recomeçar', 'alt'];
// pergunta com caixa e OK dentro de uma simulação
function perg(el, me, rot, un, certo, expl, tol) { // tol: margem absoluta (padrão: 6%)
  const d = document.createElement('div'); d.className = 'ask'; d.innerHTML = `${rot} <input class="n" inputmode="decimal" autocomplete="off" style="width:100px"> ${un} <button class="or">OK</button><div style="flex-basis:100%" id="${me.k}_r"></div>`; el.appendChild(d);
  const i = d.querySelector('input'), f = () => { const v = num(i.value); if (isNaN(v)) return msg(me.k + '_r', 'Digite um número e toque em OK.', 'info'); const q = certo(), ok = Math.abs(v - q) <= (typeof tol === 'function' ? tol(me.s) : tol || .06 * q); if (me.o.resp) me.o.resp(ok); msg(me.k + '_r', ok ? 'Certo! ' + expl(q) : 'Ainda não. Confira as medidas e tente de novo.', ok ? 'ok' : 'bad'); };
  d.querySelector('button').onclick = f; i.onkeydown = e => { if (e.key === 'Enter') f(); }; return () => { i.value = ''; msg(me.k + '_r', ''); };
}

// compara a resposta do aluno com a certa (mesma folga do conferir)
const certo = (v, q) => Math.abs(v - q) <= .0105 * Math.max(Math.abs(q), 1e-6);
const EXP = n => String(n).replace('-', '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
// jogo de escolha com OK: itens [[pergunta, certa, explicação]], ops
function escolha(el, itens, ops) {
  let ord = [], i = 0, ac = 0, tt = 0, sel, feito, q;
  el.innerHTML = `<div class="placar" id="ep"></div><div class="dq" id="eq"></div><div id="eo"></div><div class="row" style="margin-top:8px"><button class="or" id="ek">OK</button><button class="alt" id="en">Próxima</button></div><div id="em"></div>`;
  const novo = () => { if (i >= ord.length) { ord = shuffle(itens); i = 0; } q = ord[i++]; feito = false; sel = -1; $('ep').textContent = `Acertos: ${ac} de ${tt}`; $('eq').innerHTML = q[0]; msg('em', ''); $('eo').innerHTML = ops.map(t => `<button class="opt">${t}</button>`).join(''); [...$('eo').children].forEach((b, k) => b.onclick = () => { if (feito) return; sel = k; [...$('eo').children].forEach((x, j) => x.classList.toggle('sel', j === k)); }); };
  $('ek').onclick = () => { if (feito) return; if (sel < 0) return msg('em', 'Escolha uma opção e toque em OK.', 'info'); feito = true; tt++; const ok = sel === q[1]; if (ok) ac++; $('eo').children[q[1]].classList.add('right'); if (!ok) $('eo').children[sel].classList.add('wrong'); $('ep').textContent = `Acertos: ${ac} de ${tt}`; msg('em', (ok ? 'Certo! ' : 'Ainda não. ') + q[2], ok ? 'ok' : 'bad'); };
  $('en').onclick = novo; novo();
}
G.carro = (c, x, y, cor = CP, k = 1, inv) => { const m = inv ? -1 : 1, r = (a, b, w, h, q) => { c.beginPath(); c.roundRect(m > 0 ? x + a * k : x - (a + w) * k, y - b * k, w * k, h * k, q * k); c.fill(); c.stroke(); }; c.fillStyle = cor; c.strokeStyle = NV; c.lineWidth = 3; r(18, 58, 50, 26, 8); r(0, 38, 96, 26, 8); c.fillStyle = NV;[22, 74].forEach(d => { c.beginPath(); c.arc(x + m * d * k, y - 11 * k, 11 * k, 0, 7); c.fill(); }); };
// liga um desafio ao D.ciclo: monta a questão, confere (tolerância relativa) e solta a animação
F.desafio = (sim, d) => {
  const M = F.des[sim]; let me, sel = -1; me = cena($('fg'), { h: M.h, init(s) { if (s.o) M.init(s); }, step: (s, dt) => M.step(s, dt), draw(c, s) { if (s.o) M.draw(c, s); } });
  D.ciclo({
    livros: [d.livro], sortear: d.sort, res: d.res, montar(o) { window._cur = o; window._resp = d.resp; $('dq').innerHTML = d.enun(o).replace(/(\d) (?=\d{3}(?!\d)|[A-Za-zΩ°µ²³\/·]{1,5}<\/b>)/g, '$1\u00a0').replace(/R\$ /g, 'R$\u00a0'); me.s.o = o; me.s.v = null; me.zera(); d.ids.forEach(i => { $(i).value = ''; $(i).style.borderColor = ''; }); if (d.opc) { sel = -1; $('op').innerHTML = d.opc(o).map(t => `<button type="button">${t}</button>`).join(''); const B = [...$('op').children]; B.forEach((b, k) => b.onclick = () => { if (D.feito) return; sel = k; B.forEach((x, j) => x.classList.toggle('on', j === k)); }); } },
    conferir(o) { if (d.opc) { if (sel < 0) { msg('dm', 'Escolha uma resposta e toque em OK.', 'info'); return null; } const r = d.resp(o)[0]; [...$('op').children].forEach((b, k) => { if (k === r) b.classList.add('okk'); else if (k === sel) b.classList.add('bad'); }); me.s.v = [sel]; me.go(); return { ok: sel === r, exp: d.exp(o) }; } const v = D.ler(d.ids); if (!v) return null; const ok = d.resp(o).map((x, k) => Math.abs(v[k] - x) <= Math.max(1e-9, (d.tol || .01) * Math.abs(x))); D.marcar(d.ids, ok); me.s.v = v; me.go(); return { ok: ok.every(Boolean), exp: d.exp(o) }; }
  }); return me;
};

// ---------- mapas (longitude/latitude, projeção simples) ----------
const MP = {
  poli(c, R, X, Y, cor, st, w = 2) { c.beginPath(); R.forEach(r => { r.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1]))); c.closePath(); }); if (cor) { c.fillStyle = cor; c.fill('evenodd'); } if (st) { c.strokeStyle = st; c.lineWidth = w; c.stroke(); } },
  // b = {x,y,w,h, lo0,lo1,la0,la1}; devolve {X,Y}
  mundo(c, b, o = {}) {
    const q = Object.assign({ lo0: -180, lo1: 180, la0: -60, la1: 80 }, b), X = l => q.x + (l - q.lo0) / (q.lo1 - q.lo0) * q.w, Y = l => q.y + (q.la1 - l) / (q.la1 - q.la0) * q.h;
    c.save(); c.beginPath(); c.rect(q.x, q.y, q.w, q.h); c.clip(); c.fillStyle = o.mar || '#DCEBFA'; c.fillRect(q.x, q.y, q.w, q.h); if (o.antes) o.antes(X, Y);
    MP.poli(c, MAPAS.land, X, Y, o.terra === undefined ? '#CFE3C8' : o.terra, o.borda || '#7C93A8', 1.5); if (o.dentro) o.dentro(X, Y); c.restore(); c.strokeStyle = NV; c.lineWidth = 2; c.strokeRect(q.x, q.y, q.w, q.h); return { X, Y };
  },
  par(c, b, M, la, t, cor = CZ) { G.ln(c, b.x, M.Y(la), b.x + b.w, M.Y(la), cor, 2, [8, 6]); if (t) G.tx(c, b.x + 8, M.Y(la) - 6, t, { a: 'left', fs: 13, c: cor }); },
  brasil(c, b, cor, o = {}) { // b = {x,y,h}; cor(uf) → cor
    const E = b.h / 39.1, X = l => b.x + (l + 74) * E * .985, Y = l => b.y + (5.3 - l) * E;
    for (const u in MAPAS.uf) MP.poli(c, [MAPAS.uf[u]], X, Y, cor ? cor(u) : '#E3EDDF', o.borda || '#fff', 1.5); if (!o.semBorda) MP.poli(c, [MAPAS.br], X, Y, null, NV, 2.5); return { X, Y };
  },
  pino(c, x, y, t, cor = CF, o = {}) { G.bola(c, x, y, o.r || 8, cor); if (t) G.tx(c, x + (o.a === 'right' ? -14 : 14), y + 7, t, { a: o.a || 'left', fs: o.fs || 15 }); }
};
// ---------- climograma: d = {t:[12], p:[12]} ----------
const MES = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const CLI = {
  tot: d => d.p.reduce((a, b) => a + b, 0), med: d => d.t.reduce((a, b) => a + b, 0) / 12, amp: d => Math.max(...d.t) - Math.min(...d.t),
  graf(c, b, d, o = {}) { // b = {x,y,w,h}; o = {pm,t0,t1,n: meses já desenhados, sel}
    const pm = o.pm || Math.max(100, Math.ceil(Math.max(...d.p) / 100) * 100), t0 = o.t0 === undefined ? Math.min(0, Math.floor(Math.min(...d.t) / 10) * 10) : o.t0, t1 = o.t1 || Math.max(30, Math.ceil(Math.max(...d.t) / 10) * 10), n = o.n === undefined ? 12 : o.n;
    const X = i => b.x + (i + .5) * b.w / 12, P = v => b.y + b.h - v / pm * b.h, T = v => b.y + b.h - (v - t0) / (t1 - t0) * b.h, l = b.w / 12 * .7;
    for (let k = 0; k <= 4; k++) { const y = b.y + b.h * k / 4; G.ln(c, b.x, y, b.x + b.w, y, '#E3E8F2', 1.5); G.tx(c, b.x - 8, y + 6, nf(pm * (1 - k / 4), 0), { a: 'right', fs: 13, c: CP, w: 600 }); G.tx(c, b.x + b.w + 8, y + 6, nf(t0 + (t1 - t0) * (1 - k / 4)), { a: 'left', fs: 13, c: CR, w: 600 }); }
    d.p.forEach((v, i) => { if (i < n) { c.fillStyle = o.sel === i ? CF : '#6FA0EE'; c.fillRect(X(i) - l / 2, P(Math.min(v, pm)), l, b.y + b.h - P(Math.min(v, pm))); } G.tx(c, X(i), b.y + b.h + 24, MES[i], { fs: 14 }); });
    c.strokeStyle = CR; c.lineWidth = 4; c.beginPath(); d.t.forEach((v, i) => { if (i < n) c[i ? 'lineTo' : 'moveTo'](X(i), T(v)); }); c.stroke(); d.t.forEach((v, i) => { if (i < n) G.bola(c, X(i), T(v), 5, CR); });
    G.ln(c, b.x, b.y + b.h, b.x + b.w, b.y + b.h, NV, 2.5); if (!o.lim) { G.tx(c, b.x - 4, b.y - 14, 'chuva (mm)', { a: 'left', fs: 13, c: CP }); G.tx(c, b.x + b.w + 4, b.y - 14, 'temperatura (°C)', { a: 'right', fs: 13, c: CR }); }
  }
};
const linha = (c, pts, cor = NV, w = 3, d) => { c.strokeStyle = cor; c.lineWidth = w; c.setLineDash(d || []); c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](p[0], p[1])); c.stroke(); c.setLineDash([]); };
const poly = (c, pts, cor, w = 3) => { c.fillStyle = cor; c.strokeStyle = NV; c.lineWidth = w; c.beginPath(); pts.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](p[0], p[1])); c.closePath(); c.fill(); if (w) c.stroke(); };
const ret = (c, x, y, w, h, cor, b = 0, r = 0) => { c.fillStyle = cor; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); if (b) { c.strokeStyle = NV; c.lineWidth = b; c.stroke(); } };
const casa = (c, x, b, w, cor = '#FDE9D8') => { poly(c, [[x - w / 2, b], [x - w / 2, b - w * .6], [x, b - w], [x + w / 2, b - w * .6], [x + w / 2, b]], cor); ret(c, x - w * .1, b - w * .36, w * .22, w * .36, CF, 2); };
const predio = (c, x, b, w, h, cor = '#C9D3E6') => { ret(c, x - w / 2, b - h, w, h, cor, 3); for (let y = b - h + 10; y < b - 14; y += 18) for (let k = 0; k < 2; k++) ret(c, x - w / 2 + w * (.2 + k * .36), y, w * .24, 9, '#fff'); };
const arv = (c, x, b, h, cor = '#3E9B5B') => { ret(c, x - h * .05, b - h * .4, h * .1, h * .4, '#8B5A2B'); G.bola(c, x, b - h * .64, h * .34, cor); };
const nuvem = (c, x, y, k = 1, cor = '#C3CCDA') => { c.fillStyle = cor; [[-46, 0, 22], [-18, -14, 28], [18, -12, 26], [46, 2, 20], [0, 6, 24]].forEach(([a, b, r]) => { c.beginPath(); c.arc(x + a * k, y + b * k, r * k, 0, 7); c.fill(); }); };
const pingos = (c, x, y, w, h, t, n = 14, cor = CP) => { for (let i = 0; i < n; i++) { const u = (i * .618 + t * 1.6) % 1, px = x + ((i * 37) % 100) / 100 * w; G.ln(c, px, y + u * h, px - 3, y + u * h + 12, cor, 3); } };
const solz = (c, x, y, r) => { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; G.ln(c, x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 1.25, x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6, '#E59A00', 4); } G.bola(c, x, y, r, '#FFC83D'); };
const mescla = (a, b, u) => { const h = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16)), p = h(a), q = h(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * clamp(u, 0, 1))).join(',')})`; };
const corT = (t, a = -10, b = 40) => { const u = clamp((t - a) / (b - a), 0, 1) * 4, P = ['#3B5FC0', '#7DB7E8', '#F5F0C2', '#F6A04D', '#C93A2B'], i = Math.min(3, Math.floor(u)); return mescla(P[i], P[i + 1], u - i); };
const sorte = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const PARA = T => ({ init(s) { }, step(s, dt) { if (s.t >= T) { s.t = T; s.run = false; } } });
