// S24 · Sociedade Digital: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5';
// M1: atalhos na roda
SW.atalhos = function (el) {
  const N = 24, S = [[0, 12], [6, 17], [3, 21], [9, 15], [1, 8], [13, 22]];
  cena(el, [{ id: 'k', r: 'atalhos', a: 0, b: 6, v: 0 }, { id: 'd', r: 'destino', a: 1, b: 23, v: 11 }], s => {
    const V = Array.from({ length: N }, (_, i) => [(i + 1) % N, (i + N - 1) % N]); S.slice(0, s.k).forEach(([a, b]) => { V[a].push(b); V[b].push(a); });
    const bfs = o => { const D = Array(N).fill(-1), P = Array(N).fill(-1); D[o] = 0; const F = [o]; while (F.length) { const x = F.shift(); V[x].forEach(y => { if (D[y] < 0) { D[y] = D[x] + 1; P[y] = x; F.push(y); } }); } return [D, P]; };
    const [D, P] = bfs(0), pos = i => [180 + 88 * Math.sin(2 * Math.PI * i / N), 102 - 88 * Math.cos(2 * Math.PI * i / N)], rota = [s.d]; while (rota[0] != 0) rota.unshift(P[rota[0]]);
    let g = '', t = 0; for (let i = 0; i < N; i++) { g += Ln(...pos(i), ...pos((i + 1) % N), '#B8C2D6', 1.6); t += bfs(i)[0].reduce((a, b) => a + b, 0); } S.slice(0, s.k).forEach(([a, b]) => g += Ln(...pos(a), ...pos(b), '#C7B3E5', 2));
    rota.forEach((x, i) => { if (i) g += Ln(...pos(rota[i - 1]), ...pos(x), LJ, 4); }); for (let i = 0; i < N; i++) g += C(...pos(i), 7, i == 0 ? AZ : i == s.d ? VM : rota.includes(i) ? LJ : '#fff', NV, 1.4);
    const m = Math.round(t / (N * (N - 1)) * 10) / 10; return { f: [360, 204, g], n: `Do azul ao vermelho: <b>${D[s.d]} ${D[s.d] > 1 ? 'passos' : 'passo'}</b>. Média da roda: <b>${fmt(m)}</b>. ` + (!s.k ? 'Só vizinhos: o mundo é grande. Acrescente um atalho.' : s.k < 3 ? 'Uma amizade distante serve a todos os vizinhos dela.' : 'Poucas amizades distantes, e as 24 pessoas ficaram perto.') }; });
};
// M2: vitrine
SW.vitrine = function (el) {
  cena(el, [{ id: 'o', r: 'dias ótimos', a: 0, b: 6, v: 5 }, { id: 'c', r: 'dias comuns', a: 0, b: 16, v: 1 }, { id: 'r', r: 'dias ruins', a: 0, b: 8, v: 0 }], s => {
    const t = s.o + s.c + s.r, p = t ? Math.round(100 * s.o / t) : 0; let g = T(8, 14, 'o mês', { fs: 13, a: 'start' }) + T(8, 74, 'a tela', { fs: 13, a: 'start' });
    for (let i = 0; i < 30; i++) { const k = i < 6 ? 0 : i < 22 ? 1 : 2, on = k == 0 ? i < s.o : k == 1 ? i - 6 < s.c : i - 22 < s.r, c = [LJ, '#B8C2D6', VM][k], x = 8 + (i % 15) * 23; g += R(x, 20 + Math.floor(i / 15) * 19, 19, 15, c, { r: 3 }) + R(x, 80 + Math.floor(i / 15) * 19, 19, 15, on ? c : '#F3F5F9', { r: 3, s: on ? 'none' : '#D9DEE8' }); }
    return { f: [360, 122, g], n: !t ? 'Nada publicado. O mês existiu do mesmo jeito.' : `Quem vê a tela imagina <b>${p}%</b> de dias ótimos. Foram 20%. ` + (p > 60 ? 'Alguém, num dia ruim, está se comparando com isto.' : p > 30 ? 'Mais perto do real.' : s.r > 3 ? 'Dividir o ruim aproxima. Com quem você dividiria?' : 'Sem brilho, e quase verdade. Quantos curtiriam?') }; });
};
// M3: rolagem
SW.rolagem = function (el) {
  cena(el, [{ id: 'f', r: 'A página', op: ['tem fim', 'não acaba'], v: 1 }, { id: 'a', r: 'O próximo vídeo', op: ['espera você', 'começa sozinho'], v: 1 }, { id: 'p', r: 'O que vem', op: ['previsível', 'às vezes ótimo'], v: 1 }, { id: 'l', r: 'Limite de tempo', op: ['não', 'você marcou'] }], s => {
    let m = 10 + (s.f ? 22 : 2) + (s.a ? 18 : 0) + (s.p ? 24 : 0); if (s.l) m = Math.round(10 + (m - 10) * .4); const g = T(12, 18, 'queria ficar', { fs: 13, a: 'start' }) + R(12, 24, 40, 20, VD, { r: 4 }) + T(60, 39, '10 min', { fs: 13, a: 'start' }) + T(12, 64, 'ficou', { fs: 13, a: 'start' }) + R(12, 70, m * 3.7, 20, m > 45 ? VM : m > 20 ? LJ : VD, { r: 4 }) + T(m * 3.7 + 20, 85, m + ' min', { fs: 13, a: 'start' });
    return { f: [370, 98, g], n: m > 60 ? '<b>Uma hora a mais.</b> A pessoa não decidiu ficar; ninguém lhe perguntou.' : m > 45 ? 'Ainda prende. O que você tira agora?' : m > 20 ? 'Melhorou. O dono do aplicativo não vai gostar.' : 'Ela saiu quase quando queria. <b>Um aplicativo que sabe acabar.</b>' }; });
};
// M4: pistas
SW.pistas = function (el) {
  const L = [['c', 'mora no bairro das palmeiras', 25], ['i', 'tem 62 anos', 80], ['v', 'é viúva', 4], ['g', 'tem três cães', 12]];
  cena(el, L.map(l => ({ id: l[0], r: l[1], op: ['não sei', 'sei'] })), s => {
    let n = 100000, k = 0; L.forEach(l => { if (s[l[0]]) { n /= l[2]; k++; } }); n = Math.max(1, Math.round(n)); const w = Math.max(6, 320 * Math.log10(Math.max(1.05, n)) / 5), g = R(20, 30, 320, 30, '#EEF1F7', { r: 6 }) + R(20, 30, w, 30, n < 5 ? VM : n < 200 ? LJ : AZ, { r: 6 }) + T(180, 20, n == 1 ? 'resta 1 pessoa' : 'servem ' + fmt(n) + ' pessoas', { fs: 15 }) + T(20, 78, '1', { fs: 12 }) + T(180, 78, 'pistas: ' + k, { fs: 13 }) + T(334, 78, '100 mil', { fs: 12, a: 'end' });
    return { f: [360, 88, g], n: n == 1 ? '<b>Achou.</b> E ninguém lhe disse o nome dela.' : !k ? 'Sem pistas, todos estão protegidos pela multidão.' : n < 200 ? 'Já dá para bater de porta em porta. Mais uma?' : 'Cada pista <b>divide</b> o grupo. Nenhuma, sozinha, parece perigosa.' }; });
};
// M5: nota
SW.nota = function (el) {
  cena(el, [{ id: 'w', r: 'peso da escola', a: 0, b: 100, v: 60, st: 10, fmt: v => v + '%' }, { id: 'r', r: 'Revisão por professor', op: ['não', 'sim'] }], s => {
    const w = s.w / 100, f = (a, e) => Math.round(10 * (a * (1 - w) + e * w)) / 10, A = s.r ? Math.max(8.5, f(9, 5)) : f(9, 5), L = s.r ? Math.min(7.5, f(7, 8.5)) : f(7, 8.5); let g = '';
    [['Ana', 9, 5, A], ['Leo', 7, 8.5, L]].forEach((x, i) => { const y = 24 + i * 54; g += T(10, y - 6, `${x[0]}: fez ${x[1]}; a escola dela, ${fmt(x[2])}`.replace('dela', i ? 'dele' : 'dela'), { fs: 13, a: 'start' }) + R(10, y, 290, 22, '#EEF1F7', { r: 4 }) + R(10, y, 29 * x[3], 22, x[3] < x[1] - .4 ? VM : x[3] > x[1] + .4 ? LJ : VD, { r: 4 }) + T(306, y + 17, fmt(x[3]), { fs: 16, a: 'start' }); });
    return { f: [350, 106, g], n: s.r ? 'Alguém olhou cada caso. Custa tempo, e <b>responde</b> pelo que decidiu.' : L > A ? '<b>Leo passou Ana</b>, sem ter ido melhor. A escola fez a diferença.' : !s.w ? 'Só conta o que cada um fez.' : 'Ana ainda está na frente. Aumente o peso da escola.' }; });
};
// M6: etiquetas
SW.etiqueta = function (el) {
  cena(el, [{ id: 'c', r: 'centavos por foto', a: 2, b: 20, v: 5, fmt: v => '' + v }, { id: 'n', r: 'fotos por minuto', a: 1, b: 8, v: 4, fmt: v => '' + v }, { id: 'e', r: 'espera por hora', a: 0, b: 40, v: 20, st: 5, fmt: v => v + ' min' }, { id: 'p', r: 'A espera', op: ['não é paga', 'é paga'] }], s => {
    const h = (s.p ? 60 : 60 - s.e) * s.n * s.c / 100, w = (60 - s.e) * 5, g = T(20, 16, 'uma hora de trabalho', { fs: 13, a: 'start' }) + R(20, 24, w, 24, AZ, { r: 3 }) + R(20 + w, 24, 300 - w, 24, s.p ? VD : '#F3A6A6', { r: 3 }) + C(28, 66, 5, AZ) + T(38, 71, 'marcando', { fs: 13, a: 'start' }) + C(132, 66, 5, s.p ? VD : '#F3A6A6') + T(142, 71, 'procurando tarefa', { fs: 13, a: 'start' }) + T(170, 102, 'R$ ' + h.toFixed(2).replace('.', ',') + ' por hora', { fs: 18, c: h < 8 ? VM : VD });
    return { f: [340, 112, g], n: `São <b>${fmt((60 - s.e) * s.n)}</b> fotos em ${60 - s.e} minutos. ` + (h < 8 ? 'É pouco. Mude o preço, ou pague a espera.' : s.p ? 'Pagar a espera muda tudo, e a empresa passa a evitar que ela exista.' : s.n > 6 ? 'Neste ritmo, quantas horas o olho aguenta?' : 'Melhorou. Quem decide o preço da foto?') }; });
};
// M7: sinal
SW.sinal = function (el) {
  cena(el, [{ id: 's', r: 'Sinal', op: ['só na árvore', 'fraco em casa', 'bom em casa'], v: 0 }, { id: 'a', r: 'Aparelho', op: ['celular dividido', 'celular só seu', 'computador'], v: 0 }, { id: 'p', r: 'Quem ajuda', op: ['ninguém', 'uma professora liga'] }], s => {
    const n = Math.round(10 * [.45, .65, 1][s.s] * [.55, .85, 1][s.a]), ap = Math.min(n, Math.round(n * [.6, .7, .9][s.a] + (s.p ? 1.5 : 0))); let g = '';
    for (let i = 0; i < 10; i++) g += R(10 + i * 34, 12, 29, 34, i < ap ? VD : i < n ? '#A7D7B8' : '#F1D5D5', { r: 4 }) + T(24.5 + i * 34, 34, '' + (i + 1), { fs: 13, c: i < ap ? '#fff' : NV });
    g += C(16, 64, 5, VD) + T(25, 69, 'viu e fez', { fs: 13, a: 'start' }) + C(112, 64, 5, '#A7D7B8') + T(121, 69, 'só viu', { fs: 13, a: 'start' }) + C(196, 64, 5, '#F1D5D5') + T(205, 69, 'perdeu', { fs: 13, a: 'start' });
    return { f: [360, 78, g], n: `De 10 aulas, chegaram <b>${n}</b>, e fez a tarefa de <b>${ap}</b>. ` + (n <= 3 ? 'Não foi preguiça.' : s.p && s.s < 2 ? 'Um telefonema vale mais do que parece.' : n == 10 ? 'Tudo no lugar. Quantos da sua sala tinham isto?' : 'Que degrau falta agora?') }; });
};
// M8: regras
SW.regras = function (el) {
  cena(el, [{ id: 'i', r: 'Idade', op: ['“tenho 18, juro”', 'documento em cada site', 'prova só a idade'] }, { id: 'a', r: 'Anúncio com o perfil da criança', op: ['pode', 'não pode'] }, { id: 'f', r: 'Rolagem para menores', op: ['sem fim', 'com pausa'] }, { id: 'v', r: 'Fiscal', op: ['ninguém', 'com multa'] }], s => {
    const q = s.v ? 1 : .35, p = Math.round(15 + q * ([0, 26, 26][s.i] + (s.a ? 24 : 0) + (s.f ? 20 : 0))), x = Math.round([20, 78, 34][s.i] + (s.a ? -8 : 12)); let g = '';
    [['proteção das crianças', p, VD], ['dados entregues', x, VM]].forEach((l, i) => { const y = 24 + i * 46; g += T(12, y - 6, l[0], { fs: 13, a: 'start' }) + R(12, y, 290, 20, '#EEF1F7', { r: 4 }) + R(12, y, 2.9 * l[1], 20, l[2], { r: 4 }) + T(308, y + 16, '' + l[1], { fs: 15, a: 'start' }); });
    return { f: [350, 94, g], n: !s.v && p > 20 ? 'Boas regras no papel. <b>Sem fiscal</b>, pouco muda.' : p > 80 && s.i == 2 ? '<b>Protege e coleta pouco.</b> É o que se tenta construir.' : s.i == 1 ? 'Protege mais, e espalha documentos por toda parte.' : p < 30 ? 'Assim era até há pouco: bastava clicar em “tenho 18”.' : 'Melhorou. O que falta?' }; });
};
// dados dos desafios
const PBC = ['palco', 'bastidor', 'publicidade'];
const PBQ = [['“Gravou o ‘dia normal’ em seis tomadas.”', 0, 'a cena foi preparada para a plateia'], ['“Riu tanto que esqueceu de filmar.”', 1, 'ninguém de fora assistiu'], ['“Meu segredo é este chá; link na descrição!”', 2, 'o segredo está à venda'], ['“Trocou a foto do perfil antes da entrevista.”', 0, 'cuidou da impressão que daria'], ['“Cantou no chuveiro.”', 1, 'sem plateia, sem figurino'], ['“O jogador só bebe daquela marca diante das câmeras.”', 2, 'há contrato por trás do gole'], ['“Arrumou só o canto do quarto que aparece na câmera.”', 0, 'o cenário acaba onde acaba o quadro'], ['“Escreveu tudo no diário e o trancou.”', 1, 'fora dos olhos dos outros']];
const QFC = ['um trabalhador oculto', 'a máquina', 'você, de graça'];
const QFQ = [['“Ela assistiu a 200 vídeos denunciados hoje, para que você não os visse.”', 0, 'alguém é pago para isso, e quase ninguém sabe'], ['“Somou os gastos do mês num instante.”', 1, 'é conta repetida'], ['“Escreveu dez avaliações de lojas neste ano.”', 2, 'a empresa ganhou o texto'], ['“Marcou 3 mil fotos de placas, a centavos cada.”', 0, 'é trabalho por peça'], ['“Avisou que a bateria está em 10%.”', 1, 'um sensor e uma regra bastam'], ['“Preencheu ele mesmo o cadastro que o balconista preenchia.”', 2, 'a tarefa passou ao cliente'], ['“Ouviu gravações para corrigir o que a caixinha entendeu.”', 0, 'uma pessoa conferiu'], ['“Pôs as fotos em ordem de data.”', 1, 'segue uma regra simples']];
