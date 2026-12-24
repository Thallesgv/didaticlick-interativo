// FL09 · Filosofias africanas e indígenas: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414';
const MAAT = [
  ['O juiz aceitou um presente de uma das partes.', 1, 'Um lado passou a pesar mais.'],
  ['A testemunha contou o que viu, mesmo contra o amigo.', 0, 'Verdade, sem favor.'],
  ['O chefe sabia do defeito e disse que estava tudo bem.', 2, 'Escondeu um fato.'],
  ['Quem chegou primeiro foi atendido primeiro, rico ou pobre.', 0, 'A mesma medida para todos.'],
  ['O filho do diretor colou e não teve a prova anulada.', 1, 'A mesma falta, com pesos diferentes.'],
  ['O perfil publicou uma foto antiga como se fosse de hoje.', 2, 'O fato foi falsificado.'],
  ['A comerciante usa uma balança que marca cem gramas a mais.', 2, 'A própria medida mente. O camponês falava disso ao pé da letra.'],
  ['O árbitro voltou atrás ao ver que errou.', 0, 'Corrigir a medida também é endireitá-la.'],
  ['Só ouviram um dos lados e já deram a sentença.', 1, 'Um dos pratos ficou vazio.'],
  ['A lei multa o pobre e perdoa a dívida do rico no mesmo caso.', 1, 'Dois pesos para uma mesma falta.']];
const UBUN = [
  ['Você só vale pelo que conquistou sozinho.', 0, 'Os outros sumiram da frase.'],
  ['Quando você melhora, a turma melhora; quando a turma melhora, você também.', 2, 'Cada um por meio dos outros.'],
  ['Cale-se: aqui o grupo pensa por você.', 1, 'A pessoa sumiu.'],
  ['Ninguém me ajudou, não devo nada a ninguém.', 0, 'E quem lhe ensinou a falar?'],
  ['Humilhar alguém diminui também quem humilha.', 2, 'O que faço ao outro volta sobre o que sou.'],
  ['Se a maioria quer, a minoria que aguente.', 1, 'Maioria não é o mesmo que “nós”.'],
  ['Aprendi a ser gente com a minha avó, e agora ensino o meu irmão.', 2, 'O fio passa de pessoa a pessoa.'],
  ['O problema dele não é meu.', 0, 'Corta o fio.'],
  ['Desista do seu sonho, a família já decidiu.', 1, 'O nós engoliu o eu.'],
  ['Discorde à vontade: sem a sua voz, a roda fica menor.', 2, 'O nós precisa de cada um.']];
const VOLT = [
  ['O trânsito da cidade está bom, diz quem só olha a rua de casa.', 0, 'Viu uma rua e falou da cidade.'],
  ['Desta janela, vejo três carros parados.', 1, 'Afirma só o que viu.'],
  ['Provei uma manga azeda; manga é azeda.', 0, 'Uma manga não são todas.'],
  ['Do meu lado, o chapéu parece vermelho.', 1, 'Disse de onde olha. Assim não há briga.'],
  ['Ela não respondeu à mensagem: está com raiva de mim.', 0, 'Pode estar dormindo, sem sinal, ocupada.'],
  ['Contei todos os alunos: hoje vieram vinte e oito.', 1, 'Olhou o todo antes de falar.'],
  ['O vídeo de dez segundos mostra quem começou a briga.', 0, 'E antes dos dez segundos?'],
  ['Nas duas vezes em que fui, a loja estava fechada.', 1, 'Não disse que ela está sempre fechada.'],
  ['Conheci dois turistas mal-educados. Aquele povo é assim.', 0, 'Dois não são um povo.'],
  ['Ouvi só um lado, então ainda não sei quem tem razão.', 1, 'Sabe que falta a volta.']];
const AFRI = [
  ['Todos são criaturas inteligentes; logo, ninguém pode ser dono de outro.', 0, 'É a crítica da <i>Hatata</i> à escravidão.'],
  ['A mente conhece a dor, mas quem sente é o corpo.', 1, 'É a tese de 1734.'],
  ['Escreva o nome do ancião: quem pensa é ele, e não “a aldeia”.', 2, 'Por isso ele gravava e identificava cada sábio.'],
  ['Filho, ouve o ignorante como ouves o sábio.', 3, 'São conselhos do Egito antigo.'],
  ['Cada religião jura ser a única certa. Quem será o juiz? A luz que está em todos.', 0, 'Foi a pergunta da caverna.'],
  ['Se a mente não tem partes, nada pode tocá-la.', 1, 'Leva Descartes a sério e tira a consequência.'],
  ['Há sábios que repetem o costume e sábios que o examinam.', 2, 'Sábio popular e sábio filosófico.'],
  ['Não te orgulhes do que sabes: o fim da arte ninguém alcança.', 3, 'O velho ministro ensina a modéstia.'],
  ['Marido e mulher não são patrão e serva.', 0, 'Ele escreveu isso ao falar de Hirut.'],
  ['Que direitos têm os negros na Europa? Vou defendê-los na universidade.', 1, 'Foi o tema de 1729, cujo texto se perdeu.']];
const ETNO = [
  ['Eles nem usam garfo. Coitados, ainda não evoluíram.', 0, 'O garfo virou medida da humanidade.'],
  ['Por que enterram os mortos sentados? E nós, por que deitados?', 2, 'Pergunta e volta a pergunta para si.'],
  ['Lá as meninas não estudam? Cada povo com seus costumes.', 1, 'E o que dizem as meninas de lá?'],
  ['Música de verdade é a nossa.', 0, 'O próprio gosto virou régua.'],
  ['Acho cruel. Vou ouvir gente de lá que é contra e ver se aqui fazemos algo parecido.', 2, 'Julga com cuidado e com a mesma medida.'],
  ['Se eles se matam entre si, não é da minha conta.', 1, 'Lava as mãos.'],
  ['Povo sem relógio é povo preguiçoso.', 0, 'Confunde outro ritmo com defeito.'],
  ['Eles acham estranho pôr os velhos em asilos. Será que têm razão?', 2, 'Aceita ser olhado.'],
  ['Não se deve ter opinião nenhuma sobre a vida dos outros povos.', 1, 'Nem a favor de quem sofre?'],
  ['Falam uma língua sem graça, parece barulho.', 0, 'Os gregos diziam o mesmo: “bárbaro” é quem faz “bar-bar”.']];
const ONCA = [
  ['Que boa cerveja escorre daquele caçador!', 1, 'O sangue é, para ela, cauim.'],
  ['Vamos dançar na casa grande, lá onde o chão é fresco.', 3, 'O barreiro é a casa de cerimônias.'],
  ['Cuidado, há uma onça perto do igarapé.', 0, 'Para si mesma, a onça não é onça: é gente.'],
  ['O peixe está no ponto, bem assado, e se mexendo!', 2, 'São os vermes da carne podre.'],
  ['Tomei cauim demais ontem, depois da caçada.', 1, 'Bebeu sangue.'],
  ['Eca, essa carne está cheia de vermes.', 0, 'Para nós, estragou.'],
  ['Pintaram o salão de festas com um barro lindo.', 3, 'O lamaçal é o salão.'],
  ['Senti lá do alto o cheiro do almoço de três dias.', 2, 'Para ele, é comida pronta.'],
  ['Só vejo um barreiro cheio de pegadas.', 0, 'Quem vê lama somos nós.'],
  ['Aquele porco de duas pernas nem me viu chegar.', 1, 'Dizem que ela nos vê como caça.']];
const RECU = [
  ['Este morro vale três milhões de toneladas de ferro.', 0, 'A pergunta é quanto rende.'],
  ['Hoje a serra acordou de cara fechada: melhor não plantar.', 1, 'Krenak conta que uma aldeia lê assim o rosto da serra Takukrak.'],
  ['A floresta em pé dá mais lucro que derrubada.', 0, 'Protege, mas ainda pela conta. É um aliado ou um risco?'],
  ['Pedimos licença ao rio antes de entrar.', 1, 'Só se pede licença a alguém.'],
  ['Precisamos gerir o estoque de peixes.', 0, 'Peixe virou estoque.'],
  ['Watu está doente, e nós estamos de luto.', 1, 'Foi o que sentiram os Krenak com a lama no rio Doce.'],
  ['Terra parada é desperdício.', 0, 'Parada para quem?'],
  ['A terra dá, a terra quer.', 1, 'Frase que Nêgo Bispo aprendeu com Mãe Joana: há troca.'],
  ['Quanto custa o metro cúbico desta água?', 0, 'Pode ser uma pergunta necessária; não pode ser a única.'],
  ['Aquela árvore viu nascer a minha avó.', 1, 'Tem lugar na família.']];
const IDEI = [
  ['Dormem muito, mas só sonham consigo mesmos.', 0, 'É o que ele diz do povo da mercadoria.'],
  ['Pergunte ao meu avô, o rio, como ele está.', 1, 'Watu, o rio Doce.'],
  ['Dois rios se encontram e nenhum deixa de ser.', 2, 'É a confluência.'],
  ['Chamamos de selvagem o que apenas não é nosso.', 3, '“Dos canibais”.'],
  ['Eu perco humanidade quando tiro a sua.', 4, 'É a ideia de ubuntu.'],
  ['Se os xamãs acabarem, quem vai segurar o céu?', 0, 'É o aviso de <i>A queda do céu</i>.'],
  ['Já que vamos cair, vamos inventar paraquedas coloridos.', 1, 'Uma das ideias para adiar o fim do mundo.'],
  ['Começo, meio e começo: a neta continua a avó.', 2, 'A vida é uma roda.'],
  ['Eles se espantaram com os nossos pobres. E nós, não?', 3, 'É a lição de Rouen.'],
  ['Conte toda a verdade em público, e talvez possamos recomeçar.', 4, 'Foi a aposta da Comissão que ele presidiu.']];

// M1
FW.maat = function (el) {
  cena(el, [{ id: 'j', r: 'O juiz', op: ['deixa a balança livre', 'encosta o dedo no lado do rico'] }, { id: 'p', r: 'provas do camponês', a: 0, b: 6, v: 4 }, { id: 'q', r: 'provas do dono do pano', a: 0, b: 6, v: 1 }], s => {
    const d = Math.max(-1, Math.min(1, (s.q - s.p + (s.j ? 5 : 0)) / 6)) * .32, X = 180, Y = 40, L = 104, ax = X - L * Math.cos(d), ay = Y - L * Math.sin(d), bx = X + L * Math.cos(d), by = Y + L * Math.sin(d);
    const prato = (x, y, n, c, k) => Ln(x, y, x - 34, y + 62, nv, 1.5) + Ln(x, y, x + 34, y + 62, nv, 1.5) + `<path d="M${x - 40} ${y + 62} h80 q-12 18 -40 18 q-28 0 -40 -18z" fill="#EEF1F8" stroke="${nv}" stroke-width="2"/>` + Array.from({ length: n }, (_, i) => C(x - 21 + (i % 4) * 14, y + 55 - Math.floor(i / 4) * 13, 6.5, c)).join('') + T(x, y + 98, k, { fs: 12 });
    const g = R(X - 4, Y, 8, 126, ma) + R(X - 40, Y + 124, 80, 8, ma) + Ln(ax, ay, bx, by, nv, 5) + C(X, Y, 7, lr) + prato(ax, ay, s.p, vd, 'camponês') + prato(bx, by, s.q, az, 'dono do pano') + (s.j ? `<path d="M${bx + 6} ${by - 34} v24 l-5 6 l14 0 l4 -8 v-22z" fill="${vm}"/>` + T(bx + 6, by - 40 > 12 ? by - 40 : 12, 'dedo do juiz', { fs: 11, c: vm }) : '');
    return { f: [360, 190, g], n: !s.j ? (s.p > s.q ? 'A balança pende para o <b>camponês</b>, por causa das provas. É assim que deve ser: quem decide são os pesos.' : s.p < s.q ? 'Agora as provas favorecem o outro. Maat não é torcer pelo pobre: é não mexer no prato.' : 'Empate. O juiz honesto procura <b>mais provas</b>, e não um favor.') : d > 0 ? `O dedo pesa mais que ${s.p > s.q ? 'as provas' : 'qualquer conversa'}. “Diga Maat, faça Maat!”, gritaria o camponês.` : d < 0 ? 'Mesmo com o dedo, as provas venceram. O resultado foi certo, e a balança continua <b>suja</b>: no próximo caso, quem confia nela?' : 'O dedo escondeu a diferença: parece empate, e não é.' }; });
};
// M2
FW.fios = function (el) {
  const N = [['o seu nome', 'Alguém o escolheu.'], ['a sua língua', 'Aprendida no colo.'], ['andar', 'Alguém segurou as suas mãos.'], ['ler', 'Quem lhe ensinou as letras?'], ['a comida de hoje', 'Plantada, levada e preparada por muitos.'], ['a música de que gosta', 'Alguém a fez, alguém a mostrou.'], ['uma piada interna', 'Só existe com o outro.'], ['a sua coragem', 'Talvez venha de alguém que acreditou.']]; const off = new Set(); let u = -1;
  const go = () => { const n = off.size; let g = R(0, 0, 360, 200, '#F5F7FC', { r: 8 }); N.forEach((x, i) => { const a = i / N.length * 2 * Math.PI - Math.PI / 2, px = 180 + 142 * Math.cos(a), py = 104 + 74 * Math.sin(a); if (!off.has(i)) g += Ln(180, 100, px, py, lr, 2.5) + gente(px, py + 14, az, .9); else g += Ln(180, 100, 180 + 34 * Math.cos(a), 100 + 24 * Math.sin(a), '#C9CFDD', 1.5, '3 4'); }); g += `<g opacity="${Math.max(.15, 1 - n * .11)}">` + gente(180, 132, nv, 1.9) + '</g>';
    el.innerHTML = `<div class="fig">${SVG(360, 200, g)}</div><div class="chips">` + N.map((x, i) => `<button type="button" data-i="${i}" class="${off.has(i) ? '' : 'on'}" ${off.has(i) ? 'style="text-decoration:line-through;opacity:.6"' : ''}>${x[0]}</button>`).join('') + '</div>' + quadro(n == 0 ? 'Todos os fios' : n < 8 ? `Fios cortados: ${n} de 8` : 'Sem nenhum fio', n == 0 ? 'Cada fio é algo que chegou até você por alguém. Corte um.' : n < 8 ? `${u >= 0 && off.has(u) ? `<b>${N[u][0]}</b>: ${N[u][1]} ` : ''}O que sobra de você?` : 'Sem nome, sem língua, sem ninguém. Quem ficou no meio? É a pergunta de <b>ubuntu</b>. E a pergunta de volta: se fossem <b>só</b> os fios, quem os cortou?', n == 8 ? vd : '#C2560C');
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; off.has(i) ? off.delete(i) : off.add(i); u = i; go(); }); }; go();
};
FW.restaurar = function (el) {
  const K = ['muro pichado', 'boato no grupo', 'celular furtado'], F = ['a vizinha que passou a noite limpando', 'a colega de quem se falou', 'o dono do celular, que perdeu as fotos'], P = ['suspensão', 'suspensão', 'polícia e processo'], A = ['pintar o muro junto com ela', 'desmentir no mesmo grupo e conversar com ela', 'devolver ou pagar, e ouvir o que se perdeu'];
  folha(el, [{ id: 'k', r: 'O caso', op: K }, { id: 'm', r: 'O caminho', op: ['só punir', 'só pedir desculpas', 'reparar o dano', 'reparar e acompanhar'] }, { id: 'v', r: 'Quem foi ferido', op: ['aceita conversar', 'não quer encontro'] }], s => quadro('Quem foi ferido', F[s.k][0].toUpperCase() + F[s.k].slice(1) + '. ' + [`Resultado: ${P[s.k]}. A regra foi afirmada, mas <b>ninguém perguntou</b> do que essa pessoa precisa.`, 'Ouviu uma frase. Pode ajudar ou soar vazia: o dano continua lá.', s.v ? 'O dano pode ser reparado <b>sem</b> encontro, por meio de outra pessoa.' : `Foi ouvida. Combinou-se: ${A[s.k]}.`, s.v ? 'O dano é reparado a distância, e alguém confere se ela está bem.' : `Combinou-se: ${A[s.k]}. Um mês depois, todos se reúnem de novo.`][s.m], '#C2560C') + quadro('Quem feriu', ['Cumpre a pena. Talvez aprenda; talvez só fique com raiva.', 'Saiu barato. Entendeu o que fez?', 'Vê de perto o que causou e faz algo a respeito.', 'Vê o que causou, conserta e tem apoio para não repetir.'][s.m], az) + quadro('Pergunta', s.v && s.m > 1 ? 'Ninguém pode ser <b>obrigado</b> a perdoar ou a encontrar quem o feriu.' : s.k == 2 ? 'Num crime, a reparação substitui o processo ou só o acompanha? O que mudaria se tivesse havido violência?' : 'O que faltaria para você achar justo?', vd));
};
// M3
FW.chapeu = function (el) {
  cena(el, [{ id: 'a', r: 'vizinho 1', a: 0, b: 350, v: 0, st: 10, u: '°' }, { id: 'c', r: 'vizinho 2', a: 0, b: 350, v: 180, st: 10, u: '°' }], s => {
    const cx = 180, cy = 96, ve = a => { const x = Math.cos(a * Math.PI / 180); return Math.abs(x) < .2 ? 2 : x < 0 ? 0 : 1; }, N = ['branco', 'vermelho', 'as duas cores'], F = ['#fff', vm]; let g = R(0, 0, 360, 200, '#E3EFD9', { r: 8 });
    g += `<ellipse cx="${cx}" cy="${cy}" rx="46" ry="40" fill="none" stroke="${nv}" stroke-width="1.5"/><path d="M${cx} ${cy - 40} A46 40 0 0 0 ${cx} ${cy + 40}z" fill="#fff" stroke="${nv}"/><path d="M${cx} ${cy - 40} A46 40 0 0 1 ${cx} ${cy + 40}z" fill="${vm}" stroke="${nv}"/><ellipse cx="${cx}" cy="${cy}" rx="19" ry="16" fill="none" stroke="${nv}" stroke-width="1.5"/>` + T(cx, 14, 'o chapéu, visto de cima', { fs: 11, c: '#66708A' });
    [[s.a, az, 1], [s.c, lr, 2]].forEach(([a, c, n]) => { const q = a * Math.PI / 180, x = cx + 132 * Math.cos(q), y = cy + 72 * Math.sin(q); g += Ln(x, y, cx + 56 * Math.cos(q), cy + 48 * Math.sin(q), c, 2, '5 5') + C(x, y, 12, c) + T(x, y + 5, n, { c: '#fff', fs: 13 }); });
    const u = ve(s.a), w = ve(s.c); return { f: [360, 200, g], n: `Vizinho 1: “É <b>${N[u]}</b>!” Vizinho 2: “É <b>${N[w]}</b>!” ` + (u == 2 && w == 2 ? 'Os dois acharam o lugar de onde se vê tudo. Acabou a briga.' : u == 2 || w == 2 ? 'Um deles achou o lugar de onde aparecem as duas. Como convencer o outro? Chamando-o para vir ver.' : u == w ? 'Concordam, e <b>os dois erram</b> se disserem “é todo assim”. Concordar não basta.' : 'Discordam, e cada um viu bem. Falta dar a volta.') }; });
};
// M4
FW.caverna = function (el) {
  const K = ['escravidão', 'jejum obrigatório', 'marido manda', 'só a minha religião'], X = [['“Está escrito que se pode.”', 'Não: fere quem é igual. Se fosse para todos, eu também poderia ser vendido.', 'Quem vende e quem compra. Nunca quem é vendido.', 'Rejeitado. Isso foi acrescentado por pessoas.'], ['“É a vontade de Deus.”', 'A natureza dá fome todos os dias. Por que mandaria calá-la?', 'Quem define os dias e fiscaliza.', 'Ele rejeita a obrigação. Um fiel responderia: jejuar por escolha <b>educa</b> a vontade. E você?'], ['“Sempre foi assim.”', 'Os dois têm a mesma razão. De onde viria o comando?', 'O marido.', 'Rejeitado: “são iguais no casamento”.'], ['“Meu mestre garantiu.”', 'O mestre do outro garante o contrário. Os dois não podem estar certos em tudo.', 'Quem ganha seguidores.', 'Fica o que concorda com a razão de todos. O resto, cada um deve examinar.']];
  folha(el, [{ id: 'k', r: 'O costume', op: K }, { id: 'q', r: 'A pergunta', op: ['em que se apoia?', 'concorda com a razão?', 'a quem serve?', 'veredito'] }], s => { const g = R(0, 0, 360, 110, '#1B1530', { r: 8 }) + `<path d="M60 110 Q70 20 180 18 Q290 20 300 110z" fill="#3A2C4F"/>` + `<circle cx="180" cy="74" r="${22 + s.q * 12}" fill="#FFE9B0" opacity=".28"/>` + gente(166, 104, '#FFE9B0', 1.15) + R(188, 92, 22, 12, lr, { r: 2 }) + Ln(199, 92, 199, 104, '#fff', 1.5) + C(236, 98, 5, lr) + C(236, 92, 3, '#FFE066'); return `<div class="fig">${SVG(360, 110, g)}</div>` + quadro(['Em que se apoia?', 'Concorda com a razão?', 'A quem serve?', 'Veredito da caverna'][s.q], X[s.k][s.q], ['#66708A', az, '#C2560C', vd][s.q]) + '<p><small>As respostas resumem o espírito da <i>Hatata</i>; as palavras são nossas.</small></p>'; });
};
FW.dor = function (el) {
  folha(el, [{ id: 'p', r: 'Quem sente a dor no pé?', op: ['o corpo (Amo)', 'a mente (Descartes)', 'os dois são um só'] }, { id: 'q', r: 'Teste a resposta', op: ['a pedra no pé', 'anestesia', 'pé que já não existe'] }], s => { const g = R(0, 0, 360, 130, '#F5F7FC', { r: 8 }) + gente(150, 116, s.p == 0 ? lr : nv, 2.3) + (s.p != 0 ? C(150, 47, 13, lr) : '') + (s.q == 2 ? C(161, 116, 9, 'none', vm, 2) : `<polygon points="162,120 172,106 184,120" fill="#8A94AB"/>`) + T(262, 50, ['sente: corpo', 'sente: mente', 'sente: a pessoa'][s.p], { fs: 14, c: '#C2560C' }) + T(262, 72, ['a mente fica sabendo', 'o corpo avisa', 'inteira'][s.p], { fs: 12 }) + Ln(20, 121, 340, 121, '#C9CFDD', 3); return `<div class="fig">${SVG(360, 130, g)}</div>` + quadro('Explica bem?', [['Sim. A pedra toca o corpo, que tem partes; a mente só toma conhecimento.', 'Bem: o corpo foi desligado, não há o que sentir. Mas o pé anestesiado continua sendo <b>corpo</b>...', 'É difícil! Há pessoas que sentem dor num pé amputado. Que corpo sente ali?'], ['O pé manda um sinal; quem sofre é a mente. Mas como algo <b>sem partes</b> é tocado? É a pergunta de Amo.', 'Bem: o sinal não chega à mente.', 'Bem: a mente recebe um sinal enganoso.'], ['Sem mistério: quem pisa e quem sofre são a mesma pessoa.', 'O remédio age no corpo, e a dor some: bom sinal de que são um só.', 'O cérebro ainda guarda um mapa do pé. Falta explicar por que isso <b>dói</b>, em vez de só acontecer.']][s.p][s.q], '#C2560C') + quadro('Guarde', 'Nenhuma resposta passa em tudo sem esforço. Por isso a questão que Amo discutiu em 1734 continua aberta.', vd); });
};
// M5
FW.visita = function (el) {
  const K = ['celular no jantar', 'academia de ginástica', 'cachorro de roupa', 'casa vazia e gente na rua'], X = [['A família se reúne, e cada um conversa com alguém que não está ali.', 'Todos inclinam a cabeça diante de uma placa luminosa. Suponho que rezem.', 'Durante a refeição, consultam o seu oráculo, que lhes diz o que desejar.'], ['Pessoas pagam para levantar pesos e pô-los no mesmo lugar.', 'Correm muito, sem sair do lugar. Ninguém as persegue.', 'É um templo do corpo, com espelhos no lugar de imagens.'], ['Vestem um animal que já tem pelo.', 'Falam com ele como com um filho, e ele tem médico. Outros bichos, comem.', 'É um parente de quatro patas. Os outros não tiveram a mesma sorte.'], ['Há casas sem ninguém e pessoas sem casa, na mesma rua.', 'Perguntei por que uns não entram nas outras. Riram de mim.', 'Um papel guardado numa gaveta impede a entrada. O papel é muito respeitado.']];
  folha(el, [{ id: 'k', r: 'A cena', op: K }, { id: 'q', r: 'Quem descreve', op: ['um visitante de Rouen', 'um viajante apressado', 'um estudioso dos nacirema'] }], s => quadro('No caderno', `<span style="font-size:17px;color:#0E2354">“${X[s.k][s.q]}”</span>`, '#C2560C') + quadro('E a nossa explicação?', ['Boa pergunta: por que mesmo fazemos assim?', 'Há razões: saúde, prazer. Mas o visitante não errou nos fatos.', 'O que faz de um bicho parente e de outro, comida?', 'Existem leis, compra, herança. Elas <b>explicam</b>. Também <b>justificam</b>?'][s.k], vd));
};
FW.regua = function (el) {
  const P = [['Povo da Torre', nv], ['Povo do Rio', az], ['Povo da Estrada', lr]], M = [['máquinas que possui', [9, 2, 5]], ['horas livres por dia', [3, 8, 5]], ['floresta que deixou em pé', [1, 9, 4]], ['línguas que cada um fala', [1, 4, 8]], ['gente que dorme sozinha na rua', [2, 9, 6]]];
  cena(el, [{ id: 'k', r: 'A medida', op: M.map(x => x[0]) }], s => { const v = M[s.k][1], o = [0, 1, 2].sort((a, b) => v[b] - v[a]); let g = ''; o.forEach((i, k) => { const y = 16 + k * 44; g += T(12, y + 20, P[i][0], { a: 'start', fs: 13 }) + R(140, y, v[i] * 21, 28, P[i][1], { r: 4 }) + (k == 0 ? T(148 + v[i] * 21, y + 20, '1º', { a: 'start', fs: 14, c: '#C2560C' }) : ''); }); return { f: [360, 146, g], n: `Por esta medida, o mais “avançado” é o <b>${P[o[0]][0]}</b>. ` + ['Foi a régua do século XIX. Quem a escolheu tinha muitas máquinas.', 'Tempo para conversar, ensinar, festejar. Não conta como riqueza?', 'E se a pergunta fosse feita daqui a cem anos?', 'Quem vive em viagem aprende a língua dos outros.', 'Aqui a barra maior quer dizer <b>menos</b> gente abandonada. Quem escolhe a medida escolhe o vencedor.'][s.k] }; });
};
// M6
FW.onca = function (el) {
  const Q = ['a gente', 'a onça', 'o urubu', 'a anta'];
  cena(el, [{ id: 'q', r: 'Quem olha', op: Q }, { id: 'c', r: 'Para onde', op: ['uma poça vermelha', 'um lamaçal', 'carne velha', 'o espelho d’água'] }], s => {
    const V = [['sangue', 'cauim', 'sangue de caça', 'sangue'], ['um barreiro de lama', 'um barreiro', 'um barreiro', 'a casa de cerimônias'], ['vermes, comida estragada', 'carne ruim', 'peixe assado', 'algo que não se come'], ['uma pessoa', 'uma pessoa', 'uma pessoa', 'uma pessoa']][s.c][s.q], fe = (s.q == 1 && s.c == 0) || (s.q == 2 && s.c == 2) || (s.q == 3 && s.c == 1), f = ['#EAF1FF', '#FFF3D6', '#EFE6F7', '#E3F3E6'][s.q]; let g = R(0, 0, 360, 170, f, { r: 8 });
    if (s.c == 3) g += `<ellipse cx="210" cy="134" rx="96" ry="22" fill="#9CC8EE"/>` + gente(210, 126, nv, 1.7) + T(210, 152, 'o reflexo', { fs: 11 });
    else if (s.c == 0) g += fe ? `<path d="M176 74 h70 q8 44 -20 56 h-30 q-28 -12 -20 -56z" fill="${ma}"/><ellipse cx="211" cy="74" rx="35" ry="9" fill="#F4D9A0"/>` : `<path d="M150 124 q10 -26 46 -18 q50 -14 74 14 q8 24 -50 24 q-70 2 -70 -20z" fill="${vm}"/>`;
    else if (s.c == 1) g += fe ? `<polygon points="120,92 210,36 300,92" fill="${ma}"/>` + R(136, 92, 148, 48, '#D9B36C') + R(196, 104, 28, 36, '#6B4A2B') + [150, 250, 268].map(x => gente(x, 140, nv, .8)).join('') : `<ellipse cx="210" cy="120" rx="92" ry="26" fill="#7A5A38"/><ellipse cx="196" cy="116" rx="40" ry="9" fill="#5E4327"/>` + C(240, 128, 5, '#5E4327') + C(258, 118, 4, '#5E4327');
    else g += fe ? `<ellipse cx="210" cy="126" rx="80" ry="14" fill="#fff" stroke="${nv}"/><path d="M160 116 q40 -30 84 0 l22 -14 v28 l-22 -14 q-44 28 -84 0z" fill="${lr}"/>` + C(178, 113, 3, nv) : `<path d="M140 130 q0 -50 70 -46 q74 4 70 46z" fill="#9A5B5B"/>` + [160, 190, 220, 250].map((x, i) => Pt([[x, 112], [x + 5, 106 + i % 2 * 4], [x + 11, 112]], '#fff', 4)).join('');
    g += gente(56, 134, lr, 1.7) + T(56, 156, Q[s.q], { fs: 13, c: '#C2560C' }) + T(56, 66, '“eu sou gente”', { fs: 11 });
    return { f: [360, 170, g], n: s.c == 3 ? '<b>Uma pessoa.</b> Cada um, ao olhar para si, vê gente. É nisso que todos se parecem.' : `${Q[s.q][0].toUpperCase() + Q[s.q].slice(1)} vê: <b>${V}</b>.` + (fe ? ' Não é engano nem opinião. Para aquele corpo, é isso que está ali.' : ' Mude quem olha.') }; });
};
// M7
FW.mercadoria = function (el) {
  cena(el, [{ id: 'm', r: 'O que se faz', op: ['juntar', 'fazer circular'] }, { id: 'n', r: 'coisas que chegam', a: 0, b: 40, v: 8 }], s => { let g = R(0, 0, 360, 170, '#EAF3E6', { r: 8 }); const arv = 9 - Math.floor(s.n * (s.m ? .06 : .2)); for (let i = 0; i < 9; i++) { const x = 20 + i * 40; g += i < arv ? R(x - 3, 26, 6, 22, '#6B4A2B') + C(x, 20, 13, '#2E6B3A') : R(x - 4, 42, 8, 6, '#6B4A2B'); }
    if (s.m) { for (let k = 0; k < 6; k++) { const a = k / 6 * 2 * Math.PI, x = 180 + 118 * Math.cos(a), y = 116 + 34 * Math.sin(a); g += gente(x, y + 12, k ? nv : lr, .95); } const v = Math.min(12, Math.ceil(s.n / 3)); for (let i = 0; i < v; i++) { const a = i / v * 2 * Math.PI + .3; g += R(180 + 84 * Math.cos(a) - 4, 112 + 22 * Math.sin(a) - 4, 8, 8, ma, { r: 1 }); } }
    else { g += gente(180, 156, lr, 1.35); for (let i = 0; i < s.n; i++) { const l = i % 2, k = Math.floor(i / 2); g += R(l ? 200 + (k % 5) * 15 : 148 - (k % 5) * 15, 143 - Math.floor(k / 5) * 14, 13, 12, [ma, az, vm, '#8A94AB'][i % 4], { r: 1 }); } }
    return { f: [360, 170, g], n: s.m ? (s.n < 4 ? 'Pouca coisa e muita conversa.' : 'As coisas passam de mão em mão e fazem <b>amizade</b>. Quem é grande aqui não é quem tem, é quem dá.') + ' As pessoas morrem; as coisas não prendem ninguém.' : s.n < 6 ? 'Cabe numa bolsa. Você ainda vê a floresta.' : s.n < 24 ? 'A pilha cresce, e cada coisa veio de algum lugar: olhe as <b>árvores</b>.' : 'Cercado. “Seu pensamento cravou-se nelas”, diria Kopenawa. Quando você morrer, de quem será a briga?' }; });
};
FW.ceu = function (el) {
  cena(el, [{ id: 'f', r: 'floresta em pé', a: 0, b: 10, v: 10, fmt: v => v * 10 + '%' }, { id: 'x', r: 'xamãs que sonham', a: 0, b: 6, v: 6 }], s => { const k = (s.f / 10 + s.x / 6) / 2, y = 22 + (1 - k) * 92; let g = R(0, 0, 360, 200, '#FFF7E8', { r: 8 }) + `<path d="M0 0 H360 V${y} q-45 ${14 + (1 - k) * 14} -90 0 t-90 0 t-90 0 t-90 0z" fill="${k > .6 ? '#9CC8EE' : k > .3 ? '#8C93C9' : '#5A4A78'}"/>` + R(0, 176, 360, 24, '#7A5A38'); for (let i = 0; i < 10; i++) { const x = 18 + i * 36, h = Math.min(46, 170 - y - 16); g += i < s.f ? R(x - 3, 176 - Math.max(8, h * .6), 6, Math.max(8, h * .6), '#6B4A2B') + C(x, 176 - Math.max(10, h * .75), 11, '#2E6B3A') : R(x - 4, 171, 8, 6, '#6B4A2B'); } for (let i = 0; i < s.x; i++) { const x = 36 + i * 58, top = 176; g += Ln(x, 146, x, y + 8, '#F2B705', 2, '3 5') + gente(x, top, lr, 1); } if (k < .35) g += Pt([[120, 10], [134, y * .5], [122, y * .7], [138, y]], '#fff', 2) + Pt([[250, 6], [238, y * .5], [252, y - 4]], '#fff', 2); return { f: [360, 200, g], n: k > .9 ? 'O céu está alto. Os xamãs sonham, os <b>xapiri</b> dançam e trabalham.' : k > .6 ? 'Desceu um pouco. Quem mora longe nem percebeu.' : k > .3 ? 'Mais baixo e mais quente. A ciência do clima falaria em chuva que falta; Kopenawa, em xapiri que fogem.' : k > 0 ? 'Rachou. “Vai desabar”, avisa ele, e sobre <b>todos</b>: a cidade também está embaixo.' : '<b>Sem floresta e sem xamãs.</b> Já aconteceu uma vez, contam os yanomami. Volte os controles: ainda dá.' }; });
};
// M8
FW.rio = function (el) {
  const V = ['o rio, por um morador', 'a construtora', 'quem precisa da estrada', 'o juiz'], X = [['Que o entulho saia do meu leito e que eu possa correr.', 'Eu já estava aqui. A Constituição diz que tenho direito a existir e a me regenerar.', 'Que quem fala por mim queira só a <b>sua</b> terra seca.'], ['Terminar a obra.', 'A estrada é útil a muitos, e o entulho tinha de ir para algum lugar.', 'Não houve estudo de impacto. Por quê?'], ['Chegar ao hospital em meia hora, e não em duas.', 'Gente também tem direitos.', 'A estrada precisava mesmo passar por dentro do rio?'], ['Decidir sem jogar fora nenhum dos lados.', 'Na dúvida sobre um dano grave, quem faz a obra deve provar que ele não existe.', 'Sentença que ninguém cumpre protege quem?']];
  folha(el, [{ id: 'v', r: 'Quem fala', op: V }, { id: 'q', r: 'A pergunta', op: ['o que você quer?', 'qual é a sua razão?', 'qual é o seu ponto fraco?'] }], s => { const l = s.v == 0 ? 60 : s.v == 1 ? 26 : 40; const g = R(0, 0, 360, 96, '#E3F3E6', { r: 8 }) + `<path d="M0 ${54 - l / 2} q60 -18 120 0 t120 0 t120 0 v${l} q-60 18 -120 0 t-120 0 t-120 0z" fill="#7FB8E8"/>` + (s.v == 1 ? [40, 74, 110, 146, 182, 216].map((x, i) => `<polygon points="${x},${78 + i % 2 * 5} ${x + 14},${62 + i % 3 * 3} ${x + 30},${80}" fill="#8A7A66"/>`).join('') : '') + T(300, 20, 'rio Vilcabamba', { fs: 11 }); return `<div class="fig">${SVG(360, 96, g)}</div>` + quadro(V[s.v][0].toUpperCase() + V[s.v].slice(1), `<span style="font-size:17px;color:#0E2354">“${X[s.v][s.q]}”</span>`, [az, ma, '#C2560C', vd][s.v]) + quadro('Você decide', ['Uma saída que quase ninguém propôs: a estrada <b>e</b> o rio, com o entulho retirado. Quem paga?', 'O que você perguntaria à parte que mais lhe agrada?', 'Se todos têm um ponto fraco, isso quer dizer que todos têm a mesma razão?'][s.q], vd) + '<p><small>As falas são inventadas a partir do caso real de 2011.</small></p>'; });
};
