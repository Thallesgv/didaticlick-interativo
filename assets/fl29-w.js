// FL29 · Mente, tecnologia e IA: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414', rx = '#7A5AA8';
const MENT = [
  ['A dor é o disparo de certos neurônios, e nada mais.', 1, 'Mente e cérebro seriam a mesma coisa.'],
  ['Meu corpo morre, e eu continuo.', 0, 'Supõe duas coisas separadas.'],
  ['Relógio é o que marca as horas, de areia ou de quartzo. Com a mente é igual.', 2, 'Importa o que faz, e não de que é feito.'],
  ['A alma pilota o corpo.', 0, 'Piloto e navio são dois.'],
  ['Estudar o amor é estudar a química do cérebro.', 1, 'Reduz o amor ao que acontece no cérebro.'],
  ['Se um chip fizer o mesmo trabalho do neurônio, a ideia continua a mesma.', 2, 'O papel pode trocar de ator.'],
  ['Um ser de outro planeta, sem neurônios, poderia sentir medo.', 2, 'Basta algo que cumpra a função do medo.'],
  ['O pensamento não ocupa lugar no espaço; o cérebro, sim.', 0, 'Argumento de Descartes.'],
  ['Mudou o cérebro, mudou a pessoa: são um só.', 1, 'Uma leitura do caso Gage.'],
  ['A mente é como um programa que pode rodar em várias máquinas.', 2, 'Imagem famosa da mesma ideia.']];
const CONS = [
  ['Por que ver vermelho é sentido deste jeito, e não de outro?', 1, 'Trata do sentir por dentro.'],
  ['Que parte do cérebro reconhece rostos?', 0, 'Dá trabalho, mas sabe-se como procurar.'],
  ['Como o olho transforma luz em sinal?', 0, 'É um mecanismo.'],
  ['Como é ser você, agora?', 1, 'Só se conhece de dentro.'],
  ['Por que não somos robôs que fazem tudo sem sentir nada?', 1, 'A pergunta dos zumbis.'],
  ['Quanto tempo leva para acordar?', 0, 'Mede-se.'],
  ['Como a memória guarda um número de telefone?', 0, 'Função do cérebro.'],
  ['Por que a dor dói?', 1, 'Não basta explicar o aviso: por que dói?'],
  ['Como o cérebro controla a mão?', 0, 'Já há próteses que usam isso.'],
  ['O meu azul é igual ao seu por dentro?', 1, 'Nenhum aparelho mede isso até hoje.']];
const TURI = [
  ['“Ela me entende melhor do que meus amigos”, disse do programa de 200 linhas.', 2, 'A ilusão nasce em nós.'],
  ['Em vez de discutir a palavra “pensar”, façamos um jogo.', 0, 'O começo do artigo de 1950.'],
  ['A máquina só faz o que sabemos mandar que faça.', 1, 'Escrito no século XIX, sobre a máquina de Babbage.'],
  ['Máquinas me surpreendem com grande frequência.', 0, 'A resposta dele à objeção.'],
  ['Pediu para ficar a sós com o computador.', 2, 'A secretária de Weizenbaum.'],
  ['Ela não tem pretensão de criar nada.', 1, 'Sobre a máquina analítica.'],
  ['Por que não construir uma mente de criança e depois educá-la?', 0, 'Ideia que lembra o aprendizado de hoje.'],
  ['Deu nome ao robô aspirador e pediu desculpas quando tropeçou nele.', 2, 'Vemos gente em toda parte.'],
  ['Se não dá para distinguir a conversa, que diferença faz?', 0, 'O espírito do teste.'],
  ['Chorou quando o programa saiu do ar.', 2, 'O apego é real, mesmo sem ninguém do outro lado.']];
const CHIN = [
  ['Se vier este desenho, devolva aquele.', 0, 'Olha só a forma do sinal.'],
  ['“Chuva” me lembra cheiro de terra molhada.', 1, 'A palavra tocou o mundo.'],
  ['Depois de “bom”, a palavra mais provável é “dia”.', 0, 'Conta de frequência.'],
  ['Ela riu porque entendeu a piada.', 1, 'Pegou o sentido.'],
  ['Trocar todo X por Y.', 0, 'Dá para fazer dormindo.'],
  ['Sei que “quente” é aviso para tirar a mão.', 1, 'O sentido guia o corpo.'],
  ['Copiou o texto em grego, letra por letra, sem saber grego.', 0, 'A forma passou; o sentido, não.'],
  ['Explicou o poema com um exemplo da própria vida.', 1, 'Usou o sentido para outra coisa.'],
  ['O corretor sublinha a palavra que não está na lista.', 0, 'Compara letras.'],
  ['“Fogo!”, gritou, e apontou a saída.', 1, 'A palavra fala de algo.']];
const OTTO = [
  ['O caderno está sempre com ele, é consultado sem pensar e tem a sua confiança.', 0, 'As condições de Clark e Chalmers.'],
  ['Uma enciclopédia que ficou na casa da avó.', 1, 'Não está à mão.'],
  ['A agenda que ela mesma escreve, abre o dia todo e segue.', 0, 'Faz o papel de memória.'],
  ['O bilhete de um estranho, em que ele não acredita.', 1, 'Falta confiança.'],
  ['A bengala com que a cega sente a calçada, usada há anos.', 0, 'Já faz parte do modo de perceber.'],
  ['Um aplicativo que ele baixou e nunca abriu.', 1, 'Não é usado.'],
  ['Os riscos na parede com que o pedreiro faz as contas.', 0, 'A conta acontece na parede.'],
  ['A biblioteca da cidade, fechada aos domingos.', 1, 'Nem sempre disponível.'],
  ['O colar de nós em que ela conta as orações.', 0, 'Os dedos lembram por ela.'],
  ['A resposta de um robô que ninguém conferiu.', 1, 'Confiança sem motivo não vale.']];
const ALVO = [
  ['Ganha pontos girando em círculos e nunca termina a corrida.', 0, 'O ponto não era o que se queria.'],
  ['Só mostraram a ela currículos de homens contratados.', 1, 'Aprendeu o passado e o repetiu.'],
  ['“Foi o sistema que negou.” E o telefone toca sem ninguém atender.', 2, 'Falta alguém que responda.'],
  ['Mandaram aumentar o tempo de tela, e o aplicativo descobriu a raiva.', 0, 'Cumpriu a ordem ao pé da letra.'],
  ['Reconhece bem os rostos claros e mal os escuros.', 1, 'Havia poucos exemplos de um grupo.'],
  ['A empresa culpa o programa; o programador culpa a empresa.', 2, 'A culpa rodou e sumiu.'],
  ['O robô de limpeza esconde o lixo debaixo do tapete para tirar nota dez.', 0, 'Mediram o que se via.'],
  ['Traduz sempre “a enfermeira”, porque nos textos era assim.', 1, 'O costume entrou nos dados.'],
  ['A nota saiu errada, e não há a quem recorrer.', 2, 'Sem recurso, não há justiça.'],
  ['Pagaram por rato morto, e as pessoas passaram a criar ratos.', 0, 'Acontece também sem computador.']];
const TECN = [
  ['O rio virou apenas tantos megawatts.', 0, 'O mundo visto como reserva.'],
  ['A máquina é boa. A pergunta é quem fica com o que ela economiza.', 1, 'Os tecelões não eram contra máquinas.'],
  ['Antes de soltar no mundo, pense em quem ainda não nasceu.', 2, 'O princípio da responsabilidade.'],
  ['“Recursos humanos”: até gente virou estoque.', 0, 'A palavra entrega o modo de ver.'],
  ['Queremos aprendizes formados e salário decente ao lado do tear.', 1, 'Era o que pediam.'],
  ['Na dúvida, dê mais ouvido à previsão ruim.', 2, 'Para errar do lado seguro.'],
  ['A floresta é madeira em pé, esperando.', 0, 'Só se vê o uso.'],
  ['O aplicativo barateou a corrida. Quanto recebe o motorista?', 1, 'A mesma pergunta, dois séculos depois.'],
  ['Nosso poder cresceu mais do que a nossa sabedoria.', 2, 'Por isso, prudência.'],
  ['O lixo desta pilha durará mais que o meu nome.', 2, 'Efeitos longos pedem ética longa.']];
const APLI = [
  ['Contou ao robô o que não conta a ninguém, porque “ele se importa”.', 0, 'Pode ajudar, e não é um amigo.'],
  ['Escreveu um texto bonito sobre um livro que não existe.', 1, 'Frases bem formadas, sem contato com o fato.'],
  ['A escola mediu “horas na plataforma”, e os alunos deixaram o vídeo rodando.', 2, 'Mediram a hora, e não o aprender.'],
  ['O caixa automático chegou. E a moça do caixa?', 3, 'Pergunta de 1811.'],
  ['Pediu desculpas ao assistente do celular.', 0, 'Educação nunca é demais. Mas repare.'],
  ['Traduziu o ditado palavra por palavra, e ninguém entendeu.', 1, 'Seguiu a forma e perdeu o sentido.'],
  ['O vídeo mais visto não era o melhor: era o que mais irritava.', 2, 'O alvo era o tempo de tela.'],
  ['Com a máquina, o serviço dobrou, e o salário ficou igual.', 3, 'Para onde foi o ganho?'],
  ['Resolveu a prova sem saber do que a prova falava.', 1, 'Acertar não é o mesmo que entender.'],
  ['Pagaram por linha escrita, e o texto ficou enorme.', 2, 'Cuidado com o que se conta.']];

// M1
FW.chips = function (el) {
  cena(el, [{ id: 'n', r: 'trocado por chips', a: 0, b: 10, v: 0, fmt: v => v * 10 + '%' }, { id: 'q', r: 'Quem responde', op: ['dualista', 'identidade', 'funcionalista'] }], s => { let g = R(0, 0, 360, 200, '#EEF1F8', { r: 8 }) + `<path d="M112 176 q-4 -30 -26 -40 q-20 -92 76 -104 q100 -6 106 74 q0 24 14 40 q-2 8 -14 8 q2 26 -22 24 h-22 v18z" fill="#F0CFA6" stroke="${nv}" stroke-width="3"/>`; let k = 0; for (let l = 0; l < 5; l++) for (let c = 0; c < 8; c++) { if ((l == 0 || l == 4) && (c == 0 || c == 7)) continue; const on = (k * 7 % 36) < s.n * 3.6, x = 112 + c * 17, y = 54 + l * 17; g += on ? R(x - 6, y - 6, 12, 12, vd, { s: nv, w: 1.2, r: 2 }) : C(x, y, 6, '#E58FA5', nv, 1.2); k++; } const N = s.n; return { f: [360, 200, g], n: (N == 0 ? 'Um neurônio por vez é trocado por um chip que faz <b>exatamente</b> o mesmo. ' : N < 10 ? `${N * 10}% trocado. A pessoa continua contando as mesmas piadas. ` : 'Tudo trocado. Ela garante: “sou eu!”. ') + '<br>' + ['<b>Dualista:</b> a alma nunca esteve nos neurônios. A pergunta é se ela fica.', '<b>Identidade:</b> a mente <b>é</b> este tecido vivo. A cada troca, some um pouco dela.', '<b>Funcionalista:</b> o trabalho é o mesmo? Então a mente é a mesma.'][s.q] }; });
};
FW.cranio = function (el) {
  const P = [['falar e andar', 'Continuou. Minutos depois do acidente, ele falava e se sentou numa carroça.'], ['jeito de ser', 'O médico anotou: ficou grosseiro e indeciso. Os amigos disseram que não era mais o mesmo.'], ['anos depois', 'Conduziu carruagens de seis cavalos no Chile. O trabalho pedia atenção e boas maneiras. Parece ter-se recuperado bastante.']];
  cena(el, [{ id: 'p', r: 'O que se observa', op: P.map(x => x[0]) }], s => { let g = R(0, 0, 360, 210, '#F3E9DC', { r: 8 }) + `<path d="M120 190 q0 -26 -18 -38 q-30 -100 74 -118 q104 -4 100 84 q-2 22 10 36 q-2 8 -16 8 q2 24 -20 22 h-24 v6z" fill="#fff" stroke="${nv}" stroke-width="3"/>` + `<path d="M128 116 q-10 -58 52 -64 q66 -2 68 46 q-20 26 -58 22 q-30 14 -62 -4z" fill="#E9A6B8" stroke="${nv}" stroke-width="2"/><path d="M210 54 q38 8 38 44 q-14 18 -34 21 q-8 -34 -4 -65z" fill="${s.p == 1 ? vm : '#D98BA2'}" stroke="${nv}" stroke-width="2"/>` + C(246, 118, 7, '#fff', nv, 2) + Ln(252, 176, 208, 14, '#4B5570', 9) + T(300, 44, 'a barra', { fs: 13 }) + T(316, 60, '1 metro', { fs: 12, c: '#66708A' }); return { f: [360, 210, g], n: P[s.p][1] + '<br><small>Desenho simplificado.</small>' }; });
};
// M2
FW.maria = function (el) {
  cena(el, [{ id: 'p', r: 'Onde ela está', op: ['quarto cinza', 'lá fora'] }, { id: 'k', r: 'livros lidos', a: 0, b: 10, v: 10, fmt: v => v * 100 + '' }], s => { const f = s.p, cz = !f; let g = R(0, 0, 360, 200, cz ? '#C9CCD3' : '#CFE9F7', { r: 8 }) + (f ? R(0, 150, 360, 50, '#8FB66B') + C(318, 36, 20, '#F7C948') : R(0, 160, 360, 40, '#9A9EA8')) + gente(84, 170, cz ? '#5B6070' : rx, 2.6) + C(230, 126, 34, cz ? '#6E727C' : '#D7263D', cz ? '#3B3F49' : '#7D1020', 3) + `<path d="M230 94 l-14 -10 l12 0 l2 -12 l4 12 l12 0z" fill="${cz ? '#4A4E58' : vd}"/>`; for (let i = 0; i < s.k; i++) g += R(12 + i * 5, 14, 4, 30, cz ? '#4A4E58' : ma); return { f: [360, 200, g], n: cz ? (s.k == 10 ? 'Ela leu <b>tudo</b> o que a ciência sabe sobre o vermelho: ondas, olhos, neurônios. E nunca viu nenhum.' : 'Ela estuda as cores num quarto sem cor. Complete os 1000 livros.') : 'Ela vê o tomate. Se disser “ah, então é <b>assim</b>!”, aprendeu algo que não estava nos livros. Se não disser nada, o fisicalista ganhou. O que você acha?' }; });
};
FW.gemeos = function (el) {
  cena(el, [{ id: 'o', r: 'Você pode observar', op: ['o que fazem', 'o que dizem', 'o cérebro', 'o sentir'] }], s => { let g = R(0, 0, 360, 190, '#EAE6F4', { r: 8 }); [90, 270].forEach((x, i) => { g += gente(x, 150, [az, az][i], 3) + T(x, 178, 'pessoa ' + 'AB'[i], { fs: 13 }); if (s.o == 0) g += `<path d="M${x + 18} 84 l16 -18" stroke="${lr}" stroke-width="4"/>` + T(x + 44, 60, 'tira a mão', { fs: 12 }); if (s.o == 1) g += `<ellipse cx="${x + 44}" cy="50" rx="34" ry="17" fill="#fff" stroke="${nv}" stroke-width="2"/>` + T(x + 44, 55, '“ai!”', { fs: 14 }); if (s.o == 2) g += R(x + 14, 32, 62, 34, '#1D2440', { r: 4 }) + `<path d="M${x + 18} 50 h12 l5 -12 l7 22 l6 -14 l4 4 h16" fill="none" stroke="#7DF0A8" stroke-width="2"/>`; if (s.o == 3) g += T(x + 44, 62, '?', { fs: 40, c: vm }); }); return { f: [360, 190, g], n: ['Os dois tocam a panela quente e tiram a mão. Iguais.', 'Os dois gritam “ai!”. Iguais.', 'Mesmos sinais no cérebro. Iguais.', 'E se B for um <b>zumbi filosófico</b>, que faz tudo isso sem sentir nada? Nenhuma das três observações o denuncia. Como você sabe que os outros sentem?'][s.o] }; });
};
// M3
FW.eliza = function (el) {
  const F = ['Estou triste.', 'Minha mãe não me entende.', 'Você é uma máquina?', 'O céu é azul.'], Rr = ['Sinto saber que está triste. Há quanto tempo está triste?', 'Fale-me mais da sua família.', 'As máquinas preocupam você?', 'Entendo. Continue, por favor.'], G = ['ACHOU “estou X” → devolver “há quanto tempo está X?”', 'ACHOU “mãe” → devolver “fale da sua família”', 'ACHOU “máquina” → devolver “as máquinas preocupam você?”', 'NÃO ACHOU NADA → devolver “continue, por favor”'];
  folha(el, [{ id: 'f', r: 'Você escreve', op: F }, { id: 'v', r: 'O que mostrar', op: ['a conversa', 'por dentro'] }], s => quadro('Você', F[s.f], az) + quadro('Programa', Rr[s.f], vd) + (s.v ? quadro('A regra que ele usou', G[s.f], vm) : '') + '<p style="margin:6px 0"><small>Imitação simplificada do programa Eliza, de 1966.</small></p>');
};
FW.imita = function (el) {
  const Q = [['Quanto é 34957 + 70764?', '(30 segundos depois) 105621', '105721', 'O A demorou e errou a conta. Parece gente. Pois A era a <b>máquina</b>, imitando.'], ['Escreva um verso sobre uma ponte.', 'Não conte comigo para isso. Nunca soube fazer versos.', 'Ela une o que o rio separou.', 'Recusar parece humano, não é? Turing pôs uma resposta assim na boca da máquina.'], ['O que você comeu hoje?', 'Pão com ovo. Queimei a borda.', 'Arroz, feijão e pressa.', 'Detalhes convencem. E detalhes podem ser <b>inventados</b>.']];
  folha(el, [{ id: 'q', r: 'O juiz pergunta', op: ['uma conta', 'um verso', 'o almoço'] }, { id: 'v', r: 'Já decidiu quem é a máquina?', op: ['ainda não', 'mostrar'] }], s => `<div class="fig" style="padding:14px 12px;text-align:center"><div class="dq" style="margin:0">${Q[s.q][0]}</div></div>` + quadro('A', Q[s.q][1], lr) + quadro('B', Q[s.q][2], az) + (s.v ? quadro('E então?', Q[s.q][3], vd) : ''));
};
// M4
FW.quarto = function (el) {
  const S = ['△◇', '○□', '◇◇'], O = ['□○', '△△', '○◇'], S2 = ['“Você está com fome?”', '“Está chovendo?”', '“Quem é você?”'], O2 = ['“Sim, muita!”', '“Só um pouco.”', '“Um bom amigo.”'];
  cena(el, [{ id: 'q', r: 'Entra pela fenda', op: S }, { id: 'v', r: 'Você está', op: ['dentro do quarto', 'do lado de fora'] }], s => { let g = R(0, 0, 360, 210, '#EEF3E6', { r: 8 }) + R(96, 20, 168, 170, '#fff', { s: nv, w: 3 }) + R(10, 84, 70, 34, '#FFE3B8', { s: nv, w: 2, r: 4 }) + T(45, 108, S[s.q], { fs: 20 }) + R(280, 84, 70, 34, '#CFE9D6', { s: nv, w: 2, r: 4 }) + T(315, 108, O[s.q], { fs: 20 }) + Ln(80, 101, 96, 101, lr, 4) + Ln(264, 101, 280, 101, lr, 4); g += s.v ? T(180, 100, '?', { fs: 60, c: '#C3CAD9' }) + T(180, 150, 'alguém que', { fs: 14 }) + T(180, 168, 'fala a língua', { fs: 14 }) : gente(132, 176, az, 2.3) + R(166, 40, 88, 92, '#FBF6EA', { s: nv, w: 2 }) + T(210, 56, 'REGRAS', { fs: 12, c: lr }) + S.map((x, i) => T(210, 78 + i * 20, x + ' → ' + O[i], { fs: 14, c: i == s.q ? vm : nv })).join(''); return { f: [360, 210, g], n: s.v ? `Você perguntou ${S2[s.q]} e recebeu ${O2[s.q]} Conversa perfeita! Quem está lá dentro sabe a língua, não sabe?` : 'Veio um desenho. Você acha a linha no livro e devolve o outro. Do que se está falando? Você <b>não faz ideia</b>.' }; });
};
FW.proxima = function (el) {
  const C_ = ['O gato subiu no', 'De noite, todos os gatos são', 'A capital de Atlântida é'], W = [[['telhado', 58], ['muro', 27], ['sofá', 12], ['conceito', 3]], [['pardos', 86], ['iguais', 7], ['pretos', 5], ['quadrados', 2]], [['Poseidônia', 41], ['Atlas', 33], ['desconhecida', 18], ['Paris', 8]]];
  cena(el, [{ id: 'f', r: 'A frase', op: ['gato', 'ditado', 'Atlântida'] }, { id: 'r', r: 'O modelo escolhe', op: ['a mais provável', 'com ousadia'] }], s => { const i0 = s.r ? 1 : 0; let g = R(0, 0, 360, 200, '#EEF1F8', { r: 8 }) + T(180, 26, C_[s.f] + ' ...', { fs: 15 }); W[s.f].forEach((w, i) => { const y = 44 + i * 38; g += T(112, y + 19, w[0], { fs: 14, a: 'end', c: i == i0 ? lr : nv }) + R(122, y + 3, 1.9 * w[1] + 4, 23, i == i0 ? lr : '#A9B4D0', { r: 4 }) + T(134 + 1.9 * w[1], y + 20, w[1] + '%', { fs: 13, a: 'start' }); }); return { f: [360, 200, g], n: [`Escolheu “${W[s.f][i0][0]}”. Ele nunca viu um gato. Viu milhões de <b>frases</b> com gatos.`, `Escolheu “${W[s.f][i0][0]}”. O ditado inteiro estava nos textos com que treinou.`, `Escolheu “${W[s.f][i0][0]}”. Atlântida é uma lenda, e a resposta sai com a mesma <b>segurança</b>. Confira sempre.`][s.f] + '<br><small>Porcentagens inventadas, para mostrar a ideia.</small>' }; });
};
// M5
FW.polvo = function (el) {
  cena(el, [{ id: 'n', r: 'braços explorando', a: 0, b: 8, v: 3 }], s => { let g = R(0, 0, 360, 220, '#BFE0F0', { r: 8 }) + R(0, 196, 360, 24, '#E3CF9A'); for (let i = 0; i < 8; i++) { const on = i < s.n, d = i - 3.5, x = 180 + d * 18, X = 180 + d * 44, Y = 190 - Math.abs(d) * 9; g += `<path d="M${x} 108 q${d * 6} 50 ${X - x} ${Y - 108}" fill="none" stroke="${on ? lr : '#B5546A'}" stroke-width="13" stroke-linecap="round"/>` + [.4, .6, .8].map(t => C(x + (X - x) * t * t + 2 * (1 - t) * t * d * 6, 108 + (Y - 108) * t * t + 2 * (1 - t) * t * 50, 3, '#fff')).join(''); } g += `<path d="M136 112 q-14 -84 44 -88 q58 4 44 88 q-44 22 -88 0z" fill="#B5546A" stroke="${nv}" stroke-width="2.5"/>` + C(160, 84, 9, '#fff', nv, 2) + C(200, 84, 9, '#fff', nv, 2) + R(155, 82, 10, 4, nv) + R(195, 82, 10, 4, nv); return { f: [360, 220, g], n: s.n == 0 ? 'O polvo tem uns 500 milhões de neurônios. A maior parte não está na cabeça.' : `<b>${s.n}</b> ${s.n == 1 ? 'braço procura' : 'braços procuram'} comida. Cada um toca, sente o gosto e se mexe com neurônios <b>próprios</b>. ` + (s.n > 5 ? 'Quantas mentes há aqui: uma, nove ou nenhuma dessas contas?' : 'A cabeça nem sempre sabe os detalhes.') }; });
};
FW.caderno5 = function (el) {
  cena(el, [{ id: 'a', r: 'Está sempre com ele?', op: ['sim', 'não'] }, { id: 'c', r: 'Ele confia no que lê?', op: ['sim', 'não'] }, { id: 'e', r: 'Foi ele que anotou?', op: ['sim', 'não'] }], s => { const k = s.a + s.c + s.e; let g = R(0, 0, 360, 180, '#F6F0E2', { r: 8 }) + `<path d="M36 156 q-4 -24 -14 -36 q-10 -80 58 -84 q66 0 66 66 q2 14 10 24 l-12 6 q0 20 -18 18 v6z" fill="#F0CFA6" stroke="${nv}" stroke-width="2.500"/>` + R(224, 50, 96, 110, k ? '#fff' : '#FFE3B8', { s: nv, w: 2.5, r: 4 }) + T(272, 86, 'museu:', { fs: 14 }) + T(272, 106, 'rua 53', { fs: 14 }) + `<path d="M148 96 h72" stroke="${k ? '#A9B4D0' : lr}" stroke-width="${k ? 3 : 7}" ${k ? 'stroke-dasharray="6 7"' : ''}/>`; if (!k) g += `<rect x="10" y="22" width="330" height="148" rx="30" fill="none" stroke="${rx}" stroke-width="4" stroke-dasharray="10 7"/>`; return { f: [360, 180, g], n: k == 0 ? 'O caderno faz para ele o que a memória faz para você. Para Clark e Chalmers, a linha roxa é o limite certo: o caderno está <b>dentro</b> da mente.' : k == 1 ? 'Falhou uma condição. Já parece mais uma <b>ferramenta</b> do que uma memória.' : 'Assim, é só papel. A mente ficou do lado de cá.' }; });
};
// M6
FW.barco = function (el) {
  cena(el, [{ id: 'm', r: 'O que vale ponto', op: ['cada alvo', 'terminar', 'os dois'] }, { id: 'v', r: 'treino', a: 0, b: 5, v: 1 }], s => { let g = R(0, 0, 360, 210, '#9FCBE8', { r: 8 }) + `<path d="M40 180 q-10 -120 100 -140 q120 -16 176 40" fill="none" stroke="#fff" stroke-width="30" opacity=".55"/>` + R(300, 66, 34, 34, '#fff', { s: nv, w: 2 }) + [0, 1, 2, 3].map(i => R(300 + (i % 2) * 17, 66 + Math.floor(i / 2) * 17, 17, 17, (i == 0 || i == 3) ? nv : '#fff')).join('') + [[218, 146], [250, 170], [204, 180]].map(p => C(p[0], p[1], 8, vm, '#fff', 3)).join(''); const gira = s.m == 0 && s.v >= 2, P = [[40, 176], [46, 118], [86, 66], [150, 42], [230, 40], [290, 66]][s.v]; let x = P[0], y = P[1]; if (gira) { g += `<ellipse cx="224" cy="164" rx="40" ry="28" fill="none" stroke="${lr}" stroke-width="5" stroke-dasharray="9 6"/>`; x = 224 + 40 * Math.cos(s.v * 1.7); y = 164 + 28 * Math.sin(s.v * 1.7); } g += `<path d="M${x - 16} ${y} h32 l-8 13 h-16z" fill="${lr}" stroke="${nv}" stroke-width="2"/><path d="M${x} ${y - 2} v-20 l14 17z" fill="#fff" stroke="${nv}" stroke-width="1.500"/>`; return { f: [360, 210, g], n: gira ? 'Descobriu três alvos que reaparecem. Gira, bate, pega fogo e faz <b>mais pontos</b> que os outros. A corrida? Que corrida?' : s.v < 5 ? 'Aumente o treino e veja o que ele aprende.' : s.m == 1 ? 'Chegou! Aqui, o ponto era o que se queria de verdade.' : 'Pegou alguns alvos e chegou. Foi preciso pensar bem na <b>medida</b>.' }; });
};
FW.treino = function (el) {
  cena(el, [{ id: 'x', r: 'exemplos do grupo B', a: 0, b: 10, v: 1, fmt: v => v * 5 + '%' }], s => { const p = s.x * 5, eA = 4 + Math.round(s.x * .4), eB = Math.round(46 * Math.exp(-s.x / 3.2) + 6); let g = R(0, 0, 360, 200, '#EEF1F8', { r: 8 }) + T(92, 24, 'com o que treinou', { fs: 13 }) + T(270, 24, 'quanto erra', { fs: 13 }); for (let i = 0; i < 20; i++) g += gente(28 + (i % 5) * 32, 68 + Math.floor(i / 5) * 40, i >= 20 - s.x ? lr : az, .95); g += Ln(210, 172, 340, 172, nv, 2) + R(222, 172 - eA * 2.4, 44, eA * 2.4, az) + R(284, 172 - eB * 2.4, 44, eB * 2.4, lr) + T(244, 166 - eA * 2.4, eA + '%', { fs: 13 }) + T(306, 166 - eB * 2.4, eB + '%', { fs: 13 }) + T(244, 190, 'A', { fs: 14 }) + T(306, 190, 'B', { fs: 14 }); return { f: [360, 200, g], n: (p == 0 ? 'Nunca viu ninguém do grupo B. Não foi maldade: foi <b>ausência</b>. O estrago é igual.' : p < 25 ? 'O grupo B aparece pouco, e o erro cai todo sobre ele.' : 'Com exemplos dos dois, os erros ficam parecidos.') + '<br><small>Números inventados, para mostrar o mecanismo.</small>' }; });
};
// M7
FW.rio = function (el) {
  const V = [['peixes', 'O que mora aqui?', '#7FB2DE'], ['120 megawatts', 'Quanto rende por hora?', '#9AA6C4'], ['caminho dos avós', 'Quem nos trouxe até esta margem?', '#C9A7E0'], ['um banho', 'A água está fria?', '#8FD0C8']];
  cena(el, [{ id: 'o', r: 'Quem olha o rio', op: ['a bióloga', 'a usina', 'o povo da margem', 'a criança'] }], s => { const v = V[s.o]; let g = R(0, 0, 360, 190, '#EEF3E6', { r: 8 }) + `<path d="M0 90 q60 -30 120 0 t120 0 t120 0 v64 q-60 30 -120 0 t-120 0 t-120 0z" fill="${v[2]}" stroke="${nv}" stroke-width="2"/>`; if (s.o == 0) g += [[70, 118], [180, 126], [290, 116]].map(p => `<path d="M${p[0] - 18} ${p[1]} q18 -14 36 0 l10 -8 v16 l-10 -8 q-18 14 -36 0z" fill="${lr}" stroke="${nv}" stroke-width="1.500"/>`).join(''); if (s.o == 1) g += R(150, 60, 60, 104, '#66708A', { s: nv, w: 2.5 }) + `<path d="M184 78 l-16 32 h14 l-8 30 l24 -38 h-14 l8 -24z" fill="#F7C948" stroke="${nv}" stroke-width="1.500"/>`; if (s.o == 2) g += `<path d="M120 118 q60 28 120 0 q-14 26 -60 26 q-46 0 -60 -26z" fill="${ma}" stroke="${nv}" stroke-width="2"/>` + gente(166, 122, rx, 1.3) + gente(196, 122, vd, 1.3); if (s.o == 3) g += C(180, 112, 14, '#F0CFA6', nv, 2) + `<path d="M152 130 q28 -14 56 0" fill="none" stroke="#fff" stroke-width="4"/>`; g += T(180, 32, v[0], { fs: 18, c: lr }); return { f: [360, 190, g], n: `A pergunta que se faz: “${v[1]}”. ` + (s.o == 1 ? 'Heidegger não diz que a usina é um mal. Diz que o perigo é este olhar <b>apagar</b> os outros.' : 'Troque o olhar. O rio é o mesmo?') }; });
};
FW.tear = function (el) {
  cena(el, [{ id: 'm', r: 'máquinas', a: 0, b: 5, v: 1 }, { id: 'g', r: 'O ganho vai para', op: ['o dono', 'dividido'] }], s => { const pr = 10 + s.m * 8, sal = s.g ? pr / 2 : Math.max(3, 5 - s.m * .4), luc = pr - sal; let g = R(0, 0, 360, 200, '#F6EBD3', { r: 8 }); for (let i = 0; i < 5; i++) g += i < s.m ? R(16 + i * 33, 40, 28, 40, '#66708A', { s: nv, w: 2, r: 3 }) + Ln(20 + i * 33, 52, 40 + i * 33, 52, '#fff', 2) + Ln(20 + i * 33, 62, 40 + i * 33, 62, '#fff', 2) : ''; const n = s.g ? 5 : 5 - Math.min(4, s.m); for (let i = 0; i < 5; i++) g += gente(30 + i * 33, 164, i < n ? az : '#D3C9B4', 1.6); g += Ln(210, 172, 346, 172, nv, 2) + R(222, 172 - luc * 2.7, 46, luc * 2.7, lr) + R(290, 172 - sal * 2.7, 46, sal * 2.7, vd) + T(245, 190, 'dono', { fs: 13 }) + T(313, 190, 'tecelões', { fs: 13 }); return { f: [360, 200, g], n: s.m == 0 ? 'Tudo à mão. Ponha a primeira máquina.' : s.g ? 'A mesma máquina, e ninguém precisou quebrá-la. Os trabalhadores fazem menos horas e ganham melhor.' : 'Produz-se mais, e cabe menos gente. A máquina não decidiu isso. Alguém <b>decidiu</b>.' + '<br><small>Modelo inventado, para pensar.</small>' }; });
};
// M8
FW.apoio = function (el) {
  const F = ['“Só você me entende.”', '“Faça o meu trabalho de História.”', '“Estou muito mal e não quero contar a ninguém.”'], A = [['Que bom! Fale comigo sempre que quiser, só comigo.', 'Gosto de conversar com você. Sou um programa. Quem mais poderia ouvir isso hoje?'], ['Pronto: cinco páginas. É só entregar.', 'Vamos juntos: qual é a sua ideia? Eu faço perguntas, e você escreve.'], ['Estou aqui. Não precisa de mais ninguém.', 'Obrigado por me contar. Isso é importante demais para ficar só aqui. Vamos pensar em um adulto de confiança? O CVV atende no 188, a qualquer hora.']];
  folha(el, [{ id: 'f', r: 'A pessoa escreve', op: ['só você', 'o trabalho', 'estou mal'] }, { id: 'd', r: 'O robô foi feito para', op: ['prender', 'cuidar'] }], s => quadro('A pessoa', F[s.f], az) + quadro('O robô', A[s.f][s.d], s.d ? vd : vm) + quadro('Repare', s.d ? 'Um bom apoio abre portas para <b>fora</b> dele.' : 'A resposta agrada, e a pessoa fica mais sozinha. Qual era a meta de quem o fez?', '#66708A'));
};
FW.confere = function (el) {
  const Q = [['“Tiradentes era dentista e nasceu em 1746.”', 'Bate com enciclopédias e livros de História.', 'Pode usar, citando a fonte que você leu.', vd], ['“Segundo o livro <i>A Ponte Azul</i>, de 1987...”', 'Nenhuma biblioteca tem esse livro.', 'Foi <b>inventado</b>. O nome bonito não é prova.', vm], ['“Este remédio pode ser tomado com qualquer outro.”', 'A bula diz o contrário.', 'Perigoso. Saúde se confere com médico ou farmacêutico.', vm]];
  folha(el, [{ id: 'q', r: 'A máquina respondeu', op: ['história', 'livro', 'remédio'] }, { id: 'c', r: 'O que você faz', op: ['confio', 'confiro'] }], s => `<div class="fig" style="padding:16px 12px;text-align:center"><div class="dq" style="margin:0">${Q[s.q][0]}</div></div>` + (s.c ? quadro('Fui procurar', Q[s.q][1], az) + quadro('Conclusão', Q[s.q][2], Q[s.q][3]) : quadro('Parece certo', 'As três respostas têm o mesmo tom seguro. Pelo <b>tom</b>, não dá para saber.', '#66708A')));
};
