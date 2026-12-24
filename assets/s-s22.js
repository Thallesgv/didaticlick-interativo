// S22 · Violência e Controle Social: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5';
// M1: trégua entre trincheiras
SW.tregua = function (el) {
  const O = ['atira sempre', 'nunca atira', 'devolve o que recebe', 'devolve, mas perdoa'];
  cena(el, [{ id: 'x', r: 'Trincheira azul', op: O, v: 2 }, { id: 'y', r: 'Trincheira cinza', op: O, v: 2 }, { id: 'e', r: 'Um tiro por engano no 4º dia', op: ['não', 'sim'] }], s => {
    const A = [], B = [], d = (k, i, ot) => k == 0 ? 1 : k == 1 ? 0 : i == 0 ? 0 : k == 2 ? ot[i - 1] : (ot[i - 1] && i > 1 && ot[i - 2] ? 1 : 0);
    for (let i = 0; i < 14; i++) { let a = d(s.x, i, B), b = d(s.y, i, A); if (s.e && i == 3) a = 1; A.push(a); B.push(b); }
    let g = T(8, 20, 'azul', { fs: 12.5, a: 'start', c: AZ }) + T(8, 62, 'cinza', { fs: 12.5, a: 'start', c: CZ }); A.forEach((a, i) => { const X = 58 + i * 21.5; g += R(X, 6, 18, 22, a ? VM : '#A7D7B8', { r: 3 }) + R(X, 48, 18, 22, B[i] ? VM : '#A7D7B8', { r: 3 }) + T(X + 9, 88, '' + (i + 1), { fs: 11, c: CZ }); });
    g += C(64, 104, 5, '#A7D7B8') + T(74, 109, 'silêncio', { fs: 12.5, a: 'start' }) + C(164, 104, 5, VM) + T(174, 109, 'tiros', { fs: 12.5, a: 'start' });
    const k = A.concat(B).reduce((p, q) => p + q, 0); return { f: [364, 118, g], n: k == 0 ? '<b>Quatorze dias de paz.</b> Agora ponha um tiro por engano.' : k > 25 ? 'Tiros todos os dias. Cada lado diz que foi o outro que começou.' : s.e && k == 1 ? '<b>Um engano, e a paz continua.</b> Alguém resolveu perdoar.' : s.e && s.x == 2 && s.y == 2 ? 'O engano <b>nunca acaba</b>: cada um devolve o tiro do outro. Tente “perdoa”.' : `Foram <b>${k}</b> tiros em 14 dias. ` + (s.x == 1 || s.y == 1 ? 'Quem nunca responde fica à mercê do outro.' : 'Que regra traz a paz de volta?') }; });
};
// M2: mímico ou multa
SW.mimico = function (el) {
  cena(el, [{ id: 'm', r: 'No cruzamento', op: ['ninguém', 'guarda com multa', 'mímico'] }, { id: 'n', r: 'semanas', a: 1, b: 12, v: 4 }, { id: 'f', r: 'Depois', op: ['continuam lá', 'foram embora'] }], s => {
    const on = [26, 58 + s.n * 1.5, 40 + s.n * 4][s.m], fic = [26, 30 + s.n, 30 + s.n * 3.4][s.m], v = Math.round(Math.min(92, s.f ? fic : on)); let g = '';
    for (let i = 0; i < 100; i++) g += C(20 + (i % 20) * 17, 14 + Math.floor(i / 20) * 16, 6.2, i < v ? VD : '#F3A6A6');
    g += C(30, 104, 5, VD) + T(40, 109, 'usa a faixa: ' + v, { fs: 13, a: 'start' }) + C(180, 104, 5, '#F3A6A6') + T(190, 109, 'não usa: ' + (100 - v), { fs: 13, a: 'start' });
    return { f: [360, 118, g], n: !s.m ? 'Cada um por si. Escolha quem vai para a esquina.' : !s.f ? (s.m == 1 ? 'O guarda arruma depressa. Agora mande-o embora.' : 'O mímico demora um pouco, e a rua começa a <b>corrigir-se sozinha</b>.') : s.m == 1 ? 'Sem guarda, <b>quase tudo volta</b>. O medo foi embora com ele.' : s.n < 5 ? 'Pouco tempo: o hábito não pegou. Dê mais semanas.' : '<b>O hábito ficou.</b> Os próprios pedestres fazem cara feia.' }; });
};
// M3: rótulo e vigilância
SW.rotulo = function (el) {
  let p, h; const z = () => { p = [50, 50]; h = [[0, 0]]; }; z(); let u = -1;
  cena(el, [{ id: 'i', r: 'No começo', op: ['polícia igual', 'um pouco mais em B'], v: 1 }, { id: 'r', r: 'Todo ano', op: ['manda mais onde há mais fichas', 'divide igual'] }, { id: 'go', bt: 'Passar um ano', on: s => { if (h.length > 10) return; const f = [2 * p[0], 2 * p[1]]; h.push([f[0], f[1]]); if (!s.r) { const q = Math.min(90, p[1] * p[1] / (p[0] * p[0] + p[1] * p[1]) * 100); p = [100 - q, q]; } } }], s => {
    const k = s.i + '|' + s.r; if (k != u) { u = k; z(); p = s.i ? [45, 55] : [50, 50]; } const n = h.length - 1; let g = Ln(30, 112, 350, 112, NV, 1.6), S = [0, 0];
    h.forEach((x, i) => { if (!i) return; S[0] += x[0]; S[1] += x[1]; const X = 6 + i * 31; g += R(X + 26, 112 - x[0] * .5, 12, x[0] * .5, AZ) + R(X + 39, 112 - x[1] * .5, 12, x[1] * .5, VM); });
    g += C(40, 128, 5, AZ) + T(50, 133, 'fichas em A: ' + fmt(Math.round(S[0])), { fs: 13, a: 'start' }) + C(196, 128, 5, VM) + T(206, 133, 'em B: ' + fmt(Math.round(S[1])), { fs: 13, a: 'start' });
    return { f: [364, 142, g], n: `Ano ${n}. Erros reais por ano: <b>200 em cada bairro</b>. ` + (!n ? 'Passe os anos.' : S[1] > S[0] * 1.8 ? 'As fichas “provam” que B é pior. Foi a <b>vigilância</b> que cresceu.' : S[1] == S[0] ? 'Vigiando igual, as fichas saem iguais.' : 'B aparece um pouco mais. Continue, ou mude a regra.') }; });
};
// M4: medo e notícia
SW.medo = function (el) {
  cena(el, [{ id: 'h', r: 'horas de notícia', a: 0, b: 6, v: 1 }, { id: 'k', r: 'A notícia', op: ['repete o caso cruel', 'dá número e contexto'] }, { id: 'v', r: 'Você conhece o lugar?', op: ['não', 'sim'] }], s => {
    const m = Math.min(98, Math.round((s.v ? 14 : 24) + s.h * (s.k ? 1.5 : 12) * (s.v ? .6 : 1))), r = 15; let g = '';
    [['risco real', r, CZ], ['medo', m, m > 60 ? VM : m > 35 ? LJ : VD]].forEach((l, i) => { const y = 10 + i * 40; g += T(92, y + 19, l[0], { fs: 13, a: 'end' }) + R(100, y, 210, 28, '#EEF1F7', { r: 5 }) + R(100, y, 2.1 * l[1], 28, l[2], { r: 5 }) + T(318, y + 19, '' + l[1], { fs: 14, a: 'start' }); });
    return { f: [360, 86, g], n: m > 60 ? `<b>O medo é ${Math.round(m / r)} vezes o risco.</b> Nada mudou na rua, só na sala.` : m > 35 ? 'O medo se descolou do risco. Troque o tipo de notícia.' : s.v ? 'Quem anda pelo lugar sabe onde há perigo, e onde não há.' : 'Medo próximo do risco: dá para se cuidar sem se trancar.' }; });
};
// M5: projetar a pena
SW.cela = function (el) {
  cena(el, [{ id: 'c', r: 'A cela', op: ['sozinho, em silêncio', 'lotada', 'com espaço e regras'], v: 1 }, { id: 'e', r: 'Durante a pena', op: ['nada', 'escola e trabalho'] }, { id: 's', r: 'Na saída', op: ['porta e adeus', 'casa, documento, emprego'] }], s => {
    const v = [62, 70, 48][s.c] - (s.e ? 14 : 0) - (s.s ? 14 : 0); let g = ''; for (let i = 0; i < 100; i++) g += C(20 + (i % 20) * 17, 14 + Math.floor(i / 20) * 16, 6.2, i < v ? VM : VD);
    g += C(24, 104, 5, VM) + T(34, 109, 'voltam a errar: ' + v, { fs: 13, a: 'start' }) + C(200, 104, 5, VD) + T(210, 109, 'seguem a vida: ' + (100 - v), { fs: 13, a: 'start' });
    return { f: [360, 118, g], n: v >= 68 ? 'Entrou por furto, saiu com <b>contatos</b>.' : v <= 22 ? 'O melhor resultado deste modelo. Custa mais agora, menos depois. Você pagaria?' : !s.c ? 'Sai sem saber mais conversar. Quem lhe dará emprego?' : s.e && !s.s ? 'Aprendeu um ofício, e ninguém o contrata.' : 'Melhorou. O que falta?' }; });
};
// M6: hora de fechar
SW.bares = function (el) {
  const H = [3, 4, 5, 7, 10, 14, 17, 16, 11, 7, 4, 2];
  cena(el, [{ id: 'f', r: 'bares fecham', a: 0, b: 12, v: 12, fmt: v => v == 12 ? 'nunca' : (18 + v) % 24 + 'h' }, { id: 'v', r: 'Fiscal', op: ['não aparece', 'visita'], v: 1 }], s => {
    const q = s.v ? .4 : .9, V = H.map((h, i) => i >= s.f ? h * q : h), t = Math.round(V.reduce((a, b) => a + b, 0)); let g = Ln(16, 112, 352, 112, NV, 1.6);
    H.forEach((h, i) => { const X = 20 + i * 28; g += R(X, 112 - h * 5.4, 20, h * 5.4, '#EEDADA') + R(X, 112 - V[i] * 5.4, 20, V[i] * 5.4, i >= s.f ? VD : VM) + T(X + 10, 127, (18 + i) % 24 + 'h', { fs: 11 }); });
    if (s.f < 12) g += Ln(16 + s.f * 28, 8, 16 + s.f * 28, 112, LJ, 2.4, '5 4');
    return { f: [364, 134, g], n: `Brigas graves no ano: <b>${t}</b>. ` + (s.f == 12 ? 'Veja onde estão as barras altas e feche antes delas.' : !s.v ? 'Lei no papel, porta aberta. Mande o fiscal.' : s.f < 3 ? 'Evita quase o mesmo que às 23h, e os bares <b>quebram</b>.' : s.f <= 5 ? 'Corta o pico da madrugada. Foi a escolha de Diadema.' : 'Tarde demais: o pior já passou.') }; });
};
// M7: boato
SW.boato = function (el) {
  cena(el, [{ id: 'k', r: 'conta a', a: 1, b: 5, v: 3, fmt: v => '' + v }, { id: 'p', r: 'conferem', a: 0, b: 90, v: 0, st: 10, fmt: v => v + '%' }, { id: 'n', r: 'horas', a: 0, b: 8, v: 4 }], s => {
    const q = s.k * (1 - s.p / 100), L = []; let t = 0; for (let i = 0; i <= 8; i++) { const x = Math.min(10000 - t, Math.pow(q, i)); L.push(x); if (i <= s.n) t += x; } const N = Math.max(1, Math.round(t)); let g = '', m = Math.round(100 * Math.log10(N) / 4);
    for (let i = 0; i < 100; i++) g += C(20 + (i % 20) * 17, 14 + Math.floor(i / 20) * 16, 6.2, i < Math.max(1, Math.min(100, N / 100)) ? VM : '#D9DEE8');
    g += T(180, 108, fmt(N) + ' de 10 000 já acreditam', { fs: 15, c: N > 1000 ? VM : NV });
    return { f: [360, 118, g], n: q > 1.05 ? (N >= 9900 ? '<b>A cidade inteira.</b> Volte e ponha mais gente para conferir.' : `Cada um que acredita convence ${fmt(Math.round(q * 10) / 10)}: o boato <b>cresce</b>.`) : q > .95 ? 'Cada um convence um: o boato se arrasta.' : `Cada um convence menos de um. <b>O boato morre</b>, mesmo que alguns ainda repassem.` }; });
};
// M8: mapa completo
SW.mapa = function (el) {
  const N = ['rua do porto', 'estação', 'praça', 'estádio', 'dentro de casa'], P = [12, 30, 22, 26, 6], H = [58, 8, 10, 6, 44];
  cena(el, [{ id: 'd', r: 'Dados', op: ['só da polícia', 'polícia e hospital'] }, { id: 'a', r: 'Agir em', op: N, v: 1 }], s => {
    let g = '', T0 = 0, ev = 0; N.forEach((n, i) => { const y = 6 + i * 27, tot = P[i] + H[i], c = i == s.a ? .5 : 1; T0 += tot; if (i == s.a) ev = Math.round(tot * .5); g += T(116, y + 15, n, { fs: 12, a: 'end', c: i == s.a ? LJ : NV }) + R(124, y, 2.9 * P[i], 20, AZ, { r: 2 }) + (s.d ? R(124 + 2.9 * P[i], y, 2.9 * H[i], 20, VM, { r: 2 }) : T(132 + 2.9 * P[i], y + 15, '?', { fs: 14, a: 'start', c: VM })); });
    g += C(110, 152, 5, AZ) + T(120, 157, 'na polícia', { fs: 12.5, a: 'start' }) + (s.d ? C(214, 152, 5, VM) + T(224, 157, 'só no hospital', { fs: 12.5, a: 'start' }) : '');
    return { f: [364, 166, g], n: !s.d ? `Pela polícia, a pior é a <b>estação</b>. ` + (s.a == 1 ? 'Parece certo. Junte os dados do hospital.' : 'Você apostou em outro lugar. Por quê?') : `Agindo ali, evitam-se umas <b>${ev}</b> agressões. ` + (s.a == 0 ? 'Era o lugar mais violento, e <b>quase ninguém denunciava</b>.' : s.a == 4 ? 'Ronda não resolve: é preciso apoio, abrigo, Ligue 180.' : 'Há lugares piores no mapa novo.') }; });
};
// dados dos desafios
const VTC = ['violência psicológica', 'violência física', 'violência simbólica', 'violência estrutural'];
const VTQ = [['“Ele lê todas as mensagens dela e diz com quem pode falar.”', 0, 'controla pelo medo'], ['“Levou um soco na saída.”', 1, 'atinge o corpo'], ['“Ele acha natural que gente da sua cor só sirva as mesas.”', 2, 'aceitou a dominação como normal'], ['“No povoado, morre-se de doença que tem vacina.”', 3, 'ninguém agride, e a falta mata'], ['“Se terminar comigo, vai se arrepender.”', 0, 'é ameaça'], ['“Empurraram o colega da cadeira.”', 1, 'atinge o corpo'], ['“Ela tem vergonha da comida da avó porque riram dela.”', 2, 'passou a ver a própria cultura com desprezo'], ['“Metade do bairro bebe água suja.”', 3, 'vem do modo como a cidade se organiza']];
const CTC = ['formal', 'informal', 'interno'];
const CTQ = [['“O diretor aplica o regimento.”', 0, 'há regra escrita e quem a aplique'], ['“A turma vaiou quem furou a fila.”', 1, 'são os outros que reagem'], ['“Voltou sozinho para devolver o troco.”', 2, 'a consciência bastou'], ['“O juiz fixou a multa.”', 0, 'vem da lei'], ['“Os vizinhos pararam de cumprimentá-lo.”', 1, 'é a reprovação do grupo'], ['“Não colou, mesmo sem professor na sala.”', 2, 'a regra mora nela'], ['“O fiscal interditou a obra.”', 0, 'a autoridade agiu pela norma'], ['“O apelido de ‘atrasado’ o fez chegar cedo.”', 1, 'a brincadeira do grupo corrigiu']];
const MCC = ['exagera', 'informa', 'generaliza'];
const MCQ = [['“Ninguém está seguro em lugar nenhum!”', 0, 'nenhum dado sustenta “ninguém” e “nenhum”'], ['“Furtos de bicicleta sobem de 10 para 14 no mês.”', 1, 'dá números que se comparam'], ['“Morador de rua é perigoso.”', 2, 'culpa milhares pelo que poucos fizeram'], ['“Suspeito foi solto por falta de provas.”', 1, 'conta o que houve, sem condenar'], ['“Terror sem fim no centro!”', 0, 'o adjetivo tomou o lugar do fato'], ['“Todo funkeiro é ligado ao crime.”', 2, 'junta quem só gosta da música'], ['“Homicídios caem no estado, diz anuário.”', 1, 'traz período e fonte'], ['“A pior geração de todos os tempos.”', 2, 'julga milhões de uma vez']];
const PNC = ['dissuadir', 'retribuir', 'afastar', 'recuperar'];
const PNQ = [['“Dez anos! Assim os outros aprendem.”', 0, 'o recado é para quem ainda não errou'], ['“Fez sofrer, vai sofrer.”', 1, 'olha para o ato e cobra o preço'], ['“Preso, não volta a dirigir bêbado na minha rua.”', 2, 'impede de repetir'], ['“Vai terminar os estudos lá dentro.”', 3, 'prepara a volta'], ['“Se a multa dobrar, ninguém estaciona ali.”', 0, 'aposta no medo do castigo'], ['“É o mínimo que a família merece.”', 1, 'responde à vítima'], ['“Proibido de entrar no estádio por dois anos.”', 2, 'tira da ocasião'], ['“Um curso de marcenaria e uma vaga na saída.”', 3, 'abre outro caminho']];
