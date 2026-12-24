// FL04 · Sócrates e os sofistas: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D';
const dec = (x, n = 1) => x.toFixed(n).replace('.', ',');
const PHYN = [
  ['A moeda do país é o real.', 1, 'Já foi o cruzeiro e o cruzado: foi uma decisão.'],
  ['O ferro enferruja no ar úmido.', 0, 'Acontece em qualquer país.'],
  ['O futebol tem onze jogadores de cada lado.', 1, 'É uma regra do jogo; o futsal tem cinco.'],
  ['Todo ser humano nasce de outros seres humanos.', 0, 'Nenhuma lei decidiu isso.'],
  ['O ano novo começa em 1º de janeiro.', 1, 'O ano novo chinês cai em outra data.'],
  ['A Lua provoca as marés.', 0, 'Era assim antes de haver gente.'],
  ['No Brasil, vota-se a partir dos 16 anos.', 1, 'A idade está na Constituição e poderia ser outra.'],
  ['A palavra “mesa” quer dizer mesa.', 1, 'Em inglês se diz <i>table</i>: é um acordo entre falantes.'],
  ['O corpo sente fome.', 0, 'O que se come e a que horas, isso sim, é costume.'],
  ['Almoça-se ao meio-dia.', 1, 'A fome é natureza; o horário é costume.']];
const MEDI = [
  ['Este refrigerante é doce demais.', 0, 'A mesma lata é doce demais para um e boa para outro.'],
  ['Este refrigerante tem 35 gramas de açúcar.', 2, 'Isso se mede, seja qual for o paladar.'],
  ['Comer com as mãos é falta de educação.', 1, 'Em muitos lugares da Índia, é o modo correto.'],
  ['A água do mar está gelada.', 0, 'Para quem chega do Sul, talvez esteja morna. O termômetro mede a temperatura, e não o que se sente.'],
  ['A Terra gira em torno do Sol.', 2, 'Era assim mesmo quando quase todos achavam o contrário.'],
  ['Tirar os sapatos ao entrar em casa é sinal de respeito.', 1, 'É assim no Japão, por exemplo.'],
  ['Filme de terror é divertido.', 0, 'Depende de quem assiste.'],
  ['Esta vacina reduz os casos graves.', 2, 'Compara-se quem tomou com quem não tomou.'],
  ['Deve-se ir de branco à festa de ano novo.', 1, 'É um costume brasileiro.'],
  ['Este prédio tem doze andares.', 2, 'Basta contar.'],
  ['Azul combina com verde.', 0, 'É gosto de cada um, ainda que a moda o influencie.']];
const MEIO = [
  ['Trabalho neste bairro há trinta anos, e todos me conhecem.', 0, 'Mostra quem fala, para merecer confiança.'],
  ['Imagine o seu filho esperando na fila, com febre, de madrugada.', 1, 'Desperta medo e pena.'],
  ['Com a nova linha, o trajeto caiu de 50 para 30 minutos.', 2, 'É um motivo que se pode conferir.'],
  ['Sou médica e atendo crianças todos os dias.', 0, 'Apresenta a autoridade de quem fala.'],
  ['Vamos deixar que apaguem a história da nossa gente?', 1, 'Mexe com o orgulho e a indignação.'],
  ['Se cada casa economizar dez litros, mil casas economizam dez mil.', 2, 'É uma conta: razão.'],
  ['Nunca menti para vocês, e não será hoje.', 0, 'Apela à honestidade de quem fala.'],
  ['Pensem no sorriso dela ao receber o presente!', 1, 'Desperta alegria.'],
  ['Três estudos, feitos em países diferentes, chegaram ao mesmo resultado.', 2, 'Dá uma base a examinar.'],
  ['Eu também já passei fome; sei do que falo.', 0, 'Pode comover, mas o centro é a experiência de quem fala.']];
const RETR = [
  ['Aparece pendurado num cesto, olhando o Sol, e ensina a não pagar dívidas.', 0, 'É a cena de As nuvens.'],
  ['Pergunta a um general o que é a coragem e derruba cada definição.', 2, 'É o Laques, de Platão: a busca da definição.'],
  ['Aconselha um amigo sem dinheiro a pôr as parentes para fiar lã e vender os tecidos.', 1, 'É um conselho prático, contado por Xenofonte.'],
  ['Mede quantos pés de pulga uma pulga consegue saltar.', 0, 'É uma piada de As nuvens.'],
  ['Compara-se a uma parteira que ajuda a nascer ideias.', 2, 'Está no Teeteto, de Platão.'],
  ['Dirige uma escola em que o Discurso Injusto vence o Discurso Justo.', 0, 'É o debate cômico de As nuvens.'],
  ['Convence dois irmãos brigados a fazer as pazes, com exemplos simples.', 1, 'Xenofonte gosta desse Sócrates conselheiro.'],
  ['Passa o último dia discutindo se a alma é imortal.', 2, 'É o Fédon, de Platão.'],
  ['Recomenda a um jovem exercitar o corpo, porque até para pensar é preciso saúde.', 1, 'É das Memoráveis, de Xenofonte.'],
  ['Leva um rapaz sem estudo a dobrar a área de um quadrado.', 2, 'É o Mênon, de Platão.']];
const DEFI = [
  ['Ave é o animal que voa.', 2, 'O morcego voa e não é ave; o pinguim é ave e não voa.'],
  ['Coragem é o que aquele bombeiro fez ontem.', 3, 'É um caso. Falta dizer o que todos os casos têm em comum.'],
  ['Quadrado é o quadrilátero de quatro lados iguais.', 0, 'O losango entra e nem sempre é quadrado. Nenhum quadrado fica de fora.'],
  ['Triângulo é a figura de três lados iguais.', 1, 'Só os equiláteros cabem; os outros triângulos ficam de fora.'],
  ['Mamífero é o animal que vive em terra.', 2, 'A lagartixa vive em terra e não é mamífero; a baleia é e não vive.'],
  ['Música é aquela canção que tocou na festa.', 3, 'É um exemplo de música.'],
  ['Número par é o número inteiro que termina em 2.', 1, 'O 14 é par e fica de fora. Todo inteiro que termina em 2 é par.'],
  ['Mãe é uma mulher.', 0, 'Toda mãe cabe, mas nem toda mulher é mãe.'],
  ['Livro é um texto de papel com mais de cem páginas.', 2, 'Uma lista telefônica antiga ou um relatório entram; um livro digital ou um livro infantil curto ficam de fora.'],
  ['Justiça é devolver o livro que o colega emprestou.', 3, 'É um ato justo, e não a definição.'],
  ['Retângulo é o quadrilátero com quatro ângulos retos e dois lados maiores que os outros.', 1, 'O quadrado também é retângulo e ficou de fora.'],
  ['Peixe é o animal que vive na água.', 0, 'O golfinho e o camarão entram e não são peixes.']];
const CUID = [
  ['Compro este tênis porque, sem ele, ninguém me respeita.', 1, 'O tênis é só o meio: o que importa é o olhar dos outros.'],
  ['Devolvi o troco a mais. Ninguém viu.', 2, 'Sem plateia e sem lucro, só resta o que se é.'],
  ['Conto o meu dinheiro toda noite; não mostro a ninguém.', 0, 'Quer ter, e não aparecer.'],
  ['Pedi desculpas, porque não quero ser alguém que humilha.', 2, 'Pensa no tipo de pessoa que se torna.'],
  ['Só ajudo na campanha se alguém filmar.', 1, 'A ajuda vale pela imagem.'],
  ['Quero mais um terreno, ainda que não saiba para quê.', 0, 'Ter por ter.'],
  ['Apaguei a foto: só teve seis curtidas.', 1, 'A foto valia pelo que os outros achavam.'],
  ['Treino para vencer a minha preguiça, mesmo sem competir.', 2, 'O alvo é o próprio caráter.'],
  ['Digo que li o livro, para não passar vergonha.', 1, 'Parecer leitor, em vez de ler.'],
  ['Não empresto nada: pode estragar.', 0, 'As coisas vêm antes das pessoas.']];
const LEIS = [
  ['Se cada um anular as sentenças de que não gosta, a cidade não ficará de pé.', 1, 'É o primeiro argumento das Leis.'],
  ['Vão dizer que preferi o dinheiro a salvar um amigo.', 0, 'Críton teme a opinião da maioria.'],
  ['Ele não reconhece os deuses da cidade.', 2, 'É parte da acusação.'],
  ['Pudeste partir quando quisesses, e ficaste setenta anos.', 1, 'Ficar foi um acordo, dizem elas.'],
  ['Tenho amigos na Tessália que o receberão.', 0, 'Críton já preparou o caminho.'],
  ['Os jovens que o ouvem aprendem a desprezar os mais velhos.', 2, 'É a acusação de corromper os jovens.'],
  ['Pensa nos teus filhos: vais deixá-los órfãos?', 0, 'É um dos argumentos de Críton.'],
  ['Tinhas dois caminhos: convencer-nos ou obedecer.', 1, '“Persuade ou obedece.”'],
  ['Ele introduz divindades novas.', 2, 'Aludiam à voz interior de que ele falava.'],
  ['Por nós os teus pais se casaram e tu foste educado.', 1, 'As Leis se comparam a pais.'],
  ['O guarda já me conhece; basta sairmos esta noite.', 0, 'O plano estava pronto.']];
const PERG = [
  ['Você diz que esse aplicativo é seguro. Quem testou?', 2, 'Pede a base da afirmação.'],
  ['Quando você diz “gente do bem”, de quem está falando?', 0, 'Pede o sentido das palavras.'],
  ['Você pergunta por que os jovens não leem. Já sabemos que não leem?', 1, 'Mostra o que a frase dá por certo.'],
  ['Como um motorista de ônibus contaria essa mesma história?', 3, 'Muda o ponto de vista.'],
  ['Se todos jogassem lixo só “desta vez”, como ficaria a praia?', 4, 'Leva a ideia até o fim.'],
  ['De que ano é essa pesquisa?', 2, 'Examina a qualidade da base.'],
  ['“Justo” aqui quer dizer igual para todos ou conforme a necessidade?', 0, 'Separa dois sentidos.'],
  ['Qual é o melhor argumento de quem pensa o contrário?', 3, 'Procura o outro lado no seu ponto forte.'],
  ['Se proibirmos o celular, o que faremos quando ele for preciso na aula?', 4, 'Pergunta o que se segue da regra.'],
  ['Ao perguntar quem é o culpado, não estamos supondo que houve crime?', 1, 'Revela o pressuposto.'],
  ['Você viu isso acontecer ou alguém lhe contou?', 2, 'Pergunta de onde vem a informação.']];

// M1
FW.assembleia = function (el) {
  const V = [[17, 24, 15], [13, 25, 17], [19, 28, 23]], X = ['<b>Interesse.</b> O trigo da Sicília alimenta também os nossos inimigos. Segundo Tucídides, foi o que mais pesou de verdade.', '<b>Parentesco.</b> Leontinos e Atenas são da mesma família de povos, os jônios. Era a razão que se dizia em voz alta.', '<b>Medo.</b> “Hoje são eles; amanhã, nós.” Funciona bem, e por isso pede cuidado.'];
  cena(el, [{ id: 'a', r: 'O argumento', op: ['ganharemos aliados e trigo', 'são nossos parentes', 'depois deles, seremos nós'] }, { id: 'j', r: 'O jeito de falar', op: ['seco', 'com ritmo e contrastes', 'aos gritos'] }], s => {
    const n = V[s.a][s.j]; let g = R(0, 0, 360, 178, '#EEF3FB', { r: 8 }) + `<path d="M0 178 V120 Q180 70 360 120 V178z" fill="#E4D6B4"/>` + R(160, 34, 40, 14, '#B9A98A') + gente(180, 34, lr, .9);
    for (let i = 0; i < 40; i++) { const f = Math.floor(i / 14), x = 18 + (i % 14) * 25 + f * 8, y = 122 + f * 24, on = (i * 17) % 40 < n; g += gente(x, y, on ? vd : '#8A94AB', .72) + (on ? Ln(x + 4, y - 14, x + 8, y - 28, vd, 2.4) : ''); }
    return { f: [360, 178, g], n: `<b>${n} de 40</b> levantam a mão: ${n > 20 ? 'aprovado' : 'recusado'}.<br>${X[s.a]} ${['Dito secamente, poucos se mexem.', 'Com ritmo, o mesmo argumento ganha votos. <b>Ele ficou mais verdadeiro?</b>', 'Os gritos animam alguns e cansam outros.'][s.j]}<br><small>Os números são inventados. Na história, Atenas mandou vinte navios.</small>` };
  });
};
// M2
FW.bacias = function (el) {
  const N = ['quente', 'morna', 'fria'], K = ['#F7A66B', '#D9D3EE', '#8FB6F2']; let m = 0; const Z = () => m = 0;
  cena(el, [{ id: 'e', r: 'Mão esquerda', op: N, on: Z }, { id: 'd', r: 'Mão direita', op: N, v: 2, on: Z }, { id: 'p', bt: 'Passar as duas para a morna', on: () => m = 1 }], s => {
    let g = ''; N.forEach((n, i) => { const x = 62 + 118 * i; g += `<path d="M${x - 50} 74 h100 q-6 62 -50 62 t-50 -62z" fill="${K[i]}" stroke="${nv}" stroke-width="2"/>` + T(x, 156, n); });
    const mao = (i, dx, c, t) => { const x = 62 + 118 * i + dx; return Ln(x, 24, x, 84, c, 11) + C(x, 92, 11, c) + T(x, 16, t, { fs: 11, c }); }; g += mao(m ? 1 : s.e, -20, az, 'esq.') + mao(m ? 1 : s.d, 20, '#C2560C', 'dir.');
    const f = v => ['fria', 'morna', 'quente'][v]; return { f: [360, 164, g], n: !m ? 'Espere um minuto e passe as duas mãos para a bacia do meio.' : s.e == s.d ? `As duas mãos dizem a mesma coisa: “está <b>${f(s.e)}</b>”. Ponha cada uma numa bacia diferente e repita.` : `Esquerda: “está <b>${f(s.e)}</b>”. Direita: “está <b>${f(s.d)}</b>”.<br>É <b>uma água só</b>, e as duas mãos são suas! Protágoras: cada uma diz a verdade do que sente. Um termômetro diria a temperatura. Ele diz o que você <b>sente</b>?` };
  });
};
FW.costumes = function (el) {
  const K = [['os mortos', ['gregos antigos', 'calátias', 'persas zoroastristas'], ['Queimam o corpo.', 'Comem o corpo.', 'Deixam o corpo às aves, para não sujar a terra nem o fogo.'], 'Honrar quem morreu.'], ['cumprimentar', ['brasileiros', 'japoneses', 'maoris'], ['Abraço ou beijo no rosto.', 'Uma inclinação do corpo.', 'Encostam o nariz e a testa.'], 'Mostrar que o outro é bem-vindo.'], ['comer', ['franceses', 'chineses', 'indianos'], ['Garfo e faca.', 'Pauzinhos: faca à mesa pareceria estranha.', 'Muitos comem com a mão direita, bem lavada.'], 'Comer com limpeza e respeito por quem está à mesa.'], ['entrar numa casa', ['brasileiros', 'japoneses', 'beduínos'], ['Pedem licença e, muitas vezes, ouvem “não repare a bagunça”.', 'Tiram os sapatos.', 'Recebem café antes de qualquer pergunta.'], 'A casa é de alguém: há um modo de entrar e de receber.']];
  let s = { k: 0, q: 0 }; el.innerHTML = '<p style="margin:8px 0 4px"><b>Assunto</b></p>' + chipsQ('ck', K.map(k => k[0]), 0) + '<p style="margin:12px 0 4px"><b>Povo</b></p><div id="cq"></div><div id="fo" style="margin-top:10px"></div>';
  const go = () => { const k = K[s.k]; $('cq').innerHTML = chipsQ('cqq', k[1], s.q); chipsOn('cqq', v => { s.q = v; go(); }); $('fo').innerHTML = quadro('O gesto (<i>nomos</i>)', `<span style="font-size:18px;color:#0E2354">${k[2][s.q]}</span>`, '#C2560C') + quadro('O valor por trás', k[3] + ' Ele muda quando você troca de povo?', '#15803D') + '<p><small>São costumes tradicionais: nem todas as pessoas de um povo fazem igual.</small></p>'; };
  chipsOn('ck', v => { s = { k: v, q: 0 }; go(); }); go();
};
// M3
FW.enquadra = function (el) {
  const F = ['7 de 10 alunos passaram', 'a tarifa sobe de R$ 5,00 para R$ 5,50', 'o rio subiu 20 cm', 'o jogo terminou 1 a 1'], J = ['só o fato', 'animador', 'alarmante', 'acusador'];
  const X = [['Sete alunos passaram e três não.', 'A grande maioria venceu!', 'Quase um terço ficou para trás!', 'A escola abandonou três alunos.'], ['A tarifa aumenta cinquenta centavos.', 'Por só cinquenta centavos, o serviço continua.', 'Aumento de 10%! São R$ 22,00 a mais em 44 viagens.', 'Mais uma vez, a conta sobra para o passageiro.'], ['O nível está 20 cm mais alto.', 'O rio volta a encher depois da seca!', 'O rio não para de subir!', 'Ninguém limpou o canal, e agora o rio sobe.'], ['Cada time fez um gol.', 'Arrancamos um ponto precioso!', 'Deixamos escapar a vitória.', 'O juiz nos tirou dois pontos.']];
  const E = ['Quem ouve pergunta: “e isso é bom ou ruim?”', 'Quem ouve sorri e relaxa.', 'Quem ouve se preocupa e quer agir já.', 'Quem ouve procura um culpado.'];
  folha(el, [{ id: 'f', r: 'O fato', op: F }, { id: 'j', r: 'O jeito de dizer', op: J }], s => quadro('A frase', `<span style="font-size:18px;color:#0E2354">“${X[s.f][s.j]}”</span>`, '#C2560C') + quadro('O efeito', E[s.j]) + quadro('Examine', s.j == 3 ? 'Aqui entrou algo <b>novo</b>: uma causa ou uma culpa que o fato não traz. Isso já pede prova.' : s.j ? 'O fato é o mesmo. O que a frase iluminou, e o que deixou no escuro?' : 'Parece neutra. Mas alguém escolheu contar <b>este</b> fato, e não outro.', '#15803D'));
};
FW.meios = function (el) {
  const W = [[.5, .3, .2], [.2, .5, .3], [.2, .1, .7]];
  cena(el, [{ id: 'p', r: 'A plateia', op: ['amigos seus', 'uma multidão', 'especialistas no assunto'] }, { id: 'c', r: 'caráter', a: 0, b: 5, v: 2 }, { id: 'e', r: 'emoção', a: 0, b: 5, v: 4 }, { id: 'r', r: 'razão', a: 0, b: 5, v: 1 }], s => {
    const w = W[s.p], v = [s.c, s.e, s.r], h = v.map((x, i) => x * w[i] * 20), D = [.9, .25, .95], hj = h[0] + h[1] + h[2], am = h.reduce((a, x, i) => a + x * D[i], 0), K = [az, lr, vd]; let g = '';
    [['na hora', h], ['um mês depois', h.map((x, i) => x * D[i])]].forEach(([n, l], j) => { let x = 20; g += T(20, 26 + j * 60, n, { a: 'start' }) + R(20, 34 + j * 60, 320, 24, '#EEF1F8', { r: 4 }); l.forEach((q, i) => { g += R(x, 34 + j * 60, q * 3.2, 24, K[i]); x += q * 3.2; }); g += T(340, 26 + j * 60, Math.round(j ? am : hj) + '%', { a: 'end' }); }); g += Ln(180, 30, 180, 122, nv, 1.5, '4 4') + ['caráter', 'emoção', 'razão'].map((n, i) => R(44 + i * 100, 134, 12, 12, K[i]) + T(62 + i * 100, 145, n, { a: 'start', fs: 12 })).join('');
    return { f: [360, 154, g], n: `${hj >= 50 ? 'Convenceu a maioria na hora' : 'Não convenceu a maioria'}${hj >= 50 ? (am >= 50 ? ', e a maioria continua convencida.' : ', <b>mas a maioria não ficou convencida</b>: a emoção passa depressa.') : '.'} ${s.r == 0 ? 'Sem razão nenhuma, o que você responde a quem perguntar “por quê”?' : ''}<br><small>É um modelo inventado para pensar, e não uma medição.</small>` };
  });
};
// M4
FW.retratos = function (el) {
  const A = ['Aristófanes', 'Xenofonte', 'Platão'], C_ = ['Como ele ensina?', 'O que diz dos deuses?', 'Para que serve a conversa?'], X = [
    ['Cobra para ensinar a ganhar causas, mesmo as injustas.', 'Zeus não existe: quem manda são as Nuvens!', 'Para enrolar os credores e não pagar as dívidas.'],
    ['Com conselhos e exemplos, sem cobrar.', 'Honra os deuses da cidade e faz os sacrifícios, como todos.', 'Para que os amigos vivam melhor: cuidem da casa, do corpo e da cidade.'],
    ['Não ensina: pergunta. E diz que não sabe.', 'Serve ao deus de Delfos e ouve uma voz que o impede de errar.', 'Para descobrir o que é a coragem, a justiça, a virtude.']];
  const N = ['Comédia, 423 a.C. Exagera para fazer rir. Na <i>Apologia</i>, Sócrates diz que nunca fez nada daquilo.', 'Escreve depois da morte dele, para defendê-lo. Talvez por isso o mostre tão comportado.', 'Também escreve depois, e admira o mestre. Onde acaba Sócrates e começa Platão?'];
  folha(el, [{ id: 'a', r: 'Quem conta', op: A }, { id: 'c', r: 'Pergunta', op: C_ }], s => quadro(`O Sócrates de ${A[s.a]}`, `<span style="font-size:18px;color:#0E2354">${X[s.a][s.c]}</span>`, '#C2560C') + quadro('Cuidado com a fonte', N[s.a]) + quadro('Compare', s.c == 0 ? 'Dois dos três concordam: ele não cobrava.' : s.c == 1 ? 'A comédia diz quase o que a acusação dirá 24 anos depois.' : 'Os três concordam numa coisa: ele conversava sem parar.', '#15803D'));
};
// M5
FW.eutifron = function (el) {
  const D = [['É processar quem errou, como eu faço.', 'Isso é <b>um</b> ato piedoso. Há muitos outros. O que faz de todos eles piedosos?', 'só um exemplo'], ['É o que agrada aos deuses.', 'Mas os deuses brigam entre si, nas histórias que contas. O mesmo ato agrada a um e desagrada a outro: seria piedoso e ímpio <b>ao mesmo tempo</b>!', 'contradiz-se'], ['É o que todos os deuses amam.', 'Eles o amam <b>porque</b> é piedoso, ou é piedoso <b>porque</b> eles o amam? Se o amam porque já é piedoso, ainda não disseste <b>o que</b> ele é.', 'diz um efeito, não a essência'], ['É cuidar dos deuses.', 'Quem cuida de cavalos os torna melhores. Tu tornas os deuses <b>melhores</b>?', 'leva a um absurdo'], ['É saber pedir e dar presentes aos deuses.', 'Então é um comércio? E o que eles ganham com os nossos presentes? “Agrado.” Ah, voltamos ao que <b>agrada</b> aos deuses!', 'anda em círculo']];
  let u = [], a = -1; const go = () => {
    el.innerHTML = `<div class="placar">Definições tentadas: ${u.length} de 5</div>` + (a < 0 ? quadro('Sócrates', '<span style="font-size:18px;color:#0E2354">“Ensina-me, Eutífron: o que é o piedoso?”</span>', '#C2560C') : quadro('Você, como Eutífron', D[a][0]) + quadro('Sócrates', D[a][1], '#C2560C') + quadro('O problema', D[a][2] + '.', '#15803D')) + (u.length < 5 ? '<p style="margin:12px 0 4px"><b>Responda:</b></p><div class="chips" id="dd">' + D.map((d, i) => u.includes(i) ? '' : `<button type="button" data-v="${i}">${d[0]}</button>`).join('') + '</div>' : quadro('Sócrates', 'Então comecemos de novo desde o princípio, pois não vou desistir antes de aprender!', '#C2560C')) + '<div class="row" style="margin-top:10px"><button type="button" class="alt" id="ps">Estou com pressa...</button></div>';
    document.querySelectorAll('#dd button').forEach(b => b.onclick = () => { a = +b.dataset.v; u.push(a); go(); });
    $('ps').onclick = () => { el.innerHTML = quadro('Você foi embora', `Aguentou ${u.length} ${u.length == 1 ? 'pergunta' : 'perguntas'}. Eutífron tentou estas cinco e saiu correndo do mesmo jeito.`) + quadro('E o que ficou?', 'Nenhuma resposta, mas cinco caminhos que <b>não</b> funcionam. Você ainda acusaria alguém com a mesma certeza?', '#15803D') + '<div class="row"><button type="button" class="alt" id="rz">Voltar ao pórtico</button></div>'; $('rz').onclick = () => { u = []; a = -1; go(); }; }; }; go();
};
FW.quadrado = function (el) {
  cena(el, [{ id: 'k', r: 'Construir sobre', op: ['um lado que eu escolho', 'a diagonal'] }, { id: 'l', r: 'lado', a: 20, b: 40, v: 40, fmt: v => dec(v / 10) }], s => {
    const u = 38, x0 = 100, y0 = 170; let g = ''; for (let i = 0; i <= 4; i++) g += Ln(x0 + i * u, y0, x0 + i * u, y0 - 4 * u, '#D5DDEC', 1) + Ln(x0, y0 - i * u, x0 + 4 * u, y0 - i * u, '#D5DDEC', 1);
    const l = s.l / 10, a = l * l; if (!s.k) { g += R(x0, y0 - l * u, l * u, l * u, '#FFE1C7', { s: lr, w: 3 }) + R(x0, y0 - 2 * u, 2 * u, 2 * u, '#DCE7FB', { s: nv, w: 3 }) + T(x0 + u, y0 - u + 5, '4', { fs: 18 }) + T(x0 + l * u / 2, y0 - l * u - 5, `lado ${dec(l)}`, { fs: 12, c: '#C2560C' }); return { f: [360, 182, g], n: `${dec(l)} × ${dec(l)} = <b>${dec(a, 2)}</b>. ${s.l == 40 ? 'O dobro do lado deu o <b>quádruplo</b> da área!' : s.l == 30 ? 'Foi o segundo palpite do rapaz: 9 ainda passa de 8.' : s.l == 28 ? 'Quase 8, mas ainda falta.' : s.l == 29 ? 'Já passou de 8.' : a > 8 ? 'Passou de 8.' : 'Falta para 8.'}${s.l == 28 || s.l == 29 ? ' O lado certo está entre 2,8 e 2,9, e nenhum número com vírgula finita acerta. Tente a <b>diagonal</b>.' : ''}` }; }
    const P = (i, j) => `${x0 + i * u},${y0 - j * u}`; g += `<polygon points="${P(2, 0)} ${P(4, 2)} ${P(2, 4)} ${P(0, 2)}" fill="#FFE1C7" stroke="${lr}" stroke-width="3"/>` + R(x0, y0 - 2 * u, 2 * u, 2 * u, 'none', { s: nv, w: 3 }) + Ln(x0 + 2 * u, y0, x0 + 2 * u, y0 - 4 * u, lr, 1.5, '4 4') + Ln(x0, y0 - 2 * u, x0 + 4 * u, y0 - 2 * u, lr, 1.5, '4 4') + [[1.35, 1.35], [2.65, 1.35], [1.35, 2.65], [2.65, 2.65]].map(([i, j]) => T(x0 + i * u, y0 - j * u + 5, '2', { fs: 16, c: '#C2560C' })).join('');
    return { f: [360, 182, g], n: 'A diagonal corta o quadrado de área 4 em dois triângulos de área 2. O laranja tem <b>quatro</b> deles: 4 × 2 = <b>8</b>. É o dobro!<br>O lado é a diagonal: √8 ≈ 2,83. O rapaz não calculou nada: <b>viu</b>.' };
  });
};
// M6
FW.medir = function (el) {
  const K = [['um episódio a mais', 'uma noite bem dormida', 3, 6], ['um salgadinho agora', 'fôlego no jogo de sábado', 2, 5], ['uma resposta grosseira', 'uma amizade de anos', 2, 9]];
  cena(el, [{ id: 'k', r: 'Compare', op: K.map(k => `${k[0]} × ${k[1]}`) }, { id: 'd', r: 'distância do segundo', a: 1, b: 8, v: 6 }], s => {
    const [a, b, ha, hb] = K[s.k], pa = ha, pb = hb / s.d, y = 104, x = 74 + s.d * 32; let g = Ln(20, y, 350, y, '#B9C4DB', 2) + gente(30, y, nv, 1) + R(66, y - ha * 9, 20, ha * 9, lr) + R(x, y - hb * 9, 20, hb * 9, az, { op: .85 }) + T(20, 128, 'parece:', { a: 'start', fs: 12 }) + R(80, 118, pa * 28, 12, lr) + R(80, 134, pb * 28, 12, az) + T(84 + pa * 28, 129, a, { a: 'start', fs: 11 }) + T(84 + pb * 28, 145, b, { a: 'start', fs: 11 });
    return { f: [360, 154, g], n: pb < pa ? `De onde você está, <b>${a}</b> parece maior. Mas olhe as colunas: ${b} vale mais.<br>Quem escolhe agora escolhe pelo tamanho <b>que parece</b>.` : `Agora <b>${b}</b> parece maior, e é. ${s.d == 1 ? 'À mesma distância, a medida é justa: é o que a “arte de medir” faz na imaginação.' : 'Bastou aproximá-lo um pouco.'}` };
  });
};
FW.leao = function (el) {
  const E = ['buscar Leão', 'ir para casa', 'avisar Leão', 'fugir da cidade'], G = ['o governo cai em poucos meses', 'o governo dura anos'];
  const X = [['Você está vivo, e terá de olhar a família de Leão na rua.', 'Você está vivo, e será chamado para o próximo.'], ['Você está vivo. Foi o que aconteceu com Sócrates.', 'Provavelmente, morrerá por isso. Ele sabia do risco.'], ['Se der certo, dois homens vivos.', 'Leão talvez escape. Você, dificilmente.'], ['Volta em poucos meses.', 'Anos longe, e Leão morto por outras mãos.']];
  const Q = [['cúmplice de uma morte', 'Dirá que cumpriu ordens. Os outros quatro também podiam dizê-lo.'], ['não tomou parte', 'Mas Leão foi morto. Alguém pode perguntar: <b>não fazer</b> o mal basta?'], ['arriscou-se por outro', 'Vai além do que Sócrates fez. Por que ele não avisou? Platão não diz.'], ['não tomou parte', 'Salvou as mãos e a pele, e ninguém na cidade ouviu o seu “não”.']];
  folha(el, [{ id: 'e', r: 'O que você faz?', op: E, v: 1 }, { id: 'g', r: 'E se...', op: G }], s => quadro('O que lhe acontece', X[s.e][s.g], '#C2560C') + quadro('O que você se torna', `<b>${Q[s.e][0]}</b>. ${Q[s.e][1]}`) + quadro('Repare', 'Troque o “E se...”. O que lhe acontece muda com a sorte. O que você se torna muda?', '#15803D'));
};
// M7
FW.votos = function (el) {
  cena(el, [{ id: 'm', r: 'votos que mudam', a: 0, b: 60, v: 0 }], s => {
    const c = 280 - s.m, a = 501 - c; let g = ''; for (let i = 0; i < 501; i++) { const x = 14 + (i % 34) * 10, y = 12 + Math.floor(i / 34) * 10; g += C(x, y, 3.6, i < c ? vm : i < 280 ? '#F7B500' : vd); }
    g += T(14, 180, `condenar: ${c}`, { a: 'start', c: vm }) + T(346, 180, `absolver: ${a}`, { a: 'end', c: vd });
    return { f: [360, 188, g], n: `${c > a ? `Condenado por <b>${c - a}</b> ${c - a == 1 ? 'voto' : 'votos'} de diferença.` : '<b>Absolvido!</b>'} ${s.m == 0 ? 'São 59 de diferença. Quantos precisam mudar? Pense antes de arrastar.' : s.m == 29 ? 'Falta um só.' : s.m == 30 ? 'Trinta, como disse Sócrates. Cada voto que muda tira de um lado <b>e</b> põe no outro: por isso não são 59.' : ''}<br><small>280 e 221 são estimativas dos historiadores. Em amarelo, quem mudou de lado.</small>` };
  });
};
FW.criton = function (el) {
  const A = ['Fuja: a sentença foi injusta', 'Fuja: pense nos seus filhos', 'Fique: você fez um acordo', 'Fique: a cidade depende das sentenças'], Q = ['Sócrates e as Leis', 'Críton', 'um leitor de hoje'];
  const X = [['Foi injusta, sim. Mas os homens erraram, e não as leis. Devo responder a uma injustiça com outra?', 'Não é injustiça escapar de um crime. Quem sai perdendo?', 'E se a lei permitisse recorrer? Muitos países criaram o recurso para casos assim.'], ['Os amigos cuidarão deles. Que pai eu seria, vivendo do que nego?', 'Um pai que podia ficar e escolheu ir: é o caminho mais fácil!', 'É o argumento mais forte de Críton? A resposta de Sócrates convence um filho?'], ['Setenta anos sem querer partir. Que acordo é mais claro?', 'O acordo não incluía morrer sem culpa.', 'Vale para quem podia ir embora. E para os que não podiam?'], ['Se cada um julga em causa própria, não há mais tribunal.', 'A cidade não cairá porque um velho foi para a Tessália.', 'Uma fuga só não destrói nada. Mas e se a regra fosse “foge quem discorda”?']];
  folha(el, [{ id: 'a', r: 'O argumento', op: A }, { id: 'q', r: 'Quem comenta', op: Q }], s => quadro(A[s.a], `<span style="font-size:17px;color:#0E2354">“${X[s.a][s.q]}”</span>`, ['#2457D6', '#C2560C', '#15803D'][s.q]) + '<p><small>As falas resumem os argumentos do <i>Críton</i>; o leitor de hoje é inventado.</small></p>' + quadro('Agora você', 'Que resposta ficou mais fraca? Escreva uma melhor.', '#0E2354'));
};
// M8
FW.interroga = function (el) {
  const F = ['“Hoje em dia ninguém mais lê.”', '“Se é natural, faz bem.”', '“Quem não deve não teme.”', '“Sempre foi assim.”'], P = ['esclarecer', 'pressuposto', 'prova', 'outro lado', 'consequência'];
  const X = [['“Ler” inclui mensagens, legendas e notícias, ou só livros?', 'Que antes todos liam. Era assim, quando muita gente nem ia à escola?', 'Há pesquisas sobre leitura? O que elas contam como leitor?', 'O que diria a dona de uma livraria cheia de adolescentes?', 'Se ninguém lê, quem escreve e responde a tantas mensagens?'], ['Natural é “sem fábrica” ou “sem mistura”?', 'Que a natureza foi feita para nos agradar.', 'Esse produto foi testado? Em quantas pessoas?', 'O que diria um médico que tratou uma pessoa envenenada por uma planta?', 'Então a cicuta faria bem. Foi o que Sócrates bebeu.'], ['“Dever” é ter culpa ou ter algo a esconder?', 'Que quem julga nunca erra.', 'Nunca um inocente foi condenado?', 'O que diria Sócrates, que não devia e foi condenado?', 'Então eu poderia ler as mensagens do seu celular agora?'], ['“Sempre” é desde quando?', 'Que o antigo é bom por ser antigo.', 'Foi mesmo? Muitas “tradições” têm menos de cem anos.', 'O que dizem as pessoas que perdiam com esse costume?', 'Então nada poderia ter mudado: nem o fim da escravidão, nem o voto das mulheres.']];
  folha(el, [{ id: 'f', r: 'A frase', op: F }, { id: 'p', r: 'O tipo de pergunta', op: P }], s => quadro(F[s.f], `<span style="font-size:18px;color:#0E2354">${X[s.f][s.p]}</span>`, '#C2560C') + quadro('Para que serve', ['Sem acertar o sentido, os dois falam de coisas diferentes.', 'O que está escondido é o que menos se discute.', 'Não acusa ninguém de mentir: pede a base.', 'Procura quem veria o que você não vê.', 'Leva a frase a sério e vê aonde ela vai dar.'][s.p]));
};
