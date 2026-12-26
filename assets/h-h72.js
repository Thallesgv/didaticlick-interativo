// DidatiClick · História H72: simulações próprias (olhos72, taxa72, espera72, campo72, fe72, braille72, grupos72, turma72, dilema72)
HW.olhos72 = function (el) {
  cena(el, [{ id: 'd', r: 'Dia', op: ['véspera', 'sexta-feira', 'segundo dia'], v: 1 }, { id: 'p', r: 'A professora diz', op: ['são melhores', 'não diz nada'], v: 0 }], s => {
    const on = s.d && !s.p, a = on ? (s.d == 1 ? 8 : 4) : 6, c = on ? (s.d == 1 ? 4 : 8) : 6; let g = R(0, 0, 360, 164, '#EFE6D2') + Ln(20, 130, 230, 130, NV, 1.5);
    [[60, a, '#6FA8D6', 'azuis'], [150, c, '#8A5A34', 'castanhos']].forEach(q => { for (let i = 0; i < q[1]; i++) g += R(q[0] - 24, 118 - i * 12.5, 48, 10, q[2], { s: NV, w: .9, r: 2 }); g += T(q[0], 148, q[3], { fs: 12 }); });
    g += T(294, 64, a == c ? 'iguais' : a > c ? 'os azuis' : 'os castanhos', { fs: 16, c: a == c ? VD : LR }) + T(294, 84, a == c ? 'como ontem' : 'acertam mais', { fs: 12 });
    return { f: [360, 164, g], n: (!s.d ? '<b>Nenhuma diferença.</b> Ninguém tinha reparado nos olhos.' : s.p ? '<b>Ela não diz nada.</b> É uma aula. Chove lá fora.' : s.d == 1 ? '<b>Bastou dizer.</b> Um lado acerta contas difíceis; o outro esquece as fáceis.' : '<b>Trocou.</b> São as mesmas cabeças.') + ' <span class="muted">Os blocos são inventados: a fonte diz que o desempenho subiu e caiu, sem dar as notas.</span>' };
  });
};

HW.taxa72 = function (el) {
  cena(el, [{ id: 'a', r: 'Moradores da cidade A', a: 100, b: 1000, v: 500, st: 100, fmt: v => fmt(v) + ' mil' }, { id: 't', r: 'Taxa da cidade A', a: 1, b: 40, v: 27 }, { id: 'b', r: 'Moradores da cidade B', a: 100, b: 1000, v: 500, st: 100, fmt: v => fmt(v) + ' mil' }], s => {
    const x = Math.round(s.a / 100 * s.t), y = Math.round(s.b / 100 * 10); let g = R(0, 0, 360, 164, '#F4F1E8'); [[90, x, s.t, 'A'], [270, y, 10, 'B']].forEach((q, k) => { g += T(q[0], 22, 'cidade ' + q[3], { fs: 13 }); for (let i = 0; i < Math.min(80, Math.ceil(q[1] / 5)); i++) g += C(q[0] - 66 + (i % 16) * 8.8, 38 + Math.floor(i / 16) * 11, 3.4, k ? AZ : VM); g += T(q[0], 118, q[1] + ' mortes', { fs: 16 }) + T(q[0], 138, q[2] + ' por 100 mil', { fs: 12.5, c: k ? AZ : VM }); });
    g += Ln(180, 14, 180, 148, '#B9B0A2', 1.2);
    return { f: [360, 164, g], n: (s.t == 10 ? '<b>Taxas iguais.</b> Viver em A ou em B é o mesmo risco.' : s.t > 10 && x <= y ? '<b>Menos mortes e mais perigo.</b> A é pequena. O número total engana; a taxa, não.' : s.t < 10 && x > y ? '<b>Mais mortes e menos perigo.</b> A é grande. É por isso que se divide.' : '<b>Risco de A: ' + String((s.t / 10).toFixed(1)).replace('.', ',') + ' vezes o de B.</b>' + (s.t == 27 ? ' É, arredondado, a distância entre negros e não negros no Brasil em 2024.' : '')) + ' <span class="muted">Cidades inventadas. Cada ponto vale cinco pessoas.</span>' };
  });
};

HW.espera72 = function (el) {
  const E = [[1983, 'O tiro. Depois, o chuveiro.'], [1984, 'Ela procura a Justiça.'], [1996, 'Novo julgamento: dez anos de pena. Ele recorre, solto.'], [2001, 'A comissão da OEA diz que o Brasil foi negligente.'], [2002, 'Ele sai da prisão. Cumpriu dois anos.'], [2006, 'A lei. Tem o nome dela.']];
  cena(el, [{ id: 'a', r: 'Ano', a: 1983, b: 2006, v: 1990, fmt: v => String(v) }], s => {
    const n = s.a - 1983; let k = 0; E.forEach((e, i) => { if (s.a >= e[0]) k = i; }); let g = R(0, 0, 360, 150, '#EDE7DB') + Ln(24, 96, 336, 96, NV, 2); for (let i = 0; i <= 23; i++) g += C(24 + i * 13.56, 96, i <= n ? 4.6 : 3, i <= n ? VM : '#fff', NV, 1); E.forEach((e, i) => { g += Ln(24 + (e[0] - 1983) * 13.56, 90, 24 + (e[0] - 1983) * 13.56, 78, i <= k ? NV : '#B9B0A2', 1.6); });
    g += T(180, 40, s.a, { fs: 26 }) + T(180, 60, n + (n == 1 ? ' ano' : ' anos') + ' depois', { fs: 12.5 }) + T(24, 120, '1983', { fs: 11 }) + T(330, 120, '2006', { fs: 11 });
    return { f: [360, 150, g], n: '<b>' + E[k][1] + '</b> ' + (E[k][0] == s.a ? '' : 'Isso foi em ' + E[k][0] + '. Este ano não há notícia. Ela tem consultas, papéis, uma cadeira de rodas.') + ' <span class="muted">Cada ponto é um ano.</span>' };
  });
};

HW.campo72 = function (el) {
  cena(el, [{ id: 'a', r: 'Anos', a: 1, b: 30, v: 5 }, { id: 't', r: 'Mortes por ano', a: 0, b: 74, v: 38 }], s => {
    const m = s.a * s.t, d = s.t ? Math.round(365 / s.t) : 0; let g = R(0, 0, 360, 164, '#E7EBD8'); for (let i = 0; i < 365; i++) g += R(14 + (i % 31) * 7.2, 16 + Math.floor(i / 31) * 10.6, 5.6, 8, s.t && Math.floor((i + 1) * s.t / 365) > Math.floor(i * s.t / 365) ? VM : '#fff', { s: '#A9B08C', w: .6 });
    g += T(300, 56, fmt(m), { fs: 27, c: m ? VM : VD }) + T(300, 74, s.a == 1 ? 'em um ano' : 'em ' + s.a + ' anos', { fs: 12 }) + T(300, 108, s.t ? 'um a cada' : 'nenhum', { fs: 11.5 }) + (s.t ? T(300, 126, d + (d == 1 ? ' dia' : ' dias'), { fs: 16 }) : '');
    return { f: [360, 164, g], n: (!s.t ? '<b>Um calendário em branco.</b> Nunca houve um assim.' : s.t == 74 ? '<b>Setenta e quatro.</b> Foi o que se contou em 2017, o pior ano da série.' : s.t > 35 && s.t < 41 ? '<b>É a média brasileira de 1996 a 2025.</b> Em 30 anos, 1 149 pessoas.' : '<b>Cada quadrado vermelho é um dia em que alguém não voltou da roça.</b>') + ' <span class="muted">O calendário espalha as mortes por igual; na vida elas vêm juntas. Contagem da Comissão Pastoral da Terra.</span>' };
  });
};

HW.fe72 = function (el) {
  const F = [['Umbanda', 228, 'A mais atacada das que se conhecem.'], ['Candomblé', 161, 'A de Kayllane.'], ['Umbanda e candomblé', 47, 'Há quem frequente as duas casas.'], ['Outras afro-brasileiras', 40, 'Muitas, com muitos nomes.'], ['Evangélica', 72, 'Também há quem zombe da saia e da Bíblia.'], ['Católica', 37, 'A santa quebrada na praça.'], ['Espírita', 30, 'Dizem que é coisa de medo.']];
  cena(el, [{ id: 'r', r: 'Religião da vítima', op: F.map(x => x[0]), v: 1 }], s => {
    let g = R(0, 0, 360, 166, '#F3EBDA'); F.forEach((f, i) => { const y = 14 + i * 21; g += R(150, y, f[1] * .72, 14, i == s.r ? LR : i < 4 ? '#C9A27C' : '#A9B8C9', { s: NV, w: i == s.r ? 1.8 : .9 }) + T(144, y + 11, f[0], { fs: 10.5, a: 'end' }) + T(156 + f[1] * .72, y + 11, f[1], { fs: 11, a: 'start' }); });
    return { f: [360, 166, g], n: '<b>' + F[s.r][0] + ': ' + F[s.r][1] + '.</b> ' + F[s.r][2] + ' <span class="muted">Janeiro de 2025 a janeiro de 2026, só casos com religião anotada; ao todo foram 2 774 denúncias. A lista não traz todas as religiões.</span>' };
  });
};

HW.braille72 = function (el) {
  const B = '1 12 14 145 15 124 1245 125 24 245 13 123 134 1345 135 1234 12345 1235 234 2345 136 1236 2456 1346 13456 1356'.split(' '), A = 'abcdefghijklmnopqrstuvwxyz', P = ['paz', 'voz', 'casa', 'amigo'];
  const cel = (x, y, k, z, num) => { let g = ''; for (let i = 0; i < 6; i++) { const on = B[k].includes(String(i + 1)), px = x + (i > 2 ? z : 0), py = y + (i % 3) * z; g += C(px, py, z * .34, on ? NV : '#fff', on ? NV : '#C9C2B2', 1.2) + (num ? T(px + (i > 2 ? 17 : -17), py + 4, i + 1, { fs: 10 }) : ''); } return g; };
  cena(el, [{ id: 'l', r: 'Letra', a: 0, b: 25, v: 3, fmt: v => A[v] }, { id: 'p', r: 'Palavra', op: P, v: 0 }], s => {
    let g = R(0, 0, 360, 164, '#EFE9DB') + R(16, 14, 116, 136, '#fff', { s: NV, w: 1.4, r: 8 }) + cel(58, 44, s.l, 30, 1) + T(74, 140, A[s.l], { fs: 20 }) + R(146, 14, 198, 136, '#fff', { s: NV, w: 1.4, r: 8 }); const w = P[s.p], z = 36; [...w].forEach((c, i) => { const x = 245 - (w.length - 1) * z / 2 + i * z - 6; g += cel(x, 56, A.indexOf(c), 12) + T(x + 6, 116, c, { fs: 16 }); });
    return { f: [360, 164, g], n: '<b>' + A[s.l] + ': ' + (B[s.l].length == 1 ? 'ponto ' : 'pontos ') + [...B[s.l]].join(', ') + '.</b> ' + (s.l < 10 ? 'As dez primeiras letras usam só os quatro pontos de cima.' : s.l < 20 && s.l != 22 ? 'É a letra ' + A[s.l - 10] + ' com o ponto 3 a mais.' : s.l == 22 ? 'O w entrou depois e não segue a fila.' : 'Ganhou os pontos 3 e 6.') + ' <span class="muted">Feche os olhos e imagine a palavra ao lado debaixo do dedo. Uma letra tem uns seis milímetros de altura.</span>' };
  });
};

HW.grupos72 = function (el) {
  cena(el, [{ id: 'f', r: 'O que fazem', op: ['disputam um troféu', 'só almoçam juntos', 'consertam a água', 'puxam o caminhão'], v: 0 }, { id: 'd', r: 'Dias', a: 1, b: 7, v: 3 }], s => {
    const h = s.f == 0 ? Math.min(100, 30 + s.d * 10) : s.f == 1 ? 90 : Math.max(15, 95 - s.d * (s.f == 2 ? 10 : 12)), m = Math.round((100 - h) / 100 * 11 * .8), z = Math.max(0, h - 15) * .55; let g = R(0, 0, 360, 164, '#DCE8D2') + R(0, 122, 360, 42, '#A9C08E'); for (let i = 0; i < 11; i++) { const y = 60 + (i % 3) * 24, x = 30 + Math.floor(i / 3) * 24, tr = i < m; g += C(140 - z * 1 - 78 + x, y, 8, tr ? '#D9A441' : '#B4573A', NV, 1.1) + C(300 + z * .5 - x, y, 8, tr ? '#B4573A' : '#D9A441', NV, 1.1); }
    g += T(180, 26, 'raiva: ' + Math.round(h) + ' em 100', { fs: 14, c: h > 60 ? VM : h > 35 ? LR : VD }) + T(180, 152, h > 60 ? 'cada um do seu lado' : h > 35 ? 'já trocam nomes' : 'pedem o mesmo ônibus', { fs: 13 });
    return { f: [360, 164, g], n: ['<b>Basta um troféu.</b> Em poucos dias queimaram uma bandeira e reviraram uma cabana.', '<b>Juntos à mesa.</b> Não bastou. Mudar de lugar não muda de ideia.', '<b>A água acabou para todos.</b> Ninguém pergunta de que time é a mão que segura o cano.', '<b>O caminhão é da comida.</b> Puxam com a corda que tinham usado uns contra os outros.'][s.f] + ' <span class="muted">Colônia de férias em Oklahoma, 1954: 22 meninos, os Eagles e os Rattlers. A “raiva” é um número inventado. E há uma suspeita: a equipe do pesquisador armou várias das situações.</span>' };
  });
};

HW.turma72 = function (el) {
  cena(el, [{ id: 'n', r: 'Alunos na sala', a: 10, b: 45, v: 35 }, { id: 'c', r: 'Não se calam', a: 0, b: 20, v: 1 }], s => {
    const f = Math.round(s.n * .398), q = Math.min(s.c, s.n - f), k = Math.min(f, q * 2); let g = R(0, 0, 360, 164, '#E9E4D8'); for (let i = 0; i < s.n; i++) { const x = 24 + (i % 9) * 26, y = 26 + Math.floor(i / 9) * 27; g += C(x, y, 9, i < f ? (i < k ? '#F6C445' : VM) : i < f + q ? VD : '#fff', NV, 1.1); }
    g += T(302, 48, f, { fs: 27, c: VM }) + T(302, 66, 'já sofreram', { fs: 11.5 }) + T(302, 100, f - k, { fs: 22, c: f - k ? LR : VD }) + T(302, 118, 'sentem-se sós', { fs: 11.5 });
    return { f: [360, 164, g], n: (!s.c ? '<b>Todos viram.</b> Os brancos olham para o caderno.' : f - k ? '<b>' + q + (q == 1 ? ' pessoa fala.' : ' pessoas falam.') + '</b> Para ' + k + ', o dia mudou.' : '<b>Ninguém ficou sozinho no banco.</b> Não eram heróis. Eram ' + q + '.') + ' <span class="muted">Usa os 39,8% da pesquisa de 2024. Que cada pessoa apoie duas é invenção nossa; a sua sala pode ser diferente.</span>' };
  });
};

HW.dilema72 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
