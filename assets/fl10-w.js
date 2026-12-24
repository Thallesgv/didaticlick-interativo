// FL10 · Filosofias orientais: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414';
const FONT = [
  ['Vejo a panela no fogão.', 0, 'Os olhos bastam.'],
  ['Há cheiro de queimado: esqueceram a panela.', 1, 'O cheiro é percebido; a panela esquecida é uma conclusão.'],
  ['O médico me explicou que é alergia.', 2, 'Confia em quem sabe.'],
  ['O chão está frio.', 0, 'O tato informa.'],
  ['A luz da casa está acesa; deve haver alguém.', 1, 'Parte de um sinal. E pode falhar!'],
  ['Nasci numa terça-feira, diz minha mãe.', 2, 'Você estava lá e não se lembra.'],
  ['Esta manga está doce.', 0, 'A língua informa.'],
  ['Ele chegou molhado; está chovendo lá fora.', 1, 'Do sinal à causa.'],
  ['Li no jornal que houve eleição no Japão.', 2, 'Quase tudo o que sabemos do mundo vem assim.'],
  ['O rio subiu: choveu na serra.', 1, 'Era um exemplo comum nas escolas indianas.']];
const NOBR = [
  ['Dói perder, dói não conseguir.', 0, 'Descreve a insatisfação.'],
  ['Sofro porque queria que nada mudasse.', 1, 'Aponta o apego.'],
  ['É possível viver sem essa sede.', 2, 'Anuncia que há cura.'],
  ['Cuide do que fala, do que faz e de como ganha a vida.', 3, 'São passos do caminho.'],
  ['Até a festa mais bonita traz a tristeza de acabar.', 0, 'Mesmo o bom passa.'],
  ['Quanto mais curtidas tenho, mais preciso delas.', 1, 'A sede cresce quando se bebe.'],
  ['Quem solta a corda para de queimar as mãos.', 2, 'Soltar acaba com a dor.'],
  ['Sente-se e preste atenção na respiração, todo dia.', 3, 'Atenção e concentração fazem parte do caminho.'],
  ['Envelhecer, adoecer, separar-se: ninguém escapa.', 0, 'É o quadro do doente, que somos todos.'],
  ['O problema não é o celular quebrado: é eu achar que ele era eu.', 1, 'O apego à imagem de si.']];
const CONF = [
  ['Ele se curvou para o professor, mas zombava por dentro.', 0, 'Rito sem cuidado é teatro.'],
  ['Ela sentia muito pela viúva, mas entrou no velório falando alto ao celular.', 1, 'Havia cuidado; o modo o escondeu.'],
  ['Chamaram a censura de “curadoria de segurança”.', 2, 'O nome encobre a coisa.'],
  ['Ele odeia que leiam suas mensagens e lê as da namorada.', 3, 'Faz ao outro o que não quer para si.'],
  ['A empresa manda cartão de aniversário automático a quem demitiu ontem.', 0, 'A forma ficou, o cuidado não.'],
  ['O presente era ótimo, mas foi jogado na mesa: “toma aí”.', 1, 'O gesto desmentiu o presente.'],
  ['Chamam de “debate” um programa em que todos gritam.', 2, 'Se ninguém ouve, não é debate.'],
  ['Exige pontualidade e faz todos esperarem.', 3, 'Trocar de lugar teria bastado.'],
  ['O “amigo” só aparece quando precisa de favor.', 2, 'Quem não age como amigo leva um nome que não é o seu.'],
  ['Recita as regras de cor e não percebe que o colega está chorando.', 0, 'Sabe a forma; falta-lhe humanidade.']];
const MEXU = [
  ['Ninguém nasce honesto: aprende-se a ser, com regra e exemplo.', 1, 'O bem é obra.'],
  ['A crueldade é sinal de que pisaram no broto.', 0, 'É o monte do Boi.'],
  ['Qualquer pessoa da rua pode tornar-se sábia.', 2, 'Os dois escreveram isso.'],
  ['Todos têm um coração que não suporta ver o outro sofrer.', 0, 'É a cena do poço.'],
  ['Barro só vira pote na mão do oleiro.', 1, 'A forma vem de fora, do trabalho.'],
  ['Sem estudo e bom convívio, qualquer um se perde.', 2, 'Discordam da natureza, e não do valor de educar.'],
  ['Solto, o desejo de um esbarra no do outro, e vem a briga.', 1, 'Por isso ele quer ritos que deem medida.'],
  ['Não puxe o broto: regue e espere.', 0, 'É a lição do lavrador de Song.'],
  ['Os ritos foram inventados para dar forma ao que nasce sem forma.', 1, 'Ritos são ferramentas humanas.'],
  ['Confúcio foi o nosso grande mestre.', 2, 'Os dois se diziam seus seguidores.']];
const CUID = [
  ['Ajudo primeiro quem é de casa, e com o que sobra ajudo a rua.', 1, 'O cuidado sai em círculos.'],
  ['Uma vida lá longe pesa tanto quanto uma vida aqui.', 2, 'É o cuidado imparcial.'],
  ['Não estrago nem um fio de cabelo meu pelo mundo.', 0, 'É a frase que os adversários lhe atribuíam.'],
  ['Trate os idosos da sua família como merecem, e estenda isso aos dos outros.', 1, 'Começa em casa e se alarga. É de Mêncio.'],
  ['Doarei para onde o dinheiro salvar mais pessoas, sejam quem forem.', 2, 'O parentesco e a distância não contam.'],
  ['Se cada um cuidasse de si, ninguém precisaria de ajuda.', 0, 'E as crianças? E os doentes?'],
  ['Quem trata o pai como um estranho não vai tratar o estranho como pai.', 1, 'É a crítica confuciana a Mozi.'],
  ['O hospital atende por gravidade, e não por sobrenome.', 2, 'Ali queremos imparcialidade.'],
  ['O mundo que se arranje: eu quero paz e saúde.', 0, 'Guardar a própria vida acima de tudo.'],
  ['Se todos vissem o país alheio como o próprio, quem atacaria?', 2, 'É o argumento de Mozi contra a guerra.']];
const WUWE = [
  ['Ele nadou contra a correnteza até se esgotar.', 0, 'Bateu no osso.'],
  ['Ela boiou, deixou a corrente levá-la de lado e saiu na praia.', 1, 'Achou o vão. É o que ensinam os salva-vidas!'],
  ['A louça está na pia há uma semana: deixo a vida fluir.', 2, 'Isso é só largar a faca.'],
  ['O músico, depois de anos de treino, já não pensa nos dedos.', 1, 'Como Ding.'],
  ['Puxou o zíper com raiva até arrancá-lo.', 0, 'O nó pedia calma.'],
  ['Vi a briga e fiquei olhando: não é comigo.', 2, 'Não agir pode ser descuido.'],
  ['Esperou a turma se acalmar e só então falou, baixo.', 1, 'O silêncio fez metade do trabalho.'],
  ['Repetiu a mesma explicação, cada vez mais alto.', 0, 'O volume não abre passagem.'],
  ['Não estudei, porque o que tiver de ser será.', 2, 'Ding treinou três anos antes de fluir.'],
  ['A carpinteira segue o veio da madeira.', 1, 'Trabalha com o que já está ali.']];
const VERB = [
  ['Um cachorro é um animal.', 1, 'Nem todo animal é cachorro.'],
  ['Brasília é a capital do Brasil.', 0, 'A capital do Brasil é Brasília.'],
  ['Cavalo branco é cavalo.', 1, 'Nem todo cavalo é branco. O guarda da fronteira sabia.'],
  ['Uma dúzia são doze unidades.', 0, 'Doze unidades são uma dúzia.'],
  ['Todo quadrado é retângulo.', 1, 'Há retângulos que não são quadrados.'],
  ['O autor de Dom Casmurro é Machado de Assis.', 0, 'Vale nos dois sentidos: é a mesma pessoa.'],
  ['Manu é brasileira.', 1, 'Ela está no grupo; não é o grupo.'],
  ['A Estrela da Manhã é o planeta Vênus.', 0, 'Dois nomes, um só astro.'],
  ['Tomate é fruto.', 1, 'E há muitos outros frutos.'],
  ['Metade de dez é cinco.', 0, 'Cinco é metade de dez.']];
const ORIE = [
  ['Antes de discutir quem atirou, tire a flecha.', 0, 'É a resposta ao monge curioso.'],
  ['Se chamarem roubo de taxa, já não haverá justiça.', 1, 'Corrigir os nomes.'],
  ['Trate a cidade alheia como a sua, e não haverá quem ataque.', 2, 'É o cuidado imparcial.'],
  ['A faca dura quando passa pelo vão.', 3, 'É o cozinheiro Ding.'],
  ['Prefiro ser preso a obedecer a uma lei injusta, e prefiro apanhar a bater.', 4, 'É a satyagraha.'],
  ['Você sofre porque aperta a mão em volta do que passa.', 0, 'O apego é a causa.'],
  ['Pergunte pelas pessoas antes de perguntar pelos cavalos.', 1, 'É a cena do estábulo.'],
  ['Essa festa da corte, quantos pratos de comida custou?', 2, 'Julga pelo uso: faz bem ao povo?'],
  ['Será que acordei, ou comecei a sonhar agora?', 3, 'É a borboleta.'],
  ['Apanho o sal na praia, à luz do dia, e digo o meu nome.', 4, 'Às claras e aceitando a pena.']];

// M1
FW.sal = function (el) {
  cena(el, [{ id: 'o', r: 'Prove', op: ['da beira', 'do meio', 'do fundo'] }, { id: 'n', r: 'sal na água', a: 0, b: 8, v: 4 }, { id: 'h', r: 'horas de espera', a: 0, b: 12, v: 0, u: 'h' }], s => {
    const k = s.h / 12, vis = Math.round(s.n * (1 - k) * 6), y = [62, 104, 146][s.o]; let g = R(0, 0, 360, 190, '#F5F7FC', { r: 8 }) + `<path d="M110 30 h140 l-10 140 h-120z" fill="#DCEBFA" stroke="${nv}" stroke-width="3"/><path d="M113 48 h134 l-8 119 h-118z" fill="#BFE0F5"/>`;
    for (let i = 0; i < vis; i++) g += R(130 + (i * 23) % 98, 160 - Math.floor(i / 12) * 7, 5, 5, '#fff', { s: '#8A94AB' }); g += Ln(270, y - 26, 192, y, ma, 5) + `<ellipse cx="186" cy="${y + 2}" rx="13" ry="7" fill="#fff" stroke="${ma}" stroke-width="3"/>` + T(306, y - 28, ['beira', 'meio', 'fundo'][s.o], { fs: 13 });
    const f = s.n == 0 ? 0 : s.o == 2 ? 1 : k; return { f: [360, 190, g], n: s.n == 0 ? 'Água pura: sem gosto de sal. Aqui não vê <b>e</b> não há. Como saber a diferença? Provando.' : k < 1 && k == 0 ? (s.o == 2 ? 'Salgada, e os grãos ainda se veem.' : 'Ainda sem gosto: o sal está todo no fundo. Dê tempo.') : k < 1 ? `${f > .5 ? 'Salgada.' : 'Um pouco salgada.'} Os grãos estão sumindo. Para onde vão?` : `<b>Salgada</b>. E da beira, do meio e do fundo, igual. Não se vê grão nenhum. “Assim também”, diz o pai, “o que sustenta tudo está aqui, e tu não o vês. <b>Tu és isso.</b>”` }; });
};
// M2
FW.carro = function (el) {
  const N = ['rodas', 'eixo', 'assento', 'varal', 'laterais', 'bandeira']; const off = new Set();
  const go = () => { const n = off.size, h = i => !off.has(i); let g = R(0, 0, 360, 190, '#FFF7E8', { r: 8 }) + Ln(10, 160, 350, 160, '#C9CFDD', 3); if (h(3)) g += Ln(196, 112, 322, 98, ma, 7); if (h(4)) g += `<path d="M96 108 q-2 -50 34 -52 h14 v52z" fill="${lr}"/>`; if (h(2)) g += R(96, 104, 104, 14, nv, { r: 3 }); if (h(1)) g += R(140, 118, 14, 16, '#66708A') + C(147, 126, 9, '#66708A'); if (h(0)) { g += C(147, 126, 34, 'none', ma, 7); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g += Ln(147 + 9 * Math.cos(a), 126 + 9 * Math.sin(a), 147 + 31 * Math.cos(a), 126 + 31 * Math.sin(a), ma, 3); } } if (h(5)) g += Ln(106, 60, 106, 14, nv, 3) + `<polygon points="106,14 146,22 106,34" fill="${vm}"/>`;
    const L = [...off]; L.forEach((i, k) => { g += R(214 + (k % 3) * 46, 128 + Math.floor(k / 3) * 14, 42, 12, '#DDE2EE', { r: 3 }) + T(235 + (k % 3) * 46, 138 + Math.floor(k / 3) * 14, N[i], { fs: 9 }); });
    el.innerHTML = `<div class="fig">${SVG(360, 190, g)}</div><div class="chips">` + N.map((x, i) => `<button type="button" data-i="${i}" class="${off.has(i) ? '' : 'on'}">${x}</button>`).join('') + '</div>' + quadro(n == 0 ? 'Um carro' : n < 6 ? `Peças fora: ${n} de 6` : 'Um monte de peças', n == 0 ? 'Aponte com o dedo: onde está <b>o carro</b>? Tire uma peça.' : n == 1 ? 'Ainda é um carro? Então essa peça <b>não era</b> o carro.' : n < 6 ? 'E agora? Em que peça o nome “carro” foi embora?' : 'Todas as peças estão aqui, e não há carro. Logo, o carro era o <b>arranjo</b>. Nagasena acrescenta: “e eu também”.', n == 6 ? vd : '#C2560C'); el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; off.has(i) ? off.delete(i) : off.add(i); go(); }); }; go();
};
// M3
FW.nomes = function (el) {
  const X = [['reestruturação', 'demissão em massa', 'trezentas pessoas perderam o emprego', 'Quem lê a notícia não procura os demitidos nem pergunta pela indenização.'], ['brincadeira', 'humilhação', 'todo dia riem do mesmo colega, e ele parou de ir à aula', 'Ninguém acha que deva parar: “era só brincadeira”.'], ['conteúdo patrocinado', 'propaganda', 'a influenciadora recebeu para elogiar o creme', 'O seguidor pensa que é a opinião dela.'], ['operação especial', 'guerra', 'tanques atravessaram a fronteira', 'As leis da guerra e as perguntas da imprensa ficam sem lugar.'], ['ajuda em casa', 'trabalho', 'ela cozinha, lava e cuida, todos os dias', 'Quem “ajuda” pode parar quando quiser; quem trabalha tem direito a descanso.']];
  folha(el, [{ id: 'k', r: 'O nome que deram', op: X.map(x => x[0]) }, { id: 'q', r: 'O ministério pergunta', op: ['o que aconteceu?', 'qual é o nome certo?', 'o que o nome errado causava?'] }], s => quadro(['Os fatos', 'O nome certo', 'O estrago'][s.q], `<span style="font-size:17px;color:#0E2354">${[X[s.k][2][0].toUpperCase() + X[s.k][2].slice(1) + '.', `<b>${X[s.k][1][0].toUpperCase() + X[s.k][1].slice(1)}</b>`, X[s.k][3]][s.q]}</span>`, ['#66708A', vd, vm][s.q]) + quadro('Confúcio', ['Primeiro, olhe. Depois, nomeie.', 'Que o nome diga a coisa, mesmo que doa.', '“Se os nomes estão errados, o povo não sabe onde pôr as mãos nem os pés.”'][s.q], '#C2560C'));
};
FW.ovelha = function (el) {
  const Q = ['o pai', 'um irmão', 'um colega', 'o prefeito'], O = ['uma ovelha', 'a merenda da escola', 'dirigir bêbado', 'agrediu alguém'], F = ['cala', 'denuncia', 'convence a reparar'], g = [0, 1, 2, 3];
  folha(el, [{ id: 'q', r: 'Quem fez', op: Q }, { id: 'o', r: 'O que houve', op: ['furtou uma ovelha', 'desviou a merenda da escola', 'dirigiu bêbado', 'agrediu alguém'] }, { id: 'f', r: 'Quem descobriu', op: F }], s => { const fam = s.q < 2, gr = g[s.o];
    return quadro('Confúcio', fam ? (gr == 0 ? ['“A retidão está nisso.” E, em casa, advirta-o com respeito.', '“Na minha terra, a retidão é outra.”', 'É o que um bom filho faria: adverte sem romper.'][s.f] : gr == 1 ? 'O texto fala de uma ovelha. Quanto mais gente é ferida, menos a resposta dele parece bastar.' : 'Seguidores dele escreveram que o filho deve <b>opor-se</b> ao pai que erra gravemente. Calar aqui seria faltar com o pai.') : s.q == 3 ? 'Um governante que age mal perde o <b>nome</b> de governante. Aqui não há laço de família a proteger.' : 'Aqui não há dever de filho. O colega merece um conselho franco; o encobrimento, não.', '#C2560C') + quadro('Quem defende a lei igual', ['E a vítima? O silêncio a deixa sozinha' + (s.q == 3 ? ', e diante de alguém poderoso.' : '.'), 'Certo: a lei só protege o fraco se valer para todos.', gr > 1 ? 'Reparar é bom, mas há perigo para outros: isso não se resolve só em casa.' : 'Bom caminho, se a reparação for completa.'][s.f], az) + quadro('E você?', gr > 1 && s.f == 0 ? 'Há alguém em perigo. A lealdade ainda pesa mais? Procurar um adulto de confiança também é cuidar.' : 'Troque só <b>quem fez</b> e veja se a sua resposta muda. Se mudar, por quê?', vd); });
};
// M4
FW.monte = function (el) {
  cena(el, [{ id: 'm', r: 'machados por dia', a: 0, b: 5, v: 5 }, { id: 'g', r: 'gado no pasto', a: 0, b: 5, v: 4 }, { id: 'n', r: 'noites de descanso', a: 0, b: 6, v: 0 }], s => {
    const v = Math.max(0, Math.min(18, Math.round(3 + s.n * 3.4 - s.m * 1.6 - s.g * 1.3))); let g = R(0, 0, 360, 190, '#EAF1FF', { r: 8 }) + `<path d="M10 178 Q90 50 180 46 Q270 50 350 178z" fill="${v > 9 ? '#7DAE6B' : v > 2 ? '#B7B77A' : '#C9A877'}"/>`; for (let i = 0; i < v; i++) { const u = ((i * 7) % 18 + .5) / 18, x = 46 + u * 268, top = 178 - 126 * (1 - Math.pow((x - 180) / 165, 2)), y = top + 12 + (i % 3) * 18; g += y < 176 ? R(x - 2, y - 10, 4, 12, '#6B4A2B') + C(x, y - 15, 8 + (i % 3), '#2E6B3A') : ''; }
    for (let i = 0; i < s.m; i++) g += Ln(26 + i * 17, 34, 26 + i * 17, 14, ma, 3) + `<path d="M${27 + i * 17} 14 h8 v9 h-8z" fill="#66708A"/>`; for (let i = 0; i < s.g; i++) { const x = 338 - i * 27; g += R(x - 9, 18, 17, 10, '#fff', { r: 4, s: nv }) + C(x - 11, 19, 4, nv) + Ln(x - 5, 28, x - 5, 34, nv, 2) + Ln(x + 4, 28, x + 4, 34, nv, 2); }
    return { f: [360, 190, g], n: v == 0 ? '<b>Pelado.</b> Quem chega agora jura que aqui nunca houve árvore. Mêncio: “Seria essa a natureza do monte?”' : v < 7 ? 'Há brotos, e quase todos são cortados ou comidos no mesmo dia.' : v < 14 ? 'O verde volta. Bastou bater menos do que cresce.' : '<b>Mata fechada.</b> Ninguém a trouxe de fora: a força já estava na terra. Que machados e que gado há na vida de quem ficou duro?' }; });
};
// M5
FW.circulos = function (el) {
  cena(el, [{ id: 'e', r: 'Quem distribui', op: ['Yang Zhu', 'um confuciano', 'Mozi'] }, { id: 'c', r: 'pessoas em casa', a: 1, b: 5, v: 3 }, { id: 'l', r: 'pessoas longe', a: 1, b: 12, v: 6 }], s => {
    const P = 10, viz = 3; let q; if (s.e == 0) q = [P, 0, 0, 0]; else if (s.e == 1) { const w = [4, 4 * s.c, 2 * viz, s.l * .5], z = w.reduce((a, b) => a + b, 0); q = w.map(x => x / z * P); } else { const z = 1 + s.c + viz + s.l; q = [1, s.c, viz, s.l].map(x => x / z * P); }
    const Nn = [1, s.c, viz, s.l], F = [16, 44, 70, 96], L = ['eu', 'casa', 'vizinhos', 'longe'], K = [lr, '#F9B36B', '#FCD9B0', '#FFF1E0']; let g = R(0, 0, 360, 210, '#F5F7FC', { r: 8 }); [3, 2, 1, 0].forEach(i => g += C(106, 106, F[i], K[i], nv, 1)); g += gente(106, 116, nv, .55); [1, 2, 3].forEach(i => { for (let k = 0; k < Nn[i]; k++) { const a = k / Nn[i] * 2 * Math.PI + i * .7, r = (F[i] + F[i - 1]) / 2; g += C(106 + r * Math.cos(a), 106 + r * Math.sin(a), 4.5, nv); } });
    L.forEach((t, i) => { const y = 24 + i * 46, u = q[i] / Nn[i]; g += T(216, y + 4, `${t} (${Nn[i]})`, { a: 'start', fs: 12 }) + R(216, y + 10, 128 * Math.min(1, u / 2.6), 14, lr, { r: 3 }) + T(216, y + 37, `${u.toFixed(1).replace('.', ',')} por pessoa`, { a: 'start', fs: 10.5, c: '#66708A' }); });
    return { f: [360, 210, g], n: ['Fico com os dez. Ninguém reclama <b>de mim</b>, porque ninguém mais comeu. A figura segue o que os adversários contavam dele.', `Os de casa recebem mais; quem está longe, menos, mas não zero. ${s.l > 8 ? 'Repare quanta gente há no último círculo.' : 'E se o distante estiver com mais fome?'}`, `Cada um recebe igual: ${(10 / (1 + s.c + viz + s.l)).toFixed(1).replace('.', ',')}. ${s.l > 8 ? 'Com tanta gente, a parte de casa ficou pequena. Você conseguiria?' : 'O seu irmão pergunta: “Eu conto o mesmo que um estranho?”'}`][s.e] }; });
};
// M6
FW.vazio = function (el) {
  const N = ['pote', 'roda', 'casa', 'agenda da semana'];
  cena(el, [{ id: 'o', r: 'O objeto', op: N }, { id: 'p', r: 'quanto preencher', a: 0, b: 10, v: 0, fmt: v => v * 10 + '%' }], s => { const k = s.p / 10; let g = R(0, 0, 360, 180, '#F5F7FC', { r: 8 });
    if (s.o == 0) g += `<clipPath id="pt"><path d="M136 46 q-34 62 10 114 h68 q44 -52 10 -114z"/></clipPath><path d="M136 46 q-34 62 10 114 h68 q44 -52 10 -114z" fill="#fff"/><g clip-path="url(#pt)">${R(90, 160 - 114 * k, 180, 114 * k + 2, '#B98A5A')}</g><path d="M136 46 q-34 62 10 114 h68 q44 -52 10 -114z" fill="none" stroke="${ma}" stroke-width="7"/>`;
    else if (s.o == 1) { g += C(180, 92, 72, 'none', ma, 9); for (let i = 0; i < 30; i++) { const a = i / 30 * 2 * Math.PI; g += Ln(180 + 18 * Math.cos(a), 92 + 18 * Math.sin(a), 180 + 68 * Math.cos(a), 92 + 68 * Math.sin(a), ma, 1.6); } g += C(180, 92, 18, '#fff', nv, 4) + C(180, 92, 15 * k, '#B98A5A'); }
    else if (s.o == 2) { g += `<polygon points="80,72 180,18 280,72" fill="${lr}"/>` + R(96, 72, 168, 92, '#fff', { s: nv, w: 4 }); for (let i = 0; i < s.p * 3; i++) g += R(101 + (i % 10) * 16, 145 - Math.floor(i / 10) * 27, 14, 14 + (i % 2) * 8, ['#B98A5A', az, '#8A94AB'][i % 3], { r: 2 }); }
    else for (let i = 0; i < 40; i++) g += R(36 + (i % 8) * 37, 16 + Math.floor(i / 8) * 31, 33, 27, (i * 7) % 40 < s.p * 4 ? lr : '#fff', { r: 3, s: '#C9CFDD' });
    const D = [['Cabe água, arroz, flor.', 'Cabe um pouco.', 'Um bloco de barro em forma de pote. Não serve para nada.'], ['O eixo entra, e o carro anda.', 'O eixo entra apertado e não gira.', 'Sem o buraco, não há onde pôr o eixo: são trinta raios parados.'], ['Cabe gente.', 'Anda-se de lado.', 'Tudo guardado e ninguém dentro.'], ['Cabe o imprevisto, o amigo, o tédio que inventa.', 'Se algo atrasar, tudo atrasa.', 'Produtividade máxima. Onde você entra?']]; return { f: [360, 180, g], n: D[s.o][k < .4 ? 0 : k < .9 ? 1 : 2] + (k == 0 ? ' O que serve é o <b>vazio</b>.' : '') }; });
};
FW.ding = function (el) {
  cena(el, [{ id: 'f', r: 'força', a: 1, b: 10, v: 8 }, { id: 'x', r: 'lugar do corte', a: 0, b: 20, v: 6 }], s => { const J = [4, 10, 16], d = Math.min(...J.map(j => Math.abs(j - s.x))), osso = d > 0, X = 30 + s.x * 15; let g = R(0, 0, 360, 180, '#FFF7E8', { r: 8 }) + R(20, 92, 320, 62, '#E9A3A3', { r: 20 }); [[24, 82], [98, 172], [188, 262], [278, 336]].forEach(([a, z]) => g += R(a, 108, z - a, 28, '#fff', { r: 13, s: '#8A94AB', w: 2 })); const anos = osso ? Math.max(.1, 1.4 - s.f * .13) : Math.max(2, 21 - s.f * 2), y = osso ? 104 : 146;
    g += `<path d="M${X - 9} 24 h18 v${y - 44} l-9 20 l-9 -20z" fill="#C9CFDD" stroke="${nv}" stroke-width="2"/>` + R(X - 6, 4, 12, 22, ma, { r: 3 }); if (osso) for (let i = 0; i < s.f; i++) { const a = -Math.PI * (.12 + .76 * i / Math.max(1, s.f - 1)); g += Ln(X + 13 * Math.cos(a), 106 + 9 * Math.sin(a), X + 25 * Math.cos(a), 106 + 20 * Math.sin(a), vm, 2); }
    return { f: [360, 180, g], n: osso ? `<b>Osso!</b> ${s.f > 6 ? 'Quanto mais força, mais a faca lasca.' : 'De leve, dói menos, mas não corta.'} Neste ritmo, ela dura uns ${anos < 1 ? Math.round(anos * 12) + ' meses' : 'poucos meses mais que um ano'}. Mude o <b>lugar</b>, não a força.` : `<b>Aqui há um vão.</b> A faca passa. ${s.f > 5 ? 'E para que tanta força?' : `Assim ela dura ${Math.round(anos)} anos${s.f == 1 ? ', como a de Ding' : ''}.`}` }; });
};
// M7
FW.cavalo = function (el) {
  const K = ['#fff', '#fff', '#2A2A33', '#8A5A2B', '#8A5A2B', '#B9B9C2'];
  cena(el, [{ id: 'p', r: 'O pedido', op: ['um cavalo', 'um cavalo branco', 'um cavalo preto', 'algo branco'] }, { id: 'e', r: 'O “é” quer dizer', op: ['é igual a', 'está entre os'] }], s => { const ok = i => s.p == 0 || (s.p == 1 && i < 2) || (s.p == 2 && i == 2) || (s.p == 3 && i < 2); let g = R(0, 0, 360, 190, '#EAF3E6', { r: 8 }); K.forEach((c, i) => { const x = 62 + (i % 3) * 118, y = 62 + Math.floor(i / 3) * 86; g += (ok(i) ? R(x - 50, y - 44, 102, 76, '#FFE3C6', { r: 10, s: lr, w: 3 }) : '') + `<g opacity="${ok(i) ? 1 : .35}"><path d="M${x - 26} ${y + 24} v-26 q0 -12 14 -12 h18 l12 -18 l5 -6 l3 6 l12 9 l-3 7 l-10 -2 l-7 16 v26 h-6 v-18 h-28 v18z" fill="${c}" stroke="${nv}" stroke-width="1.8" stroke-linejoin="round"/>` + Ln(x - 26, y - 2, x - 35, y + 12, nv, 3) + '</g>'; }); const n = K.filter((_, i) => ok(i)).length; const nome = ['cavalo', 'cavalo branco', 'cavalo preto', 'coisa branca'][s.p];
    return { f: [360, 190, g], n: `Servem <b>${n}</b> de 6. ` + (s.p == 0 ? 'O pedido não diz a cor: todos servem. Agora peça um branco.' : s.e == 0 ? `${s.p == 3 ? '“Coisa branca” é igual a “cavalo”? Não' : `“${nome[0].toUpperCase() + nome.slice(1)}” é <b>igual</b> a “cavalo”? Não: apanham grupos diferentes`}. Aqui Gongsun Long tem razão.` : s.p == 3 ? 'Neste estábulo, as coisas brancas <b>estão entre</b> os cavalos. Lá fora há nuvem, leite, papel.' : `O ${nome} <b>está entre</b> os cavalos? Claro. E é disso que o guarda da fronteira falava.`) }; });
};
FW.elefante = function (el) {
  const P = [['cabeça', 'jarro', 284, 62, 34], ['orelha', 'peneira', 236, 72, 30], ['presa', 'arado', 300, 104, 18], ['tromba', 'cabo de arado', 326, 118, 26], ['corpo', 'celeiro', 158, 82, 56], ['pata', 'poste', 120, 146, 24], ['ponta do rabo', 'vassoura', 54, 122, 18]]; const on = new Set();
  const go = () => { const n = on.size, tudo = n == 7; let e = `<ellipse cx="164" cy="84" rx="92" ry="52" fill="#9AA3B5"/>` + R(96, 108, 32, 62, '#9AA3B5', { r: 8 }) + R(206, 108, 32, 62, '#9AA3B5', { r: 8 }) + C(274, 68, 38, '#9AA3B5') + `<path d="M300 78 q34 18 24 74 q-1 10 -13 8 q8 -44 -20 -52z" fill="#9AA3B5"/><path d="M288 98 q14 14 30 8" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><ellipse cx="238" cy="74" rx="24" ry="32" fill="#7F899E"/>` + C(286, 58, 4, nv) + `<path d="M74 76 q-22 14 -20 42" fill="none" stroke="#9AA3B5" stroke-width="5"/>` + `<path d="M47 116 h13 l4 16 h-20z" fill="#66708A"/>`;
    const g = `<defs><clipPath id="ce">${P.map((p, i) => on.has(i) ? `<circle cx="${p[2]}" cy="${p[3]}" r="${p[4]}"/>` : '').join('')}</clipPath></defs>` + R(0, 0, 360, 184, tudo ? '#EAF3E6' : '#0E1B40', { r: 8 }) + (tudo ? e : `<g clip-path="url(#ce)">${R(0, 0, 360, 184, '#EAF3E6')}${e}</g>`);
    el.innerHTML = `<div class="fig">${SVG(360, 184, g)}</div><p style="margin:8px 0 4px"><b>Toque em</b></p><div class="chips">` + P.map((p, i) => `<button type="button" data-i="${i}" class="${on.has(i) ? 'on' : ''}">${p[0]}</button>`).join('') + '</div>' + quadro(tudo ? 'O elefante' : `Mãos: ${n} de 7`, n == 0 ? 'Tudo escuro. Toque numa parte.' : n == 1 ? `“Senhor, o elefante é como um <b>${P[[...on][0]][1]}</b>.” Você juraria?` : n < 7 ? `Um diz “${P[[...on][0]][1]}”, outro diz “${P[[...on][n - 1]][1]}”. Podem brigar ou perguntar: <b>que animal explicaria os dois?</b>` : 'Ninguém mentiu. Agora a pergunta incômoda: na vida, quem acende a luz e mostra o elefante inteiro?', tudo ? vd : '#C2560C'); el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); go(); }); }; go();
};
// M8
FW.marcha = function (el) {
  folha(el, [{ id: 'a', r: 'A ação', op: ['às claras, avisando antes', 'às escondidas'] }, { id: 'r', r: 'Quem corre o risco', op: ['quem protesta', 'a polícia', 'quem não tem nada com isso'] }, { id: 'p', r: 'Diante da prisão', op: ['aceita', 'foge', 'reage com pedras'] }, { id: 'l', r: 'O alvo', op: ['uma lei injusta', 'uma regra de que não gosto'] }], s => { const f = []; if (s.a) f.push('às escondidas, parece vantagem pessoal'); if (s.r) f.push(s.r == 1 ? 'o corpo ferido é o do outro' : 'paga quem não escolheu'); if (s.p) f.push(s.p == 1 ? 'fugir tira o peso do gesto' : 'a pedra dá razão a quem prende'); if (s.l) f.push('não gostar não é o mesmo que ser injusto'); const n = f.length; let g = R(0, 0, 360, 110, '#FFF1D6', { r: 8 }) + `<path d="M0 84 q45 -10 90 0 t90 0 t90 0 t90 0 v26 h-360z" fill="#9CC8EE"/>`; const m = [12, 7, 4, 2, 1][n]; for (let i = 0; i < m; i++) g += gente(36 + i * 26, 82, i ? nv : lr, 1.05); return `<div class="fig">${SVG(360, 110, g)}</div>` + quadro(n == 0 ? 'Firmeza na verdade' : 'Gandhi hesitaria', n == 0 ? 'Às claras, com o próprio corpo, contra uma lei injusta e sem ferir. Quem vê de fora tem de se perguntar: <b>quem está errado?</b>' : f[0][0].toUpperCase() + f.join('; ').slice(1) + '.', n ? vm : vd) + quadro('Outra voz', ['Um crítico: “E se o governo não tiver vergonha nenhuma? A não violência conta com um público que se importe.”', 'Pode ser até uma ação corajosa. Só não é a de Gandhi. O que ela ganha e o que perde?', 'Quanto mais falhas, menos gente caminha junto. Conserte uma e veja.'][Math.min(2, n)], az); });
};
FW.tigela = function (el) {
  cena(el, [{ id: 'k', r: 'O conserto', op: ['nenhum', 'cola invisível', 'grampos', 'laca e ouro'] }, { id: 'q', r: 'rachaduras', a: 0, b: 5, v: 3 }], s => { const Rz = [[[180, 60], [172, 92], [190, 118], [178, 160]], [[120, 78], [146, 98], [172, 92]], [[242, 74], [214, 104], [190, 118]], [[146, 98], [140, 136]], [[214, 104], [226, 134]]], c = ['#0E2354', '#D3DCE8', '#0E2354', '#D9A21B'][s.k], w = [3, 1.4, 1.6, 5][s.k]; let g = R(0, 0, 360, 190, '#F5F1EA', { r: 8 }) + `<path d="M90 60 h180 q-6 102 -66 102 h-48 q-60 0 -66 -102z" fill="#AFC3CF" stroke="${nv}" stroke-width="3"/><ellipse cx="180" cy="60" rx="90" ry="15" fill="#8FA7B5" stroke="${nv}" stroke-width="3"/>` + R(148, 160, 64, 10, '#8FA7B5', { s: nv, w: 2 }); for (let i = 0; i < s.q; i++) { g += Pt(Rz[i].map(([x, y]) => [x, y + 8]), c, w); if (s.k == 2) for (let j = 0; j < Rz[i].length - 1; j++) { const x = (Rz[i][j][0] + Rz[i][j + 1][0]) / 2, y = (Rz[i][j][1] + Rz[i][j + 1][1]) / 2 + 8; g += Ln(x - 8, y - 3, x + 8, y + 3, '#66708A', 5); } } return { f: [360, 190, g], n: s.q == 0 ? 'Inteira. Bonita e sem nada para contar.' : ['Quebrada. Jogar fora é rápido.', 'Quase não se vê. Você avisaria a quem vai usá-la?', 'Segura bem. Conta-se que grampos assim pareceram feios a um xogum; outro relato diz que foram admirados.', `${s.q > 3 ? 'Mais ouro que barro: cada queda virou desenho.' : 'A linha dourada diz: “aqui quebrou, e alguém cuidou”.'} Serve para tudo? Há coisas que é melhor <b>não quebrar</b>.`][s.k] }; });
};
