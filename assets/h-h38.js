// DidatiClick · História H38: simulações próprias (escada38, marcha38, sino38, mulas38, rede38, governo38, congresso38, bloco38, dilema38)
HW.escada38 = function (el) {
  const N = ['peninsulares', 'criollos', 'mestiços', 'indígenas', 'negros'], D = [[1, 18, 31, 45, 5], [70, 27, 3, 0, 0], [8, 60, 18, 3, 11]], K = ['#7A4BB5', '#2457D6', '#D9A441', '#1F7A5C', '#7A5230'];
  cena(el, [{ id: 'k', r: 'Mostrar', op: ['população', 'altos cargos', 'oficiais em 1820'], v: 0 }], s => {
    let g = R(0, 0, 360, 158, '#F4F1E8'); N.forEach((n, i) => { const v = D[s.k][i], w = v * 2.1; g += T(110, 25 + i * 29, n, { a: 'end', fs: 13 }) + R(120, 10 + i * 29, Math.max(2, w), 21, K[i], { s: NV, w: 1.2, r: 3 }) + T(128 + Math.max(2, w), 25 + i * 29, v ? (v == 1 && !s.k ? 'cerca de 1%' : v + '%') : 'nenhum', { a: 'start', fs: 12.5 }); });
    return { f: [360, 158, g], n: ['Em cada cem pessoas, uma viera da Espanha.', '<b>Quem nasceu do outro lado do mar mandava deste.</b>', 'A guerra abriu a porta para quem sabia lutar. Os donos de terra passaram na frente.'][s.k] + ' <span class="muted">' + (s.k ? 'Proporções de exemplo, inventadas.' : 'Estimativa arredondada, por volta de 1800.') + '</span>' };
  });
};
HW.marcha38 = function (el) {
  cena(el, [{ id: 'd', r: 'Semanas de espera', a: 0, b: 10, v: 6 }, { id: 'a', r: 'Aliados por semana', a: 1, b: 6, v: 3, u: ' mil' }, { id: 'r', r: 'Reforços do rei', op: ['lentos', 'rápidos'], v: 1 }], s => {
    const n = 6 + s.d * s.a, com = Math.min(1, 1.1 - s.d * .05), f = n * com, c = 5 + s.d * (s.r ? 4 : 1.6), ok = f > c; let g = R(0, 0, 360, 138, '#F4F1E8') + T(20, 26, 'rebeldes', { a: 'start', fs: 13 }) + R(20, 34, Math.min(320, f * 5.6), 26, LR, { s: NV, w: 1.4, r: 4 }) + T(20, 84, 'defesa de Cusco', { a: 'start', fs: 13 }) + R(20, 92, Math.min(320, c * 5.6), 26, AZ, { s: NV, w: 1.4, r: 4 });
    return { f: [360, 138, g], n: (ok ? '<b>Cusco pode cair.</b> ' : '<b>Tarde demais.</b> ') + (s.d == 0 ? 'Micaela sorri. E a comida, dá?' : s.d > 6 ? 'Quem veio para lutar já voltou para plantar.' : 'Cada semana traz aliados. Aos dois lados.') + ' <span class="muted">Modelo inventado; barras em força, não em cabeças.</span>' };
  });
};
HW.sino38 = function (el) {
  cena(el, [{ id: 'h', r: 'Hora do sino', op: ['madrugada', 'meio-dia'], v: 0 }, { id: 'c', r: 'Colheita do ano', op: ['péssima', 'boa'], v: 0 }, { id: 'p', r: 'O padre fala de', op: ['rei e leis', 'milho e terra'], v: 1 }, { id: 'd', r: 'Dias depois', a: 0, b: 12, v: 0 }], s => {
    const b = 200 * (s.h ? 1.4 : 1) * (s.p ? 2 : 1) * (s.c ? .4 : 1), n = Math.round(b * Math.pow(s.c ? 1.12 : 1.42, s.d) / 10) * 10, m = Math.min(75, Math.max(1, Math.round(Math.sqrt(n) / 2.2))); let g = R(0, 0, 360, 140, s.h ? '#BFDDEE' : '#1B2547') + C(328, 24, 12, s.h ? '#F6C445' : '#F6E7B4') + R(150, 22, 60, 62, '#D9C6A0', { s: NV, w: 1.6 }) + `<path d="M144 24 L180 4 L216 24Z" fill="#A8553A" stroke="${NV}" stroke-width="1.6"/><path d="M170 58 Q172 36 180 36 Q188 36 190 58Z" fill="#D9A441" stroke="${NV}" stroke-width="1.4"/>` + R(0, 84, 360, 56, s.h ? '#B99A5E' : '#4E3E2C'); for (let i = 0; i < m; i++) g += C(14 + (i % 25) * 13.8, 96 + Math.floor(i / 25) * 16, 5, [LR, '#F3EBDA', '#7A4BB5'][i % 3], NV, .8);
    return { f: [360, 140, g], n: `<b>${fmt(n)} pessoas.</b> ` + (s.c ? 'Com a barriga cheia, o sino é só missa.' : n > 20000 ? 'Já não é aldeia: é uma cidade andando. Quem dá comida?' : s.p ? 'Ele falou do que falta na mesa.' : '“O que o rei preso tem com a minha roça?”') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.mulas38 = function (el) {
  cena(el, [{ id: 'c', r: 'Comida', a: 0, b: 60, v: 30, st: 5, u: '%' }, { id: 'm', r: 'Cobertor e lenha', a: 0, b: 60, v: 30, st: 5, u: '%' }, { id: 'd', r: 'Dias de travessia', a: 15, b: 35, v: 24 }], s => {
    const a = Math.max(0, 100 - s.c - s.m), over = s.c + s.m > 100, fo = Math.max(0, s.d * 1.5 - s.c) * 1.6, fr = Math.max(0, 40 - s.m) * 1.1, p = Math.min(95, Math.round(10 + fo + fr)), v = 100 - p, can = Math.round(a / 5); let x = 40; let g = R(0, 0, 360, 146, '#DCE8F0') + `<path d="M0 104 L70 40 L130 92 L200 24 L270 90 L320 50 L360 90 V146 H0Z" fill="#A9BAC8" stroke="${NV}" stroke-width="1.2"/>`; [[s.c, '#D9A441'], [s.m, '#7A4BB5'], [a, '#5B6470']].forEach(e => { const w = e[0] * 2.8 * (over ? 100 / (s.c + s.m) : 1); g += R(x, 94, w, 22, e[1], { s: NV, w: 1.2 }); x += w; }); g += T(180, 136, 'amarelo: comida · roxo: calor · cinza: armas', { fs: 11.5 });
    return { f: [360, 146, g], n: over ? '<b>A mula empacou.</b> Passou de 100%.' : `Chegam <b>${v}%</b> dos homens, com <b>${can} canhões</b>. ` + (p > 60 ? (fo > fr ? 'A comida acabou no alto.' : 'O frio decidiu.') : can < 4 ? 'Vivos, mas com que armas?' : p < 36 ? 'Melhor que San Martín, que perdeu um terço.' : 'Uma travessia parecida com a de 1817.') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.rede38 = function (el) {
  cena(el, [{ id: 'n', r: 'Contatos', a: 1, b: 20, v: 8 }, { id: 'p', r: 'Nomes no papel', op: ['nenhum', 'só apelidos', 'lista completa'], v: 2 }, { id: 'c', r: 'Cada um conhece', op: ['só dois', 'todos'], v: 1 }], s => {
    const inf = Math.round(100 * (1 - Math.pow(.86, s.n))), ri = Math.min(95, Math.round(s.n * [2, 3, 4.5][s.p])), q = s.p == 2 || s.c ? s.n : Math.min(s.n, 3), cai = s.p == 1 && s.c == 0 ? Math.min(s.n, 4) : q; let g = R(0, 0, 360, 156, '#F4F1E8'), P = []; for (let i = 0; i < s.n; i++) { const a = i * 2 * Math.PI / s.n - 1.57; P.push([180 + 140 * Math.cos(a), 78 + 60 * Math.sin(a)]); } P.forEach((e, i) => { g += Ln(180, 78, e[0], e[1], '#9FB1C0', 1.6); if (s.c && s.n < 14) P.slice(i + 1).forEach(f => g += Ln(e[0], e[1], f[0], f[1], '#D5DCE3', .8)); }); P.forEach((e, i) => g += C(e[0], e[1], 8, i < cai ? VM : VD, NV, 1.3)); g += C(180, 78, 13, LR, NV, 1.6);
    return { f: [360, 156, g], n: `Informação: <b>${inf}%</b>. Risco de alguém ser pego: <b>${ri}%</b>. Se um cair, caem <b>${cai}</b>. ` + (s.p == 2 ? 'Foi assim com Pola: a lista falou por todos.' : cai < s.n ? 'Quem sabe pouco não entrega muito.' : 'Uma boca aberta, uma rede inteira.') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.governo38 = function (el) {
  cena(el, [{ id: 'c', r: 'Quem chefia', op: ['rei', 'presidente por 4 anos', 'presidente vitalício'], v: 1 }, { id: 'v', r: 'Quem vota', op: ['ninguém', 'ricos', 'todos os homens'], v: 1 }, { id: 'p', r: 'Províncias', op: ['obedecem', 'se governam'], v: 0 }], s => {
    const es = [7, 4, 6][s.c] + (s.p ? -1 : 0) + (s.v == 2 ? 1 : 0), li = [1, 5, 2][s.c] + s.v * 2 + s.p, un = [7, 4, 5][s.c] + (s.p ? -1 : 1), L = [['ordem no começo', es], ['voz do povo', li], ['país inteiro', un]]; let g = R(0, 0, 360, 118, '#F4F1E8'); L.forEach((e, i) => { const n = Math.max(0, Math.min(10, e[1])); g += T(136, 28 + i * 34, e[0], { a: 'end', fs: 13 }); for (let j = 0; j < 10; j++) g += R(146 + j * 20, 13 + i * 34, 16, 20, j < n ? [AZ, LR, VD][i] : '#fff', { s: NV, w: 1.2, r: 3 }); });
    const x = s.c == 0 ? (s.v ? 'Parecido com o Brasil de 1824, com voto só para alguns.' : 'O México de 1822 tentou. Dez meses.') : s.c == 2 ? 'Bolívar propôs algo assim para a Bolívia. E quem tira o vitalício ruim?' : s.p ? 'Parecido com o México de 1824: federal.' : s.v == 2 ? 'Raro na época. Quem tem terra vai reclamar.' : 'O modelo mais comum. Fora da sala, o caudilho espera.';
    return { f: [360, 118, g], n: `<b>${x}</b> <span class="muted">Notas inventadas para comparar. Você daria outras?</span>` };
  });
};
HW.congresso38 = function (el) {
  const P = [['Colômbia', 1], ['Peru', 1], ['México', 1], ['A. Central', 1], ['Chile', 0], ['Prata', 0], ['Brasil', 0], ['Haiti', 0]];
  cena(el, [{ id: 'm', r: 'Meses de aviso', a: 2, b: 24, v: 18 }, { id: 't', r: 'Tema', op: ['defesa comum', 'comércio', 'fim da escravidão'], v: 0 }, { id: 'h', r: 'Convidar o Haiti', op: ['não', 'sim'], v: 0 }], s => {
    const v = P.map((e, i) => i == 7 ? s.h == 1 : i < 4 ? s.m >= 6 + i * 2 : s.t == 1 && s.m >= 14 + (i - 4) * 3), n = v.filter(x => x).length, r = v.filter((x, i) => x && (i == 0 || (s.t == 1 && i % 2 == 0) || (s.t == 2 && i == 7))).length; let g = R(0, 0, 360, 150, '#E7DCC2') + `<ellipse cx="180" cy="75" rx="96" ry="14" fill="#7A5230" stroke="${NV}" stroke-width="1.6"/>`; P.forEach((e, i) => { const x = 44 + (i % 4) * 91, y = i < 4 ? 26 : 112; g += C(x, y, 11, v[i] ? LR : '#fff', NV, 1.8) + T(x, y + 26, e[0], { fs: 11.5 }); });
    return { f: [360, 150, g], n: `<b>${n} na sala.</b> Confirmam depois: <b>${r}</b>. ` + (s.h ? 'O delegado do Haiti se senta. Uma carta de protesto chega de Washington.' : s.t == 2 ? 'Quem tem escravizados descobre um compromisso urgente.' : s.t == 1 ? 'Falar de vendas enche a sala.' : 'Contra a Espanha, todos aplaudem. Pagar o exército é outra história.') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.bloco38 = function (el) {
  cena(el, [{ id: 'n', r: 'Países', a: 2, b: 20, v: 7 }, { id: 'p', r: 'Chance de cada um dizer sim', a: 50, b: 98, v: 80, st: 2, u: '%' }, { id: 'r', r: 'Regra', op: ['todos', 'maioria'], v: 0 }], s => {
    const p = s.p / 100, k = s.r ? Math.floor(s.n / 2) + 1 : s.n; let t = 0; for (let i = k; i <= s.n; i++) { let c = 1; for (let j = 0; j < i; j++) c = c * (s.n - j) / (j + 1); t += c * Math.pow(p, i) * Math.pow(1 - p, s.n - i); } const v = Math.round(t * 100); let g = R(0, 0, 360, 126, '#F4F1E8'); for (let i = 0; i < s.n; i++) g += C(34 + (i % 10) * 32, 26 + Math.floor(i / 10) * 28, 11, i < k ? LR : '#fff', NV, 1.6); g += R(20, 78, 320, 22, '#fff', { s: NV, w: 1.4, r: 4 }) + R(20, 78, 3.2 * v, 22, v > 50 ? VD : VM, { s: NV, w: 1.4, r: 4 }) + T(180, 118, `chance de aprovar: ${v < 1 ? 'menos de 1' : v}%`, { fs: 13.5 });
    return { f: [360, 126, g], n: `São precisos <b>${k} de ${s.n}</b>. ` + (s.r ? 'Decide-se mais. E quem perdeu, obedece?' : v < 30 ? '<b>Basta um não.</b> Quanto mais países, mais difícil.' : 'Todos juntos: demora, mas ninguém fica de fora.') + ' <span class="muted">Conta de probabilidade, como se cada país decidisse sozinho.</span>' };
  });
};
HW.dilema38 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
