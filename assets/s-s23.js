// S23 · Cidades: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5';
const cem = (v, a, z) => { let g = ''; for (let i = 0; i < 100; i++) g += C(20 + (i % 20) * 17, 14 + Math.floor(i / 20) * 16, 6.2, i < v ? a : z); return g; };
const leg = (x, c, s) => C(x, 104, 5, c) + T(x + 10, 109, s, { fs: 13, a: 'start' });
// M1: multidão que olha para cima
SW.olhar = function (el) {
  cena(el, [{ id: 'n', r: 'curiosos', a: 0, b: 15, v: 1 }, { id: 'p', r: 'Quem passa está', op: ['no ritmo normal', 'com pressa'] }], s => {
    const k = Math.log(Math.max(1, s.n)) / Math.log(15), q = s.p ? .5 : 1, o = s.n ? Math.round((42 + 44 * k) * q) : 0, a = s.n ? Math.round((4 + 36 * k) * q) : 0; let g = '';
    for (let i = 0; i < 100; i++) g += C(20 + (i % 20) * 17, 14 + Math.floor(i / 20) * 16, 6.2, i < a ? LJ : i < o ? '#FBC58E' : '#D9DEE8');
    g += leg(16, LJ, 'param: ' + a) + leg(118, '#FBC58E', 'olham: ' + o) + leg(232, '#D9DEE8', 'seguem: ' + (100 - o));
    return { f: [360, 118, g], n: !s.n ? 'Calçada comum. Ponha um curioso olhando para o alto.' : s.p ? 'Com pressa, menos gente se vira (nossa suposição).' : s.n == 1 ? 'Um só já vira <b>42</b> cabeças. Poucos param.' : s.n == 15 ? '<b>40 pararam</b> diante de uma janela vazia.' : 'Quem para vira também um curioso e puxa os próximos.' }; });
};
// M2: olhos na rua
SW.rua = function (el) {
  const O = [['casas', h => h < 7 ? 1 : h < 9 ? 3 : h < 17 ? 1 : h < 23 ? 4 : 1], ['padaria', h => h >= 5 && h < 19 ? 4 : 0], ['escritórios', h => h >= 8 && h < 18 ? 5 : 0], ['escola', h => h >= 7 && h < 22 ? 3 : 0], ['muro', h => 0]];
  cena(el, [{ id: 'x', r: 'De um lado', op: O.map(o => o[0]), v: 2 }, { id: 'y', r: 'Do outro lado', op: O.map(o => o[0]), v: 2 }, { id: 'h', r: 'hora', a: 0, b: 23, v: 12, fmt: v => v + 'h' }], s => {
    const f = h => O[s.x][1](h) + (s.y == s.x ? 0 : O[s.y][1](h)); let g = Ln(16, 96, 352, 96, NV, 1.6), z = 0;
    for (let h = 0; h < 24; h++) { const v = f(h); if (!v) z++; g += R(20 + h * 13.8, 96 - Math.max(3, v * 9), 11, Math.max(3, v * 9), h == s.h ? LJ : v ? VD : VM); if (h % 6 == 0) g += T(25 + h * 13.8, 111, h + 'h', { fs: 11.5 }); }
    const v = f(s.h); return { f: [364, 118, g], n: `Às ${s.h}h: <b>${v ? (v > 4 ? 'muitos olhos' : v > 2 ? 'alguns olhos' : 'poucos olhos') : 'ninguém vendo'}</b>. Horas vazias no dia: <b>${z}</b>. ` + (s.x == s.y ? 'Os dois lados iguais: todos somem na mesma hora.' : z == 0 ? 'A mistura cobre o dia todo.' : z > 10 ? 'Troque um lado.' : 'Falta pouco para cobrir o relógio.') }; });
};
// M3: volta no muro
SW.muro = function (el) {
  cena(el, [{ id: 'm', r: 'O muro', op: ['não existe', 'fechado', 'com portão'], v: 1 }, { id: 'd', r: 'distância do portão', a: 0, b: 4, v: 2, fmt: v => v + ' km' }], s => {
    const km = s.m == 0 ? .5 : s.m == 1 ? 10.5 : 2 * s.d + .5, mi = Math.round(km * 12); let g = R(8, 8, 160, 84, '#F3E4CF', { r: 4 }) + R(192, 8, 160, 84, '#DDF0DF', { r: 4 }) + T(88, 24, 'casa', { fs: 13 }) + T(272, 24, 'trabalho', { fs: 13 }) + C(150, 78, 6, AZ) + C(210, 78, 6, VD);
    if (s.m) g += R(175, 4, 10, 92, CZ); const y = s.m == 2 ? 78 - s.d * 16 : 78; if (s.m == 2) g += R(173, y - 7, 14, 14, '#fff', { s: LJ, w: 2 });
    g += s.m == 1 ? `<path d="M150 78 L150 102 L210 102 L210 78" fill="none" stroke="${LJ}" stroke-width="3" stroke-dasharray="5 4"/>` : `<path d="M150 78 L180 ${y} L210 78" fill="none" stroke="${LJ}" stroke-width="3" stroke-dasharray="5 4"/>`;
    return { f: [360, 110, g], n: `Caminho: <b>${fmt(km)} km</b>, uns ${mi} min a pé. Por mês, ida e volta: <b>${fmt(Math.round(mi * 44 / 60))} h</b>. ` + (s.m == 0 ? 'Sem muro, vizinhos.' : s.m == 1 ? 'É preciso rodear o morro inteiro. Peça um portão.' : s.d == 0 ? 'Portão em frente: quase sem volta. Quem fica com a chave?' : 'Quem escolheu o lugar do portão?') }; });
};
// M4: autoconstrução
SW.casa = function (el) {
  cena(el, [{ id: 'g', r: 'guarda por mês', a: 100, b: 800, v: 200, st: 100, fmt: v => 'R$ ' + v }, { id: 'v', r: 'Mão de obra', op: ['paga', 'mutirão'] }, { id: 'a', r: 'ano', a: 0, b: 20, v: 5 }], s => {
    const k = s.v ? 6000 : 10000, tot = Math.floor(s.g * 12 * s.a / k), n = Math.min(6, tot), A = Math.ceil(6 * k / (s.g * 12)); let g = Ln(20, 112, 340, 112, NV, 1.6);
    for (let i = 0; i < 6; i++) { const x = 90 + (i % 3) * 62, y = i < 3 ? 66 : 20, ok = i < n; g += R(x, y, 58, 44, ok ? '#D98B5F' : '#F3F5F9', { s: ok ? NV : '#C3C9D6', w: 1.4 }) + (ok ? R(x + 20, y + 12, 18, 16, '#EAF3FF', { s: NV }) : T(x + 29, y + 27, '?', { fs: 14, c: '#9CA3AF' })); }
    return { f: [364, 118, g], n: `Ano ${s.a}: <b>${n} de 6</b> cômodos. ` + (n == 6 ? '<b>Casa pronta!</b> Quem era bebê já vai à escola?' : `Neste ritmo, termina no ano <b>${A}</b>. `) + (n < 6 && !s.v ? 'Chame os vizinhos para o mutirão.' : n < 6 ? 'O churrasco da laje sai mais barato que o pedreiro.' : '') }; });
};
// M5: aluguel e permanência
SW.aluguel = function (el) {
  cena(el, [{ id: 'a', r: 'anos', a: 0, b: 15, v: 5 }, { id: 'r', r: 'Reajuste do aluguel', op: ['livre', 'com limite'] }, { id: 'm', r: 'Moradia popular no bairro', op: ['nenhuma', 'uma parte'] }], s => {
    const al = Math.round(100 * Math.pow(s.r ? 1.04 : 1.11, s.a)), sal = Math.round(100 * Math.pow(1.04, s.a)), sai = Math.max(0, Math.min(90, (al / sal - 1) * 70 + s.a * (s.r ? .8 : 1))), f = Math.round(100 - sai * (s.m ? .55 : 1));
    const g = cem(f, VD, '#E3C9C9') + leg(20, VD, 'ficaram: ' + f) + leg(136, '#E3C9C9', 'saíram: ' + (100 - f)) + T(300, 109, 'aluguel ' + al, { fs: 13, c: al > sal * 1.3 ? VM : NV });
    return { f: [360, 118, g], n: !s.a ? 'A praça acabou de ser reformada. Passe os anos.' : f < 40 ? `<b>A praça ficou; os vizinhos, não.</b> O salário só chegou a ${sal}.` : s.r && s.m ? 'Quase todos ficaram e usam a praça. Falta decidir <b>quem paga</b>.' : s.r ? 'O limite segura muita gente. Alguns donos preferem vender.' : s.m ? 'A moradia popular segura uma parte.' : `Aluguel ${al}, salário ${sal}. A distância aumenta todo ano.` }; });
};
// M6: tamanho da fila
SW.fila = function (el) {
  cena(el, [{ id: 'c', r: 'vão de carro', a: 0, b: 100, v: 70, st: 10, fmt: v => v + '%' }, { id: 'n', r: 'Em cada carro', op: ['1 pessoa', '2', '4'] }, { id: 'o', r: 'Os outros', op: ['de ônibus', 'de bicicleta'] }], s => {
    const p = [1, 2, 4][s.n], ca = Math.ceil(10 * s.c / p), ou = 1000 - 10 * s.c, x = s.o ? ou * 2 : Math.ceil(ou / 50) * 15, m = ca * 7, W = v => Math.min(300, v / 7000 * 300); let g = '';
    [['carros', m, VM, ca], [s.o ? 'bicicletas' : 'ônibus', x, VD, s.o ? ou : Math.ceil(ou / 50)]].forEach((l, i) => { const y = 24 + i * 46; g += T(16, y - 6, `${l[0]}: ${fmt(l[3])}`, { fs: 13, a: 'start' }) + T(346, y - 6, fmt(l[1]) + ' m', { fs: 13, a: 'end', c: l[2] }) + R(16, y, 330, 18, '#EEF1F7', { r: 4 }) + R(16, y, W(l[1]) * 1.1, 18, l[2], { r: 4 }); });
    return { f: [362, 96, g], n: `Fila total: <b>${fmt((m + x) / 1000)} km</b>. ` + (s.c == 100 && !s.n ? 'Mil pessoas, sete quilômetros de lata.' : s.c == 0 ? (s.o ? 'Cabem todos, e sem fumaça.' : 'Vinte ônibus levam <b>todo mundo</b>.') : m > 3 * x ? 'Quase toda a fila é de carros. Baixe a primeira barra.' : 'A fila encolheu sem alargar a rua.') }; });
};
// M7: desenhe o banco
SW.banco = function (el) {
  const P = ['idosa', 'casal', 'quem lê', 'cadeirante', 'mãe com bebê', 'grupo de jovens', 'cansado', 'sem casa'];
  cena(el, [{ id: 'd', r: 'Divisórias', op: ['nenhuma', 'uma, na ponta', 'três'], v: 2 }, { id: 'e', r: 'Encosto', op: ['não', 'sim'] }, { id: 's', r: 'Sombra', op: ['não', 'sim'] }, { id: 'l', r: 'Espaço livre ao lado', op: ['não', 'sim'] }], s => {
    const ok = [s.d > 0 && s.e, s.d < 2, s.e && s.s, s.l, s.s && s.e, s.d < 2 && s.l, s.d < 2 && s.s, s.d < 2]; let g = '', n = 0;
    P.forEach((p, i) => { const x = 6 + (i % 2) * 178, y = 4 + Math.floor(i / 2) * 29; if (ok[i]) n++; g += R(x, y, 172, 25, ok[i] ? '#DDF0DF' : '#F7E1E1', { r: 5, s: ok[i] ? VD : VM }) + T(x + 86, y + 17, (ok[i] ? '' : 'não: ') + p, { fs: 13, c: ok[i] ? VD : VM }); });
    return { f: [362, 122, g], n: `Cabem <b>${n} de 8</b>. ` + (n == 8 ? 'Um banco para todos existe. E quem dorme nele precisa de <b>casa</b>, não de pedra.' : s.d == 2 ? 'Três divisórias: ninguém deita, ninguém se abraça.' : !s.d ? 'Falta um apoio para quem tem dificuldade de levantar.' : 'Veja quem ainda ficou de pé.') }; });
};
// M8: redesenhe o parque
SW.parque = function (el) {
  cena(el, [{ id: 'q', r: 'Quadras', op: ['uma grande', 'quatro pequenas'] }, { id: 'l', r: 'Luz no caminho', op: ['não', 'sim'] }, { id: 'a', r: 'Bancos altos e cantos', op: ['não', 'sim'] }, { id: 'o', r: 'Perguntaram a elas?', op: ['não', 'sim'] }], s => {
    const f = 6 + (s.q ? 14 : 0) + (s.l ? 9 : 0) + (s.a ? 9 : 0) + (s.o ? 8 : 0), m = s.q ? 42 : 44; let g = '';
    for (let i = 0; i < 100; i++) g += C(20 + (i % 20) * 17, 14 + Math.floor(i / 20) * 16, 6.2, i < m ? AZ : i < m + f ? LJ : '#E5E9F0');
    g += leg(14, AZ, 'meninos: ' + m) + leg(124, LJ, 'meninas: ' + f) + leg(236, '#E5E9F0', 'em casa: ' + (100 - m - f));
    return { f: [360, 118, g], n: f > 45 ? '<b>Meio a meio</b>, e quase nenhum menino saiu. O parque tem o mesmo tamanho.' : f == 6 ? 'Uma quadra, um grupo. Elas ficam na beira, ou em casa.' : s.q && !s.o ? 'Melhorou. Será que era isso que elas queriam?' : !s.q ? 'Ainda há um dono do parque: quem chega primeiro à quadra.' : 'Falta pouco. O que mais elas pediram?' }; });
};
// dados dos desafios
const CIC = ['indiferença', 'distância respeitosa', 'liberdade'];
const CIQ = [['“Um homem dorme na calçada, e a fila do cinema o contorna sem olhar.”', 0, 'uma pessoa virou obstáculo'], ['“No ônibus cheio, ela percebe o choro ao lado e olha para a janela.”', 1, 'notou e preservou o outro'], ['“Aqui danço na praça e ninguém liga para a minha mãe.”', 2, 'o anonimato afasta os fiscais'], ['“O alarme toca há uma hora, e ninguém abre a porta.”', 0, 'todos ouviram e desligaram'], ['“Na sala de espera, cada um deixa uma cadeira vazia no meio.”', 1, 'respeita o espaço do desconhecido'], ['“Na capital, achou outros que falam a língua dos seus avós.”', 2, 'a cidade grande reúne os raros'], ['“O caixa disse bom-dia, e ninguém tirou o fone.”', 0, 'o trabalhador ficou invisível'], ['“Viu a senha sendo digitada e virou o rosto.”', 1, 'protege a privacidade alheia']];
const MUC = ['muro de preço', 'muro de pedra', 'muro de olhar'];
const MUQ = [['“O clube não proíbe ninguém: a mensalidade é de dois mil reais.”', 0, 'o dinheiro escolhe quem entra'], ['“Puseram um portão na escadaria, e agora dou a volta.”', 1, 'um obstáculo fecha o caminho'], ['“Entrei na loja, e o segurança veio atrás de mim.”', 2, 'a pessoa foi julgada pela aparência'], ['“O show é na praça, com área cercada a quinhentos reais.”', 0, 'só entra quem paga'], ['“A rodovia cortou o bairro e não há passarela.”', 1, 'a pista funciona como parede'], ['“Quando digo onde moro, a conversa esfria.”', 2, 'o endereço virou rótulo'], ['“A escola boa é longe, e a passagem não cabe no mês.”', 0, 'falta dinheiro para chegar'], ['“O porteiro só pede documento a quem chega a pé.”', 2, 'desconfia de alguns, e não de todos']];
const COC = ['expulsa', 'convida', 'organiza'];
const COQ = [['“Regaram a calçada de madrugada para que ninguém deitasse.”', 0, 'a água serve para afastar gente'], ['“Puseram uma estante de livros livres no ponto de ônibus.”', 1, 'dá motivo para ficar'], ['“Cada time joga meia hora e passa a vez.”', 2, 'a regra vale igual para todos'], ['“Tiraram os bancos porque os jovens se juntavam ali.”', 0, 'o alvo é um grupo'], ['“Árvore nova, sombra e mesa de piquenique.”', 1, 'chama famílias e amigos'], ['“Feira aos sábados, só até as 14h.”', 2, 'combina o uso no tempo'], ['“Espetos na beira da vitrine.”', 0, 'ninguém pode se encostar'], ['“O muro da escola virou arquibancada para a rua.”', 1, 'oferece lugar a quem passa']];
