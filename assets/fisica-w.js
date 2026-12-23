// DidatiClick · Física: biblioteca das simulações dos volumes novos (F06 em diante).
// F.<nome>(el, p) monta uma simulação "Escaneie e explore"; F.des.<nome> desenha e anima um desafio (exercício laranja).
// Cores fixas das forças: peso azul, normal verde, fio roxo, aplicada laranja, resultante/aceleração vermelha.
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
  (o.ctl || []).forEach(x => { const i = $(k + x[0]), m = () => { s[x[0]] = +i.value; $(k + x[0] + '_v').textContent = nf(+i.value, x[7] === undefined ? 1 : x[7]) + (x[6] ? ' ' + x[6] : ''); }; m(); i.oninput = () => { m(); if (o.muda) o.muda(s, x[0], me); else me.zera(); me.draw(); }; me['set_' + x[0]] = v => { i.value = v; m(); }; });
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
// pista reta numerada: X(v) → px
function pista(c, y, a, b, p, X, un = 'm') { G.ln(c, X(a), y, X(b), y, NV, 3); for (let v = a; v <= b + 1e-9; v += p) { G.ln(c, X(v), y - 8, X(v), y + 8, NV, 2); G.tx(c, X(v), y + 34, nf(v), { fs: 14, c: CZ, w: 500 }); } G.tx(c, 790, y - 16, un, { fs: 14, a: 'right', c: CZ }); }
const bandeira = (c, x, y, cor, t) => { G.ln(c, x, y, x, y - 62, cor, 4); c.fillStyle = cor; c.beginPath(); c.moveTo(x, y - 62); c.lineTo(x + 28, y - 51); c.lineTo(x, y - 40); c.fill(); if (t) G.tx(c, clamp(x, 70, 730), y - 72, t, { fs: 14, c: cor }); };

// ================================================================ Módulo 1
F.cabo = el => {
  const R = s => s.nB * s.fB - s.nA * s.fA;
  return cena(el, {
    h: 330, ctl: [['nA', 'Pessoas à esquerda (azul):', 0, 4, 1, 2, ''], ['fA', 'Força de cada azul:', 100, 400, 50, 200, 'N'], ['nB', 'Pessoas à direita (verde):', 0, 4, 1, 2, ''], ['fB', 'Força de cada verde:', 100, 400, 50, 200, 'N']],
    bt: [['go', '▶ Puxar'], ZERA], init(s) { s.x = 0; s.v = 0; },
    step(s, dt, me) { s.v += R(s) / 6 * dt; s.x += s.v * dt; if (Math.abs(s.x) >= 110) { s.x = Math.sign(s.x) * 110; s.run = false; me.msg(s.x > 0 ? 'A equipe verde venceu: a resultante aponta para a direita.' : 'A equipe azul venceu: a resultante aponta para a esquerda.', 'ok'); } else if (R(s) === 0 && s.t > 2) { s.run = false; me.msg('Empate: a resultante é zero e a corda não sai do lugar.', 'info'); } },
    draw(c, s) {
      G.chao(c, 230); G.ln(c, 400, 90, 400, 230, CR, 3, [8, 6]); const y = 150, a = s.nA * s.fA, b = s.nB * s.fB;
      G.ln(c, 400 + s.x - (s.nA ? 90 + s.nA * 55 : 60), y, 400 + s.x + (s.nB ? 90 + s.nB * 55 : 60), y, '#A0652B', 7); c.fillStyle = CR; c.fillRect(396 + s.x, y - 12, 8, 34);
      for (let i = 0; i < s.nA; i++) G.gente(c, 400 + s.x - 115 - i * 55, 230, 110, CP, 1, -26); for (let i = 0; i < s.nB; i++) G.gente(c, 400 + s.x + 115 + i * 55, 230, 110, CN, -1, 26);
      G.tx(c, 200, 40, `Azul: ${nf(a)} N`, { c: CP, fs: 22 }); G.tx(c, 600, 40, `Verde: ${nf(b)} N`, { c: CN, fs: 22 });
      const r = R(s); if (r) G.seta(c, 400, 285, Math.sign(r) * clamp(Math.abs(r) / 5, 24, 300), 0, CR, '', { w: 8 }); G.tx(c, 400, 322, `resultante: ${nf(Math.abs(r))} N`, { c: CR, fs: 20 });
    }
  });
};
F.vetores = el => cena(el, {
  h: 430, ctl: [['a', 'Força 1:', 0, 60, 5, 30, 'N'], ['b', 'Força 2:', 0, 60, 5, 40, 'N'], ['q', 'Ângulo entre elas:', 0, 180, 5, 60, '°']], muda() { },
  ler(s) { const r = Math.sqrt(Math.max(0, s.a * s.a + s.b * s.b + 2 * s.a * s.b * Math.cos(s.q * Math.PI / 180))); return [['Resultante', nf(r) + ' N'], ['Maior possível', nf(s.a + s.b) + ' N'], ['Menor possível', nf(Math.abs(s.a - s.b)) + ' N']]; },
  draw(c, s) {
    const k = 5.2, y = 370, q = s.q * Math.PI / 180, ax = s.a * k, bx = s.b * k * Math.cos(q), by = -s.b * k * Math.sin(q), x = 400 - (Math.min(0, bx) + Math.max(ax, ax + bx)) / 2;
    G.ln(c, x + ax, y, x + ax + bx, y + by, CZ, 2, [8, 6]); G.ln(c, x + bx, y + by, x + ax + bx, y + by, CZ, 2, [8, 6]);
    if (s.a && s.b && s.q) { c.strokeStyle = NV; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 38, -q, 0); c.stroke(); G.tx(c, x + (s.q > 25 ? 34 + 44 : 110) * Math.cos(q * .28), y - 78 * Math.sin(q * .28) + 2, s.q + '°', { fs: 14 }); }
    G.seta(c, x, y, ax, 0, CF, s.a + ' N', { off: [-ax / 2, 40] }); G.seta(c, x, y, bx, by, CF, s.b + ' N', { off: [s.q > 150 ? 50 : -44, -14] });
    const r = Math.hypot(ax + bx, by) / k; if (r > .5) G.seta(c, x, y, ax + bx, by, CR, 'R = ' + nf(r) + ' N', { w: 8, off: [10, -16] }); else G.tx(c, 400, 60, 'R = 0', { c: CR });
  }
});

// ================================================================ Módulo 2
F.galileu = el => {
  const E = 105, g = 3, x0 = 40, yb = 200, L1 = Math.SQRT2, L2 = .4; // altura 1 m, 1ª rampa a 45°
  const pos = (s, d) => { const q = s.q * Math.PI / 180; if (d < L1) return [d / Math.SQRT2, 1 - d / Math.SQRT2]; if (d < L1 + L2 || !s.q) return [1 + d - L1, 0]; const e = d - L1 - L2; return [1 + L2 + e * Math.cos(q), e * Math.sin(q)]; };
  return cena(el, {
    h: 250, ctl: [['q', 'Inclinação da 2ª rampa:', 0, 45, 5, 45, '°']], bt: [['go', '▶ Soltar a bola'], ZERA], init(s) { s.d = 0; s.v = 0; },
    step(s, dt, me) {
      const a = s.d < L1 ? g / Math.SQRT2 : (s.d < L1 + L2 || !s.q) ? 0 : -g * Math.sin(s.q * Math.PI / 180); s.v += a * dt; s.d += s.v * dt;
      if (s.v <= 0 && s.d > L1) { s.run = false; me.msg(`A bola chegou à mesma altura (1 m) e andou ${nf(pos(s, s.d)[0] - 1.4, 1)} m para o lado na segunda rampa.`, 'ok'); }
      if (!s.q && s.d > 8) { s.run = false; me.msg('Na horizontal e sem atrito, ela nunca recupera a altura: seguiria para sempre, com a mesma velocidade.', 'ok'); }
    },
    ler(s) { return [['Altura da bola', nf(pos(s, s.d)[1], 2) + ' m'], ['Velocidade', nf(s.v, 2) + ' m/s']]; },
    draw(c, s) {
      const P = d => { const p = pos(s, d); return [x0 + p[0] * E, yb - p[1] * E]; }, q = s.q * Math.PI / 180, F2 = s.q ? 1 / Math.sin(q) + .12 : 8;
      G.ln(c, 0, yb - E, 800, yb - E, CZ, 2, [8, 6]); G.tx(c, 790, yb - E - 10, 'altura de partida', { fs: 15, c: CZ, a: 'right', w: 500 });
      c.strokeStyle = NV; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); [0, L1, L1 + L2, L1 + L2 + F2].forEach((d, i) => c[i ? 'lineTo' : 'moveTo'](...P(d))); c.stroke();
      const p = P(s.d); const n = s.d < L1 ? [.7, -.7] : (s.d < L1 + L2 || !s.q) ? [0, -1] : [-Math.sin(q), -Math.cos(q)]; G.bola(c, p[0] + n[0] * 13, p[1] + n[1] * 13, 11);
    }
  });
};
F.disco = el => cena(el, {
  h: 440, ctl: [['mu', 'Atrito (coeficiente):', 0, .5, .05, .3, '', 2]], bt: [['go', '▶ Dar um empurrão'], ZERA], init(s) { s.x = 0; s.v = 0; s.p = [[0, 0]]; },
  step(s, dt, me) { const e = s.t < .5; s.v += (e ? 10 : 0) * dt; if (!e) s.v = Math.max(0, s.v - s.mu * 10 * dt); s.x += s.v * dt; s.p.push([s.t, s.v]); if (!e && s.v === 0) { s.run = false; me.msg(`Parou depois de ${nf(s.x)} m. Quem o parou foi o atrito.`, 'info'); } if (s.t >= 10) { s.run = false; me.msg(s.mu ? 'O tempo acabou, mas o atrito ainda está freando o disco.' : `Sem atrito, já andou ${nf(s.x)} m e a velocidade continua 5 m/s. Nada o empurra!`, 'ok'); } },
  ler(s) { const e = s.run && s.t < .5; return [['Velocidade', nf(s.v) + ' m/s'], ['Distância', nf(s.x) + ' m'], ['Resultante', e ? 'para a frente' : (s.v > 0 && s.mu ? 'para trás' : 'zero')]]; },
  draw(c, s) {
    const cam = Math.max(0, s.x * 60 - 200); G.chao(c, 130, cam); for (let m = 0; m < 80; m++) { const x = 130 + m * 60 - cam; if (x > -20 && x < 820) { G.ln(c, x, 130, x, 142, NV, 2); if (m % 2 === 0) G.tx(c, x, 164, m + ' m', { fs: 14, c: CZ, w: 500 }); } }
    const x = 130 + s.x * 60 - cam; c.fillStyle = CF; c.strokeStyle = NV; c.lineWidth = 3; c.beginPath(); c.roundRect(x - 34, 108, 68, 22, 8); c.fill(); c.stroke();
    if (s.run && s.t < .5) G.seta(c, x - 110, 112, 72, 0, CF, 'empurrão', { off: [-40, -14] }); else if (s.v > 0 && s.mu) G.seta(c, x - 36, 122, -20 - s.mu * 130, 0, CR, 'atrito', { off: [0, -14] }); if (s.v > 0) G.seta(c, x, 88, s.v * 16, 0, NV, 'velocidade', { w: 4, off: [0, -12], fs: 15 });
    G.graf(c, { x: 60, y: 215, w: 700, h: 185, xm: 10, ym: 6, xl: 'tempo (s)', yl: 'velocidade (m/s)' }, s.p);
  }
});
F.onibus = el => cena(el, {
  h: 330, bt: [['arr', '▶ Arrancar'], ['fre', '■ Frear', 'alt'], ZERA],
  on: { arr(s, me) { if (s.v > 0) return; s.a = 1.5; s.ev = 0; me.msg(''); me.go(); }, fre(s, me) { if (!s.v) return me.msg('Primeiro arranque o ônibus.', 'info'); s.a = -2; s.ev = 0; me.msg(''); me.go(); } },
  init(s) { s.x = 0; s.v = 0; s.a = 0; s.b = 150; s.u = 0; s.tt = 0; }, // px; ônibus de x a x+300; bola em b (posição no chão)
  step(s, dt, me) {
    const E = 60; s.v = clamp(s.v + s.a * dt, 0, 4); s.x += s.v * E * dt; s.b += s.u * E * dt; const lo = s.x + 22, hi = s.x + 278;
    if (s.b <= lo) { s.b = lo; if (s.u < s.v) { s.u = s.v; if (!s.ev) { s.ev = 1; me.msg('A bola não andou para trás: a parede de trás é que a alcançou. Veja a marca no asfalto.', 'ok'); } } }
    if (s.b >= hi) { s.b = hi; if (s.u > s.v) { s.u = s.v; if (!s.ev) { s.ev = 1; me.msg('O ônibus freou, mas a bola manteve a velocidade até bater na frente.', 'ok'); } } }
    s.b = clamp(s.b, lo, hi); if (s.a < 0 && s.v === 0 && s.u === 0) s.run = false; if (s.v >= 4) s.a = 0; if (s.x > 9000) s.run = false;
  },
  ler(s) { return [['Velocidade do ônibus', nf(s.v) + ' m/s'], ['Velocidade da bola', nf(s.u) + ' m/s']]; },
  draw(c, s) {
    const cam = Math.max(0, s.x - 230), X = v => v - cam + 60; G.chao(c, 250, cam); for (let k = -1; k < 90; k++) { const x = X(150 + k * 120); if (x > -40 && x < 840) { c.fillStyle = k ? '#C9D2E6' : CR; c.fillRect(x - 5, 262, 10, 26); if (!k) G.tx(c, x, 312, 'marca', { fs: 15, c: CR }); } }
    const x = X(s.x); c.fillStyle = '#EEF3FF'; c.strokeStyle = NV; c.lineWidth = 4; c.beginPath(); c.roundRect(x, 90, 300, 135, 14); c.fill(); c.stroke(); for (let i = 0; i < 4; i++) { c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x + 18 + i * 70, 106, 54, 44, 6); c.fill(); c.lineWidth = 2; c.stroke(); }
    c.fillStyle = NV;[60, 240].forEach(d => { c.beginPath(); c.arc(x + d, 228, 22, 0, 7); c.fill(); }); G.ln(c, x, 206, x + 300, 206, NV, 3); G.bola(c, X(s.b), 192, 13);
    if (s.run && s.a && s.v < 4 && (s.v > 0 || s.a > 0)) G.seta(c, x + 150, 66, s.a * 45, 0, CR, 'aceleração', { off: [0, -14] }); if (s.v > 0) G.seta(c, x + 306, 170, s.v * 18, 0, NV, 'v', { w: 4 });
  }
});

// ================================================================ Módulo 3
function trilho(c, s, cam, cor) { G.chao(c, 170, cam); for (let m = 0; m < 400; m++) { const x = 130 + m * 40 - cam; if (x > 820) break; if (x > -20 && m % 5 === 0) { G.ln(c, x, 170, x, 184, NV, 2); G.tx(c, x, 206, m + ' m', { fs: 14, c: CZ, w: 500 }); } } }
F.carrinho = el => {
  const A = s => Math.max(0, s.f - s.at) / s.m;
  return cena(el, {
    h: 460, ctl: [['f', 'Força aplicada:', 0, 40, 2, 16, 'N'], ['m', 'Massa do carrinho:', 1, 10, 1, 4, 'kg'], ['at', 'Atrito máximo:', 0, 20, 2, 0, 'N']], bt: [['go', '▶ Soltar'], ZERA], init(s) { s.x = 0; s.v = 0; s.p = [[0, 0]]; },
    step(s, dt, me) { s.v += A(s) * dt; s.x += s.v * dt; s.p.push([s.t, s.v]); if (s.t >= 5) { s.run = false; me.msg(A(s) ? `Em 5 s, a velocidade foi de 0 a ${nf(s.v)} m/s: ${nf(A(s), 2)} m/s a mais por segundo.` : 'O atrito equilibra a força: resultante zero, e o carrinho não sai do lugar.', A(s) ? 'ok' : 'info'); } },
    ler(s) { return [['Resultante', nf(Math.max(0, s.f - s.at)) + ' N'], ['Aceleração', nf(A(s), 2) + ' m/s²'], ['Velocidade', nf(s.v) + ' m/s']]; },
    draw(c, s) {
      const cam = Math.max(0, s.x * 40 - 200), x = 130 + s.x * 40 - cam, h = 24 + s.m * 5; trilho(c, s, cam); G.bloco(c, x, 154, 90, h, s.m + ' kg'); c.fillStyle = NV;[-26, 26].forEach(d => { c.beginPath(); c.arc(x + d, 158, 11, 0, 7); c.fill(); });
      G.seta(c, x + 47, 138, s.f * 5, 0, CF, s.f ? s.f + ' N' : '', { off: [30, 6] }); const f = Math.min(s.at, s.f); G.seta(c, x - 47, 148, -f * 5, 0, CZ, f ? f + ' N' : '', { off: [-26, 6] }); G.seta(c, x, 62, A(s) * 14, 0, CR, 'a', { off: [16, 6] });
      G.graf(c, { x: 60, y: 250, w: 700, h: 170, xm: 5, ym: Math.max(10, Math.ceil(A(s) * 5 / 10) * 10), xl: 'tempo (s)', yl: 'velocidade (m/s)' }, s.p);
    }
  });
};
F.laboratorio = el => {
  let limpa; const me = cena(el, {
    h: 470, ctl: [['f', 'Força aplicada (= resultante):', 1, 10, 1, 4, 'N']], muda(s) { s.x = 0; s.v = 0; s.run = false; }, bt: [['med', '▶ Medir'], ['novo', 'Outro carrinho', 'alt']],
    on: { med(s, me) { s.x = 0; s.v = 0; s.t = 0; s.err = 1 + (Math.random() - .5) * .08; me.msg(''); me.go(); }, novo(s, me) { s.m = pick([2, 2.5, 4, 5].filter(k => k !== s.m)); s.pts = []; limpa(); me.zera(); } },
    init(s) { s.m = s.m || pick([2, 2.5, 4, 5]); s.pts = s.pts || []; s.x = 0; s.v = 0; },
    step(s, dt, me) { const a = s.f / s.m; s.v += a * dt; s.x += s.v * dt; if (s.t >= 1.6) { s.run = false; const m = a * s.err; s.pts = s.pts.filter(p => p[0] !== s.f).concat([[s.f, m]]); me.msg(`Medida feita: com ${s.f} N, a = ${nf(m, 2)} m/s².`, 'info'); s.x = 0; s.v = 0; } },
    ler(s) { return [['Medidas', s.pts.length], ['Última', s.pts.length ? s.pts[s.pts.length - 1][0] + ' N → ' + nf(s.pts[s.pts.length - 1][1], 2) + ' m/s²' : '—']]; },
    draw(c, s) {
      G.chao(c, 130); const x = 110 + s.x * 85; G.bloco(c, x, 114, 90, 50, '? kg'); c.fillStyle = NV;[-26, 26].forEach(d => { c.beginPath(); c.arc(x + d, 118, 11, 0, 7); c.fill(); }); G.seta(c, x + 47, 90, 14 + s.f * 10, 0, CF, s.f + ' N', { off: [32, 6] });
      G.graf(c, { x: 60, y: 185, w: 700, h: 245, xm: 10, ym: 5, xl: 'resultante (N)', yl: 'aceleração (m/s²)' }, null, (X, Y) => { if (s.pts.length > 2) { const k = s.pts.reduce((t, p) => t + p[0] * p[1], 0) / s.pts.reduce((t, p) => t + p[0] * p[0], 0); G.ln(c, X(0), Y(0), X(10), Y(k * 10), CR, 2.5, [8, 6]); } s.pts.forEach(p => G.bola(c, X(p[0]), Y(p[1]), 8, CP)); });
    }
  });
  limpa = perg(el, me, 'Massa do carrinho:', 'kg', () => me.s.m, q => `O carrinho tem ${nf(q)} kg. É o inverso da inclinação da reta: m = R ÷ a.`); return me;
};

// ================================================================ Módulo 4
F.planetas = el => cena(el, {
  h: 430, sel: [['g', 'Lugar', [[10, 'Terra'], [1.6, 'Lua'], [3.7, 'Marte'], [25, 'Júpiter']]]], ctl: [['m', 'Massa:', 10, 120, 5, 60, 'kg']], bt: [['go', '▶ Soltar a bola'], ZERA], init(s) { s.y = 0; s.v = 0; },
  step(s, dt, me) { s.v += s.g * dt; s.y += s.v * dt; if (s.y >= 10) { s.y = 10; s.run = false; me.msg(`A bola caiu 10 m em ${nf(Math.sqrt(20 / s.g), 2)} s. Esse tempo não depende da massa. (Sem contar o ar.)`, 'ok'); } },
  ler(s) { return [['g', nf(s.g) + ' m/s²'], ['Massa', s.m + ' kg'], ['Peso', nf(s.m * s.g) + ' N'], ['Tempo', nf(s.t, 2) + ' s']]; },
  draw(c, s) {
    const cor = { 10: '#DDF0DF', 1.6: '#E5E7EB', 3.7: '#F6D9C8', 25: '#F3E3C5' }[s.g]; c.fillStyle = cor; c.fillRect(0, 380, 800, 50); G.ln(c, 0, 380, 800, 380, CH, 4);
    c.fillStyle = '#EEF1F6'; c.strokeStyle = NV; c.lineWidth = 3; c.beginPath(); c.roundRect(150, 350, 190, 30, 6); c.fill(); c.stroke(); G.tx(c, 245, 372, nf(s.m * s.g) + ' N', { c: CN, fs: 20, w: 700 }); G.gente(c, 245, 350, 120 + s.m * .5); const L = 20 + s.m * s.g / 18; G.seta(c, 380, 200, 0, Math.min(L, 165), CP, 'P', { off: [20, 0], w: 8 });
    for (let m = 0; m <= 10; m += 2) { const y = 62 + m * 30; G.ln(c, 590, y, 604, y, NV, 2); G.tx(c, 582, y + 5, (10 - m) + ' m', { fs: 14, a: 'right', c: CZ, w: 500 }); } G.ln(c, 604, 62, 604, 380, NV, 3); G.bola(c, 660, 62 + s.y * 30.4 , 14);
  }
});
function cabine(c, x, y, s, N, a, graf) { // elevador com balança
  G.ln(c, x, 0, x, y, NV, 4); c.fillStyle = '#F7F9FD'; c.strokeStyle = NV; c.lineWidth = 4; c.beginPath(); c.roundRect(x - 85, y, 170, 200, 8); c.fill(); c.stroke(); G.gente(c, x - 20, y + 168, 120); c.fillStyle = CN; c.fillRect(x - 62, y + 168, 84, 24); G.tx(c, x - 20, y + 187, nf(N, 0) + ' N', { c: '#fff', fs: 17, w: 700 });
  if (Math.abs(a) > .01) G.seta(c, x + 55, y + 100 + Math.sign(a) * 25, 0, -Math.sign(a) * (24 + Math.min(4, Math.abs(a)) * 14), CR, 'a', { off: [0, a > 0 ? -8 : 22] });
}
function poco(c, x, y) { c.fillStyle = '#EEF1F6'; c.fillRect(x - 110, 0, 220, 460); const o = ((y * 40) % 160 + 160) % 160; for (let k = -1; k < 4; k++) { G.ln(c, x - 110, k * 160 + o, x + 110, k * 160 + o, '#C9D2E6', 4); } G.ln(c, x - 110, 0, x - 110, 460, CH, 4); G.ln(c, x + 110, 0, x + 110, 460, CH, 4); }
F.elevador = el => {
  const acel = s => { if (!s.modo) return 0; if (s.modo === 'q') return -10; const k = s.modo === 's' ? 1 : -1; return s.t < 2 ? 2 * k : s.t < 5 ? 0 : s.t < 7 ? -2 * k : 0; }, ini = m => (s, me) => { me.zera(); s.modo = m; me.go(); };
  return cena(el, {
    h: 460, ctl: [['m', 'Massa da pessoa:', 40, 100, 5, 60, 'kg']], bt: [['sob', '▲ Subir'], ['des', '▼ Descer'], ['cor', '✂ Soltar o cabo', 'alt'], ZERA], on: { sob: ini('s'), des: ini('d'), cor: ini('q') }, init(s) { s.modo = ''; s.y = 0; s.v = 0; s.p = []; },
    step(s, dt, me) { const a = acel(s); s.v += a * dt; s.y += s.v * dt; s.p.push([s.t, s.m * (10 + a)]); if (s.modo === 'q' ? s.t > 2 : s.t > 7.6) { s.run = false; s.v = 0; me.msg(s.modo === 'q' ? 'Em queda livre, a balança marca zero: a pessoa e a balança caem juntas. O peso continua o mesmo.' : 'A balança só mudou enquanto a velocidade mudava. No trecho de velocidade constante, marcou o peso.', 'ok'); } },
    ler(s) { const a = s.run ? acel(s) : 0; return [['Peso', nf(s.m * 10) + ' N'], ['Balança', nf(s.m * (10 + a)) + ' N'], ['Velocidade', nf(Math.abs(s.v)) + ' m/s ' + (s.v > .05 ? '↑' : s.v < -.05 ? '↓' : '')]]; },
    draw(c, s) { const a = s.run ? acel(s) : 0; poco(c, 140, s.y); cabine(c, 140, 130, s, s.m * (10 + a), a); G.graf(c, { x: 330, y: 70, w: 430, h: 320, xm: 8, ym: 1400, xl: 'tempo (s)', yl: 'balança (N)', cor: CN }, s.p, (X, Y) => { G.ln(c, X(0), Y(s.m * 10), X(8), Y(s.m * 10), CP, 2, [8, 6]); G.tx(c, X(8), Y(s.m * 10) - 8, 'peso', { c: CP, fs: 14, a: 'right' }); }); }
  });
};
F.mola = el => {
  let limpa; const me = cena(el, {
    h: 450, sel: [['q', 'Mola', [[50, 'Mola A'], [100, 'Mola B'], [0, 'Misteriosa']]]], ctl: [['p', 'Peso pendurado:', 0, 8, 1, 0, 'N']], bt: [['go', 'Anotar a medida'], ['zera', '↺ Limpar', 'alt']],
    on: { go(s, me) { if (!s.p) return me.msg('Pendure um peso antes de anotar.', 'info'); s.pts = s.pts.filter(p => p[0] !== s.p).concat([[s.p, me.o.x(s)]]).sort((a, b) => a[0] - b[0]); }, zera(s, me) { if (s.q === 0) s.kk = pick([40, 80, 160]); s.pts = []; limpa && limpa(); me.zera(); } },
    x: s => s.p / (s.q || s.kk) * 100, muda(s, id, me) { if (id === 'q') { s.pts = []; me.msg(''); } }, init(s) { s.kk = s.kk || pick([40, 80, 160]); s.pts = s.pts || []; }, step(s) { s.run = false; },
    ler(s) { const x = s.p / (s.q || s.kk) * 100; return [['Força', s.p + ' N'], ['Deformação x', nf(x, 1) + ' cm']]; },
    draw(c, s) {
      const X = s.p / (s.q || s.kk) * 100, E = 12, y0 = 130, y = y0 + X * E; G.ln(c, 60, 30, 260, 30, CH, 6); c.strokeStyle = NV; c.lineWidth = 3; c.beginPath(); c.moveTo(160, 30); c.lineTo(160, 42); const L = y - 54; for (let k = 0; k < 14; k++) c.lineTo(160 + (k % 2 ? 22 : -22), 42 + L * (k + .5) / 14); c.lineTo(160, y - 12); c.lineTo(160, y); c.stroke();
      for (let i = 0; i <= 20; i++) { const yy = y0 + i * E; G.ln(c, 250, yy, 250 + (i % 5 ? 9 : 18), yy, NV, 2); if (i % 5 === 0) G.tx(c, 275, yy + 5, i + (i ? '' : ' cm'), { fs: 14, a: 'left', c: CZ, w: 500 }); } G.ln(c, 250, y0, 250, y0 + 20 * E, NV, 3); G.ln(c, 100, y0, 250, y0, CZ, 2, [6, 5]); G.ln(c, 160, y, 250, y, CR, 2, [6, 5]);
      if (s.p) { G.bloco(c, 160, y + 16 + s.p * 5, 64, 16 + s.p * 5, s.p > 1 ? s.p + ' N' : '', CF, 16); }
      G.graf(c, { x: 410, y: 60, w: 350, h: 300, xm: 20, ym: 8, xl: 'x (cm)', yl: 'força (N)', cor: CF }, s.pts.length > 1 ? s.pts.map(p => [p[1], p[0]]) : null, (GX, GY) => s.pts.forEach(p => G.bola(c, GX(p[1]), GY(p[0]), 7, CP)));
    }
  });
  limpa = perg(el, me, 'k desta mola:', 'N/m', () => me.s.q || me.s.kk, q => `k = F ÷ x = ${nf(q)} N/m, com x em metros.`); return me;
};

// ================================================================ Módulo 5
function dupla(c, s, m1, m2, F0, fant) {
  G.ln(c, 0, 220, 800, 220, '#A9CDEB', 6); const h1 = 95 + m1 * .5, h2 = 95 + m2 * .5, p = s.run && s.t < .6 || !s.run && !s.t; const x1 = 365 - s.x1 * 60, x2 = 435 + s.x2 * 60;
  if (fant !== undefined && s.t) { c.globalAlpha = .25; G.gente(c, 435 + fant * 60, 220, h2, CN, 0, 0); c.globalAlpha = 1; G.tx(c, 435 + fant * 60, 274, 'sua previsão', { fs: 14, c: CZ, w: 500 }); }
  G.gente(c, x1, 220, h1, CP, p ? 1 : 0, p ? 8 : 0); G.gente(c, x2, 220, h2, CN, p ? -1 : 0, p ? -8 : 0); G.tx(c, x1 - 14, 246, m1 + ' kg', { c: CP, fs: 15 }); G.tx(c, x2 + 14, 246, m2 + ' kg', { c: CN, fs: 15 });
  if (s.run && s.t < .6) { G.seta(c, x1 - 26, 130, -40 - F0 / 3, 0, CF, nf(F0) + ' N', { off: [10, -16] }); G.seta(c, x2 + 26, 130, 40 + F0 / 3, 0, CF, nf(F0) + ' N', { off: [-10, -16] }); }
}
F.patins = el => cena(el, {
  h: 300, sel: [['q', 'Quem empurra', [['a', 'O azul'], ['v', 'O verde'], ['d', 'Os dois']]]], ctl: [['m1', 'Massa do azul:', 30, 120, 5, 50, 'kg'], ['m2', 'Massa do verde:', 30, 120, 5, 75, 'kg'], ['f', 'Força entre eles:', 50, 300, 10, 150, 'N']], bt: [['go', '▶ Empurrar'], ZERA], init(s) { s.x1 = s.x2 = s.v1 = s.v2 = 0; },
  step(s, dt, me) { if (s.t < .6) { s.v1 += s.f / s.m1 * dt; s.v2 += s.f / s.m2 * dt; } s.x1 += s.v1 * dt; s.x2 += s.v2 * dt; if (s.x1 > 5.2 || s.x2 > 5.2 || s.t > 5) { s.run = false; me.msg((s.q === 'd' ? 'Os dois empurraram' : `Só o ${s.q === 'a' ? 'azul' : 'verde'} empurrou`) + `, e cada um recebeu ${s.f} N. ` + (s.m1 === s.m2 ? 'Massas iguais: velocidades iguais.' : 'Quem tem menos massa saiu mais rápido.'), 'ok'); } },
  ler(s) { return [['Aceleração do azul', nf(s.f / s.m1, 2) + ' m/s²'], ['Aceleração do verde', nf(s.f / s.m2, 2) + ' m/s²'], ['Velocidades', nf(s.v1, 2) + ' e ' + nf(s.v2, 2) + ' m/s']]; },
  draw(c, s) { dupla(c, s, s.m1, s.m2, s.f); }
});
F.pares = el => {
  const Q = [['A mão empurra a parede para a frente.', 'A parede empurra a mão para trás.', ['A mão empurra a parede para trás.', 'O chão empurra o pé para a frente.']], ['A Terra puxa a maçã para baixo.', 'A maçã puxa a Terra para cima.', ['A mesa empurra a maçã para cima.', 'O ar empurra a maçã para cima.']], ['A mesa empurra o livro para cima.', 'O livro empurra a mesa para baixo.', ['A Terra puxa o livro para baixo.', 'O livro puxa a Terra para cima.']], ['O pé empurra o chão para trás.', 'O chão empurra o pé para a frente.', ['O pé empurra o tênis para trás.', 'A Terra puxa o pé para baixo.']], ['O foguete empurra os gases para baixo.', 'Os gases empurram o foguete para cima.', ['O ar empurra o foguete para cima.', 'A Terra puxa o foguete para baixo.']], ['A raquete empurra a bola para a direita.', 'A bola empurra a raquete para a esquerda.', ['O jogador empurra a raquete para a direita.', 'A raquete empurra a bola para a esquerda.']], ['O ímã puxa o prego para a esquerda.', 'O prego puxa o ímã para a direita.', ['O prego puxa o ímã para a esquerda.', 'A mão segura o ímã.']], ['O remo empurra a água para trás.', 'A água empurra o remo para a frente.', ['A água empurra o barco para cima.', 'O remador empurra o remo para trás.']], ['O fio puxa a luminária para cima.', 'A luminária puxa o fio para baixo.', ['A Terra puxa a luminária para baixo.', 'O teto puxa o fio para cima.']], ['A hélice empurra o ar para baixo.', 'O ar empurra a hélice para cima.', ['A Terra puxa o drone para baixo.', 'O motor gira a hélice.']]];
  let ord = shuffle(Q.map((_, i) => i)), i = 0, ac = 0, tt = 0, sel = -1, ops, feito;
  el.innerHTML = '<div class="placar" id="pp"></div><p class="muted" style="margin:0">A força é:</p><div class="dq" id="pq"></div><p class="muted" style="margin:6px 0">O par (a reação) é:</p><div id="po"></div><div class="row" style="margin-top:8px"><button class="or" id="pk">OK</button><button class="alt" id="pn">Próxima</button></div><div id="pm"></div>';
  const novo = () => { if (i >= ord.length) { ord = shuffle(ord); i = 0; } const q = Q[ord[i++]]; feito = false; sel = -1; ops = shuffle([q[1], ...q[2]]); $('pq').textContent = q[0]; $('pp').textContent = `Acertos: ${ac} de ${tt}`; msg('pm', ''); $('po').innerHTML = ops.map((t, k) => `<button class="opt" data-k="${k}">${t}</button>`).join(''); el._certa = ops.indexOf(q[1]); [...$('po').children].forEach((b, k) => b.onclick = () => { if (feito) return; sel = k; [...$('po').children].forEach((x, j) => x.classList.toggle('sel', j === k)); }); };
  $('pk').onclick = () => { if (feito) return; if (sel < 0) return msg('pm', 'Escolha uma opção e toque em OK.', 'info'); feito = true; tt++; const ok = sel === el._certa; if (ok) ac++; $('po').children[el._certa].classList.add('right'); if (!ok) $('po').children[sel].classList.add('wrong'); $('pp').textContent = `Acertos: ${ac} de ${tt}`; msg('pm', (ok ? 'Certo! ' : 'Ainda não. ') + 'Troque os dois corpos de lugar na frase e inverta o sentido.', ok ? 'ok' : 'bad'); };
  $('pn').onclick = novo; novo();
};

// ================================================================ Módulo 6
function maqAtwood(c, x, m1, m2, d, T, mostra) { // d em metros: + desce o bloco 1 (esquerda)
  const E = 80, y1 = 210 + d * E, y2 = 210 - d * E, t = m => 62 + m * 2; G.ln(c, x - 110, 14, x + 110, 14, CH, 6); G.ln(c, x, 14, x, 60, NV, 5); G.ln(c, x - 48, 62, x - 48, y1, CT, 4); G.ln(c, x + 48, 62, x + 48, y2, CT, 4); G.polia(c, x, 62, 48);
  G.bloco(c, x - 48, y1 + t(m1), t(m1), t(m1), nf(m1) + ' kg', AZ, 16); G.bloco(c, x + 48, y2 + t(m2), t(m2), t(m2), nf(m2) + ' kg', VD, 16);
  if (mostra) { const e = 60 / Math.max(m1, m2); [[x - 48 - t(m1) / 2 - 18, y1, m1, t(m1)], [x + 48 + t(m2) / 2 + 18, y2, m2, t(m2)]].forEach(([a, y, m, h]) => { G.seta(c, a, y + h / 2, 0, m * e + 12, CP, nf(m * 10) + ' N', { off: [0, 20], w: 5, fs: 15 }); G.seta(c, a, y + h / 2, 0, -T / 10 * e - 12, CT, nf(T) + ' N', { off: [0, -8], w: 5, fs: 15 }); }); }
}
const atwA = (m1, m2) => 10 * (m1 - m2) / (m1 + m2), atwT = (m1, m2) => 20 * m1 * m2 / (m1 + m2);
F.atwood = el => cena(el, {
  h: 470, ctl: [['m1', 'Bloco da esquerda:', 1, 12, 1, 3, 'kg'], ['m2', 'Bloco da direita:', 1, 12, 1, 2, 'kg']], bt: [['go', '▶ Soltar'], ZERA], init(s) { s.d = 0; s.v = 0; },
  step(s, dt, me) { const a = atwA(s.m1, s.m2); s.v += a * dt; s.d += s.v * dt; if (Math.abs(s.d) >= 1) { s.d = Math.sign(s.d); s.run = false; me.msg(`Andou 1 m em ${nf(Math.sqrt(2 / Math.abs(a)), 2)} s. Em queda livre, levaria 0,45 s.`, 'ok'); } else if (!a && s.t > 1.5) { s.run = false; me.msg('Pesos iguais: resultante zero. Nada se move.', 'info'); } },
  ler(s) { return [['Aceleração', nf(Math.abs(atwA(s.m1, s.m2)), 2) + ' m/s²'], ['Tração', nf(atwT(s.m1, s.m2)) + ' N'], ['Tempo', nf(s.t, 2) + ' s']]; }, draw(c, s) { maqAtwood(c, 400, s.m1, s.m2, s.d, atwT(s.m1, s.m2), true); }
});
F.blocos = el => {
  const A = s => s.f / (s.a + s.b), I = s => A(s) * (s.l === 'e' ? s.b : s.a);
  return cena(el, {
    h: 400, sel: [['l', 'Empurrar', [['e', 'pela esquerda'], ['d', 'pela direita']]]], ctl: [['a', 'Bloco A (azul):', 1, 10, 1, 2, 'kg'], ['b', 'Bloco B (verde):', 1, 10, 1, 3, 'kg'], ['f', 'Força:', 5, 60, 5, 20, 'N']], bt: [['go', '▶ Empurrar'], ZERA], init(s) { s.x = 0; s.v = 0; },
    step(s, dt) { s.v += A(s) * dt; s.x += s.v * dt; if (s.x > 3.2) s.run = false; }, ler(s) { return [['Aceleração', nf(A(s), 2) + ' m/s²'], ['Força entre os blocos', nf(I(s), 2) + ' N']]; },
    draw(c, s) {
      const k = s.l === 'e' ? 1 : -1, w = m => 66 + m * 6, wa = w(s.a), wb = w(s.b), x = (k > 0 ? 190 : 610) + k * s.x * 80, xa = x - wa / 2, xb = x + wb / 2; G.chao(c, 160); G.bloco(c, xa, 160, wa, wa * .8, s.a + ' kg'); G.bloco(c, xb, 160, wb, wb * .8, s.b + ' kg', VD);
      const L = 30 + s.f; if (k > 0) G.seta(c, x - wa - L - 4, 135, L, 0, CF, s.f + ' N', { off: [-L / 2 - 20, -22] }); else G.seta(c, x + wb + L + 4, 135, -L, 0, CF, s.f + ' N', { off: [L / 2 + 20, -22] });
      G.tx(c, 220, 235, 'só o A', { c: CZ, fs: 16 }); G.tx(c, 580, 235, 'só o B', { c: CZ, fs: 16 }); G.bloco(c, 220, 340, 80, 60, 'A'); G.bloco(c, 580, 340, 80, 60, 'B', VD); const f = I(s), t = v => 14 + v * 1.6;
      if (k > 0) { G.seta(c, 178 - t(s.f), 310, t(s.f), 0, CF, nf(s.f) + ' N', { off: [-t(s.f) / 2 - 22, -20] }); G.seta(c, 262 + t(f), 310, -t(f), 0, CT, nf(f, 1) + ' N', { off: [t(f) / 2 + 24, -20] }); G.seta(c, 538 - t(f), 310, t(f), 0, CT, nf(f, 1) + ' N', { off: [-t(f) / 2 - 24, -20] }); }
      else { G.seta(c, 622 + t(s.f), 310, -t(s.f), 0, CF, nf(s.f) + ' N', { off: [t(s.f) / 2 + 22, -20] }); G.seta(c, 538 - t(f), 310, t(f), 0, CT, nf(f, 1) + ' N', { off: [-t(f) / 2 - 24, -20] }); G.seta(c, 262 + t(f), 310, -t(f), 0, CT, nf(f, 1) + ' N', { off: [t(f) / 2 + 24, -20] }); }
      G.tx(c, 400, 390, 'a mesma aceleração para os dois', { fs: 15, c: CR });
    }
  });
};

// ================================================================ Módulo 7
F.rampa = el => cena(el, {
  h: 480, ctl: [['q', 'Ângulo da rampa:', 0, 90, 5, 30, '°'], ['m', 'Massa do bloco:', 1, 20, 1, 10, 'kg']], bt: [['go', '▶ Soltar o bloco'], ZERA], init(s) { s.d = 0; s.v = 0; },
  step(s, dt, me) { const a = 10 * Math.sin(s.q * Math.PI / 180); s.v += a * dt; s.d += s.v * dt; if (!s.q) { s.run = false; return me.msg('Rampa deitada: nada puxa o bloco. Ele fica parado.', 'info'); } if (s.d >= 2.4) { s.d = 2.4; s.run = false; me.msg(`Desceu com ${nf(a, 2)} m/s². Essa conta não usa a massa.`, 'ok'); } },
  ler(s) { const q = s.q * Math.PI / 180, P = s.m * 10; return [['Peso P', nf(P) + ' N'], ['Px = P · sen θ', nf(P * Math.sin(q)) + ' N'], ['Py = P · cos θ = N', nf(P * Math.cos(q)) + ' N'], ['Aceleração', nf(10 * Math.sin(q), 2) + ' m/s²']]; },
  draw(c, s) {
    const q = s.q * Math.PI / 180, L = 420, S = Math.sin(q), K = Math.cos(q), x0 = 400 - L * K / 2 - (s.q > 60 ? 40 : 0), y0 = 390, x1 = x0 + L * K, y1 = y0 - L * S; c.fillStyle = '#F3F5FA'; c.strokeStyle = NV; c.lineWidth = 4; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); c.lineTo(x1, y1); c.closePath(); c.fill(); c.stroke(); G.ln(c, 0, y0, 800, y0, CH, 3);
    const d = 340 - s.d * 70, px = x0 + d * K, py = y0 - d * S; c.save(); c.translate(px, py); c.rotate(-q); G.bloco(c, 0, 0, 90, 60, ''); c.restore(); const cx = px - 30 * S, cy = py - 30 * K, E = 6 + s.m * .42, P = E * 10;
    if (s.q > 0 && s.q < 90) { G.ln(c, cx - P * S * K, cy + P * S * S, cx, cy + P, CZ, 2, [6, 5]); G.ln(c, cx + P * K * S, cy + P * K * K, cx, cy + P, CZ, 2, [6, 5]); }
    G.seta(c, cx, cy, 0, P, CP, 'P', { off: [0, 24] }); if (s.q < 90) { if (s.q) G.seta(c, cx, cy, P * K * S, P * K * K, TL, 'Py', { w: 4, off: [12, 8], fs: 15, a: 'left' }); G.seta(c, cx, cy, -P * K * S, -P * K * K, CN, 'N', { off: [-16, 0] }); } if (s.q) G.seta(c, cx, cy, -P * S * K, P * S * S, TL, 'Px', { w: 4, off: [-12, -8], fs: 15, a: 'right' });
    if (s.q > 5 && s.q < 90) { c.strokeStyle = NV; c.lineWidth = 2; c.beginPath(); c.arc(x0, y0, 50, -q, 0); c.stroke(); G.tx(c, x0 + 74 * Math.cos(q / 2), y0 - 74 * Math.sin(q / 2) + 7, s.q + '°', { fs: 16 }); }
  }
});
F.corrida = el => {
  const L = 4, a = (s, i) => s.g * Math.sin(s['q' + i] * Math.PI / 180), tf = (s, i) => Math.sqrt(2 * L / a(s, i));
  return cena(el, {
    h: 420, sel: [['g', 'Lugar', [[10, 'Terra'], [1.6, 'Lua']]]], ctl: [['m1', 'Massa do azul:', 1, 10, 1, 1, 'kg'], ['m2', 'Massa do verde:', 1, 10, 1, 10, 'kg'], ['q1', 'Ângulo do azul:', 10, 60, 5, 30, '°'], ['q2', 'Ângulo do verde:', 10, 60, 5, 30, '°']], bt: [['go', '▶ Largada'], ZERA], init() { },
    step(s, dt, me) { if (s.t >= Math.max(tf(s, 1), tf(s, 2))) { s.run = false; const x = tf(s, 1), y = tf(s, 2); me.msg(Math.abs(x - y) < .001 ? `Empate, em ${nf(x, 2)} s! A massa não muda a aceleração.` : `${x < y ? 'O azul' : 'O verde'} chegou primeiro (${nf(Math.min(x, y), 2)} s contra ${nf(Math.max(x, y), 2)} s): a rampa dele é mais inclinada.`, 'ok'); } },
    ler(s) { return [['a do azul', nf(a(s, 1), 2) + ' m/s²'], ['a do verde', nf(a(s, 2), 2) + ' m/s²'], ['Tempo', nf(s.t, 2) + ' s']]; },
    draw(c, s) { [[1, 205, CP, AZ], [2, 595, CN, VD]].forEach(([i, xc, cor, f]) => { const q = s['q' + i] * Math.PI / 180, E = 340, y0 = 380, x0 = xc - E * Math.cos(q) / 2 + (q > .9 ? 25 : 0), X = d => x0 + d * Math.cos(q), Y = d => y0 - d * Math.sin(q); c.fillStyle = '#F3F5FA'; c.strokeStyle = NV; c.lineWidth = 4; c.beginPath(); c.moveTo(x0, y0); c.lineTo(X(E), y0); c.lineTo(X(E), Y(E)); c.closePath(); c.fill(); c.stroke(); const d = Math.min(L, a(s, i) * s.t * s.t / 2), p = E - 30 - d / L * (E - 60), t = 34 + s['m' + i] * 3; c.save(); c.translate(X(p), Y(p)); c.rotate(-q); G.bloco(c, 0, 0, t, t, '', f); G.tx(c, 0, -t - 8, s['m' + i] + ' kg', { c: cor, fs: 17 }); c.restore(); }); G.ln(c, 0, 380, 800, 380, CH, 3); }
  });
};

// ================================================================ Módulo 8
F.airbag = el => {
  const F0 = s => 70 * (s.v / 3.6) / s.p;
  return cena(el, {
    h: 430, sel: [['p', 'O que para o boneco', [[.1, 'Cinto e airbag (0,1 s)'], [.01, 'Painel rígido (0,01 s)']]]], ctl: [['v', 'Velocidade do carro:', 18, 108, 18, 36, 'km/h', 0]], bt: [['go', '▶ Bater'], ['zera', '↺ Limpar', 'alt']],
    on: { go(s, me) { s.t = 0; s.f = 0; me.msg(''); me.go(); }, zera(s, me) { s.h = []; me.zera(); } }, muda(s) { s.run = false; s.t = 0; s.f = 0; }, init(s) { s.h = s.h || []; s.f = 0; },
    step(s, dt, me) { const tb = 1.4; if (s.t >= tb && !s.f) { s.f = 1; s.h.push([s.v, s.p, F0(s)]); s.h = s.h.slice(-5); } if (s.t > tb + 1) { s.run = false; me.msg(`Força média no boneco: ${nf(F0(s), 0)} N, cerca de ${nf(F0(s) / 700, 0)} vezes o peso dele.`, s.p > .05 ? 'info' : 'bad'); } },
    ler(s) { return [['Mudança de velocidade', nf(s.v / 3.6) + ' m/s'], ['Tempo de parada', nf(s.p, 2) + ' s'], ['Força média', nf(F0(s), 0) + ' N']]; },
    draw(c, s) {
      const tb = 1.4, u = Math.min(1, s.t / tb), x = 60 + u * 420, ap = clamp((s.t - tb) / (s.p > .05 ? .5 : .08), 0, 1); G.chao(c, 190); c.fillStyle = '#9AA3B2'; c.fillRect(740, 60, 40, 130); const am = ap * 26;
      c.fillStyle = AZ; c.strokeStyle = NV; c.lineWidth = 4; c.beginPath(); c.moveTo(x, 172); c.lineTo(x, 120); c.lineTo(x + 40, 112); c.lineTo(x + 70, 66); c.lineTo(x + 165, 66); c.lineTo(x + 205, 112); c.lineTo(x + 260 - am, 122); c.lineTo(x + 260 - am, 172); c.closePath(); c.fill(); c.stroke(); c.fillStyle = NV;[55, 205].forEach(d => { c.beginPath(); c.arc(x + d, 174, 21, 0, 7); c.fill(); });
      const hx = x + 105 + ap * (s.p > .05 ? 38 : 66); if (s.p > .05 && s.t > tb) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x + 176, 108, 24 - ap * 6, 26, 0, 0, 7); c.fill(); c.lineWidth = 2; c.stroke(); } G.ln(c, x + 100, 160, hx, 112, CF, 13); G.bola(c, hx + 4, 96, 13, CF);
      G.tx(c, 20, 240, 'Comparação das últimas batidas (força média)', { fs: 16, a: 'left' }); s.h.forEach((r, i) => { const y = 256 + i * 34, w = Math.max(4, r[2] / 210000 * 390), cor = r[1] > .05 ? CN : CR; G.tx(c, 20, y + 20, `${r[0]} km/h`, { fs: 15, a: 'left', w: 500 }); c.fillStyle = cor; c.fillRect(140, y, w, 24); G.tx(c, 148 + w, y + 19, nf(r[2], 0) + ' N' + (r[1] > .05 ? ' (airbag)' : ' (painel)'), { fs: 15, a: 'left', c: cor }); });
    }
  });
};
F.celular = el => {
  let v = [0, 0, 0], tem = false, pts = [], t0 = 0; el.innerHTML = '<div class="row"><button class="or" id="cl">▶ Ligar o sensor</button><button class="alt" id="cp">Pausar</button></div><canvas id="cc" width="800" height="560"></canvas><div class="ler" id="cr"></div><div id="cm"></div>';
  const c = $('cc').getContext('2d'); let on = false; const mod = () => Math.hypot(...v);
  const des = () => { c.fillStyle = '#fff'; c.fillRect(0, 0, 800, 560); c.strokeStyle = NV; c.lineWidth = 5; c.fillStyle = '#F3F5FA'; c.beginPath(); c.roundRect(320, 30, 160, 260, 20); c.fill(); c.stroke(); const E = 11; G.seta(c, 400, 160, v[0] * E, 0, CF, 'x', { off: [Math.sign(v[0]) * 16, 6] }); G.seta(c, 400, 160, 0, -v[1] * E, CN, 'y', { off: [18, 0] }); const z = clamp(Math.abs(v[2]) * 3.2, 0, 60); c.strokeStyle = CP; c.lineWidth = 5; c.beginPath(); c.arc(400, 160, z, 0, 7); c.stroke(); G.tx(c, 560, 90, `lado (x): ${nf(v[0])}`, { c: CF, a: 'left' }); G.tx(c, 560, 130, `altura (y): ${nf(v[1])}`, { c: CN, a: 'left' }); G.tx(c, 560, 170, `tela (z): ${nf(v[2])}`, { c: CP, a: 'left' }); G.graf(c, { x: 60, y: 350, w: 700, h: 165, xm: 10, ym: 25, xl: 'últimos 10 s', yl: 'aceleração sentida (m/s²)' }, pts.map(p => [p[0] - (pts[pts.length - 1][0] > 10 ? pts[pts.length - 1][0] - 10 : 0), p[1]]), (X, Y) => G.ln(c, X(0), Y(9.8), X(10), Y(9.8), CZ, 2, [8, 6])); $('cr').innerHTML = `<div>Total<b>${nf(mod(), 1)} m/s²</b></div>`; };
  const lig = () => { on = true; tem = false; t0 = performance.now(); pts = []; addEventListener('devicemotion', ev); setTimeout(() => { if (!tem) msg('cm', 'Este aparelho não tem acelerômetro ou o navegador não deixou usá-lo. Abra a página num celular.', 'info'); }, 1500); };
  const ev = e => { const a = e.accelerationIncludingGravity; if (!on || !a || a.x === null) return; tem = true; msg('cm', ''); v = [a.x, a.y, a.z]; pts.push([(performance.now() - t0) / 1000, mod()]); if (pts.length > 900) pts = pts.slice(-800); while (pts.length && pts[pts.length - 1][0] - pts[0][0] > 10) pts.shift(); if (!lig.q) { lig.q = 1; requestAnimationFrame(() => { lig.q = 0; des(); }); } };
  $('cl').onclick = () => { const D = window.DeviceMotionEvent; if (D && D.requestPermission) D.requestPermission().then(r => r === 'granted' ? lig() : msg('cm', 'Para funcionar, permita o acesso ao movimento.', 'info')).catch(() => msg('cm', 'O navegador não deixou usar o sensor.', 'info')); else lig(); }; $('cp').onclick = () => { on = false; }; des();
};
F.foguete = el => {
  const M = s => 5 + s.c, W = s => M(s) * 10; // toneladas e kN
  return cena(el, {
    h: 470, ctl: [['c0', 'Combustível:', 5, 25, 1, 15, 't'], ['e', 'Empuxo dos motores:', 50, 500, 10, 300, 'kN']], muda(s, i, me) { me.zera(); }, bt: [['go', '▶ Lançar'], ZERA], init(s) { s.c = s.c0; s.y = 0; s.v = 0; s.p = []; s.a = Math.max(0, (s.e - W(s)) / M(s)); },
    step(s, dt, me) { const T = dt * 10; s.c = Math.max(0, s.c - s.e / 2500 * T); s.a = (s.e - W(s)) / M(s); if (s.y <= 0 && s.a < 0) { s.a = 0; if (!s.av) { s.av = 1; me.msg('Empuxo menor que o peso: ele não sai do chão. Só vai subir se queimar combustível até ficar leve.', 'info'); } } s.v += s.a * T; s.y += s.v * T; s.p.push([s.t * 10, s.a]); if (!s.c || s.t * 10 > 400) { s.run = false; s.av = 0; me.msg(`O combustível acabou aos ${nf(s.t * 10, 0)} s. A aceleração terminou em ${nf(s.a)} m/s², porque a massa caiu para 5 t.`, 'ok'); } },
    ler(s) { return [['Massa', nf(M(s)) + ' t'], ['Peso', nf(W(s), 0) + ' kN'], ['Aceleração', nf(s.a) + ' m/s²'], ['Altura', nf(s.y / 1000) + ' km']]; },
    draw(c, s) {
      const cl = clamp(s.y / 40000, 0, 1); c.fillStyle = `rgb(${Math.round(220 - 206 * cl)},${Math.round(236 - 201 * cl)},${Math.round(251 - 167 * cl)})`; c.fillRect(0, 0, 270, 470); const b = 400 + s.y * .4; if (b < 480) { c.fillStyle = '#A9C7A6'; c.fillRect(0, b, 270, 80); } const y = 330, x = 135; if (s.y > 60) for (let i = 0; i < 8; i++) { const yy = (i * 67 + s.y * .7) % 470; G.ln(c, 20 + (i * 53) % 230, yy, 20 + (i * 53) % 230, yy + 18, '#fff', 3); }
      const base = Math.min(400, s.y > 0 ? 330 + Math.max(0, 70 - s.y * .4) : 400), t = base - 170; c.fillStyle = '#fff'; c.strokeStyle = NV; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 24, base); c.lineTo(x - 24, t + 40); c.quadraticCurveTo(x - 20, t + 10, x, t - 10); c.quadraticCurveTo(x + 20, t + 10, x + 24, t + 40); c.lineTo(x + 24, base); c.closePath(); c.fill(); c.stroke(); const h = 110 * s.c / 25; c.fillStyle = CF; c.fillRect(x - 20, base - 4 - h, 40, h);
      if (s.run) { c.fillStyle = CF; c.beginPath(); c.moveTo(x - 16, base + 2); c.lineTo(x, base + 30 + s.e / 9 + Math.random() * 10); c.lineTo(x + 16, base + 2); c.fill(); } G.seta(c, 52, base - 80, 0, -s.e * .28, CF, '', { w: 6 }); G.seta(c, 218, base - 80, 0, W(s) * .28, CP, '', { w: 6 });
      G.graf(c, { x: 340, y: 60, w: 420, h: 340, xm: Math.max(50, Math.ceil(s.c0 / (s.e / 2500) / 50) * 50), ym: Math.max(20, Math.ceil((s.e / 5 - 10) / 20) * 20), xl: 'tempo (s)', yl: 'aceleração (m/s²)' }, s.p);
    }
  });
};
F.drone = el => cena(el, {
  h: 480, sel: [['m', 'Drone', [[2, 'Sozinho (2 kg)'], [3, 'Com carga (3 kg)']]]], ctl: [['e', 'Empuxo:', 0, 40, 1, 0, 'N']], bt: [['go', '▶ Ligar'], ZERA], muda(s, i, me) { if (i === 'm') { me.set_e(0); me.zera(); } }, init(s) { s.y = 0; s.v = 0; s.ok = 0; },
  step(s, dt, me) { const a = s.e / s.m - 10 - .25 * s.v; s.v += a * dt; s.y += s.v * dt; if (s.y <= 0) { s.y = 0; s.v = Math.max(0, s.v); } if (s.y >= 20) { s.y = 20; s.v = Math.min(0, s.v); } if (s.y > 11 && s.y < 14 && Math.abs(s.v) < .5) { s.ok += dt; if (s.ok >= 2) { s.run = false; me.msg(`Conseguiu em ${nf(s.t, 0)} s! Parado no ar, o empuxo é igual ao peso: ${s.m * 10} N.`, 'ok'); } } else s.ok = 0; },
  ler(s) { const r = s.y <= 0 && s.e <= s.m * 10 ? 0 : s.e - s.m * 10; return [['Peso', s.m * 10 + ' N'], ['Empuxo − peso', nf(r) + ' N'], ['Velocidade', nf(s.v) + ' m/s'], ['Altura', nf(s.y) + ' m']]; },
  draw(c, s) { const Y = h => 400 - h * 17.5; c.fillStyle = '#DCFCE7'; c.fillRect(0, Y(14), 800, 3 * 17.5); G.tx(c, 790, Y(12.5) + 6, 'pare aqui por 2 s', { c: CN, a: 'right', fs: 16 }); G.chao(c, 400); for (let h = 0; h <= 20; h += 5) G.tx(c, 44, Y(h) + 4, h + ' m', { fs: 14, c: CZ, w: 500 }); const y = Y(s.y) - (s.m > 2 ? 38 : 12); G.drone(c, 400, y, 1, s.m > 2); G.seta(c, 400, y - 16, 0, -s.e * 2.6, CF, s.e ? s.e + ' N' : '', { off: [40, 14] }); G.seta(c, 330, y + 6, 0, s.m * 26, CP, s.m * 10 + ' N', { off: [-46, 0] }); if (Math.abs(s.v) > .2) G.seta(c, 520, y, 0, -s.v * 12, NV, 'v', { w: 4 }); }
});

// ================================================================ Desafios: {h, init(s), step(s,dt), draw(c,s)}; s.o = questão, s.v = respostas (null antes do OK)
const R_ = o => Math.hypot(o.a, o.b);
F.des.argola = {
  h: 400, init(s) { s.d = 0; s.w = 0; }, step(s, dt) { const r = R_(s.o) - s.v[0]; s.w += r / R_(s.o) * 160 * dt; s.d += s.w * dt; if (Math.abs(s.d) > 110 || s.t > 2.5) s.run = false; },
  draw(c, s) { const o = s.o, r = R_(o), E = 150 / r, ux = o.a / r, uy = -o.b / r, x = 400 + ux * s.d, y = 210 + uy * s.d; G.bola(c, 400, 210, 5, CZ, .5); c.strokeStyle = NV; c.lineWidth = 8; c.beginPath(); c.arc(x, y, 16, 0, 7); c.stroke(); G.seta(c, x + 18, y, o.a * E, 0, CF, o.a + ' N', { off: [40, 6] }); G.seta(c, x, y - 18, 0, -o.b * E, CF, o.b + ' N', { off: [44, 12] }); const v = s.v ? s.v[0] : null, L = v === null ? 110 : clamp(v * E, 10, 260); G.seta(c, x - ux * 18, y - uy * 18, -ux * L, -uy * L, CT, v === null ? '?' : nf(v) + ' N', { off: [-24, 20] }); if (s.v && !s.run) G.tx(c, 400, 390, Math.abs(s.d) < 3 ? 'a argola ficou parada' : 'a argola saiu do lugar', { c: Math.abs(s.d) < 3 ? CN : CR }); }
};
F.des.constante = {
  h: 420, init(s) { s.x = 0; s.w = 4; s.p = [[0, 4]]; }, step(s, dt) { const o = s.o, r = o.a + o.b - o.c - s.v[0]; s.w += r / 20 * dt; if (s.w < 0) s.w = 0; s.x += s.w * dt; s.p.push([s.t, s.w]); if (s.t > 4) s.run = false; },
  draw(c, s) { const o = s.o, cam = s.x * 60; G.chao(c, 160, cam); G.bloco(c, 400, 160, 110, 80, ''); const E = 2.6; G.seta(c, 457, 104, 20 + o.a * E, 0, CF, o.a + ' N', { off: [34, 6] }); G.seta(c, 457, 140, 20 + o.b * E, 0, CF, o.b + ' N', { off: [34, 6] }); G.seta(c, 343, 104, -20 - o.c * E, 0, CF, o.c + ' N', { off: [-36, 6] }); G.seta(c, 343, 140, -20 - (s.v ? clamp(s.v[0], 0, 80) : 25) * E, 0, CT, s.v ? nf(s.v[0]) + ' N' : 'F = ?', { off: [-38, 6] }); G.seta(c, 400, 62, 60 * s.w / 4, 0, NV, 'velocidade', { w: 4, off: [0, -14], fs: 15 }); G.graf(c, { x: 60, y: 230, w: 700, h: 150, xm: 4, ym: 10, xl: 'tempo (s)', yl: 'velocidade (m/s)' }, s.p); }
};
F.des.kart = {
  h: 280, init(s) { s.x = 0; s.w = s.o.v; }, step(s, dt) { s.w -= Math.max(0, s.v[0]) / s.o.m * dt; if (s.w < 0) s.w = 0; s.x += s.w * dt; if (!s.w || s.x > s.o.d * 1.45) s.run = false; },
  draw(c, s) { const o = s.o, E = 500 / o.d, X = m => 90 + m * E; G.chao(c, 190); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#fff' : NV; c.fillRect(X(o.d) - 5, 100 + i * 15, 10, 15); } G.ln(c, X(0), 215, X(o.d), 215, CZ, 2); G.tx(c, (X(0) + X(o.d)) / 2, 242, nf(o.d) + ' m', { c: CZ }); const x = X(s.x); c.fillStyle = CF; c.strokeStyle = NV; c.lineWidth = 3; c.beginPath(); c.roundRect(x - 84, 152, 84, 24, 8); c.fill(); c.stroke(); G.bola(c, x - 46, 132, 13, NV); G.ln(c, x - 48, 142, x - 50, 158, NV, 14); c.fillStyle = NV;[-66, -18].forEach(d => { c.beginPath(); c.arc(x + d, 178, 13, 0, 7); c.fill(); }); G.seta(c, x + 4, 150, s.w * 7, 0, NV, s.w ? nf(s.w) + ' m/s' : '', { w: 4, off: [20, -14], fs: 16 }); if (s.v && s.w > 0) G.seta(c, x - 88, 176, -60, 0, CR, 'freio', { off: [0, -14] }); if (s.v && !s.run) { const e = s.x - o.d; G.tx(c, 400, 50, s.w > 0 ? 'passou da linha sem parar' : Math.abs(e) < .012 * o.d ? 'parou na linha!' : `parou ${nf(Math.abs(e))} m ${e > 0 ? 'depois' : 'antes'} da linha`, { fs: 22, c: Math.abs(e) < .012 * o.d ? CN : CR }); } }
};
F.des.elevador = {
  h: 420, A: o => (o.f ? -1 : 1) * o.s * o.a, init(s) { s.y = 0; s.w = s.o.f ? s.o.s * 5 : 0; }, step(s, dt) { s.w += this.A(s.o) * dt; s.y += s.w * dt; if (s.t > 2.4 || (s.o.f && s.w * s.o.s <= 0)) s.run = false; },
  draw(c, s) { const o = s.o, a = s.v ? this.A(o) : 0; poco(c, 300, s.y); G.ln(c, 300, 0, 300, 110, NV, 4); c.fillStyle = '#F7F9FD'; c.strokeStyle = NV; c.lineWidth = 4; c.beginPath(); c.roundRect(215, 110, 170, 200, 8); c.fill(); c.stroke(); G.gente(c, 280, 278, 120); c.fillStyle = CN; c.fillRect(234, 278, 92, 24); G.tx(c, 280, 297, s.v ? nf(o.m * (10 + a)) + ' N' : '? N', { c: '#fff', fs: 17, w: 700 }); if (a) G.seta(c, 355, 210 + Math.sign(a) * 25, 0, -Math.sign(a) * 60, CR, 'a', { off: [0, a > 0 ? -8 : 22] }); const vs = o.s > 0 ? 'sobe' : 'desce'; G.seta(c, 480, 210 + o.s * 40, 0, -o.s * 80, NV, '', { w: 5 }); G.tx(c, 505, 205, `${vs}, ${o.f ? 'freando' : 'ganhando velocidade'}`, { a: 'left', fs: 19 }); G.tx(c, 505, 235, `pessoa de ${o.m} kg`, { a: 'left', fs: 17, c: CZ, w: 500 }); if (s.v) G.tx(c, 505, 275, `você disse ${nf(s.v[0])} N`, { a: 'left', fs: 17, c: Math.abs(s.v[0] - o.m * (10 + a)) < .01 * o.m * 10 ? CN : CR }); }
};
F.des.empurrao = {
  h: 300, init(s) { s.x1 = s.x2 = s.v1 = s.v2 = s.xp = s.vp = 0; }, step(s, dt) { const o = s.o; if (s.t < .6) { s.v1 += o.a1 * dt; s.v2 += o.m1 * o.a1 / o.m2 * dt; s.vp += s.v[0] * dt; } s.x1 += s.v1 * dt; s.x2 += s.v2 * dt; s.xp += s.vp * dt; if (s.x1 > 5 || s.x2 > 5 || s.t > 4) s.run = false; },
  draw(c, s) { const o = s.o; dupla(c, s, o.m1, o.m2, o.m1 * o.a1, s.v ? s.xp : undefined); if (s.v && !s.run) G.tx(c, 400, 40, Math.abs(s.xp - s.x2) < .03 * s.x2 ? 'sua previsão andou junto com o verde' : 'sua previsão se separou do verde', { c: Math.abs(s.xp - s.x2) < .03 * s.x2 ? CN : CR, fs: 20 }); }
};
F.des.atwood = {
  h: 440, init(s) { s.d = 0; s.w = 0; }, step(s, dt) { const a = atwA(s.o.m1, s.o.m2); s.w += a * dt; s.d += s.w * dt; if (s.d >= 1) { s.d = 1; s.run = false; } },
  draw(c, s) { const o = s.o; maqAtwood(c, 300, o.m1, o.m2, s.d, atwT(o.m1, o.m2), !!s.v); if (s.v) { G.tx(c, 560, 150, 'na máquina:', { a: 'left', c: CZ, fs: 17 }); G.tx(c, 560, 182, `a = ${nf(atwA(o.m1, o.m2), 2)} m/s²`, { a: 'left' }); G.tx(c, 560, 212, `T = ${nf(atwT(o.m1, o.m2), 2)} N`, { a: 'left' }); G.tx(c, 560, 250, `tempo: ${nf(s.t, 2)} s`, { a: 'left', c: CZ, w: 500 }); } }
};
F.des.projeto = {
  h: 330, init(s) { s.x = 0; s.w = 0; }, step(s, dt) { const o = s.o, L = Math.max(o.h * 1.02, s.v[0]), px = o.m * 10 * o.h / L, ok = o.F >= px * .99; if (ok) s.x += .35 * dt; else s.x += (s.t < .6 ? .12 : -.12) * dt; if (s.x >= .93 || (!ok && s.t > 1.2)) s.run = false; },
  draw(c, s) { const o = s.o, L = s.v ? Math.max(o.h * 1.02, s.v[0]) : o.m * 10 * o.h / o.F, E = Math.min(620 / L, 190 / o.h), q = Math.asin(clamp(o.h / L, 0, 1)), l = L * E, x0 = 90, y0 = 260, X = d => x0 + d * Math.cos(q), Y = d => y0 - d * Math.sin(q); c.fillStyle = '#F3F5FA'; c.strokeStyle = NV; c.lineWidth = 4; c.beginPath(); c.moveTo(x0, y0); c.lineTo(X(l), y0); c.lineTo(X(l), Y(l)); c.closePath(); c.fill(); c.stroke(); G.ln(c, 0, y0, 800, y0, CH, 3); const d = 70 + s.x * Math.max(0, l - 90); G.gente(c, X(d) - 34, Y(d) , 74, CP, 1, 8); c.strokeStyle = NV; c.lineWidth = 4; c.beginPath(); c.arc(X(d) + 10, Y(d) - 16, 15, 0, 7); c.stroke(); G.gente(c, X(d) + 10, Y(d) - 16, 50, CF, 0, 0); G.tx(c, X(l) + 12, (y0 + Y(l)) / 2 + 6, nf(o.h) + ' m', { a: 'left', fs: 16 }); G.tx(c, x0 + l / 2, y0 + 34, s.v ? `rampa de ${nf(s.v[0], 2)} m` : 'comprimento: ?', { fs: 18 }); if (s.v) { const px = o.m * 10 * o.h / L, ok = o.F >= px * .99; G.tx(c, 400, 40, `força necessária: ${nf(px)} N · máxima: ${nf(o.F)} N`, { fs: 20, c: ok ? CN : CR }); if (!s.run) G.tx(c, 400, 70, !ok ? 'força demais: a cadeira não sobe' : px < o.F * .98 ? 'sobe, mas a rampa podia ser menor' : 'sobe, com a menor rampa possível', { fs: 17, c: CZ }); } }
};
F.des.pouso = {
  h: 440, init(s) { s.y = s.o.h; s.w = -s.o.v; }, step(s, dt) { const a = s.v[0] / s.o.m - 10; const w = s.w; s.w += a * dt; s.y += (w + s.w) / 2 * dt; if (s.y <= 0) { s.y = 0; s.run = false; s.fim = Math.abs(s.w); } else if (s.w >= 0) { s.run = false; s.fim = -1; } },
  draw(c, s) { const o = s.o, E = 270 / o.h, y = 355 - s.y * E; G.chao(c, 370); G.ln(c, 180, 355 - o.h * E, 180, 370, CZ, 2); G.tx(c, 168, 250, nf(o.h) + ' m', { a: 'right', c: CZ }); G.drone(c, 400, y, 1); const e = s.v ? s.v[0] : 0, k = 60 / (o.m * 10); if (s.v) G.seta(c, 400, y - 14, 0, -clamp(e * k, 0, 150), CF, nf(e) + ' N', { off: [44, 14] }); G.seta(c, 320, y, 0, 55, CP, nf(o.m * 10) + ' N', { off: [-48, 0], fs: 16 }); if (s.w < -.05) G.seta(c, 500, y - 30, 0, 14 + -s.w * 7, NV, nf(-s.w) + ' m/s', { w: 4, off: [62, 0], fs: 16 }); if (s.v && !s.run) { const bom = s.fim === -1 ? s.y < .03 * o.h : s.fim < .18 * o.v; G.tx(c, 400, 34, bom ? 'pouso suave!' : s.fim === -1 ? `parou no ar, a ${nf(s.y, 2)} m do chão` : `bateu no chão a ${nf(s.fim)} m/s`, { fs: 22, c: bom ? CN : CR }); } }
};
// liga um desafio ao D.ciclo: monta a questão, confere (tolerância relativa) e solta a animação
F.desafio = (sim, d) => {
  const M = F.des[sim]; let me; me = cena($('fg'), { h: M.h, init(s) { if (s.o) M.init(s); }, step: (s, dt) => M.step(s, dt), draw(c, s) { if (s.o) M.draw(c, s); } });
  D.ciclo({
    livros: [d.livro], sortear: d.sort, res: d.res, montar(o) { window._cur = o; window._resp = d.resp; $('dq').innerHTML = d.enun(o).replace(/(\d) (?=\d{3}(?!\d)|[A-Za-zΩ°µ²³\/·]{1,5}<\/b>)/g, '$1\u00a0').replace(/R\$ /g, 'R$\u00a0'); me.s.o = o; me.s.v = null; me.zera(); d.ids.forEach(i => { $(i).value = ''; $(i).style.borderColor = ''; }); },
    conferir(o) { const v = D.ler(d.ids); if (!v) return null; const ok = d.resp(o).map((x, k) => Math.abs(v[k] - x) <= Math.max(1e-9, (d.tol || .01) * Math.abs(x))); D.marcar(d.ids, ok); me.s.v = v; me.go(); return { ok: ok.every(Boolean), exp: d.exp(o) }; }
  }); return me;
};
