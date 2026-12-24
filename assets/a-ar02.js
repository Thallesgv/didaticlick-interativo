// AR02 · Cor: interativos e dados dos desafios.
// ---- desafios
const LUZ = [['#FF0000', 'vermelho', 1], ['#00FF00', 'verde', 2], ['#0000FF', 'azul', 4], ['#FFFF00', 'amarelo', 3], ['#FF00FF', 'magenta', 5], ['#00FFFF', 'ciano', 6], ['#FFFFFF', 'branco', 7]];
const EXPL = { 1: 'Só o vermelho está aceso.', 2: 'Só o verde está aceso.', 4: 'Só o azul está aceso.', 3: 'Vermelho com verde, em luz, dá <b>amarelo</b>.', 5: 'Vermelho com azul dá <b>magenta</b>, um rosa-arroxeado.', 6: 'Verde com azul dá <b>ciano</b>, um azul-claro esverdeado.', 7: 'Os três juntos dão <b>branco</b>.' };
const palco = k => SVG(300, 96, R(0, 0, 300, 96, '#12141F', { r: 8 }) + [[1, '#FF0000', 60, 'vermelho'], [2, '#00FF00', 150, 'verde'], [4, '#0000FF', 240, 'azul']].map(([b, c, x, n]) => `<path d="M${x - 10} 12H${x + 10}L${x + 16} 34H${x - 16}Z" fill="#6B7A99"/>` + (k & b ? `<path d="M${x - 15} 34H${x + 15}L${x + 32} 74H${x - 32}Z" fill="${c}" opacity=".75"/>` : '') + T(x, 90, n + (k & b ? '' : ' (apagado)'), { fs: 10, c: '#fff' })).join(''));
const PIG = [['ultramar', '#1F3FA0', 'Sou um pó azul. Vim de uma pedra do Afeganistão e, no século XVII, só rico me comprava. Quem sou?', 'lápis-lazúli moído. Vermeer o usou no turbante da moça.'],
  ['ocre', '#B5651D', 'Sou terra com ferro. Estou nas cavernas há dezenas de milhares de anos e quase não mudo com a luz. Quem sou?', 'uma terra colorida por óxido de ferro.'],
  ['púrpura', '#6E1E4F', 'Era preciso juntar milhares de caramujos do mar para me conseguir. Eu vestia imperadores romanos. Quem sou?', 'tirada de caramujos marinhos.'],
  ['carmim', '#A8152B', 'Sou um vermelho feito de um inseto que vive em cactos. Quem sou?', 'vem da cochonilha.'],
  ['urucum', '#C8321A', 'Sou uma semente vermelha. Pinto a pele, a comida e a cerâmica. Quem sou?', 'a semente do urucuzeiro, a mesma do colorau.'],
  ['jenipapo', '#1C2233', 'Saio quase transparente de um fruto verde. Na pele, escureço em horas e duro dias. Quem sou?', 'o suco do fruto verde fica preto-azulado na pele.'],
  ['pau-brasil', '#A33B2A', 'Sou uma madeira que tinge de vermelho. Dei nome a um país. Quem sou?', 'a árvore que deu nome ao Brasil.'],
  ['malva de Perkin', '#9B5FA8', 'Nasci num laboratório, em 1856, quando um rapaz de 18 anos procurava um remédio. Quem sou?', 'William Perkin tentava fazer quinina, contra a malária.']];
const PED = [['um concerto calmo, noturno, à beira do rio.', ['#16324F', '#2A628F', '#9DB4C0'], 'Azuis frios, escuros e pouco saturados: noite e silêncio.'],
  ['uma festa junina, animada e quente.', ['#E4572E', '#FFC914', '#F29E4C'], 'Vermelho, amarelo e laranja: fogueira, calor e movimento.'],
  ['uma linha de produtos para recém-nascidos, bem suave.', ['#FCE1E4', '#DDEDF7', '#FFF6D9'], 'Valores claros e pouca saturação: delicadeza.'],
  ['uma feira de produtos do campo, natural e rústica.', ['#7A8B45', '#B08957', '#E9DFC7'], 'Verde-oliva, terra e palha: cores que lembram o campo.'],
  ['um filme de suspense sombrio.', ['#15171C', '#3B4A3F', '#7E1F1F'], 'Quase tudo escuro, um verde doentio e um vermelho profundo.'],
  ['um campeonato infantil de jogos, vibrante e brincalhão.', ['#E53935', '#FDD835', '#1E88E5'], 'As três primárias vivas: contraste máximo, energia.']];
// quatro opções: a certa e três outras, na ordem sorteada
const quatro = o => { const L = o.f.filter(k => k != o.k).slice(0, 3), i = o.f.indexOf(o.k) % 4; L.splice(i, 0, o.k); return L; };
const forca = v => v == 0 ? 'apagado' : v == 128 ? 'pela metade' : 'no máximo';
const espelha = (a, b, x, y, ponte) => SVG(320, 120, R(0, 0, 158, 120, a) + R(162, 0, 158, 120, b) + (ponte ? R(79, 48, 162, 24, x) : '') + R(56, 36, 48, 48, x) + R(216, 36, 48, 48, y));
// ---- módulo 1
AW.prisma = function (el) {
  const E = ['#E3262C', '#F5821F', '#FFE100', '#2C9F45', '#1FA8E0', '#2B3F9E', '#6B2C91'], N = ['vermelho', 'laranja', 'amarelo', 'verde', 'azul', 'anil', 'violeta'];
  const P = (x, inv) => `<path d="${inv ? `M${x - 34} 50H${x + 34}L${x} 122Z` : `M${x} 40L${x - 34} 112H${x + 34}Z`}" fill="#BED7FF" fill-opacity=".35" stroke="#DCE8FF" stroke-width="1.5"/>`;
  const faixa = (x1, y1, d1, x2, y2, d2) => E.map((c, i) => `<path d="M${x1} ${y1 + i * d1}V${y1 + (i + 1) * d1 + .4}L${x2} ${y2 + (i + 1) * d2 + .4}V${y2 + i * d2}Z" fill="${c}"/>`).join('');
  cena(el, [{ id: 'p', r: 'Prova', op: ['um prisma', 'isolar uma cor', 'juntar de novo'] }, { id: 'c', r: 'cor isolada', a: 0, b: 6, v: 0, fmt: v => N[v] }], s => {
    let g = R(0, 0, 360, 170, '#161B2E', { r: 8 }) + R(0, 0, 8, 78, '#3B4566') + R(0, 90, 8, 80, '#3B4566') + Ln(8, 84, 78, 78, '#fff', 4), n;
    if (s.p == 0) { g += faixa(100, 74, 1.4, 346, 40, 13) + P(92) + R(346, 24, 6, 124, '#E9ECF5'); n = 'Entra luz branca, saem as cores. A dúvida da época: o vidro <b>separa</b> ou <b>fabrica</b> as cores?'; }
    if (s.p == 1) { const c = E[s.c], y = 52 + s.c * 9; g += faixa(100, 74, 1.4, 186, 48, 9) + P(92) + R(186, 20, 6, y - 20, '#8792B0') + R(186, y + 9, 6, 150 - y - 9, '#8792B0') + Ln(192, y + 4, 262, 84, c, 6) + Ln(262, 84, 344, 88 + s.c * 5, c, 7) + P(264) + R(346, 24, 6, 134, '#E9ECF5'); n = `Só o <b>${N[s.c]}</b> passa pela fenda. No segundo prisma, ele desvia, mas continua ${N[s.c]}: o vidro não fabrica cor. Quem desvia mais? Compare o vermelho com o violeta.`; }
    if (s.p == 2) { g += faixa(100, 74, 1.4, 250, 58, 7) + Ln(262, 84, 346, 90, '#fff', 5) + P(92) + P(264, 1) + R(346, 24, 6, 134, '#E9ECF5'); n = 'Um segundo prisma, ao contrário, recolhe as cores: elas se somam e a luz volta a ser <b>branca</b>.'; }
    return { f: [360, 170, g], n }; });
};
AW.somaluz = function (el) {
  const nome = (r, g, b) => { const k = [r, g, b].map(v => v > 60), t = k.map(Number).join(''); return { '000': 'quase escuro', '100': 'vermelho', '010': 'verde', '001': 'azul', '110': g < r * .7 ? 'laranja' : 'amarelo', '101': 'magenta', '011': 'ciano', '111': Math.max(r, g, b) - Math.min(r, g, b) < 60 ? 'branco (ou cinza, se fraco)' : 'uma cor clara, meio lavada' }[t]; };
  cena(el, [{ id: 'r', r: 'vermelho', a: 0, b: 100, v: 100, u: '%' }, { id: 'g', r: 'verde', a: 0, b: 100, v: 0, u: '%' }, { id: 'z', r: 'azul', a: 0, b: 100, v: 0, u: '%' }], s => {
    const v = [s.r, s.g, s.z].map(x => Math.round(x * 2.55)), P = [[150, 78], [118, 130], [182, 130]], c = [[v[0], 0, 0], [0, v[1], 0], [0, 0, v[2]]].map(cRGB), tot = cRGB(v);
    return { f: [300, 210, R(0, 0, 300, 210, '#000', { r: 8 }) + '<g style="isolation:isolate">' + P.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="56" fill="${c[i]}" style="mix-blend-mode:screen"/>`).join('') + '</g>' + R(252, 12, 36, 36, tot, { s: '#fff', r: 5 }) + T(270, 62, 'no centro', { fs: 9, c: '#fff' })], n: `No centro, onde os três se cruzam: <b>${nome(...v)}</b>. ` + (s.r > 60 && s.g > 60 && s.z < 25 ? 'Aí está o amarelo: em luz, ele nasce do vermelho com o verde.' : 'Procure o amarelo sem usar nenhuma luz amarela.') }; });
};
// ---- módulo 2
AW.roda = function (el) {
  const P = { 2: [0, 4], 6: [4, 8], 10: [8, 0] }; let k = 2;
  el.innerHTML = '<div class="fig" id="fg"></div><div class="nota" id="nt"></div>';
  const go = () => { const pr = k % 4 == 0, sec = k in P, pais = pr ? [] : sec ? P[k] : [(k + 11) % 12, (k + 1) % 12]; $('fg').innerHTML = SVG(200, 200, rodaG([k].concat(pais)) + C(100, 100, 24, RODA[k][1], '#fff', 3));
    $('nt').innerHTML = `${am(RODA[k][1])} <b>${RODA[k][0]}</b>, às ${hora(k)}: ` + (pr ? '<b>primária</b>. No ateliê, não se obtém misturando outras.' : `<b>${sec ? 'secundária' : 'terciária'}</b>. Nasce de ${pais.map(i => am(RODA[i][1]) + ' ' + RODA[i][0]).join(' com ')}.`) + ` A oposta é ${am(RODA[(k + 6) % 12][1])} ${RODA[(k + 6) % 12][0]}.`; D.tap($('fg'), v => { k = v; go(); }); }; go();
};
AW.mistura = function (el) {
  const AL = [['verde-limão', [3, 0, 1, 0, 0]], ['laranja', [1, 1, 0, 0, 0]], ['roxo', [0, 1, 1, 0, 0]], ['rosa', [0, 1, 0, 3, 0]], ['marrom', [2, 2, 1, 0, 0]], ['verde-petróleo', [1, 0, 3, 0, 1]], ['azul-claro', [0, 0, 1, 3, 0]]], cp = i => ({ id: 'yrbwk'[i], r: ['amarelo', 'vermelho', 'azul', 'branco', 'preto'][i], a: 0, b: 4, v: i < 1 ? 1 : 0, fmt: v => String(v) });
  cena(el, [{ id: 'q', r: 'Cor pedida', op: AL.map(a => a[0]) }, ...[0, 1, 2, 3, 4].map(cp)], s => { const alvo = tinta(...AL[s.q][1]), c = tinta(s.y, s.r, s.b, s.w, s.k), p = RGBde(alvo), q = RGBde(c), d = Math.hypot(...p.map((x, i) => x - q[i])), ok = d < 22;
    return { f: [300, 130, `<ellipse cx="86" cy="60" rx="70" ry="50" fill="${c}" stroke="#D7DEEA" stroke-width="2"/><ellipse cx="214" cy="60" rx="70" ry="50" fill="${alvo}" stroke="#D7DEEA" stroke-width="2"/>` + T(86, 126, 'a sua mistura', { fs: 12 }) + T(214, 126, 'a cor pedida', { fs: 12 })],
      n: ok ? '<b>Chegou!</b> Agora tente outra cor.' : d < 60 ? 'Está perto. Mude só uma parte por vez.' : s.y && s.r && s.b ? 'As três primárias juntas puxam para o marrom.' : 'Ainda longe. Pense: quais primárias formam essa cor? Ela é clara ou escura?' }; });
};
// ---- módulo 3
AW.hvc = function (el) {
  const M = [[15, 'vermelho'], [40, 'laranja'], [68, 'amarelo'], [160, 'verde'], [195, 'verde-azulado'], [255, 'azul'], [290, 'roxo'], [340, 'rosa-arroxeado'], [361, 'vermelho']];
  cena(el, [{ id: 'h', r: 'matiz', a: 0, b: 359, v: 215, fmt: v => M.find(m => v < m[0])[1] }, { id: 'l', r: 'valor', a: 5, b: 95, v: 50, fmt: v => v < 30 ? 'escuro' : v > 70 ? 'claro' : 'médio' }, { id: 'c', r: 'saturação', a: 0, b: 100, v: 80, u: '%' }], s => { const c = hsl(s.h, s.c, s.l); let g = R(20, 8, 150, 110, c, { r: 10 }) + R(180, 8, 100, 50, gr(gris(c)), { r: 8 }) + T(230, 74, 'em preto e branco', { fs: 10 }); for (let i = 0; i < 9; i++) g += R(180 + i * 11.2, 86, 11.2, 14, hsl(s.h, s.c, 10 + i * 10)) + R(180 + i * 11.2, 104, 11.2, 14, hsl(s.h, i * 12.5, s.l));
    return { f: [300, 126, g], n: s.c < 8 ? 'Sem saturação, o matiz some: resta um <b>cinza</b>, só valor.' : `Matiz <b>${M.find(m => s.h < m[0])[1]}</b>, valor <b>${s.l < 30 ? 'escuro' : s.l > 70 ? 'claro' : 'médio'}</b>, saturação <b>${s.c < 35 ? 'baixa' : s.c < 70 ? 'média' : 'alta'}</b>. Código para telas: ${c}.` }; });
};
AW.tiracor = function (el) {
  const L = [['vermelho', '#DA1F26'], ['amarelo', '#FFE100'], ['branco', '#FFFFFF'], ['azul-escuro', '#12264F']], F = [['azul', '#1E5BB0'], ['verde', '#238A3B'], ['amarelo', '#FFE100'], ['preto', '#111111']];
  cena(el, [{ id: 'a', r: 'Letra', op: L.map(x => x[0]) }, { id: 'f', r: 'Fundo', op: F.map(x => x[0]) }, { id: 'k', r: 'tirar a cor', a: 0, b: 100, v: 0, u: '%' }], s => { const p = L[s.a][1], q = F[s.f][1], t = s.k / 100, x = mixc(p, gr(gris(p)), t), y = mixc(q, gr(gris(q)), t), a = lumi(p), b = lumi(q), r = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    return { f: [320, 150, R(0, 0, 320, 150, y, { r: 8 }) + T(160, 70, 'FEIRA DE ARTE', { fs: 34, w: 700, c: x }) + T(160, 104, 'sábado, às 10 horas, no pátio', { fs: 14, c: x })], n: `Diferença de claridade: <b>${dec(r)} para 1</b>. ` + (r < 1.2 ? 'A letra é da mesma cor do fundo: sumiu.' : r < 3 ? 'Muito pouca: de longe, ninguém lê, por mais vivas que sejam as cores.' : r < 4.5 ? 'Serve para títulos grandes. Para textos pequenos, recomenda-se pelo menos 4,5.' : 'Boa leitura, mesmo sem cor.') }; });
};
// ---- módulo 4
const ESQ = [['complementar', [0, 6]], ['análogas', [0, 1, 11]], ['tríade', [0, 4, 8]], ['dividida', [0, 5, 7]], ['uma cor só', [0]]];
AW.harmonia = function (el) {
  const TX = ['Opostas: a segunda cor salta aos olhos. Use pouco dela.', 'Vizinhas: tudo conversa, nada briga. Falta destaque? Mude o valor.', 'Três cores equilibradas: alegre. Deixe uma mandar.', 'A cor e as duas vizinhas da oposta: destaque sem choque.', 'Um matiz em vários valores: unidade total.'];
  cena(el, [{ id: 'e', r: 'Esquema', op: ESQ.map(x => x[0]) }, { id: 'g', r: 'girar', a: 0, b: 11, v: 8, fmt: v => hora(v) }], s => { const m = ESQ[s.e][1].map(k => (k + s.g) % 12), c = m.map(k => RODA[k][1]), a = c[0], b = c[1] || mixc(a, '#FFFFFF', .55), d = c[2] || (c[1] ? mixc(b, '#FFFFFF', .4) : mixc(a, '#000000', .45)), f = mixc(a, '#000000', .25);
    const cz = R(212, 10, 130, 180, f, { r: 8 }) + C(277, 78, 46, mixc(a, '#FFFFFF', .25)) + C(262, 70, 22, b) + `<path d="M212 142Q246 108 277 138T342 128V182Q342 190 334 190H220Q212 190 212 182Z" fill="${d}"/>` + R(224, 20, 70, 9, b, { r: 4 }) + R(224, 34, 44, 6, '#FFFFFF', { r: 3 }) + C(318, 32, 9, d);
    return { f: [350, 204, rodaG(m, 100, 102, 78) + cz], n: `<b>${m.map(k => RODA[k][0]).join(', ')}</b>. ${TX[s.e]}` }; });
};
AW.dose = function (el) {
  const PL = [['azul e laranja', ['#DCE6F2', '#1E4E8C', '#F5821F']], ['verdes e rosa', ['#E6EFE0', '#4E8F57', '#E0457B']], ['roxo e amarelo', ['#E9E3F0', '#5E3A87', '#FFD21F']]];
  cena(el, [{ id: 'p', r: 'Paleta', op: PL.map(x => x[0]) }, { id: 'a', r: 'apoio', a: 5, b: 45, v: 30, st: 5, u: '%' }, { id: 'd', r: 'destaque', a: 0, b: 50, v: 10, st: 5, u: '%' }], s => { const [f, a, d] = PL[s.p][1], fundo = 100 - s.a - s.d, nA = s.a / 5, nD = s.d / 5; let g = R(0, 0, 340, 180, f, { r: 6 }) + R(0, 146, 340, 34, mixc(f, '#8A6B4A', .35));
    g += R(0, 0, 340 * Math.max(0, nA - 5) / 8, 146, a) + R(150, 96, 120, 40, a, { r: 8 }) + R(142, 86, 18, 54, a, { r: 6 }) + R(260, 86, 18, 54, a, { r: 6 }); // parede de apoio cresce, sofá
    const it = [[178, 92, 26, 24], [226, 92, 26, 24], [186, 28, 56, 40], [296, 60, 26, 86], [24, 60, 40, 60], [84, 110, 40, 36], [0, 146, 340, 34], [70, 14, 40, 60], [262, 14, 70, 34], [118, 14, 30, 60]]; it.slice(0, nD).forEach(([x, y, w, h]) => g += R(x, y, w, h, d, { r: 5 }));
    g += R(0, 186, 3.4 * fundo, 12, f, { s: '#9AA8C7' }) + R(3.4 * fundo, 186, 3.4 * s.a, 12, a) + R(3.4 * (fundo + s.a), 186, 3.4 * s.d, 12, d);
    return { f: [340, 200, g], n: `Fundo <b>${fundo}%</b>, apoio <b>${s.a}%</b>, destaque <b>${s.d}%</b>. ` + (s.d == 0 ? 'Sem destaque: calmo, mas o olho não tem aonde ir.' : s.d <= 15 ? 'O destaque funciona porque é raro.' : s.d <= 25 ? 'O destaque começa a disputar com o apoio.' : 'Quando tudo é destaque, nada se destaca.') }; });
};
// ---- módulo 5
AW.contraste = function (el) {
  const F = ['#101010', '#F2F2F2', '#F7C948', '#2A3F8F', '#C62828', '#2C9F45'], N = ['preto', 'branco', 'amarelo', 'azul', 'vermelho', 'verde'];
  cena(el, [{ id: 'a', r: 'Fundo da esquerda', op: N, v: 2 }, { id: 'e', r: 'Fundo da direita', op: N, v: 3 }, { id: 'c', r: 'Centro', op: ['cinza', 'laranja', 'verde-acinzentado'] }, { id: 'p', r: 'Ponte', op: ['esconder', 'mostrar'] }], s => { const x = ['#8C8C8C', '#D98A4B', '#7F9A7A'][s.c]; return { f: [320, 120, espelha(F[s.a], F[s.e], x, x, s.p).replace(/^<svg[^>]*>|<\/svg>$/g, '')], n: s.p ? 'A ponte tem a mesma cor de ponta a ponta. Ela prova: os dois centros são <b>iguais</b>.' : s.a == s.e ? 'Fundos iguais, centros iguais. Troque um deles.' : `Sobre o ${N[s.a]} e sobre o ${N[s.e]}: parecem a mesma cor? Mostre a ponte para conferir.` }; });
};
AW.posimagem = function (el) {
  let t0 = 0; const band = (v, a, z) => R(30, 20, 260, 150, v) + `<path d="M160 32L278 95L160 158L42 95Z" fill="${a}"/>` + C(160, 95, 38, z) + C(160, 95, 4, '#000', '#fff', 1.5);
  cena(el, [{ id: 'i', bt: 'Começar', on: () => { t0 = Date.now(); } }], () => { const t = t0 ? (Date.now() - t0) / 1000 : 0, fase = !t0 ? 0 : t < 20 ? 1 : t < 32 ? 2 : 3;
    return { f: [320, 190, R(0, 0, 320, 190, '#FFFFFF') + (fase == 2 ? C(160, 95, 3, '#0E2354') : band('#FF63C4', '#0020FF', '#FFD889')) + (fase == 1 ? T(300, 184, Math.ceil(20 - t) + ' s', { fs: 12, a: 'end' }) : '')],
      n: ['Fixe os olhos no ponto do centro e toque em <b>Começar</b>. Não mexa os olhos por 20 segundos.', 'Olhe só para o ponto. Não siga as bordas.', '<b>Continue olhando para o ponto.</b> Pisque algumas vezes: que bandeira apareceu? De que cores?', 'Os cones cansados responderam menos, e você viu as cores <b>opostas</b>: verde, amarelo e azul. A tela estava branca.'][fase] }; }, true);
};
AW.pontos = function (el) {
  const P = [['amarelo e azul', '#FFE100', '#1E8FE0'], ['vermelho e verde', '#E3262C', '#2C9F45'], ['laranja e azul', '#F5821F', '#1E5BB0'], ['vermelho e amarelo', '#E3262C', '#FFE100']];
  cena(el, [{ id: 'p', r: 'Pontos', op: P.map(x => x[0]) }, { id: 'd', r: 'distância', a: 1, b: 8, v: 1 }], s => { const [, a, b] = P[s.p], k = 40 / s.d, L = 300, H = 150, m = cRGB([0, 1, 2].map(i => deslin((linz(RGBde(a)[i]) + linz(RGBde(b)[i])) / 2))); let g = `<defs><pattern id="pt" width="${2 * k}" height="${2 * k}" patternUnits="userSpaceOnUse">` + R(0, 0, 2 * k, 2 * k, m) + [[0, 0, a], [1, 0, b], [0, 1, b], [1, 1, a]].map(([i, j, c]) => C((i + .5) * k, (j + .5) * k, k * .52, c)).join('') + `</pattern></defs>` + `<rect width="${L}" height="${H}" fill="url(#pt)"/>` + R(L + 10, 0, 40, H, m); return { f: [350, 170, g + T(330, 165, 'a média', { fs: 10 })], n: s.d < 3 ? 'De perto, são só pontos separados.' : s.d < 6 ? 'As cores começam a se juntar. Afaste também o celular do rosto.' : 'O olho já não separa os pontos: vê uma cor só, parecida com a <b>média</b> ao lado. Nenhuma tinta se misturou.' }; });
};
// ---- módulo 6
AW.receita = function (el) {
  const P = [['terra ocre', '#B5651D'], ['lápis-lazúli', '#1F3FA0'], ['urucum', '#C8321A'], ['carvão', '#26262B']], A = [['nada', 0, 'Só água: quando secar, o pó sai na mão. Falta a cola.'], ['goma arábica', .55, '<b>Aquarela</b>: transparente, o papel aparece por baixo. Volta a dissolver se molhar.'], ['gema de ovo', .92, '<b>Têmpera</b>: seca em minutos, luminosa, boa para detalhes. Era a técnica dos painéis medievais.'], ['óleo de linhaça', 1, '<b>Óleo</b>: seca devagar, dá para corrigir por dias. Brilha.'], ['resina acrílica', .96, '<b>Acrílica</b>: seca rápido e depois resiste à água. Só existe desde o século XX.']];
  cena(el, [{ id: 'p', r: 'Pigmento', op: P.map(x => x[0]) }, { id: 'a', r: 'Aglutinante', op: A.map(x => x[0]), v: 1 }, { id: 'c', r: 'camadas', a: 1, b: 4, v: 1 }], s => { const c = P[s.p][1], [, o, n] = A[s.a]; let g = R(0, 0, 320, 150, '#FBF8F0', { r: 6, s: '#D7DEEA' }); for (let i = 0; i < 12; i++) g += Ln(10, 12 + i * 11.4, 310, 12 + i * 11.4, '#D9D3C3', 1); g += T(160, 86, 'PAPEL', { fs: 40, c: '#C9C2AF' });
    if (!o) for (let i = 0; i < 90 + 40 * s.c; i++) { const x = 40 + (i * 73.7) % 240, y = 30 + (i * 41.3) % 92; g += C(x.toFixed(0), y.toFixed(0), 1.4, c); } else for (let i = 0; i < s.c; i++) g += `<path d="M34 ${46 + i * 3}Q90 ${26 - i * 2} 160 ${38 + i * 2}T288 ${40 - i * 3}V${108 + i * 2}Q220 ${126 - i * 3} 150 ${112 + i * 2}T34 ${112 - i}Z" fill="${c}" opacity="${o}"/>`; if (s.a == 3) g += `<path d="M60 52Q140 40 230 50" stroke="#fff" stroke-width="5" opacity=".35" fill="none" stroke-linecap="round"/>`;
    return { f: [320, 150, g], n }; });
};
// ---- módulo 7
AW.clima = function (el) {
  const B = [['#BFE3F5', '#FFE36B', '#6FAE6B', '#4E8F57', '#8CC36A', '#F3E9D8', '#C0533A', '#FFF6D5'], ['#F9B35C', '#FFF0B0', '#C9543A', '#9E3440', '#E08A3C', '#F7D58E', '#7A2334', '#FFF6D5'], ['#5F86B8', '#DCE8F5', '#3C6F92', '#2B5876', '#3F8089', '#A9BED2', '#2B4470', '#FFF1B8'], ['#D8456B', '#3BC4B0', '#5B3FA0', '#F2A900', '#1E9C6B', '#FFE9F0', '#20264F', '#FFF6D5']];
  cena(el, [{ id: 'b', r: 'Paleta', op: ['cor local', 'quente', 'fria', 'expressiva'] }, { id: 'v', r: 'valor', a: -6, b: 6, v: 0, fmt: v => v < -1 ? 'escurecer' : v > 1 ? 'clarear' : 'normal' }, { id: 'c', r: 'saturação', a: 0, b: 100, v: 100, u: '%' }], s => { const p = B[s.b].map((c, i) => { c = mixc(gr(gris(c)), c, s.c / 100); return i == 7 && s.v < 0 ? '#FFD873' : mixc(c, s.v < 0 ? '#05070F' : '#FFFFFF', Math.abs(s.v) / 8); });
    return { f: [340, 222, paisagem(p, 0, 0, 1.7)], n: (s.v < -3 ? 'Escuro, com a janela acesa: quem está acordado a esta hora?' : s.c < 25 ? 'Quase sem cor: lembrança antiga, abandono ou silêncio.' : s.v > 3 ? 'Tudo claro: neblina, sonho, memória.' : ['Um dia comum: a cena informa mais do que emociona.', 'Calor, fim de tarde. Também pode ser saudade ou perigo.', 'Frio, distância, calma. As mesmas formas parecem mais longe.', 'Nada disso existe assim, e por isso o quadro fala do pintor.'][s.b]) + ' <b>E você, que história conta?</b>' }; });
};
// ---- módulo 8
AW.pixel = function (el) {
  const f3 = id => ({ id, r: { r: 'R', g: 'G', z: 'B' }[id], a: 0, b: 255, v: { r: 247, g: 130, z: 31 }[id] });
  cena(el, [f3('r'), f3('g'), f3('z')], s => { const v = [s.r, s.g, s.z], c = cRGB(v); let g = R(0, 0, 190, 150, '#0A0B10', { r: 8 }); for (let i = 0; i < 3; i++) g += R(20 + i * 54, 20, 42, 96, cRGB(v.map((x, k) => k == i ? x : 0)), { r: 6, s: '#3B4566' }) + T(41 + i * 54, 136, 'RGB'[i] + ' ' + v[i], { fs: 12, c: '#fff' });
    return { f: [330, 170, g + R(206, 0, 120, 150, c, { r: 8, s: '#9AA8C7' }) + T(95, 166, 'o pixel na lente', { fs: 11 }) + T(266, 166, 'o que você vê', { fs: 11 })], n: `Código: <b>${c}</b>. Cada par de símbolos é uma das luzes, contada de 00 a FF. Uma tela consegue 256 × 256 × 256 combinações: mais de <b>16 milhões</b>.` }; });
};
AW.daltonismo = function (el) {
  const M = [null, [[.367322, .860646, -.227968], [.280085, .672501, .047413], [-.01182, .04294, .968881]], [[.152286, 1.052583, -.204868], [.114503, .786281, .099216], [-.003882, -.048116, 1.051998]]];
  const ve = (c, m) => { if (!m) return c; const l = RGBde(c).map(linz); return cRGB(m.map(w => deslin(Math.max(0, Math.min(1, w[0] * l[0] + w[1] * l[1] + w[2] * l[2]))))); };
  const PL = [['#C0392B', '#4C8C2B', '#B07A1E', '#6B8E23'], ['#D55E00', '#0072B2', '#F0E442', '#56B4E9']], D4 = [['Teatro', 35], ['Música', 30], ['Dança', 20], ['Pintura', 15]], SI = ['●', '▲', '■', '✚'];
  cena(el, [{ id: 'o', r: 'Quem olha', op: ['visão comum', 'não separa bem o verde', 'não separa bem o vermelho'] }, { id: 'p', r: 'Paleta', op: ['a primeira ideia', 'com valores diferentes'] }, { id: 's', r: 'Símbolos', op: ['sem', 'com'] }], s => { let a = 0, g = ''; D4.forEach(([n, q], i) => { const c = ve(PL[s.p][i], M[s.o]), b = a + q * 3.6, p = t => [(95 + 82 * Math.sin(t * Math.PI / 180)).toFixed(1), (95 - 82 * Math.cos(t * Math.PI / 180)).toFixed(1)], m = (a + b) / 2 * Math.PI / 180; g += `<path d="M95 95L${p(a)}A82 82 0 0 1 ${p(b)}Z" fill="${c}" stroke="#fff" stroke-width="2"/>` + (s.s ? T((95 + 52 * Math.sin(m)).toFixed(1), (100 - 52 * Math.cos(m)).toFixed(1), SI[i], { fs: 18, c: lumi(c) > .35 ? '#0E2354' : '#fff' }) : '') + R(200, 28 + i * 36, 22, 22, c, { r: 4 }) + (s.s ? T(211, 44 + i * 36, SI[i], { fs: 13, c: lumi(c) > .35 ? '#0E2354' : '#fff' }) : '') + T(230, 44 + i * 36, n, { fs: 13, a: 'start' }); a = b; });
    return { f: [310, 190, g], n: s.s ? 'Com símbolos, o gráfico funciona para todo mundo, até numa cópia em preto e branco.' : s.o && !s.p ? '<b>Qual fatia é qual?</b> As cores ficaram parecidas. Troque a paleta ou ligue os símbolos.' : s.p ? 'Cores com valores e matizes bem distantes resistem melhor. Os símbolos dão ainda mais segurança.' : 'Parece ótimo. Agora troque quem olha.' }; });
};
