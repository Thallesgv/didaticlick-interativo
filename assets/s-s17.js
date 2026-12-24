// S17 · Povos Indígenas e Quilombolas: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5', TQ = '#0E9AA7', MR = '#8B5E34';
// M1: 391 etnias, quantas você cita
SW.povos = function (el) {
  cena(el, [{ id: 'n', r: 'sei citar', a: 0, b: 60, v: 3 }, { id: 'm', r: 'Mostrar', op: ['só os que sei', 'também quem fala a língua'] }], s => {
    let g = ''; for (let i = 0; i < 391; i++) { const x = 10 + (i % 34) * 10.2, y = 10 + Math.floor(i / 34) * 9.6; g += C(x, y, 3.7, i < s.n ? LJ : '#C9D3E6'); }
    if (s.m) { g += R(10, 126, 340, 12, '#E5E7EB', { r: 4 }) + R(10, 126, 340 * .285, 12, AZ, { r: 4 }) + T(116, 136, '28,5% falam uma língua indígena', { fs: 11, a: 'start' }); }
    return { f: [360, s.m ? 144 : 122, g], n: (s.n ? `Você acendeu <b>${s.n}</b> de 391: ${fmt(Math.round(s.n / 391 * 1000) / 10)}%. ` : 'Nenhum aceso. ') + (s.n < 5 ? 'Aprenda cinco agora: Tikúna, Kokama, Makuxi, Xavante, Kaingang.' : s.n < 20 ? 'Já é mais do que a maioria. Eles também sabem citar o seu?' : 'Sabe mesmo? Escreva a lista num papel antes de acreditar.') }; });
};
// M2: o que um líder podia fazer em cada época
SW.tutela = function (el) {
  const E = ['1910', '1973', '1988', 'hoje'], D = ['sair da aldeia', 'vender a colheita', 'ir à Justiça', 'chefiar o órgão'], M = [[0, 0, 0, 0], [1, 1, 0, 0], [2, 2, 2, 0], [2, 2, 2, 2]];
  cena(el, [{ id: 'e', r: 'Época', op: E }], s => {
    let g = ''; D.forEach((d, i) => { const v = M[s.e][i], y = 4 + i * 27; g += R(30, y, 300, 22, ['#FDECEC', '#FFF7EC', '#DCFCE7'][v], { r: 5 }) + T(42, y + 16, d, { fs: 12.5, a: 'start' }) + T(318, y + 16, ['não', 'com licença', 'sim'][v], { fs: 12, a: 'end', c: [VM, LJ, VD][v] }); });
    return { f: [360, 114, g], n: ['O governo cria um serviço para “proteger” e “civilizar”. <b>Ninguém pergunta nada.</b>', 'O Estatuto do Índio promete integrar aos poucos. Quase tudo passa pela <b>assinatura</b> do órgão.', 'A Constituição reconhece o direito de ser diferente e de <b>processar</b> até o Estado.', 'Desde 2023, há um ministério e uma presidente indígena na Funai. <b>Falta</b> a terra de muitos povos.'][s.e] }; });
};
// M3: transmissão da língua entre gerações
SW.lingua = function (el) {
  cena(el, [{ id: 'p', r: 'pais que ensinam', a: 0, b: 100, v: 50, st: 5, fmt: v => v + '%' }, { id: 'e', r: 'aprendem na escola', a: 0, b: 40, v: 0, st: 5, fmt: v => v + '%' }, { id: 'g', r: 'gerações', a: 0, b: 6, v: 0 }], s => {
    let f = 90, h = [90]; for (let i = 0; i < 6; i++) { f = f * s.p / 100; f += (100 - f) * s.e / 100; h.push(f); } let g = '';
    h.forEach((v, i) => { const x = 40 + i * 46, a = Math.round(v); g += R(x, 100 - v * .86, 32, v * .86, i <= s.g ? (i == s.g ? LJ : '#F9C28F') : '#EEF1F7', { r: 3 }); if (i <= s.g) g += T(x + 16, 94 - v * .86, a, { fs: 11.5 }); g += T(x + 16, 114, i ? i + 'ª' : 'hoje', { fs: 10.5, c: CZ }); });
    const n = Math.round(h[s.g]); return { f: [370, 120, g], n: !s.g ? 'Hoje, 90 de 100 falam. Avance as gerações.' : n < 5 ? `Restam <b>${n}</b>. A língua está por um fio. Volte e mude uma escolha.` : n < 50 ? `Falam <b>${n}</b> de 100. ` + (s.e ? 'A escola segura a queda. E a casa?' : 'Experimente pôr a língua também na escola.') : `Falam <b>${n}</b> de 100. A língua está viva` + (s.e ? ', com casa e escola juntas.' : ' porque quase toda casa ensina.') }; });
};
// M4: marco temporal x direito originário
SW.marco = function (el) {
  cena(el, [{ id: 'x', r: 'expulsos em', a: 1900, b: 2010, v: 1960, st: 5, fmt: v => '' + v }, { id: 'v', r: 'anos fora', a: 0, b: 60, v: 40, st: 5 }, { id: 'q', r: 'Regra', op: ['marco temporal', 'direito originário'] }], s => {
    const X = a => 20 + (a - 1890) * 320 / 140, f = s.x + s.v, fora = s.v && s.x <= 1988 && f > 1988, ok = s.q || !fora; let g = R(X(1890), 46, 320, 16, VD, { r: 4 }) + (s.v ? R(X(s.x), 46, X(Math.min(f, 2030)) - X(s.x), 16, '#F3B4B4') : '') + Ln(X(1988), 30, X(1988), 76, NV, 2.5) + T(X(1988), 24, '1988', { fs: 12 });
    g += T(20, 80, '1890', { fs: 10, a: 'start', c: CZ }) + T(340, 80, '2030', { fs: 10, a: 'end', c: CZ }) + R(80, 92, 10, 10, VD, { r: 2 }) + T(94, 101, 'na terra', { fs: 11, a: 'start' }) + R(180, 92, 10, 10, '#F3B4B4', { r: 2 }) + T(194, 101, 'fora dela', { fs: 11, a: 'start' });
    return { f: [360, 108, g], n: ok ? (s.q ? '<b>Terra reconhecida.</b> ' + (fora ? 'Não importa a data: conta o laço do povo com o lugar.' : 'Por esta leitura, a ligação antiga basta.') : '<b>Terra reconhecida.</b> Estavam nela em 5 de outubro de 1988.') : '<b>Terra negada</b>, a não ser que provem que ainda resistiam. Estavam fora naquele dia. Quem os pôs para fora?' }; });
};
// M5: duas definições de quilombo
SW.quilombo = function (el) {
  const N = ['Palmares', 'Frechal', 'Kalunga', 'urbano'], C1 = ['mais de cinco', 'fugidos', 'lugar isolado'], C2 = ['história própria', 'reconhece-se assim', 'território próprio'], A = [[1, 1, 1], [1, 0, 0], [1, 1, 1], [1, 0, 0]];
  cena(el, [{ id: 'c', r: 'Comunidade', op: N }, { id: 'd', r: 'Definição', op: ['1740', 'hoje'] }], s => {
    const L = s.d ? C2 : C1, M = s.d ? [1, 1, 1] : A[s.c], ok = M.every(v => v); let g = ''; L.forEach((l, i) => { g += R(24, 6 + i * 30, 196, 24, M[i] ? '#DCFCE7' : '#FDECEC', { r: 5 }) + T(34, 23 + i * 30, l, { fs: 12.5, a: 'start' }) + T(210, 23 + i * 30, M[i] ? 'sim' : 'não', { fs: 12, a: 'end', c: M[i] ? VD : VM }); });
    g += T(290, 44, ok ? 'é' : 'não é', { fs: 22, c: ok ? VD : VM }) + T(290, 66, 'quilombo', { fs: 14 });
    return { f: [360, 98, g], n: [['O modelo da regra: serra, fuga e milhares de pessoas. Foi escrita pensando em casos assim.', 'A cem metros da casa-grande: a regra não o enxerga.', 'Vales de Goiás, 39 comunidades, 262 mil hectares. Passa na regra antiga.', 'A cidade cresceu em volta. Para 1740, seria só um bairro pobre.'][s.c], ['Destruído em 1694, vive na memória. Hoje, o critério é a história do grupo, e não a contagem.', 'História, nome e terra próprios. <b>Patrimônio do Brasil</b> desde 2026.', 'Reconhecido também hoje, e mapeado pelos próprios moradores.', '<b>Também é quilombo.</b> A resistência não depende de mato.'][s.c]][s.d] }; });
};
// M6: distância da vila ao mar
SW.agrovila = function (el) {
  cena(el, [{ id: 'k', r: 'distância do mar', a: 0, b: 25, v: 1, u: ' km' }, { id: 'n', r: 'idas por semana', a: 1, b: 6, v: 5 }], s => {
    const h = 2 * s.k / 5 * s.n, r = Math.max(0, 60 - h), x = 60 + s.k * 10; let g = R(0, 40, 48, 40, AZ) + Ln(48, 80, 360, 80, MR, 3) + `<rect x="${x - 12}" y="58" width="24" height="22" fill="#E5E7EB" stroke="${NV}"/><path d="M${x - 17} 59 L${x} 42 L${x + 17} 59 Z" fill="${MR}"/>` + T(24, 64, 'mar', { fs: 12, c: '#fff' }) + T(Math.min(x, 320), 34, s.k + ' km', { fs: 12 });
    g += R(20, 92, 320, 18, '#DCFCE7', { r: 4 }) + R(20, 92, Math.min(320, 320 * h / 60), 18, VM, { r: 4 }) + T(180, 126, `andando ${fmt(Math.round(h * 10) / 10)} h · pesca, roça e resto ${fmt(Math.round(r * 10) / 10)} h`, { fs: 11.5 });
    return { f: [360, 132, g], n: h >= 60 ? '<b>Impossível.</b> A semana acabou no caminho.' : h > 30 ? `Mais da metade do trabalho é caminhada, com peixe nas costas e sem gelo. <b>Compensa ir?</b>` : h > 10 ? 'Já se perdem um ou mais dias de trabalho por semana. Muitos passam a ir menos vezes e a comer menos peixe.' : 'O mar é o quintal: vai-se na maré, volta-se para o almoço. Agora leve a vila para 20 km.' }; });
};
// M7: perda de mata por tipo de terra
SW.mata = function (el) {
  const P = [1.2, 19.9]; cena(el, [{ id: 'p', r: 'Tipo de terra', op: ['indígena', 'privada'] }, { id: 'a', r: 'anos', a: 0, b: 120, v: 0, st: 10 }], s => {
    const v = P[s.p] * s.a / 30, n = Math.round(v * 2); let g = ''; for (let i = 0; i < 200; i++) { const k = (i * 73) % 200; g += R(20 + (i % 25) * 13, 6 + Math.floor(i / 25) * 13, 12, 12, k < n ? '#E8C98F' : VD, { r: 2 }); }
    return { f: [360, 114, g], n: !s.a ? 'Mata inteira. Passe os anos.' : `Perda: <b>${fmt(Math.round(v * 10) / 10)}%</b>. ` + (s.a > 30 ? 'Atenção: é só o mesmo ritmo repetido, não uma previsão. ' : '') + (s.p ? (s.a >= 60 ? 'Já se foi mais de um terço.' : 'Troque para a terra indígena, no mesmo ano.') : (s.a >= 60 ? 'Quase nada mudou para quem olha do alto.' : 'Mal se nota. Compare com a área privada.')) }; });
};
// M8: monte a consulta
SW.conversa = function (el) {
  cena(el, [{ id: 'q', r: 'Quando', op: ['com a obra pronta', 'durante a obra', 'antes de decidir'], v: 1 }, { id: 'l', r: 'Em que língua', op: ['só português técnico', 'a do povo, com intérprete'] }, { id: 'p', r: 'Prazo', op: ['dois dias', 'o que o povo pedir'] }, { id: 'n', r: 'A resposta', op: ['não muda nada', 'pode mudar a estrada'] }], s => {
    const V = [['prévia', s.q == 2], ['informada', !!s.l], ['livre', !!s.p], ['para valer', !!s.n]], k = V.filter(v => v[1]).length; let g = '';
    V.forEach((v, i) => { const x = 50 + i * 87; g += C(x, 32, 22, v[1] ? VD : '#E5E7EB') + T(x, 38, v[1] ? 'sim' : 'não', { fs: 13, c: v[1] ? '#fff' : CZ }) + T(x, 72, v[0], { fs: 12 }); });
    return { f: [360, 84, g], n: k == 4 ? '<b>É uma consulta.</b> Pode sair um desvio, um acordo ou um “não”. E quem aceitou vai cuidar da obra também.' : !s.n && k == 3 ? 'Tudo perfeito, menos o principal: se a resposta não muda nada, <b>é teatro</b>.' : s.q != 2 ? 'Com as máquinas ligadas, isto é um <b>aviso</b>, não uma pergunta.' : k < 2 ? 'Lista de presença cheia, ouvidos vazios.' : 'Está melhor. Ainda falta o que está em cinza.' }; });
};
// dados dos desafios
const FEC = ['fato', 'estereótipo'];
const FEQ = [['“Índio que tem carro não precisa de terra.”', 1, 'cola pobreza e atraso em todos'], ['“O Censo de 2022 contou 1,69 milhão de indígenas.”', 0, 'dá para conferir'], ['“Eles são todos bons caçadores.”', 1, 'uma imagem para 391 povos'], ['“Os Tikúna são mais de 70 mil.”', 0, 'está no Censo'], ['“Índio não gosta de trabalhar.”', 1, 'desculpa antiga de quem os explorava'], ['“Há terras indígenas no Sul do país.”', 0, 'e são pequenas'], ['“Todo indígena sabe curar com ervas.”', 1, 'esse é o saber de alguns'], ['“Uma mulher wapichana foi deputada federal.”', 0, 'é Joenia']];
const MTC = ['assimilação', 'tutela', 'autonomia'];
const MTQ = [['“Tiraram as crianças da aldeia para que aprendessem a ser civilizadas.”', 0, 'queriam apagar o modo de vida'], ['“O chefe do posto decide quem pode sair.”', 1, 'trata adulto como menor'], ['“A assembleia do povo escolheu a diretora da escola.”', 2, 'o próprio povo decide'], ['“Proibiram a festa por ser atrasada.”', 0, 'exigem que mudem'], ['“O governo guarda o dinheiro deles, para que não gastem mal.”', 1, 'administra no lugar deles'], ['“O povo publicou as regras para quem quer visitar.”', 2, 'a regra vem deles'], ['“Com o tempo, viram brasileiros comuns.”', 0, 'esperam que a diferença suma'], ['“A associação aldeã contratou os próprios advogados.”', 2, 'agem por conta própria']];
const QOC = ['fuga', 'compra ou herança', 'permanência'];
const QOQ = [['“A fazenda foi à ruína; as famílias continuaram nas mesmas casas.”', 2, 'ficaram onde já viviam'], ['“Atravessaram o pântano, onde os cães perdiam o rastro.”', 0, 'escolheram um lugar difícil'], ['“Vendiam farinha e juntaram o preço do sítio.”', 1, 'pagaram pela terra'], ['“Está no testamento do antigo senhor.”', 1, 'receberam em herança'], ['“Ergueram a aldeia no alto, com vigias.”', 0, 'precisavam de defesa'], ['“O dono mudou-se para a capital e não voltou.”', 2, 'seguiram na terra'], ['“Saíram da mina à noite, em grupo.”', 0, 'escaparam do trabalho forçado'], ['“Depois da abolição, ninguém arredou o pé.”', 2, 'permaneceram no lugar']];
const PVC = ['estereótipo', 'tutela', 'território', 'biopirataria'];
const PVQ = [['“O apresentador perguntou à cientista pataxó se ela morava em oca.”', 0, 'uma imagem pronta no lugar da pessoa'], ['“A empresa registrou como sua a receita do unguento da aldeia.”', 3, 'lucrou sem pedir nem repartir'], ['“Não consultamos porque eles não entenderiam.”', 1, 'decidiram no lugar deles'], ['“Nesta pedra a minha avó rezava.”', 2, 'o lugar guarda a história do povo'], ['“Quilombola? Então você joga capoeira!”', 0, 'uma imagem colada em todos'], ['“O órgão alugou a terra deles e guardou o dinheiro.”', 1, 'o tutor administra e abusa'], ['“Voltamos ao rio de onde nos tiraram.”', 2, 'o laço resistiu à expulsão'], ['“O perfume usa o segredo das parteiras, sem citá-las.”', 3, 'esconderam a origem do saber']];
