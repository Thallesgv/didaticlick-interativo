// EDF01 · Brincadeiras Populares: simulações próprias e desafios
const pipaD = (c, x, y, k = 1, cor = CF) => { c.fillStyle = cor; c.strokeStyle = NV; c.lineWidth = 2.5; c.setLineDash([]); c.beginPath(); c.moveTo(x, y - 34 * k); c.lineTo(x + 24 * k, y - 6 * k); c.lineTo(x, y + 30 * k); c.lineTo(x - 24 * k, y - 6 * k); c.closePath(); c.fill(); c.stroke(); G.ln(c, x, y - 34 * k, x, y + 30 * k, NV, 2); G.ln(c, x - 24 * k, y - 6 * k, x + 24 * k, y - 6 * k, NV, 2); c.strokeStyle = CP; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + 30 * k); c.quadraticCurveTo(x - 14 * k, y + 48 * k, x, y + 62 * k); c.quadraticCurveTo(x + 12 * k, y + 76 * k, x, y + 90 * k); c.stroke(); };
const correPose = t => Math.floor(t * 7) % 2 ? 'corre' : 'corre2';
F.perseguicao = el => cena(el, {
  on: REGO,
  h: 330, ctl: [['p', 'Pegador:', 2, 8, .5, 5, 'm/s'], ['f', 'Fugitivo:', 2, 8, .5, 4, 'm/s'], ['v', 'Vantagem:', 1, 12, 1, 6, 'm', 0]], bt: [['go', '▶ Correr'], ZERA],
  init(s) { s.a = 0; s.b = s.v; s.t0 = 0; }, step(s, dt, me) { s.t0 += dt; s.a = s.p * s.t0; s.b = s.v + s.f * s.t0; if (s.a >= s.b) { s.run = false; s.a = s.b; me.msg(`Pegou em ${nf(s.t0, 1)} s, a ${nf(32 - s.b, 1)} m do pique.`, 'bad'); } else if (s.b >= 32) { s.run = false; s.b = 32; me.msg(`Salvo! Chegou ao pique com ${nf(s.b - s.a, 1)} m de folga.`, 'ok'); } },
  ler: s => [['Tempo', nf(s.t0, 1) + ' s'], ['Distância entre eles', nf(s.b - s.a, 1) + ' m'], ['Diferença de velocidade', nf(s.p - s.f, 1) + ' m/s']],
  draw(c, s) { const X = m => 50 + m * 21.5, b = 250; G.chao(c, b); G.ln(c, X(32), 90, X(32), b, CN, 9); G.tx(c, X(32), 76, 'pique', { c: CN, fs: 19 }); atleta(c, X(s.a), b, 105, s.t0 ? correPose(s.t0) : 'largada', CF, 1); atleta(c, X(s.b), b, 105, s.t0 && s.b < 32 ? correPose(s.t0 + .07) : 'corre2', CP, 0); for (let m = 0; m <= 32; m += 8) G.tx(c, X(m), 300, m + ' m', { fs: 14, c: CZ }); }
});
F.amarelinha = el => cena(el, {
  h: 330, sel: [['a', 'Piso:', [[3.2, 'cimento áspero'], [2, 'piso liso']]]], ctl: [['v', 'Força:', 1, 6, .1, 3, 'm/s']], bt: [['go', '▶ Lançar'], ['nova', 'Outra casa', 'alt']],
  init(s) { s.x = 0; s.u = s.v; s.n = s.n || 4; }, on: { ...REGO, nova(s, me) { s.n = 1 + (s.n * 3 + 1) % 9; me.zera(); } },
  step(s, dt, me) { s.u -= s.a * dt; if (s.u <= 0) { s.run = false; const k = Math.floor(s.x / .4 - 1) + 1; const ok = k === s.n; me.msg(ok ? `Parou na casa ${s.n}!` : k < s.n ? 'Parou antes. Ponha mais força.' : 'Passou da casa. Alivie um pouco.', ok ? 'ok' : 'bad'); if (ok) s.n = 1 + (s.n * 3 + 1) % 9; return; } s.x += s.u * dt; },
  ler: s => [['Casa da vez', s.n], ['Distância', nf(s.x, 2) + ' m'], ['Da linha até a casa', nf(s.n * .4, 1) + ' a ' + nf((s.n + 1) * .4, 1) + ' m']],
  draw(c, s) { const k = 172, X = m => 40 + m * k; for (let i = 1; i <= 9; i++) { cxa(c, X(i * .4), 120, .4 * k, 90, i === s.n ? '#FFD75E' : i % 2 ? '#FFF3E6' : '#E8EEFC', NV, 2.5); G.tx(c, X(i * .4 + .2), 150, i, { fs: 20 }); } G.ln(c, X(0), 100, X(0), 230, CF, 5); G.tx(c, X(0) + 4, 262, 'linha', { fs: 14, c: CF }); G.tx(c, 400, 60, `Faça a pedrinha parar na casa ${s.n}`, { fs: 20 }); G.bola(c, Math.min(792, X(s.x)), 188, 11, CR); G.tx(c, 400, 310, 'amarelinha em linha reta, para treinar a força', { fs: 14, c: CZ }); }
});
F.gude = el => cena(el, {
  on: REGO,
  h: 440, ctl: [['q', 'Direção:', -12, 12, .5, 0, '°'], ['v', 'Força:', 1, 10, .5, 6, '']], bt: [['go', '▶ Disparar'], ZERA],
  init(s) { s.B = [[650, 220, 0, 0]]; [[0, 0], [27, 0], [-27, 0], [13.5, 23.4], [-13.5, 23.4], [13.5, -23.4], [-13.5, -23.4]].forEach(p => s.B.push([300 + p[0], 220 + p[1], 0, 0])); s.ini = 0; },
  step(s, dt, me) { const B = s.B; if (!s.ini) { s.ini = 1; const a = (180 + s.q) * RAD; B[0][2] = Math.cos(a) * s.v * 130; B[0][3] = Math.sin(a) * s.v * 130; } for (let n = 0; n < 4; n++) { const d = dt / 4; B.forEach(b => { b[0] += b[2] * d; b[1] += b[3] * d; const v = Math.hypot(b[2], b[3]), w = Math.max(0, v - 260 * d); if (v) { b[2] *= w / v; b[3] *= w / v; } }); for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const p = B[i], r = B[j], dx = r[0] - p[0], dy = r[1] - p[1], z = Math.hypot(dx, dy); if (z < 26 && z > 0) { const nx = dx / z, ny = dy / z, u = (p[2] - r[2]) * nx + (p[3] - r[3]) * ny, f = (26 - z) / 2; p[0] -= nx * f; p[1] -= ny * f; r[0] += nx * f; r[1] += ny * f; if (u > 0) { const I = u * .95; p[2] -= I * nx; p[3] -= I * ny; r[2] += I * nx; r[3] += I * ny; } } } }
    if (B.every(b => Math.hypot(b[2], b[3]) < 2)) { s.run = false; const f = this.fora(s); me.msg(f ? `${f} ${f > 1 ? 'bolinhas saíram' : 'bolinha saiu'} do círculo!` : 'Nenhuma saiu. Mude a mira ou a força.', f ? 'ok' : 'info'); } },
  fora: s => s.B.slice(1).filter(b => Math.hypot(b[0] - 300, b[1] - 220) > 190).length,
  ler(s) { return [['Fora do círculo', this.fora(s) + ' de 7'], ['Restam', 7 - this.fora(s)]]; },
  draw(c, s) { c.fillStyle = '#F6E3C5'; c.strokeStyle = NV; c.lineWidth = 4; c.setLineDash([]); c.beginPath(); c.arc(300, 220, 190, 0, 7); c.fill(); c.stroke(); if (!s.ini) { const a = (180 + s.q) * RAD; traco(c, [[650, 220], [650 + Math.cos(a) * 210, 220 + Math.sin(a) * 210]], CF); } s.B.forEach((b, i) => G.bola(c, b[0], b[1], 13, i ? [CR, CN, CP, CF, CT, '#FFD75E', TL][i - 1] : NV)); G.tx(c, 650, 270, 'a sua', { fs: 15 }); }
});
F.calc.marias = {
  h: 360, ctl: [['h', 'Altura do lançamento:', 5, 150, 5, 20, 'cm', 0]],
  ler: s => { const t = 2 * Math.sqrt(2 * s.h / 100 / g10); return [['Tempo no ar', nf(t, 2) + ' s'], ['Velocidade na volta', nf(Math.sqrt(2 * g10 * s.h / 100), 1) + ' m/s']]; },
  nota: s => { const t = 2 * Math.sqrt(2 * s.h / 100 / g10); return [t < .35 ? 'Pouco tempo: dá para agarrar de novo e quase mais nada.' : t < .65 ? 'Bom para recolher uma ou duas peças perto.' : t < .95 ? 'Dá para recolher várias, se você já souber onde estão.' : 'Sobra tempo, mas a peça volta rápida e pode cair longe da mão.', 'info']; },
  draw(c, s) { const b = 320, k = 1.75, x = 400; G.chao(c, b); G.ln(c, x + 90, b - 20, x + 90, b - 20 - s.h * k, CF, 4, [8, 6]); G.tx(c, x + 104, b - 14 - s.h * k / 2, s.h + ' cm', { a: 'left', c: '#C2560C', fs: 18 }); G.bola(c, x, b - 26 - s.h * k, 13, CF); [-60, -30, 30, 60].forEach(d => G.bola(c, x + d - 130, b - 12, 11, CP)); G.ln(c, x - 26, b - 12, x + 26, b - 12, '#B57B52', 14); G.tx(c, 270, b - 40, 'peças no chão', { fs: 14, c: CZ }); }
};
F.calc.pipa = {
  h: 440, ctl: [['L', 'Linha:', 10, 100, 5, 60, 'm', 0], ['q', 'Ângulo com o chão:', 15, 75, 5, 45, '°', 0]],
  ler: s => [['Altura', nf(s.L * Math.sin(s.q * RAD), 1) + ' m'], ['Distância no chão', nf(s.L * Math.cos(s.q * RAD), 1) + ' m'], ['Fator', nf(Math.sin(s.q * RAD), 2)]],
  nota: s => [s.q < 30 ? 'Ângulo pequeno: a pipa vai longe e fica baixa.' : s.q > 60 ? 'Quase em cima de você. Um vento bom consegue isso.' : 'Boa posição de voo. A conta supõe a linha bem esticada.', 'info'],
  draw(c, s) { const k = 3.9, x0 = 70, b = 410, X = m => x0 + m * k * 1.5, Y = m => b - m * k * .95; G.chao(c, b); const px = X(s.L * Math.cos(s.q * RAD)), py = Y(s.L * Math.sin(s.q * RAD)); for (let m = 20; m <= 100; m += 20) { G.ln(c, 50, Y(m), 790, Y(m), '#E3E8F2', 2); G.tx(c, 788, Y(m) - 5, m + ' m', { a: 'right', fs: 13, c: CZ }); } G.ln(c, 740, b, 740, Y(9), CZ, 6); G.ln(c, 700, Y(9), 790, Y(9), CZ, 3); G.tx(c, 735, Y(9) - 9, 'fios: 9 m', { fs: 13, c: CZ, a: 'right' }); G.ln(c, x0, b - 26, px, py, NV, 2); traco(c, [[px, py], [px, b]], CF); atleta(c, x0 - 12, b, 44, 'conduz', CP, 1); pipaD(c, px, py, .55); }
};
F.piao = el => cena(el, {
  on: REGO,
  h: 380, sel: [['a', 'Piso:', [[1.6, 'liso'], [3.2, 'áspero']]]], ctl: [['v', 'Força da puxada:', 5, 30, 1, 18, 'voltas/s', 0]], bt: [['go', '▶ Lançar'], ZERA],
  init(s) { s.w = s.v; s.g = 0; s.pr = 0; s.inc = .05; s.t0 = 0; }, step(s, dt, me) { s.t0 += dt; s.w = Math.max(0, s.w - s.a * dt); s.g += s.w * dt; s.pr += dt * 2.2 * Math.min(6, 18 / (s.w + 1)); if (s.w < 6) s.inc += dt * .055 * (7 - s.w) * (1 + s.inc * 5); if (s.inc >= 1.15) { s.inc = 1.15; s.run = false; me.msg(`Ficou ${nf(s.t0, 1)} s em pé.`, 'ok'); } },
  ler: s => [['Giro', nf(s.w, 1) + ' voltas/s'], ['Tempo', nf(s.t0, 1) + ' s'], ['Inclinação', nf(s.inc / RAD, 0) + '°']],
  draw(c, s) { const x = 400, b = 330, a = s.inc >= 1.15 ? 1.15 : s.inc * Math.cos(s.pr); G.chao(c, b); c.save(); c.translate(x, b); c.rotate(a); c.fillStyle = CF; c.strokeStyle = NV; c.lineWidth = 4; c.setLineDash([]); c.beginPath(); c.moveTo(0, 0); c.lineTo(-80, -140); c.quadraticCurveTo(0, -205, 80, -140); c.closePath(); c.fill(); c.stroke(); c.save(); c.clip(); for (let i = -1; i < 3; i++) { const u = ((s.g * 1.7 + i * .5) % 1.5 - .25) * 160 - 80; G.ln(c, u, -190, u * .1, 0, '#FFE3C7', 10); } c.restore(); G.ln(c, 0, -172, 0, -208, NV, 12); c.restore(); G.tx(c, 400, 40, s.w < 6 ? 'girando devagar: começa a balançar' : 'girando depressa: firme', { fs: 18, c: CZ }); }
});
const cabaD = (c, d, n, m, b) => { const Y = b - 74; G.ln(c, 92 + d, Y, 708 + d, Y, '#A9743F', 9); for (let i = 0; i < n; i++) atleta(c, 112 + d + i * 34, b, 110, 'puxa', CF, i % 4); for (let i = 0; i < m; i++) atleta(c, 688 + d - i * 34, b, 110, 'puxa', CP, (i + 1) % 4, true); G.ln(c, 400 + d, Y - 18, 400 + d, Y + 18, CR, 7); G.ln(c, 400, b, 400, b + 14, NV, 5); [-1, 1].forEach(k => G.ln(c, 400 + k * 90, b, 400 + k * 90, b + 14, CN, 5)); };
F.cabo = el => cena(el, {
  on: REGO,
  h: 320, ctl: [['n', 'Laranja, pessoas:', 2, 7, 1, 4, '', 0], ['f', 'Laranja, sincronia:', 40, 100, 5, 100, '%', 0], ['m', 'Azul, pessoas:', 2, 7, 1, 4, '', 0], ['g', 'Azul, sincronia:', 40, 100, 5, 100, '%', 0]], bt: [['go', '▶ Puxar'], ZERA],
  init(s) { s.d = 0; s.u = 0; s.t0 = 0; }, F: s => [s.n * 300 * s.f / 100, s.m * 300 * s.g / 100],
  step(s, dt, me) { const [a, b] = this.F(s); s.t0 += dt; if (Math.abs(a - b) < 1) { s.d = 6 * Math.sin(s.t0 * 9); if (s.t0 > 2.5) { s.run = false; s.d = 0; me.msg('Empate: as forças são iguais, e a corda não sai do lugar.', 'info'); } return; } s.u += (b - a) / 9 * dt; s.d += s.u * dt * 1.6; if (Math.abs(s.d) >= 90) { s.run = false; s.d = 90 * Math.sign(s.d); me.msg(s.d < 0 ? 'Laranja venceu!' : 'Azul venceu!', 'ok'); } },
  ler(s) { const [a, b] = this.F(s); return [['Laranja', nf(a, 0) + ' N'], ['Azul', nf(b, 0) + ' N'], ['Diferença', nf(Math.abs(a - b), 0) + ' N']]; },
  draw(c, s) { G.chao(c, 230); cabaD(c, s.d, s.n, s.m, 230); G.tx(c, 400, 40, '300 N por pessoa', { fs: 16, c: CZ }); G.tx(c, 400, 292, 'vence quem levar a marca vermelha até a linha verde', { fs: 15, c: CZ }); }
});
F.fig.bandeira = c => { cxa(c, 60, 30, 680, 360, PISO); G.ln(c, 400, 30, 400, 390, NV, 5); cxa(c, 60, 160, 70, 100, '#FFE3C7', NV, 2); cxa(c, 670, 160, 70, 100, '#DCE6FB', NV, 2); [[95, CF], [705, CP]].forEach(([x, k]) => { G.ln(c, x, 238, x, 178, NV, 4); c.fillStyle = k; c.beginPath(); c.moveTo(x, 178); c.lineTo(x + 28, 189); c.lineTo(x, 200); c.fill(); }); G.tx(c, 230, 424, 'seu campo', { fs: 16, c: '#C2560C' }); G.tx(c, 570, 424, 'campo adversário', { fs: 16, c: CP }); };
// ---------- desafios ----------
F.des.alcanca = {
  h: 310, init(s) { s.x = 0; }, step(s, dt) { const { p, f, v } = s.o, T = v / (p - f); s.x = Math.min(T, s.x + dt * T / 2.2); if (s.x >= T) s.run = false; },
  draw(c, s) { const { p, f, v } = s.o, T = v / (p - f), M = Math.max(p * T, s.v ? v + s.v[1] : 0) * 1.08, X = m => 60 + clamp(m, 0, M) / M * 670, b = 225; G.chao(c, b); atleta(c, X(p * s.x), b, 88, s.x && s.x < T ? correPose(s.x * 3) : 'largada', CF, 1); atleta(c, X(v + f * s.x), b, 88, s.x && s.x < T ? correPose(s.x * 3 + .07) : 'corre2', CP, 0); if (s.v) bandeira(c, X(v + Math.max(0, s.v[1])), b, certo(s.v[1], f * T) ? CN : CR, 'sua resposta'); G.tx(c, 400, 34, `tempo: ${nf(s.x, 2)} s`, { fs: 19 }); G.tx(c, 400, 288, `vantagem no começo: ${v} m`, { fs: 15, c: CZ }); }
};
F.des.altpipa = {
  h: 400, init(s) { s.q = 0; }, step(s, dt) { s.q = Math.min(1, s.q + dt * .8); if (s.q >= 1) s.run = false; },
  draw(c, s) { const { L, a, f } = s.o, r = L * f, v = s.v ? Math.max(0, s.v[0]) : 0, M = Math.max(r * 1.25, Math.min(v, r * 1.6) * 1.1), b = 365, Y = m => b - m / M * 270, x = 520; G.chao(c, b); G.ln(c, 700, b, 700, Y(9), CZ, 6); G.tx(c, 700, Y(9) - 8, 'fios: 9 m', { fs: 14, c: CZ }); const y = Y(Math.min(v, M) * suav(s.q)); atleta(c, 90, b, 56, 'conduz', CP, 1); if (s.v) { G.ln(c, 106, b - 32, x, y, NV, 2); pipaD(c, x, y, .6); G.tx(c, x + 30, y + 4, 'você: ' + nf(s.v[0], 2) + ' m', { a: 'left', c: '#C2560C', fs: 16 }); if (s.q >= 1) { G.ln(c, 300, Y(r), 505, Y(r), CN, 4, [10, 7]); G.tx(c, 290, Y(r) + 6, 'certo: ' + nf(r, 2) + ' m', { a: 'right', c: CN, fs: 16 }); } } G.tx(c, 230, 34, `linha: ${L} m · ângulo: ${a}°`, { fs: 18 }); }
};
F.des.corda = {
  h: 330, init(s) { s.d = 0; }, step(s, dt) { const o = s.o, a = o.n * o.f, b = o.m * o.g * o.s / 100, k = Math.sign(b - a); s.d += k * dt * 60; if (!k || Math.abs(s.d) >= 90) s.run = false; },
  draw(c, s) { const o = s.o, a = o.n * o.f, b = o.m * o.g * o.s / 100; G.chao(c, 225); cabaD(c, s.d, o.n, Math.min(o.m, 8), 225); if (s.v) { G.tx(c, 200, 44, `sua conta: ${nf(s.v[0])} N`, { fs: 18, c: certo(s.v[0], a) ? CN : CR }); G.tx(c, 600, 44, `sua conta: ${nf(s.v[1])} N`, { fs: 18, c: certo(s.v[1], b) ? CN : CR }); G.tx(c, 400, 300, a === b ? 'empate' : a > b ? 'laranja leva a corda' : 'azul leva a corda', { fs: 18 }); } }
};
