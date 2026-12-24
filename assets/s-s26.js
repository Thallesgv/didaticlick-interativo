// S26 · Pensamento Social Brasileiro: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5';
// M1: medida
SW.medida = function (el) {
  const D = [46, 49, 51, 53, 55, 57, 59, 61, 63, 66];
  cena(el, [{ id: 'k', r: 'jogar fora', a: 0, b: 6, v: 0 }], s => {
    const A = D.map((v, i) => [v, i >= s.k]), B = D.map((v, i) => [v, i < 10 - s.k]), m = L => { const o = L.filter(x => x[1]); return Math.round(10 * o.reduce((a, x) => a + x[0], 0) / o.length) / 10; }, X = v => 20 + (v - 44) * 13.4, a = m(A), b = m(B); let g = '';
    [[A, 44, AZ, 'grupo A', a], [B, 104, LJ, 'grupo B', b]].forEach(([L, y, c, n, md]) => { g += T(12, y - 24, n, { fs: 13, a: 'start' }) + Ln(12, y, 348, y, '#C9D1E0', 1.4); L.forEach(x => g += C(X(x[0]), y, 7, x[1] ? c : '#fff', x[1] ? NV : '#C9D1E0', 1.3)); g += Ln(X(md), y - 16, X(md), y + 14, NV, 3) + T(X(md), y - 21, 'média ' + fmt(md), { fs: 13 }); });
    return { f: [360, 124, g], n: !s.k ? 'Médias <b>iguais</b>. A teoria pede que sejam diferentes. O que você faz?' : `Você descartou ${s.k} de cada lado, e surgiu uma diferença de <b>${fmt(Math.round(10 * (a - b)) / 10)}</b>. ` + (s.k > 3 ? 'Está “provado”. Conte quantos jogou fora.' : 'Ninguém mentiu nenhum número.') }; });
};
// M2: perto
SW.perto = function (el) {
  cena(el, [{ id: 'c', r: 'convivência', a: 0, b: 10, v: 8 }, { id: 'd', r: 'Mesmos direitos', op: ['no papel', 'cumpridos'] }, { id: 'e', r: 'Mesma escola', op: ['não', 'sim'] }], s => {
    const p = s.c * 10, i = 15 + (s.d ? 30 : 0) + (s.e ? 35 : 0) + (s.d && s.e ? s.c * 2 : 0); let g = ''; const q = 60 - s.c * 4;
    g += gente(180 - q, 52, AZ, .95) + gente(180 + q, 52 + (100 - i) * .22, LJ, .95);
    [['convivência', p, AZ], ['igualdade', i, VD]].forEach((l, k) => { const y = 100 + k * 40; g += T(12, y - 5, l[0], { fs: 13, a: 'start' }) + R(12, y, 290, 18, '#EEF1F7', { r: 4 }) + R(12, y, 2.9 * l[1], 18, l[2], { r: 4 }) + T(308, y + 14, '' + l[1], { fs: 14, a: 'start' }); });
    return { f: [350, 164, g], n: p > 60 && i < 50 ? '<b>Perto, e um mais baixo que o outro.</b> Visto de longe, parece harmonia.' : i >= 80 && p > 60 ? 'Perto e de igual para igual. Que mudou: o carinho ou a regra?' : i >= 80 ? 'Iguais e distantes. Falta conversa.' : p < 30 ? 'Mal se veem. Nem o mito se sustenta.' : 'Um passo. O que falta para igualar?' }; });
};
// M3: fila
SW.fila = function (el) {
  cena(el, [{ id: 'k', r: 'amigos do chefe', a: 0, b: 5, v: 2 }, { id: 'r', r: 'Regra', op: ['quem ele conhece', 'ordem de chegada'] }], s => {
    const am = [9, 7, 5, 8, 6].slice(0, s.k), O = [...Array(10).keys()], F = s.r ? O : am.slice().sort((a, b) => a - b).concat(O.filter(x => !am.includes(x))); let g = '', p = 0, d = 0;
    F.forEach((x, i) => { const a = am.includes(x), X = 22 + i * 35; g += gente(X, 60, a ? LJ : AZ, .95) + T(X, 80, '' + i * 10, { fs: 12 }) + T(X, 98, i - x > 0 ? '+' + (i - x) * 10 : i - x < 0 ? '−' + (x - i) * 10 : '0', { fs: 13, c: i > x ? VM : i < x ? VD : CZ }); if (i > x) { p++; d += (i - x) * 10; } });
    g += C(18, 118, 5, LJ) + T(28, 123, 'amigos', { fs: 13, a: 'start' }) + C(108, 118, 5, AZ) + T(118, 123, 'os outros', { fs: 13, a: 'start' }) + T(350, 123, 'espera, em minutos', { fs: 12, a: 'end', c: CZ });
    return { f: [362, 130, g], n: s.r || !s.k ? 'Todos esperam pela ordem. Ninguém agradece, e ninguém é passado para trás.' : `<b>${p}</b> pessoas perderam, juntas, <b>${d} minutos</b>. ` + (s.k == 1 ? 'Um favor só, e quase ninguém notou.' : 'Os amigos agradecem. Os outros pensam que o serviço é lento.') }; });
};
// M4: colônia
SW.colonia = function (el) {
  cena(el, [{ id: 'p', r: 'terra para vender', a: 0, b: 100, v: 80, st: 10, fmt: v => v + '%' }, { id: 'k', r: 'Preço lá fora', op: ['alto', 'médio', 'crise'] }], s => {
    const com = (100 - s.p) * 1.6, ven = s.p * [1.8, 1.1, .3][s.k], comp = Math.min(ven, Math.max(0, 100 - com)), prato = Math.min(100, com + comp), sob = Math.round(ven - comp); let g = '';
    for (let i = 0; i < 10; i++) { const e = i < s.p / 10; g += R(10 + i * 34, 8, 31, 28, e ? '#C9A27A' : '#A9D79B', { r: 3, s: NV }) + T(25.5 + i * 34, 28, e ? '▲' : '●', { fs: 14, c: e ? '#6B3E26' : VD }); }
    [['comida no prato', prato, prato < 60 ? VM : VD], ['lucro do dono', Math.max(0, sob), LJ]].forEach((l, i) => { const y = 64 + i * 40; g += T(10, y - 5, l[0], { fs: 13, a: 'start' }) + R(10, y, 290, 18, '#EEF1F7', { r: 4 }) + R(10, y, 2.9 * Math.min(100, l[1] / (i ? 1.8 : 1)), 18, l[2], { r: 4 }) + T(306, y + 14, '' + Math.round(l[1]), { fs: 14, a: 'start' }); });
    return { f: [356, 128, g], n: prato < 60 ? '<b>Falta comida</b> numa terra cheia de lavoura. O preço caiu do outro lado do mar.' : s.k == 0 && s.p > 70 ? 'Lucro enorme. Quem vai lembrar de plantar feijão? Agora ponha a crise.' : s.p <= 40 ? 'Ninguém passa fome, chova ou não no mercado. O lucro é menor.' : 'Dá para comer e vender. E se o preço cair?' }; });
};
// M5: largada
SW.largada = function (el) {
  cena(el, [{ id: 'd', r: 'atraso', a: 0, b: 10, v: 8 }, { id: 'g', r: 'gerações', a: 0, b: 8, v: 4 }, { id: 'e', r: 'Escola e terra', op: ['não', 'sim'] }, { id: 'h', r: 'Herança', op: ['passa inteira', 'parte vira escola'] }], s => {
    const a = 10 + s.g * (s.h ? 1.75 : 2), b = Math.min(a, 10 - s.d + s.g * (2 + (s.e ? 1 : 0))), f = Math.round(10 * (a - b)) / 10, X = v => 14 + v * 11.6; let g = '';
    [[a, 46, AZ], [b, 100, LJ]].forEach(([v, y, c]) => g += Ln(10, y, 350, y, '#C9D1E0', 2) + R(X(0), y + 3, X(v) - X(0), 6, c, { r: 2 }) + gente(X(v), y, c, .95));
    g += T(350, 126, 'distância: ' + fmt(f), { fs: 14, a: 'end' });
    return { f: [362, 132, g], n: !s.d ? 'Largaram juntos. Aqui, sim, o esforço decide.' : f <= 0 ? '<b>Alcançou.</b> Foi preciso correr e ter apoio.' : !s.e && !s.h ? `Correm igual, e a distância continua <b>${fmt(f)}</b>. A regra é a mesma para os dois.` : `Faltam <b>${fmt(f)}</b>. Está diminuindo. Quantas gerações ainda?` }; });
};
// M6: frase
SW.frase = function (el) {
  const F = [['O/0 caçula/1 fez/0 dengo/1 e/0 ganhou/0 cafuné/1 com/0 pipoca/2 na/0 rede/0'], ['O/0 moleque/1 comprou/0 quiabo/1 fubá/1 e/0 mandioca/2 na/0 quitanda/1'], ['Vi/0 um/0 jacaré/2 cochilar/1 no/0 capim/2 perto/0 do/0 ipê/2']].map(x => x[0].split(' ').map(p => p.split('/')));
  cena(el, [{ id: 'f', r: 'Frase', op: ['carinho', 'feira', 'mato'] }, { id: 'a', r: 'Apagar', op: ['nada', 'africanas', 'indígenas', 'as duas'] }], s => {
    let g = '', x = 10, y = 30, n = 0; F[s.f].forEach(([w, o]) => { const l = w.length * 10.5 + 8; if (x + l > 350) { x = 10; y += 36; } const z = (o == 1 && (s.a == 1 || s.a == 3)) || (o == 2 && s.a >= 2); if (z) { n++; g += R(x, y - 17, l - 4, 24, '#EEF1F7', { r: 4, s: '#C9D1E0' }); } else g += T(x + (l - 4) / 2, y, w, { fs: 17, c: o == 1 ? LJ : o == 2 ? VD : NV }); x += l; });
    g += C(16, 118, 5, LJ) + T(26, 123, 'africana', { fs: 13, a: 'start' }) + C(116, 118, 5, VD) + T(126, 123, 'indígena', { fs: 13, a: 'start' }) + C(216, 118, 5, NV) + T(226, 123, 'outras', { fs: 13, a: 'start' });
    return { f: [360, 130, g], n: !s.a ? 'Cada cor é uma origem. Você sabia de todas?' : n ? `Sumiram <b>${n}</b> ${n > 1 ? 'palavras' : 'palavra'}. ` + (s.f == 0 ? 'Foi embora quase todo o carinho.' : s.f == 1 ? 'Ficou a gramática. A comida, não.' : 'O bicho e a planta ficaram sem nome.') : 'Nesta frase, nada se apagou.' }; });
};
// M7: troca
SW.troca = function (el) {
  cena(el, [{ id: 'a', r: 'ano', a: 1, b: 10, v: 1 }, { id: 'i', r: 'O país', op: ['só planta café', 'faz tratores'] }], s => {
    const N = a => Math.round((s.i ? 200 - Math.max(0, a - 3) * 9 + Math.min(3, a) * 14 : 200 * Math.pow(1.07, a - 1))), n = N(s.a); let g = Ln(30, 112, 352, 112, NV, 1.4) + T(30, 14, 'sacas por trator', { fs: 13, a: 'start' });
    for (let a = 1; a <= s.a; a++) { const h = N(a) * .24; g += R(34 + (a - 1) * 32, 112 - h, 24, h, a == s.a ? LJ : '#F9CFA6', { r: 2 }); if (a == s.a) g += T(46 + (a - 1) * 32, 106 - h, '' + n, { fs: 14 }); }
    g += T(46, 128, 'ano 1', { fs: 12 }) + T(334, 128, 'ano 10', { fs: 12 });
    return { f: [362, 134, g], n: s.a == 1 ? 'No começo, cerca de 200 sacas. Ande nos anos.' : !s.i ? `O mesmo trator já custa <b>${n}</b> sacas. ` + (s.a > 6 ? 'Trabalha-se mais para comprar o mesmo.' : 'O café perde preço, a máquina não.') : s.a <= 4 ? `<b>${n}</b> sacas. Aprender sai caro no começo, e muitos desistem aqui.` : `<b>${n}</b> sacas. Aprendeu a fazer. E quem ganhou com isso: todos ou poucos?` }; });
};
// M8: memória
SW.memoria = function (el) {
  cena(el, [{ id: 'm', r: 'Como se guarda', op: ['só papel', 'só fala', 'os dois'], v: 0 }, { id: 'r', r: 'quem escuta', a: 0, b: 10, v: 5 }, { id: 'q', r: 'Na 5ª geração', op: ['tudo calmo', 'queimam os papéis'] }], s => {
    let v = 100, L = [100]; for (let i = 1; i < 8; i++) { const fala = .72 + s.r * .025, papel = .96; if (s.m == 0) v = s.q && i >= 4 ? (i == 4 ? 4 : v) : v * papel; else if (s.m == 1) v *= fala; else v = s.q && i >= 4 ? v * fala : v * Math.max(papel, fala); L.push(v); } const u = Math.round(v); let g = T(12, 14, 'o que ainda se sabe', { fs: 13, a: 'start' });
    L.forEach((x, i) => { const h = Math.max(2, x * .8); g += R(12 + i * 43, 106 - h, 36, h, x > 60 ? VD : x > 25 ? LJ : VM, { r: 3 }) + T(30 + i * 43, 122, (i + 1) + 'ª', { fs: 13 }); });
    return { f: [360, 130, g], n: `Chega aos últimos: <b>${u}%</b>. ` + (s.m == 0 && s.q ? 'Com o papel, foi-se quase tudo.' : s.m == 1 ? (s.r > 7 ? 'Não há o que queimar. Há muita gente na roda.' : 'A fala depende de quem escuta. Aumente a roda.') : s.m == 2 && s.q ? 'Queimaram a escrita, e a fala continuou.' : 'O papel guarda bem, enquanto ninguém acende um fósforo.') }; });
};
// dados dos desafios
const PIC = ['só proximidade', 'só igualdade', 'proximidade e igualdade'];
const PIQ = [['“Almoçam na mesma casa há vinte anos, uma na sala, a outra na cozinha.”', 0, 'estão perto, e uma serve a outra'], ['“Cada um vota na sua cidade, e os votos pesam o mesmo.”', 1, 'a regra é igual, o convívio não existe'], ['“As duas amigas abriram a oficina e decidem tudo juntas.”', 2, 'estão perto e mandam igual'], ['“Todos o abraçam no estádio; na loja, o segurança o segue.”', 0, 'o abraço não virou respeito'], ['“A multa é a mesma para o rico e para o pobre que nunca se viram.”', 1, 'a mesma regra para dois estranhos'], ['“No coral, qualquer um pode reger, e todos se conhecem.”', 2, 'há convívio e a mesma voz'], ['“Brincavam juntos até ela começar a trabalhar na casa dele.”', 0, 'continuaram perto, já não iguais'], ['“A mesma prova, no mesmo dia, no país inteiro.”', 1, 'ninguém se encontra, a regra é uma']];
const APC = ['apagamento', 'estereótipo', 'reconhecimento'];
const APQ = [['“No livro, há um capítulo sobre os barões do café e nenhuma linha sobre quem o colhia.”', 0, 'quem fez o trabalho sumiu da história'], ['“Na novela, a atriz negra só recebe papel de empregada.”', 1, 'uma pessoa vira imagem pronta'], ['“A escola recebeu o nome da parteira que atendeu o bairro inteiro.”', 2, 'aparece com nome e obra'], ['“A placa diz quem mandou construir a igreja, não quem a ergueu.”', 0, 'os braços ficaram sem nome'], ['“Você é indígena? E cadê o cocar?”', 1, 'troca a pessoa por uma fantasia'], ['“O disco traz o nome da mestra que ensinou a canção.”', 2, 'a autora foi citada e paga'], ['“A receita é ‘da família’, e ninguém diz o nome da cozinheira.”', 0, 'a autora desapareceu'], ['“A turma leu a autora e discutiu com ela as suas ideias.”', 2, 'foi tratada como quem pensa']];
