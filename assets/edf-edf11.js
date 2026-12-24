// Simulações do volume EDF11 · Voleibol. Usa desafio.js e fisica-w.js (cena, escolha, G, F, nf, clamp, msg).
const POSES = {"parado":[[0,91],[0,79],[0,50],[-9,64],[-8,49],[9,64],[8,49],[-4,26],[-6,2],[4,26],[6,2]],"base":[[13,75],[7,64],[-9,41],[17,52],[31,53],[12,50],[26,49],[8,25],[-6,2],[15,24],[14,2]],"manchete":[[12,76],[6,65],[-9,41],[20,55],[37,47],[19,53],[36,45],[8,25],[-6,2],[15,24],[14,2]],"toque":[[-1,86],[-1,75],[-4,46],[12,83],[8,99],[9,87],[1,101],[6,25],[-6,2],[9,24],[10,2]],"saquebaixo":[[8,88],[5,77],[-2,48],[-11,64],[-25,54],[17,66],[29,60],[8,26],[16,2],[-9,25],[-20,2]],"saquecima":[[1,92],[0,80],[-1,50],[-15,86],[-9,102],[13,92],[17,108],[8,27],[13,2],[-8,26],[-16,2]],"ataque":[[4,89],[1,78],[-4,49],[8,95],[18,110],[14,72],[18,58],[2,28],[-14,16],[-10,28],[-25,20]],"bloqueio":[[0,90],[0,79],[-1,49],[5,96],[10,114],[1,97],[4,115],[0,26],[-3,3],[3,26],[2,4]],"sentado":[[-3,49],[-4,37],[-2,9],[8,42],[14,55],[4,46],[8,59],[20,16],[42,5],[22,10],[46,3]],"dentro":[[0,91],[0,79],[0,50],[-9,64],[-8,49],[15,66],[29,53],[-5,26],[-6,2],[5,26],[6,2]],"fora":[[0,91],[0,79],[0,50],[-16,68],[-17,86],[16,68],[17,86],[-5,26],[-6,2],[5,26],[6,2]],"dois":[[0,91],[0,79],[0,50],[-9,64],[-8,49],[15,76],[18,95],[-5,26],[-6,2],[5,26],[6,2]],"roda":[[0,91],[0,79],[0,50],[-9,64],[-8,49],[13,66],[9,52],[-5,26],[-6,2],[5,26],[6,2]],"conduz":[[0,91],[0,79],[0,50],[-9,64],[-8,49],[12,62],[27,66],[-5,26],[-6,2],[5,26],[6,2]],"equipe":[[0,91],[0,79],[0,50],[-9,64],[-8,49],[17,78],[33,78],[-5,26],[-6,2],[5,26],[6,2]]};
const PISO = '#F6C89A', LIVRE = '#DCEBE0', PELE = ['#E3B18C', '#B57B52', '#8A5638', '#F0C9A8'], g10 = 10, RAD = Math.PI / 180;
// atleta: (x, y) = chão entre os pés, h = altura, pose (ver figedf.py), cor da camisa, inv = virado para a esquerda
function atleta(c, x, y, h, pose = 'parado', cor = CP, pele = 0, inv = false, num = '') {
  const k = h / 100, s = inv ? -1 : 1, P = POSES[pose].map(p => [x + s * p[0] * k, y - p[1] * k]), pl = PELE[pele], md = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const l = (pts, cc, w) => { c.strokeStyle = cc; c.lineWidth = w * k; c.lineCap = c.lineJoin = 'round'; c.setLineDash([]); c.beginPath(); pts.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](p[0], p[1])); c.stroke(); c.lineCap = 'butt'; };
  const [cab, pe, qu, c1, m1, c2, m2, j1, p1, j2, p2] = P; l([pe, c1, m1], pl, 6);
  [[j1, p1], [j2, p2]].forEach(([j, p]) => { l([qu, j, p], pl, 7.5); l([qu, md(qu, j, .6)], NV, 11); l([p, [p[0] + s * 5 * k, p[1]]], NV, 5); });
  l([md(pe, qu, .08), qu], cor, 17); l([pe, c2, m2], pl, 6); l([pe, md(pe, c2, .55)], cor, 8.5);
  c.fillStyle = pl; c.beginPath(); c.arc(cab[0], cab[1], 8.6 * k, 0, 7); c.fill(); c.fillStyle = '#3A2A22'; c.beginPath(); c.arc(cab[0], cab[1], 8.6 * k, Math.PI, 0); c.quadraticCurveTo(cab[0], cab[1] - 5 * k, cab[0] - 8.6 * k, cab[1]); c.fill();
  if (num) G.tx(c, (pe[0] + qu[0]) / 2, (pe[1] + qu[1]) / 2 + 4 * k, num, { fs: 8 * k, c: '#fff' });
}
const bolav = (c, x, y, r = 13) => { c.fillStyle = '#FFD75E'; c.strokeStyle = NV; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.strokeStyle = CP; c.beginPath(); c.moveTo(x - r, y); c.quadraticCurveTo(x, y - r * .7, x + r, y); c.moveTo(x, y - r * .38); c.quadraticCurveTo(x + r * .3, y + r * .4, x - r * .2, y + r); c.stroke(); };
const cxa = (c, x, y, w, h, cor, bo = NV, lw = 3) => { c.fillStyle = cor; c.fillRect(x, y, w, h); if (bo) { c.strokeStyle = bo; c.lineWidth = lw; c.setLineDash([]); c.strokeRect(x, y, w, h); } };
const quadra = (c, x, y, k, a = 3, C = 18, L = 9, cor = PISO) => { cxa(c, x, y, C * k, L * k, cor); if (a) [-a, a].forEach(d => G.ln(c, x + (C / 2 + d) * k, y, x + (C / 2 + d) * k, y + L * k, NV, 2)); G.ln(c, x + C / 2 * k, y - 12, x + C / 2 * k, y + L * k + 12, NV, 7); };
const meia = (c, x, y, k) => { cxa(c, x, y, 9 * k, 9 * k, PISO); G.ln(c, x, y + 3 * k, x + 9 * k, y + 3 * k, NV, 2); G.ln(c, x - 12, y, x + 9 * k + 12, y, NV, 8); };
const redel = (c, x, b, k, h) => { G.ln(c, x, b, x, b - h * k, NV, 3); G.ln(c, x, b - h * k, x, b - (h - 1) * k, NV, 8); G.ln(c, x, b - h * k, x, b - h * k + 5, '#fff', 5); };
const jog = (c, x, y, t, cor = CP, r = 22) => { c.fillStyle = cor; c.strokeStyle = '#fff'; c.lineWidth = 3; c.setLineDash([]); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); G.tx(c, x, y + r * .33, t, { fs: r * .62, c: '#fff' }); };
const traco = (c, pts, cor, w = 3, d = [8, 7]) => { c.strokeStyle = cor; c.lineWidth = w; c.setLineDash(d); c.beginPath(); pts.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](p[0], p[1])); c.stroke(); c.setLineDash([]); };
const ZN = { 4: [1.5, 1.7], 3: [4.5, 1.7], 2: [7.5, 1.7], 5: [1.5, 6], 6: [4.5, 6], 1: [7.5, 6] }, prox = z => z === 1 ? 6 : z - 1;
const suav = t => t * t * (3 - 2 * t);
const placarA = s => ['Acertos', `${s.ac || 0} de ${s.tt || 0}`];
// jogo de julgar com dois botões: responde(ok) atualiza o placar e trava até a próxima
const julga = (s, me, ok, exp) => { if (s.feito) return; s.feito = true; s.tt = (s.tt || 0) + 1; if (ok) s.ac = (s.ac || 0) + 1; me.msg((ok ? 'Certo! ' : 'Ainda não. ') + exp, ok ? 'ok' : 'bad'); };

// ================================================================ Módulo 1
F.toques = el => escolha(el, [
  ['Passe de Ana, levantamento de Rui, ataque de Ana.', 0, 'Três toques, e Ana não tocou duas vezes seguidas.'],
  ['Passe, levantamento, ataque defendido pela própria equipe, que devolve no 4º toque.', 1, 'São quatro toques do mesmo lado.'],
  ['Bloqueio, passe, levantamento e ataque, todos da mesma equipe.', 0, 'O bloqueio não conta: foram três toques.'],
  ['Um jogador defende, a bola sobe torta e ele mesmo manda para o outro lado.', 1, 'Dois toques seguidos do mesmo jogador.'],
  ['A equipe devolve a bola já no primeiro toque.', 0, 'Três é o máximo, não o mínimo.'],
  ['O levantador segura a bola por um instante para escolher o atacante.', 1, 'Condução: a bola tem de ser rebatida.'],
  ['A bola do ataque raspa na fita da rede e cai no campo adversário.', 0, 'A bola pode tocar na rede.'],
  ['Uma jogadora defende com o pé, e a bola sobe para a levantadora.', 0, 'Vale tocar na bola com qualquer parte do corpo.'],
  ['O bloqueador toca na bola e, em seguida, ele mesmo a levanta para um colega.', 0, 'Depois do bloqueio, o mesmo jogador pode tocar de novo.'],
  ['A bola passa por fora da antena e cai na quadra adversária.', 1, 'Ela precisa cruzar entre as antenas.'],
  ['A bola saiu da quadra, mas ainda não caiu; um colega a traz de volta no segundo toque.', 0, 'Bola no ar está em jogo, até na zona livre.']
], ['A jogada continua', 'É falta']);
F.linha = el => cena(el, {
  h: 400, bt: [['den', 'Dentro'], ['fora', 'Fora', 'alt'], ['nova', 'Próxima bola', 'alt']],
  nova(s) { const y = pick([-1, 1]); s.feito = false; s.x = rnd(-13, 13) * 10 + 5; if (Math.abs(s.x) < 20 && Math.random() < .6) s.x = pick([85, 55, 95, -60, 65]); s.y = rnd(150, 260); },
  init(s, me) { me.o.nova(s); }, step(s) { s.run = false; }, ler: s => [placarA(s)],
  on: { den(s, me) { me.o.resp2(s, me, true); }, fora(s, me) { me.o.resp2(s, me, false); }, nova(s, me) { me.msg(''); me.o.nova(s); } },
  resp2(s, me, d) { const certo = s.x - 45 <= 40; julga(s, me, d === certo, certo ? (s.x <= -40 - 45 ? 'A mancha está toda dentro da quadra.' : 'A mancha encosta na linha, e a linha é da quadra.') : 'Há um vão entre a mancha e a linha.'); },
  draw(c, s) { // linha de 5 cm = 80 px (de 360 a 440); mancha com raio de 45 px
    cxa(c, 0, 0, 360, 400, PISO, 0); cxa(c, 360, 0, 80, 400, '#fff', 0); cxa(c, 440, 0, 360, 400, LIVRE, 0); G.ln(c, 360, 0, 360, 400, NV, 2); G.ln(c, 440, 0, 440, 400, NV, 2);
    G.tx(c, 180, 40, 'quadra'); G.tx(c, 400, 40, 'linha'); G.tx(c, 620, 40, 'zona livre'); const X = 400 + s.x;
    c.fillStyle = 'rgba(255,215,94,.4)'; c.strokeStyle = CZ; c.setLineDash([8, 7]); c.lineWidth = 2; c.beginPath(); c.arc(X, s.y, 120, 0, 7); c.fill(); c.stroke(); c.setLineDash([]);
    c.fillStyle = s.feito ? (s.x - 45 <= 40 ? CN : CR) : '#5B4636'; c.beginPath(); c.arc(X, s.y, 45, 0, 7); c.fill(); G.tx(c, X, s.y + 6, 'mancha', { c: '#fff', fs: 13 }); G.tx(c, 790, 388, 'visto de cima, bem de perto', { a: 'right', fs: 13, c: CZ });
  }
});
F.des.fita = {
  h: 330, seg(o) { const { L, W } = o, a = L / 3 / 2; return [[0, 0, L, 0], [L, 0, L, W], [L, W, 0, W], [0, W, 0, 0], [L / 2, 0, L / 2, W], [L / 2 - a, W, L / 2 - a, 0], [L / 2 + a, 0, L / 2 + a, W]]; },
  init(s) { s.q = 0; }, step(s, dt) { const T = 2 * s.o.L + 5 * s.o.W, m = clamp(s.v[0], 0, T * 1.3); s.q = Math.min(m, s.q + T / 3 * dt); if (s.q >= m) s.run = false; },
  draw(c, s) { const { L, W } = s.o, k = 460 / L, x0 = 170, y0 = 40, T = 2 * L + 5 * W; cxa(c, x0, y0, L * k, W * k, PISO, 0); let r = s.v ? s.q : 0;
    this.seg(s.o).forEach(([a, b, d, e]) => { const l = Math.hypot(d - a, e - b), t = clamp(r / l, 0, 1); G.ln(c, x0 + a * k, y0 + b * k, x0 + d * k, y0 + e * k, '#fff', 6); if (t > 0) G.ln(c, x0 + a * k, y0 + b * k, x0 + (a + (d - a) * t) * k, y0 + (b + (e - b) * t) * k, CF, 7); r -= l; });
    G.tx(c, x0 + L * k / 2, 26, `${L} m`); G.tx(c, x0 - 20, y0 + W * k / 2 + 6, `${W} m`, { a: 'right' });
    if (s.v) { const f = s.v[0] - T; G.tx(c, 400, 318, `fita usada: ${nf(Math.min(s.q, T))} m` + (!s.run ? (certo(s.v[0], T) ? ' · fechou certinho!' : f > 0 ? ` · sobram ${nf(f)} m` : ` · faltam ${nf(-f)} m`) : ''), { c: !s.run && certo(s.v[0], T) ? CN : CF }); } }
};

// ================================================================ Módulo 2
F.saque = el => cena(el, {
  h: 400, sel: [['r', 'Altura da rede:', [[2.43, '2,43 m'], [2.24, '2,24 m'], [2, '2,00 m']]]],
  ctl: [['v', 'Velocidade da bola:', 8, 24, .5, 12, 'm/s'], ['q', 'Direção para cima:', -5, 60, 1, 30, '°', 0], ['a', 'Altura da batida:', .8, 3, .1, 2, 'm']], bt: [['go', '▶ Sacar'], ZERA],
  init(s) { s.x = 0; s.y = s.a; s.p = [[0, s.a]]; s.t0 = 0; s.pass = null; },
  step(s, dt, me) { const q = s.q * RAD, x0 = s.x; s.t0 += dt; s.x = s.v * Math.cos(q) * s.t0; s.y = s.a + s.v * Math.sin(q) * s.t0 - g10 * s.t0 * s.t0 / 2; s.p.push([s.x, s.y]);
    if (x0 < 9 && s.x >= 9) { const t = 9 / (s.v * Math.cos(q)); s.pass = s.a + s.v * Math.sin(q) * t - g10 * t * t / 2 - s.r; if (s.pass < .1) { s.run = false; s.x = 9; s.y = s.pass + s.r; me.msg(s.pass > -1 ? 'Ficou na rede. Dirija mais para cima ou bata mais forte.' : 'Passou por baixo da rede: ponto do outro lado.', 'bad'); return; } }
    if (s.y <= .1) { s.run = false; s.y = .1; me.msg(s.x < 9 ? 'Caiu antes da rede. Faltou força.' : s.x <= 18.05 ? `Dentro! Caiu a ${nf(s.x - 9)} m da rede.` : `Fora: passou ${nf(s.x - 18)} m da linha de fundo.`, s.x >= 9 && s.x <= 18.05 ? 'ok' : 'bad'); } },
  ler: s => [['Distância', nf(s.x) + ' m'], ['Tempo no ar', nf(s.t0, 2) + ' s'], ['Folga sobre a rede', s.pass === null ? '–' : nf(s.pass * 100, 0) + ' cm']],
  draw(c, s) { const k = 34, X = v => 55 + v * k, b = 350; G.chao(c, b); cxa(c, X(0), b, 18 * k, 8, PISO, NV, 2); redel(c, X(9), b, k, s.r); atleta(c, X(0) - 8, b, 60, s.a > 1.5 ? 'saquecima' : 'saquebaixo', CF, 1); traco(c, s.p.map(p => [X(p[0]), b - p[1] * k]), CF); bolav(c, X(s.x), b - s.y * k, 9); G.tx(c, X(4.5), 388, '9 m', { fs: 14, c: CZ }); G.tx(c, X(13.5), 388, '9 m', { fs: 14, c: CZ }); G.tx(c, 790, 30, 'sem contar o efeito do ar', { a: 'right', fs: 13, c: CZ }); }
});
F.estrelas = el => cena(el, {
  h: 440, ctl: [['a', 'Até onde a bola sobe:', 4, 25, 1, 12, 'm', 0]], bt: [['go', '▶ Sacar'], ZERA], init(s) { s.y = 1; s.t0 = 0; s.vy = 0; },
  step(s, dt, me) { const h = s.a - 1, ts = Math.sqrt(2 * h / g10), T = ts + Math.sqrt(2 * s.a / g10); s.t0 = Math.min(T, s.t0 + dt); s.y = Math.max(0, s.a - g10 * Math.pow(s.t0 - ts, 2) / 2); s.vy = g10 * Math.abs(s.t0 - ts); if (s.t0 >= T) { s.run = false; me.msg(`Só na descida foram ${nf(T - ts, 1)} s. Ela chegou a ${nf(s.vy * 3.6, 0)} km/h, quase na vertical.`, 'ok'); } },
  ler: s => [['Altura', nf(s.y) + ' m'], ['Tempo', nf(s.t0, 1) + ' s'], ['Velocidade vertical', nf(s.vy * 3.6, 0) + ' km/h']],
  draw(c, s) { const k = 15.4, b = 410, h = s.a - 1, ts = Math.sqrt(2 * h / g10), T = ts + Math.sqrt(2 * s.a / g10), X = t => 130 + t / T * 540; G.chao(c, b); for (let m = 5; m <= 25; m += 5) { G.ln(c, 60, b - m * k, 790, b - m * k, '#E3E8F2', 2); G.tx(c, 50, b - m * k + 6, m + ' m', { fs: 13, c: CZ, a: 'right' }); } redel(c, 400, b, k, 2.43); atleta(c, 120, b, 28, 'saquebaixo', CF, 1); atleta(c, 690, b, 28, 'base', CP, 2, true); const P = []; for (let i = 0; i <= 40; i++) { const t = s.t0 * i / 40; P.push([X(t), b - Math.max(0, s.a - g10 * Math.pow(t - ts, 2) / 2) * k]); } traco(c, P, CF); bolav(c, X(s.t0), b - s.y * k, 9); }
});
F.des.reacao = {
  h: 300, init(s) { s.x = 0; s.tc = 0; }, step(s, dt) { const v = s.o.k / 3.6; s.tc += dt * .45; s.x = Math.min(s.o.d, v * s.tc); if (s.x >= s.o.d) s.run = false; },
  draw(c, s) { const { d, k } = s.o, K = 640 / d, X = v => 80 + v * K, b = 230; G.chao(c, b); redel(c, X(d / 2), b, 32, 2.43); atleta(c, X(0) - 26, b, 74, 'saquecima', CF, 1); atleta(c, X(d) + 24, b, 70, 'manchete', CP, 2, true); G.ln(c, X(0), 262, X(d), 262, CZ, 2); G.tx(c, 400, 288, `${d} m`, { c: CZ }); bolav(c, X(s.x), b - 78 + 40 * s.x / d - 90 * (s.x / d) * (1 - s.x / d), 11);
    if (s.v) { const e = clamp(s.v[1] * k / 3.6, 0, d * 1.08), ok = certo(s.v[1], d * 3.6 / k); bandeira(c, X(e), b, ok ? CN : CR, 'seu tempo'); } G.tx(c, 400, 30, `tempo: ${nf(Math.min(s.tc, d * 3.6 / k), 2)} s`); }
};

// ================================================================ Módulo 3
F.manchete = el => cena(el, {
  h: 420, sel: [['i', 'Como a bola chega:', [[20, 'rasante, do saque'], [55, 'do alto']]]], ctl: [['a', 'Inclinação dos braços:', 0, 60, 1, 45, '°', 0]], bt: [['go', '▶ Receber'], ZERA],
  init(s) { s.f = 0; s.u = 0; s.p = []; s.x = 1.6 * Math.cos(s.i * RAD) * 1.9; s.y = .9 + 1.6 * Math.sin(s.i * RAD) * 1.9; s.t0 = 0; },
  step(s, dt, me) { const i = s.i * RAD, D = 3; if (!s.f) { s.u += dt * 6; const r = Math.max(0, D - s.u); s.x = r * Math.cos(i); s.y = .9 + r * Math.sin(i); if (r <= 0) { s.f = 1; s.p = [[0, .9]]; } return; }
    s.t0 += dt * .8; const o = (180 - 2 * s.a - s.i) * RAD, v = 7.4; s.x = v * Math.cos(o) * s.t0; s.y = .9 + v * Math.sin(o) * s.t0 - g10 * s.t0 * s.t0 / 2; s.p.push([s.x, s.y]);
    const cai = v * Math.sin(o) - g10 * s.t0 < 0; if (cai && s.y <= 1.9 && s.y > 1.6 && s.x > 2.9 && s.x < 4.7) { s.run = false; me.msg('Na mão do levantador! Ele tem todas as opções de ataque.', 'ok'); } else if (s.y <= .1) { s.run = false; me.msg(s.x < 0 ? 'A bola voltou para trás. Incline mais os braços.' : s.x < 2.9 ? 'Subiu, mas ficou longe do levantador. Incline um pouco mais.' : 'Saiu baixa e rápida demais. Incline menos.', 'bad'); } },
  ler: s => [['Direção de saída', nf(180 - 2 * s.a - s.i, 0) + '°'], ['Boa saída', 'perto de 65° a 70°']],
  draw(c, s) { const k = 88, X = v => 260 + v * k, b = 390, Y = v => b - v * k; G.chao(c, b); redel(c, X(5.4), b, k, 2.43); atleta(c, X(0) - 62, b, 165, 'manchete', CP, 1); c.fillStyle = 'rgba(21,128,61,.13)'; c.fillRect(X(2.9), Y(2.1), 1.8 * k, .5 * k); atleta(c, X(3.8), b, 160, 'toque', CF, 0, true); const a = s.a * RAD, w = 46; G.ln(c, X(0) - w * Math.cos(a), Y(.9) + 12 - w * Math.sin(a), X(0) + w * Math.cos(a), Y(.9) + 12 + w * Math.sin(a), '#B57B52', 15); const i = s.i * RAD; if (!s.f) traco(c, [[X(3 * Math.cos(i)), Y(.9 + 3 * Math.sin(i))], [X(0), Y(.9)]], CZ); traco(c, s.p.map(p => [X(p[0]), Y(p[1])]), CN, 4); bolav(c, X(s.x), Y(s.y) - 4, 13); }
});
const FORM = { 2: [[2.4, 6], [6.6, 6]], 3: [[1.6, 6], [4.5, 6.6], [7.4, 6]], 4: [[1.7, 4.3], [7.3, 4.3], [2.8, 7.1], [6.2, 7.1]], 5: [[2.2, 4], [6.8, 4], [1.5, 7], [4.5, 7.2], [7.5, 7]] };
F.cobertura = el => cena(el, {
  h: 560, sel: [['n', 'Quantos recebem:', [[2, '2'], [3, '3'], [4, '4'], [5, '5']]]], muda() { },
  calc(n) { const P = FORM[n], A = P.map(() => 0); let m = 0, T = 0; for (let x = .15; x < 9; x += .3) for (let y = .15; y < 9; y += .3) { let bi = 0, bd = 99; P.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; bi = i; } }); A[bi]++; T++; m = Math.max(m, bd); } return { A: A.map(v => v / T * 81), m }; },
  ler(s) { const r = this.calc(s.n); return [['Área média por pessoa', nf(81 / s.n) + ' m²'], ['Maior área', nf(Math.max(...r.A)) + ' m²'], ['Ponto mais distante', nf(r.m) + ' m']]; },
  draw(c, s) { const k = 54, x = 157, y = 40, P = FORM[s.n], K = ['#CFE0FB', '#CDEBD5', '#FBD9BD', '#E4D5F5', '#F9E7A6']; meia(c, x, y, k); for (let a = 0; a < 9; a += .15) for (let b = 0; b < 9; b += .15) { let bi = 0, bd = 99; P.forEach((p, i) => { const d = Math.hypot(p[0] - a - .075, p[1] - b - .075); if (d < bd) { bd = d; bi = i; } }); c.fillStyle = K[bi]; c.fillRect(x + a * k, y + b * k, .15 * k + 1, .15 * k + 1); } c.strokeStyle = NV; c.lineWidth = 3; c.strokeRect(x, y, 9 * k, 9 * k); G.ln(c, x, y + 3 * k, x + 9 * k, y + 3 * k, NV, 2); G.ln(c, x - 12, y, x + 9 * k + 12, y, NV, 8); P.forEach(p => jog(c, x + p[0] * k, y + p[1] * k, '', CP, 20)); G.tx(c, 400, 24, 'rede', { fs: 14, c: CZ }); }
});
F.des.notas = {
  h: 320, init(s) { s.q = 0; }, step(s, dt) { s.q = Math.min(1, s.q + dt * 1.2); if (s.q >= 1) s.run = false; },
  draw(c, s) { const n = s.o.n, M = Math.max(...n), b = 250; n.forEach((v, i) => { const x = 640 - i * 180, h = v / M * 170 * (s.v ? suav(s.q) : 1); cxa(c, x - 45, b - h, 90, h, ['#8FD0A2', '#BFDDF7', '#F9E7A6', '#F3A4A4'][i]); G.tx(c, x, 282, 'nota ' + (3 - i)); }); G.ln(c, 40, b, 760, b, NV, 4);
    if (s.v && s.q >= 1) { const T = n.reduce((a, d) => a + d), m = (3 * n[0] + 2 * n[1] + n[2]) / T, X = v => 100 + clamp(v, 0, 3.3) * 180, ok = certo(s.v[0], m); G.ln(c, X(s.v[0]), 40, X(s.v[0]), b, CF, 5); G.tx(c, clamp(X(s.v[0]), 100, 700), 30, 'sua média', { c: CF, fs: 15 }); G.ln(c, X(m), 52, X(m), b, CN, 4, [9, 7]); G.tx(c, 400, 314, ok ? 'as duas linhas coincidem' : `linha verde: média certa, ${nf(m, 2)}`, { c: ok ? CN : CR, fs: 15 }); }
    n.forEach((v, i) => { const x = 640 - i * 180, y = b - v / M * 170 * (s.v ? suav(s.q) : 1); cxa(c, x - 44, y - 27, 88, 22, '#fff', 0); G.tx(c, x, y - 11, v + ' passes', { fs: 15 }); }); }
};

// ================================================================ Módulo 4
F.tempo = el => cena(el, {
  h: 420, ctl: [['a', 'Quanto a bola sobe acima das mãos:', .3, 3.5, .1, 2, 'm'], ['e', 'Começar a corrida (0 = junto com o levantamento):', -1, 1.2, .05, 0, 's', 2]], bt: [['go', '▶ Jogar'], ZERA],
  C: 1.1, init(s) { s.u = Math.min(0, s.e) - .15; }, tb: s => 2 * Math.sqrt(2 * s.a / g10),
  step(s, dt, me) { s.u += dt * .7; const T = this.tb(s), t = s.e + this.C; if (s.u >= Math.max(T, t) + .1) { s.run = false; const d = t - T; me.msg(Math.abs(d) <= .1 ? 'Encontro perfeito: bola e atacante no ponto mais alto.' : d < 0 ? `Cedo: você chegou ao alto ${nf(-d, 2)} s antes da bola. Espere mais.` : `Tarde: a bola chegou ${nf(d, 2)} s antes de você. Saia antes ou peça uma bola mais alta.`, Math.abs(d) <= .1 ? 'ok' : 'bad'); } },
  ler(s) { return [['Bola no ar', nf(this.tb(s), 2) + ' s'], ['Corrida e salto', '1,10 s'], ['Você chega ao alto em', nf(s.e + this.C, 2) + ' s']]; },
  draw(c, s) { const b = 390, k = 56, T = this.tb(s), q = clamp(s.u / T, 0, 1), y0 = 2.5; G.chao(c, b); G.ln(c, 660, b, 660, b - 2.43 * k, NV, 3); redel(c, 660, b, k, 2.43); atleta(c, 590, b, 100, 'toque', CN, 0, true);
    const xb = 580 - 170 * q, t = q * T, yb = y0 + Math.sqrt(2 * g10 * s.a) * t - g10 * t * t / 2; const L = []; for (let i = 0; i <= 30; i++) { const z = T * i / 30; L.push([580 - 170 * i / 30, b - (y0 + Math.sqrt(2 * g10 * s.a) * z - g10 * z * z / 2) * k]); } traco(c, L, CZ, 2);
    const p = clamp((s.u - s.e) / this.C, 0, 1.18), co = clamp(p / .75, 0, 1), sa = clamp((p - .75) / .25, 0, 1.7), h = p > .75 ? Math.max(0, .85 * (1 - Math.pow(sa - 1, 2))) : 0; atleta(c, 80 + 318 * co, b - h * k, 104, p <= 0 ? 'base' : p < .75 ? (Math.floor(p * 9) % 2 ? 'saquebaixo' : 'base') : 'ataque', CP, 1); bolav(c, xb, b - yb * k, 12); if (s.e > s.u) G.tx(c, 120, 230, 'espera…', { c: CZ, fs: 16 }); }
});
F.ataque = el => cena(el, {
  h: 400, sel: [['r', 'Altura da rede:', [[2.43, '2,43 m'], [2.24, '2,24 m'], [2, '2,00 m']]]], ctl: [['a', 'Altura do contato:', 2, 3.6, .05, 2.9, 'm', 2], ['q', 'Direção para baixo:', 0, 40, 1, 12, '°', 0]], bt: [['go', '▶ Cortar'], ZERA],
  init(s) { s.x = 0; s.y = s.a; s.t0 = 0; s.p = [[0, s.a]]; s.fo = null; },
  step(s, dt, me) { const v = 18, q = s.q * RAD, x0 = s.x, D = .8; s.t0 += dt * .35; const f = t => s.a - v * Math.sin(q) * t - g10 * t * t / 2; s.x = v * Math.cos(q) * s.t0; s.y = f(s.t0); if (x0 < D && s.x >= D) { s.fo = f(D / (v * Math.cos(q))) - s.r; if (s.fo < .1) { s.run = false; s.x = D; s.y = s.r + s.fo; me.msg('Na rede! Bata menos para baixo ou mais alto.', 'bad'); return; } } s.p.push([s.x, s.y]);
    if (s.y <= .1) { s.run = false; s.y = .1; const d = s.x - D; me.msg(d <= 9.05 ? `Dentro, a ${nf(d)} m da rede.` : `Fora por ${nf(d - 9)} m. Dirija mais para baixo.`, d <= 9.05 ? 'ok' : 'bad'); } },
  ler: s => [['Folga sobre a rede', s.fo === null ? '–' : nf(s.fo * 100, 0) + ' cm'], ['Velocidade', '65 km/h']],
  draw(c, s) { const k = 62, X = v => 150 + v * k, b = 360; G.chao(c, b); cxa(c, X(.8), b, 9 * k, 9, PISO, NV, 2); redel(c, X(.8), b, k, s.r); const h = 1.7 * k, j = Math.max(0, s.a * k - 1.1 * h); atleta(c, X(0) - .18 * h, b - j, h, 'ataque', CP, 1); traco(c, s.p.map(p => [X(p[0]), b - p[1] * k]), CF); bolav(c, X(s.x), b - s.y * k, 10); G.tx(c, X(9.8), 394, 'linha de fundo', { a: 'right', fs: 13, c: CZ }); }
});
F.des.eficiencia = {
  h: 300, init(s) { s.q = 0; }, step(s, dt) { s.q = Math.min(1, s.q + dt * .8); if (s.q >= 1) s.run = false; },
  draw(c, s) { const { t, p, e } = s.o, n = s.v ? Math.round(t * s.q) : 0; for (let i = 0; i < t; i++) G.bola(c, 65 + (i % 15) * 48, 40 + Math.floor(i / 15) * 44, 17, i < n ? (i < p ? '#5DB87A' : i < p + e ? '#E46A6A' : '#CDD4E0') : '#fff'); G.ln(c, 60, 244, 740, 244, '#E3E8F2', 26); if (s.v && s.q >= 1) { const ef = (p - e) / t * 100, X = v => 60 + clamp(v, 0, 100) * 6.8, ok = certo(s.v[0], ef); G.ln(c, 60, 244, X(ef), 244, '#5DB87A', 26); G.ln(c, X(s.v[0]), 222, X(s.v[0]), 266, CF, 7); G.tx(c, 400, 292, ok ? `eficiência: ${nf(ef)}%` : `verde: ${nf(ef)}% · laranja: sua resposta`, { fs: 15, c: ok ? CN : CR }); } else G.tx(c, 400, 292, '0% a 100%', { fs: 14, c: CZ }); }
};

// ================================================================ Módulo 5
F.sombra = el => cena(el, {
  h: 560, sel: [['n', 'Bloqueadores:', [[1, '1'], [2, '2'], [0, 'nenhum']]]], ctl: [['p', 'Atacante (distância da linha lateral):', .5, 8.5, .25, 1.5, 'm', 2], ['b', 'Centro do bloqueio:', .5, 8.5, .1, 1.7, 'm']], muda() { },
  W: 1, luz(s, x, y) { if (!s.n) return true; const t = 1 / (1 + y), xr = s.p + (x - s.p) * t; return Math.abs(xr - s.b) > s.n * this.W / 2; }, // atacante a 1 m da rede; onde a reta cruza a rede
  ler(s) { let a = 0, T = 0; for (let x = .15; x < 9; x += .3) for (let y = .15; y < 9; y += .3) { T++; if (this.luz(s, x, y)) a++; } return [['Quadra aberta', nf(a / T * 100, 0) + '%'], ['Quadra na sombra', nf(100 - a / T * 100, 0) + '%']]; },
  draw(c, s) { const k = 50, x = 175, y = 84; meia(c, x, y, k); for (let a = 0; a < 9; a += .15) for (let b = 0; b < 9; b += .15) if (!this.luz(s, a + .075, b + .075)) { c.fillStyle = 'rgba(14,35,84,.32)'; const X0 = Math.round(x + a * k), Y0 = Math.round(y + b * k); c.fillRect(X0, Y0, Math.round(x + (a + .15) * k) - X0, Math.round(y + (b + .15) * k) - Y0); } G.ln(c, x - 12, y, x + 9 * k + 12, y, NV, 8); if (s.n) G.ln(c, x + Math.max(0, s.b - s.n * this.W / 2) * k, y, x + Math.min(9, s.b + s.n * this.W / 2) * k, y, CP, 18); jog(c, x + s.p * k, y - k, 'A', CF, 20); G.tx(c, x + 9 * k + 20, y + 6, 'rede', { a: 'left', fs: 14, c: CZ }); }
});
F.libero = el => escolha(el, [
  ['Receber o saque de manchete.', 0, 'É a principal tarefa dele.'], ['Bloquear uma cortada.', 1, 'O líbero não bloqueia nem tenta bloquear.'], ['Sacar, num jogo internacional.', 1, 'Pela regra internacional, ele não saca.'],
  ['Defender uma cortada mergulhando.', 0, 'Ele é especialista em defesa.'], ['Entrar no lugar do central, no fundo da quadra.', 0, 'É a troca mais comum.'], ['Entrar e sair várias vezes no mesmo set.', 0, 'As trocas dele não contam como substituição.'],
  ['Cortar uma bola que está toda acima da rede.', 1, 'Ele não pode completar ataque acima da altura da rede.'], ['Levantar de manchete, dentro da zona de ataque, para um colega cortar.', 0, 'De manchete, pode. A limitação é para o toque com os dedos.'], ['Levantar de toque, dentro da zona de ataque, para um colega cortar acima da rede.', 1, 'Ali, o toque do líbero impede o ataque acima da rede.'], ['Usar camisa igual à dos colegas.', 1, 'A cor tem de ser diferente, para todos o reconhecerem.'], ['Jogar na posição 3, na rede.', 1, 'Ele só joga no fundo.']
], ['O líbero pode', 'O líbero não pode']);
F.des.alcance = {
  h: 420, init(s) { s.q = 0; }, step(s, dt) { s.q = Math.min(1, s.q + dt * 2.2); if (s.q >= 1) s.run = false; },
  draw(c, s) { const { a, s: j, r } = s.o, k = 1.2, b = 400, y = v => b - v * k, q = s.v ? Math.sin(s.q * Math.PI / 2) : 0; G.chao(c, b); for (let x = 180; x < 700; x += 20) G.ln(c, x, y(r), x, y(r - 100), '#C3CCDC', 2); for (let i = 1; i < 5; i++) G.ln(c, 180, y(r - i * 20), 700, y(r - i * 20), '#C3CCDC', 2); G.ln(c, 180, y(r), 700, y(r), NV, 6); G.ln(c, 180, b, 180, y(r), NV, 5); G.ln(c, 700, b, 700, y(r), NV, 5); G.tx(c, 170, y(r) + 6, `${r} cm`, { a: 'right', fs: 15 });
    atleta(c, 420, b - j * k * q, a * k / 1.145, 'bloqueio', CP, 1); G.ln(c, 340, y(a + j * q), 520, y(a + j * q), CP, 2, [8, 6]); if (s.v && s.q >= 1) { const x = a + j - r, ok = certo(s.v[0], x); G.ln(c, 540, y(r), 540, y(a + j), CN, 6); G.tx(c, 556, (y(r) + y(a + j)) / 2 + 6, ok ? `${x} cm` : '', { a: 'left', c: CN }); const v = clamp(s.v[0], -90, 90); G.ln(c, 330, y(r + v), 400, y(r + v), CF, 6); G.tx(c, 322, y(r + v) + 5, 'você', { a: 'right', c: CF, fs: 15 }); } }
};

// ================================================================ Módulo 6
const FUN = { '5x1': { 1: 'L', 4: 'O', 2: 'P', 5: 'P', 3: 'C', 6: 'C' }, '4x2': { 1: 'L', 4: 'L', 2: 'P', 5: 'P', 3: 'C', 6: 'C' }, '6x0': { 1: 'A', 2: 'B', 3: 'C', 4: 'D', 5: 'E', 6: 'F' } }, CFU = { L: CF, O: CT, P: CP, C: CN };
const andaZ = (z, q) => { const a = ZN[z], b = ZN[prox(z)]; return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; };
F.rodizio = el => cena(el, {
  h: 560, sel: [['f', 'Sistema:', [['5x1', '5 x 1'], ['4x2', '4 x 2'], ['6x0', '6 x 0']]]], bt: [['go', '↻ Rodar'], ZERA], init(s) { s.g = 0; s.q = 0; s.z = Object.keys(FUN[s.f]).map(z => ({ z: +z, f: FUN[s.f][z] })); }, on: { go(s, me) { if (!s.run) { s.q = 0; me.go(); } } },
  step(s, dt) { s.q = Math.min(1, s.q + dt * 1.6); if (s.q >= 1) { s.z.forEach(p => p.z = prox(p.z)); s.g++; s.q = 0; s.run = false; } },
  ler(s) { const fr = s.z.filter(p => p.z >= 2 && p.z <= 4), L = s.z.filter(p => p.f === 'L' && s.f !== '6x0'), lf = L.filter(p => p.z >= 2 && p.z <= 4).length; return [['Rodízios', s.g], ['Quem saca', s.z.find(p => p.z === 1).f], s.f === '6x0' ? ['Quem levanta (posição 3)', s.z.find(p => p.z === 3).f] : ['Atacantes na rede', fr.length - lf], s.f === '6x0' ? ['Na rede', fr.map(p => p.f).join(', ')] : ['Levantador', lf ? 'na frente' : 'no fundo']]; },
  draw(c, s) { const k = 52, x = 166, y = 44; meia(c, x, y, k); G.tx(c, 400, 26, 'rede', { fs: 14, c: CZ }); Object.entries(ZN).forEach(([z, p]) => G.tx(c, x + p[0] * k + 44, y + p[1] * k - 28, z, { fs: 15, c: '#A8703C' })); s.z.forEach(p => { const v = andaZ(p.z, suav(s.q)); jog(c, x + v[0] * k, y + v[1] * k, p.f, s.f === '6x0' ? CP : CFU[p.f], 30); }); G.tx(c, 400, 546, s.f === '6x0' ? 'todos jogam em todas as funções' : 'L levantador · P ponteiro · C central' + (s.f === '5x1' ? ' · O oposto' : ''), { fs: 14, c: CZ }); }
});
const PARES = [[4, 5, 1], [3, 6, 1], [2, 1, 1], [4, 3, 0], [3, 2, 0], [5, 6, 0], [6, 1, 0]]; // eixo 1: o 1º mais perto da rede; eixo 0: o 1º mais à esquerda
F.posicoes = el => cena(el, {
  h: 560, bt: [['ok', 'Está certa'], ['fal', 'Há falta', 'alt'], ['nova', 'Próxima', 'alt']],
  nova(s) { s.feito = false; const ruim = Math.random() < .5; for (let t = 0; t < 400; t++) { const P = {}; Object.entries(ZN).forEach(([z, p]) => P[z] = [clamp(p[0] + (Math.random() - .5) * 2.6, .5, 8.5), clamp(p[1] + (Math.random() - .5) * 4.4, .6, 8.4)]); const m = PARES.map(([a, b, e]) => P[b][e] - P[a][e]); if (m.some(v => Math.abs(v) < .55)) continue; if (Object.keys(P).some(a => Object.keys(P).some(b => a < b && Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]) < 1.1))) continue; const f = m.filter(v => v < 0).length; if (f === (ruim ? 1 : 0)) { s.P = P; s.f = ruim ? PARES[m.findIndex(v => v < 0)] : null; return; } } s.P = ZN; s.f = null; },
  init(s, me) { me.o.nova(s); }, step(s) { s.run = false; }, ler: s => [placarA(s)],
  on: { ok(s, me) { me.o.r(s, me, true); }, fal(s, me) { me.o.r(s, me, false); }, nova(s, me) { me.msg(''); me.o.nova(s); } },
  r(s, me, d) { julga(s, me, d === !s.f, s.f ? (s.f[2] ? `O ${s.f[0]} deveria estar mais perto da rede que o ${s.f[1]}.` : `O ${s.f[0]} deveria estar à esquerda do ${s.f[1]}.`) : 'Todos os pares respeitam a ordem.'); },
  draw(c, s) { const k = 54, x = 157, y = 44; meia(c, x, y, k); G.tx(c, 400, 26, 'rede', { fs: 14, c: CZ }); if (s.feito && s.f) { const [a, b] = s.f; G.ln(c, x + s.P[a][0] * k, y + s.P[a][1] * k, x + s.P[b][0] * k, y + s.P[b][1] * k, CR, 5, [9, 7]); } Object.entries(s.P).forEach(([z, p]) => jog(c, x + p[0] * k, y + p[1] * k, z, s.feito && s.f && (s.f[0] == z || s.f[1] == z) ? CR : CP, 25)); }
});
F.des.gira = {
  h: 470, init(s) { s.g = 0; s.q = 0; }, step(s, dt) { s.q += dt * 1.9; if (s.q >= 1) { s.q = 0; s.g++; if (s.g >= s.o.n) s.run = false; } },
  draw(c, s) { const k = 42, x = 211, y = 40; meia(c, x, y, k); let z = s.o.z; for (let i = 0; i < s.g; i++) z = prox(z); const fz = z; Object.entries(ZN).forEach(([w, p]) => { let v = p, n = +w; if (s.run) v = andaZ(n, suav(s.q)); jog(c, x + v[0] * k, y + v[1] * k, '', n === fz ? CF : '#9DB4DE', n === fz ? 24 : 17); }); Object.entries(ZN).forEach(([w, p]) => G.tx(c, x + p[0] * k + 36, y + p[1] * k - 20, w, { fs: 15 })); G.tx(c, 400, 26, 'rede', { fs: 14, c: CZ }); G.tx(c, 400, 456, `rodízios: ${s.g} de ${s.o.n}`, { fs: 15 });
    if (s.v && ZN[s.v[0]]) { const p = ZN[s.v[0]]; c.strokeStyle = !s.run && s.v[0] === fz ? CN : CR; c.lineWidth = 6; c.beginPath(); c.arc(x + p[0] * k, y + p[1] * k, 32, 0, 7); c.stroke(); } }
};

// ================================================================ Módulo 7
F.placar = el => cena(el, {
  h: 330, bt: [['a', 'Ponto da A'], ['b', 'Ponto da B'], ['v5', 'A: mais 5', 'alt'], ['w5', 'B: mais 5', 'alt'], ZERA],
  init(s) { s.a = s.b = 0; s.S = []; s.fim = false; s.T = [0, 0]; }, step(s) { s.run = false; },
  meta: s => s.S.length === 4 ? 15 : 25, sets: s => [s.S.filter(x => x[0] > x[1]).length, s.S.filter(x => x[1] > x[0]).length],
  pt(s, me, w, n) { for (let i = 0; i < n && !s.fim; i++) { const M = this.meta(s); s[w ? 'b' : 'a']++; s.T[w]++; const hi = Math.max(s.a, s.b), d = Math.abs(s.a - s.b); let t = '', cl = 'info';
      if (hi >= M && d >= 2) { s.S.push([s.a, s.b]); s.a = s.b = 0; const q = this.sets(s); if (Math.max(...q) === 3) { s.fim = true; t = `Fim de jogo: ${q[0] > q[1] ? 'A' : 'B'} venceu por 3 a ${Math.min(...q)}. Pontos no total: A ${s.T[0]}, B ${s.T[1]}.`; cl = 'ok'; } else t = s.S.length === 4 ? 'Quinto set: vai até 15, com 2 de diferença.' : 'Fim do set. As equipes trocam de lado.'; me.msg(t, cl); return; }
      if (hi >= M) t = `${hi} a ${Math.min(s.a, s.b)}: ainda falta a diferença de 2.`; else if (hi === M - 1 && d >= 1) t = 'Falta um ponto para fechar o set.'; else if (M === 15 && hi === 8 && s[w ? 'b' : 'a'] === 8 && s[w ? 'a' : 'b'] < 8) t = 'Alguém chegou a 8 no quinto set: troca de lado.'; me.msg(t, cl); } },
  on: { a(s, me) { me.o.pt(s, me, 0, 1); }, b(s, me) { me.o.pt(s, me, 1, 1); }, v5(s, me) { me.o.pt(s, me, 0, 5); }, w5(s, me) { me.o.pt(s, me, 1, 5); } },
  ler(s) { const q = this.sets(s); return [['Sets', `${q[0]} a ${q[1]}`], ['Set atual', s.fim ? 'fim' : `${s.S.length + 1}º, até ${this.meta(s)}`], ['Pontos no jogo', `${s.T[0]} a ${s.T[1]}`]]; },
  draw(c, s) { [['A', s.a, 60, CP], ['B', s.b, 430, CF]].forEach(([n, v, x, cor]) => { c.fillStyle = cor; c.beginPath(); c.roundRect(x, 20, 310, 190, 18); c.fill(); G.tx(c, x + 155, 62, 'Equipe ' + n, { c: '#fff', fs: 18 }); G.tx(c, x + 155, 180, v, { c: '#fff', fs: 72 }); }); for (let i = 0; i < 5; i++) { const x = 60 + i * 138, r = s.S[i]; cxa(c, x, 236, 126, 64, r ? '#EEF3FF' : '#fff', '#C3CCDC', 2); G.tx(c, x + 63, 278, r ? `${r[0]} x ${r[1]}` : `${i + 1}º set`, { fs: 17, c: r ? (r[0] > r[1] ? CP : CF) : CZ }); } }
});
F.sinais = (el, p) => escolha(el, p.svgs.map((g, i) => [g, i, ['O braço aponta para o chão da quadra.', 'Os antebraços sobem, com as mãos abertas.', 'Dois dedos erguidos.', 'O antebraço sobe devagar, com a palma para cima.', 'O dedo desenha círculos.', 'O braço se estende para o lado de quem vai sacar.'][i]]), ['Bola dentro', 'Bola fora', 'Dois toques', 'Condução', 'Falta de rodízio', 'Ponto e saque desta equipe']);
F.des.sumula = {
  h: 320, init(s) { s.g = 0; s.w = 0; }, step(s, dt) { s.w += dt; if (s.w > .45) { s.w = 0; s.g++; if (s.g >= s.o.q.length) s.run = false; } },
  draw(c, s) { const q = [...s.o.q], u = q.slice(0, s.g), a = s.o.a + u.filter(x => x === 'A').length, b = s.o.b + u.filter(x => x === 'B').length, w = 700 / q.length; [['A', a, 60, CP, 0], ['B', b, 430, CF, 1]].forEach(([n, v, x, cor, i]) => { c.fillStyle = cor; c.beginPath(); c.roundRect(x, 16, 310, 150, 16); c.fill(); G.tx(c, x + 155, 50, 'Equipe ' + n, { c: '#fff', fs: 16 }); G.tx(c, x + 155, 142, v, { c: '#fff', fs: 56 }); if (s.v && !s.run) { const ok = s.v[i] === v; G.tx(c, x + 155, 304, `você anotou ${nf(s.v[i])}`, { fs: 16, c: ok ? CN : CR }); } }); q.forEach((x, i) => jog(c, 50 + w * (i + .5), 222, x, i < s.g || !s.v ? (x === 'A' ? CP : CF) : '#C3CCDC', 26)); }
};

// ================================================================ Módulo 8
const MOD = { q: { C: 18, L: 9, a: 3, n: 6, r: 2.43, t: 'quadra', P: [[1.5, 7.3], [4.5, 7.3], [7.5, 7.3], [1.5, 3], [4.5, 3], [7.5, 3]] }, p: { C: 16, L: 8, a: 0, n: 2, r: 2.43, t: 'praia', P: [[2.2, 4], [5.8, 4]] }, s: { C: 10, L: 6, a: 2, n: 6, r: 1.15, t: 'sentado', P: [[1, 1.1], [3, 1.1], [5, 1.1], [1, 3.7], [3, 3.7], [5, 3.7]] } };
F.comparar = el => cena(el, {
  h: 560, sel: [['m', 'Modalidade:', [['q', 'Quadra'], ['p', 'Praia'], ['s', 'Sentado']]]], muda() { }, ler(s) { const m = MOD[s.m]; return [['Quadra', `${m.C} m por ${m.L} m`], ['Área por jogador', nf(m.C / 2 * m.L / m.n) + ' m²'], ['Rede (masculino)', nf(m.r, 2) + ' m']]; },
  draw(c, s) { const m = MOD[s.m], k = 38, x = 400 - m.C * k / 2, y = 190 - m.L * k / 2; cxa(c, 0, 0, 800, 376, s.m === 'p' ? '#FBF0CF' : LIVRE, 0); traco(c, [[58, 19], [742, 19], [742, 361], [58, 361], [58, 19]], CZ, 2); quadra(c, x, y, k, m.a, m.C, m.L, s.m === 'p' ? '#F0D58E' : PISO); m.P.forEach(p => { const px = m.C / 2 - p[1] * (s.m === 'q' ? 1 : 1), py = p[0]; jog(c, x + px * k, y + py * k, '', CP, 14); jog(c, x + (m.C - px) * k, y + (m.L - py) * k, '', CF, 14); });
    const b = 548, K = 62; G.ln(c, 0, b, 800, b, CH, 4); redel(c, 400, b, K, m.r); G.ln(c, 400, b - (m.r - 1) * K, 400, b, NV, 3); const ps = s.m === 's' ? 'sentado' : 'parado', h = 1.75 * K; atleta(c, 300, b - 2, h, ps, CP, 1); atleta(c, 500, b - 2, h, ps, CF, 2, true); G.tx(c, 420, b - m.r * K + 8, nf(m.r, 2) + ' m', { a: 'left', fs: 14 }); G.tx(c, 20, 400, 'tracejado: quadra comum', { a: 'left', fs: 13, c: CZ }); }
});
// todos contra todos (método do círculo): rodadas de pares
const rodadas = n => { const t = [...Array(n).keys()]; if (n % 2) t.push(-1); const N = t.length, R = []; for (let r = 0; r < N - 1; r++) { const j = []; for (let i = 0; i < N / 2; i++) if (t[i] >= 0 && t[N - 1 - i] >= 0) j.push([t[i], t[N - 1 - i]]); R.push(j); t.splice(1, 0, t.pop()); } return R; };
const COR10 = ['#2457D6', '#F7821F', '#15803D', '#DC2626', '#7A4BB5', '#0E9AA7', '#B45309', '#BE185D', '#4B5B7C', '#65A30D'];
F.torneio = el => cena(el, {
  h: 520, ctl: [['n', 'Equipes:', 3, 10, 1, 6, '', 0], ['q', 'Quadras:', 1, 4, 1, 2, '', 0], ['m', 'Minutos por jogo:', 10, 60, 5, 20, 'min', 0]], muda() { },
  hor(s) { return rodadas(s.n).reduce((a, r) => a + Math.ceil(r.length / s.q), 0); }, // rodada só começa quando a anterior acaba
  ler(s) { const j = s.n * (s.n - 1) / 2, h = this.hor(s) * s.m; return [['Jogos', j], ['Rodadas', rodadas(s.n).length], ['Duração', h >= 60 ? `${Math.floor(h / 60)} h ${h % 60 ? h % 60 + ' min' : ''}` : h + ' min']]; },
  draw(c, s) { const R = rodadas(s.n), H = Math.min(52, 470 / R.length); G.tx(c, 20, 26, 'Tabela de jogos', { a: 'left', fs: 16 }); R.forEach((r, i) => { const y = 44 + i * H; G.tx(c, 20, y + H / 2 + 6, `${i + 1}ª rodada`, { a: 'left', fs: 13, c: CZ }); r.forEach(([a, b], j) => { const x = 165 + j * 126; [[a, x], [b, x + 62]].forEach(([t, X]) => { c.fillStyle = COR10[t]; c.beginPath(); c.roundRect(X, y + 4, 40, H - 9, 7); c.fill(); G.tx(c, X + 20, y + H / 2 + 6, 'ABCDEFGHIJ'[t], { c: '#fff', fs: 14 }); }); G.tx(c, x + 51, y + H / 2 + 5, 'x', { fs: 12, c: CZ }); }); }); }
});
F.salto = el => cena(el, {
  h: 420, ctl: [['d', 'Tempo no ar:', .3, .9, .02, .5, 's', 2]], bt: [['go', '▶ Saltar'], ZERA], init(s) { s.t0 = 0; s.mx = 0; }, step(s, dt, me) { s.t0 = Math.min(s.d, s.t0 + dt * .5); s.mx = Math.max(s.mx, this.alt(s)); if (s.t0 >= s.d) { s.run = false; me.msg(`Altura: 1,25 · ${nf(s.d, 2)}² = ${nf(125 * s.d * s.d, 0)} cm.`, 'ok'); } }, alt: s => Math.max(0, 5 * s.t0 * (s.d - s.t0)),
  ler(s) { return [['Tempo', nf(s.t0, 2) + ' s'], ['Altura agora', nf(this.alt(s) * 100, 0) + ' cm'], ['Altura do salto', nf(125 * s.d * s.d, 0) + ' cm']]; },
  draw(c, s) { const b = 385, k = 150, h = this.alt(s), M = 1.25 * s.d * s.d; G.chao(c, b); for (let v = 0; v <= 1.01; v += .2) { G.ln(c, 90, b - v * k, 400, b - v * k, '#E3E8F2', 2); G.tx(c, 80, b - v * k + (v ? 5 : -2), nf(v * 100, 0) + ' cm', { a: 'right', fs: 13, c: CZ }); } G.ln(c, 110, b - M * k, 390, b - M * k, CN, 3, [9, 7]); atleta(c, 250, b - h * k, 200, h > .02 ? 'bloqueio' : 'parado', CT, 1); const x0 = 470, w = 290, y0 = 340, P = []; G.ln(c, x0, 80, x0, y0, NV, 3); G.ln(c, x0, y0, x0 + w, y0, NV, 3); for (let i = 0; i <= 40; i++) { const t = s.t0 * i / 40; P.push([x0 + t / .9 * w, y0 - 5 * t * (s.d - t) / 1.05 * 240]); } traco(c, P, CF, 4, []); G.tx(c, x0 + 8, 72, 'altura', { a: 'left', fs: 14 }); G.tx(c, x0 + w, y0 + 26, 'tempo', { a: 'right', fs: 14 }); }
});
F.des.agenda = {
  h: 380, init(s) { s.g = 0; s.w = 0; }, step(s, dt) { const J = s.o.n * (s.o.n - 1) / 2; s.w += dt; if (s.w > 2.4 / (J / s.o.q)) { s.w = 0; s.g = Math.min(J, s.g + s.o.q); if (s.g >= J) s.run = false; } },
  draw(c, s) { const { n, q, m } = s.o, J = n * (n - 1) / 2, H = J / q, w = 680 / H, h = Math.min(56, 230 / q); for (let i = 0; i < q; i++) { G.tx(c, 88, 40 + i * (h + 10) + h / 2 + 6, `Q${i + 1}`, { a: 'right', fs: 15 }); for (let j = 0; j < H; j++) { const on = s.v && j * q + i < s.g; cxa(c, 100 + j * w, 40 + i * (h + 10), w - 4, h, on ? '#FBD9BD' : '#fff', '#C3CCDC', 2); if (on && w > 34) G.tx(c, 100 + (j + .5) * w - 2, 40 + i * (h + 10) + h / 2 + 5, j * q + i + 1, { fs: 12 }); } }
    const y = 60 + q * (h + 10); G.tx(c, 100, y + 6, '0', { fs: 14, a: 'left', c: CZ }); if (s.v) { G.tx(c, 780, y + 6, `${nf(Math.min(s.g / q, H) * m, 0)} min`, { a: 'right', fs: 15 }); if (!s.run) { const a = certo(s.v[0], J), b = certo(s.v[1], H * m); G.tx(c, 400, y + 44, `${J} jogos em ${nf(H * m, 0)} min`, { fs: 18, c: a && b ? CN : CR }); } } }
};
