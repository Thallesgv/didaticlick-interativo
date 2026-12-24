// FL24 · Filosofia da Ciência: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414', rx = '#7A5AA8';
const TESTE = [
  ['“Tomei o chá da vizinha e o resfriado passou em uma semana.”', 0, 'Resfriado passa sozinho. E quem não tomou?'],
  ['Dois grupos sorteados. A médica sabe quem tomou o remédio e dá as notas de melhora.', 1, 'Ela pode ver o que espera.'],
  ['Dois grupos sorteados, comprimidos iguais, e ninguém sabe quem é quem até o fim.', 2, 'Comparação e segredo.'],
  ['Todas as plantas receberam adubo e cresceram.', 0, 'E sem adubo, cresceriam quanto?'],
  ['Provadores comparam os dois sucos com os rótulos à mostra.', 1, 'O rótulo também tem gosto.'],
  ['Juízes ouvem os músicos atrás de uma cortina, todos com a mesma peça.', 2, 'Compara e não vê quem toca.'],
  ['“Depois que comprei o amuleto, passei na prova.”', 0, 'E quem não comprou?'],
  ['O treinador que inventou o método avalia quem treinou com ele e quem não treinou.', 1, 'Outro deveria avaliar, sem saber.'],
  ['Vinte xícaras iguais, ordem sorteada, e quem serve também não sabe.', 2, 'Um belo teste.'],
  ['Todos os alunos usaram o aplicativo novo, e a média subiu.', 0, 'Talvez a prova fosse mais fácil.']];
const CISNE = [
  ['Todo planeta tem lua.', 0, 'Um caso contra derruba o “todo”.', 'Mercúrio não tem.'],
  ['Todo metal dilata com o calor.', 1, 'Mais um a favor. E o próximo?', 'O ferro dilatou.'],
  ['Todos os corvos são pretos.', 2, 'Sapato não é corvo.', 'Meu sapato é marrom.'],
  ['Nenhum mamífero põe ovos.', 0, 'Bastou um bicho.', 'O ornitorrinco põe.'],
  ['Toda pedra afunda na água.', 0, 'A pedra-pomes boia.', 'Esta pedra-pomes boiou.'],
  ['Todo gato adulto ronrona.', 1, 'Combina, e não garante os outros.', 'O meu ronrona.'],
  ['Alguns cisnes são pretos.', 2, 'A frase não fala de todos.', 'Este cisne é branco.'],
  ['O ônibus das sete nunca atrasa.', 0, '“Nunca” cai com uma vez.', 'Hoje, atrasou.'],
  ['Toda estrela brilha.', 1, 'A favor, sem provar.', 'O Sol brilha.'],
  ['Todo número par maior que 2 é soma de dois primos.', 1, 'Testado em números enormes, e ainda sem prova.', '10 é 3 + 7.']];
const POPP = [
  ['O cometa será visto às 21 h, ao norte.', 0, 'Se não aparecer, caiu.'],
  ['Coisas boas virão, no tempo certo.', 1, 'Quando seria o tempo errado?'],
  ['O remédio não fez efeito porque você tomou sem vontade.', 2, 'Desculpa que não se testa.'],
  ['Se misturar estes dois pós, a temperatura sobe 10 graus.', 0, 'Ponha o termômetro.'],
  ['Você é sociável, mas às vezes prefere ficar só.', 1, 'Serve para todo mundo.'],
  ['O fantasma não apareceu porque havia céticos na sala.', 2, 'A falha virou prova a favor.'],
  ['Esta ponte aguenta 40 toneladas.', 0, 'Dá para conferir, com cuidado.'],
  ['O jogo pode terminar de muitas formas.', 1, 'Não exclui nenhuma.'],
  ['A profecia falou em “um rei”: pode ser qualquer pessoa importante.', 2, 'Esticou a palavra depois.'],
  ['Nenhum sinal viaja mais rápido que a luz.', 0, 'Um só mais rápido a derruba.']];
const KUHN = [
  ['Falta só ajustar mais uma peça: o método é o de sempre.', 0, 'Quebra-cabeça com a figura na caixa.'],
  ['Nada mais encaixa. Será que perguntamos a coisa errada?', 1, 'Desconfia-se da caixa.'],
  ['Joguem fora os livros de ontem: aquilo nem é um planeta!', 2, 'Até as palavras mudaram.'],
  ['Medimos de novo, agora com seis casas decimais.', 0, 'Mais precisão, mesmas ideias.'],
  ['Cada laboratório inventa um remendo diferente para o mesmo problema.', 1, 'Os remendos se multiplicam.'],
  ['Os alunos novos já não entendem como se pensava antes.', 2, 'Outra ciência normal vai começar.'],
  ['O resultado estranho? Deve ser poeira no aparelho.', 0, 'A anomalia vai para a gaveta.'],
  ['Até os mais velhos voltaram a discutir o que é uma explicação.', 1, 'Filosofia no corredor.'],
  ['A Terra é só mais um dos que giram.', 2, 'Copérnico troca o baralho.'],
  ['Minha tese é preencher a linha 47 da tabela.', 0, 'Uma peça de cada vez.']];
const LAKA = [
  ['A luz desviou, como previa a conta feita anos antes.', 0, 'Previsão nova e confirmada.'],
  ['Toda vez que falha, acrescentam uma exceção com a data da falha.', 1, 'Só corre atrás do prejuízo.'],
  ['Supomos que o telescópio está bem ajustado.', 2, 'Uma auxiliar: dá para conferir e trocar.'],
  ['O cometa voltou no ano anunciado.', 0, 'Halley estava certo.'],
  ['Vulcano não aparece? Deve estar sempre do lado de lá do Sol.', 1, 'Desculpa sem previsão.'],
  ['Consideramos que o vento não atrapalhou a medida.', 2, 'Suposição que acompanha o teste.'],
  ['A teoria anunciou um elemento que faltava na tabela, e ele foi achado.', 0, 'Como nos espaços que Mendeleiev deixou.'],
  ['Explicamos tudo, sempre depois que acontece.', 1, 'E nunca antes.'],
  ['Admitimos que não há outro planeta por perto.', 2, 'Foi nela que Le Verrier mexeu.'],
  ['Apontaram para onde a conta mandava, e lá estava o planeta.', 0, 'Netuno.']];
const METO = [
  ['Sempre foi assim, nem preciso medir.', 0, 'A opinião dispensa provas.'],
  ['Aprende-se contra uma ideia anterior.', 1, 'O obstáculo tem de ser vencido.'],
  ['Mostre-me uma regra, e eu lhe mostro um gênio que a quebrou.', 2, 'Contra o método.'],
  ['Minha tia usou e funcionou. Fim de conversa.', 0, 'Não quer perguntar.'],
  ['O aluno não chega vazio: chega cheio de respostas.', 1, 'Observação de professor.'],
  ['Cientistas são ótimos. Não precisam de altar.', 2, 'Queria leigos na conversa.'],
  ['Está na cara. Para que experiência?', 0, 'O que está na cara engana.'],
  ['Desconfie da imagem bonita: ela explica cedo demais.', 1, 'A imagem também é obstáculo.'],
  ['A história da ciência é mais divertida e mais bagunçada que os manuais.', 2, 'E ele gostava disso.'],
  ['O que é evidente foi o que mais me atrasou.', 1, 'Nada é evidente; tudo é construído.']];
const COMU = [
  ['Cale-se: eu sou o diretor.', 0, 'O cargo não é argumento.'],
  ['Escolhemos o vencedor. Como? Isso é assunto interno.', 1, 'Ninguém pode conferir.'],
  ['Obrigado pela crítica! (E o artigo saiu igualzinho.)', 2, 'Ouvir sem mudar nem explicar.'],
  ['Você é só estagiária.', 0, 'E se ela estiver certa?'],
  ['O estudo é seguro. Os dados são segredo da empresa.', 1, 'Sem dados, sem confiança.'],
  ['Já nos avisaram desse erro três vezes.', 2, 'Três avisos, nenhum efeito.'],
  ['Conversa de menina.', 0, 'O que disseram a Marie Tharp.'],
  ['As regras mudaram ontem, depois que vimos os resultados.', 1, 'Regra se mostra antes.'],
  ['Recebemos dez objeções. Próximo assunto.', 2, 'Faltou responder.'],
  ['Aqui só fala quem tem prêmio.', 0, 'Boas perguntas não usam medalha.']];
const FCIE = [
  ['Que resultado faria você mudar de ideia?', 0, 'Falseabilidade na conversa.'],
  ['Vocês dois usam a mesma palavra para coisas diferentes.', 1, 'Sem medida comum.'],
  ['Essa certeza cômoda é a sua primeira inimiga.', 2, 'Obstáculo epistemológico.'],
  ['Quem da comunidade ainda não foi ouvido sobre isto?', 3, 'Objetividade como crítica.'],
  ['Prefiro uma ideia ousada e errada a uma que nada arrisca.', 0, 'Conjecturas e refutações.'],
  ['Antes, todos viam uma pedra balançando; depois, um pêndulo.', 1, 'Mudou o que se vê.'],
  ['A boa imagem ajudou você até ontem. Hoje, atrapalha.', 2, 'Imagem que vira obstáculo.'],
  ['Ninguém é neutro sozinho; por isso, abram os dados.', 3, 'A comunidade corrige.'],
  ['Passou em mil testes? Ótimo. Está corroborada, e não provada.', 0, 'Porta encostada.'],
  ['Toda gente nesta sala aprendeu com os mesmos exemplos.', 1, 'É o paradigma.']];

// M1
FW.prisma = function (el) {
  cena(el, [{ id: 'p', r: 'O prisma', op: ['no lugar', 'retirado'] }, { id: 'q', r: 'O observador', op: ['acredita nos raios', 'não sabe de nada'] }], s => { const vê = s.q == 0; let g = R(0, 0, 360, 180, '#1D2440', { r: 8 }) + R(18, 74, 62, 40, '#6B7690', { s: '#fff', w: 1.5, r: 5 }) + T(49, 132, 'lâmpada', { fs: 12, c: '#fff' }) + (s.p == 0 ? `<polygon points="150,118 176,66 202,118" fill="#8FC0E4" stroke="#fff" stroke-width="2"/>` + T(176, 138, 'prisma', { fs: 12, c: '#fff' }) : `<polygon points="150,118 176,66 202,118" fill="none" stroke="#6B7690" stroke-width="1.5" stroke-dasharray="5 4"/>` + T(176, 138, 'no bolso!', { fs: 12, c: '#FFD166' })) + R(318, 24, 9, 134, '#C9CFDB') + gente(262, 168, vê ? lr : '#8A94AB', 1.8); if (vê) [48, 66, 84].forEach(y => g += R(300, y, 18, 6, '#B79CF0', { op: .75 }) + T(288, y + 7, '•', { fs: 14, c: '#B79CF0' })); g += vê ? R(196, 18, 96, 30, '#fff', { s: nv, r: 10 }) + T(244, 38, 'Estou vendo!', { fs: 12 }) : R(206, 18, 86, 30, '#fff', { s: nv, r: 10 }) + T(249, 38, 'Vendo o quê?', { fs: 11.5 }); return { f: [360, 180, g], n: s.q == 1 ? 'Quem não foi avisado do que <b>deveria</b> ver não vê nada, com prisma ou sem prisma.' : s.p == 0 ? 'Ele descreve faixas fracas, em lugares certos. Parece convincente. Agora, tire o prisma sem contar.' : 'O prisma está no bolso de Wood, e ele vê <b>as mesmas faixas</b>. Então o que as fazia aparecer?' }; });
};
FW.cha = function (el) {
  const L = [1, 16, 36, 16, 1];
  let h = [0, 0, 0, 0, 0], u = -1, tot = 0;
  const joga = n => { for (let i = 0; i < n; i++) { let a = 0, v = 4, r = 8; for (let k = 0; k < 4; k++) { if (Math.random() < v / r) { a++; v--; } r--; } h[a]++; u = a; tot++; } };
  cena(el, [{ id: 'u', bt: 'Um palpite', on: () => joga(1) }, { id: 'c', bt: 'Cem palpites', on: () => joga(100) }, { id: 'z', bt: 'Zerar', c: 'alt', on: () => { h = [0, 0, 0, 0, 0]; u = -1; tot = 0; } }], s => { const mx = Math.max(1, ...h); let g = R(0, 0, 360, 200, '#FBF6EA', { r: 8 }) + Ln(30, 166, 330, 166, nv, 2); h.forEach((v, i) => { const x = 60 + i * 60, H = 118 * v / mx; g += R(x - 20, 166 - H, 40, H, i == 4 ? vd : az, { r: 3 }) + T(x, 184, i, { fs: 14 }) + (v ? T(x, 160 - H, v, { fs: 12 }) : ''); }); return { f: [360, 200, g], n: (tot == 0 ? 'Oito xícaras: ache as quatro em que o leite veio primeiro. Quem só <b>chuta</b> acerta quantas?' : tot == 1 ? `Um chute: ${u} de 4.` : `${tot} pessoas chutando. Acertaram as quatro: <b>${h[4]}</b>. O esperado é cerca de 1 em cada 70.`) + '<br><small>Embaixo de cada barra: quantas das quatro foram achadas.</small>' }; });
};
// M2
FW.cisnes = function (el) {
  cena(el, [{ id: 'l', r: 'Onde contar', op: ['Europa', 'rio na Austrália'] }, { id: 'n', r: 'cisnes vistos', a: 0, b: 60, v: 8 }], s => { const c = (x, y, k) => `<g transform="translate(${x} ${y}) scale(.62)"><path d="M0 8 q3 13 20 13 q17 0 20 -14 q-10 5 -20 2 q-5 -2 -3 -9 q3 -9 -3 -13 q-6 -3 -9 2 l-6 3 l7 1 q3 4 -1 9 q-4 5 -5 6z" fill="${k ? '#1B1B22' : '#fff'}" stroke="${nv}" stroke-width="1.8"/></g>`; let g = R(0, 0, 360, 190, s.l ? '#9CC5C0' : '#A9CFEA', { r: 8 }); const p = s.l == 1 ? Math.min(s.n, 60) : 0; for (let i = 0; i < s.n; i++) g += c(14 + (i % 12) * 28.5, 22 + Math.floor(i / 12) * 35, s.l == 1); return { f: [360, 190, g], n: s.n == 0 ? 'Nenhum cisne contado. Já tem opinião? Cuidado.' : s.l == 0 ? `${s.n} de ${s.n} são brancos. “Todos os cisnes são brancos” está ${s.n < 20 ? 'com algum apoio' : 'muito apoiada'}. Está <b>provada</b>? Falta quantos?` : `${s.n == 1 ? 'Um só cisne preto' : s.n + ' cisnes pretos'}. A lei “todos são brancos” ${s.n == 1 ? 'já caiu: um basta.' : 'caiu no primeiro. Os outros ' + (s.n - 1) + ' nem eram necessários.'} Cuidado, também, com a lei nova: “aqui, todos são pretos”...` }; });
};
// M3
FW.risco = function (el) {
  const P = [['pode chover ou não', [1, 1, 1, 1]], ['vai chover', [0, 1, 1, 1]], ['chove forte, de tarde', [0, 0, 0, 1]]], M = ['seco', 'garoa', 'chuva de manhã', 'forte, de tarde'];
  folha(el, [{ id: 'p', r: 'A previsão', op: P.map(x => x[0]) }, { id: 'm', r: 'O tempo que fez', op: M }], s => { const p = P[s.p]; let g = R(0, 0, 360, 140, '#E9EDF6', { r: 8 }); M.forEach((m, i) => { const x = 10 + i * 87, ok = p[1][i]; g += R(x, 12, 80, 100, ok ? '#DDF0E0' : '#F9D9DC', { s: i == s.m ? nv : 'none', w: 4, r: 8 }); if (i == 0) g += C(x + 40, 50, 15, '#F7C948', nv, 1.5); else { g += `<path d="M${x + 20} 56 q-6 -16 12 -17 q8 -15 22 -4 q16 0 12 17 q-2 6 -8 6 h-32 q-6 0 -6 -2z" fill="#fff" stroke="${nv}" stroke-width="1.8"/>`; for (let k = 0; k < [0, 2, 3, 6][i]; k++) g += Ln(x + 22 + (k % 3) * 14 + (k > 2 ? 6 : 0), 66 + (k > 2 ? 13 : 0), x + 19 + (k % 3) * 14 + (k > 2 ? 6 : 0), 75 + (k > 2 ? 13 : 0), az, 2.5); } g += T(x + 40, 105, ok ? 'permitido' : 'proibido', { fs: 11, c: ok ? vd : vm }); }); g += T(180, 131, 'com borda: o que aconteceu', { fs: 11.5 }); const ok = p[1][s.m], n = p[1].filter(x => !x).length; return `<div class="fig">${SVG(360, 140, g)}</div>` + quadro(ok ? (n ? 'Resistiu!' : 'Acertou... e daí?') : 'Derrubada', ok ? (n == 0 ? 'Esta previsão não proíbe nada. Acertaria com qualquer tempo, e por isso não diz <b>nada</b>.' : n == 1 ? 'Arriscou pouco e ganhou pouco: só o dia seco a derrubaria.' : 'Três em quatro resultados a derrubariam, e ela passou. <b>Isso</b> impressiona.') : 'Aconteceu o que ela proibia. Bom sinal: era uma previsão de verdade. Corrija e arrisque de novo.', ok ? (n ? vd : ma) : vm) + quadro('Quanto arriscava', `Proibia ${n} de 4 resultados.`, '#66708A'); });
};
// M4
FW.baralho = function (el) {
  const K = [['a primeira', '6', '♠', 1], ['a segunda', '4', '♥', 0], ['a terceira', '7', '♦', 1]];
  cena(el, [{ id: 'c', r: 'A carta', op: K.map(x => x[0]) }, { id: 'q', r: 'tempo de olhar', a: 0, b: 3, v: 0, fmt: v => ['um piscar', 'curto', 'médio', 'longo'][v] }], s => { const k = K[s.c], cor = k[3] ? vm : '#15151c', tr = s.c < 2, bl = [5, 2.6, 1, 0][s.q]; let n = +k[1], p = n == 6 ? [[150, 66], [150, 105], [150, 144], [210, 66], [210, 105], [210, 144]] : n == 4 ? [[150, 72], [210, 72], [150, 138], [210, 138]] : [[150, 66], [150, 105], [150, 144], [210, 66], [210, 105], [210, 144], [180, 86]]; let g = R(0, 0, 360, 210, '#2E6B4F', { r: 8 }) + `<filter id="bz"><feGaussianBlur stdDeviation="${bl}"/></filter><g filter="url(#bz)">` + R(116, 14, 128, 182, '#fff', { s: nv, w: 2, r: 12 }) + T(132, 38, k[1], { fs: 18, c: cor }) + T(228, 188, k[1], { fs: 18, c: cor }) + p.map(q => T(q[0], q[1] + 9, k[2], { fs: 30, c: cor })).join('') + '</g>'; const X = s.c == 2 ? ['Sete de ouros!', 'Sete de ouros, claro.', 'Sete de ouros. Por que a pergunta?', 'Sete de ouros, sem truque. Você começou a desconfiar de todas?'] : [['Seis de copas! (Tem certeza?)', 'Seis de... copas. É, copas.', 'Há algo errado nela. O quê?', '<b>Seis de espadas, vermelho!</b> Não existe no baralho. Agora, você o achará depressa.'], ['Quatro de espadas! (Tem certeza?)', 'Quatro de espadas. Acho.', 'Não sei mais que naipe é este.', '<b>Quatro de copas, preto!</b> Você viu o que o seu baralho permitia.']][s.c]; return { f: [360, 210, g], n: '“' + X[s.q].replace(/^([^(<]*)/, '$1') + '”' + (tr && s.q == 3 ? '<br><small>Falas inventadas, no espírito da experiência de 1949.</small>' : '') }; });
};
FW.crise = function (el) {
  cena(el, [{ id: 'r', r: 'Há uma teoria rival?', op: ['não', 'sim'] }, { id: 'a', r: 'anomalias', a: 0, b: 10, v: 1 }], s => { const cai = s.r == 1 && s.a >= 7; let g = R(0, 0, 360, 190, '#E6EEF8', { r: 8 }) + R(0, 164, 360, 26, '#B9C9A8'); const casa = (x, c, k) => R(x, 74, 110, 90, c, { s: nv, w: 3 }) + `<polygon points="${x - 12},74 ${x + 55},28 ${x + 122},74" fill="${k}" stroke="${nv}" stroke-width="3"/>` + R(x + 42, 120, 26, 44, '#8A5A2B', { s: nv, w: 2 }) + R(x + 12, 90, 22, 20, '#fff', { s: nv, w: 2 }) + R(x + 76, 90, 22, 20, '#fff', { s: nv, w: 2 }); let v = casa(50, '#F4D9A8', '#C65D3B'); for (let i = 0; i < s.a; i++) { const x = 58 + (i * 37) % 92, y = 82 + (i * 23) % 60; v += `<path d="M${x} ${y} l6 8 l-5 7 l7 9" fill="none" stroke="${vm}" stroke-width="2.6"/>`; } g += cai ? `<g transform="rotate(-13 50 164)" opacity=".45">${v}</g>` : v; if (s.r) g += `<g opacity="${cai ? 1 : .45}">${casa(222, '#CFE3F5', az)}</g>`; for (let i = 0; i < 3; i++) g += gente((cai ? 204 : 172) + i * 14, 184, [lr, vd, rx][i], .9); return { f: [360, 190, g], n: cai ? '<b>Revolução.</b> Mudam-se todos, ou quase. Lá dentro, os cômodos têm outros nomes. Começa outra ciência normal.' : s.a <= 2 ? '<b>Ciência normal.</b> Uma rachadura? Passa-se uma tinta. Há muito trabalho a fazer.' : s.a <= 6 ? 'As <b>anomalias</b> se juntam. ' + (s.r ? 'A casa nova parece bonita, mas ainda é cedo para mudar.' : 'Alguns jovens olham para o teto com atenção.') : '<b>Crise.</b> Todos veem as rachaduras. E ninguém sai: não há outra casa. Não se larga um paradigma para morar na rua.' }; });
};
// M5
FW.netuno = function (el) {
  const X = [[['Durante anos, ninguém achou erro na conta. Boa ideia conferir, e não era isso.', 'Apontaram o telescópio para onde a conta mandava. <b>Netuno!</b> Um dos maiores acertos da ciência.', 'Teria sido uma pena: largar Newton aqui faria perder um planeta.']], [['Refizeram tudo. O desvio continua lá, pequenino e teimoso.', 'Procuraram <b>Vulcano</b> por décadas. Alguns juraram que o viram. Nada.', 'Desta vez, sim! Em 1915, a teoria de Einstein dá o desvio certo, sem planeta extra.']]];
  folha(el, [{ id: 'p', r: 'O planeta torto', op: ['Urano', 'Mercúrio'] }, { id: 'h', r: 'A sua aposta', op: ['erro na conta', 'há outro planeta', 'mudar a teoria'] }], s => { const certo = s.p == 0 ? 1 : 2; let g = R(0, 0, 360, 170, '#12182F', { r: 8 }); for (let i = 0; i < 26; i++) g += C((i * 71) % 356 + 2, (i * 43) % 166 + 2, .9, '#fff'); const X0 = s.p == 0 ? -120 : 180, r = s.p == 0 ? 330 : 62; if (s.p == 0) g += C(18, 85, 14, '#F7C948') + `<path d="M196 8 A330 330 0 0 1 196 162" fill="none" stroke="#6C7BA8" stroke-width="1.6" stroke-dasharray="6 5"/><path d="M196 8 Q222 60 232 88 Q222 130 196 162" fill="none" stroke="${lr}" stroke-width="3"/>` + C(231, 86, 11, '#9FE0E4', '#fff', 1.5) + T(182, 91, 'Urano', { fs: 13, c: '#fff' }); else g += C(168, 85, 22, '#F7C948') + `<ellipse cx="180" cy="85" rx="96" ry="58" fill="none" stroke="#6C7BA8" stroke-width="1.6" stroke-dasharray="6 5"/><ellipse cx="180" cy="85" rx="96" ry="58" fill="none" stroke="${lr}" stroke-width="3" transform="rotate(14 168 85)"/>` + C(270, 107, 8, '#C9B79C', '#fff', 1.5) + T(312, 128, 'Mercúrio', { fs: 13, c: '#fff' }); if (s.h == 1) g += s.p == 0 ? C(316, 84, 13, '#4C6FE0', '#fff', 1.5) + T(316, 116, 'Netuno', { fs: 13, c: '#FFD166' }) : C(212, 58, 6, 'none', '#FFD166', 1.6) + T(256, 34, 'Vulcano?', { fs: 13, c: '#FFD166' }); if (s.h == 0) g += T(60, 28, '2 + 2 = ?', { fs: 15, c: '#FFD166' }); if (s.h == 2) g += T(66, 28, s.p == 0 ? 'adeus, Newton?' : 'Einstein, 1915', { fs: 13, c: '#FFD166' }); return `<div class="fig">${SVG(360, 170, g)}</div>` + quadro(s.h == certo ? 'Era isso!' : 'Não era', X[s.p][0][s.h], s.h == certo ? vd : vm) + quadro('Repare', 'Tracejado: o caminho esperado. Laranja: o observado, muito exagerado no desenho. No dia da aposta, os dois casos <b>pareciam iguais</b>.', '#66708A'); });
};
FW.cinturao = function (el) {
  cena(el, [{ id: 'm', r: 'Como remendar', op: ['com previsões novas', 'só com desculpas'] }, { id: 'g', r: 'pancadas', a: 0, b: 10, v: 3 }], s => { const bom = s.m == 0; let g = R(0, 0, 360, 200, '#EEF1F8', { r: 8 }) + C(130, 100, 40, nv) + T(130, 96, 'núcleo', { fs: 13, c: '#fff' }) + T(130, 112, 'duro', { fs: 13, c: '#fff' }); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 - 1.57, bt = i < s.g, x = 130 + 70 * Math.cos(a), y = 100 + 70 * Math.sin(a); g += `<rect x="${(x - 19).toFixed(1)}" y="${(y - 11).toFixed(1)}" width="38" height="22" rx="5" transform="rotate(${(a * 57.3 + 90).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${!bt ? '#C9D3E8' : bom ? '#7DC48F' : '#E8A0A6'}" stroke="${nv}" stroke-width="1.6"/>`; } const nov = bom ? Math.floor(s.g * .6) : 0; g += T(284, 62, 'previsões novas', { fs: 12 }) + T(284, 92, nov, { fs: 28, c: vd }) + T(284, 126, 'desculpas', { fs: 12 }) + T(284, 156, s.g - nov, { fs: 28, c: vm }); return { f: [360, 200, g], n: (s.g == 0 ? 'Nenhuma pancada: ninguém testou ainda. Isso não é mérito.' : bom ? 'Cada remendo trouxe algo a mais para conferir, e parte se confirmou. O programa <b>progride</b>, mesmo apanhando.' : s.g < 5 ? 'Uma ou outra desculpa, todos dão. Fique de olho no placar.' : 'O núcleo está intacto. E daí? Tudo o que ele faz é se defender. O programa <b>degenera</b>.') + '<br><small>Placar inventado, para mostrar a ideia.</small>' }; });
};
// M6
FW.regra = function (el) {
  const R0 = ['não contrarie o que já se sabe', 'só fale com prova completa', 'fique na sua área'], K = [['Galileu', ['Todos “sabiam” que a Terra parava. Ele teria ficado quieto.', 'Faltavam-lhe provas, e sobrava conversa boa. Teríamos esperado décadas.', 'Era matemático, e mexeu com a física e com o céu.']], ['Wegener', ['Continentes parados eram o abecê da geologia. Nada de livro.', 'Não sabia o que empurrava os continentes. O livro ficaria na gaveta.', 'Meteorologista! Que volte às nuvens.']], ['Marshall', ['“Nada vive no ácido.” Fim. E milhões continuariam com dor.', 'Um estômago só não prova nada. Mas fez os outros <b>olharem</b>.', 'Esta ele até obedeceu: era médico. E riram do mesmo jeito.']]];
  folha(el, [{ id: 'r', r: 'A regra', op: R0 }, { id: 'k', r: 'O caso', op: K.map(x => x[0]) }], s => { let g = R(0, 0, 360, 130, '#E9EDF6', { r: 8 }) + R(0, 110, 360, 20, '#C9CFDB') + R(176, 62, 9, 50, nv) + R(120, 26, 122, 42, '#fff', { s: vm, w: 4, r: 6 }) + T(181, 45, ['NÃO', 'SÓ COM', 'FIQUE NA'][s.r], { fs: 13, c: vm }) + T(181, 60, ['CONTRARIE', 'PROVA', 'SUA ÁREA'][s.r], { fs: 13, c: vm }) + gente(66, 114, [ma, az, vd][s.k], 2); if (s.k == 0) g += `<g transform="rotate(-24 298 60)">${R(262, 52, 72, 14, '#C98A3C', { s: nv, w: 2 })}</g>` + Ln(298, 66, 284, 110, nv, 3) + Ln(298, 66, 314, 110, nv, 3); if (s.k == 1) g += `<path d="M264 34 q20 -12 22 8 q-2 16 12 22 q4 18 -12 34 q-16 -8 -14 -28 q-14 -14 -8 -36z" fill="#7DB36B" stroke="${nv}" stroke-width="2"/><path d="M314 44 q22 0 26 16 q-14 8 -14 34 q-14 -2 -12 -24 q-10 -12 0 -26z" fill="#D9A25B" stroke="${nv}" stroke-width="2"/>`; if (s.k == 2) g += `<path d="M278 46 h40 l-5 62 h-30z" fill="#fff" stroke="${nv}" stroke-width="2.5"/><path d="M280 66 h36 l-3 40 h-30z" fill="#D8C27A"/>` + C(292, 80, 3, vm) + C(304, 92, 3, vm) + C(300, 74, 2.5, vm); return `<div class="fig">${SVG(360, 130, g)}</div>` + quadro('Se ' + K[s.k][0] + ' obedecesse', K[s.k][1][s.r], lr) + quadro('Agora, o outro lado', ['A regra também barra milhares de ideias ruins. Quanto vale perder uma boa?', 'Sem exigir prova em algum momento, Vulcano estaria nos livros.', 'Quem vem de fora traz perguntas novas e, às vezes, erros básicos.'][s.r], '#66708A'); });
};
// M7
FW.oceano = function (el) {
  cena(el, [{ id: 'n', r: 'perfis', a: 1, b: 6, v: 1 }, { id: 'v', r: 'mostrar o que se repete', op: ['não', 'sim'] }], s => { let g = R(0, 0, 360, 230, '#0F2C4F', { r: 8 }); for (let k = 0; k < s.n; k++) { let p = ''; const y0 = 44 + k * 34; for (let i = 0; i <= 80; i++) { const x = 10 + i * 4.25, d = Math.abs(x - 180), rg = 22 * Math.exp(-Math.pow(d / 72, 2)), vv = d < 11 ? 17 * (1 - d / 11) : 0, rz = 4.4 * Math.sin(i * 1.7 + k * 2.3) + 3 * Math.sin(i * .83 + k * 5.1); p += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (y0 - rg + vv + (d < 14 ? rz * .15 : rz)).toFixed(1); } g += `<path d="${p}" fill="none" stroke="#9FD8F0" stroke-width="2.4"/>`; } if (s.v) g += R(163, 8, 34, 26 + s.n * 34, 'none', { s: lr, w: 3, r: 8 }); return { f: [360, 230, g], n: s.n == 1 ? 'Um navio, um perfil. Um corte no alto da serra? Pode ser uma falha do aparelho.' : s.n < 4 ? 'De novo, no mesmo lugar. Coincidência?' : s.v ? 'Um <b>vale</b>, ao longo de todo o oceano. A crosta se abre ali. “Conversa de menina”, disseram.' : 'Olhe para o meio de cada linha. O que todas têm?' + '<br><small>Perfis desenhados para mostrar a ideia, e não os originais.</small>' }; });
};
FW.barco = function (el) {
  cena(el, [{ id: 'm', r: 'O mar', op: ['calmo', 'agitado'] }, { id: 'n', r: 'tábuas de uma vez', a: 0, b: 10, v: 1 }], s => { const lim = s.m ? 2 : 4, af = s.n > lim; const dy = af ? Math.min(58, 14 + (s.n - lim) * 9) : 0, a = af ? 12 : s.m ? -5 : 0; let g = R(0, 0, 360, 200, s.m ? '#C6CFDD' : '#D9ECF8', { r: 8 }) + `<g transform="translate(0 ${dy}) rotate(${a} 180 120)"><path d="M70 92 h220 l-34 54 h-152z" fill="#D9A25B" stroke="${nv}" stroke-width="3"/>`; for (let i = 0; i < 10; i++) { const x = 104 + (i % 5) * 31, y = 97 + Math.floor(i / 5) * 24; g += R(x, y, 28, 20, i < s.n ? '#0F2C4F' : '#C98A3C', { s: nv, w: 1.5 }); } g += Ln(180, 92, 180, 18, nv, 5) + `<path d="M186 22 q58 26 0 60z" fill="#fff" stroke="${nv}" stroke-width="2"/>` + gente(128, 92, lr, 1.2) + gente(238, 92, rx, 1.2) + '</g>'; const o = s.m ? 13 : 5; g += `<path d="M0 150 q22 ${-o} 45 0 t45 0 t45 0 t45 0 t45 0 t45 0 t45 0 t45 0 V200 H0z" fill="#2F74A8" fill-opacity=".82"/>`; return { f: [360, 200, g], n: s.n == 0 ? 'Ninguém mexe em nada. A madeira apodrece em silêncio.' : !af ? (s.n == 1 ? 'Uma tábua sai, outra entra, e os marinheiros pisam nas demais. É assim que se conserta uma ideia.' : 'Ousado, e ainda flutua. Uma <b>revolução</b> troca muitas tábuas, mas não todas.') : s.n == 10 ? '“Vou duvidar de tudo e recomeçar do zero.” Em alto-mar, isso se chama <b>nadar</b>.' : 'Glub. Faltou chão para trocar o resto.' + (s.m ? ' Em tempo de crise, menos ainda.' : '') }; });
};
// M8
FW.pesca = function (el) {
  const M = ['peso', 'colesterol', 'sono', 'humor', 'sódio', 'pressão', 'cintura', 'pulso', 'fome', 'energia', 'açúcar', 'memória', 'pele', 'dor', 'ferro', 'fôlego', 'foco', 'bem-estar']; let v = M.map(() => Math.random()), k = 1, a = 0, conta = {};
  const novo = () => { v = M.map(() => Math.random()); k++; };
  cena(el, [{ id: 'n', r: 'medidas', a: 1, b: 18, v: 18 }, { id: 'r', bt: 'Refazer o estudo', on: novo }], s => { let g = R(0, 0, 360, 190, '#FBF6EA', { r: 8 }), ach = []; M.forEach((m, i) => { const x = 8 + (i % 3) * 116, y = 8 + Math.floor(i / 3) * 29.5, on = i < s.n, sim = on && v[i] < .05; if (sim) ach.push(m); g += R(x, y, 112, 25, sim ? lr : on ? '#fff' : '#EFE9DC', { s: on ? nv : '#D8CFBC', w: 1.3, r: 6 }) + T(x + 56, y + 17, m, { fs: 12, c: sim ? '#fff' : on ? nv : '#B9AF9C' }); }); const p = Math.round(100 * (1 - Math.pow(.95, s.n))); return { f: [360, 190, g], n: (ach.length ? `<b>Extra! Extra!</b> “Chocolate mexe com: ${ach.join(', ')}!” E o chocolate não fez <b>nada</b>: foi sorteio.` : 'Nada desta vez. Refaça, ou meça mais coisas. É só ter paciência...') + `<br>Chance de achar algo por sorte: <b>${p}%</b>.<br><small>Cada medida tem 5% de alarme falso. Aqui, supomos que não dependem umas das outras.</small>` }; });
};
