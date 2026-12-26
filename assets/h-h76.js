// DidatiClick · História H76: simulações próprias (regime76, sistema76, favor76, freio76, fila76, direito76, reuniao76, erosao76, dilema76)
HW.regime76 = function (el) {
  cena(el, [{ id: 'c', r: 'Chefe do Estado', op: ['herda', 'é eleito'], v: 0 }, { id: 'e', r: 'Quem governa', op: ['é escolhido por cima', 'ganha eleições'], v: 1 }, { id: 'i', r: 'Imprensa livre', a: 0, b: 10, v: 7 }, { id: 'j', r: 'Juízes livres', a: 0, b: 10, v: 7 }], s => {
    const k = !s.e ? 0 : s.i < 5 ? 1 : s.j < 6 ? 2 : 3, N = ['autocracia fechada', 'autocracia eleitoral', 'democracia eleitoral', 'democracia liberal'], K = [VM, LR, AZ, VD]; let g = R(0, 0, 360, 164, '#EFE8DA') + Pg([[60, 60], [150, 60], [105, 28]], '#F7F1E1', NV, 1.6) + R(60, 60, 90, 62, '#F7F1E1', { s: NV, w: 1.6 }); for (let i = 0; i < 4; i++) g += R(68 + i * 21, 66, 9, 50, '#D9C9A5', { s: NV, w: 1 }); g += R(52, 122, 106, 8, '#D9C9A5', { s: NV, w: 1.2 }) + (s.c ? T(105, 52, 'R', { fs: 16 }) : Pg([[90, 52], [90, 38], [98, 45], [105, 34], [112, 45], [120, 38], [120, 52]], '#F6C445', NV, 1.3)) + T(105, 150, s.c ? 'república' : 'monarquia', { fs: 14 });
    for (let i = 0; i < 4; i++) g += R(196, 26 + i * 31, 150, 25, i == k ? K[i] : '#fff', { s: NV, w: 1.2, r: 5 }) + T(271, 43 + i * 31, N[3 - (3 - i)], { fs: 12.5, c: i == k ? '#fff' : '#8E949C' });
    return { f: [360, 164, g], n: (k == 0 ? '<b>Ninguém pergunta.</b> O dia da eleição é um dia como os outros.' : k == 1 ? '<b>Há eleição, e sabe-se quem ganha.</b> Os cartazes do outro caíram com o vento.' : k == 2 ? '<b>Vota-se de verdade.</b> Mas quem ganha escolhe também o árbitro.' : s.c ? '<b>O presidente perdeu no tribunal.</b> Resmungou e cumpriu.' : '<b>O rei corta fitas.</b> Quem governa é outro, e muda.') + ' <span class="muted">Os quatro tipos são os do instituto V-Dem, que usa centenas de perguntas. Aqui bastam quatro.</span>' };
  });
};

HW.sistema76 = function (el) {
  cena(el, [{ id: 's', r: 'Sistema', op: ['presidencialismo', 'parlamentarismo'], v: 0 }, { id: 'a', r: 'Apoio no parlamento', a: 0, b: 100, v: 40, st: 5, fmt: v => v + '%' }, { id: 'c', r: 'O chefe', op: ['governa mal', 'cometeu crime'], v: 0 }], s => {
    const cai = s.s ? s.a < 50 : s.c == 1 && s.a <= 33; let g = R(0, 0, 360, 164, '#F3E7CF'); for (let i = 0; i < 100; i++) { const f = Math.floor(i / 25), a = Math.PI * (1.04 + .92 * (i % 25) / 24), r = 58 + f * 15; g += C(122 + Math.cos(a) * r, 134 + Math.sin(a) * r, 4.6, (i % 25) * 4 + f < s.a ? '#5DBB7A' : '#E9786A', NV, .6); }
    g += T(122, 132, s.a + '%', { fs: 19 }) + (cai ? '<g transform="rotate(78 300 110)">' : '<g>') + C(300, 62, 12, '#F2C9A0', NV, 1.5) + Pg([[284, 112], [288, 78], [312, 78], [316, 112]], '#26375F', NV, 1.5) + '</g>' + T(300, 146, cai ? 'cai' : 'fica', { fs: 18, c: cai ? VM : VD });
    return { f: [360, 164, g], n: (s.s && cai ? '<b>Perdeu a votação de quinta.</b> Na sexta já há outro. A placa da porta é de encaixe.' : s.s ? '<b>Tem a maioria.</b> Telefona para cada um deles, todas as manhãs.' : cai ? '<b>Dois terços votaram contra.</b> Era preciso um crime, e havia.' : s.c ? '<b>Há crime e faltam votos.</b> Fica. Todos sabem, e ele também.' : s.a < 50 ? '<b>Fica, e não consegue aprovar nada.</b> Tem prazo até o fim do ano que vem.' : '<b>Governa.</b> O prazo corre.') + ' <span class="muted">Regras simplificadas. No Brasil o presidente só sai antes por crime, com dois terços da Câmara e do Senado.</span>' };
  });
};

HW.favor76 = function (el) {
  cena(el, [{ id: 'd', r: 'Dinheiro por ano', a: 1, b: 10, v: 6 }, { id: 'm', r: 'Como se dá', op: ['favor do líder', 'direito em lei'], v: 0 }, { id: 'g', r: 'O governo seguinte', op: ['é aliado', 'é adversário'], v: 1 }], s => {
    const h = s.d * 100, dep = s.m ? h * .95 : s.g ? h * .1 : h * .8, t = Math.round(dep / 10) * 10; let g = R(0, 0, 360, 164, '#F6E3C2'); [[h, 34, 'hoje'], [t, 204, 'depois']].forEach(q => { const n = Math.round(q[0] / 25); for (let i = 0; i < 40; i++) { const x = q[1] + (i % 8) * 16, y = 34 + Math.floor(i / 8) * 19; g += Pg([[x, y], [x + 6, y - 7], [x + 12, y]], i < n ? '#B4573A' : '#E5D3B0', NV, .7) + R(x + 1.5, y, 9, 8, i < n ? '#FFF6DC' : '#EBDDBF', { s: NV, w: .7 }); } g += T(q[1] + 62, 148, fmt(q[0]) + ' famílias ' + q[2], { fs: 12.5, c: q[2] == 'hoje' ? NV : t < h / 2 ? VM : VD }); });
    if (!s.m) g += R(166, 58, 26, 34, '#F6C445', { s: NV, w: 1.4 }) + C(179, 71, 6.5, '#F2C9A0', NV, 1) + Pg([[170, 92], [179, 80], [188, 92]], '#7A2A3A', NV, .8); else g += R(166, 58, 26, 34, '#fff', { s: NV, w: 1.4 }) + T(179, 80, 'lei', { fs: 13 });
    return { f: [360, 164, g], n: (s.m && s.g ? '<b>O adversário reclamou da despesa.</b> Pagou. Era lei.' : s.m ? '<b>Ninguém agradeceu.</b> É bom sinal.' : s.g ? '<b>Tiraram o retrato da parede.</b> Com ele foram os sapatos.' : '<b>Continua.</b> Trocaram o retrato por um parecido.') + ' <span class="muted">Números inventados para comparar. Uma lei também pode ser mudada, mas é preciso fazê-lo à vista de todos.</span>' };
  });
};

HW.freio76 = function (el) {
  cena(el, [{ id: 'c', r: 'Congresso', a: 0, b: 10, v: 3 }, { id: 'j', r: 'Juízes', a: 0, b: 10, v: 3 }, { id: 'i', r: 'Imprensa', a: 0, b: 10, v: 4 }, { id: 'p', r: 'O povo aplaude', a: 0, b: 100, v: 70, st: 5, fmt: v => v + '%' }], s => {
    const f = s.c + s.j + s.i + (100 - s.p) / 10, q = s.p / 10 + 14, d = Math.max(0, Math.min(1, (q + 6 - f) / 14)), x = 24 + d * 176; let g = R(0, 0, 360, 164, '#E9DDC8') + R(0, 126, 360, 38, '#C9B79A') + Pg([[262, 46], [350, 46], [306, 20]], '#F7F1E1', NV, 1.5) + R(262, 46, 88, 80, '#F7F1E1', { s: NV, w: 1.5 }); for (let i = 0; i < 4; i++) g += R(270 + i * 21, 54, 8, 66, '#E3D5B8', { s: NV, w: 1 }); [[s.c, AZ], [s.j, VD], [s.i, LR]].forEach((b, i) => { const h = b[0] * 6; g += R(218 + i * 13, 126 - h, 10, h, b[1], { s: NV, w: 1 }); });
    g += R(x, 104, 52, 17, '#6B7A4A', { s: NV, w: 1.6, r: 7 }) + R(x + 12, 90, 26, 15, '#7C8C56', { s: NV, w: 1.4, r: 4 }) + Ln(x + 36, 97, x + 62, 94, NV, 4); for (let i = 0; i < 4; i++) g += C(x + 8 + i * 12, 122, 5, '#3A3F47', NV, 1); g += T(112, 26, d > .8 ? 'chegou à escada' : d > .3 ? 'a caminho' : 'no quartel', { fs: 15, c: d > .8 ? VM : d > .3 ? LR : VD });
    return { f: [360, 164, g], n: (d > .8 && s.p > 60 ? '<b>Batem palmas.</b> É temporariamente. Alguém pergunta até quando, e pedem-lhe que não estrague a festa.' : d > .8 ? '<b>Não gostam, e não há quem o diga.</b> O jornal de hoje traz uma receita.' : d > .3 ? '<b>O motor está ligado.</b> Um juiz não dormiu em casa.' : s.p > 70 ? '<b>Querem, e não se pode.</b> Vão ter de esperar pela eleição.' : '<b>O tanque ficou no quartel.</b> Lavam-no aos sábados.') + ' <span class="muted">Modelo inventado. No Peru, em 1992, a única pesquisa permitida deu 71% a favor de fechar o Congresso.</span>' };
  });
};

HW.fila76 = function (el) {
  cena(el, [{ id: 'n', r: 'À sua frente', a: 5, b: 40, v: 20 }, { id: 'f', r: 'Os que furam', a: 0, b: 15, v: 4 }, { id: 'r', r: 'A regra', op: ['depende de quem', 'vale para todos'], v: 0 }], s => {
    const f = s.r ? 0 : s.f, t = (s.n + f) * 4, tot = Math.min(40, s.n) + f; let g = R(0, 0, 360, 164, '#E8EEF3') + R(300, 22, 48, 44, '#fff', { s: NV, w: 1.6 }) + T(324, 49, 'guichê', { fs: 11.5 }); for (let i = 0; i < tot; i++) { const x = 284 - (i % 18) * 15.6, y = 40 + Math.floor(i / 18) * 32, q = i < f; g += C(x, y - 8, 4.4, q ? '#F6C445' : '#C98F62', NV, .9) + Pg([[x - 5, y + 10], [x - 3, y - 3], [x + 3, y - 3], [x + 5, y + 10]], q ? VM : '#5B6470', NV, .9); }
    const x = 284 - (tot % 18) * 15.6, y = 40 + Math.floor(tot / 18) * 32; g += C(x, y - 9, 5.2, '#F2C9A0', NV, 1.2) + Pg([[x - 6, y + 11], [x - 3.5, y - 3], [x + 3.5, y - 3], [x + 6, y + 11]], AZ, NV, 1.2) + T(312, 118, Math.floor(t / 60) + 'h' + String(t % 60).padStart(2, '0'), { fs: 21, c: f ? VM : VD }) + T(312, 134, 'de espera', { fs: 11 });
    return { f: [360, 164, g], n: (s.r && s.f ? '<b>“O senhor sabe com quem está falando?”</b> “Com a senha ' + (s.n + 1) + '.”' : s.r || !f ? '<b>A fila anda.</b> É lenta, e é igual.' : f > 8 ? '<b>O guichê vai fechar.</b> Os de vermelho já foram. Os outros voltam amanhã.' : '<b>Mais ' + f * 4 + ' minutos.</b> Ninguém reclamou. Olharam para o chão.') + ' <span class="muted">Fila inventada, com 4 minutos para cada pessoa. Quem tem prioridade por lei, como idosos e grávidas, não fura: é a regra.</span>' };
  });
};

HW.direito76 = function (el) {
  cena(el, [{ id: 'l', r: 'Está na lei', op: ['não', 'sim'], v: 1 }, { id: 'd', r: 'Dinheiro', a: 0, b: 10, v: 5 }, { id: 'f', r: 'Fiscalização', a: 0, b: 10, v: 3 }, { id: 'q', r: 'Quem reclama', a: 0, b: 10, v: 4 }], s => {
    const a = s.l ? 100 : 25, b = a * (.3 + .07 * s.d), c = b * (.35 + .065 * s.f), e = Math.min(b, c + (b - c) * s.q * .07), V = [a, b, c, e], N = ['prometido', 'pago', 'cumprido', 'queixa']; let g = R(0, 0, 360, 164, '#F1E6D2'); V.forEach((v, i) => { const h = v * 1.02; g += R(26 + i * 60, 126 - h, 42, h, [AZ, '#8CC5EC', '#F6C445', VD][i], { s: NV, w: 1.2, r: 3 }) + T(47 + i * 60, 120 - h, Math.round(v), { fs: 12.5 }) + T(47 + i * 60, 143, N[i], { fs: 11 }); });
    g += Ln(16, 126, 260, 126, NV, 1.3) + T(312, 76, Math.round(e), { fs: 28, c: e < 40 ? VM : e < 75 ? LR : VD }) + T(312, 94, 'em cada 100', { fs: 11.5 });
    return { f: [360, 164, g], n: (!s.l ? '<b>Sem lei, depende da sorte.</b> Uns encontram uma boa pessoa.' : s.d < 3 ? '<b>Está escrito.</b> O papel é bonito, e a porta está fechada.' : s.f < 3 && s.q < 3 ? '<b>Ninguém foi ver.</b> O relatório diz que está tudo bem.' : e > 75 ? '<b>Chega a quase todos.</b> Os que faltam têm nome. Procure-os.' : '<b>Alguém escreveu uma carta.</b> Por causa dela, a porta abriu para outros.') + ' <span class="muted">Modelo inventado. No caso Ximenes Lopes, a queixa da irmã levou sete anos a ter sentença.</span>' };
  });
};

HW.reuniao76 = function (el) {
  cena(el, [{ id: 'p', r: 'Quanto se decide', a: 0, b: 30, v: 10, fmt: v => v + '%' }, { id: 'o', r: 'Obras que saem', a: 0, b: 100, v: 80, st: 5, fmt: v => v + '%' }, { id: 'h', r: 'A reunião', op: ['tarde da noite', 'com quem cuide das crianças'], v: 0 }], s => {
    let n = 1; const D = []; for (let a = 0; a < 10; a++) { D.push(n); n = Math.max(.1, Math.min(40, n * (1 + (s.o / 100 - .45) * Math.min(1, s.p / 8) * (s.h ? 1.25 : 1) - (s.p < 2 ? .2 : 0)))); } const mx = Math.max(4, ...D); let g = R(0, 0, 360, 164, '#E8EEF3') + Ln(16, 132, 256, 132, NV, 1.3); D.forEach((v, i) => { const h = v / mx * 104; g += R(22 + i * 23.5, 132 - h, 17, h, D[9] > 1 ? '#5DBB7A' : '#E9786A', { s: NV, w: 1 }) + T(30 + i * 23.5, 145, i + 1, { fs: 10.5 }); });
    const u = Math.round(D[9] * 1000 / 50) * 50; g += T(134, 159, 'pessoas, ano a ano', { fs: 11 }) + T(308, 74, fmt(u), { fs: 24, c: u < 1000 ? VM : VD }) + T(308, 92, 'no décimo ano', { fs: 11.5 });
    return { f: [360, 164, g], n: (s.p < 2 ? '<b>Serviram café.</b> Decidiu-se a cor do banco da praça.' : s.o < 40 ? '<b>As mesmas cadeiras, e menos gente.</b> A mulher do esgoto não veio. Está carregando água.' : u > 15000 ? '<b>Não cabem no ginásio.</b> Alguém trouxe um microfone, e agora ninguém o larga.' : u > 1000 ? '<b>Voltaram, e trouxeram o vizinho.</b> Ele veio para dizer que não acredita.' : '<b>Vêm sempre os mesmos.</b> Já se sentam nos mesmos lugares.') + ' <span class="muted">Modelo inventado. Em Porto Alegre foram de menos de 1 000, em 1990, para cerca de 40 mil, em 1999.</span>' };
  });
};

HW.erosao76 = function (el) {
  cena(el, [{ id: 't', r: 'Tira-se por ano', a: 0, b: 10, v: 5 }, { id: 'a', r: 'O povo reage no ano', a: 1, b: 20, v: 12 }, { id: 'r', r: 'Quem reage', op: ['só os atingidos', 'também os outros'], v: 0 }], s => {
    let L = 100; const D = []; for (let y = 1; y <= 20; y++) { L -= s.t; if (y >= s.a) L += (s.r ? 11 : 4) * Math.min(1, Math.max(0, L) / 40); L = Math.max(0, Math.min(100, L)); D.push(L); } const X = i => 22 + i * 12.4, Y = v => 132 - v * 1.08; let g = R(0, 0, 360, 164, '#fff') + R(16, Y(100), 246, Y(50) - Y(100), '#E3F4E8') + R(16, Y(50), 246, Y(20) - Y(50), '#FDF0D8') + R(16, Y(20), 246, Y(0) - Y(20), '#FBE0DC'); g += `<path d="${D.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join('')}" fill="none" stroke="#10245C" stroke-width="3"/>` + Ln(X(s.a - 1), Y(100), X(s.a - 1), Y(0), LR, 1.6) + T(X(0), 148, 'ano 1', { fs: 10.5, a: 'start' }) + T(X(19), 148, 'ano 20', { fs: 10.5, a: 'end' });
    const f = Math.round(D[19]); g += T(312, 74, f, { fs: 28, c: f < 20 ? VM : f < 50 ? LR : VD }) + T(312, 92, 'de liberdade', { fs: 11.5 });
    return { f: [360, 164, g], n: (!s.t ? '<b>Discute-se por causa do preço do ônibus.</b> É um país feliz.' : f < 5 ? '<b>Acabou, e não houve um dia.</b> Procuram no calendário e não acham.' : s.a > 14 && f < 50 ? '<b>Tarde.</b> Cada passo era pequeno, e este também parecia.' : f > 80 ? '<b>Voltou.</b> Foram à rua por uma lei que não era com eles.' : '<b>Segurou.</b> Não como antes. Há palavras que as pessoas ainda dizem baixo.') + ' <span class="muted">Modelo inventado. O traço laranja marca o ano da reação.</span>' };
  });
};

HW.dilema76 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
