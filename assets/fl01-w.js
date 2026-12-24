// FL01 · O que é a Filosofia: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const PFIL = [
  { a: 'uma foto', o: ['Quantas curtidas teve a foto?', 'O valor de uma foto depende das curtidas?', 'Em que horário há mais curtidas?', 'Quem curtiu a foto?'], r: 1, e: 'Ela pergunta o que dá valor a algo. As outras se resolvem consultando ou contando.' },
  { a: 'o sono', o: ['O que são os sonhos no cérebro?', 'Quantas horas você dormiu?', 'Como sei que não estou sonhando agora?', 'Qual travesseiro é mais gostoso?'], r: 2, e: 'Nenhuma medida resolve: qualquer teste também poderia ser sonhado.' },
  { a: 'as leis', o: ['O que torna uma lei justa?', 'Quantas leis há no país?', 'Quem assinou esta lei?', 'A lei diminuiu os acidentes?'], r: 0, e: 'Pede o conceito de justiça. As outras pedem dados.' },
  { a: 'o tempo', o: ['Que horas são em Lisboa?', 'Quanto dura um eclipse?', 'Domingo é o melhor dia?', 'O passado ainda existe de algum modo?'], r: 3, e: 'Pergunta pelo ser do tempo, e não por uma duração.' },
  { a: 'os animais', o: ['Quantos dentes tem um cão?', 'Temos deveres para com os animais?', 'Os golfinhos dormem?', 'Gato é mais fofo que cachorro?'], r: 1, e: 'Saber o que o animal sente ajuda, mas o dever pede razões.' },
  { a: 'a música', o: ['Que música toca mais no rádio?', 'Quantas notas há numa oitava?', 'O barulho da chuva pode ser música?', 'Você gosta de samba?'], r: 2, e: 'Para responder, é preciso dizer o que é música.' },
  { a: 'a amizade', o: ['Quem é amigo por interesse é amigo?', 'Quantos amigos você tem?', 'Amigos vivem mais?', 'Onde vocês se conheceram?'], r: 0, e: 'Pergunta pelo que faz de alguém um amigo.' },
  { a: 'os computadores', o: ['Quanta memória ele tem?', 'Qual é o mais vendido?', 'Que marca você prefere?', 'Um computador pode querer algo?'], r: 3, e: 'Antes é preciso dizer o que é querer.' },
  { a: 'a verdade', o: ['Quem mentiu ontem?', 'O que faz uma frase ser verdadeira?', 'O detector de mentiras funciona?', 'Quantas pessoas mentem?'], r: 1, e: 'Pede o conceito de verdade. O detector é questão para testes.' }];
const MITO = [
  ['O raio cai porque nuvens carregadas se descarregam.', 1, 'A causa é natural e pode ser testada.'],
  ['O inverno existe porque Deméter chora a ausência da filha.', 0, 'O frio vem do sentimento de uma deusa.'],
  ['A terra seca racha porque perde a água que a mantinha unida.', 1, 'Causa natural, que se pode observar no barro.'],
  ['O fogo chegou aos homens porque Prometeu o roubou dos deuses.', 0, 'Uma narrativa sobre a ação de um titã.'],
  ['O arco-íris é a luz do Sol nas nuvens.', 1, 'Xenófanes já dizia algo próximo: a que chamam Íris também é nuvem.'],
  ['O arco-íris é a deusa Íris levando uma mensagem.', 0, 'Quem age é uma deusa mensageira.'],
  ['O mar fica agitado quando o vento sopra forte.', 1, 'Uma causa da natureza e uma regra: mais vento, mais onda.'],
  ['O mar se agita porque Poseidon está irado.', 0, 'A causa é a vontade de um deus.'],
  ['A Lua brilha porque recebe a luz do Sol.', 1, 'Explicação discutida desde a Grécia antiga, com razões: as fases, os eclipses.'],
  ['O eco é a voz de uma ninfa que só pode repetir o que ouve.', 0, 'É a história de Eco, contada pelos poetas.']];
const DITO = [
  ['O princípio não pode ser um dos opostos, senão já teria destruído os outros', 1, 'Por isso Anaximandro propõe o ilimitado.'],
  ['Tudo vem da água: veja como as sementes e o alimento são úmidos', 0, 'Tales escolheu a água; a razão é a que Aristóteles imagina para ele.'],
  ['Aperte o ar e ele vira vento, nuvem, água, terra e pedra', 2, 'Anaxímenes explica as mudanças pelo denso e pelo ralo.'],
  ['Não sou sábio, sou amigo da sabedoria', 3, 'É o que a tradição atribui a Pitágoras.'],
  ['O ilimitado é a origem de tudo o que existe', 1, 'Ápeiron é a palavra de Anaximandro.'],
  ['Quando a minha sombra tiver o meu tamanho, medirei a pirâmide', 0, 'A história é contada sobre Tales.'],
  ['Como a nossa alma, que é ar, nos mantém unidos, o sopro envolve o mundo inteiro', 2, 'Anaxímenes compara a respiração e o mundo.'],
  ['A vida é como os jogos: os melhores vêm só para olhar', 3, 'A comparação é atribuída a Pitágoras.'],
  ['Aluguei as prensas de azeite antes da colheita', 0, 'Aristóteles conta essa história sobre Tales.']];
const SABE = [
  ['Fernando acreditou que o portão estava aberto porque viu gente passar por ele naquele instante. E estava.', 0, 'Acreditava, era verdade e tinha uma ótima razão.'],
  ['Nikolas disse “vai dar cara” e deu cara.', 1, 'Era verdade, mas ele não tinha razão nenhuma.'],
  ['Pelo calendário da escola, Ângela pensou que hoje haveria aula. A aula foi cancelada há cinco minutos, e ela não soube.', 2, 'Boa razão, mas a crença era falsa.'],
  ['Luís Otávio viu a nota 9 no boletim, e era 9 mesmo, mas acha que é engano do sistema.', 3, 'Está certo e há boa razão, mas ele não acredita.'],
  ['Maria Antônia somou 17 + 25, conferiu duas vezes e disse 42.', 0, 'Crença verdadeira, apoiada num cálculo conferido.'],
  ['O horóscopo disse “boa notícia hoje”. Miguel acreditou, e a notícia veio.', 1, 'O acerto não tem ligação com o horóscopo.'],
  ['Durante séculos, na Europa, só se viram cisnes brancos, e todos pensavam que não havia de outra cor. Há cisnes pretos na Austrália.', 2, 'Havia boas razões, mas a crença era falsa.'],
  ['Todos os exames mostram que Sophia sarou, e ela sarou, mas ela não se convence.', 3, 'Falta a crença dela.'],
  ['Gustavo chutou a letra C na prova. Era C.', 1, 'Palpite certo: na próxima, pode errar.'],
  ['Samuel leu o termômetro, que funciona bem: 38 graus. Ele acreditou, e era isso.', 0, 'As três condições se cumprem.']];
const ARGU = [
  ['Todo gato tem bigode. Meu tio tem bigode. Logo, meu tio é um gato.', 2, 'Dá para escapar: outros seres também têm bigode.'],
  ['Todo mamífero respira. O morcego é mamífero. Logo, o morcego respira.', 0, 'Ligação firme e premissas verdadeiras.'],
  ['Todo peixe voa. O atum é peixe. Logo, o atum voa.', 1, 'Se fosse verdade que todo peixe voa, o atum voaria. Mas a premissa é falsa.'],
  ['Se chove, a rua molha. A rua está molhada. Logo, choveu.', 2, 'Alguém pode ter lavado a rua.'],
  ['Se um número termina em 0, ele é par. 70 termina em 0. Logo, 70 é par.', 0, 'Ligação firme, premissas verdadeiras.'],
  ['Todas as capitais ficam no litoral. Brasília é capital. Logo, Brasília fica no litoral.', 1, 'A ligação é firme, mas a primeira premissa é falsa.'],
  ['Alguns brasileiros são músicos. Ana é brasileira. Logo, Ana é música.', 2, '“Alguns” não garante a Ana.'],
  ['Nenhum réptil tem penas. A cobra é réptil. Logo, a cobra não tem penas.', 0, 'Ligação firme, premissas verdadeiras.'],
  ['Todo quadrado tem três lados. Esta figura é um quadrado. Logo, tem três lados.', 1, 'Firme, mas quadrados têm quatro lados.'],
  ['Atletas treinam muito. Nicole treina muito. Logo, Nicole é atleta.', 2, 'Quem toca violino também treina muito.']];
const CONTRA = [
  { a: 'Ave é um animal que voa.', o: ['o avião', 'o pinguim', 'o gavião', 'a pena'], r: 1, e: 'O pinguim é ave e não voa.' },
  { a: 'Toda pessoa que chora está triste.', o: ['quem ri à toa', 'quem perdeu o ônibus', 'quem chora ao cortar cebola', 'quem está triste e não chora'], r: 2, e: 'Chora sem estar triste. Quem está triste e não chora não derruba a frase, que fala de quem chora.' },
  { a: 'Tudo o que a lei permite é certo.', o: ['a escravidão, que já foi legal', 'o roubo', 'votar', 'atravessar na faixa'], r: 0, e: 'Era permitida e era errada.' },
  { a: 'Quem é rico é feliz.', o: ['um pobre feliz', 'um pobre triste', 'um rico alegre', 'um rico muito triste'], r: 3, e: 'É rico e não é feliz. O pobre feliz não derruba a frase, que só fala dos ricos.' },
  { a: 'Todo número primo é ímpar.', o: ['9', '2', '7', '4'], r: 1, e: '2 é primo e é par.' },
  { a: 'Mãe é quem gerou o filho.', o: ['uma tia distante', 'uma mulher sem filhos', 'uma mãe adotiva', 'uma mulher grávida'], r: 2, e: 'É mãe e não gerou: a definição ficou estreita.' },
  { a: 'Coragem é não ter medo.', o: ['quem salva alguém tremendo de medo', 'quem foge', 'quem dorme bem', 'quem não vê o perigo e se diverte'], r: 0, e: 'Tem medo e age assim mesmo: é coragem com medo.' },
  { a: 'Só é verdade o que se pode ver.', o: ['uma miragem', 'uma pedra', 'um filme', 'o ar que respiramos'], r: 3, e: 'Não se vê, e existe.' },
  { a: 'Jogo é uma disputa em que alguém vence.', o: ['uma final de futebol', 'uma partida de xadrez', 'jogar bola sozinho contra a parede', 'uma corrida'], r: 2, e: 'É jogo, e ninguém vence. O exemplo é famoso: vem do filósofo Wittgenstein.' }];
const AREA = [
  ['Uma lei injusta deve ser obedecida?', ['metafísica', 'epistemologia', 'política', 'estética'], 2, 'Pergunta pelos limites da lei e do poder. Também toca a ética.'],
  ['Uma pedra na praia pode ser bela sem ninguém para vê-la?', ['lógica', 'estética', 'política', 'ética'], 1, 'Pergunta onde está o belo.'],
  ['O que faz de mim a mesma pessoa que eu era aos cinco anos?', ['metafísica', 'política', 'estética', 'lógica'], 0, 'Pergunta pela identidade, como no navio de Teseu.'],
  ['Os olhos nos mostram o mundo como ele é?', ['ética', 'política', 'estética', 'epistemologia'], 3, 'Pergunta se podemos confiar nos sentidos.'],
  ['Se todo A é B, então todo B é A?', ['lógica', 'ética', 'metafísica', 'estética'], 0, 'Pergunta pela ligação. E a resposta é não.'],
  ['Devo contar que meu amigo colou na prova?', ['estética', 'lógica', 'ética', 'metafísica'], 2, 'Pergunta como agir.'],
  ['Quem deve decidir o orçamento da cidade?', ['epistemologia', 'política', 'metafísica', 'estética'], 1, 'Pergunta quem tem o poder de decidir sobre o que é de todos.'],
  ['O que distingue ciência de superstição?', ['epistemologia', 'estética', 'política', 'ética'], 0, 'Pergunta pelo que conta como conhecimento.'],
  ['Existe algo que nunca muda?', ['ética', 'metafísica', 'política', 'lógica'], 1, 'É a pergunta dos primeiros filósofos.']];
const PASSO = [
  ['“Escola não devia ter nota. Mas, sem nota, como o aluno saberia onde melhorar?” Em que passo está a segunda frase?', 3, 'Ela aponta uma dificuldade para a primeira.'],
  ['“Por que todo mundo usa uniforme? Nunca tinha pensado nisso.”', 0, 'O costume voltou a parecer estranho.'],
  ['“Quando digo liberdade, quero dizer poder escolher sem ser ameaçado.”', 1, 'Explica o sentido de uma palavra.'],
  ['“O parque deve ficar aberto à noite, porque muita gente só tem esse horário.”', 2, 'Há uma conclusão apoiada numa premissa.'],
  ['“Você tem razão sobre as crianças pequenas. Então mudo: a regra vale só para maiores de doze.”', 4, 'A posição foi corrigida depois da crítica.'],
  ['“E quem mora longe e chega atrasado por causa do ônibus? A sua regra pune essa pessoa.”', 3, 'É um caso que a regra não previa: uma objeção.'],
  ['“Antes de tudo: o que chamamos de trabalho? Cuidar da casa conta?”', 1, 'Pede o sentido da palavra.'],
  ['“Que estranho: pagamos mais por água engarrafada do que pela água da torneira.”', 0, 'O que era comum virou pergunta.'],
  ['“Devemos ler os antigos, já que muitos problemas deles ainda são os nossos.”', 2, '“Já que” anuncia a premissa.'],
  ['“Mantenho a ideia, mas agora acrescento uma exceção para emergências.”', 4, 'Revisar também é acrescentar.']];

// M1: escada dos porquês
FW.escada = function (el) {
  const K = [
    ['Estudar para a prova', ['Para tirar nota boa.', 'Para passar e poder escolher uma profissão.', 'Para ter uma vida boa.'], 'O que é uma vida boa?'],
    ['Comprar um tênis de marca', ['Porque ele é bonito e todos usam.', 'Porque quero que me aceitem.', 'Porque ser aceito parece dizer que eu valho alguma coisa.'], 'O meu valor depende do olhar dos outros?'],
    ['Devolver o troco errado', ['Porque o dinheiro não é meu.', 'Porque ficar com ele prejudicaria o caixa.', 'Porque não se deve prejudicar ninguém, mesmo que ninguém descubra.'], 'Por que ser justo quando ninguém está vendo?'],
    ['Dar parabéns', ['Porque é o dia em que a pessoa nasceu.', 'Porque é bom que ela exista.', 'Porque existir parece melhor do que não existir.'], 'Existir é melhor do que não existir? Por quê?'],
    ['Olhar as horas', ['Para não me atrasar.', 'Porque o tempo não volta.', 'Porque só o agora está ao meu alcance.'], 'O que é o tempo, se o passado já foi e o futuro ainda não é?']];
  let n = 0;
  cena(el, [{ id: 'k', r: 'Cena', op: K.map(k => k[0]), on: () => n = 0 }, { id: 'p', bt: 'Por quê?', on: () => { if (n < 4) n++; } }, { id: 'd', bt: 'Descer', c: 'alt', on: () => { if (n) n--; } }], s => {
    const k = K[s.k]; let g = '';
    for (let i = 0; i < 5; i++) g += R(14 + i * 66, 150 - i * 28, 66, 30 + i * 28, i == 4 ? '#FFD9B5' : i % 2 ? '#DCE6FB' : '#EEF3FF', { s: '#0E2354' }) + T(47 + i * 66, 170 - i * 28, i == 4 ? '?' : i + 1, { fs: 15, c: i == 4 ? '#C2560C' : '#2457D6' });
    return { f: [358, 188, g + gente(47 + n * 66, 150 - n * 28, '#F7821F', 1)], n: `<b>${k[0]}.</b> ` + k[1].slice(0, n).map(x => `<br>Por quê? ${x}`).join('') + (n == 4 ? `<br><b style="color:#C2560C">${k[2]}</b><br>Chegamos: nenhum dado responde isso sozinho.` : '<br><i>Toque em “Por quê?” para subir.</i>') };
  });
};
// M2: três lentes
FW.lentes = function (el) {
  const F = ['Trovão', 'Terremoto', 'Arco-íris', 'Origem da vida'], X = [
    ['Zeus, irado, lança o seu raio.', 'Para Anaximandro, o vento preso na nuvem a rasga ao sair: daí o estrondo.', 'O raio aquece o ar tão depressa que ele se expande e produz o som.'],
    ['Poseidon golpeia a terra com o tridente.', 'Tales teria dito que a terra flutua na água e balança com ela. Anaxímenes falava em terra que racha ao secar ou encharcar.', 'Placas da crosta se movem, prendem-se e soltam-se de repente.'],
    ['É Íris, a mensageira dos deuses, que passa.', 'Xenófanes: a que chamam Íris também é nuvem, que se vê roxa, vermelha e verde.', 'As gotas de chuva desviam e refletem a luz do Sol, separando as cores.'],
    ['Prometeu modela os seres humanos com barro.', 'Anaximandro: os primeiros animais nasceram no úmido, e o ser humano veio de seres parecidos com peixes, pois o bebê não sobreviveria sozinho.', 'As espécies mudam e se separam ao longo de milhões de anos: é a evolução.']];
  folha(el, [{ id: 'f', r: 'Fenômeno', op: F }, { id: 'l', r: 'Lente', op: ['mito', 'primeiros filósofos', 'ciência de hoje'] }], s => quadro(F[s.f], X[s.f][s.l], ['#8A6414', '#C2560C', '#15803D'][s.l]) + quadro('Repare', ['Quem causa é <b>alguém</b>, com vontade e história. A narrativa dá sentido ao que assusta.', 'A causa é <b>natural</b>, e há uma razão que se pode discutir. Pode estar errada, e estar aberta à crítica é o passo novo.', 'A causa é natural <b>e testada</b> com medidas. Esse hábito de corrigir começou no debate da lente do meio.'][s.l]));
};
FW.deuses = function (el) {
  const Q = [['cavalo', '#A9743A'], ['boi', '#6B4A2B'], ['leão', '#E0A030'], ['etíope', '#5B3A21'], ['trácio', '#F2C7A5'], ['robô', '#9AA8C7']];
  cena(el, [{ id: 'k', r: 'Quem segura o pincel', op: Q.map(q => q[0]) }], s => {
    const [n, c] = Q[s.k], N = '#0E2354'; const cara = (x, y, z) => { const e = (a, b, r, f) => C(x + a * z, y + b * z, r * z, f, N, 1.2); let g = '';
      if (s.k == 0) g = `<path d="M${x - 12 * z} ${y - 22 * z} l${3 * z} ${-14 * z} l${7 * z} ${10 * z} M${x + 12 * z} ${y - 22 * z} l${-3 * z} ${-14 * z} l${-7 * z} ${10 * z}" fill="${c}" stroke="${N}" stroke-width="1.5"/>` + `<ellipse cx="${x}" cy="${y + 4 * z}" rx="${15 * z}" ry="${30 * z}" fill="${c}" stroke="${N}"/>` + e(-5, 26, 2, N) + e(5, 26, 2, N);
      if (s.k == 1) g = `<path d="M${x - 16 * z} ${y - 12 * z} q${-16 * z} ${-6 * z} ${-12 * z} ${-22 * z} M${x + 16 * z} ${y - 12 * z} q${16 * z} ${-6 * z} ${12 * z} ${-22 * z}" fill="none" stroke="${N}" stroke-width="${4 * z}"/>` + e(0, 0, 22, c) + `<ellipse cx="${x}" cy="${y + 14 * z}" rx="${15 * z}" ry="${10 * z}" fill="#E8C9A8" stroke="${N}"/>` + e(-5, 14, 2, N) + e(5, 14, 2, N);
      if (s.k == 2) g = e(0, 0, 31, '#B4661E') + e(0, 2, 21, c) + e(0, 9, 3, N);
      if (s.k == 3 || s.k == 4) g = e(0, -6, 25, s.k == 3 ? '#1F1710' : '#C4501B') + `<ellipse cx="${x}" cy="${y + 2 * z}" rx="${18 * z}" ry="${23 * z}" fill="${c}" stroke="${N}"/><path d="M${x - 6 * z} ${y + 15 * z} q${6 * z} ${5 * z} ${12 * z} 0" fill="none" stroke="${N}" stroke-width="2"/>`;
      if (s.k == 5) g = R(x - 20 * z, y - 20 * z, 40 * z, 40 * z, c, { r: 5, s: N }) + Ln(x, y - 20 * z, x, y - 30 * z, N, 2) + e(0, -32, 3, '#F7821F') + R(x - 10 * z, y + 8 * z, 20 * z, 5 * z, N);
      return g + e(-7, -2, 4, '#fff') + e(7, -2, 4, '#fff') + e(-7, -2, 2, s.k == 4 ? '#2457D6' : N) + e(7, -2, 2, s.k == 4 ? '#2457D6' : N); };
    return { f: [360, 170, T(80, 18, 'quem desenha', { fs: 12, c: '#6B7280' }) + cara(80, 92, 1.1) + Ln(126, 96, 166, 80, '#8B5A2B', 4) + R(180, 24, 150, 136, '#FFFDF6', { s: '#8A6414', w: 5 }) + C(255, 92, 54, '#FFF1B8') + cara(255, 92, 1.25) + T(255, 18, 'o deus desenhado', { fs: 12, c: '#6B7280' })], n: s.k < 3 ? `“Se os cavalos, os bois e os leões tivessem mãos”, diz Xenófanes, desenhariam deuses com o próprio corpo. O deus do ${n} é um ${n}.` : s.k == 5 ? 'E se uma máquina desenhasse deuses? Desenharia o que aprendeu com as imagens feitas por nós. A pergunta de Xenófanes continua viva.' : `Os ${n}s, observa Xenófanes, descrevem os deuses com a aparência do próprio povo. Ele conclui que o retrato diz mais sobre <b>quem pinta</b>.` };
  });
};
// M3
FW.arche = function (el) {
  const P = ['água (Tales)', 'ilimitado (Anaximandro)', 'ar (Anaxímenes)'], F = ['gelo e vapor', 'fogo', 'seres vivos', 'pedra'], X = [
    [['A água endurece no frio e some no ar com o calor. Uma coisa só, três aparências!', 'Aqui ela vai muito bem.'], ['O fogo teria de sair da água...', 'Mas a água apaga o fogo. Foi essa a objeção de Anaximandro.'], ['Sementes são úmidas, e sem água tudo morre.', 'Ser <b>necessária</b> à vida é o mesmo que ser <b>aquilo de que</b> a vida é feita?'], ['A terra seria água que assentou, como o lodo no fundo do rio.', 'Falta explicar como o mole vira duro.']],
    [['Do ilimitado separam-se o quente e o frio; daí vêm o vapor e o gelo.', 'Ninguém viu o ilimitado. Como sabemos dele? Só pelo raciocínio.'], ['O quente separa-se do ilimitado e forma uma capa de fogo em torno do ar.', 'Resolve a dificuldade da água.'], ['Os primeiros viventes nasceram no úmido, aquecido pelo Sol.', 'Uma ideia ousada, sem prova na época.'], ['O frio e o seco reúnem-se no centro: é a terra.', 'Mas por que os opostos se separam?']],
    [['O ar esfria e se adensa: vira nuvem, água, gelo. Aquecido, volta a ser ralo.', 'Agora há um <b>mecanismo</b>: denso e ralo.'], ['O ar muito ralo vira fogo.', 'Resolve o fogo sem recorrer ao que ninguém percebe.'], ['Viver é respirar. A alma é sopro.', 'E as plantas? E os peixes?'], ['Ar muito, muito denso.', 'Será que apertar o ar basta para fazer uma pedra?']]];
  folha(el, [{ id: 'p', r: 'Princípio', op: P }, { id: 'f', r: 'O que explicar', op: F, v: 1 }], s => quadro('A explicação', X[s.p][s.f][0], '#2457D6') + quadro('A pedra no caminho', X[s.p][s.f][1], '#C2560C'));
};
FW.sombra = function (el) {
  cena(el, [{ id: 'a', r: 'Sol', a: 25, b: 70, v: 30, fmt: v => v + '°' }], s => {
    const H = 78, h = 26, k = 1 / Math.tan(s.a * Math.PI / 180), y = 150, cx = 84, ok = s.a == 45, px = 268, S1 = H * k, S2 = h * k, c = '#F7821F', sx = cx + 120, sol = [cx + 40 - 150 * Math.cos(s.a * Math.PI / 180) * .55, y - 30 - 130 * Math.sin(s.a * Math.PI / 180)];
    let g = Ln(4, y, 356, y, '#B08D57', 3) + `<path d="M${cx - 66} ${y} L${cx} ${y - H} L${cx + 66} ${y}z" fill="#F3DFB3" stroke="#8A6414" stroke-width="2"/>` + Ln(cx, y - H, cx, y, '#8A6414', 1.5, '4 3') + Ln(cx, y, cx + S1, y, '#0E2354', 6) + Ln(cx, y - H, cx + S1, y, c, 1.8, '5 4') + gente(px, y, '#2457D6', h / 35.5) + Ln(px, y, px + S2, y, '#0E2354', 6) + Ln(px, y - h, px + S2, y, c, 1.8, '5 4') + C(Math.max(16, sol[0]), Math.max(16, sol[1]), 11, '#F5B700') + T(cx + S1 / 2, y + 20, 'sombra ' + dec(146.6 * k, 0) + ' m', { fs: 12 }) + T(px + 16, y + 20, 'sombra ' + dec(1.7 * k, 2) + ' m', { fs: 12, c: '#2457D6' }) + T(px + 6, y - 40, 'Tales: 1,70 m', { fs: 11, c: '#2457D6' });
    return { f: [360, 178, g], n: ok ? '<b>É agora!</b> A sombra de Tales tem o tamanho de Tales. Logo, a sombra da pirâmide, contada do centro, tem a altura dela: cerca de <b>147 m</b>.' : s.a < 45 ? 'Sol baixo: as duas sombras estão <b>maiores</b> que os donos. Suba o Sol.' : 'Sol alto: as duas sombras estão <b>menores</b> que os donos. Baixe o Sol.' };
  });
};
const dec = (x, n = 1) => x.toFixed(n).replace('.', ',');
// M4
FW.larissa = function (el) {
  let ida = 0, desv = [];
  cena(el, [{ id: 'd', r: 'dúvidas no caminho', a: 0, b: 5, v: 2, on: s => { s.x = 0; ida = 0; } }, { id: 'g', bt: 'Soltar os guias', on: s => { s.x = .001; ida = 1; desv = Array.from({ length: 5 }, () => Math.random() < .5); } }], s => {
    if (ida && s.x < 1) s.x = Math.min(1, s.x + .006); const x = s.x || 0, X = q => 30 + q * 292; let k = -1; for (let i = 0; i < s.d; i++) if (desv[i] && k < 0) k = i;
    const xd = k < 0 ? 2 : (k + 1) / (s.d + 1); let g = Ln(24, 52, 330, 52, '#D9C48A', 12) + Ln(24, 128, 330, 128, '#D9C48A', 12) + [40, 116].map(y => R(326, y - 18, 26, 28, '#F9C08A', { s: '#0E2354' }) + `<path d="M322 ${y - 18} L339 ${y - 32} L356 ${y - 18}z" fill="#C2560C"/>`).join('');
    for (let i = 0; i < s.d; i++) [52, 128].forEach(y => { const q = X((i + 1) / (s.d + 1)); g += Ln(q, y + 6, q, y - 18, '#8B5A2B', 2) + C(q, y - 22, 8, '#fff', '#D7263D', 2) + T(q, y - 18, '?', { fs: 12, c: '#D7263D' }); });
    g += gente(X(x), 56, '#15803D', .9); const b = Math.min(x, xd), f = Math.max(0, x - xd); g += gente(X(b + f * .35), 132 + Math.min(34, f * 160), '#2457D6', .9) + T(28, 14, 'sabe o caminho e por quê', { fs: 11, a: 'start', c: '#15803D' }) + T(28, 92, 'opinião certa, sem razão', { fs: 11, a: 'start', c: '#2457D6' });
    return { f: [360, 176, g], n: !ida ? 'Cada placa é alguém dizendo: “não é por aí”. Solte os guias.' : x < 1 ? 'Os dois começam iguais...' : k < 0 ? (s.d ? 'Desta vez, a opinião resistiu a todas as dúvidas. Foi <b>sorte</b>: solte de novo.' : 'Sem dúvidas no caminho, os dois chegam. <b>A opinião verdadeira guia tão bem quanto o saber.</b>') : `Na dúvida ${k + 1}, quem só tinha opinião <b>mudou de rumo</b>. Quem sabe por que o caminho é aquele ficou firme.` };
  }, true);
};
FW.relogio = function (el) {
  cena(el, [{ id: 'm', r: 'hora de verdade', a: 420, b: 1320, st: 15, v: 600, fmt: v => `${Math.floor(v / 60)}h${String(v % 60).padStart(2, '0')}` }], s => {
    const face = (x, m, t, c) => { const a = q => q * Math.PI / 180, p = (g, r) => [x + r * Math.sin(a(g)), 82 - r * Math.cos(a(g))]; let g = C(x, 82, 52, '#fff', c, 4); for (let i = 1; i <= 12; i++) { const [u, v] = p(i * 30, 41); g += T(u, v + 4, i, { fs: 11 }); } const [h1, h2] = p(m / 2, 24), [n1, n2] = p(m * 6, 34); return g + Ln(x, 82, h1, h2, '#0E2354', 5) + Ln(x, 82, n1, n2, '#0E2354', 3) + C(x, 82, 4, c) + T(x, 154, t, { fs: 12, c }); };
    const ok = s.m % 720 == 180; return { f: [360, 166, face(90, 180, 'relógio da parede, parado', '#D7263D') + face(270, s.m, 'hora de verdade', '#15803D')], n: `Você olha a parede e pensa: “são 3 horas”.<br>Acredita? <b>Sim.</b> Tem razão para isso? <b>Sim</b>, relógios costumam funcionar. É verdade? <b>${ok ? 'Sim!' : 'Não.'}</b><br>` + (ok ? '<b style="color:#C2560C">As três condições se cumpriram. Mas você sabe as horas, ou teve sorte?</b>' : 'Crença falsa não é saber. Procure o momento em que ela fica verdadeira.') };
  });
};
// M5
FW.conclusao = function (el) {
  const L = [[['Esse homem entrou no Brasil em 1845.', 'Logo, esse homem é livre.', 'Quem entrou depois da lei de 1831 é livre.'], 1], [['Você deveria dormir mais,', 'porque anda esquecendo tudo,', 'e a falta de sono atrapalha a memória.'], 0], [['A praça é de todos;', 'o que é de todos deve ser cuidado por todos;', 'portanto, devemos cuidar da praça.'], 2], [['Ninguém pode ser punido pelo que não fez.', 'O Bernardo não quebrou o vidro.', 'Então, o Bernardo não deve ser punido.'], 2], [['Este remédio não serve para você,', 'já que contém leite,', 'e você tem alergia a leite.'], 0], [['Quem promete cria uma expectativa no outro.', 'Por isso, quebrar uma promessa é ferir alguém.', 'Ferir alguém pede uma boa razão.'], 1], [['Não há fumaça sem fogo;', 'há fumaça no morro;', 'assim, há fogo no morro.'], 2]];
  let i = 0, ac = 0, tt = 0, fim = false;
  el.innerHTML = '<div class="placar" id="pl">Acertos: 0 de 0</div><div id="fr"></div><div id="dm"></div><div class="row" style="margin-top:10px"><button class="alt" id="nv" type="button">Próximo argumento</button></div>';
  const nova = () => { fim = false; msg('dm', ''); const [f, r] = L[i % L.length]; $('fr').innerHTML = f.map((x, k) => `<button type="button" data-k="${k}" style="display:block;width:100%;text-align:left;margin:8px 0;padding:12px;background:#fff;color:#0E2354;border:2px solid #D7DEEA;font-weight:500">${x}</button>`).join('');
    document.querySelectorAll('#fr button').forEach(b => b.onclick = () => { if (fim) return; fim = true; tt++; const k = +b.dataset.k; if (k == r) ac++; document.querySelectorAll('#fr button').forEach((q, j) => { q.style.background = j == r ? '#FFF1E4' : '#EEF3FF'; q.style.borderColor = j == r ? '#F7821F' : '#2457D6'; }); $('pl').textContent = `Acertos: ${ac} de ${tt}`; msg('dm', (k == r ? 'Certo! ' : 'Ainda não. ') + 'Em laranja, a <b>conclusão</b>; em azul, as <b>premissas</b>. Teste: leia as azuis, diga “logo” e leia a laranja.', k == r ? 'ok' : 'bad'); }); };
  $('nv').onclick = () => { i++; nova(); }; nova();
};
FW.ponte = function (el) {
  cena(el, [{ id: 'a', r: '“Todo mamífero tem pulmão”', op: ['verdadeira', 'tirar a premissa'] }, { id: 'b', r: '“O golfinho é ...”', op: ['mamífero (verdadeira)', 'peixe (falsa)'] }, { id: 'l', r: 'Ligação', op: ['firme', 'solta'] }], s => {
    const ok = !s.a && !s.b && !s.l, N = '#0E2354', q = Math.min(1, (s.t % 260) / 200), lim = s.a ? .2 : s.b ? .47 : s.l ? .74 : 1, x = Math.min(q, lim), cai = q > lim ? Math.min(70, (q - lim) * 260) : 0;
    const tab = (x0, f, t) => f ? R(x0, 78, 84, 12, '#F9C08A', { s: N }) + T(x0 + 42, 72, t, { fs: 11 }) : `<g opacity=".45">${R(x0, 78, 84, 12, 'none', { s: '#D7263D', w: 2 })}</g>` + T(x0 + 42, 72, t, { fs: 11, c: '#D7263D' });
    return { f: [360, 170, R(0, 78, 50, 92, '#B08D57') + R(310, 78, 50, 92, '#B08D57') + `<path d="M50 160 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t20 0" fill="none" stroke="#2457D6" stroke-width="3"/>` + tab(52, !s.a, 'premissa 1') + tab(138, !s.b, 'premissa 2') + tab(224, !s.l, 'ligação') + T(356, 26, 'conclusão', { fs: 11, c: '#C2560C', a: 'end' }) + Ln(334, 78, 334, 40, N, 2) + `<path d="M334 34 h18 l-5 6 l5 6 h-18z" fill="#F7821F"/>` + gente(20 + x * 312, 78 + cai, ok ? '#15803D' : '#2457D6', .95)], n: ok ? '<b>Argumento sólido.</b> Todo mamífero tem pulmão, o golfinho é mamífero: logo, o golfinho tem pulmão. Dá para atravessar.' : s.a ? 'Falta uma premissa. Só sabemos o que o golfinho é: daí não se chega aos pulmões.' : s.b ? 'Uma premissa é <b>falsa</b>. A conclusão até é verdadeira, mas <b>este</b> argumento não a sustenta.' : 'A ligação está <b>solta</b>, como em: “todo mamífero tem pulmão; o golfinho tem pulmão; logo, é mamífero”. A tartaruga também tem pulmão, e não é.' };
  }, true);
};
// M6
FW.socrates = function (el) {
  const D_ = { ini: ['Bom dia! Dizem que você é corajoso. Então me ensine: o que é <b>coragem</b>?', [['É não fugir da luta.', 'a'], ['É não ter medo.', 'b'], ['É fazer coisas perigosas.', 'c']]],
    a: ['Bom começo, mas isso é <b>um caso</b>. Quem enfrenta uma doença não luta contra ninguém. Não é corajoso?', [['É. Então coragem é aguentar firme.', 'd'], ['Não, coragem é só na luta.', 'e']]],
    b: ['Que interessante! E o bebê que põe a mão perto da cobra, sem medo nenhum: é corajoso?', [['Não, ele não sabe do perigo.', 'f'], ['É, sim.', 'g']]],
    c: ['Então quem atravessa a avenida de olhos fechados por uma aposta é corajoso?', [['Não, isso é tolice.', 'f'], ['É, sim.', 'g']]],
    d: ['Aguentar firme sempre? E quem aguenta firme num erro, só por teimosia?', [['Aí não é coragem. Falta saber se vale a pena.', 'h'], ['É coragem também.', 'g']]],
    e: ['Então a mulher que esconde um perseguido em casa, tremendo, não tem coragem, e o soldado bêbado tem?', [['Você me pegou. Vou refazer.', 'ini'], ['Coragem é enfrentar o perigo por algo que vale a pena.', 'h']]],
    f: ['Ah! Então a coragem precisa <b>conhecer</b> o perigo. Como você refaz a frase?', [['É enfrentar um perigo que se conhece.', 'i'], ['É enfrentar o perigo por algo que vale a pena.', 'h']]],
    g: ['Mas nós dois elogiamos a coragem. Elogiamos também a imprudência e a teimosia?', [['Não. Preciso distinguir as duas coisas.', 'f'], ['Vou começar de novo.', 'ini']]],
    i: ['O ladrão também conhece o perigo e o enfrenta. Você o elogiaria por isso?', [['Não. Tem de ser por algo que vale a pena.', 'h'], ['Hum... vou começar de novo.', 'ini']]],
    h: ['Bela resposta: “enfrentar o perigo, conhecendo-o, por algo que <b>vale a pena</b>”. Só me diga mais uma coisa: como sabemos o que vale a pena?', [['Não sei!', 'z'], ['Vou começar de novo.', 'ini']]],
    z: ['Então estamos juntos: eu também não sei. Mas repare: você já sabe <b>o que falta saber</b>. No diálogo <i>Laques</i>, de Platão, a conversa sobre a coragem também termina sem resposta final.', [['Conversar de novo', 'ini']]] };
  let h = [];
  el.innerHTML = '<div id="cv"></div><div id="ops"></div>';
  const bal = (t, eu) => `<div style="max-width:86%;margin:8px ${eu ? '0 8px auto' : 'auto 8px 0'};background:${eu ? '#EEF3FF' : '#FFF1E4'};border-radius:14px;padding:9px 12px;line-height:1.5"><b style="font-size:12px;color:${eu ? '#2457D6' : '#C2560C'}">${eu ? 'Você' : 'Sócrates'}</b><br>${t}</div>`;
  const ir = k => { if (k == 'ini') h = []; h.push(bal(D_[k][0], 0)); $('cv').innerHTML = h.slice(-5).join(''); $('ops').innerHTML = D_[k][1].map((o, i) => `<button type="button" class="alt" data-i="${i}" style="display:block;width:100%;text-align:left;margin:6px 0">${o[0]}</button>`).join('');
    document.querySelectorAll('#ops button').forEach(b => b.onclick = () => { const o = D_[k][1][+b.dataset.i]; h.push(bal(o[0], 1)); ir(o[1]); }); }; ir('ini');
};
FW.teseu = function (el) {
  cena(el, [{ id: 'n', r: 'tábuas trocadas', a: 0, b: 8, v: 3 }, { id: 'c', r: '“O mesmo” quer dizer:', op: ['mesma matéria', 'mesma forma', 'mesma história'] }], s => {
    const nav = (x, y, cor, t, velas) => { let g = ''; for (let i = 0; i < 8; i++) if (cor[i]) { const a = q => x + 6 + q * 144 / 8, b = q => x + 24 + q * 108 / 8; g += `<path d="M${a(i)} ${y} H${a(i + 1)} L${b(i + 1)} ${y + 28} H${b(i)}z" fill="${cor[i]}" stroke="#0E2354"/>`; } return g + (velas ? Ln(x + 78, y, x + 78, y - 52, '#0E2354', 3) + `<path d="M${x + 82} ${y - 48} q36 14 0 40z" fill="#EEF3FF" stroke="#0E2354"/>` : '') + T(x + 78, y + 46, t, { fs: 11 }); };
    const V = '#A9743A', N = '#F9C08A', A = Array.from({ length: 8 }, (_, i) => i < s.n ? N : V), B = Array.from({ length: 8 }, (_, i) => i < s.n ? V : '');
    const r = s.c == 0 ? (s.n == 0 ? 'Todas as tábuas são as originais: é o navio de Teseu.' : s.n == 8 ? 'Pela matéria, o de Teseu é o <b>segundo</b>: nele estão todas as tábuas antigas!' : `O do porto só tem ${8 - s.n} das 8 tábuas originais. Quantas são precisas? <b>Onde fica o limite?</b>`) : s.c == 1 ? (s.n == 8 ? 'Pela forma, <b>os dois</b> servem: têm o mesmo desenho. Mas um navio pode ser dois?' : 'O desenho não mudou: pela forma, o do porto continua o mesmo.') : 'Pela história, é o <b>do porto</b>: ele nunca deixou de existir nem de ser cuidado; as mudanças foram aos poucos. É assim que você continua você.';
    return { f: [340, 128, nav(4, 74, A, 'o navio do porto', 1) + nav(178, 74, B, s.n ? 'feito com as tábuas velhas' : '', s.n == 8) + `<path d="M0 108 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#2457D6" stroke-width="2"/>`], n: r };
  });
};
// M7
FW.roda = function (el) {
  const O = ['celular', 'dinheiro', 'futebol', 'espelho', 'vacina'], A = ['metafísica', 'epistemologia', 'lógica', 'ética', 'política', 'estética'], X = [
    ['A conversa na tela existe do mesmo modo que uma conversa na mesa?', 'Como sei que esta foto não foi fabricada?', '“Apareceu na busca, logo é verdade.” A conclusão se segue?', 'Posso ler a mensagem de outra pessoa se desconfio dela?', 'Quem deve decidir o que aparece primeiro para milhões de pessoas?', 'O filtro embeleza ou apaga o que cada rosto tem de seu?'],
    ['Uma nota vale por ser papel ou porque todos acreditam nela?', 'Como distingo o preço do valor?', '“É caro, logo é bom.” A conclusão se segue?', 'Há coisas que nunca deveriam ser vendidas?', 'É justo que uns herdem tanto e outros, nada?', 'Uma obra fica mais bela quando sabemos quanto custou?'],
    ['Um time continua o mesmo quando troca todos os jogadores?', 'O árbitro viu a falta ou interpretou o que viu?', '“Jogamos melhor, logo merecíamos vencer.” Que premissa falta?', 'Fingir que sofreu falta é trapaça ou esperteza?', 'Quem decide para que serve o dinheiro público de um estádio?', 'Por que alguns gols são chamados de obras de arte?'],
    ['A imagem no espelho é alguma coisa ou só parece ser?', 'Conheço melhor o meu rosto pelo espelho ou pelos outros?', '“Se me vejo, existo.” É um bom argumento?', 'Cuidar da aparência é respeito por si ou vaidade?', 'Quem ganha quando muita gente não gosta do próprio corpo?', 'O que é um rosto bonito? Sempre foi o mesmo?'],
    ['Uma doença existe em si ou é um nome que damos a certas mudanças?', 'Por que confiar num estudo que eu mesmo não fiz?', '“Vacinei e fiquei gripado, logo a vacina causa gripe.” Isso se segue?', 'Tenho o dever de me vacinar pelos outros?', 'O Estado pode obrigar? Até onde?', 'Por que tanta gente se emociona com a foto de uma fila de vacinação?']];
  folha(el, [{ id: 'o', r: 'Objeto', op: O }, { id: 'a', r: 'Área', op: A }], s => quadro(`${O[s.o]} · ${A[s.a]}`, `<span style="font-size:18px;color:#0E2354">${X[s.o][s.a]}</span>`, ['#2457D6', '#0E9AA7', '#15803D', '#C2560C', '#DC2626', '#7A4BB5'][s.a]) + quadro('Agora é com você', 'Dê uma resposta e <b>uma razão</b>. Depois troque a área e veja a pergunta mudar.', '#6B7280'));
};
// M8
FW.bonde = function (el) {
  const S_ = [['O bonde vai atingir cinco pessoas. Se você puxar a alavanca, ele muda de trilho e atinge uma.', 'puxar a alavanca', 'não puxar'], ['Você está numa ponte. Só um corpo grande pararia o bonde. Há um homem ao seu lado. Empurrá-lo salvaria os cinco.', 'empurrar', 'não empurrar'], ['Cinco doentes morrerão sem um órgão. Um visitante saudável entra no hospital. Usar os órgãos dele salvaria os cinco.', 'usar o visitante', 'não usar']];
  let r = [];
  el.innerHTML = '<div class="fig" id="fg"></div><div id="tx"></div><div class="row" id="ops" style="margin-top:8px"></div><div id="rs2"></div>';
  const des = i => { const g = i == 0 ? Ln(10, 40, 340, 40, '#6B7280', 4) + `<path d="M120 40 C160 40 170 92 210 92 H340" fill="none" stroke="#6B7280" stroke-width="4"/>` + [0, 1, 2, 3, 4].map(k => gente(250 + 17 * k, 38, '#0E2354', .8)).join('') + gente(284, 90, '#0E2354', .8) + Ln(120, 52, 108, 78, '#DC2626', 4) : i == 1 ? Ln(10, 90, 340, 90, '#6B7280', 4) + Ln(110, 46, 210, 46, '#8B5A2B', 7) + Ln(116, 46, 116, 90, '#8B5A2B', 5) + Ln(204, 46, 204, 90, '#8B5A2B', 5) + gente(140, 42, '#F7821F', .9) + gente(172, 42, '#0E2354', 1.15) + [0, 1, 2, 3, 4].map(k => gente(250 + 17 * k, 88, '#0E2354', .8)).join('') : [0, 1, 2, 3, 4].map(k => R(20 + 42 * k, 60, 34, 22, '#EEF3FF', { s: '#2457D6', r: 3 }) + C(28 + 42 * k, 58, 6, '#0E2354')).join('') + gente(300, 88, '#15803D', 1.1) + Ln(10, 90, 340, 90, '#6B7280', 3); return SVG(350, 104, g + (i < 2 ? R(14, (i ? 90 : 40) - 24, 52, 21, '#F7821F', { r: 4, s: '#0E2354' }) : '')); };
  const go = () => { const i = r.length; if (i < 3) { $('fg').innerHTML = des(i); $('tx').innerHTML = quadro(`Situação ${i + 1} de 3`, S_[i][0], '#C2560C'); $('rs2').innerHTML = ''; $('ops').innerHTML = `<button type="button" class="or" data-v="1">${S_[i][1]}</button><button type="button" class="alt" data-v="0">${S_[i][2]}</button>`; document.querySelectorAll('#ops button').forEach(b => b.onclick = () => { r.push(+b.dataset.v); go(); }); return; }
    const t = r.join(''), a = t == '111' ? ['Você contou vidas, sempre.', 'Seguiu o princípio de buscar o melhor resultado para o maior número. É coerente. A pergunta difícil: você aceitaria ser o visitante?'] : t == '000' ? ['Você nunca agiu para causar uma morte.', 'Seguiu um limite firme: não matar, mesmo para salvar mais gente. É coerente. A pergunta difícil: deixar cinco morrerem não é também uma escolha?'] : t == '100' ? ['Você desviou o bonde, mas não usou ninguém.', 'É a resposta mais comum. Um princípio que a explica: a morte pode ser um efeito não desejado, mas uma pessoa nunca pode ser o <b>instrumento</b>.'] : ['Você mudou de princípio no caminho.', 'Em alguns casos contou vidas, em outros não. O que havia de diferente neles? Achar essa diferença é o trabalho do filósofo.'];
    $('tx').innerHTML = quadro(a[0], a[1], '#15803D') + quadro('Suas escolhas', r.map((v, k) => `${k + 1}. ${S_[k][v ? 1 : 2]}`).join('<br>'), '#2457D6'); $('ops').innerHTML = '<button type="button" class="alt" id="dn">Decidir de novo</button>'; $('dn').onclick = () => { r = []; go(); }; }; go();
};
FW.fila = function (el) {
  const G = [['Ana', 71, 3, 4, 'cuida de dois netos'], ['Beto', 34, 1, 3, 'chegou primeiro'], ['Cida', 8, 4, 2, 'veio com a escola'], ['Davi', 45, 2, 5, 'está quase sem ar'], ['Eva', 29, 5, 1, 'torceu o pé']], C_ = ['chegada', 'gravidade', 'mais jovem', 'sorteio'];
  let so = shuffle([0, 1, 2, 3, 4]);
  folha(el, [{ id: 'c', r: 'Critério', op: C_ }], s => { if (s.c == 3) so = shuffle(so); const o = [0, 1, 2, 3, 4].sort((a, b) => s.c == 0 ? G[a][2] - G[b][2] : s.c == 1 ? G[b][3] - G[a][3] : s.c == 2 ? G[a][1] - G[b][1] : so.indexOf(a) - so.indexOf(b));
    return '<table class="t"><tr><th>vez</th><th>quem</th><th>idade</th><th>gravidade</th><th></th></tr>' + o.map((k, i) => `<tr${i ? '' : ' style="background:#FFF1E4;font-weight:700"'}><td>${i + 1}ª</td><td>${G[k][0]}</td><td>${G[k][1]}</td><td>${'●'.repeat(G[k][3])}</td><td>${G[k][4]}</td></tr>`).join('') + '</table>' +
      quadro('A favor', ['Trata todos do mesmo jeito e é fácil de conferir.', 'Atende primeiro quem mais precisa. É a base da triagem nos prontos-socorros.', 'Dá a chance a quem ainda viveu menos.', 'Ninguém é julgado: todos têm a mesma chance.'][s.c], '#15803D') + quadro('Contra', ['Davi, quase sem ar, espera a vez do Beto.', 'Quem tem algo leve pode esperar para sempre.', 'Diz, sem dizer, que a vida de Ana vale menos.', 'Eva, com o pé torcido, pode passar na frente de Davi.'][s.c], '#DC2626') + quadro('Pergunte', 'Você defenderia este critério <b>sem saber</b> qual dos cinco você seria?', '#2457D6'); });
};
