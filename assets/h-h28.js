// DidatiClick · História H28: simulações próprias (acordo28, planta28, arroz28, maroon28, conselho28, guerras28, censo28, dilema28)
HW.acordo28 = function (el) {
  cena(el, [{ id: 'a', r: 'Idade do quilombo', a: 0, b: 80, v: 20, st: 5, u: ' anos' }, { id: 't', r: 'Quem fica livre', op: ['só os nascidos ali', 'todos'], v: 0 }], s => {
    const n = Math.round(85 * (1 - Math.exp(-s.a / 40))); let g = R(0, 0, 360, 150, '#8FB574'); for (let i = 0; i < 100; i++) { const x = 22 + (i % 20) * 16.6, y = 18 + Math.floor(i / 20) * 27, nas = i < n, liv = nas || s.t; g += C(x, y, 4.6, '#6B4028', NV, 1) + `<path d="M${x - 5} ${y + 16} L${x - 3} ${y + 5} H${x + 3} L${x + 5} ${y + 16}Z" fill="${liv ? '#F6C445' : '#8E9AA8'}" stroke="${NV}" stroke-width="1"/>`; }
    return { f: [360, 150, g], n: s.t ? '<b>Todos livres.</b> Ninguém precisa entregar o vizinho. Foi o que o governo nunca ofereceu.' : `De cada 100 moradores, uns <b>${n}</b> nasceram ali e ficariam livres. Os outros <b>${100 - n}</b> seriam devolvidos: ` + (n < 30 ? 'quase todo mundo.' : n < 60 ? 'o marido de uma, a avó de outro.' : 'menos gente, mas alguém de cada casa.') + ' Você assinaria?' + (' <span class="muted">Amarelo: livre. Cinza: entregue. Modelo inventado: não há contagem exata.</span>') };
  });
};
HW.planta28 = function (el) {
  const O = [['pântano', 'Lodo até a cabeça. Você volta coberto de lama, se voltar.', [300, 80]], ['mato fechado', 'Vinte e uma covas com espetos, tampadas com galhos. Você cai na terceira.', [180, 148]], ['trilha bonita', 'Caminho limpo demais! É falsa: leva às armadilhas.', [60, 30]], ['prancha', 'O vigia põe a tábua por cima das estacas, você passa, ele tira. Precisa conhecer a senha.', [36, 86]], ['praia, com guias', 'Foi por aí, provavelmente, em 2 de setembro de 1763: duzentos homens e guias indígenas. Uma velha moradora deu o alarme.', [180, 12]]];
  cena(el, [{ id: 'k', r: 'Entrar por', op: O.map(x => x[0]), v: 2 }], s => {
    let g = R(0, 0, 360, 164, '#6E9E63') + `<path d="M284 0 Q306 40 290 84 Q306 130 288 164 H336 Q350 120 332 80 Q350 40 330 0Z" fill="#5B7F6B" stroke="${NV}" stroke-width="1"/>` + R(78, 34, 196, 98, '#D9B77C', { r: 6, s: '#7A5230', w: 2 }) + R(84, 78, 184, 10, '#EAD6A8');
    for (let i = 0; i < 32; i++) { const l = i % 6, c = Math.floor(i / 6), x = 92 + c * 28, y = 39 + l * 13.500 + (l > 2 ? 12 : 0); g += R(x, y, 16, 8, '#8E6338', { s: NV, w: .8 }); } for (let i = 0; i < 21; i++) { const x = 72 + (i % 11) * 20.500, y = i < 11 ? 144 + (i % 2) * 9 : 152 - (i % 2) * 6; g += C(x + (i < 11 ? 0 : 9), y, 3.6, '#3A2614'); }
    g += `<path d="M10 14 Q60 22 72 40" fill="none" stroke="#EAD6A8" stroke-width="6"/>` + [46, 60, 72, 100, 114, 126].map(y => Pg([[66, y], [71, y - 9], [76, y]], '#8E9AA8', NV, .8)).join('') + R(52, 82, 28, 7, '#C9A15C', { s: NV, w: 1 }); const p = O[s.k][2]; g += C(p[0], p[1], 9, s.k > 2 ? '#2457D6' : '#B4232A', '#fff', 2);
    return { f: [360, 164, g], n: `<b>Entrada: ${O[s.k][0]}.</b> ` + O[s.k][1] + ' <span class="muted">Desenho inspirado na descrição da planta de 1763: 32 casas, seis fileiras, rua central.</span>' };
  });
};
HW.arroz28 = function (el) {
  cena(el, [{ id: 'g', r: 'Grãos no cabelo', a: 5, b: 40, v: 10, st: 5 }, { id: 'c', r: 'Colheitas', a: 0, b: 4, v: 0 }, { id: 's', r: 'Guardar para semente', a: 10, b: 100, v: 50, st: 10, u: '%' }], s => {
    let se = s.g, tot = s.g, com = 0; const H = [s.g]; for (let i = 0; i < s.c; i++) { tot = se * 40; com = tot * (1 - s.s / 100); se = tot * s.s / 100; H.push(tot); } const kg = tot * .025 / 1000; let g = R(0, 0, 360, 150, '#F4F1E8') + Ln(20, 128, 340, 128, NV, 1.5);
    H.forEach((h, i) => { const a = Math.max(3, Math.log10(h) / 8 * 104), x = 34 + i * 62; g += R(x, 128 - a, 36, a, i ? '#D9A441' : '#6B4028', { s: NV, w: 1 }) + T(x + 18, 144, i ? i + 'ª' : 'fuga', { fs: 12 }); });
    const f = v => v >= 1e6 ? fmt(Math.round(v / 1e5) / 10) + ' milhões de' : fmt(Math.round(v)); return { f: [360, 150, g], n: s.c == 0 ? `<b>${s.g} grãos.</b> Cabem num dedal. Cabem numa trança.` : `Na ${s.c}ª colheita: <b>${f(tot)} grãos</b>, ` + (kg < 1 ? `${fmt(Math.round(kg * 1000))} gramas.` : `${fmt(Math.round(kg))} kg.`) + ` Comem ${100 - s.s}% e plantam o resto. ` + (s.s == 100 ? 'Ninguém come: dá para aguentar?' : kg > 1000 ? 'Uma aldeia inteira vive disso.' : 'Paciência também alimenta.') + ' <span class="muted">Modelo: cada grão plantado rende 40, e 1 000 grãos pesam 25 g. As barras crescem em escala de potências.</span>' };
  });
};
HW.maroon28 = function (el, p) {
  const D = [['Palmares', 'Brasil, século XVII', 'Vários povoados, milhares de pessoas, quase cem anos.', 'Destruído em 1694; o nome virou bandeira.'], ['Yanga', 'México, 1609 a 1618', 'Uma vila inteira arrancada da coroa espanhola.', 'Existe até hoje, com o nome dele.'], ['San Basilio', 'Colômbia, século XVII', 'Falam ainda uma língua própria, o palenquero.', 'Patrimônio imaterial da humanidade.'], ['Nanny Town', 'Jamaica, até 1740', 'O chifre abeng mandava recados que os ingleses não entendiam.', 'Nanny está na nota de 500 dólares jamaicanos.'], ['Saamaka', 'Suriname, tratado de 1762', 'Guerra na floresta e paz assinada com a Holanda.', 'O povo Saamaka vive lá, com o seu arroz.']];
  cena(el, [{ id: 'k', r: 'Lugar', op: D.map(x => x[0]), v: 1 }], s => {
    const d = D[s.k]; let g = p.base; p.pt.forEach((q, i) => { g += C(q[0], q[1], i == s.k ? 9 : 6, i == s.k ? '#F0781E' : '#6B4028', '#fff', 2); }); const q = p.pt[s.k], e = q[0] > 210; g += R(e ? q[0] - 104 : q[0] + 13, q[1] - 11, 90, 21, '#fff', { r: 5, s: NV, w: 1 }) + T(e ? q[0] - 59 : q[0] + 58, q[1] + 4, d[0], { fs: 12.5 });
    return { f: [340, p.h, g], n: `<b>${d[0]}</b> (${d[1]}). ${d[2]} <b>Hoje:</b> ${d[3]}` };
  });
};
HW.conselho28 = function (el) {
  cena(el, [{ id: 'r', r: 'Na roça', a: 0, b: 60, v: 30, st: 5 }, { id: 't', r: 'No tear e no ferro', a: 0, b: 40, v: 15, st: 5 }, { id: 'g', r: 'De guarda', a: 0, b: 40, v: 15, st: 5 }], s => {
    const u = s.r + s.t + s.g, o = 80 - u, co = Math.round(s.r * 2.600 * (1 + Math.min(s.t, 20) / 60)), tr = Math.round(s.t * 4), se = Math.min(100, Math.round(s.g * 4.200)), b = [['comida', Math.min(100, co), '#6FA24A'], ['troca', Math.min(100, tr), '#D9A441'], ['segurança', se, '#2457D6'], ['descanso e festa', Math.max(0, Math.min(100, o * 5)), '#B4232A']]; let g = R(0, 0, 360, 146, '#F4F1E8');
    b.forEach((x, i) => { g += T(134, 27 + i * 33, x[0], { a: 'end', fs: 12 }) + R(142, 12 + i * 33, 170, 21, '#fff', { r: 4, s: '#CBD3DE', w: 1 }) + R(142, 12 + i * 33, 1.7 * x[1], 21, o < 0 ? '#8E9AA8' : x[2], { r: 4 }) + T(336, 28 + i * 33, x[1] + '', { fs: 13 }); });
    return { f: [360, 146, g], n: (o < 0 ? `<b>Faltam ${-o} pessoas!</b> O conselho manda refazer a conta: são 80 adultos.` : `Sobram <b>${o}</b> dos 80 adultos para crianças, doentes, festa. ` + (co < 60 ? 'Vai faltar comida. ' : '') + (se < 45 ? 'E ninguém viu a tropa chegar. ' : '') + (o < 5 ? 'Todos exaustos: isso lembra o engenho. ' : '') + (co >= 60 && se >= 45 && o >= 5 ? '<b>Aprovado pelo conselho.</b> ' + (tr >= 60 ? 'E há pano para trocar por pólvora.' : 'Mas quase nada para trocar por sal e pólvora.') : '')) + ' <span class="muted">Números inventados, a partir do que se conta do Quariterê.</span>' };
  });
};
HW.guerras28 = function (el, p) {
  const D = [['Janduís e outros', '1650 a 1720, sertão do Nordeste', 'O gado ocupa as terras. Setenta anos de guerra, que os colonos chamaram “dos Bárbaros”.', 'Em 1692, o chefe Canindé consegue um tratado de paz. Vinte anos depois, os Canindé ainda eram perseguidos.'], ['Manaós', '1723 a 1728, rio Negro', 'Belém quer escravizados. Os Manaós controlam o rio e negociam com quem querem.', 'Ajuricaba é preso e salta na água.'], ['Mura', 'século XVIII, rio Madeira', 'Canoas rápidas, ataque curto, sumiço no igapó.', 'Os portugueses não conseguem vencê-los. A paz só começa em 1784.'], ['Guaicuru', 'século XVIII, Pantanal', 'Aprendem a criar cavalos europeus e viram cavaleiros temidos.', 'Fazem a paz com os portugueses em 1791.']];
  cena(el, [{ id: 'k', r: 'Povo', op: D.map(x => x[0]), v: 1 }], s => {
    const d = D[s.k]; let g = p.base; p.pt.forEach((q, i) => { g += C(q[0], q[1], i == s.k ? 26 : 14, i == s.k ? '#F0781E' : '#1F7A5C', NV, 1.2, i == s.k ? .8 : .45); }); const q = p.pt[s.k]; g += C(q[0], q[1], 4, NV);
    return { f: [340, p.h, g], n: `<b>${d[0]}</b>, ${d[1]}. ${d[2]} ${d[3]} <span class="muted">Posições e datas aproximadas.</span>` };
  });
};
HW.censo28 = function (el) {
  const E = [['BA', 397, '#B4232A'], ['MA', 269, '#F0781E'], ['MG', 135, '#D9A441'], ['PA', 135, '#1F7A5C'], ['PE', 79, '#2457D6'], ['outros', 313, '#8E9AA8']];
  cena(el, [{ id: 'k', r: 'Pergunta', op: ['Em que estado?', 'Em terra delimitada?', 'Em terra com título?'], v: 0 }], s => {
    let g = R(0, 0, 360, 176, '#F4F1E8'), i = 0; const P = (c) => { const x = 22 + (i % 20) * 16.600, y = 18 + Math.floor(i / 20) * 24; i++; g += C(x, y, 6.6, c, NV, .8); };
    if (s.k == 0) { E.forEach(e => { const n = e[0] == 'outros' ? 100 - i : Math.round(e[1] / 13.28); for (let j = 0; j < n; j++) P(e[2]); }); E.forEach((e, j) => { g += C(24 + j * 56, 156, 7, e[2], NV, 1) + T(35 + j * 56, 161, e[0], { a: 'start', fs: 12.5 }); }); } else { const n = s.k == 1 ? 13 : 4; for (let j = 0; j < 100; j++) P(j < n ? '#1F7A5C' : '#DCD6C6'); g += C(24, 156, 7, '#1F7A5C', NV, 1) + T(36, 161, 'sim', { a: 'start', fs: 12.5 }) + C(90, 156, 7, '#DCD6C6', NV, 1) + T(102, 161, 'não', { a: 'start', fs: 12.5 }); }
    return { f: [360, 176, g], n: ['<b>Metade mora na Bahia e no Maranhão.</b> Mas há quilombolas em quase todos os estados, também em cidades grandes.', '<b>Cerca de 13 em cada 100</b> moram em território já delimitado pelo governo.', '<b>Só uns 4 em cada 100</b> moram em terra com o título na mão. A Constituição mandou titular em 1988.'][s.k] + ' <span class="muted">Censo de 2022: 1,3 milhão de pessoas. Cada ponto são umas 13 mil. Títulos novos saíram depois disso.</span>' };
  });
};
HW.dilema28 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
