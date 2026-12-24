// FL06 · Aristóteles: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D';
const dec = (x, n = 1) => x.toFixed(n).replace('.', ',');
const CIEN = [
  ['Saber como se deve viver com os vizinhos.', 1, 'Ética e política: o fim é agir bem.'],
  ['Saber como fazer um barco que não afunde.', 2, 'O fim é a coisa feita.'],
  ['Saber por que há eclipses.', 0, 'O fim é compreender.'],
  ['Saber compor uma boa tragédia.', 2, 'A Poética ensina a fazer.'],
  ['Saber que lei dar a uma cidade.', 1, 'É política, a ciência prática mais alta.'],
  ['Saber o que é um número primo.', 0, 'A matemática é teórica.'],
  ['Saber quando perdoar um amigo.', 1, 'É deliberar sobre a ação.'],
  ['Saber por que a raiz cresce para baixo.', 0, 'A física, que inclui a biologia, busca entender a natureza.'],
  ['Saber assar um pão.', 2, 'No fim, há um pão.'],
  ['Saber o que significa existir.', 0, 'É a filosofia primeira, depois chamada metafísica.']];
const METO = [
  ['O pinto do décimo dia tem olhos grandes.', 0, 'Conta o que se viu num ovo aberto.'],
  ['Todos os animais que têm pulmão têm coração.', 1, 'Fala de um grupo inteiro.'],
  ['O golfinho sobe para respirar porque tem pulmão, e não guelras.', 2, 'Dá a causa.'],
  ['Este polvo mudou de cor quando me aproximei.', 0, 'Um animal, uma vez.'],
  ['Os peixes com escamas põem ovos, em geral.', 1, 'Reúne muitos casos, com “em geral”.'],
  ['As folhas são largas porque assim protegem o fruto.', 2, 'É uma explicação pelo fim, bem à maneira dele. Hoje se diria que captam mais luz.'],
  ['Vi três abelhas saírem da mesma flor às oito horas.', 0, 'Data, número, lugar.'],
  ['Animais maiores costumam viver mais.', 1, 'É uma regra com exceções, que ele também notou.'],
  ['A Lua se apaga porque a Terra se põe entre ela e o Sol.', 2, 'É o exemplo preferido dele de explicação.'],
  ['O filhote deste cação estava preso por um cordão.', 0, 'É a observação que só foi aceita no século XIX.']];
const MUDA = [
  ['Teodoro ficou vermelho de vergonha.', 0, 'Mudou uma qualidade; é Teodoro.'],
  ['A lenha virou cinza.', 1, 'Já não há lenha.'],
  ['O gato engordou dois quilos.', 0, 'Mudou a quantidade.'],
  ['A uva virou vinho.', 1, 'Outra coisa, com outro nome e outros efeitos.'],
  ['O café esfriou.', 0, 'É o mesmo café, frio.'],
  ['O bezerro cresceu e é um touro.', 0, 'É o mesmo animal: passou da potência ao ato.'],
  ['A estátua foi derretida e virou sino.', 1, 'A matéria ficou; a estátua acabou.'],
  ['Pintaram o portão de verde.', 0, 'Só mudou a cor.'],
  ['O papel queimou.', 1, 'Restaram cinza e fumaça.'],
  ['Rhaquel mudou-se para o sul.', 0, 'Mudou de lugar.']];
const CAUS = [
  ['Esta mesa existe para que se possa estudar.', 3, 'É o para quê.'],
  ['A mesa é de peroba.', 0, 'É aquilo de que é feita.'],
  ['Foi o avô de Paulo Henrique que a montou.', 2, 'É quem a fez.'],
  ['É mesa porque tem um tampo apoiado a certa altura.', 1, 'Diz o que a coisa é.'],
  ['O vidro se quebrou porque a bola bateu nele.', 2, 'É o que deu início à mudança.'],
  ['O colar pesa tanto porque é de ouro.', 0, 'A explicação está na matéria.'],
  ['Caminho para ter saúde.', 3, 'É o exemplo do próprio Aristóteles.'],
  ['Isto é uma oitava porque a razão entre as cordas é de 2 para 1.', 1, 'A proporção é a forma da oitava; o exemplo é dele.'],
  ['A panela de barro racha porque o barro é frágil.', 0, 'Depende do material.'],
  ['A chuva é pesada, e o guarda-chuva se abre para nos proteger.', 3, 'Proteger é o fim do guarda-chuva.']];
const FINS = [
  ['Trabalho para ganhar dinheiro.', 0, 'E o dinheiro serve para comprar outras coisas.', 'Aqui, o dinheiro é'],
  ['Toco violão porque gosto, e também me acalma.', 1, 'Eu tocaria mesmo que não acalmasse.', 'Aqui, tocar é'],
  ['Quero viver bem.', 2, 'Não faz sentido perguntar “para quê?”', 'Aqui, viver bem é'],
  ['Tomo o remédio amargo para sarar.', 0, 'Ninguém o tomaria por ele mesmo.', 'Aqui, o remédio é'],
  ['Quero ter saúde: é bom em si, e assim posso viajar.', 1, 'Vale por si e pelo que permite.', 'Aqui, a saúde é'],
  ['Pego o ônibus para chegar à escola.', 0, 'Só interessa aonde ele leva.', 'Aqui, o ônibus é'],
  ['Tenho amigos porque os quero bem, e a vida fica melhor com eles.', 1, 'Queridos por si, e parte de uma vida feliz.', 'Aqui, a amizade é'],
  ['Tudo o que faço, faço no fim para ter uma vida que valha a pena.', 2, 'É aquilo por que se quer todo o resto.', 'Aqui, a vida que vale a pena é'],
  ['Estudo para passar na prova.', 0, 'Sem a prova, essa pessoa não estudaria.', 'Aqui, estudar é'],
  ['Estudo porque quero entender, e de quebra passo na prova.', 1, 'Entender já vale por si.', 'Aqui, estudar é']];
const ALVO = [
  ['Diante do cachorrinho que latiu, saiu correndo e largou a irmã.', 0, 'O medo foi maior que o perigo.', 'coragem'],
  ['Atravessou a avenida de olhos fechados por uma aposta.', 2, 'Perigo enorme por motivo nenhum: é temeridade.', 'coragem'],
  ['Com a voz tremendo, disse à turma que aquilo era injusto.', 1, 'Teve medo e fez o que devia.', 'coragem'],
  ['Deu a mesada inteira ao primeiro que pediu e ficou sem o ônibus.', 2, 'É esbanjar.', 'generosidade'],
  ['Tem três casacos sem uso e diz ao irmão com frio que não pode emprestar.', 0, 'É avareza.', 'generosidade'],
  ['Repartiu o lanche com quem esqueceu o seu.', 1, 'Deu a quem precisava, o que podia.', 'generosidade'],
  ['Quebrou o controle porque perdeu uma partida.', 2, 'Raiva demais para tão pouco.', 'raiva bem medida'],
  ['Viu humilharem o amigo e não sentiu nada.', 0, 'Não se indignar também é um vício.', 'raiva bem medida'],
  ['Zangou-se com quem o enganou e disse isso com firmeza, sem gritar.', 1, 'Com a pessoa certa, do jeito certo.', 'raiva bem medida'],
  ['No velório, não parou de contar piadas.', 2, 'O lugar pedia outra medida.', 'brincadeira'],
  ['Nunca riu de nada e estraga a graça dos outros.', 0, 'É a rabugice.', 'brincadeira']];
const REGI = [
  ['Trinta famílias ricas fazem as leis e só cobram impostos dos outros.', 3, 'Poucos, em proveito próprio.'],
  ['Um rei consulta o povo, segue as leis e governa para todos.', 0, 'Um só, para o bem comum.'],
  ['Um general prende os rivais e enriquece com o tesouro.', 1, 'Um só, para si.'],
  ['Um conselho dos mais justos e capazes governa pensando em todos.', 2, 'Poucos, escolhidos pela virtude, para o bem comum.'],
  ['Os cidadãos se revezam nos cargos, sob leis que protegem a todos.', 4, 'Muitos, para o bem comum.'],
  ['A maioria vota tomar tudo o que é da minoria, sem lei que a limite.', 5, 'Muitos, só em proveito próprio: é o que ele chama de democracia.'],
  ['Cinco donos de navios decidem a guerra conforme os seus negócios.', 3, 'Poucos e ricos, em proveito próprio.'],
  ['A rainha abre os celeiros na seca e presta contas do que gastou.', 0, 'Uma só pessoa, para todos.'],
  ['O governante muda a lei toda semana para nunca sair do cargo.', 1, 'Um só, para si.'],
  ['Uma grande classe média elege, fiscaliza e obedece às mesmas leis.', 4, 'É o regime que ele acha mais estável.']];
const IDEI = [
  ['Ela não nasceu paciente: treinou.', 1, 'A virtude vem do hábito.'],
  ['Naquele menino há um grande músico esperando uma chance.', 0, 'É músico em potência.'],
  ['Chorei no filme e saí mais leve, entendendo melhor o meu pai.', 4, 'Piedade, medo e esclarecimento.'],
  ['Sei de que é feito e quem o fez; só não sei para que serve.', 2, 'Falta a causa final.'],
  ['Ninguém é feliz sozinho numa ilha.', 3, 'Viver com outros é da nossa natureza.'],
  ['De tanto dizer a verdade nas pequenas coisas, ficou fácil nas grandes.', 1, 'O ato repetido vira caráter.'],
  ['O bloco de mármore ainda não é estátua, mas pode ser.', 0, 'Ainda não é, e pode ser.'],
  ['Só nós discutimos se uma regra é justa.', 3, 'A palavra faz de nós cidadãos.'],
  ['A peça disse em voz alta o que a cidade não conseguia dizer.', 4, 'Como em San Diego.'],
  ['“Por quê?” tem mais de uma resposta certa.', 2, 'São quatro perguntas diferentes.']];

// M1
FW.rolo = function (el) {
  const F = [['Todos os seres humanos, por natureza, desejam', ['saber', 'mandar', 'dormir'], ['É o que está na primeira linha da <i>Metafísica</i>. A prova que ele dá: gostamos de olhar, mesmo sem precisar.', 'Mudaria tudo: a <i>Metafísica</i> viraria um livro de política.', 'Os alunos concordariam. O autor, não.'], 0], ['A arte imita a', ['natureza', 'riqueza', 'cidade'], ['É da <i>Física</i>: quem constrói faz como a natureza faria, com matéria, forma e fim.', 'Perde-se a ligação entre fazer e nascer.', 'Possível, mas a frase é da <i>Física</i>, e não da <i>Política</i>.'], 0], ['A lei é a razão sem', ['desejo', 'força', 'povo'], ['É da <i>Política</i>: pessoas têm paixões; a lei, não. Por isso é melhor ser governado por leis.', 'Diria o contrário do que ele quer: a lei também precisa de força.', 'Para ele, a lei vem justamente dos cidadãos.'], 0], ['Um amigo é um outro', ['eu', 'mestre', 'problema'], ['É da <i>Ética</i>: quero o bem do amigo como quero o meu.', 'Bonito, mas põe o amigo acima, e ele pensa em iguais.', 'Algum copista mal-humorado?'], 0]];
  folha(el, [{ id: 'f', r: 'Fragmento', op: ['1', '2', '3', '4'] }, { id: 'p', r: 'Palavra para o buraco', op: ['primeira', 'segunda', 'terceira'] }], s => { const f = F[s.f]; return quadro('O rolo', `<span style="font-size:18px;color:#0E2354">${f[0]} <b style="background:#FFE1C7;border-radius:4px;padding:0 6px">${f[1][s.p]}</b>.</span><br><small>Opções: ${f[1].join(', ')}.</small>`, '#8A6414') + quadro(s.p == f[3] ? 'É a palavra do texto' : 'Outra leitura', f[2][s.p], s.p == f[3] ? vd : lr) + quadro('Repare', 'Quem copia com cuidado marca onde completou. Assim o próximo leitor pode discordar.'); });
};
// M2
FW.ovo = function (el) {
  cena(el, [{ id: 'd', r: 'dia', a: 1, b: 21, v: 1 }], s => {
    const d = s.d, k = Math.max(0, (d - 2) / 19), pul = d >= 3 && d < 8 ? 1 + .35 * Math.sin(s.t / 6) : 1; let g = `<ellipse cx="180" cy="92" rx="66" ry="84" fill="#FFF7E8" stroke="#C9A46A" stroke-width="4"/>`; const ry = 34 * (1 - k * .85); g += `<ellipse cx="180" cy="${104 + k * 24}" rx="${ry}" ry="${ry * .9}" fill="#F7B73B"/>`;
    if (d >= 3) { const n = Math.min(9, d - 1); for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n + .4, r = Math.min(50, 10 + d * 4); g += Ln(180, 92, 180 + r * Math.cos(a) * .9, 92 + r * Math.sin(a), '#D7263D', d > 16 ? .5 : 1.2); } }
    if (d >= 5) { const h = Math.min(1, (d - 4) / 15), rc = 9 + 15 * h, rb = 6 + 38 * h; g += `<ellipse cx="${184}" cy="${96 + rb * .5}" rx="${rb * .85}" ry="${rb}" fill="${d > 14 ? '#F2D16B' : '#F3C9B4'}" stroke="#B9803A"/>` + C(172, 84 - 16 * h, rc, d > 14 ? '#F2D16B' : '#F3C9B4', '#B9803A') + C(167, 82 - 16 * h, d < 14 ? 5 + 2 * h : 4, nv) + (d >= 9 ? `<polygon points="${172 - rc},${84 - 16 * h} ${172 - rc - 9},${88 - 16 * h} ${172 - rc + 1},${91 - 16 * h}" fill="${lr}"/>` : '') + (d >= 13 ? Pt([[190, 98], [206, 112], [194, 124]], '#B9803A', 2.5) : ''); }
    if (d >= 3) g += C(180, d >= 5 ? 104 : 92, 4 * pul, '#D7263D'); if (d == 21) g += Pt([[116, 74], [134, 82], [146, 68], [162, 80], [180, 66], [198, 80], [214, 68], [228, 80], [244, 72]], '#8A6414', 3);
    return { f: [360, 182, g], n: d < 3 ? 'Gema e clara. Nada que os olhos vejam.' : d < 5 ? '<b>Um ponto vermelho que salta.</b> Aristóteles o descreve como se tivesse vida: é o coração, com fios de sangue ao redor.' : d < 9 ? 'Aparecem cabeça e corpo. A cabeça é enorme.' : d < 13 ? 'Os olhos são grandes e escuros. Já há bico. É mais ou menos o que ele notou pelo décimo dia.' : d < 18 ? 'Crescem as penas e as asas; a gema diminui.' : d < 21 ? 'Quase não há gema. Pelo vigésimo dia, escreve ele, o pinto já pia se alguém mexe no ovo.' : '<b>A casca se rompe.</b> E a pergunta dele: em que dia passou a ser uma galinha? Em potência ou em ato?' };
  }, true);
};
// M3
FW.bronze = function (el) {
  const D = [['bloco', `<rect x="140" y="50" width="80" height="60" rx="4"/>`, 'um bloco: pouco mais que matéria à espera'], ['espada', `<path d="M176 16 h8 l4 74 h-16z M160 90 h40 v8 h-40z M176 98 h8 v24 h-8z"/>`, 'uma espada: corta'], ['sino', `<path d="M180 24 q30 4 32 52 q2 22 12 30 h-88 q10 -8 12 -30 q2 -48 32 -52z M172 108 h16 v8 h-16z"/>`, 'um sino: chama'], ['estátua', `<path d="M180 16 a10 10 0 1 1 -.1 0z M164 40 h32 l8 34 h-10 l-3 48 h-22 l-3 -48 h-10z"/>`, 'uma estátua: lembra alguém']], n = ['bloco', 'espada', 'sino', 'estátua']; let ant = -1, at = 0;
  cena(el, [{ id: 'f', r: 'Dar a forma de', op: n, on: s => { if (s.f != at) { ant = at; at = s.f; } } }], s => ({ f: [360, 132, `<g fill="#D9A15B" stroke="${nv}" stroke-width="2">${D[s.f][1]}</g>` + T(66, 66, '5 kg', { fs: 20 }) + T(66, 84, 'de bronze', { fs: 11 })], n: `Agora é ${D[s.f][2]}.<br>${ant >= 0 ? `<b>Deixou de existir:</b> ${['o bloco', 'a espada', 'o sino', 'a estátua'][ant]}. <b>Ficou:</b> o bronze, com o mesmo peso.` : 'Escolha outra forma.'} ${ant >= 0 ? 'Se alguém lhe perguntar “o que é isto?”, você responde com a matéria ou com a forma?' : ''}` }));
};
// M4
FW.semente = function (el) {
  const O = [['caroço de tâmara', 60, 25], ['bolota de carvalho', 70, 15], ['pedra', 0, 0], ['ovo de galinha', 0, 37]];
  cena(el, [{ id: 'o', r: 'O que você tem', op: O.map(x => x[0]) }, { id: 'a', r: 'água', a: 0, b: 100, v: 0, fmt: v => v + '%' }, { id: 'c', r: 'temperatura', a: 0, b: 50, v: 10, u: '°C' }, { id: 'm', r: 'tempo', a: 0, b: 10, v: 5 }], s => {
    const pl = s.o < 2, ok = pl ? s.a > 25 && s.a < 90 && s.c >= [22, 12][s.o] && s.c <= 40 : s.o == 3 ? s.c >= 36 && s.c <= 39 : false, h = ok ? s.m * 7.6 : 0; let g = R(0, 120, 360, 50, s.a > 25 ? '#8A6A48' : '#C9AE86', { r: 6 }) + C(322, 26, 6 + s.c * .3, '#F7B500');
    if (h) { if (pl) { g += Ln(180, 134, 180, 122 - h, '#6B4A2B', 3 + s.m * .5); for (let i = 0; i < 7; i++) { const a = -Math.PI * (i + .5) / 7, r = 8 + h * .5; g += s.o == 0 ? Pt([[180, 122 - h], [180 + r * .6 * Math.cos(a), 116 - h + r * .7 * Math.sin(a)], [180 + r * Math.cos(a), 122 - h + r * .3 * Math.sin(a)]], vd, 3) : C(180 + r * .6 * Math.cos(a), 122 - h + r * .6 * Math.sin(a), r * .35, vd); } } else g += (s.m > 7 ? C(180, 98, 16, '#F2D16B', '#B9803A') + C(172, 82, 10, '#F2D16B', '#B9803A') + C(169, 80, 2, nv) + `<polygon points="162,82 152,85 163,88" fill="${lr}"/>` : ''); }
    if (!(s.o == 3 && h && s.m > 7)) g += `<ellipse cx="180" cy="${s.o == 3 ? 106 : 134}" rx="${[6, 9, 16, 15][s.o]}" ry="${[11, 12, 11, 19][s.o]}" fill="${['#7A4E24', '#9A6B35', '#8A94AB', '#FFF7E8'][s.o]}" stroke="${nv}"/>`;
    return { f: [360, 170, g], n: s.o == 2 ? '<b>Regue à vontade.</b> A pedra não é planta em ato <b>nem em potência</b>. O que falta não é água: é ser semente.' : !ok ? (s.o == 3 ? 'O ovo fertilizado espera um calor de 37 ou 38 °C, o da galinha que choca. É galinha <b>em potência</b>.' : 'Nada acontece, e nem por isso é nada: é árvore <b>em potência</b>. Faltam água e calor na medida.' + (s.o == 0 ? ' Um caroço de Massada esperou assim uns dois mil anos.' : '')) : s.m < 2 ? 'Começou. Dê tempo.' : s.o == 3 ? (s.m > 7 ? 'Em ato: um pinto. E já é galinha em potência!' : 'Por fora, nada mudou. Por dentro, muito.') : s.m > 8 ? 'Árvore <b>em ato</b>. E dará sementes, que são árvores em potência.' : 'Passa da potência ao ato: isso é o que Aristóteles chama de <b>movimento</b>.' };
  });
};
FW.causas = function (el) {
  const C_ = ['uma cadeira', 'um bolo de aniversário', 'esta apostila', 'uma asa de pássaro', 'uma pedra na estrada'], Q = ['de que é feita?', 'o que é?', 'quem ou o que a fez?', 'para quê?'], N = ['material', 'formal', 'eficiente', 'final'];
  const X = [['Madeira e parafusos.', 'Um assento com encosto, para uma pessoa.', 'O marceneiro.', 'Sentar.'], ['Farinha, ovos, açúcar.', 'Um bolo: massa assada, com esta receita.', 'Quem o fez, e o calor do forno.', 'Festejar alguém.'], ['Papel e tinta, ou pontos de luz.', 'Oito módulos nesta ordem.', 'Quem a escreveu e quem a imprimiu.', 'Pensar. Se só serviu para a prova, atingiu metade.'], ['Ossos, músculos, penas.', 'Um membro com a forma que sustenta no ar.', 'O desenvolvimento a partir do ovo; antes disso, milhões de anos de evolução.', '<b>Voar?</b> Aristóteles diz que sim. Darwin diria: serve para voar, mas ninguém a fez com esse fim.'], ['Granito, por exemplo.', 'Um pedaço de rocha.', 'A chuva e o vento, que a soltaram.', '<b>Nenhum fim próprio.</b> Nem tudo tem um para quê. Você pode dar-lhe um: peso de papel.']];
  folha(el, [{ id: 'c', r: 'A coisa', op: C_ }, { id: 'q', r: 'A pergunta', op: Q }], s => quadro(`Causa ${N[s.q]}`, `<span style="font-size:18px;color:#0E2354">${X[s.c][s.q]}</span>`, '#C2560C') + quadro('Pense', s.q == 3 && s.c > 2 ? 'Aqui está a discussão entre Aristóteles e a biologia moderna: a natureza tem fins?' : 'As outras três respostas continuam verdadeiras. Elas não competem.', '#15803D'));
};
// M5
FW.porques = function (el) {
  const T_ = { a: ['Fui treinar.', [['Para ficar forte.', 'b'], ['Porque é gostoso.', 'z1']]], b: ['Quero ficar forte.', [['Para ter saúde.', 'c'], ['Para me admirarem.', 'd']]], c: ['Quero ter saúde.', [['Para viver mais e melhor.', 'z2']]], d: ['Quero que me admirem.', [['Para ter certeza de que valho algo.', 'e']]], e: ['Quero saber que valho algo.', [['Mas isso depende dos outros?', 'z3'], ['Para viver em paz comigo.', 'z2']]], f: ['Quero ganhar muito dinheiro.', [['Para comprar o que eu quiser.', 'g'], ['Para ter mais dinheiro.', 'z4']]], g: ['Quero comprar o que eu quiser.', [['Para não depender de ninguém.', 'h'], ['Para me divertir.', 'z1']]], h: ['Quero não depender de ninguém.', [['Para escolher a minha vida.', 'z2']]], j: ['Estou estudando.', [['Para passar.', 'k'], ['Porque quero entender.', 'z5']]], k: ['Quero passar.', [['Para ter uma profissão.', 'l']]], l: ['Quero uma profissão.', [['Para ganhar dinheiro.', 'f'], ['Para ser útil a alguém.', 'z2']]] };
  const Z = { z1: 'Parou no <b>prazer</b>. Aristóteles aceita que ele é querido por si. Mas bastaria, para uma vida inteira?', z2: 'Parou em <b>viver bem</b>. “E para que viver bem?” A pergunta não tem mais sentido: você chegou à <b>eudaimonia</b>.', z3: 'A honra <b>depende de quem a dá</b>, diz Aristóteles. Procuramos algo que seja nosso.', z4: 'Deu a volta! Dinheiro para ter dinheiro é uma escada sem andar de cima. É um <b>meio</b> que tomou o lugar do fim.', z5: 'Parou em <b>compreender</b>. É querido por si, e é o que ele chama de vida contemplativa.' }; let cam = [];
  const go = () => { const u = cam[cam.length - 1]; const cor = '#2457D6'; if (!cam.length) { el.innerHTML = quadro('Por onde começar?', 'Escolha uma frase.', '#C2560C') + '<div class="chips" id="cc">' + [['a', 'Fui treinar.'], ['f', 'Quero ganhar muito dinheiro.'], ['j', 'Estou estudando.']].map(([k, t]) => `<button type="button" data-k="${k}">${t}</button>`).join('') + '</div>'; } else { el.innerHTML = cam.map((k, i) => T_[k] ? `<div class="nota" style="min-height:0;margin-left:${i * 10}px;border-left-color:${cor}">${T_[k][0]}${i < cam.length - 1 ? ' <b>Para quê?</b>' : ''}</div>` : quadro('Fim da escada', Z[k], '#15803D')).join('') + (T_[u] ? '<p style="margin:10px 0 4px"><b>Para quê?</b></p><div class="chips" id="cc">' + T_[u][1].map(([t, k]) => `<button type="button" data-k="${k}">${t}</button>`).join('') + '</div>' : '') + '<div class="row"><button type="button" class="alt" id="rz">Recomeçar</button></div>'; $('rz').onclick = () => { cam = []; go(); }; }
    document.querySelectorAll('#cc button').forEach(b => b.onclick = () => { cam.push(b.dataset.k); go(); }); }; go();
};
FW.vida = function (el) {
  const I = ['saúde', 'dinheiro', 'fama', 'amigos', 'saber', 'caráter', 'diversão'], RV = [['Você fica doente por um ano.', [0, 6], 'Perdem-se saúde e parte da diversão.'], ['A empresa fecha.', [1], 'O dinheiro some.'], ['Uma mentira sobre você corre pela cidade.', [2], 'A fama acaba num dia.'], ['O melhor amigo muda de país.', [3], 'A amizade fica mais difícil.'], ['Você envelhece trinta anos.', [0, 2, 6], 'Saúde, fama e festas diminuem.']]; let v = [1, 1, 1, 1, 1, 1, 1], r = -1;
  const go = () => { const so = v.reduce((a, b) => a + b), h = r < 0 ? v : v.map((x, i) => RV[r][1].includes(i) ? (i == 3 ? x * .6 : x * .15) : x), k = Math.round(100 * h.reduce((a, b) => a + b) / so); el.innerHTML = `<div class="placar">Pontos: ${so} de 14</div>` + I.map((n, i) => `<div style="display:flex;align-items:center;gap:8px;margin:5px 0"><b style="width:82px;font-size:14px">${n}</b><button type="button" class="alt" style="padding:2px 12px" data-m="${i}" aria-label="menos ${n}">−</button><div style="flex:1;background:#EEF1F8;border-radius:6px;height:14px"><div style="width:${h[i] * 100 / 6}%;height:14px;border-radius:6px;background:${r >= 0 && RV[r][1].includes(i) ? '#D7263D' : i == 5 || i == 4 ? '#15803D' : '#F7821F'}"></div></div><button type="button" class="alt" style="padding:2px 12px" data-p="${i}" aria-label="mais ${n}">+</button></div>`).join('') + '<div class="row"><button type="button" class="or" id="rv">Sortear um revés</button><button type="button" class="alt" id="rz">Desfazer</button></div>' + quadro(r < 0 ? 'Monte a sua vida' : RV[r][0], r < 0 ? 'Distribua até 14 pontos, no máximo 6 em cada barra.' : `${RV[r][2]} Restam <b>${k}%</b> do que você montou. ${k > 85 ? 'Uma vida difícil de derrubar.' : k < 60 ? 'Estava quase tudo numa coisa que a sorte leva.' : 'Doeu, mas há onde se apoiar.'}`, '#C2560C') + '<p><small>Os números são inventados. Em verde, o que Aristóteles acha mais estável.</small></p>';
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const i = +b.dataset.p; if (so < 14 && v[i] < 6) v[i]++; r = -1; go(); }); el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const i = +b.dataset.m; if (v[i] && so > 1) v[i]--; r = -1; go(); }); $('rv').onclick = () => { let n; do n = rnd(0, 4); while (n == r); r = n; go(); }; $('rz').onclick = () => { r = -1; go(); }; }; go();
};
// M6
FW.habito = function (el) {
  let H = [], f = 0; const cl = () => f = Math.max(0, Math.min(100, f)), z = () => { H = [0]; f = 0; }; z(); const faz = b => { if (H.length <= 30) { f += b ? (100 - f) * .075 : -f * .1; cl(); H.push(f); } };
  cena(el, [{ id: 's', bt: 'Hoje eu fiz', on: () => faz(1) }, { id: 'n', bt: 'Hoje eu pulei', c: 'alt', on: () => faz(0) }, { id: 'z', bt: 'Recomeçar', c: 'alt', on: z }], () => {
    const d = H.length - 1, e = Math.round(100 - f * .9); let g = R(40, 14, 306, 116, '#F6F8FD') + T(34, 24, 'força', { fs: 10, a: 'end' }) + T(193, 148, `dia ${d} de 30`, { fs: 12 }) + Pt(H.map((y, i) => [40 + i * 10.2, 130 - y * 1.14]), lr, 3) + C(40 + d * 10.2, 130 - f * 1.14, 5, lr);
    return { f: [360, 154, g], n: d == 0 ? 'Escolha um ato: dizer a verdade, treinar, ouvir antes de falar. Todo dia, faça ou pule.' : `Esforço necessário hoje: <b>${e}%</b>. ${d == 30 ? (f > 75 ? '<b>Virou parte de você.</b> No começo, você agia para ser assim; agora age assim porque é.' : f > 40 ? 'O hábito está nascendo. Mílon ainda carrega um bezerro.' : 'Ainda não pegou. Falta repetição.') : d < 4 ? 'No começo é pesado, e o ato ainda não é “seu”.' : f > 50 ? 'O bezerro cresceu, e você nem notou.' : 'Pular um dia tira pouco. Pular muitos seguidos tira quase tudo.'}<br><small>A curva é um modelo inventado.</small>` }; });
};
FW.meio = function (el) {
  const S_ = [['um colega tira sarro do seu cabelo', 25, 'Uma resposta bem-humorada basta.'], ['alguém humilha um amigo na sua frente', 70, 'Pede firmeza, na hora. Calar seria falta.'], ['derrubaram suco na sua mochila sem querer', 12, 'Quase nada: foi sem querer.'], ['descobriu que o enganaram com dinheiro', 60, 'Indignar-se é justo; e agir, sem violência.']];
  cena(el, [{ id: 'k', r: 'O que aconteceu', op: S_.map(x => x[0]) }, { id: 'r', r: 'sua raiva', a: 0, b: 100, v: 50, fmt: v => v + '%' }], s => {
    const m = S_[s.k][1], d = s.r - m, ok = Math.abs(d) <= 9, x = v => 30 + v * 3, X = (v, y, c) => Ln(x(v), y - 8, x(v), y + 8, c, 4); let g = R(30, 46, 300, 22, '#EEF1F8', { r: 11 }) + (ok ? R(x(m) - 27, 46, 54, 22, '#BFE5CB', { r: 11 }) : '') + X(50, 57, '#C9CFDD') + T(180, 88, 'metade da escala', { fs: 10, c: '#8A94AB' }) + T(30, 34, 'apatia', { a: 'start', fs: 12 }) + T(330, 34, 'fúria', { a: 'end', fs: 12 }) + C(x(s.r), 57, 13, ok ? vd : lr, '#fff', 3);
    return { f: [360, 98, g], n: ok ? `<b>No alvo.</b> ${S_[s.k][2]}${Math.abs(m - 50) > 12 ? ' E repare: o ponto certo <b>não está na metade</b>.' : ''}` : d < 0 ? (m > 40 ? '<b>Falta.</b> Quem não se importa com isto também erra.' : '<b>Um pouco abaixo.</b> Não precisa engolir tudo em silêncio.') : d > 40 ? '<b>Muito excesso.</b> A reação virou um problema maior que o fato.' : '<b>Excesso.</b> Baixe um pouco.' + '<br><small>O alvo desta página é uma opinião. Você poria em outro lugar? Por quê?</small>' };
  });
};
// M7
FW.regimes = function (el) {
  const N = [['monarquia', 'tirania'], ['aristocracia', 'oligarquia'], ['república (<i>politeía</i>)', 'democracia, no sentido dele']], X = [['Um só decide, segue a lei e cuida de todos.', 'Um só decide, e a cidade trabalha para ele. Para Aristóteles, é o pior dos regimes.'], ['Governam os que têm mais virtude, para o bem comum.', 'Governam os ricos, para ficarem mais ricos.'], ['Muitos se revezam, sob leis que valem para todos.', 'A maioria pobre usa o número contra a minoria. Dos regimes desviados, é o menos ruim, diz ele.']], P = ['Se o rei tiver um filho cruel, o que impede a queda para a tirania?', 'Quem decide quem são os “melhores”? Se forem eles mesmos, a oligarquia está perto.', 'O que protege a minoria quando a maioria se cansa da lei?'];
  cena(el, [{ id: 'q', r: 'Quantos governam?', op: ['um', 'poucos', 'muitos'] }, { id: 'b', r: 'A favor de quem?', op: ['de todos', 'de si mesmos'] }], s => { let g = ''; const n = [1, 5, 14][s.q]; for (let i = 0; i < 24; i++) { const g1 = i < n, x = 40 + (i % 12) * 25.5, y = 56 + Math.floor(i / 12) * 56; g += gente(x, y, g1 ? lr : az, .9) + (s.b ? (g1 ? C(x + 11, y - 6, 5, '#F5B700', '#8A6414') : '') : C(x + 11, y - 6, 3, '#F5B700', '#8A6414')); } g += T(180, 136, 'laranja: quem governa · amarelo: quem ganha com as leis', { fs: 11 }); return { f: [360, 142, g], n: `<b>${N[s.q][s.b]}</b><br>${X[s.q][s.b]}<br>${s.b ? 'Que mudança a traria de volta ao bem comum?' : P[s.q]}` }; });
};
// M8
FW.enredo = function (el) {
  folha(el, [{ id: 'h', r: 'O herói', op: ['perfeito em tudo', 'bom, com um defeito', 'cruel'], v: 0 }, { id: 'c', r: 'Cai por causa de', op: ['azar', 'um erro seu', 'sua maldade'] }, { id: 'l', r: 'As cenas se ligam por', op: ['“e depois...”', '“por causa disso...”'] }, { id: 'v', r: 'Perto do fim', op: ['tudo segue igual', 'ele descobre a verdade'] }], s => {
    let pi = 0, me = 0; const m = []; if (s.h == 1) { pi += 35; me += 35; m.push('Ele é como nós: poderia acontecer com qualquer um.'); } else if (s.h == 0) { pi += 15; m.push('Um santo que cai revolta mais do que comove.'); } else m.push('Quando o cruel cai, a plateia acha bem feito.'); if (s.c == 1) { pi += 25; me += 25; m.push('O erro é dele, sem ser maldade: é a <i>hamartía</i>.'); } else if (s.c == 0) { pi += 15; m.push('Azar puro dá pena, mas nada ensina.'); } if (s.l) { pi += 15; me += 20; m.push('Cada cena nasce da anterior, e o medo cresce.'); } else m.push('Fatos soltos: a plateia olha o relógio.'); if (s.v) { pi += 25; me += 20; m.push('O reconhecimento muda o sentido de tudo o que se viu.'); }
    const b = (n, v, c) => `<p style="margin:8px 0 2px"><b>${n}</b></p><div style="background:#EEF1F8;border-radius:6px"><div style="width:${v}%;height:14px;background:${c};border-radius:6px"></div></div>`; return b('piedade', pi, az) + b('medo', me, vm) + '<div style="height:8px"></div>' + quadro(pi + me > 180 ? 'A plateia não respira' : pi + me > 90 ? 'Comove em parte' : 'A plateia boceja', m.join(' '), '#C2560C') + '<p><small>As barras seguem os conselhos da <i>Poética</i>; os números são inventados. Há grandes obras que desobedecem à receita. Lembra-se de alguma?</small></p>'; });
};
FW.flauta = function (el) {
  const O = ['a flauta', 'a única vaga na UTI', 'o prêmio de música', 'a merenda'], P = ['Sophia, que toca melhor', 'Nikolas, que tem menos', 'Priscila, que a fez'];
  const P2 = [['Sophia, que toca melhor', 'Nikolas, que não tem brinquedo', 'Priscila, que a fez'], ['quem é mais importante', 'quem mais precisa', 'quem pagou mais impostos'], ['quem tocou melhor', 'quem é mais pobre', 'quem ensaiou mais horas'], ['quem tirou as melhores notas', 'quem tem mais fome', 'quem ajudou a cozinhar']];
  const X = [['Aristóteles aprova: a flauta existe para ser bem tocada.', 'A necessidade fala alto. Sophia: “ficará muda numa gaveta!”', 'O trabalho dá direito. Nikolas: “e quem nunca teve madeira nem tempo?”'], ['Quase ninguém aceita: diante da morte, o “importante” não conta.', 'Aqui a necessidade parece vencer. Os médicos perguntam também quem tem chance de se salvar.', 'A ideia incomoda. A vida se compra?'], ['Aqui parece óbvio: um prêmio de música premia a música.', 'Se for assim, já não é um prêmio de música: é uma ajuda, que talvez deva existir de outra forma.', 'O esforço merece algo. O mesmo prêmio?'], ['Nota não enche barriga. O critério não combina com o que se reparte.', 'A merenda existe para alimentar: a necessidade é o critério.', 'Merece um obrigado. Mais comida que o faminto?']];
  let s = { o: 0, p: 0 }; el.innerHTML = '<p style="margin:8px 0 4px"><b>O que se reparte</b></p>' + chipsQ('co', O, 0) + '<p style="margin:12px 0 4px"><b>Dou a...</b></p><div id="cp"></div><div id="fo" style="margin-top:10px"></div>';
  const go = () => { $('cp').innerHTML = chipsQ('cpp', P2[s.o], s.p); chipsOn('cpp', v => { s.p = v; go(); }); $('fo').innerHTML = quadro(['O critério: mérito ou talento', 'O critério: necessidade', 'O critério: trabalho ou contribuição'][s.p], X[s.o][s.p], '#C2560C') + quadro('Repare', 'O melhor critério <b>muda com a coisa</b>. Aristóteles pergunta: para que ela existe? Sen pergunta: e quando os três têm razão?', '#15803D'); }; chipsOn('co', v => { s = { o: v, p: 0 }; go(); }); go();
};
