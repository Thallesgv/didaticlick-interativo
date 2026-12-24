// S20 · Cidadania e Direitos Humanos: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280';
// M1: véu da ignorância
SW.veu = function (el) {
  const L = [['só donos de terra têm direitos', [1, 1, 0, 0, 0, 0, 0, 0, 0, 0]], ['direitos para quem trabalha', [1, 1, 1, 1, 1, 1, 0, 0, 0, 0]], ['direitos para todos', Array(10).fill(1)]], Q = ['dona de terra', 'dono de terra', 'pedreiro', 'professora', 'garçom', 'costureira', 'bebê', 'idosa doente', 'desempregado', 'criança'];
  cena(el, [{ id: 'l', r: 'A lei do país', op: L.map(x => x[0]) }, { id: 'go', bt: 'Descobrir quem sou', on: s => { s.q = rnd(0, 9); } }], s => {
    const V = L[s.l][1], k = V.reduce((a, b) => a + b, 0); let g = ''; V.forEach((v, i) => { const x = 34 + 33 * i; g += (s.q === i ? R(x - 15, 8, 30, 62, '#FFF0DC', { r: 5, s: LJ, w: 2 }) : '') + gente(x, 66, v ? VD : '#B8BFCC', 1); });
    g += T(182, 90, 'com direitos: ' + k + ' de 10', { fs: 13.5, c: k == 10 ? VD : VM });
    return { f: [364, 98, g], n: s.q === undefined ? 'Escolha a lei primeiro. Só depois descubra quem você é.' : `Você nasceu <b>${Q[s.q]}</b>. ` + (V[s.q] ? (k == 10 ? 'Está protegido. E estaria em qualquer sorteio.' : `Teve sorte. A chance era de ${k} em 10. Arriscaria de novo?`) : '<b>Não tem direito nenhum.</b> Ainda acha justa a lei que escolheu?') }; });
};
// M2: portas e documentos
SW.portas = function (el) {
  const D = [['escola', 0, 1], ['urgência', 0, 1], ['RG', 1], ['banco', 2], ['auxílio', 2], ['votar', 3], ['carteira', 2]];
  cena(el, [{ id: 'd', r: 'O que você tem', op: ['nenhum papel', 'certidão', '+ RG e CPF', '+ título'] }], s => {
    let g = '', k = 0; D.forEach((x, i) => { const on = s.d >= x[1], X = 8 + (i % 4) * 90, Y = 8 + Math.floor(i / 4) * 78; if (on) k++; g += R(X + 26, Y, 32, 46, on ? VD : '#9CA3AF', { r: 3 }) + C(X + 51, Y + 25, 2.6, '#fff') + T(X + 42, Y + 62, x[0], { fs: 12 }); });
    return { f: [364, 156, g], n: `Portas abertas: <b>${k} de 7</b>. ` + ['Escola e urgência não podem recusar ninguém. O resto está fechado.', 'Uma folha só, e já dá para pedir a próxima.', 'O CPF abriu quase tudo. Falta a voz na eleição.', 'Todas. Quantas você usa sem lembrar que um dia abriram?'][s.d] }; });
};
// M3: escada dos direitos
SW.escada = function (el) {
  const P = [['Inglaterra', { civis: a => a >= 1750, políticos: a => a >= 1870, sociais: a => a >= 1945 }], ['Brasil', { civis: a => a >= 1988, políticos: a => (a >= 1932 && a < 1937) || (a >= 1946 && a < 1964) || a >= 1985, sociais: a => a >= 1935 }]], K = { civis: AZ, políticos: LJ, sociais: VD };
  cena(el, [{ id: 'a', r: 'ano', a: 1700, b: 2020, v: 1800, st: 5, fmt: v => '' + v }], s => {
    let g = ''; P.forEach((p, i) => { const y = 14 + i * 50; g += T(84, y + 22, p[0], { fs: 13.5, a: 'end' }); Object.keys(K).forEach((k, j) => { const on = p[1][k](s.a); g += R(94 + j * 88, y, 82, 34, on ? K[k] : '#EEF1F7', { r: 6 }) + T(135 + j * 88, y + 22, k, { fs: 13, c: on ? '#fff' : '#9CA3AF' }); }); });
    const a = s.a; return { f: [364, 106, g], n: a < 1750 ? 'Quase ninguém tem direitos garantidos: há favores do rei.' : a < 1870 ? 'Na Inglaterra, a lei já protege a pessoa. No Brasil, até 1888, há gente <b>escravizada</b>.' : a < 1932 ? 'O voto se espalha entre os ingleses. No Brasil, vota uma minoria.' : a < 1945 ? 'No Brasil, chegam as leis do trabalho, enquanto o Congresso é <b>fechado</b> em 1937.' : a < 1964 ? 'Os ingleses completam a escada. O Brasil volta a votar, sem os analfabetos.' : a < 1985 ? 'Ditadura: os direitos sociais crescem, o voto para presidente some.' : a < 1988 ? 'O Brasil volta a ter voz e prepara a Constituição.' : 'No papel, os três. Nos bairros pobres, os civis ainda são os que mais <b>falham</b>, dizia Carvalho.' }; });
};
// M4: juiz com pressa
SW.juri = function (el) {
  cena(el, [{ id: 'd', r: 'O acusado', op: ['sem advogado', 'com advogado'] }, { id: 'p', r: 'O juiz condena', op: ['na suspeita', 'só com prova forte'] }], s => {
    const ino = [[18, 8], [6, 1]][s.d][s.p], cul = [[67, 58], [62, 52]][s.d][s.p]; let g = '';
    for (let i = 0; i < 100; i++) { const c = i < cul ? '#64748B' : i < 70 ? '#CBD5E1' : i < 70 + ino ? VM : '#A7D7B8'; g += C(20 + (i % 20) * 17, 14 + Math.floor(i / 20) * 16, 6.2, c); }
    [['culpado preso: ' + cul, '#64748B', 20, 104], ['culpado solto: ' + (70 - cul), '#CBD5E1', 190, 104], ['inocente preso: ' + ino, VM, 20, 124], ['inocente livre: ' + (30 - ino), '#A7D7B8', 190, 124]].forEach(l => { g += C(l[2], l[3], 5, l[1]) + T(l[2] + 10, l[3] + 5, l[0], { fs: 12, a: 'start' }); });
    return { f: [364, 134, g], n: !s.d && !s.p ? `<b>${ino} inocentes presos.</b> E 3 culpados soltos, porque ninguém ligou para eles.` : s.d && s.p ? `Um inocente preso, 18 culpados soltos. É um preço alto? Quantos inocentes você trocaria por eles?` : `<b>${ino} inocentes</b> na prisão. Mude a outra opção e compare.` }; });
};
// M5: da lei à vida
SW.lei = function (el) {
  cena(el, [{ id: 'l', r: 'Está na lei?', op: ['não', 'sim'], v: 1 }, { id: 'c', r: 'Quem cobra?', op: ['ninguém', 'moradores e Defensoria'] }, { id: 'd', r: 'dinheiro', a: 0, b: 100, v: 40, st: 5, fmt: v => v + '%' }, { id: 'i', r: 'quem sabe', a: 0, b: 100, v: 30, st: 5, fmt: v => v + '%' }], s => {
    const k = Math.round(Math.min(100, s.d * (.4 + .006 * s.i) * (s.c ? 1.25 : .8) * (s.l ? 1 : .35))); let g = R(30, 30, 300, 28, '#EEF1F7', { r: 6 }) + R(30, 30, 3 * k, 28, k > 60 ? VD : k > 30 ? LJ : VM, { r: 6 }) + T(180, 20, 'do direito que chega à rua', { fs: 13 }) + T(180, 82, k + ' de 100', { fs: 18, c: k > 60 ? VD : k > 30 ? LJ : VM });
    return { f: [360, 92, g], n: !s.d ? 'Lei linda, cofre vazio. <b>Zero</b>.' : !s.l ? 'Sem lei, é <b>favor</b>: dura enquanto o prefeito quiser.' : !s.c ? 'Ninguém cobra, e o dinheiro toma outro caminho. Troque essa opção.' : s.i < 40 ? 'Muita gente não sabe que tem o direito. Conte a mais pessoas.' : k > 85 ? '<b>Quase tudo.</b> Lei, dinheiro, informação e cobrança: faltando uma, cai.' : 'Está chegando. O que falta agora?' }; });
};
// M6: entradas do prédio
SW.entrada = function (el) {
  const G = [['com deficiência', 7, AZ], ['idosos', 10, LJ], ['com carrinho', 8, VD], ['outros', 75, '#94A3B8']], E = [['escada', [0, 5, 2, 75]], ['escada e ajuda', [0, 5, 2, 75], [5, 4, 6, 0]], ['rampa nos fundos', [0, 5, 2, 75], [7, 5, 6, 0]], ['rampa na frente', [7, 10, 8, 75]]];
  cena(el, [{ id: 'e', r: 'A entrada', op: E.map(e => e[0]) }], s => {
    const e = E[s.e], b = e[2] || [0, 0, 0, 0]; let g = ''; G.forEach((q, i) => { const y = 8 + i * 28, w = 200 / q[1]; g += T(128, y + 15, q[0], { fs: 12.5, a: 'end' }) + R(136, y, 200, 20, '#F3D3D3', { r: 3 }) + R(136, y, w * (e[1][i] + b[i]), 20, '#F6D9A8', { r: 3 }) + R(136, y, w * e[1][i], 20, q[2], { r: 3 }); });
    g += C(40, 130, 5, '#94A3B8') + T(50, 135, 'sozinho', { fs: 12, a: 'start' }) + C(130, 130, 5, '#F6D9A8') + T(140, 135, 'com ajuda ou desvio', { fs: 12, a: 'start' }) + C(284, 130, 5, '#F3D3D3') + T(294, 135, 'fica fora', { fs: 12, a: 'start' });
    return { f: [364, 144, g], n: ['<b>18 pessoas ficam na calçada.</b> Só 7 delas têm deficiência.', 'Quase todos entram, mas 15 precisam <b>pedir</b>. E na hora de sair?', 'Entram, pela porta do lixo. Ninguém pede, e todos entendem o <b>recado</b>.', '<b>Cem de cem, pela mesma porta.</b> E ninguém reparou na rampa.'][s.e] }; });
};
// M7: fronteira
SW.fronteira = function (el) {
  cena(el, [{ id: 'm', r: 'Por que saiu', op: ['perseguição ou guerra', 'falta de emprego', 'seca'] }, { id: 'p', r: 'Papéis', op: ['perdeu na fuga', 'tem passaporte'] }, { id: 'c', r: 'O país', op: ['cumpre o tratado', 'fecha a porta'] }], s => {
    const r = s.c ? 0 : !s.m ? 2 : 1, cor = [VM, LJ, VD][r]; let g = Ln(182, 8, 182, 84, NV, 3, '6 5') + gente([120, 182, 250][r], 82, cor, 1.3) + T(44, 20, 'perigo', { fs: 13, c: VM }) + T(320, 20, 'abrigo', { fs: 13, c: VD });
    return { f: [364, 96, g], n: s.c ? (!s.m ? '<b>Devolvida ao perigo.</b> É o que o tratado de 1951 proíbe, com ou sem papel.' : 'Não entrou. Vai tentar um caminho escondido, mais caro e mais perigoso.') : !s.m ? '<b>Pode pedir refúgio e fica enquanto analisam.</b> ' + (s.p ? 'O passaporte ajuda, mas não é exigido.' : 'Quem foge nem sempre consegue levar os papéis.') : s.m == 1 ? 'É migrante: o país decide se dá visto. ' + (s.p ? 'Com passaporte, tenta pelo consulado.' : 'Sem papel, espera no meio da ponte.') : 'O tratado não fala de seca. Alguns países, como o Brasil, já deram <b>visto humanitário</b> em desastres.' }; });
};
// M8: alarme de fraude
SW.alarme = function (el) {
  cena(el, [{ id: 'q', r: 'sensibilidade', a: 1, b: 10, v: 6 }, { id: 'h', r: 'Depois do alarme', op: ['pune direto', 'uma pessoa confere'] }], s => {
    const f = Math.min(100, 40 + s.q * 6), x = Math.round(9900 * s.q * s.q * .001), M = Math.max(f, x, 100), y = s.h ? Math.round(x * .05) : x; let g = '';
    [['fraudadores achados', f, CZ], ['honestos acusados', x, '#F3A6A6'], ['honestos punidos', y, VM]].forEach((l, i) => { const Y = 18 + i * 38; g += T(20, Y - 4, l[0], { fs: 12.5, a: 'start' }) + R(20, Y, 270, 18, '#EEF1F7', { r: 4 }) + R(20, Y, 270 * l[1] / M, 18, l[2], { r: 4 }) + T(298, Y + 14, fmt(l[1]), { fs: 13.5, a: 'start' }); });
    return { f: [352, 118, g], n: (x > f ? `De cada 10 acusados, uns <b>${Math.min(9, Math.round(x / (x + f) * 10))} são honestos</b>. ` : `Acusa pouco e deixa escapar ${100 - f} fraudadores. `) + (s.h ? 'Quem confere evita quase todo o estrago. Custa salário.' : 'E todos recebem a mesma carta. Ponha alguém para conferir.') }; });
};
// dados dos desafios
const DPC = ['direito', 'privilégio', 'favor'];
const DPQ = [['“O filho do dono entra sem fazer a prova.”', 1, 'vale para um só, sem motivo justo'], ['“Toda criança tem vaga na escola.”', 0, 'vale para todas e pode ser cobrada'], ['“A vizinha regou as minhas plantas.”', 2, 'dependia da vontade dela'], ['“Quem é amigo do juiz é ouvido primeiro.”', 1, 'a amizade furou a fila'], ['“O preso recebeu a visita do advogado.”', 0, 'a defesa é garantida a todos'], ['“O padeiro deu um pão a mais.”', 2, 'foi gentileza'], ['“Idoso não paga ônibus urbano a partir dos 65.”', 0, 'está na Constituição, para todos dessa idade'], ['“Só o sobrenome dele dispensa a multa.”', 1, 'a regra deixou de ser igual']];
const TDC = ['civil', 'político', 'social'];
const TDQ = [['“Quero saber por que fui preso.”', 0, 'protege a pessoa contra abuso'], ['“Exijo a vaga da minha filha na creche.”', 2, 'garante vida digna'], ['“Vou me candidatar.”', 1, 'é participar do poder'], ['“Ninguém abre as minhas cartas.”', 0, 'é a intimidade'], ['“Preciso do remédio da pressão.”', 2, 'é saúde'], ['“Aos 16, já escolho o prefeito.”', 1, 'é o voto'], ['“Mudei de religião.”', 0, 'é liberdade de crença'], ['“Fui demitida e pedi o seguro.”', 2, 'ampara quem perdeu o emprego']];
const GFC = ['prova', 'defesa', 'juiz imparcial', 'proteção contra tortura'];
const GFQ = [['“O juiz era sócio de quem acusava.”', 2, 'ele ganharia com a condenação'], ['“Condenado porque tinha cara de culpado.”', 0, 'aparência não demonstra nada'], ['“Não o deixaram falar.”', 1, 'ninguém ouviu a versão dele'], ['“Confessou depois da terceira surra.”', 3, 'a dor faz dizer qualquer coisa'], ['“O jurado já tinha publicado: é culpado!”', 2, 'decidiu antes de ouvir'], ['“Todo mundo comenta que foi ela.”', 0, 'boato não demonstra nada'], ['“O advogado só chegou depois da sentença.”', 1, 'faltou quem o orientasse a tempo'], ['“Ficou três dias sem dormir na delegacia.”', 3, 'também é castigo ao corpo']];
const OFC = ['lei', 'dinheiro e gente', 'informação', 'respeito'];
const OFQ = [['“O prédio foi construído, mas nenhum médico foi contratado.”', 1, 'o direito precisa de quem o faça'], ['“Ninguém avisou que o remédio é gratuito.”', 2, 'quem não sabe não pede'], ['“Atenderam, mas riram do jeito dela falar.”', 3, 'ela não volta mais'], ['“Nenhuma regra trata disso ainda.”', 0, 'não há o que cobrar'], ['“A verba acabou em maio.”', 1, 'sem recurso, a fila para'], ['“Ele achava que o posto era só para quem trabalha.”', 2, 'a regra mudou, e ele não soube'], ['“O atendente gritou com o idoso.”', 3, 'o direito inclui o modo de tratar'], ['“O projeto nunca foi votado.”', 0, 'é promessa, ainda não obriga ninguém']];
const NMC = ['migrante', 'refugiado', 'deslocado interno', 'apátrida'];
const NMQ = [['“Perseguida por sua religião, pediu proteção no país vizinho.”', 1, 'fugiu de perseguição e cruzou a fronteira'], ['“Foi trabalhar na colheita, no exterior.”', 0, 'saiu por trabalho'], ['“Nenhum país o aceita como seu.”', 3, 'não tem nacionalidade'], ['“A guerra o levou à outra ponta do próprio país.”', 2, 'não cruzou a fronteira'], ['“Escapou das bombas e hoje mora em outro país.”', 1, 'não pode voltar em segurança'], ['“Mudou-se para estudar música em Viena.”', 0, 'escolheu e pode voltar'], ['“Tomaram a sua vila; vive num abrigo na capital.”', 2, 'segue no seu país'], ['“A lei tirou a cidadania do seu povo.”', 3, 'ficou sem país no papel']];
