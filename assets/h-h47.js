// DidatiClick · História H47: simulações próprias (pais47, pao47, italia47, telegrama47, avenida47, lingua47, regua47, voto47, dilema47)
HW.pais47 = function (el) {
  const O = ['não', 'sim'];
  cena(el, [{ id: 'n', r: 'Povo que se sente um só', op: O, v: 1 }, { id: 't', r: 'Território', op: O, v: 1 }, { id: 'g', r: 'Governo próprio', op: O, v: 0 }, { id: 'r', r: 'Outros países reconhecem', op: O, v: 0 }], s => {
    const P = [['nação', s.n, '#F47B20'], ['território', s.t, '#4E8B4A'], ['governo', s.g, '#1F6FB0'], ['reconhecido', s.r, '#D9A441']], q = s.n + s.t + s.g + s.r; let g = R(0, 0, 360, 116, '#F4F1E8'); P.forEach((e, i) => { const x = 14 + i * 85; g += R(x, 14, 78, 68, e[1] ? e[2] : '#fff', { s: NV, w: 1.8, r: 8, d: e[1] ? '' : '5 4' }) + T(x + 39, 104, e[0], { fs: 11.5 }) + T(x + 39, 57, e[1] ? '✓' : '?', { fs: 24, c: e[1] ? '#fff' : '#8E9AA8' }); });
    const n = q == 4 ? '<b>Um país por inteiro.</b> Agora falta combinar o resto: quem paga, quem manda, quem limpa.' : !s.t ? 'Sem território, não há Estado. Pode haver povo: os rom vivem assim há séculos.' : !s.g ? (s.n ? '<b>Nação sem Estado.</b> Tem memória e chão; obedece a leis de outro.' : 'Um pedaço de mapa com donos distantes: colônia, ou quase.') : !s.r ? (s.n ? 'Bandeira, governo, fronteira. O vizinho finge que não vê. Sem reconhecimento, nem carta chega.' : 'Há quem mande, ninguém reconhece e ninguém se sente dali.') : 'Estado reconhecido, povo dividido. Muitos são assim: várias nações sob uma lei só.';
    return { f: [360, 116, g], n };
  });
};
HW.pao47 = function (el) {
  cena(el, [{ id: 'p', r: 'Preço do pão', a: 10, b: 45, v: 18 }, { id: 'd', r: 'Sem trabalho', a: 0, b: 60, v: 15, st: 5, u: '%' }, { id: 'j', r: 'Jornais', op: ['livres', 'censurados'], v: 1 }], s => {
    const t = Math.min(100, Math.round((s.p - 10) * 1.5 + s.d * .8 + (s.j ? 8 : 0))); let g = R(0, 0, 360, 132, '#F4F1E8') + T(16, 20, 'salário do dia: 40 moedas', { a: 'start', fs: 12 }) + R(16, 28, 328, 24, '#CFE8D2', { s: NV, w: 1.2 }) + R(16, 28, 328 * Math.min(1, s.p / 40), 24, '#C9A15C', { s: NV, w: 1.2 }) + T(22, 45, 'pão', { a: 'start', fs: 12.5 }) + T(16, 80, 'tensão na rua', { a: 'start', fs: 12 }) + R(16, 88, 328, 22, '#fff', { s: NV, w: 1.2 }) + R(16, 88, 3.28 * t, 22, t > 70 ? VM : t > 40 ? LR : VD, { s: NV, w: 1.2 }) + Ln(246, 84, 246, 114, NV, 2.4) + T(246, 126, 'barricada', { fs: 11 });
    return { f: [360, 132, g], n: (t > 70 ? '<b>As pedras saem do chão.</b> Basta um boato, um tiro, uma ópera.' : t > 40 ? 'Filas, resmungos, vidraças. O governo diz que é passageiro.' : 'Reclama-se do tempo.') + (s.p >= 40 ? ' O pão come o salário inteiro. Aluguel é piada.' : '') + (s.j ? ' Com censura, o boato vale mais que a notícia.' : ' Jornal livre irrita ministros e avisa a tempo.') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.italia47 = function (el) {
  const E = [['Piemonte', 1815, 14, 8, 88, 34], ['Lombardia', 1859, 104, 8, 88, 34], ['Vêneto', 1866, 194, 8, 76, 34], ['Toscana', 1860, 104, 44, 88, 28], ['Roma, do papa', 1870, 150, 74, 104, 28], ['Duas Sicílias', 1860, 212, 104, 132, 34]];
  cena(el, [{ id: 'a', r: 'Ano', a: 1850, b: 1875, v: 1859, fmt: v => String(v) }, { id: 'q', r: 'Olhar de', op: ['mapa', 'camponês'], v: 0 }], s => {
    let g = R(0, 0, 360, 146, '#CFE6F2'), k = 0; E.forEach((e, i) => { const on = s.a >= e[1]; if (on) k++; g += R(e[2], e[3], e[4], e[5], on ? '#7BA564' : '#E8DCC4', { s: NV, w: 1.6, r: 7 }) + T(e[2] + e[4] / 2, e[3] + e[5] / 2 + 4.5, e[0], { fs: 12.5 }); }); g += T(14, 138, `${k} de 6 peças no reino`, { a: 'start', fs: 12 });
    const n = s.q ? (s.a < 1860 ? 'O senhor é o mesmo do avô. Imposto, enxada, malária.' : s.a < 1861 ? '<b>Prometeram terra.</b> Esperamos na praça.' : 'Bandeira nova, imposto novo, serviço militar novo. O dono da terra é o de sempre.') : (s.a < 1859 ? 'Sete Estados e um exército austríaco no norte.' : s.a < 1861 ? 'Guerra ao norte, camisas vermelhas ao sul.' : s.a < 1866 ? '<b>Reino da Itália.</b> Faltam Veneza e Roma.' : s.a < 1870 ? 'Veneza entra. O papa resiste em Roma, com tropas francesas.' : '<b>Roma é capital.</b> Os franceses foram chamados para outra guerra: a do telegrama.');
    return { f: [360, 146, g], n: n + ' <span class="muted">Peças simplificadas, fora de escala.</span>' };
  });
};
HW.telegrama47 = function (el) {
  const L = ['O embaixador abordou o rei no passeio.', 'Exigiu promessa para sempre.', 'O rei recusou com cortesia.', 'Disse que ainda não tinha notícias.', 'Mandou avisar que não o receberá.'], id = ['a', 'b', 'c', 'd', 'e'];
  cena(el, L.map((t, i) => ({ id: id[i], r: ['1. O encontro', '2. A exigência', '3. A cortesia', '4. Sem notícias', '5. Não recebe'][i], op: ['manter', 'cortar'], v: 0 })), s => {
    const c = id.map(k => s[k]); let g = R(0, 0, 360, 138, '#FBF3D6', { s: NV, w: 1.6 }); L.forEach((t, i) => { const y = 24 + i * 24; g += T(14, y, (i + 1) + '. ' + t, { a: 'start', fs: 12.5, c: c[i] ? '#B9AF92' : NV }) + (c[i] ? Ln(12, y - 4, 330, y - 4, VM, 3) : ''); });
    const gentil = !c[2] + !c[3], duro = !c[1] + !c[4], n = c.every(x => x) ? 'Página em branco. Silêncio também assusta.' : gentil == 0 && duro == 2 ? '<b>É quase o texto de Bismarck.</b> Os franceses leem insulto. Os alemães, também.' : gentil == 2 && duro == 2 ? 'O relato inteiro: conversa chata entre pessoas educadas. Nenhum jornal venderia.' : duro == 0 ? 'Parece um encontro de amigos. Mentira pelo outro lado.' : gentil ? 'Sobrou uma gentileza. Ela estraga a guerra.' : 'Seco. Falta pouco para virar ofensa.';
    return { f: [360, 138, g], n: n + ' <span class="muted">Linhas resumidas a partir do relato.</span>' };
  });
};
HW.avenida47 = function (el) {
  cena(el, [{ id: 'r', r: 'Rua', op: ['viela medieval', 'avenida nova'], v: 0 }, { id: 'h', r: 'Barricada', a: 1, b: 10, v: 5 }, { id: 'a', r: 'Ataque', op: ['de frente', 'canhão de longe', 'pelos fundos'], v: 0 }], s => {
    const W = s.r ? 220 : 90, x = 180 - W / 2, mat = s.h * (s.r ? .38 : 1), re = Math.max(0, Math.round((mat * 6 - (s.a == 1 ? (s.r ? 26 : 9) : s.a == 2 ? 18 : 4)))); let g = R(0, 0, 360, 142, '#D8E2EA') + R(0, 10, x, 120, '#D9C9A8', { s: NV, w: 1.4 }) + R(x + W, 10, 360 - x - W, 120, '#E8C27A', { s: NV, w: 1.4 }) + Pg([[x, 130], [x + W, 130], [x + W * .7, 60], [x + W * .3, 60]], '#A9A295', NV, 1); const al = mat * 5; for (let i = 0; i < Math.round(W / 15); i++) for (let j = 0; j < Math.max(1, Math.round(al / 9)); j++) g += R(x + i * 15 + (j % 2) * 4, 118 - j * 9, 14, 9, (i + j) % 3 ? '#8E9AA8' : '#8E6338', { s: NV, w: .8 }); if (s.a == 1) g += C(180, 56, 8, '#22222C', NV, 1.4) + Ln(180, 64, 180, 112 - al, VM, 2, '4 3');
    return { f: [360, 142, g], n: (re > 30 ? '<b>Segura o dia inteiro.</b>' : re > 12 ? 'Segura algumas horas.' : '<b>Cai antes do almoço.</b>') + (s.r ? ' A mesma pilha de pedras não fecha uma avenida.' : ' Viela estreita, muro alto: vizinhos ajudam das janelas.') + (s.a == 1 ? (s.r ? ' O canhão enxerga longe em linha reta.' : ' A curva da viela esconde o alvo.') : s.a == 2 ? ' Em 1871, os soldados abriram buracos de casa em casa.' : '') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.lingua47 = function (el) {
  cena(el, [{ id: 'e', r: 'Escola', op: ['castiga', 'ignora', 'ensina as duas'], v: 0 }, { id: 'c', r: 'Em casa', op: ['fala-se', 'por vergonha, cala-se'], v: 0 }, { id: 'g', r: 'Gerações', a: 0, b: 6, v: 3 }], s => {
    const k = [.62, .82, 1.02][s.e] * (s.c ? .55 : 1), Y = []; let v = 80; for (let i = 0; i <= s.g; i++) { Y.push(Math.min(95, v)); v *= k; } let g = R(0, 0, 360, 128, '#F4F1E8') + Ln(14, 104, 350, 104, NV, 1.6); const N = ['bisavó', 'avó', 'mãe', 'você', 'filhos', 'netos', 'bisnetos']; Y.forEach((y, i) => { const x = 20 + i * 48; g += R(x, 104 - y * .9, 34, y * .9, y > 40 ? VD : y > 15 ? LR : VM, { s: NV, w: 1.1 }) + T(x + 17, 99 - y * .9, Math.round(y) + '%', { fs: 11 }) + T(x + 17, 119, N[i], { fs: 9.5 }); }); const f = Y[Y.length - 1];
    return { f: [360, 128, g], n: (f < 5 ? '<b>Sobram os nomes das ruas</b> e uma cantiga que ninguém traduz.' : f < 30 ? 'Os velhos falam entre si. Os netos sorriem e não entendem.' : f < 70 ? 'Metade ainda responde. A outra metade entende e finge que não.' : 'A língua vai à feira, à escola e ao namoro. Vive.') + (s.c ? ' A vergonha faz em casa o que o castigo faz na sala.' : '') + ' <span class="muted">Porcentagem de falantes. Modelo inventado.</span>' };
  });
};
HW.regua47 = function (el) {
  const D = [['banhos por semana', [2, 7, 5, 4]], ['navios de guerra', [9, 1, 2, 3]], ['anos de história escrita', [3, 2, 7, 9]], ['línguas que cada um fala', [2, 7, 5, 3]], ['festas por ano', [4, 8, 7, 6]]], N = ['Europa', 'África', 'Índia', 'China'], K = [AZ, LR, VD, VM];
  cena(el, [{ id: 'm', r: 'O que se mede', op: D.map(d => d[0]), v: 1 }, { id: 'q', r: 'Quem escolheu a régua', op: ['quem quer dominar', 'quem quer conhecer'], v: 0 }], s => {
    const v = D[s.m][1], o = [0, 1, 2, 3].sort((a, b) => v[b] - v[a]); let g = R(0, 0, 360, 128, '#F4F1E8'); o.forEach((i, j) => { const h = 88 - j * 22, x = 16 + j * 84; g += R(x, 116 - h, 80, h, s.q ? '#E6DFCC' : K[i], { s: NV, w: 1.3 }) + C(x + 40, 116 - h - 9, 7, K[i], NV, 1) + T(x + 40, 112, N[i], { fs: 12, c: s.q ? NV : '#fff' }); });
    return { f: [360, 128, g], n: `Medindo ${D[s.m][0]}, o topo é: <b>${N[o[0]]}</b>. ` + (s.q ? 'E daí? O número conta uma coisa só. Pergunte a próxima.' : s.m == 1 ? 'Eis a régua preferida dos almirantes. Chamaram-na de civilização.' : 'Essa régua não entrou nos livros do sábio. Por que será?') + ' <span class="muted">Valores inventados: continentes inteiros não cabem num número.</span>' };
  });
};
HW.voto47 = function (el) {
  cena(el, [{ id: 'c', r: 'Compareceram', a: 20, b: 100, v: 60, st: 5, u: '%' }, { id: 's', r: 'Votos no sim', a: 20, b: 100, v: 60, u: '%' }, { id: 'r', r: 'Regra', op: ['mais da metade dos votos', 'metade de todos os eleitores', 'depois, 3/4 do Parlamento'], v: 0 }], s => {
    const t = s.c * s.s / 100, ok = s.r == 0 ? s.s > 50 : s.r == 1 ? t > 50 : null; let g = R(0, 0, 360, 118, '#F4F1E8') + T(16, 18, 'todos os eleitores', { a: 'start', fs: 12 }) + R(16, 26, 328, 44, '#E6DFCC', { s: NV, w: 1.4 }) + R(16, 26, 3.28 * s.c, 44, '#F0A9A0', { s: NV, w: 1 }) + R(16, 26, 3.28 * t, 44, VD, { s: NV, w: 1 }) + Ln(180, 20, 180, 78, NV, 2.6, '5 3') + T(22, 52, 'sim', { a: 'start', fs: 13, c: '#fff' }); [['sim', VD], ['não', '#F0A9A0'], ['não foi', '#E6DFCC']].forEach((e, i) => g += R(16 + i * 86, 90, 14, 14, e[1], { s: NV, w: 1 }) + T(36 + i * 86, 102, e[0], { a: 'start', fs: 12 })); g += T(180, 90, '', {});
    return { f: [360, 118, g], n: `O sim teve ${s.s}% dos votos, ou <b>${Math.round(t)}% de todos os eleitores</b>. ` + (ok === null ? '<b>Quem decide é o Parlamento.</b> Em Bougainville, 97,7% de sim viraram 25 votos entre 106.' : ok ? '<b>Aprovado.</b> Agora vem a parte difícil.' : '<b>Não passou.</b> ' + (s.s > 50 ? 'A maioria dos que votaram queria. A regra não deixou.' : 'Pergunta feita, resposta dada.')) + (s.c < 40 ? ' Pouca gente foi. Desinteresse ou boicote?' : '') };
  });
};
HW.dilema47 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
