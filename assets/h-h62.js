// DidatiClick · História H62: simulações próprias (sal62, linha62, ano62, arquivo62, cobre62, guerra62, franco62, dilema62)
const gente62 = (x, y, c, h, p, k) => C(x, y - 42 * h, 8 * h, p || '#7A4A2C', NV, 1.2) + `<path d="M${x - 8 * h} ${y - 43 * h} a${8 * h} ${8 * h} 0 0 1 ${16 * h} 0z" fill="${k || '#1C120B'}"/><path d="M${x - 11 * h} ${y} L${x - 8 * h} ${y - 34 * h} H${x + 8 * h} L${x + 11 * h} ${y}Z" fill="${c}" stroke="${NV}" stroke-width="1.2"/>`;

HW.sal62 = function (el) {
  cena(el, [{ id: 'i', r: 'Imposto por quilo', a: 0, b: 10, v: 5 }, { id: 's', r: 'Ganho por dia', a: 5, b: 100, v: 10, st: 5 }], s => {
    const kg = 24, tot = kg * s.i, d = Math.round(tot / s.s * 10) / 10; let g = R(0, 0, 360, 140, '#F1E3BE') + R(0, 116, 360, 24, '#D9B97E'); for (let i = 0; i < 30; i++) { const on = i < d; g += R(14 + (i % 10) * 20, 14 + Math.floor(i / 10) * 24, 17, 20, on ? VM : '#fff', { s: NV, w: 1, r: 2 }); }
    g += T(112, 104, 'dias de trabalho só para o imposto', { fs: 10.5 }) + Pg([[226, 116], [258, 116], [242, 96]], '#fff', NV, 1.2) + gente62(292, 124, '#fff', 1.3, '#B07A4E') + gente62(330, 124, '#7A2A2A', .9, '#B07A4E') + T(290, 40, fmt(d) + (d < 2 ? ' dia' : ' dias'), { fs: 19, c: d > 10 ? VM : AZ });
    return { f: [360, 140, g], n: (s.i == 0 ? '<b>Sem imposto.</b> O mar continua a fazer sal, como antes.' : d > 14 ? '<b>Meio mês pelo sal.</b> Come-se sem ele, e quem trabalha ao sol adoece.' : s.s >= 60 ? '<b>Para este, quase nada.</b> Ele assina o decreto e almoça.' : '<b>Pequeno, dizem.</b> Pequeno para quem?') + ` O ano custa ${fmt(tot)} moedas de imposto. <span class="muted">Valores em moedas. Família inventada, com 24 quilos de sal por ano.</span>` };
  });
};

HW.linha62 = function (el) {
  cena(el, [{ id: 'x', r: 'Lugar da linha', a: 0, b: 10, v: 5 }, { id: 'm', r: 'Aldeias misturadas', op: ['pouco', 'bastante', 'muito'], v: 1 }], s => {
    const k = [.9, .32, .12][s.m]; let g = R(0, 0, 360, 170, '#EFE8D6'), er = 0; for (let i = 0; i < 100; i++) { const c = i % 10, r = Math.floor(i / 10), p = 1 / (1 + Math.exp((c - 4.5) * k)), h = ((i * 37 + 11) % 100) / 100, a = h < p, esq = c < s.x, ok = a == esq; if (!ok) er++; const x = 30 + c * 22, y = 14 + r * 15.5; g += C(x, y, 5.4, a ? '#2F8F5B' : '#E08A2E', ok ? '#fff' : NV, ok ? .8 : 2.4); }
    const X = 19 + s.x * 22; g += Ln(X, 2, X, 164, VM, 3, '7 4') + C(272, 22, 5.4, '#2F8F5B') + T(284, 26, 'muçulmanas', { fs: 10, a: 'start' }) + C(272, 42, 5.4, '#E08A2E') + T(284, 46, 'hindus, siques', { fs: 10, a: 'start' }) + C(272, 62, 5.4, '#fff', NV, 2.4) + T(284, 66, 'lado errado', { fs: 10, a: 'start' }) + T(306, 112, er, { fs: 32, c: VM }) + T(306, 132, 'aldeias', { fs: 11 }) + T(306, 146, 'do lado errado', { fs: 11 });
    return { f: [360, 170, g], n: (s.x == 0 || s.x == 10 ? '<b>Um país só.</b> Você não riscou nada. Metade tem medo da outra.' : er < 12 ? '<b>Quase limpo.</b> Pena que nenhum lugar de verdade seja assim.' : er < 32 ? '<b>É o melhor que se consegue, ou perto.</b> Diga isso às aldeias marcadas.' : '<b>Mexa a linha.</b> Melhora de um lado e piora do outro.') + ' <span class="muted">Modelo inventado: cem aldeias. À esquerda da linha, Paquistão; à direita, Índia.</span>' };
  });
};

HW.ano62 = function (el) {
  const M = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'], P = [[0, 'Camarões', '#1F7A5C'], [3, 'Togo', '#D9A441'], [5, 'Senegal', '#1F7A5C'], [5, 'Mali', '#D9A441'], [5, 'Madagáscar', '#B4232A'], [5, 'Congo L.', '#1E4FA3'], [6, 'Somália', '#5FA8D3'], [7, 'Benim', '#1F7A5C'], [7, 'Níger', '#E8863A'], [7, 'Alto Volta', '#22222C'], [7, 'C. do Marfim', '#E8863A'], [7, 'Chade', '#1E4FA3'], [7, 'Centro-Afr.', '#1E4FA3'], [7, 'Congo B.', '#1F7A5C'], [7, 'Gabão', '#D9A441'], [9, 'Nigéria', '#1F7A5C'], [10, 'Mauritânia', '#1F7A5C']];
  cena(el, [{ id: 'm', r: 'Mês de 1960', a: 0, b: 11, v: 0, fmt: v => M[v] }], s => {
    const n = P.filter(p => p[0] <= s.m).length, novos = P.filter(p => p[0] == s.m).map(p => p[1]); let g = R(0, 0, 360, 176, '#F6EBD2'); P.forEach((p, i) => { const x = 10 + (i % 6) * 58, y = 12 + Math.floor(i / 6) * 48, on = p[0] <= s.m; g += Ln(x, y, x, y + 32, '#7A5230', 2.4) + (on ? R(x + 1, y + 1, 28, 17, p[2], { s: p[0] == s.m ? LR : NV, w: p[0] == s.m ? 2.6 : 1 }) : '') + T(x + 24, y + 42, on ? p[1] : '', { fs: 8.2 }); }); g += T(180, 169, `países independentes na África: ${9 + n}`, { fs: 13, c: AZ });
    return { f: [360, 176, g], n: (s.m == 7 ? '<b>Oito em agosto.</b> A costureira de bandeiras dorme na oficina.' : novos.length ? `<b>Neste mês:</b> ${novos.join(', ')}.` : '<b>Nenhuma neste mês.</b> Em algum escritório ensaiam um hino.') + (s.m == 1 ? ' Um primeiro-ministro inglês fala do vento da mudança.' : s.m == 2 ? ' Na África do Sul, a polícia atira na multidão em Sharpeville.' : s.m == 11 ? ' A ONU aprova uma declaração contra o colonialismo. Nenhum voto contra, e abstenções de quem se esperava.' : '') + ' <span class="muted">Cores só para enfeite, não são as bandeiras. Senegal e Mali nasceram juntos em junho e se separaram em agosto. Alto Volta é hoje Burkina Faso. Congo L., capital Léopoldville; Congo B., capital Brazzaville.</span>' };
  });
};

HW.arquivo62 = function (el) {
  cena(el, [{ id: 'q', r: 'Queimar', a: 0, b: 100, v: 40, st: 10, fmt: v => v + '%' }, { id: 'l', r: 'Do resto, levar de avião', a: 0, b: 100, v: 50, st: 10, fmt: v => v + '%' }, { id: 'a', r: 'Ano', op: ['1964', '2010', '2013'], v: 0 }, { id: 't', r: 'Testemunhas', op: ['caladas', 'falam'], v: 1 }], s => {
    const q = s.q, l = Math.round((100 - q) * s.l / 100), f = 100 - q - l, sab = Math.min(100, Math.round(f * .7 + (s.a == 2 ? l * .7 : 0) + (s.t ? 25 : 0))); let g = R(0, 0, 360, 150, '#E9E2D2'); const col = (x, n, c, t) => { let o = ''; for (let i = 0; i < Math.round(n / 5); i++) o += R(x + (i % 4) * 15, 92 - Math.floor(i / 4) * 13, 13, 11, c, { s: NV, w: .8 }); return o + T(x + 29, 120, t, { fs: 11 }) + T(x + 29, 136, n + '%', { fs: 12 }); };
    g += col(14, q, '#4A4540', 'cinza') + col(94, l, s.a == 2 ? '#E3BC4A' : '#8E9AA8', s.a == 2 ? 'aberto' : 'escondido') + col(174, f, '#CFE0C9', 'ficou') + R(272, 16, 28, 88, '#fff', { s: NV, w: 1.4 }) + R(272, 104 - sab * .88, 28, sab * .88, sab < 40 ? VM : VD) + T(286, 120, 'o que se sabe', { fs: 10.5 }) + T(286, 136, sab + '%', { fs: 12 });
    return { f: [360, 150, g], n: (q == 100 ? '<b>Tudo cinza.</b> Um dia alguém vai perguntar para que tanto fósforo.' : s.a == 1 && l > 0 ? '<b>Um advogado pergunta se há papéis.</b> Respondem que não encontram nada.' : s.a == 2 && l > 0 ? '<b>Abriram os caixotes.</b> Os velhos tinham razão.' : '<b>Quem chega ao arquivo novo acha prateleiras vazias</b> e etiquetas muito bem escritas.') + (s.t ? '' : ' Ninguém fala. Perguntaram a alguém?') + ' <span class="muted">Porcentagens inventadas. Reais: a queima, as 1 500 pastas enviadas de avião em 1963 e a revelação em 2011.</span>' };
  });
};

HW.cobre62 = function (el) {
  cena(el, [{ id: 'm', r: 'Parte da mina na renda', a: 10, b: 80, v: 50, st: 10, fmt: v => v + '%' }, { id: 'e', r: 'A empresa leva', a: 0, b: 90, v: 60, st: 10, fmt: v => v + '%' }, { id: 's', r: 'A província', op: ['fica', 'se separa'], v: 0 }], s => {
    const mina = s.m * (1 - s.e / 100), res = 100 - s.m, tem = Math.round(s.s ? res : res + mina), W = v => v * 1.9; let g = R(0, 0, 360, 150, '#EAF1E2') + Pg([[20, 30], [96, 14], [148, 44], [152, 92], [110, 118], [50, 112], [16, 76]], '#A9C48C', NV, 1.6) + `<g transform="translate(${s.s ? 14 : 0} ${s.s ? 18 : 0})">` + Pg([[152, 92], [110, 118], [96, 100], [112, 78], [150, 70]], '#D9863A', NV, 1.8) + T(128, 100, 'mina', { fs: 10, c: '#fff' }) + '</g>';
    g += T(268, 24, 'o governo tem', { fs: 11.5 }) + R(178, 34, 174, 18, '#fff', { s: NV, w: 1.2 }) + R(178, 34, tem * 1.74, 18, tem < 45 ? VM : VD) + T(268, 76, tem + ' de 100', { fs: 17, c: tem < 45 ? VM : VD }) + T(268, 104, 'a empresa tem ' + Math.round(s.m * s.e / 100), { fs: 11.5 }) + T(268, 124, s.s ? 'a província tem ' + Math.round(mina) : '', { fs: 11.5 });
    return { f: [360, 150, g], n: (s.s ? (s.m >= 50 ? '<b>O país acorda pela metade.</b> Os soldados não recebem. A província tem hino, selo e conselheiros estrangeiros.' : '<b>Perdem uma província.</b> Dói, mas pagam os professores.') : s.e >= 70 ? '<b>A mina está no mapa.</b> O lucro, não.' : '<b>Juntos.</b> Alguém, na empresa, estuda o mapa da província.') + ' <span class="muted">Números inventados. Katanga ficou separada do Congo de julho de 1960 a janeiro de 1963.</span>' };
  });
};

HW.guerra62 = function (el) {
  cena(el, [{ id: 'g', r: 'Para a guerra', a: 0, b: 60, v: 40, st: 5, fmt: v => v + '%' }, { id: 'a', r: 'Anos', a: 1, b: 13, v: 9 }], s => {
    const o = 100 - s.g, esc = Math.round(o * .15), sau = Math.round(o * .15), out = o - esc - sau, can = Math.min(100, Math.round(s.a * s.g / 5.2)); let x = 10, g = R(0, 0, 360, 140, '#F4F1E8') + T(180, 18, 'cada 100 moedas do governo', { fs: 11.5 }); [[s.g, '#5F6B3E', 'guerra'], [esc, AZ, 'escola'], [sau, VD, 'saúde'], [out, '#B9B2A4', 'o resto']].forEach(([v, c, n]) => { const w = v * 3.4; g += R(x, 28, w, 34, c, { s: '#fff', w: 1 }) + (w > 38 ? T(x + w / 2, 43, n, { fs: 10, c: '#fff' }) + T(x + w / 2, 57, v, { fs: 11, c: '#fff' }) : w > 0 ? T(x + w / 2, 50, v, { fs: 10.5, c: '#fff' }) : ''); x += w; });
    g += T(14, 90, 'cansaço dos soldados', { fs: 11, a: 'start' }) + R(14, 98, 232, 14, '#fff', { s: NV, w: 1 }) + R(14, 98, 2.32 * can, 14, can > 80 ? VM : '#D9A441'); if (can > 80) { [276, 300, 324].forEach((x, i) => g += Ln(x, 128, x, 98, '#4E8B4A', 2.6) + C(x, 94, 8, '#D4213D', NV, 1) + C(x, 94, 3.5, '#F08A8A')); }
    return { f: [360, 140, g], n: (can > 80 ? '<b>Os capitães se reúnem às escondidas.</b> Numa madrugada, uma canção no rádio dá o sinal, e uma mulher distribui os cravos que sobraram do restaurante.' : s.g >= 40 ? '<b>Quase metade vai para a mata.</b> Os rapazes que podem fogem para a França.' : s.g == 0 ? '<b>Sem guerra.</b> Era preciso dizer que tinham perdido. Ninguém queria ser o primeiro.' : '<b>Uma guerra pequena</b>, dizem no jornal, que passou pela censura.') + ' <span class="muted">Reais: 40% do orçamento nos anos 1970 e treze anos de guerra. A divisão do resto e o cansaço são inventados.</span>' };
  });
};

HW.franco62 = function (el) {
  cena(el, [{ id: 'e', r: 'Preço em euros', a: 1, b: 20, v: 4, fmt: v => v + ' €' }, { id: 'v', r: 'A moeda africana', op: ['presa ao euro', 'perde metade', 'ganha força'], v: 0 }], s => {
    const t = [656, 1312, 525][s.v], p = s.e * t, cac = [10, 14, 8][s.v]; let g = R(0, 0, 360, 146, '#F6EBD2') + C(50, 46, 26, '#D9A441', NV, 1.8) + T(50, 53, '1 €', { fs: 18 }) + Ln(84, 46, 112, 46, NV, 2) + Pg([[112, 40], [122, 46], [112, 52]], NV) + R(130, 28, 96, 38, '#CFE0C9', { s: NV, w: 1.4, r: 3 }) + T(178, 52, fmt(t) + ' F', { fs: 16 });
    g += T(118, 96, 'remédio importado', { fs: 11 }) + T(118, 122, fmt(p) + ' francos', { fs: 19, c: s.v == 1 ? VM : AZ }) + T(294, 34, 'cacau vendido fora', { fs: 11 }); for (let i = 0; i < cac; i++) g += `<ellipse cx="${256 + (i % 5) * 19}" cy="${56 + Math.floor(i / 5) * 27}" rx="7" ry="11" fill="#8E4A26" stroke="${NV}" stroke-width="1"/>`;
    return { f: [360, 146, g], n: ['<b>Tudo calmo.</b> O preço de hoje é o de ontem. Quem decide se continua assim mora longe.', '<b>O remédio dobra de preço.</b> O cacau fica barato para quem compra de fora, e vende-se mais.', '<b>O remédio barateia.</b> O cacau encarece, e o comprador telefona para outro país.'][s.v] + ' <span class="muted">O euro vale 656 francos CFA, valor oficial arredondado. As outras duas moedas e as vendas de cacau são inventadas.</span>' };
  });
};

HW.dilema62 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
