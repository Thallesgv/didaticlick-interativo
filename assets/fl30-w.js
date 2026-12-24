// FL30 · Filosofia no Brasil: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414', rx = '#7A5AA8';
const FBRA = [
  ['Ela nasceu no Recife. Logo, a filosofia dela é brasileira.', 0, 'E se ela tiver vivido e pensado sempre em Paris?'],
  ['É filosofia brasileira porque fala do sertão.', 1, 'Um estrangeiro também pode falar do sertão.'],
  ['Respondeu a Kant, em português, e um japonês respondeu a ele.', 2, 'Entrou na conversa de todos.'],
  ['O avô dele era daqui.', 0, 'Sangue não escreve livro.'],
  ['Só vale se tratar do nosso folclore.', 1, 'Assim, ninguém aqui poderia estudar lógica.'],
  ['Os lógicos do mundo usam o que se criou em Curitiba.', 2, 'Um problema de todos, com resposta daqui.'],
  ['No passaporte está escrito: brasileiro.', 0, 'Conta o documento, e não a ideia.'],
  ['O livro é sobre o jeitinho.', 1, 'Olha o tema.'],
  ['Discorda de um alemão e é discutida na Índia.', 2, 'O que vale é a conversa.'],
  ['Mudou-se para cá aos vinte anos; não conta.', 0, 'Usa o nascimento para excluir.']];
const VAID = [
  ['Doou um brinquedo e publicou seis fotos da doação.', 0, 'A plateia entrou no presente.'],
  ['Refez o desenho até ficar como queria, e guardou na gaveta.', 1, 'Ninguém viu, e ela ficou contente.'],
  ['Só estuda quando há prêmio com nome na parede.', 0, 'Sem parede, sem estudo.'],
  ['Pediu respeito quando riram do seu sotaque.', 1, 'Defender-se não é vaidade.'],
  ['Contou três vezes que não gosta de se gabar.', 0, 'A modéstia também sobe ao palco.'],
  ['Corrigiu o próprio erro diante de todos.', 1, 'Perdeu pontos com a plateia e ganhou com a verdade.'],
  ['Comprou o livro difícil para deixá-lo na mesa da sala.', 0, 'Livro de enfeite.'],
  ['Treina de madrugada porque gosta de nadar bem.', 1, 'O valor está no nado.'],
  ['Ajudou e ficou bravo porque ninguém agradeceu.', 0, 'Estava esperando o pagamento.'],
  ['Recusou o elogio que era do colega.', 1, 'Prefere o justo ao aplauso.']];
const NISI = [
  ['Pôs em português, trocou exemplos e avisou na capa que mudou.', 1, 'Mudou às claras.'],
  ['Copiou três páginas e assinou como suas.', 2, 'Escondeu a origem.'],
  ['Verteu frase por frase, com notas nas palavras difíceis.', 0, 'Procurou seguir o original.'],
  ['“Inspirado na peça de Shakespeare”, diz o cartaz. A história se passa em Natal.', 1, 'Outra obra, com a origem à vista.'],
  ['Passou o texto do colega num programa que troca palavras e entregou.', 2, 'Trocar palavras não troca o autor.'],
  ['A legenda do filme diz o que o ator disse.', 0, 'Tenta ser fiel, dentro do espaço.'],
  ['O samba usa a melodia antiga, cita o compositor e muda a letra.', 1, 'Conversa com o original.'],
  ['Traduziu o manual do remédio.', 0, 'Aqui, inventar seria perigoso.'],
  ['“Ideia minha”, disse, e era da aluna.', 2, 'Também se plagia ideia falada.'],
  ['Recontou a fábula no morro e escreveu: “a partir de Esopo”.', 1, 'Recriou e deu o crédito.']];
const ESTA = [
  ['No alto da serra, a água ferve com menos calor. Medimos e achamos a regra.', 2, 'Observa e procura a lei.'],
  ['Trovejou porque os deuses brigaram.', 0, 'Explica por vontades sobrenaturais.'],
  ['O ópio dá sono porque tem uma “virtude dormitiva”.', 1, 'Troca a pergunta por um nome abstrato.'],
  ['A seca é castigo.', 0, 'Alguém, no alto, quis assim.'],
  ['A Natureza tem horror ao vazio.', 1, 'Uma ideia abstrata que “quer” coisas.'],
  ['Onde a vacina chegou, os casos caíram. Eis a tabela.', 2, 'Fatos e relações.'],
  ['A colheita foi boa: a deusa ficou contente.', 0, 'Uma vontade explica.'],
  ['A pedra cai porque deseja o seu lugar.', 1, 'Uma essência escondida na pedra.'],
  ['Com o dobro do peso, a mola esticou o dobro.', 2, 'Uma lei que dá para testar.'],
  ['A Força Vital move os corpos vivos.', 1, 'Um nome com letra maiúscula, sem medida.']];
const ANTR = [
  ['Juntou guitarra elétrica e baião e fez uma música que não havia.', 2, 'Engoliu os dois e virou outra coisa.'],
  ['Cantou igualzinho ao cantor inglês, até na roupa.', 0, 'Imitou.'],
  ['Proibiu qualquer palavra estrangeira.', 1, 'Fechou a boca.'],
  ['Pôs neve de algodão na árvore de Natal, em pleno verão.', 0, 'Repetiu sem perguntar.'],
  ['Fez pizza com o queijo e a carne-seca daqui.', 2, 'Receita digerida.'],
  ['“Se veio de fora, não presta.”', 1, 'Julga pela origem.'],
  ['Leu Hamlet e escreveu: Tupi, or not tupi.', 2, 'A piada devorou a frase mais famosa do teatro.'],
  ['Usou o modelo do livro americano sem trocar os exemplos.', 0, 'Nem mastigou.'],
  ['O futebol chegou inglês. E ganhou drible.', 2, 'O jogo mudou de corpo.'],
  ['“Aqui só entra o que é puro.”', 1, 'Puro desde quando?']];
const CONT = [
  ['Está chovendo e não está chovendo, aqui, agora e no mesmo sentido.', 0, 'Afirma e nega a mesma coisa.'],
  ['Chove no Recife e não chove em Olinda.', 1, 'São lugares diferentes.'],
  ['Ele é alto para a turma e baixo para o basquete.', 1, 'Mudou a comparação.'],
  ['A ficha diz que o paciente é alérgico. Outra ficha diz que não é.', 0, 'Uma das duas erra, e ainda não sei qual.'],
  ['Eu era tímida e não sou mais.', 1, 'São tempos diferentes.'],
  ['A testemunha disse que o carro era azul e que não era azul.', 0, 'Mesmo carro, mesma hora.'],
  ['Amo e odeio esta cidade: amo o mar e odeio o trânsito.', 1, 'São aspectos diferentes.'],
  ['O artigo 2 permite; o artigo 9 proíbe o mesmo ato.', 0, 'Leis também se contradizem.'],
  ['O copo está meio cheio e meio vazio.', 1, 'Diz a mesma coisa de dois modos.'],
  ['Esta conta dá 5 e não dá 5.', 0, 'Alguém errou.']];
const FREI = [
  ['Copiem em silêncio. Amanhã eu cobro igual.', 1, 'Deposita hoje e saca amanhã.'],
  ['Quem aqui já construiu um muro? Conte como se acha o prumo.', 0, 'Parte do que a pessoa sabe.'],
  ['Não pergunte: está no livro.', 1, 'Fecha a conversa.'],
  ['Eu achava que era assim. A sua pergunta me fez rever.', 0, 'O professor também aprende.'],
  ['Vocês são folhas em branco.', 1, 'Ninguém chega vazio.'],
  ['Por que esta conta de luz subiu? Vamos lê-la juntos.', 0, 'Lê a palavra e o mundo.'],
  ['Repitam: Eva viu a uva. Quem é Eva? Não importa.', 1, 'Palavras sem mundo.'],
  ['Eu trago o mapa; vocês me mostram o que mudou no bairro.', 0, 'Os dois lados trazem algo.'],
  ['Aqui, quem fala sou eu.', 1, 'Só um lado tem voz.'],
  ['Vamos discordar e procurar quem tem o melhor motivo.', 0, 'Diálogo não é concordar sempre.']];
const FILB = [
  ['Publicou a caridade e ficou contando os aplausos.', 1, 'Matias Aires sorriria.'],
  ['Misturou k-pop com piseiro.', 0, 'Oswald pediria bis.'],
  ['“Decore. Entender fica para depois.”', 2, 'Depósito em conta alheia.'],
  ['Dois exames discordam, e o médico continua a tratar com cuidado.', 3, 'Há contradição, e nem tudo vale.'],
  ['Só foi ao museu para tirar a foto na porta.', 1, 'Quem visitou foi a câmera.'],
  ['O professor fala; quarenta alunos copiam; ninguém pergunta.', 2, 'Paulo Freire perguntaria.'],
  ['Pegou a receita italiana e pôs cupuaçu.', 0, 'Mastigou e criou.'],
  ['Achou dois dados opostos no sistema e não jogou fora o sistema.', 3, 'Isolou o conflito e seguiu.'],
  ['Disse que é a pessoa mais humilde que conhece.', 1, 'A vaidade de não ter vaidade.'],
  ['Leu o filósofo alemão, discordou e fez outra coisa com ele.', 0, 'Ler é devorar.']];

// M1
FW.solo = function (el) {
  const N = ['livros', 'escola', 'leitores', 'tempo'];
  cena(el, [{ id: 'l', r: 'livros', a: 0, b: 3, v: 0 }, { id: 'e', r: 'escolas', a: 0, b: 3, v: 0 }, { id: 'p', r: 'leitores', a: 0, b: 3, v: 0 }, { id: 'h', r: 'tempo livre', a: 0, b: 3, v: 1 }], s => { const V = [s.l, s.e, s.p, s.h], m = Math.min(...V), t = V.reduce((a, b) => a + b, 0), H = 14 + t * 5 + m * 18; let g = R(0, 0, 360, 210, '#DDEFF7', { r: 8 }) + R(0, 168, 360, 42, '#8A5A33') + C(312, 36, 18, '#F7C948') + `<path d="M180 168 v${-H}" stroke="${ma}" stroke-width="${5 + m * 3}"/>`; const n = 1 + t; for (let i = 0; i < n; i++) { const y = 168 - H * (.35 + .65 * (i + 1) / n), d = i % 2 ? 1 : -1; g += `<path d="M180 ${y} q${d * 16} -14 ${d * (20 + m * 7)} -2 q${-d * 10} 12 ${-d * (20 + m * 7)} 2z" fill="${vd}" stroke="${nv}" stroke-width="1"/>`; } if (m >= 2) g += [[-30, 40], [32, 60], [0, 14]].map(p => C(180 + p[0], 168 - H + p[1], 8, lr, nv, 1.5)).join(''); const f = N[V.indexOf(m)]; return { f: [360, 210, g], n: m == 0 ? `Há semente, e falta <b>${f}</b>. Não culpe a semente.` : m == 1 ? `Cresce, com esforço. O que mais trava agora: <b>${f}</b>.` : 'Deu fruto! Talento há em todo lugar. O chão é que se distribui mal.' }; });
};
FW.criterio = function (el) {
  const P = ['Nasceu em Recife, viveu e escreveu em Paris, sobre Paris', 'Nasceu em Praga, viveu 30 anos em São Paulo, escreveu em português', 'Nasceu e viveu em Curitiba, escreveu sobre lógica pura'], M = [[1, 0, 0], [0, 1, 1], [1, 0, 1]];
  folha(el, [{ id: 'p', r: 'A pessoa', op: ['a do Recife', 'o de Praga', 'o de Curitiba'] }, { id: 'c', r: 'O seu critério', op: ['nasceu aqui', 'fala do Brasil', 'pensou aqui'] }], s => { const ok = M[s.p][s.c]; return quadro('Quem é', P[s.p] + '.', az) + quadro(ok ? 'Entra na lista' : 'Fica de fora', ok ? 'Por este critério, é filosofia brasileira.' : 'Por este critério, não é.', ok ? vd : vm) + quadro('Repare', ['Troque o critério e veja a mesma pessoa mudar de lado.', 'Parece com Vilém Flusser, que chegou fugindo do nazismo. Você o deixaria de fora?', 'Se só vale falar do Brasil, a lógica usada no mundo inteiro não conta. Faz sentido?'][s.p], '#66708A'); });
};
// M2
FW.plateia = function (el) {
  cena(el, [{ id: 'p', r: 'plateia', a: 0, b: 6, v: 4 }, { id: 'a', r: 'A boa ação', op: ['doar sangue', 'ajudar o vizinho', 'recolher lixo'] }], s => { const A = ['Doei sangue!', 'Carreguei as compras!', 'Limpei a praia!'][s.a]; let g = R(0, 0, 360, 200, s.p ? '#FFF1DC' : '#E3E7F1', { r: 8 }) + R(110, 134, 140, 14, ma) + gente(180, 132, rx, 2) + (s.p ? `<path d="M150 0 L60 134 h240 L210 0z" fill="#F7C948" opacity="${.08 + s.p * .06}"/>` + `<ellipse cx="256" cy="52" rx="${76}" ry="19" fill="#fff" stroke="${nv}" stroke-width="2"/>` + T(256, 57, A, { fs: 13 }) : ''); for (let i = 0; i < s.p; i++) g += gente(60 + i * 48, 196, az, 1.15) + T(60 + i * 48 + 14, 166, '♥', { fs: 15, c: vm }); return { f: [360, 200, g], n: s.p == 0 ? 'Ninguém está olhando. Você ainda faria? Se <b>sim</b>, a ação é sua. Se não, era da plateia.' : s.p < 4 ? 'Alguns aplausos. Quanto deles entrou na sua decisão?' : 'Casa cheia. O bem foi feito, e isso conta. Mas quem moveu a mão: a <b>bondade</b> ou os corações?' }; });
};
FW.camadas = function (el) {
  const L = [['Estudei muito para a prova.', 'Um fato.'], ['...e quero que saibam.', 'A vaidade comum. Fácil de ver.'], ['...mas finjo que nem liguei.', 'A vaidade disfarçada de modéstia.'], ['...e me orgulho de ser modesta.', 'A vaidade de não ter vaidade.'], ['...e escrevo um livro contra a vaidade.', 'Matias Aires admitiu, no próprio livro, que ele também não escapava.']], K = ['#FDE3C4', '#F9C48C', '#F7A654', '#F7821F', '#C85F0A'];
  cena(el, [{ id: 'n', r: 'camada', a: 1, b: 5, v: 1 }], s => { let g = R(0, 0, 360, 200, '#EEF1F8', { r: 8 }); for (let i = 4; i >= 0; i--) if (i >= s.n - 1) g += `<ellipse cx="180" cy="104" rx="${26 + i * 17}" ry="${24 + i * 14}" fill="${K[4 - i]}" stroke="${nv}" stroke-width="2"/>`; g += T(180, 109, s.n == 5 ? 'e agora?' : '?', { fs: s.n == 5 ? 11 : 24 }) + `<path d="M180 ${80 - (5 - s.n) * 14} q-4 -10 6 -16" fill="none" stroke="${vd}" stroke-width="5"/>`; return { f: [360, 200, g], n: `“${L[s.n - 1][0]}”<br>${L[s.n - 1][1]}` }; });
};
// M3
FW.curriculo = function (el) {
  const A = ['costura', 'bordado', 'boas maneiras', 'ler um pouco'], B = ['latim', 'francês e italiano', 'história', 'geografia', 'ciências', 'costura também'];
  cena(el, [{ id: 'e', r: 'Escola para meninas', op: ['a de costume', 'o Colégio Augusto'] }], s => { const L = s.e ? B : A; let g = R(0, 0, 360, 200, s.e ? '#FFF1DC' : '#E3E7F1', { r: 8 }) + R(20, 18, 320, 34, nv, { r: 4 }) + T(180, 41, s.e ? 'Rio de Janeiro, 1838' : 'o comum na época', { fs: 15, c: '#fff' }); L.forEach((x, i) => { g += R(24 + (i % 2) * 160, 66 + Math.floor(i / 2) * 42, 150, 32, '#fff', { s: s.e ? lr : '#66708A', w: 2.5, r: 5 }) + T(99 + (i % 2) * 160, 87 + Math.floor(i / 2) * 42, x, { fs: 13 }); }); return { f: [360, 200, g], n: s.e ? 'Os jornais zombaram: para que latim, se vão casar? A escola durou cerca de <b>17 anos</b>. Hoje, a zombaria é que parece engraçada.' : 'Prepara para uma só vida possível. Quem não aprende a <b>escolher</b> acha que não havia escolha.' }; });
};
FW.corrente = function (el) {
  const N = [['1673', 'Poulain', 'Na França, François Poulain de La Barre escreve que a mente não tem sexo.'], ['1739', '“Sophia”', 'Na Inglaterra, alguém que assina Sophia aproveita Poulain, com trechos inteiros.'], ['1832', 'Nísia', 'No Recife, Nísia, com 22 anos, publica em português. Diz na capa que traduz Wollstonecraft.'], ['1996', 'a pesquisa', 'Uma historiadora compara os textos: o original era o de Sophia, e não o de Wollstonecraft.']];
  cena(el, [{ id: 'n', r: 'elo', a: 1, b: 4, v: 1 }], s => { let g = R(0, 0, 360, 170, '#F6F0E2', { r: 8 }); N.forEach((x, i) => { const X = 50 + i * 87, on = i < s.n; if (i) g += Ln(X - 58, 76, X - 28, 76, on ? lr : '#C9CCD3', 5); g += R(X - 28, 44, 56, 64, on ? '#fff' : '#E6E0D0', { s: on ? nv : '#C9CCD3', w: 2.5, r: 4 }) + (on ? T(X, 72, x[0], { fs: 14 }) + Ln(X - 16, 84, X + 16, 84, '#A9B4D0', 2) + Ln(X - 16, 92, X + 10, 92, '#A9B4D0', 2) + T(X, 134, x[1], { fs: 13, c: i == s.n - 1 ? lr : nv }) : ''); }); return { f: [360, 170, g], n: N[s.n - 1][2] + (s.n == 4 ? ' A coragem de publicar aquilo aqui, em 1832, continua sendo <b>dela</b>.' : '') }; });
};
// M4
FW.estados = function (el) {
  const F = ['o raio', 'a doença', 'a seca'], R3 = [['Um deus zangado o lançou.', 'Há uma Força do Fogo no ar.', 'É descarga elétrica. Pusemos um para-raios, e funcionou.'], ['Foi castigo.', 'Os humores perderam a Harmonia.', 'Há um micróbio na água. Fervemos, e os casos caíram.'], ['Os céus se fecharam por nossa culpa.', 'A Natureza quer descansar.', 'O oceano esquentou e mudou os ventos. Dá para prever em parte.']];
  folha(el, [{ id: 'f', r: 'O que explicar', op: F }, { id: 'e', r: 'O estado', op: ['teológico', 'metafísico', 'positivo'] }], s => quadro('Explicação', R3[s.f][s.e], [rx, az, vd][s.e]) + quadro('Quem age aqui', ['Uma <b>vontade</b> sobrenatural.', 'Uma <b>ideia</b> abstrata com letra maiúscula.', 'Uma <b>relação</b> entre fatos, que se pode medir.'][s.e], '#66708A') + (s.e == 2 ? quadro('Uma pergunta para Comte', 'E a pergunta “<b>por que</b> isto me aconteceu?”: some ou só fica sem resposta?', lr) : ''));
};
FW.lema = function (el) {
  cena(el, [{ id: 'm', r: 'Que palavras ficam', op: ['as da bandeira', 'as três de Comte', 'só amor', 'só ordem'] }], s => { const t = ['ORDEM E PROGRESSO', 'AMOR, ORDEM E PROGRESSO', 'AMOR', 'ORDEM'][s.m]; let g = R(0, 0, 360, 220, '#149954') + `<path d="M180 14 L340 110 L180 206 L20 110z" fill="#FFCB00"/>` + C(180, 110, 62, '#1F3C88') + `<path id="lm" d="M119 104 q61 -26 122 20" fill="none" stroke="#fff" stroke-width="16"/>` + `<text font-size="${s.m == 1 ? 7.6 : 9.6}" font-weight="700" fill="#149954" font-family="Poppins,sans-serif"><textPath href="#lm" startOffset="50%" text-anchor="middle"><tspan dy="3">${t}</tspan></textPath></text>`; return { f: [360, 220, g], n: ['O lema de 1889. Desenho de Teixeira Mendes, discípulo de Comte.', 'Comte escreveu: o <b>amor</b> por princípio, a ordem por base e o progresso por fim. O primeiro ficou no caminho.', 'Bonito. E quem recolhe o lixo na segunda-feira?', 'Sem amor e sem progresso, a ordem serve a <b>quem</b>?'][s.m] + '<br><small>Bandeira simplificada, sem as estrelas.</small>' }; });
};
// M5
FW.devora = function (el) {
  const A = ['guitarra elétrica', 'futebol inglês', 'Hamlet'], O = [['Uma banda igual à inglesa, com sotaque.', '“Fora, guitarra!” Em 1967, houve até passeata.', 'Guitarra com berimbau e baião: nasce a Tropicália.'], ['Chuta longo e corre, como no manual.', '“Coisa de inglês.” E ninguém joga.', 'O drible, o balanço, a folha-seca.'], ['A peça, em inglês, para vinte pessoas.', '“Só autor nosso.” E perdemos Shakespeare.', '<i>Tupi, or not tupi, that is the question.</i>']];
  folha(el, [{ id: 'a', r: 'O que chegou de fora', op: A }, { id: 'o', r: 'O que fazer', op: ['copiar', 'recusar', 'devorar'] }], s => quadro(['Copiou', 'Recusou', 'Devorou'][s.o], O[s.a][s.o], [az, vm, vd][s.o]) + quadro('Repare', ['O original continua melhor. Você ficou com a <b>sombra</b> dele.', 'Ficou “puro” e com fome.', 'Não é mais de fora nem é só daqui. É <b>novo</b>.'][s.o], '#66708A'));
};
FW.abapo = function (el) {
  cena(el, [{ id: 'p', r: 'pé', a: 1, b: 6, v: 2 }, { id: 'c', r: 'cabeça', a: 1, b: 6, v: 5 }], s => { const p = s.p, c = s.c; let g = R(0, 0, 360, 220, '#A9D8EE', { r: 8 }) + R(0, 186, 360, 34, '#7DB56A') + C(268, 60, 22, '#F7B500') + `<path d="M306 186 q-4 -60 0 -92 M306 130 h-20 v-24 M306 146 h20 v-30" fill="none" stroke="${vd}" stroke-width="13" stroke-linecap="round"/>`; const hx = 150, hy = 92 - c * 3; g += `<path d="M150 ${hy + 10} q-34 30 -28 94 h54 q8 -50 -26 -94z" fill="#E9A15F" stroke="${nv}" stroke-width="2"/>` + `<path d="M126 190 h${52 + p * 14} q8 -${10 + p * 5} -${20 + p * 3} -${12 + p * 5} h-${22 + p * 6} q-14 4 -10 ${12 + p * 5}z" fill="#E9A15F" stroke="${nv}" stroke-width="2.500"/>` + `<path d="M146 ${hy + 24} q-40 20 -30 76" fill="none" stroke="#E9A15F" stroke-width="14" stroke-linecap="round"/>` + C(hx, hy, 6 + c * 4, '#E9A15F', nv, 2.5) + C(hx + 2 + c, hy - 1, 2, nv); return { f: [360, 220, g], n: (p >= 5 && c <= 2 ? 'Agora sim, perto da ideia de Tarsila: pé <b>enorme</b> na terra, cabeça mínima no céu. ' : p == c ? 'Meio a meio. Agora aumente o pé. ' : p > c ? 'Mais chão do que cabeça. ' : 'Muita cabeça e pouco chão. É o retrato de quem só repete o que leu? ') + 'O que muda quando se pensa com os <b>pés</b>?<br><small>Desenho livre, inspirado na ideia do Abaporu.</small>' }; });
};
// M6
FW.explode = function (el) {
  const P = ['1. A porta está aberta.', '2. A porta não está aberta.', '3. De 1: a porta está aberta ou a Lua é de queijo.', '4. De 2 e 3: a Lua é de queijo!'];
  cena(el, [{ id: 'n', r: 'passo', a: 1, b: 4, v: 1 }, { id: 'l', r: 'A lógica', op: ['clássica', 'paraconsistente'] }], s => { let g = R(0, 0, 360, 200, '#EEF1F8', { r: 8 }); for (let i = 0; i < s.n; i++) { const X = i == 3 && s.l; g += R(14, 14 + i * 44, 332, 34, X ? '#F3D9DC' : i == 3 ? '#FFD9B0' : '#fff', { s: X ? vm : nv, w: 2, r: 5 }) + T(24, 36 + i * 44, P[i], { fs: i == 2 ? 12.500 : 14, a: 'start', c: X ? '#9AA0B0' : nv }) + (X ? Ln(20, 180 - 17, 340, 163, vm, 3) : ''); } return { f: [360, 200, g], n: s.n < 3 ? (s.n == 1 ? 'Um registro diz isto.' : 'Outro registro diz o contrário. Temos uma <b>contradição</b>.') : s.n == 3 ? 'Se uma parte é verdadeira, o “ou” inteiro é verdadeiro. Até aqui, tudo bem.' : s.l ? 'O passo 4 é <b>barrado</b>. O passo 2 já não basta para descartar o passo 1. A contradição fica no canto dela.' : 'Como a porta não está aberta, sobra a Lua de queijo. De uma contradição, saiu uma bobagem. E sairia <b>qualquer</b> uma.' }; });
};
FW.fichas = function (el) {
  folha(el, [{ id: 'l', r: 'O sistema do hospital usa', op: ['lógica clássica', 'paraconsistente'] }, { id: 'q', r: 'Você pergunta', op: ['é alérgica?', 'tipo sanguíneo?', 'dar o remédio?'] }], s => quadro('Ficha 1', 'Sophia: alérgica ao remédio. Sangue O.', az) + quadro('Ficha 2', 'Sophia: <b>não</b> alérgica ao remédio. Sangue O.', rx) + quadro('Resposta', s.l ? ['Há <b>conflito</b> nas fichas. Confirme.', 'Sangue O. O conflito não toca nisso.', 'Espere: o dado sobre a alergia está em conflito.'][s.q] : ['Sim. E também não.', 'Sangue O. E A. E B. E azul: de uma contradição, tudo se deduz.', 'Dê. Não dê. Dê em dobro.'][s.q], s.l ? vd : vm) + '<p style="margin:6px 0"><small>Exemplo simplificado. Na vida real, sistemas têm outras travas.</small></p>');
};
// M7
FW.silabas = function (el) {
  const A = ['la', 'lu', 'lo', 'ja', 'ta'], B = ['ta', 'ja', 'to', 'te', 'tu'], D = { lata: 'Quanto custa a lata de leite?', late: 'O cachorro late à noite.', luta: 'Quem luta, e por quê?', luto: 'Uma dor que pede companhia.', lute: 'Um conselho ou uma ordem?', loja: 'Quem é o dono? Quem trabalha?', lote: 'De quem é a terra?', loto: 'Quem ganha nesse jogo?', jato: 'Rápido como um jato.', tatu: 'O bicho e o buraco.', tato: 'Ler com os dedos.' };
  cena(el, [{ id: 'x', r: '1ª sílaba', op: A }, { id: 'y', r: '2ª sílaba', op: B }], s => { const w = A[s.x] + B[s.y], d = D[w]; let g = R(0, 0, 360, 190, '#F6EBD3', { r: 8 }) + T(180, 28, 'TIJOLO', { fs: 20, c: lr }) + ['ta te ti to tu', 'ja je ji jo ju', 'la le li lo lu'].map((x, i) => T(62 + i * 118, 54, x, { fs: 13 })).join('') + [0, 1].map(i => R(70 + i * 112, 80, 106, 66, '#C4623A', { s: '#7A3418', w: 4, r: 4 }) + T(123 + i * 112, 124, (i ? B[s.y] : A[s.x]).toUpperCase(), { fs: 32, c: '#fff' })).join('') + T(180, 174, d ? w.toUpperCase() + '!' : '...', { fs: 17, c: d ? vd : '#66708A' }); return { f: [360, 190, g], n: d ? `Você formou <b>${w}</b>. ${d} A conversa começa na palavra e chega ao mundo.` : 'Esta não é uma palavra que eu conheça. Troque uma sílaba. De um tijolo saem muitas.' }; });
};
FW.banco = function (el) {
  cena(el, [{ id: 'm', r: 'A aula', op: ['bancária', 'em diálogo'] }, { id: 'p', r: 'perguntas', a: 0, b: 4, v: 1 }], s => { let g = R(0, 0, 360, 200, s.m ? '#EAF5E6' : '#E3E7F1', { r: 8 }); if (!s.m) { g += gente(60, 130, nv, 2.6); for (let i = 0; i < 4; i++) { const x = 160 + i * 52; g += R(x - 18, 110, 36, 44, '#E58FA5', { s: nv, w: 2, r: 8 }) + R(x - 9, 116, 18, 4, nv) + C(x, 90, 6, '#F7C948', ma, 2) + `<path d="M80 74 q${(x - 80) / 2} -60 ${x - 80} 6" fill="none" stroke="${lr}" stroke-width="2.500"/>`; } g += T(238, 178, 'cofrinhos', { fs: 14 }); } else { const Q = [0, 1, 2, 3, 4].map(i => [180 + 112 * Math.cos(i * 1.2566 - 1.57), 112 + 62 * Math.sin(i * 1.2566 - 1.57)]); for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) if ((i + j) % 5 <= s.p) g += Ln(Q[i][0], Q[i][1], Q[j][0], Q[j][1], lr, 2); Q.forEach((q, i) => g += gente(q[0], q[1] + 22, i ? az : nv, 1.7)); } return { f: [360, 200, g], n: s.m ? (s.p == 0 ? 'A roda está pronta e calada. Falta a primeira pergunta.' : 'Cada pergunta liga duas pessoas. A professora sabe mais do assunto, e <b>também</b> aprende.') : (s.p ? `${s.p} ${s.p == 1 ? 'mão levantada' : 'mãos levantadas'}: “depois, estamos atrasados”. O depósito continua.` : 'Um deposita, os outros guardam. Na prova, faz-se o <b>saque</b>.') }; });
};
// M8
FW.materia = function (el) {
  const E = [[1572, 'dentro', 'Jesuítas abrem um curso de filosofia na Bahia. Para poucos.'], [1971, 'fora', 'Na ditadura, uma lei tira a filosofia do ensino médio.'], [1982, 'talvez', 'Ela pode voltar, se a escola quiser.'], [2008, 'dentro', 'Uma lei a torna obrigatória no ensino médio.'], [2017, 'talvez', 'Uma reforma troca a disciplina por “estudos e práticas”.'], [2024, 'dentro', 'Uma nova lei volta a citá-la entre as disciplinas obrigatórias.']];
  cena(el, [{ id: 'n', r: 'data', a: 0, b: 5, v: 0, fmt: v => '' + E[v][0] }], s => { const e = E[s.n], k = e[1]; let g = R(0, 0, 360, 190, '#EEF1F8', { r: 8 }) + R(150, 40, 180, 120, '#FFF1DC', { s: nv, w: 3 }) + `<path d="M140 42 L240 8 L340 42z" fill="${lr}" stroke="${nv}" stroke-width="3"/>` + T(240, 34, 'ESCOLA', { fs: 13 }) + R(214, 96, 52, 64, k == 'fora' ? nv : '#fff', { s: nv, w: 3 }) + gente(k == 'dentro' ? 240 : k == 'fora' ? 50 : 130, 158, rx, 2) + T(k == 'dentro' ? 240 : k == 'fora' ? 58 : 88, k == 'dentro' ? 86 : 100, 'filosofia', { fs: 13, c: rx }) + R(0, 160, 360, 30, '#8FB66B'); return { f: [360, 190, g], n: `<b>${e[0]}.</b> ${e[2]}` + (s.n == 5 ? ' Por que ela entra e sai tanto? Quem se incomoda com perguntas?' : '') }; });
};
FW.fila = function (el) {
  folha(el, [{ id: 'q', r: 'Alguém fura a fila e diz', op: ['sabe quem eu sou?', 'dá um jeitinho?', 'desculpe, é urgente'] }, { id: 'r', r: 'A resposta', op: ['ceder', 'devolver a pergunta'] }], s => quadro('Ele diz', ['“Você sabe com quem está falando?”', '“É rapidinho, dá um jeitinho para mim?”', '“Minha filha está passando mal. Posso passar?”'][s.q], az) + quadro('Você', [['Desculpe, doutor. Pode passar.', 'E quem o senhor pensa que é? Aqui, todos temos <b>senha</b>.'], ['Está bem, só desta vez.', 'Jeitinho para todos ou só para você?'], ['Claro, passe!', 'O que ela tem? Venha, chamo alguém.']][s.q][s.r], s.q == 2 || s.r ? vd : vm) + quadro('Repare', ['Quem diz isso quer trocar a <b>lei</b>, igual para todos, pelo <b>nome</b>, que é só dele.', 'O jeitinho pode ser gentileza ou privilégio. Teste: se todos fizessem, a fila andaria?', 'Aqui, a exceção tem um <b>motivo</b> que qualquer um aceitaria para qualquer um. Isso é justiça, e não favor.'][s.q], '#66708A'));
};
