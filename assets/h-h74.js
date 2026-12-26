// DidatiClick · História H74: simulações próprias (ronda74, linha74, turno74, semana74, desfile74, divida74, app74, maquina74, dilema74)
HW.ronda74 = function (el) {
  const hr = t => Math.floor(((t % 1440) + 1440) % 1440 / 60) + 'h' + String(((t % 60) + 60) % 60).padStart(2, '0');
  cena(el, [{ id: 'n', r: 'Clientes', a: 1, b: 100, v: 40 }, { id: 'm', r: 'Minutos em cada um', a: 1, b: 6, v: 3 }, { id: 'h', r: 'Apito da fábrica', a: 5, b: 8, v: 6, fmt: v => v + 'h' }], s => {
    const t = s.n * s.m, fim = s.h * 60 - 30, ini = fim - t; let g = R(0, 0, 360, 164, '#2B3A5C') + R(20, 16, 220, 124, '#9A5B45', { s: NV, w: 1.5 }); for (let i = 0; i < 100; i++) g += R(29 + (i % 20) * 10.3, 24 + Math.floor(i / 20) * 23, 7, 14, i < s.n ? '#F6D77A' : '#26375F', { s: '#F3EBDA', w: .6 });
    g += T(300, 52, hr(ini), { fs: 24, c: '#fff' }) + T(300, 70, 'ela sai', { fs: 12, c: '#fff' }) + T(300, 108, s.h + 'h', { fs: 19, c: '#F6C445' }) + T(300, 124, 'apito', { fs: 12, c: '#fff' });
    return { f: [360, 164, g], n: (ini < 60 ? '<b>Não dorme.</b> Precisa de uma sócia, ou de menos ruas.' : t > 120 ? '<b>O primeiro cliente levanta-se cedo demais.</b> Reclama. Paga o mesmo que o último.' : s.m < 2 ? '<b>Rápida.</b> Alguns voltam a dormir. Amanhã a culpa será dela.' : '<b>Dá certo.</b> Ela espera em cada janela até ver a luz.') + ' <span class="muted">Ronda inventada. O último cliente é acordado meia hora antes do apito.</span>' };
  });
};

HW.linha74 = function (el) {
  cena(el, [{ id: 't', r: 'Minutos por carro', a: 90, b: 750, v: 93 }, { id: 'g', r: 'Gestos de cada um', a: 1, b: 40, v: 1 }, { id: 'p', r: 'Salário', a: 2, b: 6, v: 2.5, st: .5, fmt: v => String(v).replace('.', ',') + ' dól.' }], s => {
    const ted = Math.max(0, Math.min(1, (750 - s.t) / 660 * .6 + (40 - s.g) / 39 * .4)), rot = Math.round(Math.max(15, 400 * ted * Math.max(.05, 1 - (s.p - 2) / 3.4))), c = (480 / s.t).toFixed(1).replace('.', ','); let g = R(0, 0, 360, 164, '#D8DCE0') + R(0, 78, 360, 9, '#5B6470', { s: NV, w: 1 }); const k = Math.min(8, Math.max(1, Math.round(480 / s.t * 1.4))); for (let i = 0; i < k; i++) { const x = 20 + i * 42; g += R(x, 54, 32, 14, '#22222C', { s: NV, w: 1 }) + R(x + 10, 44, 16, 10, '#5B6470', { s: NV, w: 1 }) + C(x + 7, 71, 5, '#fff', NV, 2) + C(x + 25, 71, 5, '#fff', NV, 2); }
    g += T(96, 118, c, { fs: 22 }) + T(96, 136, 'carros por dia', { fs: 12 }) + T(256, 118, rot + '%', { fs: 22, c: rot > 150 ? VM : rot > 60 ? LR : VD }) + T(256, 136, 'vão embora por ano', { fs: 12 });
    return { f: [360, 164, g], n: (rot > 250 ? '<b>Entram por uma porta, saem pela outra.</b> O capataz já não decora nomes.' : rot > 100 ? '<b>Ficam enquanto não acham outra coisa.</b>' : s.p >= 5 && ted > .7 ? '<b>Ficam.</b> O gesto é o mesmo, a casa tem cortina nova. O inspetor elogiou a cortina.' : '<b>Quase todos ficam.</b> Fazem poucos carros e sabem fazer um inteiro.') + ' <span class="muted">Reais: 750 minutos antes, 93 depois, 370% de rotatividade e cinco dólares em 1914. A relação entre eles é um modelo inventado.</span>' };
  });
};

HW.turno74 = function (el) {
  cena(el, [{ id: 'm', r: 'Mostradores', a: 50, b: 400, v: 250, st: 10 }, { id: 'v', r: 'Afina o pincel', a: 0, b: 8, v: 4, fmt: v => v + '×' }, { id: 'p', r: 'Como afina', op: ['com os lábios', 'com água e pano'], v: 0 }], s => {
    const b = s.p ? 0 : s.m * s.v, c = s.m * 1.5 * (s.p ? .85 : 1); let g = R(0, 0, 360, 164, '#1F2A44'); for (let i = 0; i < 40; i++) g += C(26 + (i % 10) * 22, 26 + Math.floor(i / 10) * 30, 9, i < s.m / 10 ? '#EFFFF0' : '#3A4668', '#7FD18A', i < s.m / 10 ? 2.4 : .5);
    g += T(302, 44, (c / 100).toFixed(2).replace('.', ','), { fs: 21, c: '#fff' }) + T(302, 60, 'dólares', { fs: 12, c: '#fff' }) + T(302, 98, fmt(b), { fs: 21, c: b ? '#FF8A7A' : '#A8E0B8' }) + T(302, 114, 'vezes à boca', { fs: 12, c: '#fff' }) + T(125, 152, 'um turno', { fs: 12, c: '#fff' });
    return { f: [360, 164, g], n: (s.p ? '<b>Um pote de água.</b> Perde alguns centavos por turno. Fica com os dentes.' : !b ? '<b>O traço sai grosso.</b> O chefe devolve os mostradores.' : b > 1500 ? '<b>É a mais rápida da sala.</b> Todas querem pintar como ela.' : '<b>Não tem gosto de nada.</b> Uma colega diz que faz bem à pele.') + ' <span class="muted">Reais: 250 mostradores e 3,75 dólares por turno. As vezes por mostrador e a perda com o pano são suposições.</span>' };
  });
};

HW.semana74 = function (el) {
  cena(el, [{ id: 't', r: 'Trabalho', a: 0, b: 48, v: 30, fmt: v => v + ' h' }, { id: 'e', r: 'Escola', a: 0, b: 40, v: 25, fmt: v => v + ' h' }, { id: 'c', r: 'Ônibus', a: 0, b: 20, v: 8, fmt: v => v + ' h' }], s => {
    const f = 168 - 56 - 14 - s.t - s.e - s.c, P = [[56, '#3A4668'], [14, '#C9A27C'], [s.t, VM], [s.e, AZ], [s.c, '#8E949C'], [Math.max(0, f), '#7FCB93']]; let g = R(0, 0, 360, 164, '#F3EFE4'), k = 0; P.forEach(p => { for (let i = 0; i < p[0] && k < 168; i++, k++) g += R(14 + (k % 24) * 10, 14 + Math.floor(k / 24) * 16, 8.6, 13, p[1], { s: NV, w: .4 }); });
    g += T(306, 54, f, { fs: 27, c: f < 25 ? VM : f < 45 ? LR : VD }) + T(306, 72, 'horas livres', { fs: 12 }); [['sono', '#3A4668'], ['comer', '#C9A27C'], ['trabalho', VM], ['escola', AZ], ['ônibus', '#8E949C'], ['livre', '#7FCB93']].forEach((q, i) => g += R(14 + i * 57, 140, 9, 9, q[1], { s: NV, w: .5 }) + T(26 + i * 57, 148, q[0], { fs: 9.5, a: 'start' }));
    return { f: [360, 164, g], n: (f < 0 ? '<b>Não cabe.</b> Sai do sono.' : !s.e ? '<b>Sobra tempo.</b> Foi a escola que saiu. Por agora não se nota.' : f < 25 ? '<b>Cabe apertado.</b> Lição, banho, irmãos, tudo aqui dentro.' : s.t > 0 ? '<b>Ainda há uma tarde.</b> Joga bola com o uniforme do trabalho.' : '<b>Uma semana inteira.</b> Aborrece-se um pouco. Faz bem.') + ' <span class="muted">Cada quadrado é uma hora. Contamos 8 horas de sono e 2 de refeições por dia.</span>' };
  });
};

HW.desfile74 = function (el) {
  cena(el, [{ id: 'm', r: 'Minuto', a: 1, b: 59, v: 30 }, { id: 'd', r: 'País', op: ['mais igual', 'como o Brasil', 'muito desigual'], v: 1 }], s => {
    const sg = [.45, .98, 1.5][s.d], z = p => { const t = Math.sqrt(-2 * Math.log(p < .5 ? p : 1 - p)), r = t - (2.30753 + .27061 * t) / (1 + .99229 * t + .04481 * t * t); return p < .5 ? -r : r; }, h = m => Math.exp(sg * z(m / 60) - sg * sg / 2) * 1.7, y = v => Math.min(132, v * 26); let g = R(0, 0, 360, 164, '#CFE3EE') + R(0, 146, 360, 18, '#A9A49A') + Ln(8, 146 - 1.7 * 26, 250, 146 - 1.7 * 26, LR, 1.4);
    for (let m = 1; m < 60; m += 2) { const v = y(h(m)); g += R(8 + m * 4, 146 - v, 5, v, Math.abs(m - s.m) < 1.1 ? VM : '#3E5C80', { r: 2 }); }
    const a = h(s.m); g += T(306, 58, a < 1 ? Math.round(a * 100) + ' cm' : a.toFixed(1).replace('.', ',') + ' m', { fs: 23 }) + T(306, 76, 'minuto ' + s.m, { fs: 12 }) + T(306, 108, 'linha: altura', { fs: 10.5, c: LR }) + T(306, 121, 'média, 1,70 m', { fs: 10.5, c: LR });
    return { f: [360, 164, g], n: (a < .5 ? '<b>Dá pelo joelho.</b> Trabalhou o dia inteiro.' : a < 1.5 ? '<b>Olha para cima.</b> Está habituado.' : a < 2 ? '<b>Olha-o nos olhos.</b> É a média. Repare no relógio.' : a < 4 ? '<b>Você levanta o queixo.</b>' : '<b>Fala, mas não se ouve daqui.</b>') + (s.d == 0 ? ' Aqui os pequenos são menos pequenos.' : '') + ' <span class="muted">Modelo matemático com Gini perto de 0,25, 0,51 e 0,71. Só o segundo se parece com o Brasil de 2025.</span>' };
  });
};

HW.divida74 = function (el) {
  cena(el, [{ id: 's', r: 'Salário prometido', a: 800, b: 2400, v: 1200, st: 50, fmt: v => fmt(v) }, { id: 'c', r: 'Comida e cama', a: 200, b: 2000, v: 1250, st: 50, fmt: v => fmt(v) }, { id: 'p', r: 'Passagem', a: 0, b: 2000, v: 900, st: 50, fmt: v => fmt(v) }], s => {
    const D = []; let d = s.p, q = 0; for (let m = 1; m <= 12; m++) { d += s.c - s.s; if (d <= 0 && !q) q = m; D.push(d); } const mx = Math.max(1500, ...D.map(Math.abs)); let g = R(0, 0, 360, 164, '#F3EFE4') + Ln(16, 84, 250, 84, NV, 1.4); D.forEach((v, i) => { const h = Math.abs(v) / mx * 58; g += R(20 + i * 19, v > 0 ? 84 - h : 84, 14, h, v > 0 ? VM : '#5DBB7A', { s: NV, w: .8 }); });
    g += T(134, 158, '12 meses', { fs: 11 }) + T(306, 60, fmt(Math.abs(D[11])), { fs: 21, c: D[11] > 0 ? VM : VD }) + T(306, 78, D[11] > 0 ? 'deve' : 'guardou', { fs: 12.5 }) + T(306, 94, 'depois de um ano', { fs: 11 });
    return { f: [360, 164, g], n: (s.c >= s.s ? '<b>Não sai mais.</b> Quanto mais trabalha, mais deve. O caderno está certo, soma por soma.' : q > 6 ? '<b>Vai pagar, se nada subir.</b> O preço do feijão é decidido por quem vende o feijão.' : q > 1 ? '<b>Em ' + q + ' meses está livre da passagem.</b> Mandou dinheiro para casa.' : '<b>É um emprego.</b> Paga pouco, mas pode ir embora.') + ' <span class="muted">Números inventados. Em 2023, em Bento Gonçalves, a passagem e a comida também viravam dívida.</span>' };
  });
};

HW.app74 = function (el) {
  cena(el, [{ id: 'h', r: 'Horas na rua', a: 1, b: 15, v: 9 }, { id: 'e', r: 'Entregas por hora', a: 1, b: 5, v: 3 }, { id: 'v', r: 'Preço de cada uma', a: 4, b: 15, v: 8, fmt: v => 'R$ ' + v }], s => {
    const n = s.h * s.e, b = n * s.v, c = 12 + n * 2, l = b - c, ph = l / s.h; let g = R(0, 0, 360, 164, '#3A4668'); for (let i = 0; i < 75; i++) g += R(16 + (i % 15) * 15.4, 18 + Math.floor(i / 15) * 21, 12, 14, i < n ? '#D9694A' : '#26375F', { s: '#8FA3B5', w: .6, r: 2 });
    g += T(130, 146, n + ' entregas em ' + s.h + ' h', { fs: 13, c: '#fff' }) + T(306, 46, 'R$ ' + l, { fs: 21, c: l > 0 ? '#A8E0B8' : '#FF8A7A' }) + T(306, 62, 'sobram', { fs: 12, c: '#fff' }) + T(306, 100, 'R$ ' + ph.toFixed(2).replace('.', ','), { fs: 17, c: ph < 18.4 ? '#F6C445' : '#A8E0B8' }) + T(306, 116, 'por hora', { fs: 12, c: '#fff' });
    return { f: [360, 164, g], n: (s.h > 12 ? '<b>Já não vê bem os números das casas.</b> Só mais uma.' : l < 0 ? '<b>Pagou para trabalhar.</b>' : ph < 10 ? '<b>Dá para o aluguel, se não chover.</b>' : ph < 18.4 ? '<b>Uma noite como as outras.</b> A sopa que levou cheirava bem.' : '<b>Boa noite.</b> Conta aos colegas, que não acreditam.') + ' <span class="muted">Noite inventada: 12 reais fixos e 2 por entrega de despesa. Em 2025 a média do país fora dos aplicativos era de 18,40 por hora.</span>' };
  });
};

HW.maquina74 = function (el) {
  cena(el, [{ id: 'm', r: 'A máquina faz', a: 0, b: 90, v: 40, st: 5, fmt: v => v + '%' }, { id: 'o', r: 'Com o tempo ganho', op: ['demitir', 'fazer mais', 'folgar'], v: 0 }], s => {
    const N = 20, r = 1 - s.m / 100, g0 = s.o == 0 ? Math.max(1, Math.round(N * r)) : N, h = s.o == 2 ? Math.max(4, Math.round(40 * r)) : 40, pr = s.o == 1 ? Math.round(100 / r) : 100; let g = R(0, 0, 360, 164, '#EEF1F4'); for (let i = 0; i < N; i++) { const x = 28 + (i % 10) * 22, y = 40 + Math.floor(i / 10) * 50, on = i < g0; g += C(x, y - 12, 5, on ? '#C98F62' : '#D3D8DD', NV, on ? 1 : .4) + R(x - 7, y - 6, 14, 20, on ? '#3E5C80' : '#E3E7EB', { s: NV, w: on ? 1 : .4, r: 3 }); }
    g += R(20, 122, 220 * s.m / 100 + 1, 13, LR, { s: NV, w: 1 }) + T(130, 152, 'tarefas da máquina', { fs: 11.5 }) + T(304, 44, g0, { fs: 20, c: g0 < 10 ? VM : NV }) + T(304, 58, 'empregos', { fs: 11 }) + T(304, 86, h + ' h', { fs: 20 }) + T(304, 100, 'por semana', { fs: 11 }) + T(304, 128, pr + '%', { fs: 20 }) + T(304, 142, 'da produção', { fs: 11 });
    return { f: [360, 164, g], n: (!s.m ? '<b>A máquina ainda está na caixa.</b> Todos passam por ela e fingem que não viram.' : s.o == 0 ? '<b>' + (N - g0) + ' cadeiras vazias.</b> Um deles ensinou a máquina.' : s.o == 1 ? '<b>Fazem mais.</b> Falta saber quem compra, e se o salário acompanha.' : '<b>Vão mais cedo para casa.</b> O dono pergunta quem paga. É a pergunta certa, e tem mais de uma resposta.') + ' <span class="muted">Escritório inventado. A mesma máquina, três finais: a escolha não é dela.</span>' };
  });
};

HW.dilema74 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
