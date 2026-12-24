// S25 · Globalização e Ambiente: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5';
const RS = v => 'R$ ' + v.toFixed(2).replace('.', ',');
// M1: porto
SW.porto = function (el) {
  cena(el, [{ id: 'l', r: 'feito aqui', a: 10, b: 40, v: 30, st: 2, fmt: v => 'R$ ' + v }, { id: 'f', r: 'feito longe', a: 4, b: 30, v: 10, st: 2, fmt: v => 'R$ ' + v }, { id: 'm', r: 'Transporte', op: ['saco a saco', 'em caixas'] }, { id: 'x', r: 'Imposto de entrada', op: ['não', 'sim'] }], s => {
    const fr = s.m ? 1 : 24, im = s.x ? s.f * .6 : 0, t = s.f + fr + im, k = 5; let g = T(10, 18, 'feito aqui', { fs: 13, a: 'start' }) + R(10, 24, s.l * k, 22, AZ, { r: 3 }) + T(18 + s.l * k, 41, RS(s.l), { fs: 14, a: 'start' }) + T(10, 66, 'feito longe', { fs: 13, a: 'start' }), x = 10;
    [[s.f, LJ], [fr, CZ], [im, RX]].forEach(p => { const w = p[0] * k * (t > 52 ? 52 / t : 1); g += R(x, 72, w, 22, p[1], { r: 2 }); x += w; }); g += T(x + 8, 89, RS(t), { fs: 14, a: 'start' });
    [[LJ, 'fábrica'], [CZ, 'frete'], [RX, 'imposto']].forEach((p, i) => g += C(16 + i * 100, 112, 5, p[0]) + T(26 + i * 100, 117, p[1], { fs: 13, a: 'start' }));
    return { f: [370, 124, g], n: t < s.l ? `<b>Vem de longe</b>, e sai ${RS(s.l - t)} mais barato. ` + (s.m ? 'Bom para quem compra. E para quem fazia aqui?' : 'Mesmo com frete caro.') : t == s.l ? 'Empate. Um centavo decide.' : '<b>Faz-se aqui.</b> ' + (s.x ? 'O imposto protegeu a fábrica, e o comprador paga mais.' : s.m ? 'Aqui já é barato o bastante.' : 'O frete come a vantagem. Troque pelo transporte em caixas.') }; });
};
// M2: preço
SW.preco = function (el) {
  cena(el, [{ id: 'a', r: 'aumento', a: 0, b: 200, v: 0, st: 25, fmt: v => v + '%' }, { id: 'q', r: 'Quem paga o aumento', op: ['quem compra', 'a marca'] }], s => {
    const d = 3 * s.a / 100, P = [['costura', 3 + d, VM], ['tecido e fábrica', 15, AZ], ['marca', 18 - (s.q ? d : 0), LJ], ['loja', 24, VD]], t = P.reduce((a, p) => a + p[1], 0); let g = '', x = 12;
    P.forEach(p => { g += R(x, 30, p[1] * 5, 34, p[2], { r: 2 }); x += p[1] * 5; }); g += T(12, 20, 'preço: ' + RS(t), { fs: 16, a: 'start' });
    P.forEach((p, i) => { const X = 12 + (i % 2) * 176, Y = 84 + (i >> 1) * 22; g += C(X + 5, Y, 5, p[2]) + T(X + 15, Y + 5, p[0] + ': ' + p[1].toFixed(2).replace('.', ','), { fs: 13, a: 'start' }); });
    return { f: [360, 118, g], n: !s.a ? 'Quem costura fica com <b>5%</b> do preço. Aumente o salário.' : s.q ? `Salário ${s.a}% maior, e o preço <b>não mudou</b>. A marca ganha ${RS(d)} a menos por peça. Por que ela não quer?` : `Salário ${s.a}% maior: a camiseta sobe só <b>${RS(d)}</b>. Você pagaria?` }; });
};
// M3: costume
SW.costume = function (el) {
  cena(el, [{ id: 'c', r: 'contato', a: 0, b: 10, v: 5 }, { id: 'p', r: 'propaganda', a: 0, b: 10, v: 3 }, { id: 'o', r: 'orgulho local', a: 0, b: 10, v: 4 }], s => {
    let g = '', n = [0, 0, 0]; for (let i = 0; i < 60; i++) { const X = i % 12, Y = Math.floor(i / 12), d = Math.hypot(X - 5.5, (Y - 2) * 1.3), h = ((i * 37 + 11) % 17) / 17 * 2.4, on = d + h < s.c * .75 + s.p * .35 - .4, mix = on && ((i * 29 + 5) % 11) < s.o * 1.15, k = !on ? 0 : mix ? 2 : 1; n[k]++; g += R(12 + X * 28, 10 + Y * 22, 25, 19, ['#EEF1F7', AZ, LJ][k], { r: 3, s: '#C9D1E0' }); }
    [[AZ, 'copiou'], [LJ, 'misturou'], ['#C9D1E0', 'não chegou']].forEach((p, i) => g += C(18 + i * 104, 134, 5, p[0]) + T(28 + i * 104, 139, p[1], { fs: 13, a: 'start' }));
    return { f: [360, 146, g], n: `Copiaram: <b>${n[1]}</b>. Misturaram: <b>${n[2]}</b>. ` + (!(n[1] + n[2]) ? 'Sem contato, nada chega. Também nada se aprende.' : n[1] > 40 ? 'Quase tudo igual. O que havia antes ali?' : n[2] > n[1] ? 'Nasceu algo que não existia em lugar nenhum.' : 'Aumente o orgulho local e veja a mistura.') }; });
};
// M4: alarme
SW.alarme = function (el) {
  cena(el, [{ id: 'k', r: 'Aviso', op: ['nenhum', 'uma moto', 'sirene'] }, { id: 'd', r: 'distância', a: 2, b: 12, v: 6, fmt: v => v + ' km' }, { id: 'e', r: 'Treino de fuga', op: ['não', 'sim'] }], s => {
    const t = s.d * 2, av = [99, 4, .5][s.k], sobe = s.e ? 6 : 8, folga = t - av - sobe, f = s.k == 0 ? Math.min(.25, t / 80) : Math.max(.05, Math.min(1, .55 + folga * (s.k == 2 ? .12 : .08))), n = Math.round(600 * f); let g = '';
    for (let i = 0; i < 60; i++) g += gente(18 + (i % 20) * 17, 40 + Math.floor(i / 20) * 34, i < Math.round(n / 10) ? VD : '#D3D8E2', .55);
    g += T(12, 128, 'a lama chega em ' + t + ' min', { fs: 14, a: 'start' }) + T(348, 128, 'cada boneco: 10', { fs: 12, a: 'end', c: CZ });
    return { f: [360, 136, g], n: `Chegam ao alto: <b>${n}</b> de 600. ` + (!s.k ? 'Só foge quem ouve o barulho. Já é tarde.' : n == 600 ? '<b>Todos.</b> Aviso cedo e gente treinada.' : s.k == 1 ? 'Uma pessoa corajosa faz muito. Por que só ela?' : 'A sirene ganha minutos. Falta treino?') }; });
};
// M5: aterro
SW.aterro = function (el) {
  const B = [['Colina', 90, 90], ['Centro', 70, 70], ['Vila', 40, 45], ['Várzea', 20, 15]];
  cena(el, [{ id: 'r', r: 'Regra', op: ['terra mais barata', 'quem reclama menos', 'rodízio'] }, { id: 'n', r: 'aterros', a: 0, b: 6, v: 3 }], s => {
    const A = [0, 0, 0, 0], P = B.map(b => b[1]); for (let i = 0; i < s.n; i++) { const j = s.r == 0 ? P.indexOf(Math.min(...P)) : s.r == 1 ? 3 : i % 4; A[j]++; P[j] = Math.round(P[j] * .8); } let g = '';
    B.forEach((b, i) => { const x = 6 + i * 88; g += R(x, 8, 82, 92, A[i] > 2 ? '#F6C9C9' : A[i] ? '#FDE9D8' : '#E6F4EA', { r: 6, s: NV }) + T(x + 41, 26, b[0], { fs: 14 }); for (let k = 0; k < A[i]; k++) g += R(x + 9 + (k % 3) * 22, 34 + Math.floor(k / 3) * 22, 19, 18, '#6B4F35', { r: 3 }); g += T(x + 41, 93, 'terreno: ' + P[i], { fs: 12 }); });
    return { f: [360, 108, g], n: !s.n ? 'Sem aterro. E o lixo, vai para onde?' : s.r == 2 ? 'O peso foi <b>dividido</b>. A Colina vai reclamar, e será ouvida.' : s.r == 0 ? `A Várzea ficou com <b>${A[3]}</b>. Cada aterro barateia a terra e chama o próximo.` : `A Várzea ficou com <b>${A[3]}</b>. Ali quase ninguém tem tempo, nem advogado, para reclamar.` }; });
};
// M6: pasto
SW.pasto = function (el) {
  cena(el, [{ id: 'v', r: 'vacas por família', a: 0, b: 8, v: 5 }, { id: 'e', r: 'A família esperta', op: ['segue as outras', 'põe 6 a mais'] }, { id: 'r', r: 'Regra do inverno', op: ['não', 'até 3 por família'] }], s => {
    const c = s.r ? Math.min(3, s.v) : s.v, V = 6 * c + (s.e && !s.r ? 6 : 0); let G = 100, pts = [], fim = 0, leite = 0; for (let a = 0; a <= 20; a++) { pts.push([30 + a * 16, 112 - G * .95]); const come = Math.min(G, V * 1.15); leite += come; G = G - come; G = Math.max(0, Math.min(100, G + 1.05 * G * (1 - G / 100))); if (G < 3 && !fim) { fim = a + 1; G = 0; } }
    const g = Ln(30, 112, 356, 112, NV, 1.4) + Ln(30, 14, 30, 112, NV, 1.4) + `<path d="M${pts.map(p => p.map(x => x.toFixed(1)).join(' ')).join(' L')} L350 112 L30 112 Z" fill="#A9D79B" stroke="${VD}" stroke-width="2"/>` + T(36, 12, 'relva', { fs: 13, a: 'start' }) + T(350, 128, '20 anos', { fs: 12, a: 'end' }) + T(30, 128, 'hoje', { fs: 12, a: 'start' });
    return { f: [364, 134, g], n: `<b>${V}</b> vacas no pasto. ` + (!V ? 'Pasto lindo, e ninguém tem leite.' : fim ? `A relva <b>acabou</b> no ano ${fim}. ` + (s.e && !s.r ? 'A família esperta ganhou, por pouco tempo.' : 'Ninguém quis isso. Cada um só pôs mais uma.') : s.r ? 'A regra segura o pasto, <b>até contra os espertos</b>.' : V > 20 ? 'Dura, mas ralo. Uma seca e pronto.' : 'Dura. E se uma família puser mais?') }; });
};
// M7: tratado
SW.tratado = function (el) {
  cena(el, [{ id: 'j', r: 'Ajuda aos pobres', op: ['não', 'sim'] }, { id: 'f', r: 'Fiscalização', op: ['não', 'sim'] }, { id: 's', r: 'Existe substituto?', op: ['não', 'sim'] }], s => {
    const n = 4 + (s.j ? 6 : 0) + (s.f ? 4 : 0) + (s.s ? 6 : 0), corte = s.f ? .95 : .6, em = Math.round(100 - 5 * n * corte); let g = '';
    for (let i = 0; i < 20; i++) g += C(20 + (i % 10) * 35, 22 + Math.floor(i / 10) * 34, 13, i < n ? VD : '#F3A6A6', NV, 1.2) + T(20 + (i % 10) * 35, 27 + Math.floor(i / 10) * 34, i < n ? '✓' : '×', { fs: 14, c: i < n ? '#fff' : NV });
    g += T(8, 94, 'gás lançado', { fs: 13, a: 'start' }) + R(8, 100, 300, 20, '#EEF1F7', { r: 4 }) + R(8, 100, 3 * em, 20, em > 60 ? VM : em > 25 ? LJ : VD, { r: 4 }) + T(316, 116, em + '%', { fs: 15, a: 'start' });
    return { f: [360, 128, g], n: `Entraram <b>${n}</b> de 20. ` + (n == 20 ? '<b>Montreal foi assim</b>: ajuda, fiscal e um gás substituto.' : !s.f && n > 9 ? 'Assinaram. E quem confere se cumprem?' : n < 8 ? 'Os outros pegam carona: ganham ar limpo sem pagar.' : !s.j ? 'Os pobres dizem: não fomos nós, e não temos com que pagar.' : !s.s ? 'Sem substituto, parar custa caro demais.' : 'Quase. O que falta?') }; });
};
// M8: corte
SW.corte = function (el) {
  cena(el, [{ id: 'r', r: '1 rica', a: 0, b: 90, v: 0, st: 10, fmt: v => (v ? '−' : '') + v + '%' }, { id: 'm', r: '4 do meio', a: 0, b: 90, v: 0, st: 10, fmt: v => (v ? '−' : '') + v + '%' }, { id: 'p', r: '5 pobres', a: 0, b: 90, v: 0, st: 10, fmt: v => (v ? '−' : '') + v + '%' }], s => {
    const L = [['1 rica', 50, s.r, VM], ['4 do meio', 40, s.m, LJ], ['5 pobres', 10, s.p, AZ]], V = L.map(l => l[1] * (1 - l[2] / 100)), t = Math.round(V[0] + V[1] + V[2]); let g = '', x = 10;
    V.forEach((v, i) => { g += R(x, 34, v * 3.3, 32, L[i][3], { r: 2 }); x += v * 3.3; }); g += Ln(175, 24, 175, 76, NV, 2.5) + T(175, 18, 'meta: 50', { fs: 13 }) + T(10, 18, 'total: ' + t, { fs: 16, a: 'start' });
    L.forEach((l, i) => g += C(16 + i * 116, 94, 5, l[3]) + T(26 + i * 116, 99, l[0], { fs: 13, a: 'start' }));
    return { f: [360, 106, g], n: t <= 50 ? '<b>Meta cumprida.</b> ' + (s.p > 0 && s.p >= s.r ? 'Mas quem tinha pouco cortou tanto quanto quem tinha muito.' : s.r >= 60 ? 'Pesou mais em quem emitia mais. Como convencê-la?' : 'O peso foi dividido. Todos aceitariam?') : s.p == 90 && !s.r ? 'Os pobres perderam quase tudo, e a conta <b>mal se mexeu</b>.' : !s.r && !s.m && !s.p ? 'Uma pessoa emite metade. Quem corta?' : `Faltam <b>${t - 50}</b>. Onde ainda há o que cortar?` }; });
};
// dados dos desafios
const ECC = ['misturou', 'padronizou', 'preservou'];
const ECQ = [['“O bairro inteiro dança uma coreografia coreana com passos de frevo.”', 0, 'nasceu algo que não havia lá nem aqui'], ['“Em qualquer aeroporto, as mesmas seis lojas.”', 1, 'o lugar sumiu'], ['“A comunidade gravou as histórias dos mais velhos na língua deles.”', 2, 'o que é de casa foi guardado'], ['“Brigadeiro com pistache virou moda.”', 0, 'doce daqui, castanha de longe'], ['“A novela trocou o sotaque de todos pelo da capital.”', 1, 'um só modo de falar para todos'], ['“O mestre ensina o cavalo-marinho como aprendeu do avô.”', 2, 'passa adiante sem trocar'], ['“O sanfoneiro toca com um DJ.”', 0, 'dois mundos no mesmo palco'], ['“Os cardápios da rua ficaram idênticos, em inglês.”', 1, 'o de fora engoliu o de dentro']];
const ACC = ['cooperou', 'pegou carona', 'furou o acordo'];
const ACQ = [['“Assinou, reduziu o gás e ainda ajudou o vizinho pobre a trocar as máquinas.”', 0, 'fez a sua parte e mais'], ['“Não assinou, mas adora respirar o ar que os outros limparam.”', 1, 'ganha sem pagar'], ['“Assinou, tirou a foto e continuou igual, escondido.”', 2, 'prometeu e não cumpriu'], ['“Abriu os portos para fiscais dos outros países.”', 0, 'deixou que conferissem'], ['“Disse: comecem vocês, depois eu vejo.”', 1, 'espera o esforço alheio'], ['“Declarou metade do peixe que pescou.”', 2, 'mentiu na conta'], ['“Cumpriu a meta dois anos antes.”', 0, 'foi além do prometido'], ['“Ficou de fora para vender mais barato que quem cumpre.”', 1, 'lucra com a parte dos outros']];
