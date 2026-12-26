// DidatiClick · História H75: simulações próprias (nevoa75, peixe75, filtro75, lixo75, muda75, ozonio75, sitio75, mesa75, dilema75)
HW.nevoa75 = function (el) {
  cena(el, [{ id: 'l', r: 'Lareiras acesas', a: 0, b: 100, v: 90, st: 5, fmt: v => v + '%' }, { id: 'v', r: 'Vento', a: 0, b: 10, v: 0 }, { id: 'c', r: 'Combustível', op: ['carvão ruim', 'gás'], v: 0 }], s => {
    const p = s.l * (s.c ? .08 : 1) / (1 + s.v * .6), m = Math.max(1, Math.round(4000 * Math.exp(-p / 11.5))), o = Math.min(.93, p / 95); let g = R(0, 0, 360, 164, '#BFE0EA') + C(318, 30, 13, '#F6C445'); for (let i = 0; i < 8; i++) { const x = 12 + i * 44, h = 48 + (i % 3) * 16; g += R(x, 130 - h, 34, h, ['#B4573A', '#D9C4A5', '#9A5B45'][i % 3], { s: NV, w: 1 }) + R(x + 22, 122 - h, 6, 10, '#5B6470', { s: NV, w: .8 }) + R(x + 7, 140 - h, 8, 11, '#F6E6A2', { s: NV, w: .6 }); }
    g += R(0, 130, 360, 34, '#8E949C') + `<rect x="0" y="0" width="360" height="164" fill="#B9AE86" opacity="${o.toFixed(2)}"/>` + R(96, 136, 168, 24, '#fff', { s: NV, w: 1, r: 4 }) + T(180, 153, 'vê-se a ' + (m > 999 ? (m / 1000).toFixed(1).replace('.', ',') + ' km' : m + ' m'), { fs: 14, c: m < 20 ? VM : m < 400 ? LR : VD });
    return { f: [360, 164, g], n: (m < 10 ? '<b>Não vê os sapatos.</b> Vá com a mão na parede. A parede acaba.' : m < 200 ? '<b>Pigarro.</b> Dizem que é a estação do ano.' : s.c ? '<b>Limpo.</b> A casa está quente do mesmo jeito. Custou um aquecedor.' : s.v > 4 ? '<b>O vento levou.</b> Levou para alguém.' : '<b>Vê-se longe.</b> E faz frio dentro de casa.') + ' <span class="muted">Modelo inventado. Em 1952 houve cinco dias quase sem vento, com muito carvão.</span>' };
  });
};

HW.peixe75 = function (el) {
  cena(el, [{ id: 'm', r: 'Sai do cano', a: 0, b: 10, v: 3 }, { id: 'd', r: 'Aumenta por degrau', a: 2, b: 10, v: 6, fmt: v => v + '×' }, { id: 'p', r: 'Peixe por semana', a: 0, b: 21, v: 10 }], s => {
    const N = ['água', 'lodo', 'marisco', 'peixe', 'tigela'], V = [s.m, s.m * s.d, s.m * s.d * s.d, s.m * s.d ** 3]; const t = V[3] * s.p / 7; V.push(t); let g = R(0, 0, 360, 164, '#D5E6EE'); V.forEach((v, i) => { const h = v > 0 ? 6 + Math.log10(1 + v) * 24 : 0; g += R(22 + i * 66, 126 - h, 44, h, ['#8CC5EC', '#7FCB93', '#F6C445', LR, VM][i], { s: NV, w: 1.2, r: 3 }) + T(44 + i * 66, 120 - h, fmt(Math.round(v)), { fs: 11.5 }) + T(44 + i * 66, 143, N[i], { fs: 11.5 }); });
    return { f: [360, 164, g + Ln(10, 126, 350, 126, NV, 1.2)], n: (!s.m ? '<b>O cano está limpo.</b> Os gatos dormem ao sol.' : !s.p ? '<b>Não come peixe.</b> Então come o quê? Moram na beira do mar.' : t > 1000 ? '<b>As mãos tremem.</b> Deixa cair a tigela. O gato lambe o chão.' : t > 200 ? '<b>Um formigamento nos dedos.</b> Deve ser cansaço.' : '<b>Por enquanto, nada.</b> O corpo guarda e não avisa.') + ' <span class="muted">Unidades inventadas; as barras crescem menos que os números, para caberem. O que se junta, de degrau em degrau, é o mercúrio.</span>' };
  });
};

HW.filtro75 = function (el) {
  cena(el, [{ id: 'f', r: 'Filtros', a: 0, b: 98, v: 30, st: 2, fmt: v => v + '%' }, { id: 'a', r: 'Anos', a: 0, b: 30, v: 10 }, { id: 'c', r: 'Fiscal', op: ['não passa', 'passa e multa'], v: 0 }], s => {
    const ef = s.f * (s.c ? 1 : Math.max(.15, 1 - s.a * .06)), t = Math.round(1000 * (1 - ef / 100)), q = Math.min(1, s.a / 25) * Math.max(0, 1 - t / 500), o = t / 1000; let g = R(0, 0, 360, 164, '#BFE0EA') + Pg([[0, 96], [60, 40], [120, 76], [190, 30], [250, 70], [250, 164], [0, 164]], '#A08A5E', NV, 1.2); for (let i = 0; i < 24; i++) { const x = 12 + (i % 12) * 20, y = 104 - (i % 4) * 7 + Math.floor(i / 12) * 14; g += Ln(x, y, x, y - 13, '#5B3A1E', 1.8) + (i < q * 24 ? C(x, y - 15, 7, '#3F7F4A', NV, .8) : ''); }
    g += R(0, 128, 250, 36, '#A9A07A') + `<rect x="0" y="0" width="250" height="128" fill="#D9A441" opacity="${(o * .62).toFixed(2)}"/>`; [30, 110, 190].forEach(x => g += R(x, 128, 34, 22, '#9AA3AD', { s: NV, w: 1 }) + R(x + 22, 108, 8, 22, '#5B6470', { s: NV, w: 1 }) + C(x + 27, 100, 4 + o * 10, '#6E6A72')); if (q > .5) g += '<path d="M150 22 q6 -7 11 0 q5 -7 11 0" fill="none" stroke="#10245C" stroke-width="2"/>';
    g += T(306, 62, fmt(t), { fs: 24, c: t > 500 ? VM : t > 100 ? LR : VD }) + T(306, 80, 'toneladas', { fs: 12 }) + T(306, 95, 'por dia', { fs: 12 });
    return { f: [360, 164, g], n: (!s.c && s.f > 40 && s.a > 5 ? '<b>Os filtros envelhecem.</b> Ninguém os troca, porque ninguém vai ver.' : t > 700 ? '<b>O céu é amarelo.</b> Os visitantes perguntam se vai chover.' : q > .5 ? '<b>Um pássaro.</b> Ela não disse nada a ninguém, para não o espantar.' : t < 100 ? '<b>O ar melhorou.</b> A mata ainda não acredita. Espere uns anos.' : '<b>Melhor que ontem.</b> Os olhos ainda ardem de manhã.') + ' <span class="muted">Modelo. A estimativa de 1 000 toneladas por dia e os 98% controlados são de Cubatão; o resto é inventado.</span>' };
  });
};

HW.lixo75 = function (el) {
  cena(el, [{ id: 'p', r: 'Pessoas na casa', a: 1, b: 10, v: 4 }, { id: 's', r: 'Separa os recicláveis', a: 0, b: 100, v: 20, st: 10, fmt: v => v + '%' }, { id: 'c', r: 'Restos de comida', op: ['no saco', 'compostagem'], v: 0 }], s => {
    const t = s.p * 7, r = t * .35 * s.s / 100, c = s.c ? t * .45 : 0, a = t - r - c, P = [[r, AZ, 'reciclado'], [c, '#5DBB7A', 'adubo'], [a, '#5B6470', 'enterrado']]; let g = R(0, 0, 360, 164, '#F3EFE4'), k = 0; const u = Math.max(1, t / 70), n = Math.round(t / u); let lim = [r / u, (r + c) / u]; for (let i = 0; i < n; i++) g += R(16 + (i % 14) * 16, 20 + Math.floor(i / 14) * 22, 13, 17, i < Math.round(lim[0]) ? AZ : i < Math.round(lim[1]) ? '#5DBB7A' : '#5B6470', { s: NV, w: .8, r: 3 });
    P.forEach((q, i) => g += T(302, 36 + i * 44, q[0].toFixed(1).replace('.', ',') + ' kg', { fs: 17, c: q[1] == '#5DBB7A' ? VD : q[1] }) + T(302, 51 + i * 44, q[2], { fs: 12 })); g += T(128, 152, fmt(t) + ' kg numa semana', { fs: 12.5 });
    return { f: [360, 164, g], n: (a / t > .9 ? '<b>Tudo no mesmo saco.</b> O papel seco molhou-se no feijão. Ninguém mais o quer.' : a / t < .3 ? '<b>Quase nada vai para o buraco.</b> O vizinho pede um pouco da terra.' : s.c ? '<b>Uma caixa com minhocas.</b> Primeiro ninguém queria chegar perto. Agora têm nome.' : '<b>Um saco menor.</b> O catador agradece o que vem limpo.') + ' <span class="muted">Conta inventada: 1 kg por pessoa por dia, 45% de restos e 35% de recicláveis. No Brasil, em 2025, a triagem recebeu 8,8%.</span>' };
  });
};

HW.muda75 = function (el) {
  cena(el, [{ id: 'p', r: 'Pessoas', a: 1, b: 100, v: 30 }, { id: 'm', r: 'Mudas de cada uma', a: 1, b: 50, v: 20 }, { id: 'c', r: 'Depois da festa', op: ['vão embora', 'regam e cercam'], v: 0 }], s => {
    const n = s.p * s.m, v = s.c ? .8 : .15, a = Math.round(n * v); let g = R(0, 0, 360, 164, '#F6E3C2') + R(0, 60, 250, 104, '#C98F5A'); for (let i = 0; i < 60; i++) { const x = 16 + (i % 12) * 19.5, y = 82 + Math.floor(i / 12) * 18, on = (i * 37) % 60 < v * 60; if (i < Math.max(1, n / 5000 * 60)) g += Ln(x, y, x, y - 9, on ? '#2F6B3A' : '#8A6A4A', 1.6) + (on ? C(x, y - 11, 6, '#3F7F4A', NV, .7) : ''); }
    g += T(306, 48, fmt(n), { fs: 20 }) + T(306, 64, 'mudas', { fs: 12 }) + T(306, 104, fmt(a), { fs: 24, c: s.c ? VD : VM }) + T(306, 121, 'vivas em 3 anos', { fs: 12 });
    return { f: [360, 164, g], n: (!s.c ? '<b>Houve discurso e fotografia.</b> Depois houve cabras.' : n < 50 ? '<b>Poucas, e conhecem-se todas.</b> Uma está torta. Deixaram-na assim.' : '<b>Regam ao fim da tarde.</b> Conversam. É disso que o governo não gosta.') + ' <span class="muted">As partes que vingam, 15% e 80%, são inventadas para comparar. O movimento de Maathai conta mais de 51 milhões de árvores.</span>' };
  });
};

HW.ozonio75 = function (el) {
  cena(el, [{ id: 'a', r: 'Ano do acordo', a: 1975, b: 2030, v: 1987, fmt: v => String(v) }, { id: 'p', r: 'Países que cumprem', a: 0, b: 100, v: 100, st: 5, fmt: v => v + '%' }], s => {
    const Y = []; let c = 0, fim = 0, pk = 0; for (let y = 1960; y <= 2120; y++) { const base = y < 1960 ? 0 : Math.min(1.1, (y - 1960) * .04), e = y < s.a ? base : base * (1 - s.p / 100 * Math.min(1, (y - s.a) / 12)); c = c * .988 + e * .62; Y.push(c); if (c > pk) pk = c; else if (!fim && y > s.a && c < 4.83) fim = y; } const X = i => 16 + i * 1.48, y0 = 140, k = 108 / 45; let g = R(0, 0, 360, 164, '#26375F'); const d = Y.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + (y0 - Math.min(45, v) * k).toFixed(1)).join(''); g += `<path d="${d} L${X(160)} ${y0} L${X(0)} ${y0}Z" fill="#8CC5EC" opacity=".55"/><path d="${d}" fill="none" stroke="#fff" stroke-width="2"/>` + Ln(16, y0, 254, y0, '#fff', 1) + Ln(X(s.a - 1960), 20, X(s.a - 1960), y0, '#F6C445', 1.4) + T(X(0), 156, '1960', { fs: 10, c: '#fff', a: 'start' }) + T(X(160), 156, '2120', { fs: 10, c: '#fff', a: 'end' }) + T(135, 14, 'gás no céu', { fs: 11, c: '#fff' });
    g += T(308, 66, fim ? String(fim) : 'nunca', { fs: 23, c: fim ? '#A8E0B8' : '#FF8A7A' }) + T(308, 84, fim ? 'volta a 1980' : 'até 2120', { fs: 11.5, c: '#fff' });
    return { f: [360, 164, g], n: (!fim ? '<b>Não fecha.</b> Chapéu, óculos, creme, e sair só à tardinha.' : fim < 2050 ? '<b>Cedo.</b> Ninguém saberia que houve perigo. Diriam que foi exagero.' : fim < 2076 ? '<b>Os netos veem.</b> Não vão notar, e é esse o sucesso.' : '<b>Mais uma geração à espera.</b> Cada ano de reunião custa vários de céu.') + ' <span class="muted">Modelo simples, ajustado para dar perto de 2066 com o acordo de 1987. As outras datas só servem para comparar.</span>' };
  });
};

HW.sitio75 = function (el) {
  cena(el, [{ id: 'n', r: 'Espécies', a: 1, b: 20, v: 1 }, { id: 'p', r: 'Poda', a: 0, b: 4, v: 2, fmt: v => v + '×/ano' }, { id: 'c', r: 'Chuva', op: ['boa', 'falha', 'com praga'], v: 0 }], s => {
    const c0 = s.n == 1 ? 100 : 55, D = []; let solo = 60; for (let a = 1; a <= 10; a++) { solo = Math.max(10, Math.min(100, solo + (s.n - 5) * .45 + s.p * (s.n > 3 ? 1.6 : .3) - 2)); let y = c0 * (s.n == 1 ? 1 : 1 + Math.min(1, a / 8) * .7 * Math.min(1, s.n / 8)) * (solo / 60); if (s.c == 1 && a % 3 == 0) y *= .3 + solo / 200 + Math.min(.2, s.n / 60); if (s.c == 2 && a % 4 == 0) y *= 1 - 1 / s.n; D.push(Math.max(0, y)); } const mx = 170; let g = R(0, 0, 360, 164, '#EAF1DF') + Ln(16, 130, 250, 130, NV, 1.3); D.forEach((v, i) => { const h = Math.min(108, v / mx * 108); g += R(22 + i * 23, 130 - h, 16, h, v < 35 ? VM : s.n == 1 ? '#D9A441' : '#5DBB7A', { s: NV, w: 1 }) + T(30 + i * 23, 143, i + 1, { fs: 10.5 }); });
    const t = Math.round(D.reduce((a, b) => a + b, 0)); g += T(134, 158, 'colheita, ano a ano', { fs: 11 }) + T(306, 50, fmt(t), { fs: 21 }) + T(306, 66, 'em dez anos', { fs: 11.5 }) + T(306, 102, Math.round(solo) + '%', { fs: 21, c: solo < 40 ? VM : solo < 70 ? LR : VD }) + T(306, 118, 'saúde do solo', { fs: 11.5 });
    return { f: [360, 164, g], n: (s.n == 1 && s.c == 2 ? '<b>No quarto ano, nada.</b> No quinto pediu dinheiro emprestado.' : s.n == 1 ? '<b>Começa alto.</b> É fácil de colher e de vender. A terra vai ficando clara.' : solo > 85 ? '<b>O chão está fofo.</b> Um riacho que ele não conhecia apareceu perto da cerca.' : s.p == 0 && s.n > 6 ? '<b>Um mato.</b> Sem poda, as altas roubam a luz das outras.' : '<b>Colhe um pouco de cada coisa.</b> A vizinha troca ovos por banana.') + ' <span class="muted">Modelo inventado para comparar. Na vida real contam a terra, o mercado e quantas pessoas há para trabalhar.</span>' };
  });
};

HW.mesa75 = function (el) {
  cena(el, [{ id: 't', r: 'Força do texto', a: 0, b: 10, v: 6 }, { id: 'd', r: 'Ajuda aos pobres', a: 0, b: 10, v: 3 }, { id: 'r', r: 'Regra', op: ['consenso', 'três quartos'], v: 0 }], s => {
    let sim = 0, g = R(0, 0, 360, 164, '#26375F'); for (let i = 0; i < 60; i++) { const tp = i % 10, z = (i * 37) % 10 / 10, ok = tp < 2 ? s.t <= 1 + z * 2.4 : tp < 7 ? s.d >= s.t * .55 + z * 2 - .5 : tp < 9 ? s.d + s.t * .2 <= 8 + z * 3 : s.t >= 4 + z * 2; if (ok) sim++; const a = Math.PI * (1.08 + .84 * (i % 20) / 19), r = 62 + Math.floor(i / 20) * 20; g += C(130 + Math.cos(a) * r, 138 + Math.sin(a) * r, 6, ok ? '#7FCB93' : '#E9786A', '#fff', .8); }
    const ap = s.r ? sim >= 45 : sim == 60; g += T(130, 132, sim + ' de 60', { fs: 17, c: '#fff' }) + T(304, 72, ap ? 'aprovado' : 'sem acordo', { fs: 16, c: ap ? '#A8E0B8' : '#FF8A7A' }) + T(304, 92, 'efeito: ' + (ap ? Math.round(s.t * 10 * (s.r ? sim / 60 : 1)) : 0) + '%', { fs: 13, c: '#fff' });
    return { f: [360, 164, g], n: (ap && s.t < 2 ? '<b>Todos aplaudem.</b> O texto diz que é preciso fazer alguma coisa.' : ap ? '<b>Bate o martelo.</b> Os que votaram contra já telefonam para casa.' : sim > 54 ? '<b>Faltam ' + (60 - sim) + '.</b> São quatro da manhã. Alguém pede para trocar “deve” por “pode”.' : s.d < 3 && s.t > 3 ? '<b>Os pobres dizem não.</b> Perguntam quem paga, e olham para os ricos.' : '<b>Não há acordo.</b> Enrolam-se os cabos.') + ' <span class="muted">Assembleia inventada, com 60 países de quatro tipos. Na COP a decisão é por consenso.</span>' };
  });
};

HW.dilema75 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
