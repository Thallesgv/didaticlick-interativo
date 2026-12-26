// DidatiClick · História H77: simulações próprias (escala77, rua77, eixo77, oring77, teste77, pedras77, tempo77, mercator77, dilema77)
HW.escala77 = function (el) {
  const E = [10, 50, 100, 500, 1000, 5000];
  cena(el, [{ id: 'e', r: 'Escala', op: E.map(v => '1 : ' + fmt(v * 1000)), v: 2 }, { id: 'c', r: 'No papel (cm)', a: 1, b: 20, v: 8 }], s => {
    const km = s.c * E[s.e] / 100, N = ['um bairro', 'uma cidade pequena', 'uma cidade grande', 'um estado pequeno', 'uma região', 'um país'][s.e], n = [26, 20, 13, 8, 5, 3][s.e]; let g = R(0, 0, 360, 164, '#F3E7CF') + R(14, 14, 200, 104, '#CFE3B8', { s: NV, w: 1.5 });
    const a = 200 / n, b = 104 / Math.max(2, Math.round(n / 2)); for (let i = 1; i < n; i++) g += Ln(14 + i * a, 14, 14 + i * a, 118, '#fff', Math.max(.8, 26 / n / 3)); for (let i = 1; i < Math.round(n / 2); i++) g += Ln(14, 14 + i * b, 214, 14 + i * b, '#fff', Math.max(.8, 26 / n / 3));
    g += Ln(24, 66, 24 + s.c * 9, 66, VM, 3) + C(24, 66, 5, VM, NV, 1) + C(24 + s.c * 9, 66, 5, VM, NV, 1) + T(114, 140, 'cabe ' + N, { fs: 13 }) + T(288, 60, s.c + ' cm', { fs: 17 }) + T(288, 82, '=', { fs: 16 }) + T(288, 108, fmt(km) + ' km', { fs: km >= 1000 ? 19 : 23, c: VM });
    return { f: [360, 164, g], n: (km < 1 ? '<b>Dá para ir a pé.</b> Vá pela sombra.' : km < 15 ? '<b>Uma boa caminhada.</b> Ou um ônibus que demora o mesmo.' : km < 200 ? '<b>Leve um lanche.</b>' : km < 700 ? '<b>Uma cidade virou um ponto.</b> A sua rua não aparece. Ela não se ofende.' : '<b>Um dedo cobre um estado.</b> Cuidado onde põe o dedo.') + ' <span class="muted">Quanto maior o número de baixo, mais o mundo encolheu. O desenho do mapa é inventado.</span>' };
  });
};

HW.rua77 = function (el) {
  cena(el, [{ id: 'p', r: 'Pessoas mapeando', a: 0, b: 20, v: 6 }, { id: 'd', r: 'Dias', a: 0, b: 60, v: 15 }, { id: 'o', r: 'A prefeitura', op: ['não respondeu', 'aceita os nomes'], v: 0 }], s => {
    const f = Math.min(815, Math.round(s.p * s.d * 1.6)), n = Math.round(f / 815 * 60), of = s.o ? Math.round(f * 505 / 815) : 0; let g = R(0, 0, 360, 164, '#D9E7DC') + R(12, 12, 214, 140, '#fff', { s: NV, w: 1.6 });
    for (let i = 0; i < 60; i++) { const x = 18 + (i % 10) * 20.6, y = 18 + Math.floor(i / 10) * 21.6, k = (i * 23) % 60 < n; if (k) g += R(x, y, 17, 14, ['#D98A5A', '#8CC5EC', '#E7C56A', '#9BCB9B'][(i * 7) % 4], { s: NV, w: .8 }) + Ln(x, y + 18, x + 17, y + 18, s.o ? AZ : '#B9BEC4', 3); }
    if (!n) g += T(119, 88, 'nada consta', { fs: 16, c: '#8E949C' }); g += T(292, 46, fmt(f), { fs: 27, c: VD }) + T(292, 66, 'ruas no papel', { fs: 12.5 }) + T(292, 112, fmt(of), { fs: 27, c: of ? AZ : '#8E949C' }) + T(292, 132, 'ruas oficiais', { fs: 12.5 });
    return { f: [360, 164, g], n: (!f ? '<b>O mapa está em branco.</b> Alguém está pendurando roupa bem no meio dele.' : f >= 815 && s.o ? '<b>Chegou o carteiro.</b> Traz contas, mas chegou.' : f >= 815 ? '<b>Está tudo no papel.</b> Falta o papel dos outros.' : s.o ? '<b>Algumas ruas já têm placa.</b> As vizinhas perguntam quando é a vez delas.' : '<b>Mais uma porta.</b> Servem café. É a sétima.') + ' <span class="muted">As 815 ruas e as 505 oficiais são da Maré. A velocidade do trabalho é inventada.</span>' };
  });
};

HW.eixo77 = function (el) {
  cena(el, [{ id: 'a', r: 'Primeiro ano', a: 40, b: 100, v: 80 }, { id: 'b', r: 'Segundo ano', a: 40, b: 100, v: 84 }, { id: 'z', r: 'O eixo começa em', a: 0, b: 38, v: 0, st: 2 }, { id: 'k', r: 'O desenho', op: ['cabe inteiro', 'aproxima'], v: 0 }], s => {
    const lo = Math.min(s.a, s.b), z = s.k ? Math.max(s.z, lo - 4) : s.z, hi = Math.max(s.a, s.b) + 2, f = v => (v - z) / (hi - z) * 104, p = Math.round((s.b - s.a) / s.a * 1000) / 10, q = Math.round((s.b - z) / (s.a - z) * 100) / 100; let g = R(0, 0, 360, 164, '#F6EEDD') + Ln(56, 14, 56, 132, NV, 1.8) + Ln(56, 132, 206, 132, NV, 1.8);
    for (let i = 0; i < 5; i++) { const v = z + (hi - z) * i / 4; g += T(46, 136 - f(v), String(Math.round(v)), { fs: 11, a: 'end' }) + Ln(56, 132 - f(v), 206, 132 - f(v), '#DCCFB2', .8); } g += R(78, 132 - f(s.a), 44, f(s.a), AZ, { s: NV, w: 1.4 }) + R(144, 132 - f(s.b), 44, f(s.b), LR, { s: NV, w: 1.4 }) + T(100, 150, 'primeiro', { fs: 12 }) + T(166, 150, 'segundo', { fs: 12 });
    g += T(284, 38, 'mudou de verdade', { fs: 12.5 }) + T(284, 62, (p > 0 ? '+' : p < 0 ? '−' : '') + fmt(Math.abs(p)) + '%', { fs: 22, c: VD }) + T(284, 98, 'a barra parece', { fs: 12.5 }) + T(284, 122, fmt(q) + (q < 2 ? ' vez' : ' vezes'), { fs: 20, c: Math.abs(q - s.b / s.a) > .3 ? VM : NV });
    return { f: [360, 164, g], n: (s.a == s.b ? '<b>Nada mudou.</b> É uma notícia difícil de vender.' : Math.abs(q - s.b / s.a) > .3 ? '<b>Que ' + (p > 0 ? 'salto' : 'queda') + '!</b> Procure o zero. Saiu para almoçar.' : z == 0 ? '<b>O eixo começa no zero.</b> A diferença é do tamanho que é.' : '<b>Cortaram um pedaço.</b> Ainda não dói.') + ' <span class="muted">Os dados são os mesmos. Às vezes aproximar ajuda a ver; então é preciso avisar.</span>' };
  });
};

HW.oring77 = function (el) {
  cena(el, [{ id: 'm', r: 'Voos sem estrago', op: ['escondidos', 'à vista'], v: 0 }, { id: 't', r: 'Borracha amanhã', a: -3, b: 26, v: 0, fmt: v => v + ' °C' }], s => {
    const X = t => 40 + (t + 4) * 9.6, F = [[11.7, 3], [13.9, 1], [14.4, 1], [17.2, 1], [21.1, 1], [21.4, 1], [23.9, 2]], B = [19, 19.4, 19.6, 20, 20.3, 20.6, 21.2, 21.8, 22.2, 22.8, 23.3, 23.7, 24.2, 24.6, 25, 25.5, 26]; let g = R(0, 0, 360, 164, '#E6EEF3') + R(40, 14, X(17.6) - 40, 106, '#CFE3F5') + Ln(40, 120, 340, 120, NV, 1.8) + Ln(40, 14, 40, 120, NV, 1.8); for (let t = 0; t <= 25; t += 5) g += T(X(t), 136, String(t), { fs: 11.5 }) + Ln(X(t), 120, X(t), 124, NV, 1.2);
    g += T(190, 154, 'temperatura da borracha (°C)', { fs: 12.5 }) + T(30, 124, '0', { fs: 11 }) + T(22, 30, 'mais', { fs: 11 }); F.forEach(p => g += C(X(p[0]), 116 - p[1] * 27, 6, LR, NV, 1.4)); if (s.m) B.forEach((t, i) => g += C(X(t), 114 - (i % 2) * 9, 4.8, VD, NV, 1));
    g += Ln(X(s.t), 16, X(s.t), 120, VM, 2.4) + T(Math.min(300, Math.max(82, X(s.t))), 12, 'amanhã', { fs: 11.5, c: VM });
    return { f: [360, 164, g], n: (!s.m ? '<b>Estragou no frio e estragou no calor.</b> Parece azar. Faltam pontos.' : s.t < 11 ? '<b>Nunca se voou aí.</b> À esquerda de todos os pontos só há esperança.' : s.t < 18 ? '<b>Quatro voos nesta zona. Quatro estragos.</b>' : '<b>Vinte voos deste lado. Três estragos.</b> Ainda é muito, mas é outra coisa.') + ' <span class="muted">Os totais (4 de 4, 3 de 20) são do relatório oficial. A posição de cada ponto e o tamanho do estrago são aproximados.</span>' };
  });
};

HW.teste77 = function (el) {
  cena(el, [{ id: 'p', r: 'Papel feito em', a: 1930, b: 1980, v: 1960, fmt: v => String(v) }, { id: 'e', r: 'Repete erros de um livro de depois', op: ['não', 'sim'], v: 1 }, { id: 'a', r: 'Letra comparada com', op: ['outra falsa', 'uma carta segura'], v: 0 }, { id: 'l', r: 'Letra', op: ['parecida', 'diferente'], v: 0 }], s => {
    const t = [s.p <= 1945, !s.e, s.a ? !s.l : null], N = ['papel', 'texto', 'letra'], bad = t.filter(v => v === false).length; let g = R(0, 0, 360, 164, s.p > 1950 ? '#2B2540' : '#E8DCC4'); const cl = s.p > 1950 ? '#fff' : NV;
    g += R(26, 34, 84, 104, s.p > 1950 ? '#D8D0FF' : '#EBDDB8', { s: NV, w: 1.8, r: 3 }); for (let i = 0; i < 7; i++) g += Ln(36, 50 + i * 12, 98 - (i * 13) % 27, 50 + i * 12, '#5B6470', 1.4); g += T(68, 24, String(s.p), { fs: 14, c: cl }) + T(68, 156, s.p > 1950 ? 'brilha' : 'não brilha', { fs: 13, c: cl });
    t.forEach((v, i) => g += R(140, 26 + i * 40, 200, 30, v === null ? '#C9CDD3' : v ? VD : VM, { s: NV, w: 1.4, r: 6 }) + T(240, 46 + i * 40, N[i] + ': ' + (v === null ? 'não prova nada' : v ? 'combina' : 'não combina'), { fs: 13.5, c: v === null ? NV : '#fff' }));
    return { f: [360, 164, g], n: (bad ? '<b>Falso.</b> ' + (bad > 1 ? 'Basta uma prova. Aqui há mais.' : 'Uma prova chega.') + ' A revista já está nas bancas.' : t[2] === null ? '<b>Ainda não se sabe.</b> A amostra veio da mesma gaveta que o caderno.' : '<b>Passou nos três.</b> Não quer dizer que diga a verdade. Quer dizer que é velho.') + ' <span class="muted">Três testes simplificados, para um diário que se diz de antes de 1945. Os peritos fazem muitos mais.</span>' };
  });
};

HW.pedras77 = function (el) {
  cena(el, [{ id: 'p', r: 'Passos na encosta', a: 0, b: 40, v: 0 }, { id: 'v', r: 'Olhar', op: ['a cena toda', 'só as pedras'], v: 0 }], s => {
    const q = (ox, d, road) => { let g = R(ox, 14, 164, 118, '#E9DDC4', { s: NV, w: 1.6 }) + Pg([[ox, 60], [ox + 70, 44], [ox + 96, 132], [ox, 132]], '#C9AE82') + Pg([[ox + 70, 44], [ox + 92, 44], [ox + 150, 132], [ox + 96, 132]], '#E3CFA6', '#8A6A3E', 1); const B = road ? [[104, 116], [94, 84], [120, 122], [100, 98], [86, 64], [112, 104]] : [[84, 120], [74, 100], [80, 110], [70, 84], [66, 70], [88, 128]]; if (!s.v) B.forEach(b => g += C(ox + b[0], b[1], 4.4, '#3A3F47', NV, .8)); [[12, 70], [30, 66], [44, 78], [22, 88], [52, 62]].forEach((r, i) => g += Pg([[ox + r[0] + d * .25, r[1] + d], [ox + r[0] + 8 + d * .25, r[1] - 3 + d], [ox + r[0] + 11 + d * .25, r[1] + 5 + d], [ox + r[0] + 3 + d * .25, r[1] + 7 + d]], '#F6C445', NV, 1.2) + (s.v ? T(ox + r[0] + 6 + d * .25, r[1] - 6 + d, String(i + 1), { fs: 10 }) : '')); return g; }, d = s.p * .9;
    const g = R(0, 0, 360, 164, '#F6EEDD') + q(10, 0, 0) + q(186, d, 1) + T(92, 152, 'balas na vala', { fs: 13 }) + T(268, 152, 'balas na estrada', { fs: 13 });
    return { f: [360, 164, g], n: (!s.p ? '<b>As pedras estão no mesmo lugar.</b> Assim não se sabe qual veio antes.' : s.p < 12 ? '<b>Mexeram-se um pouco, para baixo.</b> Foi uma diferença assim, pequena, que alguém viu.' : '<b>Desceram muito.</b> Passou por ali um batalhão, ou alguém com pressa.') + (s.p ? ' Pedra não sobe: a da direita é a segunda.' : '') + ' <span class="muted">Desenho simplificado; o movimento está aumentado. São cinco pedras, como na descoberta.</span>' };
  });
};

HW.tempo77 = function (el) {
  cena(el, [{ id: 'r', r: 'Redação (min)', a: 20, b: 120, v: 60, st: 5 }, { id: 'q', r: 'Cada questão (min)', a: 1, b: 6, v: 3, st: .5 }, { id: 'f', r: 'Folha de respostas (min)', a: 0, b: 30, v: 10, st: 5 }], s => {
    const sob = Math.max(0, 240 - s.r - s.f), n = Math.min(63, Math.floor(sob / s.q)), res = Math.max(0, sob - n * s.q), W = 320 / 240; let g = R(0, 0, 360, 164, '#E3ECE6') + R(20, 18, 320, 24, '#fff', { s: NV, w: 1.5 }) + R(20, 18, s.r * W, 24, LR) + R(20 + s.r * W, 18, n * s.q * W, 24, AZ) + R(20 + (s.r + n * s.q) * W, 18, s.f * W, 24, '#8E6BB8') + T(20 + s.r * W / 2, 34, 'redação', { fs: 11, c: '#fff' }) + (n * s.q > 50 ? T(20 + (s.r + n * s.q / 2) * W, 34, 'questões', { fs: 11, c: '#fff' }) : '');
    for (let i = 0; i < 63; i++) g += R(20 + (i % 21) * 10.4, 56 + Math.floor(i / 21) * 24, 8.4, 18, i < n ? '#5DBB7A' : '#fff', { s: NV, w: .9 }); g += T(294, 88, n + ' de 63', { fs: 20, c: n == 63 ? VD : VM }) + T(294, 108, 'questões', { fs: 12.5 }) + T(180, 150, 'sobram ' + fmt(res) + ' minutos', { fs: 13.5 });
    return { f: [360, 164, g], n: (!s.f ? '<b>As respostas ficaram no caderno.</b> Corretas, e ninguém as leu.' : n < 63 ? '<b>Ficaram ' + (63 - n) + ' por ler.</b> A última era a mais fácil.' : res > 40 ? '<b>Sobra tempo.</b> Releia as que riscou com pressa.' : '<b>Dá.</b> Justo, e dá.') + ' <span class="muted">A prova é a de 1998: 63 questões e uma redação em quatro horas. A sua pode ter outros números.</span>' };
  });
};

HW.mercator77 = function (el) {
  cena(el, [{ id: 'l', r: 'Latitude do país', a: 0, b: 75, v: 0, st: 5, fmt: v => v + '°' }, { id: 'p', r: 'Mapa', op: ['Mercator', 'que guarda áreas'], v: 0 }], s => {
    const r = s.l * Math.PI / 180, c = Math.cos(r), k = s.p ? 1 : 1 / (c * c), y = s.p ? Math.sin(r) * 62 : Math.log(Math.tan(Math.PI / 4 + r / 2)) * 34; const w = s.p ? 20 * c : 20, W = s.p ? 20 / Math.max(c, .5) : 20 / c, H = s.p ? 400 / W : W; let g = R(0, 0, 360, 164, '#F6EEDD') + R(14, 10, 200, 144, '#CDE8EE', { s: NV, w: 1.6 });
    for (let i = 0; i <= 75; i += 15) { const q = i * Math.PI / 180, z = s.p ? Math.sin(q) * 62 : Math.log(Math.tan(Math.PI / 4 + q / 2)) * 34; g += Ln(14, 128 - z, 214, 128 - z, i ? '#8CB8C8' : NV, i ? 1 : 2); } g += T(180, 142, 'equador', { fs: 11 }); const cy = Math.max(10 + H / 2, 128 - y); g += R(130 - W / 2, cy - H / 2, W, H, '#F6A04A', { s: NV, w: 1.6, r: 3 }) + R(50, 118, 20, 20, '#5DBB7A', { s: NV, w: 1.4, r: 3 });
    g += T(288, 40, 'área de verdade', { fs: 12.5 }) + T(288, 62, 'igual à do verde', { fs: 13, c: VD }) + T(288, 100, 'no mapa parece', { fs: 12.5 }) + T(288, 126, fmt(Math.round(k * 10) / 10) + (k < 1.95 ? ' vez' : ' vezes'), { fs: 22, c: k > 2 ? VM : NV });
    return { f: [360, 164, g], n: (s.p ? s.l > 50 ? '<b>Tem o tamanho certo e ficou achatado.</b> Algum preço se paga.' : '<b>Tamanho certo.</b> A forma quase não se queixa.' : s.l < 20 ? '<b>Perto do equador quase não muda.</b> É aí que está boa parte da África.' : s.l < 55 ? '<b>Já engordou.</b> E não comeu nada.' : '<b>Enorme.</b> Na parede da escola parece mandar no mundo.') + ' <span class="muted">O país é inventado. O aumento de área em Mercator é 1 ÷ cos² da latitude.</span>' };
  });
};

HW.dilema77 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
