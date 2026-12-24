// S21 · Movimentos Sociais: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5';
// M1: preços no elevador, salário na escada
SW.carestia = function (el) {
  cena(el, [{ id: 'p', r: 'preços por mês', a: 0, b: 5, v: 2, st: 1, fmt: v => v + '%' }, { id: 'r', r: 'reajuste no ano', a: 0, b: 80, v: 14, st: 2, fmt: v => v + '%' }, { id: 'm', r: 'mês', a: 0, b: 24, v: 11 }], s => {
    const P = m => Math.pow(1 + s.p / 100, m), S = m => Math.pow(1 + s.r / 100, Math.floor(m / 12)), mx = Math.max(P(24), S(24), 1.3), X = m => 34 + m * 13, Y = v => 128 - (v - 1) / (mx - 1) * 104; let a = '', b = '';
    for (let m = 0; m <= 24; m++) { a += (m ? 'L' : 'M') + X(m) + ' ' + Y(P(m)).toFixed(1); b += (m ? `H${X(m)}V` : `M${X(0)} `) + Y(S(m)).toFixed(1); }
    const k = Math.round(100 * S(s.m) / P(s.m)); let g = Ln(34, 128, 350, 128, NV, 2) + `<path d="${a}" fill="none" stroke="${VM}" stroke-width="3"/><path d="${b}" fill="none" stroke="${AZ}" stroke-width="3"/>` + Ln(X(s.m), 16, X(s.m), 128, CZ, 1.6, '4 4') + C(X(s.m), Y(P(s.m)), 5, VM) + C(X(s.m), Y(S(s.m)), 5, AZ);
    g += C(50, 148, 5, VM) + T(60, 153, 'preços', { fs: 13, a: 'start' }) + C(140, 148, 5, AZ) + T(150, 153, 'salário', { fs: 13, a: 'start' });
    return { f: [364, 162, g], n: `No mês ${s.m}, o salário compra <b>${k}%</b> do que comprava. ` + (k >= 100 ? 'O dinheiro está acompanhando os preços.' : k > 88 ? 'Falta pouco. Em casa, alguém já trocou a carne pelo ovo.' : 'A panela esvazia, e não é por falta de economia.') }; });
};
// M2: boicote e caronas
SW.boicote = function (el) {
  cena(el, [{ id: 'c', r: 'carros', a: 0, b: 300, v: 30, st: 10 }, { id: 'v', r: 'dinheiro extra', op: ['nenhum', 'vaquinha nas igrejas'] }, { id: 's', r: 'semana', a: 1, b: 54, v: 10 }], s => {
    const car = Math.min(1000, s.c * 4 * (s.v ? 1 : Math.max(.3, 1 - s.s * .015))), pe = 1000 - car, fica = Math.round(car + pe * Math.pow(s.v ? .97 : .93, s.s)), n = Math.round(fica / 10); let g = '';
    for (let i = 0; i < 100; i++) g += C(20 + (i % 20) * 17, 14 + Math.floor(i / 20) * 16, 6.2, i < Math.round(car / 10) ? VD : i < n ? LJ : '#C9CDD6');
    [['de carona', VD], ['a pé, firme', LJ], ['voltou ao ônibus', '#C9CDD6']].forEach((l, i) => { const x = [20, 114, 220][i]; g += C(x, 104, 5, l[1]) + T(x + 10, 109, l[0], { fs: 12.5, a: 'start' }); });
    return { f: [360, 118, g], n: `Semana ${s.s}: <b>${fmt(fica)}</b> dos 1 000 seguem fora do ônibus. ` + (fica < 500 ? 'A empresa já respira. Faltou carro, não coragem.' : fica < 850 ? 'Os pés cansam. Arranje mais carros ou uma vaquinha.' : s.s > 50 ? '<b>Mais de um ano.</b> A empresa e a lei cedem.' : 'O boicote aguenta. Avance as semanas.') }; });
};
// M3: limiares
SW.limiar = function (el) {
  const G = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [0, 2, 2, 3, 4, 5, 6, 7, 8, 9], [2, 2, 3, 3, 4, 4, 5, 6, 7, 8]]; let u = -1, R0 = 0;
  cena(el, [{ id: 'q', r: 'A praça', op: ['A: de 0 a 9', 'B: o 1 virou 2', 'C: ninguém começa'] }, { id: 'x', r: 'Reforço', op: ['nenhum', 'uma pessoa sem medo', 'duas'] }, { id: 'go', bt: 'Passar um minuto', on: () => { R0++; } }], s => {
    const k = s.q * 10 + s.x; if (k != u) { u = k; R0 = 0; } let n = s.x, prev = -1, on = G[s.q].map(() => 0); for (let i = 0; i < R0; i++) { const m = n; on = G[s.q].map(l => l <= m ? 1 : 0); n = s.x + on.reduce((a, b) => a + b, 0); prev = m; }
    let g = R(6, 6, 352, 128, '#F3F5F9', { r: 8 }); for (let i = 0; i < s.x; i++) g += gente(160 + 44 * i, 128, RX, .9);
    G[s.q].forEach((l, i) => { g += gente(30 + 33.5 * i, on[i] ? 52 : 48, on[i] ? LJ : '#B8BFCC', on[i] ? .95 : .85) + T(30 + 33.5 * i, 70, '' + l, { fs: 13, c: on[i] ? LJ : CZ }); });
    const fim = R0 && n == prev; return { f: [364, 140, g], n: `Minuto ${R0}: <b>${n}</b> na rua. ` + (!R0 ? 'Toque no botão e veja quem se anima.' : !fim ? 'Alguém viu gente bastante e saiu. Continue.' : n >= 10 ? '<b>A praça encheu.</b> Ninguém mudou de opinião: só viu o outro sair.' : n == 0 ? 'Todos queriam ir. <b>Ninguém foi.</b> Mande reforço.' : 'A corrente parou aqui. Quem falta?') }; });
};
// M4: liga camponesa
SW.liga = function (el) {
  cena(el, [{ id: 'n', r: 'famílias unidas', a: 0, b: 100, v: 5, st: 5 }, { id: 'a', r: 'Advogado', op: ['não', 'sim'] }, { id: 'c', r: 'O dono pede', op: ['foro dobrado', 'cambão: 2 dias grátis'] }], s => {
    const f = s.n * (s.a ? 1.3 : 1), r = f < 30 ? 0 : f < 70 ? 1 : 2; let g = ''; for (let i = 0; i < 100; i++) { const x = 18 + (i % 20) * 17, y = 12 + Math.floor(i / 20) * 17; g += i < s.n ? (r == 0 ? R(x - 6, y - 6, 12, 12, '#F3C6CB', { r: 2 }) : R(x - 6, y - 6, 12, 12, r == 2 ? VD : LJ, { r: 2 })) : R(x - 6, y - 6, 12, 12, '#D9DEE8', { r: 2 }); }
    g += R(20, 104, 320, 14, '#EEF1F7', { r: 7 }) + R(20, 104, Math.max(6, 3.2 * Math.min(100, f)), 14, [VM, LJ, VD][r], { r: 7 }) + T(180, 136, 'força para negociar', { fs: 12.5 });
    return { f: [360, 144, g], n: s.n == 0 ? 'Cada um paga calado, ou parte com a trouxa.' : r == 0 ? `<b>${s.n} famílias despejadas.</b> O dono troca poucas sem dificuldade.` : r == 1 ? 'Ele ameaça, mas já <b>recebe a comissão</b>. Quem colheria sozinho tanta cana?' : (s.c ? '<b>Acabou o cambão.</b> Dois dias por semana voltaram para a própria roça.' : '<b>O foro volta ao preço antigo.</b> Não há como trocar tanta gente.') }; });
};
// M5: dilema da polícia
SW.dilema = function (el) {
  const P = ['pedras na vitrine', 'passeata com famílias', 'barril na calçada', 'mães que circulam'], M = [[[20, 30, 'O dono da loja some, e com ele o apoio.'], [15, 60, 'A TV mostra as pedras. A polícia parece ter razão.'], [15, 45, 'Recolheram as pedras. Ninguém protestou.']], [[60, 35, 'A avenida é de todos. O governo parece fraco.'], [80, 80, '<b>Tiro pela culatra.</b> Bateram em avós, e amanhã virá o dobro.'], [60, 40, 'Tomaram as faixas. As pessoas ficaram.']], [[65, 20, 'A fila cresce, e o medo some.'], [80, 55, 'Presos por bater em lata? O país ri, e se zanga.'], [90, 15, '<b>O barril foi preso.</b> Não há pose que salve a foto.']], [[60, 45, 'Toda semana há mais uma. O silêncio delas faz barulho.'], [85, 80, 'Levar mães presas cala a praça por um dia e acorda o mundo.'], [75, 40, 'Arrancaram os lenços. Amanhã haverá outros.']]];
  cena(el, [{ id: 'p', r: 'O protesto', op: P, v: 2 }, { id: 'r', r: 'A polícia', op: ['não faz nada', 'prende as pessoas', 'leva o objeto'] }], s => {
    const x = M[s.p][s.r]; let g = ''; [['apoio do povo', x[0], VD], ['medo', x[1], VM]].forEach((l, i) => { const y = 10 + i * 38; g += T(108, y + 18, l[0], { fs: 13, a: 'end' }) + R(116, y, 230, 26, '#EEF1F7', { r: 5 }) + R(116, y, 2.3 * l[1], 26, l[2], { r: 5 }); });
    return { f: [360, 80, g], n: x[2] }; });
};
// M6: visibilidade
SW.visivel = function (el) {
  const S6 = [2, 5, 9, 12, 16, 18];
  cena(el, [{ id: 'k', r: 'quantos falam', a: 0, b: 6, v: 0 }, { id: 'a', r: 'A escola', op: ['ri de quem fala', 'escuta'], v: 1 }], s => {
    let g = ''; for (let i = 0; i < 20; i++) { const j = S6.indexOf(i), x = 24 + (i % 10) * 35, y = 48 + Math.floor(i / 10) * 70, f = j >= 0 && j < s.k; g += gente(x, y, j < 0 ? '#B8BFCC' : f ? RX : '#D3C2EA', .95); if (j >= 0 && !f) g += T(x, y + 13, s.k ? '…' : '?', { fs: 15, c: RX }); }
    const so = s.k ? 0 : 6; return { f: [364, 138, g], n: !s.k ? '<b>Seis pessoas se acham únicas.</b> Estão a poucos metros umas das outras.' : s.k == 6 ? '<b>Ninguém mais está só.</b> Já dá para fazer um jornal.' : s.a ? `${s.k == 1 ? 'Uma pessoa falou' : s.k + ' falaram'}. As outras ${6 - s.k} já sabem: não são as únicas. Fala quem quer, quando quer.` : `Quem falou ouviu risadas. As outras ${6 - s.k} viram, e <b>calaram mais fundo</b>. Mude a escola.` }; });
};
// M7: pautas
SW.pautas = function (el) {
  const N = ['tarifa', 'saúde', 'escola', 'corrupção', 'Copa', 'segurança', 'creche', 'moradia', 'imposto', 'água', 'clima', 'cultura'], K = [LJ, VD, AZ, RX, VM, CZ, '#0F8B8D', NV];
  cena(el, [{ id: 'n', r: 'pedidos', a: 1, b: 12, v: 1 }, { id: 'c', r: 'Quem conversa?', op: ['ninguém', 'uma comissão eleita'] }], s => {
    let g = ''; for (let i = 0; i < s.n; i++) { const x = 6 + (i % 4) * 89, y = 4 + Math.floor(i / 4) * 27; g += R(x, y, 84, 22, '#fff', { r: 4, s: K[i % 8], w: 2 }) + T(x + 42, y + 16, N[i], { fs: 12.5, c: K[i % 8] }); }
    const r = Math.round(100 * (1 - Math.pow(.78, s.n))), q = Math.min(100, Math.round((s.c ? 120 : 75) / Math.pow(s.n, s.c ? .55 : .9)));
    [['gente na rua', r, AZ], ['chance de acordo', q, LJ]].forEach((l, i) => { const y = 92 + i * 30; g += T(122, y + 16, l[0], { fs: 12.5, a: 'end' }) + R(130, y, 220, 22, '#EEF1F7', { r: 4 }) + R(130, y, 2.2 * l[1], 22, l[2], { r: 4 }); });
    return { f: [364, 148, g], n: s.n == 1 ? 'Pedido claro, rua pequena. Dá para vencer rápido.' : s.n < 5 ? 'Mais gente, e ainda se sabe o que pedir.' : s.c ? 'A comissão escolhe por onde começar. Quem ficou para depois vai <b>reclamar</b>.' : 'A rua está cheia, e o governo pergunta: <b>o que vocês querem?</b> Doze respostas ao mesmo tempo.'.replace('Doze', s.n == 12 ? 'Doze' : 'Várias') }; });
};
// M8: horas livres
SW.jornada = function (el) {
  cena(el, [{ id: 'e', r: 'Escala', op: ['6x1, 44 h', '5x2, 42 h', '5x2, 40 h'] }, { id: 'v', r: 'ônibus por dia', a: 0, b: 5, v: 2, st: 1, fmt: v => v + ' h' }, { id: 'c', r: 'casa, por dia', a: 0, b: 5, v: 2, fmt: v => v + ' h' }], s => {
    const d = [6, 5, 5][s.e], h = [44, 42, 40][s.e], K = [['sono', 56, '#94A3B8'], ['trabalho', h, VM], ['ônibus', d * s.v, LJ], ['casa', 7 * s.c, RX]], L = 168 - K.reduce((a, k) => a + k[1], 0); K.push(['livre', L, VD]); let g = '', i = 0;
    K.forEach(k => { for (let j = 0; j < k[1]; j++, i++) g += R(8 + (i % 24) * 14.4, 6 + Math.floor(i / 24) * 14.4, 12.6, 12.6, k[2], { r: 2 }); });
    K.forEach((k, j) => { const x = [10, 68, 146, 214, 270][j]; g += C(x + 4, 122, 5, k[2]) + T(x + 12, 127, k[0], { fs: 12, a: 'start' }); });
    return { f: [362, 136, g], n: `Sobram <b>${L} horas</b> para comer, estudar, namorar, não fazer nada: ${fmt(Math.round(L / 7 * 10) / 10)} por dia. ` + (s.e ? 'Um dia a menos de trabalho é também um dia a menos de ônibus.' : 'Mude a escala e compare.') }; });
};
// dados dos desafios
const MVC = ['movimento social', 'multidão', 'queixa individual'];
const MVQ = [['“Trabalhadoras domésticas se organizam há décadas por direitos iguais.”', 0, 'há causa comum, organização e duração'], ['“A praia ficou lotada no feriado.”', 1, 'muita gente junta, sem causa'], ['“Meu professor errou a minha nota.”', 2, 'por enquanto, é de um só'], ['“Pescadores se unem há anos contra a poluição do rio.”', 0, 'há um adversário e um projeto'], ['“Todos correram para ver o cantor no aeroporto.”', 1, 'o encontro acaba quando ele sai'], ['“Reclamei do sanduíche frio.”', 2, 'resolve-se no balcão'], ['“Estudantes lutam pelo passe livre desde 2005.”', 0, 'dura, e quer mudar uma regra'], ['“Mil pessoas esperam o mesmo metrô.”', 1, 'estão juntas por acaso']];
const TRC = ['organização', 'repressão', 'lei'];
const TRQ = [['“Queimaram a casa da presidente da associação.”', 1, 'quer calar pelo medo'], ['“Criaram uma escola no acampamento.”', 0, 'o movimento cuida dos seus'], ['“O artigo exige que a terra seja produtiva.”', 2, 'é regra escrita, que se pode cobrar'], ['“Prenderam o orador sem dizer por quê.”', 1, 'cala o movimento'], ['“Cada família manda um representante.”', 0, 'decidem em conjunto'], ['“O Congresso aprovou o pagamento ao desapropriado.”', 2, 'define direitos dos dois lados'], ['“Homens armados cercaram a feira.”', 1, 'é intimidação'], ['“Juntaram as colheitas para vender melhor.”', 0, 'a união aumenta o preço']];
const RPC = ['mostrar número', 'parar algo', 'criar símbolo', 'negociar'];
const RPQ = [['“Moradores dão as mãos e não deixam o trator passar.”', 1, 'a obra não anda'], ['“Cem mil na avenida.”', 0, 'a rua cheia é o recado'], ['“Sapatos vazios na escada do palácio.”', 2, 'a imagem fala por quem falta'], ['“Três representantes sentam com o prefeito.”', 3, 'buscam um acordo'], ['“Os metalúrgicos cruzam os braços.”', 1, 'a fábrica para'], ['“Milhares de janelas piscam a luz às nove.”', 0, 'cada um conta quantos são'], ['“Uma flor no cano do fuzil.”', 2, 'a foto resume a ideia'], ['“Levam ao juiz uma proposta escrita.”', 3, 'procuram solução na mesa']];
const PDC = ['redistribuição', 'reconhecimento', 'os dois'];
const PDQ = [['“Queremos ser atendidos na loja sem que o segurança nos siga.”', 1, 'pede respeito, e não dinheiro'], ['“Queremos merenda melhor em todas as escolas.”', 0, 'pede recursos'], ['“Queremos o mesmo salário e o mesmo refeitório.”', 2, 'pede renda e respeito'], ['“Parem de rir do nosso jeito de falar.”', 1, 'pede outro olhar'], ['“Baixem o preço do gás.”', 0, 'alivia o bolso'], ['“Demarquem a terra e respeitem os nossos rituais.”', 2, 'pede chão e cultura'], ['“Queremos o nosso nome na história do bairro.”', 1, 'pede memória'], ['“Mais imposto para fortunas, menos para o pão.”', 0, 'divide melhor a renda']];
