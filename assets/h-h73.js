// DidatiClick · História H73: simulações próprias (dobra73, prova73, salto73, porta73, baus73, bote73, agua73, alvo73, dilema73)
HW.dobra73 = function (el) {
  cena(el, [{ id: 'a', r: 'Aviões', a: 0, b: 60, v: 39 }, { id: 'c', r: 'Casas abertas', a: 0, b: 1500, v: 400, st: 50, fmt: v => fmt(v) }, { id: 's', r: 'Salões', a: 0, b: 20, v: 8 }], s => {
    const p = s.a * 167, l = s.c * 2 + s.s * 300, f = Math.max(0, p - l), w = x => x / 10020 * 320; let g = R(0, 0, 360, 164, '#E6EEF2') + T(20, 28, 'chegaram ' + fmt(p), { fs: 13, a: 'start' }) + R(20, 34, Math.max(1, w(p)), 20, AZ, { s: NV, w: 1 }) + T(20, 78, 'camas: ' + fmt(l), { fs: 13, a: 'start' }) + R(20, 84, w(s.c * 2), 20, '#D9A441', { s: NV, w: 1 }) + R(20 + w(s.c * 2), 84, w(s.s * 300), 20, '#C9A27C', { s: NV, w: 1 });
    g += T(180, 138, f ? fmt(f) + ' sem cama' : p ? 'todos têm onde dormir' : 'nenhum avião', { fs: 17, c: f ? VM : VD });
    return { f: [360, 164, g], n: (!p ? '<b>Uma terça-feira como as outras.</b>' : f > 2000 ? '<b>Falta muito.</b> Alguém telefona para a cidade vizinha.' : f ? '<b>Falta pouco.</b> Há bancos na igreja e ônibus parados.' : '<b>Couberam.</b> Uma senhora ficou com o quarto pronto e ninguém para ele. Está desapontada.') + ' <span class="muted">39 aviões trouxeram cerca de 6 500 pessoas; usamos 167 por avião. Duas camas por casa e 300 por salão são invenção nossa.</span>' };
  });
};

HW.prova73 = function (el) {
  cena(el, [{ id: 'v', r: 'Visitas dos inspetores', a: 0, b: 140, v: 70, st: 5 }, { id: 'd', r: 'Decisão', op: ['continuar a procurar', 'começar a guerra'], v: 0 }], s => {
    const c = Math.round(50 * Math.pow(.96, s.v)); let g = R(0, 0, 360, 164, '#EFE9DB'); for (let i = 0; i < 140; i++) g += R(16 + (i % 20) * 10.6, 18 + Math.floor(i / 20) * 14, 8.6, 11, i < s.v ? '#fff' : '#D9CFB8', { s: NV, w: .8 }) + (i < s.v ? T(20.3 + (i % 20) * 10.6, 27 + Math.floor(i / 20) * 14, '0', { fs: 8 }) : '');
    g += T(122, 140, 'lugares vistos: ' + s.v + ', armas: 0', { fs: 12 }) + T(298, 60, c + '%', { fs: 26, c: c > 30 ? VM : c > 8 ? LR : VD }) + T(298, 78, 'de suspeita', { fs: 12 }) + T(298, 116, s.d ? 'guerra' : 'espera', { fs: 17, c: s.d ? VM : VD });
    return { f: [360, 164, g], n: (s.d ? (s.v >= 70 ? '<b>Setenta zeros e uma guerra.</b> Foi mais ou menos assim.' : '<b>Começou.</b> Procurar-se-á depois, entre os escombros.') : !s.v ? '<b>Ninguém foi ver.</b> Metade acha que sim, metade acha que não.' : c < 5 ? '<b>Quase nada resta da suspeita.</b> Quem queria a guerra diz que estão bem escondidas.' : '<b>Mais um lugar vazio.</b> Um inspetor sacode a poeira do casaco.') + ' <span class="muted">A “suspeita” é um modelo inventado que cai um pouco a cada visita. Reais são as mais de 70 visitas sem achado antes de março de 2003.</span>' };
  });
};

HW.salto73 = function (el) {
  cena(el, [{ id: 'n', r: 'Tamanho do grupo', a: 100, b: 10000, v: 2000, st: 100, fmt: v => fmt(v) }, { id: 'c', r: 'Culpa-se', op: ['quem fez', 'todos'], v: 1 }], s => {
    const k = 19, t = 260, v = Math.min(t, Math.max(1, Math.round(k / s.n * t))), i0 = s.n - k; let g = R(0, 0, 360, 164, '#EEE8DA'); for (let i = 0; i < t; i++) g += C(18 + (i % 26) * 8.6, 18 + Math.floor(i / 26) * 13, 3.6, i < v ? VM : s.c ? '#E9A79A' : '#fff', NV, .7);
    g += T(302, 48, s.c ? fmt(i0) : '0', { fs: 25, c: s.c ? VM : VD }) + T(302, 66, 'inocentes', { fs: 12 }) + T(302, 81, 'acusados', { fs: 12 }) + T(302, 118, '1 em ' + fmt(Math.round(s.n / k)), { fs: 14 }) + T(302, 134, 'fez', { fs: 11.5 });
    return { f: [360, 164, g], n: (s.c ? '<b>“Eles.”</b> A palavra é curta e pesa sobre ' + fmt(i0) + ' pessoas que estavam noutro lugar.' : '<b>Dezenove.</b> Têm nome, passaporte e bilhete. Dá mais trabalho e acerta.') + ' <span class="muted">O grupo é inventado; dezenove é o número dos que tomaram os aviões em 2001. Cada ponto vale cerca de ' + fmt(Math.max(1, Math.round(s.n / t))) + (s.n / t < 1.5 ? ' pessoa' : ' pessoas') + '.</span>' };
  });
};

HW.porta73 = function (el) {
  cena(el, [{ id: 'a', r: 'Ano', a: 2019, b: 2026, v: 2023, fmt: v => String(v) }, { id: 'i', r: 'Idade dela', a: 7, b: 22, v: 14 }], s => {
    const e = s.i < 13 ? 0 : s.i < 19 ? 1 : 2, ok = [1, s.a < 2022, s.a < 2023]; let g = R(0, 0, 360, 164, '#E7DFCF') + R(0, 134, 360, 30, '#B59A78'); ['primária', 'secundária', 'universidade'].forEach((n, k) => { const x = 28 + k * 78; g += R(x, 48, 50, 86, ok[k] ? '#fff' : '#5B6470', { s: NV, w: k == e ? 3 : 1.4 }) + (ok[k] ? Pg([[x + 50, 48], [x + 50, 134], [x + 30, 142], [x + 30, 40]], '#8A5A34', NV, 1.3) : R(x + 4, 82, 42, 9, VM, { s: NV, w: 1 })) + T(x + 25, 34, n, { fs: 11 }); });
    g += T(305, 70, s.i + ' anos', { fs: 20 }) + T(305, 94, ok[e] ? 'pode entrar' : 'não entra', { fs: 14, c: ok[e] ? VD : VM });
    const n = 2022 - (s.a - s.i); return { f: [360, 164, g], n: (ok[e] ? (e == 0 && s.a > 2021 ? '<b>Pode, por enquanto.</b> Sabe quantos anos faltam para os treze. Conta-os ao contrário.' : '<b>Entra.</b> Tem prova de geografia e não estudou.') : '<b>A porta está fechada.</b> ' + (n > 6 && n < 13 ? 'O irmão mais novo lhe pergunta a matéria. Ela já não sabe a de hoje.' : 'Os livros estão na caixa, com o nome dela.')) + ' <span class="muted">Esquema do Afeganistão: secundária fechada às meninas poucos meses depois da volta do Talibã, em agosto de 2021; universidade, em dezembro de 2022. As idades são aproximadas.</span>' };
  });
};

HW.baus73 = function (el) {
  cena(el, [{ id: 'b', r: 'Baús por noite', a: 1, b: 40, v: 12 }, { id: 'm', r: 'Livros por baú', a: 50, b: 300, v: 150, st: 10 }, { id: 'c', r: 'Caminho', op: ['só de carro', 'carro e barco'], v: 1 }], s => {
    const d = s.b * s.m * (s.c ? 1 : .6), n = Math.ceil(350000 / d), t = Math.min(1, 270 / n), sv = Math.round(350000 * t); let g = R(0, 0, 360, 164, '#26375F') + C(330, 24, 9, '#F3EBDA'); for (let i = 0; i < 60; i++) { const x = 20 + (i % 15) * 15.6, y = 28 + Math.floor(i / 15) * 22; g += R(x, y, 12, 15, i < t * 60 ? '#D9A441' : '#5B6470', { s: '#fff', w: .7, r: 1 }); }
    g += T(308, 66, fmt(n), { fs: 25, c: '#fff' }) + T(308, 84, 'noites', { fs: 12, c: '#fff' }) + T(140, 140, t < 1 ? fmt(sv) + ' salvos em nove meses' : 'todos os 350 mil', { fs: 14, c: t < 1 ? '#F6C445' : '#A8E0B8' });
    return { f: [360, 164, g], n: (t < .3 ? '<b>Não vai dar tempo.</b> Escolha quais. Ninguém quer escolher.' : t < 1 ? '<b>Uma parte.</b> Os do fundo da casa ficam para o fim.' : n < 60 ? '<b>Depressa.</b> Tantos baús de uma vez dão nas vistas.' : '<b>Chegaram.</b> Bamako é úmida, e agora o inimigo é o bolor.') + ' <span class="muted">Reais: cerca de 350 mil manuscritos em nove meses, com estrada e rio. Os livros por baú e a perda sem barcos são invenção nossa.</span>' };
  });
};

HW.bote73 = function (el) {
  cena(el, [{ id: 'p', r: 'Pessoas', a: 1, b: 40, v: 20 }, { id: 'n', r: 'Nadando ao lado', a: 0, b: 6, v: 4 }, { id: 'h', r: 'Horas', a: 0, b: 6, v: 3, st: .5, fmt: v => String(v).replace('.', ',') + ' h' }], s => {
    const n = Math.min(s.n, s.p), d = s.p - n, cg = d / 7, sink = cg > 4, x = sink ? 0 : Math.min(1, s.h * n * .075 / Math.max(.75, cg * .35)), px = 34 + x * 206, fu = Math.min(20, cg * 5); let g = R(0, 0, 360, 164, '#F2E1CB') + R(0, 74, 360, 90, '#3E6E94') + Pg([[280, 76], [312, 44], [360, 76]], '#7C8F6A', NV, 1.4);
    if (!sink || !s.h) { for (let i = 0; i < Math.min(16, d); i++) g += C(px - 16 + (i % 8) * 8, 72 + fu * .5 - Math.floor(i / 8) * 9, 4, '#E8763A', NV, .8); g += R(px - 24, 76 + fu * .5, 72, 14, '#5B6470', { s: NV, w: 1.5, r: 7 }); } for (let i = 0; i < n; i++) g += C(px - 34 - (i % 3) * 11, 92 + Math.floor(i / 3) * 14, 4.6, '#C98F62', NV, 1);
    g += T(180, 146, d + ' a bordo, para um bote de 7', { fs: 12.5, c: '#fff' }) + T(120, 32, x >= 1 ? 'chegaram' : sink ? 'não aguenta' : 'falta ' + Math.round((1 - x) * 100) + '%', { fs: 17, c: x >= 1 ? VD : VM });
    return { f: [360, 164, g], n: (sink ? '<b>Não deviam ter saído.</b> O homem que cobrou ficou na praia.' : !n ? '<b>Ninguém empurra.</b> O bote roda devagar. Alguém reza, alguém enjoa.' : x >= 1 ? '<b>Areia.</b> Contam-se. Estão todos.' : '<b>As pernas já não são delas.</b> A ilha não cresce.') + ' <span class="muted">Na história real havia vinte pessoas, quatro na água e mais de três horas. A velocidade e o limite de peso são inventados.</span>' };
  });
};

HW.agua73 = function (el) {
  cena(el, [{ id: 'e', r: 'O esgoto da base', op: ['vai para o rio', 'é tratado'], v: 0 }, { id: 'r', r: 'Semanas até agir', a: 0, b: 20, v: 8 }, { id: 's', r: 'Têm soro', a: 0, b: 100, v: 40, st: 5, fmt: v => v + '%' }], s => {
    const c = s.e ? 0 : Math.round(20 * Math.pow(1.45, Math.min(s.r, 20))), cs = Math.min(20000, c), m = Math.round(cs * (.2 - .19 * s.s / 100)); let g = R(0, 0, 360, 164, '#EFE6CF') + Pg([[0, 60], [120, 72], [240, 54], [360, 70], [360, 100], [240, 86], [120, 102], [0, 92]], s.e ? '#8CC5EC' : '#9C9A5E', NV, 1.2) + R(16, 22, 54, 34, '#fff', { s: NV, w: 1.5 }) + R(16, 14, 54, 9, '#6FB4E4', { s: NV, w: 1.2 }); for (let i = 0; i < 9; i++) { const x = 130 + i * 25; g += R(x, 26, 17, 15, i < Math.ceil(cs / 20000 * 9) && cs ? '#E9A79A' : '#F6E6A2', { s: NV, w: 1 }) + Pg([[x - 2, 26], [x + 8.5, 17], [x + 19, 26]], '#B4573A', NV, 1); }
    g += T(100, 130, fmt(cs), { fs: 20, c: cs ? LR : VD }) + T(100, 148, 'doentes', { fs: 12 }) + T(260, 130, fmt(m), { fs: 20, c: m ? VM : VD }) + T(260, 148, 'mortos', { fs: 12 });
    return { f: [360, 164, g], n: (s.e ? '<b>Nada aconteceu.</b> Ninguém agradece um cano. Custou menos que um jipe.' : s.r > 12 ? '<b>Tarde demais.</b> Já se discute de quem é a culpa.' : s.s > 80 ? '<b>Quase todos se curam.</b> É água, sal e açúcar, a tempo.' : '<b>O rio passa por todas as casas.</b> Lavam, bebem, brincam.') + ' <span class="muted">Um vale inventado de 20 mil pessoas. No Haiti, até 2013, foram mais de 800 mil casos e 9 600 mortes.</span>' };
  });
};

HW.alvo73 = function (el) {
  cena(el, [{ id: 'c', r: 'Certeza exigida', a: 50, b: 99, v: 80, fmt: v => v + '%' }, { id: 'h', r: 'Quem confirma', op: ['ninguém', 'uma pessoa'], v: 0 }], s => {
    const P = []; for (let i = 0; i < 48; i++) { const arm = i % 12 == 5, z = arm ? 72 + (i * 7) % 28 : 20 + (i * 37) % 76; P.push([arm, z]); } let a = 0, e = 0, f = 0, g = R(0, 0, 360, 164, '#DDE3E8'); P.forEach((p, i) => { const al = p[1] >= s.c, at = al && (!s.h || p[0] || i % 9 == 0); if (at) p[0] ? a++ : e++; else if (p[0]) f++; const x = 22 + (i % 12) * 19, y = 26 + Math.floor(i / 12) * 28; g += C(x, y, 6.4, p[0] ? '#5B6470' : '#F6E6A2', NV, 1) + (al ? R(x - 9, y - 9, 18, 18, 'none', { s: at ? VM : LR, w: 1.8 }) : ''); });
    g += T(302, 44, e, { fs: 27, c: e ? VM : VD }) + T(302, 61, 'civis atingidos', { fs: 11 }) + T(302, 98, a + ' de ' + (a + f), { fs: 17 }) + T(302, 114, 'armados', { fs: 11 }) + T(130, 148, 'cinza: armado; amarelo: civil', { fs: 11.5 });
    return { f: [360, 164, g], n: (e ? '<b>' + e + (e == 1 ? ' pessoa' : ' pessoas') + '.</b> ' + (s.h ? 'Alguém confirmou com pressa. Tem nome, e pode ser chamado a explicar.' : 'Uma levava uma pá. A quem se escreve para reclamar?') : a ? '<b>Nenhum civil, desta vez.</b> ' + (f ? 'Alguns armados passaram. É esse o preço, e discute-se.' : '') : '<b>A máquina não atirou.</b>') + ' <span class="muted">Praça e percentagens inventadas. O quadrado marca quem a máquina escolheu.</span>' };
  });
};

HW.dilema73 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
