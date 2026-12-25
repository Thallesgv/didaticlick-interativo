// DidatiClick · História H42: simulações próprias (maquina42, engenho42, linha42, porto42, vapor42, abc42, tela42, ritmo42, vintem42, dilema42)
HW.maquina42 = function (el) {
  cena(el, [{ id: 'g', r: 'O imperador chama', op: ['conservadores', 'liberais'], v: 0 }, { id: 'p', r: 'Pressão do governo na eleição', a: 0, b: 100, v: 80, st: 5, u: '%' }, { id: 'l', r: 'Vilas que resistem', a: 0, b: 60, v: 10, st: 5, u: '%' }], s => {
    const m = 50 + Math.round(s.p * .45 * (1 - s.l / 100)), gov = Math.min(97, m), N = 60, k = Math.round(gov / 100 * N); let g = R(0, 0, 360, 158, '#F4F1E8'); for (let i = 0; i < N; i++) { const c = Math.floor(i / 5), a = Math.PI * (1 - c / 11), r = 58 + (i % 5) * 15; g += C(180 + r * Math.cos(a), 128 - r * Math.sin(a), 5.2, (i < k) == (s.g == 0) ? AZ : LR, NV, .8); } g += T(180, 122, gov + '%', { fs: 18 }) + T(180, 151, 'azul: conservadores · laranja: liberais', { fs: 11 });
    return { f: [360, 158, g], n: `O governo fica com <b>${gov}%</b> da Câmara. ` + (s.p > 60 && s.l < 25 ? 'Troque o partido lá em cima e veja: a Câmara troca de cor sozinha.' : s.p < 20 ? 'Sem pressão, quase empate. Agora o voto decide.' : 'Algumas vilas estragaram o plano.') + ' <span class="muted">Modelo inventado: país dividido ao meio.</span>' };
  });
};
HW.engenho42 = function (el) {
  cena(el, [{ id: 'f', r: 'Engenhos da família', a: 5, b: 70, v: 33, st: 1, u: '%' }, { id: 'c', r: 'Cargos de polícia da família', a: 0, b: 100, v: 60, st: 10, u: '%' }, { id: 'e', r: 'Empregos na cidade para brasileiros', a: 0, b: 100, v: 20, st: 10, u: '%' }], s => {
    const n = Math.round(s.f * .9), rs = Math.round(s.f * .5 + s.c * .5), rp = Math.round(100 - s.e * .8); let g = R(0, 0, 360, 146, '#E3EEDC'); for (let i = 0; i < 90; i++) g += R(16 + (i % 18) * 18.4, 12 + Math.floor(i / 18) * 13, 13, 9, i < n ? '#B4232A' : '#8FB06A', { s: NV, w: .8 }); const B = (y, v, t, c) => T(16, y + 11, t, { a: 'start', fs: 12 }) + R(170, y, 174, 14, '#fff', { s: NV, w: 1 }) + R(170, y, 1.74 * v, 14, c); g += B(88, rs, 'raiva dos rivais', '#B4232A') + B(114, rp, 'raiva da rua', LR);
    return { f: [360, 146, g], n: `Um dono só para <b>${n} de 90</b> engenhos. ` + (rs > 45 && rp > 60 ? '<b>As duas raivas se juntam.</b> Perto do que houve em 1848.' : rs > 45 ? 'Briga de senhores. A cidade assiste.' : rp > 60 ? 'Passeatas. Os senhores fecham a janela.' : 'Calma. Por enquanto.') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.linha42 = function (el) {
  cena(el, [{ id: 'y', r: 'Posição da linha', a: 0, b: 10, v: 0, fmt: v => v == 0 ? 'Quaraí' : v == 10 ? 'Ibicuí' : 'no meio' }, { id: 'c', r: 'Quem mora ali', op: ['gaúchos', 'orientais', 'misturados'], v: 2 }], s => {
    const Y = 108 - s.y * 7.2, por = s.y * 10; let g = R(0, 0, 360, 146, '#CFE0B4') + R(0, Y, 360, 146 - Y, '#F6D9B0') + `<path d="M0 36 Q90 22 180 38 T360 32" fill="none" stroke="${AZ}" stroke-width="4"/><path d="M0 108 Q90 96 180 112 T360 104" fill="none" stroke="${AZ}" stroke-width="4"/>` + T(8, 24, 'rio Ibicuí', { a: 'start', fs: 11.5, c: AZ }) + T(8, 126, 'rio Quaraí', { a: 'start', fs: 11.5, c: AZ }); for (let i = 0; i < 14; i++) { const x = 30 + (i * 53) % 310, y = 52 + (i * 17) % 44, c = s.c == 0 ? VD : s.c == 1 ? LR : i % 2 ? VD : LR; g += C(x, y, 5.4, c, NV, 1); } g += Ln(0, Y, 360, Y, VM, 3, '8 6') + T(352, 18, 'BRASIL', { a: 'end', fs: 12 }) + T(352, 140, 'URUGUAI', { a: 'end', fs: 12 });
    return { f: [360, 146, g], n: `<b>${por}%</b> da faixa fica no Uruguai. ` + (s.y == 0 ? '<b>Tratado de 1851.</b>' : s.y == 10 ? 'Era o pedido uruguaio.' : 'Meio-termo, que ninguém propôs.') + (s.c == 2 ? ' Qualquer linha separa vizinhos.' : (s.c == 0) == (s.y < 5) ? ' Os moradores aplaudem.' : ' Os moradores acordam em outro país.') + ' <span class="muted">Desenho simplificado.</span>' };
  });
};
HW.porto42 = function (el) {
  cena(el, [{ id: 'd', r: 'Dias de bloqueio', a: 0, b: 60, v: 6 }, { id: 'n', r: 'Navios presos', a: 0, b: 20, v: 5 }, { id: 'p', r: 'Indenização pedida', a: 1, b: 20, v: 3, u: ' mil libras' }], s => {
    const per = s.d * 2 + s.n * 1.5, on = Math.max(5, Math.round(85 - s.d * .9)), M = 145, B = (y, v, t, c, x) => T(16, y - 5, t, { a: 'start', fs: 12.5 }) + R(16, y, 328, 16, '#fff', { s: NV, w: 1 }) + R(16, y, 328 * Math.min(1, v), 16, c) + T(338, y + 12.5, x, { a: 'end', fs: 11.5 });
    return { f: [360, 136, R(0, 0, 360, 136, '#CFE0EA') + B(24, per / M, 'perda do comércio', VM, Math.round(per) + ' mil') + B(66, s.p / M, 'o que pediram', AZ, s.p + ' mil') + B(108, on / 100, 'apoio da rua ao não', VD, on + '%')], n: (per > s.p ? '<b>O não custa mais que o sim.</b> E mesmo assim muita gente quer dizer não.' : '<b>O não sai barato.</b> Fácil ser corajoso.') + (s.d > 30 ? ' Com um mês de porto fechado, o aplauso vira conta.' : '') + ' <span class="muted">Valores inventados. O bloqueio real foi curto, com cinco navios.</span>' };
  });
};
HW.vapor42 = function (el) {
  cena(el, [{ id: 'b', r: 'Barco', op: ['canoa', 'vapor'], v: 0 }, { id: 'c', r: 'Correnteza', a: 0, b: 40, v: 20, st: 5, u: ' km/dia' }, { id: 's', r: 'Sentido', op: ['subindo', 'descendo'], v: 0 }, { id: 'k', r: 'Distância', a: 400, b: 2000, v: 1600, st: 100, u: ' km' }], s => {
    const v = (s.b ? 200 : 55) + (s.s ? s.c : -s.c), d = Math.ceil(s.k / v), x = 24 + 300 * Math.min(1, 10 * v / s.k); let g = R(0, 0, 360, 126, '#3F7A45') + R(0, 34, 360, 58, '#A98B55'); for (let i = 0; i < 9; i++) g += `<path d="M${10 + i * 40} ${50 + i % 2 * 22} q8 -5 16 0" fill="none" stroke="#E9D3A0" stroke-width="1.8"/>`; g += C(24, 63, 6, VM, '#fff', 1.4) + C(336, 63, 6, VM, '#fff', 1.4) + T(24, 24, s.s ? 'Manaus' : 'Belém', { fs: 12.5, c: '#fff' }) + T(336, 24, s.s ? 'Belém' : 'Manaus', { a: 'end', fs: 12.5, c: '#fff' }) + R(x - 13, 58, 26, 10, s.b ? '#5B6470' : '#7A5230', { s: NV, w: 1.3, r: 4 }) + (s.b ? R(x - 3, 46, 7, 12, '#22222C') : '') + T(180, 114, 'posição depois de 10 dias', { fs: 12.5, c: '#fff' });
    return { f: [360, 126, g], n: `Viagem de <b>${d} dias</b>, a ${v} km por dia. ` + (s.b ? 'A notícia, o soldado e o imposto chegam juntos.' : d > 60 ? 'Dois meses remando. Quem governa quem está tão longe?' : 'A correnteza é a melhor remadora.') + ' <span class="muted">Velocidades aproximadas.</span>' };
  });
};
HW.abc42 = function (el) {
  cena(el, [{ id: 'e', r: 'Cada leitor ensina, por ano', a: 0, b: 3, v: 1 }, { id: 'q', r: 'Alunos que desistem', a: 0, b: 90, v: 30, st: 10, u: '%' }, { id: 'p', r: 'Prisões no terceiro ano', op: ['não', 'metade dos leitores'], v: 0 }], s => {
    let n = 5; const V = [5]; for (let i = 1; i <= 7; i++) { n = n * (1 + s.e * (1 - s.q / 100)); if (s.p && i == 3) n /= 2; V.push(Math.min(1000, Math.round(n))); } const M = Math.max(40, ...V); let g = R(0, 0, 360, 146, '#26305A'); V.forEach((v, i) => { const h = 88 * v / M; g += R(20 + i * 41, 116 - h, 28, h, s.p && i == 3 ? VM : '#F6C445', { s: '#fff', w: 1 }) + T(34 + i * 41, 110 - h, v >= 1000 ? 'mil' : String(v), { c: '#fff', fs: 12 }) + T(34 + i * 41, 134, i ? 'ano ' + i : 'início', { c: '#fff', fs: 10.5 }); });
    return { f: [360, 146, g], n: `De 5 leitores a <b>${V[7] >= 1000 ? 'mil ou mais' : V[7]}</b> em sete anos. ` + (s.e == 0 ? 'Quem não ensina leva a letra consigo.' : s.p ? 'A prisão atrasa. Só para se ninguém mais ensinar.' : V[7] >= 300 ? 'Sem escola, sem governo, sem dinheiro.' : 'Devagar. Mas sobe.') + ' <span class="muted">Modelo inventado, limite de mil pessoas.</span>' };
  });
};
HW.tela42 = function (el) {
  cena(el, [{ id: 'c', r: 'No centro', op: ['a cruz', 'uma árvore', 'uma aldeia'], v: 0 }, { id: 'l', r: 'A luz cai sobre', op: ['o altar', 'os indígenas'], v: 0 }, { id: 'p', r: 'Quem está de pé', op: ['portugueses', 'indígenas', 'todos'], v: 0 }], s => {
    const P = (x, y, c, k, h = 1) => C(x, y - 24 * h, 5.5 * h, k, NV, 1) + R(x - 5 * h, y - 18 * h, 10 * h, 18 * h, c, { s: NV, w: 1 }); let g = R(0, 0, 360, 150, '#9FC3D9') + `<path d="M0 86 Q90 66 180 80 T360 74 V150 H0Z" fill="#8FB06A"/>`; g += s.c == 0 ? Ln(180, 20, 180, 92, '#5B3A1E', 6) + Ln(160, 40, 200, 40, '#5B3A1E', 6) : s.c == 1 ? R(173, 50, 14, 44, '#7A5230') + C(180, 40, 28, '#3F7A45', NV, 1.4) : `<path d="M130 94 Q130 44 180 44 Q230 44 230 94Z" fill="#C9A15C" stroke="${NV}" stroke-width="1.6"/>` + R(172, 74, 16, 20, '#3A2614');
    [130, 148, 212, 230].forEach(x => { g += P(x, 112, '#fff', '#E9C9A6', s.p == 1 ? .66 : 1); }); [30, 62, 94, 266, 298, 330].forEach((x, i) => { g += P(x, 138, '#B4232A', '#B9764A', s.p == 0 ? .7 : 1); });
    g += s.l == 0 ? R(0, 0, 112, 150, 'rgba(14,35,84,.45)') + R(248, 0, 112, 150, 'rgba(14,35,84,.45)') : R(112, 0, 136, 150, 'rgba(14,35,84,.45)'); const e = (s.c == 0) + (s.l == 0) + (s.p == 0);
    return { f: [360, 150, g], n: (e == 3 ? '<b>Perto da escolha de Meirelles.</b> O começo do Brasil é a missa; os outros assistem.' : e == 0 ? '<b>Outro começo.</b> Agora quem chega é visita.' : 'Mistura de olhares. Que título você daria?') + ' As pessoas são as mesmas. A história contada, não.' };
  });
};
HW.ritmo42 = function (el) {
  const M = { polca: [1, 0, 0, 0, 1, 0, 1, 0], lundu: [1, 0, 0, 1, 0, 0, 1, 0], vazio: [0, 0, 0, 0, 0, 0, 0, 0] };
  cena(el, [{ id: 'm', r: 'Mão que marca', op: ['polca', 'balanço do lundu', 'só a flauta'], v: 0 }, { id: 'a', r: 'Atrasar a segunda batida', a: 0, b: 3, v: 0, u: ' passos' }, { id: 'f', r: 'Notas da flauta', a: 2, b: 8, v: 5 }], s => {
    const B = (s.m == 0 ? M.polca : s.m == 1 ? M.lundu : M.vazio).slice(); const idx = B.map((v, i) => v ? i : -1).filter(i => i >= 0); if (idx.length > 1 && s.a) { B[idx[1]] = 0; B[Math.min(7, idx[1] + s.a)] = 1; } let g = R(0, 0, 360, 128, '#F4F1E8'), fora = 0; for (let i = 0; i < 16; i++) { const x = 24 + i * 20.4, k = i % 8, f = (k * s.f) % 8 < s.f; g += R(x - 8, 28, 16, 22, f ? LR : '#fff', { s: NV, w: 1, r: 3 }) + R(x - 8, 78, 16, 26, B[k] ? NV : '#fff', { s: NV, w: k % 4 == 0 ? 2.4 : 1, r: 3 }); } B.forEach((v, k) => { if (v && k % 4) fora++; });
    g += T(16, 20, 'flauta', { a: 'start', fs: 12.5 }) + T(16, 70, 'marcação', { a: 'start', fs: 12.5 }) + T(344, 121, 'moldura grossa: tempo forte', { a: 'end', fs: 11 });
    return { f: [360, 128, g], n: (fora >= 2 ? '<b>Balançou.</b> A batida cai fora do tempo forte, e o corpo procura.' : fora == 1 ? 'Quase reto. Serve para salão.' : s.m == 2 ? 'Sem chão. O violão faz falta.' : 'Marcha.') + ' Bata na mesa: quadrado azul, palma; vazio, silêncio. <span class="muted">Esquema simplificado.</span>' };
  });
};
HW.vintem42 = function (el) {
  cena(el, [{ id: 'p', r: 'Passagem', a: 2, b: 10, v: 5, u: ' reais' }, { id: 'a', r: 'Aumento', a: 0, b: 200, v: 20, st: 10, u: ' centavos' }, { id: 'n', r: 'Pessoas da casa que viajam', a: 1, b: 5, v: 2 }, { id: 's', r: 'Renda da casa', a: 1500, b: 15000, v: 2500, st: 500, u: ' reais' }], s => {
    const v = 44 * s.n, t0 = v * s.p, d = v * s.a / 100, q = (t0 + d) / s.s * 100, W = 328; return { f: [360, 104, R(0, 0, 360, 104, '#F4F1E8') + T(16, 22, 'renda do mês', { a: 'start', fs: 13 }) + R(16, 32, W, 30, '#DCE8D0', { s: NV, w: 1.4 }) + R(16, 32, Math.min(W, W * t0 / s.s), 30, AZ) + R(16 + Math.min(W, W * t0 / s.s), 32, Math.max(0, Math.min(W - Math.min(W, W * t0 / s.s), W * d / s.s)), 30, VM) + T(16, 86, 'azul: passagem · vermelho: aumento', { a: 'start', fs: 12 })], n: `Gasto: ${Math.round(t0)} reais, mais <b>${d.toFixed(2).replace('.', ',')}</b> do aumento. Total: <b>${Math.round(q)}%</b> da renda. ` + (q > 20 ? 'Tudo isso por tão pouco? Pergunte a esta casa.' : q < 4 ? 'Aqui ninguém nem percebeu.' : 'Dá para sentir no mercado.') + ' <span class="muted">22 dias, ida e volta.</span>' };
  });
};
HW.dilema42 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
