// FL27 · Justiça, democracia e direitos humanos: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414', rx = '#7A5AA8';
const CRIT = [
  ['Quem chega ao hospital com o caso mais grave passa na frente.', 1, 'O que conta é o quanto se precisa.'],
  ['Um voto para cada pessoa, seja quem for.', 0, 'Ninguém conta em dobro.'],
  ['A medalha vai para quem correu mais rápido.', 2, 'O prêmio segue o desempenho.'],
  ['Cada um dos seis irmãos ganha uma fatia do mesmo tamanho.', 0, 'Partes iguais.'],
  ['O remédio fica com quem está doente.', 1, 'Dar metade ao irmão sadio seria tolice.'],
  ['A vaga é de quem fez a melhor prova.', 2, 'Critério do resultado.'],
  ['O bebê ganha o leite; o pai, o arroz.', 1, 'Precisam de coisas diferentes.'],
  ['Todos os jogadores têm o mesmo tempo de relógio.', 0, 'Mesma medida para todos.'],
  ['O bônus é proporcional às vendas.', 2, 'Mais resultado, mais bônus.'],
  ['A rampa vem antes da pintura: há um aluno de cadeira de rodas.', 1, 'A necessidade puxou a fila.']];
const VEUS = [
  ['Só os filhos de médicos podem estudar medicina.', 1, 'Você aceitaria sem saber quem são os seus pais?'],
  ['Há escola boa e gratuita em todos os bairros.', 0, 'Boa para quem quer que você venha a ser.'],
  ['Quem nasce com deficiência que se arranje.', 1, 'Pode ser você quando o véu cair.'],
  ['Cada um escolhe a sua religião ou nenhuma.', 0, 'Você não sabe em que vai crer.'],
  ['A língua da maioria é a única permitida, até em casa.', 1, 'E se a sua for a outra?'],
  ['O cirurgião ganha mais, e com isso há cirurgião no posto do morro.', 0, 'A diferença ajuda quem tem menos.'],
  ['Dez vivem no luxo, e noventa passam fome.', 1, 'Aposta péssima: nove chances em dez.'],
  ['Todos podem votar e ser votados.', 0, 'Liberdade igual para todos.'],
  ['O salário depende da cor da pele.', 1, 'Ninguém sensato assinaria no escuro.'],
  ['O seguro público paga o tratamento de quem adoece.', 0, 'Você não sabe se vai adoecer.']];
const NOZI = [
  ['Se cada um deu a moeda porque quis, onde está a injustiça?', 1, 'O que importa é como a troca aconteceu.'],
  ['Ninguém merece o talento com que nasceu.', 0, 'Para ele, é uma loteria da natureza.'],
  ['Cuidado: a elite que venceu por prova pode ser a mais arrogante de todas.', 2, 'Era o alerta do livro satírico.'],
  ['Uma desigualdade só se justifica se melhorar a vida de quem está pior.', 0, 'É o princípio da diferença.'],
  ['Para manter todos iguais, seria preciso vigiar cada troca.', 1, 'A liberdade desfaz os padrões.'],
  ['Chamam de mérito o que muitas vezes é berço.', 2, 'A palavra nasceu como crítica.'],
  ['O Estado deve proteger contra a força e a fraude, e pouco mais.', 1, 'O Estado mínimo.'],
  ['Escolha as regras sem saber que lugar será o seu.', 0, 'É o véu da ignorância.'],
  ['Quem perde passa a ouvir que a culpa é toda dele.', 2, 'O lado cruel da corrida.'],
  ['Tirar o fruto do meu trabalho é como me obrigar a trabalhar de graça.', 1, 'Comparação polêmica dele sobre impostos.']];
const DEMO = [
  ['Os nomes entram na máquina de pedra, e caem dados brancos e pretos.', 0, 'O acaso escolhe.'],
  ['A cada quatro anos, escolhemos quem vai decidir por nós.', 1, 'Escolhemos representantes.'],
  ['“Você aprova esta mudança na lei? Sim ou não?”', 2, 'O povo decide a questão.'],
  ['Noventa e nove pessoas comuns recebem uma carta: foram chamadas.', 0, 'Um retrato do povo, tirado ao acaso.'],
  ['Na praça, os cidadãos levantam a mão: guerra ou paz.', 2, 'Sem intermediários.'],
  ['O candidato promete e pede apoio.', 1, 'Há campanha, porque há eleição.'],
  ['O jurado foi chamado sem pedir.', 0, 'No júri brasileiro, também se sorteia.'],
  ['O bairro inteiro vota em que obra fazer.', 2, 'Decidem a coisa, e não quem decide.'],
  ['A deputada tem mandato e pode ser trocada na próxima vez.', 1, 'Prazo e troca pelo voto.'],
  ['Para ninguém comprar o juiz, ninguém sabe quem será o juiz.', 0, 'O acaso não aceita suborno.']];
const VOTO = [
  ['Pizza ganha de massa, massa ganha de lanche, e lanche ganha de pizza.', 0, 'Uma roda sem começo.'],
  ['O bairro foi cortado em quatro, e os votos dele não valem mais nada.', 1, 'A linha foi desenhada para isso.'],
  ['Noventa votam por proibir a festa dos outros dez.', 2, 'Votou-se, e o direito sumiu.'],
  ['Com menos da metade dos votos, levaram quase três quartos das cadeiras.', 1, 'Massachusetts, 1812.'],
  ['Cada comparação, dois a dois, dá um vencedor diferente.', 0, 'O problema que Condorcet notou.'],
  ['A turma decide, por maioria, que o novato faça todo o trabalho.', 2, 'Maioria não é licença.'],
  ['O distrito tem a forma de um lagarto.', 1, 'Forma estranha, pergunta certa.'],
  ['“Somos mais. Então a sua língua fica proibida.”', 2, 'Direitos não vão a leilão.'],
  ['Quem escolhe a ordem das votações escolhe o resultado.', 0, 'Acontece quando há uma roda.'],
  ['Juntaram todos os adversários num distrito só.', 1, 'Ganham um e perdem os outros.']];
const DIRE = [
  ['Ninguém será preso sem motivo previsto em lei.', 0, 'Protege a pessoa contra o abuso.'],
  ['Votar e ser votado.', 1, 'Participar do governo.'],
  ['Ter escola gratuita.', 2, 'Exige que alguém construa a escola.'],
  ['Dizer o que pensa num jornal.', 0, 'Liberdade de expressão.'],
  ['Descansar e ter férias.', 2, 'Está no artigo 24 da Declaração.'],
  ['Fundar um partido.', 1, 'Disputar o poder com regras.'],
  ['Seguir uma religião, mudar ou não ter nenhuma.', 0, 'Liberdade de consciência.'],
  ['Ser atendido no posto de saúde.', 2, 'Um serviço que o Estado deve garantir.'],
  ['Propor uma lei com um abaixo-assinado.', 1, 'Iniciativa popular.'],
  ['Ter defesa num julgamento.', 0, 'Sem defesa, não há justiça.']];
const DESO = [
  ['Senta-se no lugar proibido, à vista de todos, e espera a polícia.', 0, 'Pública, pacífica e contra uma lei injusta.'],
  ['Fura a fila do ônibus porque está com pressa.', 1, 'Vantagem só para si.'],
  ['Faz um abaixo-assinado e o entrega na prefeitura.', 2, 'Nenhuma lei foi quebrada.'],
  ['Não paga o imposto da guerra, avisa e aceita a prisão.', 0, 'Foi o que Thoreau fez.'],
  ['Sonega o imposto e esconde o dinheiro.', 1, 'Às escondidas e em proveito próprio.'],
  ['Marcha com autorização, na rua combinada.', 2, 'Direito de reunião.'],
  ['Deixa de andar de ônibus por um ano, com toda a cidade.', 2, 'Ninguém é obrigado a pegar ônibus.'],
  ['Quebra a vitrine e foge.', 1, 'Dano, e ninguém para responder.'],
  ['Estudantes negros pedem café no balcão “só para brancos” e não saem.', 0, 'Quebram a regra diante de todos.'],
  ['Escreve ao jornal contra a lei nova.', 2, 'Crítica livre.']];
const JUAP = [
  ['Eu faria esta regra se não soubesse em que família nasceria?', 0, 'Escolha no escuro.'],
  ['Antes de votar, vamos ouvir quem mora ao lado da obra.', 2, 'Razões antes de contas.'],
  ['Há coisas que não se fazem a ninguém, nem com maioria.', 3, 'O piso de todos.'],
  ['Comprei com o meu dinheiro, de quem quis vender.', 1, 'Troca livre, posse justa.'],
  ['Preso também tem direito a médico.', 3, 'Vale para quem quer que seja.'],
  ['Este imposto ajuda quem está na pior situação?', 0, 'O princípio da diferença.'],
  ['A assembleia do bairro mudou de ideia depois do debate.', 2, 'Mudar de ideia não é perder.'],
  ['O vestido é meu, e só vendo se eu quiser.', 1, 'Ninguém é obrigado a trocar.'],
  ['Toda criança deve ter um registro de nascimento.', 3, 'A porta dos outros direitos.'],
  ['Você corta o bolo, e eu escolho a fatia.', 0, 'Quem corta não sabe qual será a sua.']];

// M1
FW.macacos = function (el) {
  cena(el, [{ id: 'e', r: 'O macaco da esquerda ganha', op: ['pepino', 'uva'] }, { id: 'd', r: 'O da direita ganha', op: ['pepino', 'uva'] }], s => { const irado = (a, b) => a == 0 && b == 1, mac = (x, r, k) => `<path d="M${x - 24} 150 q0 -50 24 -52 q24 2 24 52z" fill="#7A5230" stroke="${nv}" stroke-width="2.5"/>` + C(x, 78, 25, '#7A5230', nv, 2.5) + C(x - 24, 76, 7, '#C79A6B', nv, 2) + C(x + 24, 76, 7, '#C79A6B', nv, 2) + C(x, 82, 17, '#E9CBA0') + C(x - 7, 78, 2.6, nv) + C(x + 7, 78, 2.6, nv) + (r ? Ln(x - 13, 69, x - 4, 74, nv, 2.5) + Ln(x + 13, 69, x + 4, 74, nv, 2.5) + `<ellipse cx="${x}" cy="91" rx="6" ry="4.500" fill="${nv}"/>` : `<path d="M${x - 6} 88 q6 6 12 0" fill="none" stroke="${nv}" stroke-width="2"/>`) + (r ? '' : k ? C(x - 5, 124, 7, rx, nv, 1.5) + C(x + 6, 124, 7, rx, nv, 1.5) + C(x, 134, 7, rx, nv, 1.5) : `<rect x="${x - 17}" y="118" width="34" height="13" rx="6" fill="#7CB66A" stroke="${nv}" stroke-width="1.5"/>`); const A = irado(s.e, s.d), B = irado(s.d, s.e); let g = R(0, 0, 360, 190, '#EEF3E6', { r: 8 }) + Ln(180, 20, 180, 160, '#9AA6C4', 4) + [40, 70, 100, 130].map(y => Ln(174, y, 186, y, '#9AA6C4', 3)).join('') + R(0, 150, 360, 40, '#CDB68C') + mac(90, A, s.e) + mac(270, B, s.d); if (A) g += `<g transform="rotate(35 54 36)">${R(38, 30, 32, 12, '#7CB66A', { s: nv, w: 1.5, r: 6 })}</g>` + T(110, 32, 'fora!', { fs: 15, c: vm }); if (B) g += `<g transform="rotate(-35 306 36)">${R(290, 30, 32, 12, '#7CB66A', { s: nv, w: 1.5, r: 6 })}</g>` + T(248, 32, 'fora!', { fs: 15, c: vm }); return { f: [360, 190, g], n: A || B ? 'O pepino continua igual. O que mudou foi a <b>comparação</b>. Muitos macacos devolveram a comida ou a jogaram longe.' : s.e ? 'Duas uvas. Ninguém reclama.' : 'Dois pepinos. Os dois trabalham e comem em paz.' }; });
};
FW.pizza = function (el) {
  const P = [['Ana', 'não almoçou', 0, 5, 1], ['Beto', 'fez a pizza', 0, 1, 5], ['Ciro', 'chegou agora', 0, 2, 2]], F = [[4, 4, 4], [7, 2, 3], [2, 8, 2]];
  cena(el, [{ id: 'c', r: 'O critério', op: ['partes iguais', 'quem precisa', 'quem fez'] }], s => { const f = F[s.c]; let g = R(0, 0, 360, 200, '#FBF1E2', { r: 8 }) + C(92, 100, 78, '#D9A25B', nv, 3), a0 = -1.5708, cor = [lr, vd, az]; f.forEach((n, i) => { const a1 = a0 + n / 12 * 6.2832; g += `<path d="M92 100 L${(92 + 68 * Math.cos(a0)).toFixed(1)} ${(100 + 68 * Math.sin(a0)).toFixed(1)} A68 68 0 ${a1 - a0 > 3.1416 ? 1 : 0} 1 ${(92 + 68 * Math.cos(a1)).toFixed(1)} ${(100 + 68 * Math.sin(a1)).toFixed(1)}z" fill="${cor[i]}" stroke="#fff" stroke-width="3"/>`; const m = (a0 + a1) / 2; g += T(92 + 42 * Math.cos(m), 106 + 42 * Math.sin(m), '' + n, { fs: 18, c: '#fff' }); a0 = a1; }); P.forEach((p, i) => g += C(200, 46 + i * 54, 13, cor[i], nv, 2) + T(222, 44 + i * 54, p[0], { fs: 15, a: 'start' }) + T(222, 61 + i * 54, p[1], { fs: 12.5, a: 'start', c: '#66708A' })); return { f: [360, 200, g], n: ['Ninguém discute o tamanho. Mas Ana continua com fome, e Beto suou no forno.', 'Ana come mais. Beto pergunta: “e o meu trabalho?”.', 'Beto é recompensado. Ana pergunta: “e quem não pôde ajudar?”.'][s.c] + ' As 12 fatias são as mesmas. Muda a <b>ideia de justiça</b>.' }; });
};
// M2
FW.veu = function (el) {
  const S = [['Um no luxo', [1, 1, 1, 1, 1, 1, 1, 1, 1, 10]], ['Todos iguais', [3, 3, 3, 3, 3, 3, 3, 3, 3, 3]], ['Piso alto', [4, 4, 4, 4, 5, 5, 6, 6, 7, 8]]];
  cena(el, [{ id: 'q', r: 'A sociedade que você escolhe', op: ['um no luxo', 'todos iguais', 'piso alto'] }, { id: 'v', r: 'O véu', op: ['fechado', 'cai no lugar 2', 'cai no 6', 'cai no 10'] }], s => { const A = S[s.q][1], eu = [-1, 1, 5, 9][s.v]; let g = R(0, 0, 360, 200, '#EAE6F4', { r: 8 }); A.forEach((h, i) => { const x = 22 + i * 32, on = i == eu; g += R(x, 172 - h * 13, 24, h * 13, on ? lr : '#A9B4D0', { s: nv, w: on ? 2.5 : 1.2 }) + gente(x + 12, 172 - h * 13 - 1, on ? lr : nv, .85) + T(x + 12, 190, '' + (i + 1), { fs: 12, c: on ? lr : nv }); }); if (s.v == 0) g += `<path d="M0 0 h360 v132 q-22 14 -45 0 t-45 0 t-45 0 t-45 0 t-45 0 t-45 0 t-45 0 t-45 0z" fill="${rx}" opacity=".82"/>` + T(180, 74, 'qual destes é você?', { fs: 18, c: '#fff' }); return { f: [360, 200, g], n: s.v == 0 ? 'Você escolhe a sociedade <b>antes</b> de saber o seu lugar. Agora, deixe o véu cair.' : `Você é o número ${eu + 1} e tem <b>${A[eu]}</b> ${A[eu] == 1 ? 'ponto' : 'pontos'} de bem-estar. ` + (s.q == 0 ? 'Nove em dez vezes, essa aposta acaba mal.' : s.q == 1 ? 'Sem surpresa: todos têm 3. Seguro, mas até o último do “piso alto” tem 4.' : 'Há diferenças, e mesmo quem tem menos está <b>melhor</b> do que nas outras duas. Rawls escolheria esta.') }; });
};
FW.bolo = function (el) {
  cena(el, [{ id: 'x', r: 'onde cortar', a: 1, b: 9, v: 3, fmt: v => v * 10 + '%' }, { id: 'q', r: 'Quem escolhe primeiro', op: ['quem cortou', 'o outro'] }], s => { const a = s.x * 10, b = 100 - a, M = Math.max(a, b), m = Math.min(a, b), eu = s.q ? m : M; let g = R(0, 0, 360, 170, '#FBF1E2', { r: 8 }) + `<ellipse cx="180" cy="140" rx="160" ry="16" fill="#D8CFBC"/>`; const L = 280, X = 40 + L * a / 100; g += R(40, 60, L, 74, '#F4A7B9', { s: nv, w: 2.5, r: 6 }) + R(40, 88, L, 14, '#fff') + R(X - 5, 52, 10, 86, '#FBF1E2') + Ln(X, 26, X, 140, nv, 3) + [60, 110, 160, 210, 260, 300].map(x => C(x, 56, 6, vm, nv, 1.5)).join('') + T(40 + (X - 40) / 2, 124, a + '%', { fs: 15 }) + T(X + (320 - X) / 2, 124, b + '%', { fs: 15 }); return { f: [360, 170, g], n: `Quem cortou fica com <b>${eu}%</b>. ` + (s.q ? (a == 50 ? 'Metade e metade! Sem saber que pedaço lhe caberia, cortou <b>com justiça</b>.' : 'O outro levou o maior. Da próxima vez, onde você cortaria?') : (a == 50 ? 'Foi justo por bondade. Nem todos são bons.' : 'Quem corta e escolhe não tem motivo para caprichar.')) }; });
};
// M3
FW.jogo = function (el) {
  cena(el, [{ id: 'n', r: 'torcedores', a: 0, b: 10, v: 2, fmt: v => v ? v * 100 + ' mil' : '0' }, { id: 'p', r: 'O que se diz', op: ['Nozick', 'Rawls'] }], s => { const G = s.n * 25; let g = R(0, 0, 360, 200, '#F3E3CC', { r: 8 }) + R(0, 168, 360, 32, '#C98A3C') + Ln(330, 168, 330, 40, nv, 5) + R(296, 30, 40, 34, '#fff', { s: nv, w: 2.5 }) + Ln(290, 64, 318, 64, vm, 4) + `<path d="M292 66 l5 22 h14 l5 -22" fill="none" stroke="#8A94AB" stroke-width="2"/>` + `<g transform="translate(236 0)">${gente(0, 166, lr, 2.6)}</g>` + C(262, 86, 11, '#E8743B', nv, 2); for (let i = 0; i < s.n; i++) g += gente(18 + (i % 5) * 26, i < 5 ? 128 : 164, [az, vd, rx][i % 3], 1.1); const h = Math.min(100, G * .4); g += R(160, 166 - h, 34, h, '#F7C948', { s: nv, w: 2 }) + T(177, 156 - h, G ? G + ' mil' : '0', { fs: 13 }); return { f: [360, 200, g], n: (G ? `Cada torcedor põe <b>25 centavos</b> na caixinha dele. Ele recebe ${G} mil dólares. ` : 'Todos começam com partes justas. Chame os torcedores. ') + (s.p ? '<b>Rawls:</b> o prêmio pode ser legítimo. Mas parte do que ele tem é sorte de nascer alto numa época que ama basquete. Impostos podem fazê-la servir também a quem tem menos.' : '<b>Nozick:</b> partida justa e trocas livres dão um resultado justo, por mais desigual que seja.') }; });
};
FW.pista = function (el) {
  cena(el, [{ id: 'a', r: 'Vantagem de partida', op: ['nenhuma', 'pouca', 'muita'] }, { id: 'e', r: 'esforço do azul', a: 1, b: 10, v: 8 }], s => { const lar = 5, V = s.a * 90, X = [46 + V + lar * 14, 46 + s.e * 14].map(x => Math.min(322, x)); let g = R(0, 0, 360, 170, '#D9774A', { r: 8 }) + [0, 1, 2].map(i => Ln(20, 34 + i * 56, 350, 34 + i * 56, '#fff', 3)).join('') + Ln(330, 34, 330, 146, '#fff', 6) + Ln(46 + V, 34, 46 + V, 90, '#F7C948', 5) + Ln(46, 90, 46, 146, '#F7C948', 5) + gente(X[0], 86, lr, 1.6) + gente(X[1], 142, az, 1.6) + T(180, 22, 'mesma pista, mesmo tiro', { fs: 13, c: '#fff' }); const w = X[0] > X[1] ? 0 : X[0] < X[1] ? 1 : 2; return { f: [360, 170, g], n: `O laranja se esforça <b>${lar}</b>. O azul, <b>${s.e}</b>. ` + (w == 2 ? 'Chegam juntos.' : w == 1 ? 'O azul está na frente.' : s.e > lar ? 'O azul correu <b>mais</b> e ficou atrás. Quem olha só a chegada diz: “mérito do laranja”.' : 'O laranja está na frente.') }; });
};
// M4
FW.dados = function (el) {
  folha(el, [{ id: 'c', r: 'Caiu o dado da fileira', op: ['1', '2', '3', '4', '5'] }, { id: 'k', r: 'Cor do dado', op: ['branco', 'preto'] }], s => { let g = R(0, 0, 360, 220, '#E9EDF6', { r: 8 }) + R(90, 10, 230, 200, '#D8CFBC', { s: nv, w: 3, r: 4 }) + R(44, 10, 24, 170, '#C9A25B', { s: nv, w: 2.5, r: 6 }); for (let l = 0; l < 5; l++) for (let c = 0; c < 6; c++) { const on = l == s.c; g += R(102 + c * 36, 24 + l * 36, 28, 22, on ? (s.k ? '#4B5570' : '#fff') : '#B79A62', { s: on ? (s.k ? '#000' : lr) : nv, w: on ? 3 : 1.2, r: 3 }); } g += C(56, 35 + s.c * 34, 9, s.k ? '#1D2440' : '#fff', nv, 2.5) + Ln(70, 35 + s.c * 36, 96, 35 + s.c * 36, lr, 3); return `<div class="fig">${SVG(360, 220, g)}</div>` + quadro(s.k ? 'Dado preto' : 'Dado branco', s.k ? 'A fileira inteira volta para casa. Nada pessoal.' : 'A fileira inteira está escalada: um de cada tribo, todos ao mesmo tempo.', s.k ? '#66708A' : vd) + quadro('Para que isso?', 'Cada fenda guarda a plaquinha de um cidadão. Quem quisesse comprar um jurado não saberia <b>quem</b> comprar.', az); });
};
FW.assembleia = function (el) {
  const M = [['Voto na hora', 'Mil pessoas zangadas votam em um minuto. Em Atenas, em 427 a.C., foi assim: “matem todos os homens de Mitilene”.', 0], ['Dormir e discutir', 'No dia seguinte, reabrem o debate. Diódoto pergunta: isto nos serve? Por poucos votos, <b>voltam atrás</b>.', 1], ['Correr contra o tempo', 'Um segundo barco sai para alcançar o primeiro. Os remadores comem remando. Chega no último instante.', 2]];
  cena(el, [{ id: 'm', r: 'O momento', op: M.map(x => x[0]) }], s => { const b = (x, y, c, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-40 0 h80 q-6 18 -22 18 h-38 q-16 0 -20 -18z" fill="${c}" stroke="${nv}" stroke-width="2.500"/><path d="M0 -2 v-46 M-22 -42 h44 l-4 30 h-36z" fill="#fff" stroke="${nv}" stroke-width="2.500"/>${[-28, -14, 0, 14, 28].map(d => Ln(d, 12, d - 8, 28, nv, 2)).join('')}</g>`; let g; if (s.m < 2) { g = R(0, 0, 360, 170, '#F6EBD3', { r: 8 }) + R(150, 96, 60, 20, '#D8CFBC', { s: nv, w: 2 }) + gente(180, 96, s.m ? vd : vm, 1.8); for (let i = 0; i < 18; i++) { const x = 16 + i * 19.3, up = s.m ? i % 2 : 1; g += gente(x, 158, [az, rx, ma][i % 3], 1) + (up ? Ln(x + 4, 140, x + 9, 126, vm, 3) : Ln(x + 4, 140, x + 9, 126, vd, 3)); } g += T(180, 24, s.m ? 'e se estivermos errados?' : 'matem todos!', { fs: 16, c: s.m ? vd : vm }); } else g = R(0, 0, 360, 170, '#CFE3F5', { r: 8 }) + `<path d="M0 110 q30 -8 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 v60 h-360z" fill="#7FB2DE"/><path d="M300 110 q20 -40 60 -44 v50z" fill="#8FB66B" stroke="${nv}" stroke-width="2"/>` + b(246, 108, vm, .8) + b(110, 118, vd, 1.05) + T(110, 40, 'esperem!', { fs: 15, c: vd }); return { f: [360, 170, g], n: M[s.m][1] }; });
};
// M5
FW.ciclo = function (el) {
  const N = ['praia', 'serra', 'parque'], P = [[0, 1, 2], [1, 2, 0], [2, 0, 1]], D = [[0, 1], [1, 2], [2, 0]], cor = [az, vd, lr];
  cena(el, [{ id: 'd', r: 'O duelo', op: ['praia × serra', 'serra × parque', 'parque × praia'] }], s => { const [a, b] = D[s.d]; let g = R(0, 0, 360, 200, '#EEF1F8', { r: 8 }), va = 0; P.forEach((p, i) => { const x = 64 + i * 116, pa = p.indexOf(a) < p.indexOf(b); va += pa; g += gente(x, 60, [rx, ma, vm][i], 1.5) + p.map((k, j) => { const on = k == a || k == b; return R(x - 44, 68 + j * 30, 88, 25, on ? cor[k] : '#fff', { s: nv, w: 1.5, r: 5 }) + T(x, 85 + j * 30, (j + 1) + 'º ' + N[k], { fs: 13, c: on ? '#fff' : '#8A94AB' }); }).join('') + T(x, 180, 'vota: ' + N[pa ? a : b], { fs: 12.5 }); }); return { f: [360, 200, g], n: `Resultado: <b>${N[a]}</b> vence por ${va} a ${3 - va}. Olhe os três duelos: praia vence serra, serra vence parque, e parque vence praia. Ninguém é tolo, e a turma anda em <b>círculo</b>.` }; });
};
FW.mapa = function (el) {
  // 5 colunas x 5 linhas; as duas primeiras colunas são azuis (10), três laranja (15)
  const M = [(c, r) => c, (c, r) => r];
  cena(el, [{ id: 'm', r: 'As linhas do mapa', op: ['em pé', 'deitadas', 'tortas'] }], s => { const f = s.m == 2 ? (c, r) => [[0, 0, 0, 2, 2], [0, 1, 1, 2, 2], [0, 1, 3, 3, 2], [1, 1, 3, 4, 4], [3, 3, 4, 4, 4]][r][c] : M[s.m], az5 = s.m == 2 ? (c, r) => [[1, 1, 1, 0, 0], [0, 1, 1, 0, 0], [0, 1, 1, 1, 0], [1, 0, 1, 0, 0], [0, 0, 0, 0, 0]][r][c] : (c, r) => c < 2 ? 1 : 0; const cnt = [0, 0, 0, 0, 0]; let g = R(0, 0, 360, 220, '#E8F0E4', { r: 8 }); for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const z = az5(c, r), X = 30 + c * 38, Y = 14 + r * 38; cnt[f(c, r)] += z; g += R(X, Y, 38, 38, ['#FFF', '#F4EFE2', '#FFF', '#F4EFE2', '#FFF'][f(c, r)]) + C(X + 19, Y + 19, 11, z ? az : lr, nv, 1.5); if (c < 4 && f(c, r) != f(c + 1, r)) g += Ln(X + 38, Y, X + 38, Y + 38, nv, 5); if (r < 4 && f(c, r) != f(c, r + 1)) g += Ln(X, Y + 38, X + 38, Y + 38, nv, 5); } g += R(30, 14, 190, 190, 'none', { s: nv, w: 5 }); const w = cnt.filter(x => x >= 3).length; g += T(290, 60, 'cadeiras', { fs: 14 }) + T(290, 100, 'azul ' + w, { fs: 21, c: az }) + T(290, 134, 'laranja ' + (5 - w), { fs: 21, c: lr }) + T(290, 172, 'votos: 10 a 15', { fs: 12.5, c: '#66708A' }); return { f: [360, 220, g], n: ['O azul tem 10 votos em 25 e leva 2 das 5 cadeiras. Parece com os votos.', 'Mesmos votos. Com linhas deitadas, o laranja leva <b>tudo</b>.', `Mesma conta de votos, 10 a 15. Com linhas espertas, o azul, que perdeu, leva <b>${w}</b> das 5.`][s.m] }; });
};
// M6
FW.artigo = function (el) {
  const W = ['Todos os homens', 'Todos os cidadãos', 'Todos os seres humanos'], G = ['homem', 'mulher', 'criança', 'estrangeiro', 'apátrida'], IN = [[1, 0, 0, 1, 1], [1, 1, 1, 0, 0], [1, 1, 1, 1, 1]];
  cena(el, [{ id: 'w', r: 'O começo da frase', op: W }], s => { let g = R(0, 0, 360, 190, '#EAF1FB', { r: 8 }) + R(20, 12, 320, 54, '#fff', { s: nv, w: 2.5, r: 5 }) + T(180, 34, W[s.w], { fs: 16, c: lr }) + T(180, 54, 'nascem livres e iguais...', { fs: 14 }); G.forEach((n, i) => { const x = 42 + i * 69, on = IN[s.w][i]; g += gente(x, 156, on ? [az, vd, lr, rx, ma][i] : '#C3CAD9', i == 2 ? 1.5 : 2) + T(x, 176, n, { fs: 11.5, c: on ? nv : '#8A94AB' }); }); return { f: [360, 190, g], n: ['“Em inglês, <b>men</b> quer dizer todos”, responderam a Hansa Mehta. Ela conhecia países em que alguém leria ao pé da letra.', 'E quem não é cidadão de lugar nenhum? Ficaria de fora justamente quem mais precisa.', 'Uma troca de palavras, e ninguém fica de fora. Foi esta a que ficou no <b>artigo 1</b>.'][s.w] }; });
};
// M7
FW.apee = function (el) {
  cena(el, [{ id: 'p', r: 'pessoas a pé', a: 0, b: 10, v: 1, fmt: v => v * 10 + '%' }], s => { const n = 10 - s.p; let g = R(0, 0, 360, 200, '#DCE8F5', { r: 8 }) + R(0, 150, 360, 50, '#8A94AB') + Ln(0, 176, 360, 176, '#fff', 3) + R(20, 50, 190, 92, '#F7C948', { s: nv, w: 3, r: 10 }) + [0, 1, 2, 3, 4].map(i => R(32 + i * 34, 62, 28, 34, '#EAF3FB', { s: nv, w: 1.5 }) + (i * 2 < n ? C(40 + i * 34, 86, 6, '#6B4A2B') : '') + (i * 2 + 1 < n ? C(54 + i * 34, 86, 6, '#6B4A2B') : '')).join('') + C(60, 144, 14, nv) + C(168, 144, 14, nv); for (let i = 0; i < s.p; i++) g += gente(228 + (i % 5) * 27, i < 5 ? 142 : 184, [rx, vd, az, vm][i % 4], 1.4); return { f: [360, 200, g], n: s.p < 3 ? 'Uma ou duas pessoas a pé. A empresa nem percebe. A moça que protestou parece sozinha.' : s.p < 7 ? 'A empresa sente. Aparecem multas e ameaças. Surgem também caronas combinadas.' : 'Ônibus vazios. Em Montgomery, foi assim por mais de um <b>ano</b>, enquanto o processo corria no tribunal. As duas coisas, juntas, derrubaram a regra.' }; });
};
FW.leis = function (el) {
  const C_ = [['Lugar no ônibus conforme a cor', 'Era lei.', 'Trata pessoas iguais como desiguais. <b>Injusta.</b>'], ['Dirigir só com carteira', 'É lei.', 'Incomoda, protege a todos e vale para todos. <b>Justa.</b>'], ['Esconder um fugitivo da escravidão', 'Era crime.', 'A lei protegia o dono, e não a pessoa. <b>Ação justa.</b>'], ['Prometer e não cumprir', 'Em geral, não é crime.', 'Mesmo sem lei, há quem saia ferido. <b>Errado.</b>']], Q = ['É legal?', 'É justo?'];
  folha(el, [{ id: 'c', r: 'O caso', op: ['ônibus', 'carteira', 'fugitivo', 'promessa'] }, { id: 'q', r: 'A pergunta', op: Q }], s => `<div class="fig" style="padding:16px 12px;text-align:center"><div class="dq" style="margin:0">${C_[s.c][0]}</div></div>` + quadro(Q[s.q], C_[s.c][s.q + 1], s.q ? vd : az) + quadro('Repare', 'As duas perguntas são diferentes. É no espaço entre elas que as leis <b>mudam</b>.', '#66708A'));
};
// M8
FW.obras = function (el) {
  cena(el, [{ id: 'e', r: 'esgoto', a: 0, b: 10, v: 3 }, { id: 'q', r: 'quadra', a: 0, b: 10, v: 3 }, { id: 'c', r: 'creche', a: 0, b: 10, v: 3 }], s => { const t = s.e + s.q + s.c, V = [s.e, s.q, s.c]; let g = R(0, 0, 360, 190, '#EEF3E6', { r: 8 }) + Ln(20, 160, 250, 160, nv, 3); V.forEach((v, i) => { const x = 40 + i * 74; for (let k = 0; k < v; k++) g += `<ellipse cx="${x + 20}" cy="${154 - k * 12}" rx="22" ry="7" fill="#F7C948" stroke="${nv}" stroke-width="1.5"/>`; g += T(x + 20, 178, ['esgoto', 'quadra', 'creche'][i], { fs: 13 }); }); g += T(304, 60, 'cofre', { fs: 14 }) + T(304, 100, '' + (10 - t), { fs: 34, c: t > 10 ? vm : vd }); return { f: [360, 190, g], n: t > 10 ? `Faltam <b>${t - 10}</b> moedas. A prefeitura não tem. De onde você tira?` : t < 10 ? `Sobram ${10 - t} moedas. Quem fica esperando?` : `Fechou em 10! ${s.e < 3 ? 'Mas quem mora junto ao esgoto aberto estava na reunião?' : s.c == 0 ? 'E as mães que não puderam vir porque não têm com quem deixar os filhos?' : 'Agora, defenda a sua divisão diante de quem ficou com menos.'}` }; });
};
FW.fila = function (el) {
  const P = [['Rui', '3 dias de espera', 9, 40], ['Lia', '20 dias de espera', 5, 12], ['Zeca', '45 dias de espera', 3, 67], ['Noa', '8 dias, doador da casa', 4, 30]], D = [3, 20, 45, 8], O = [[2, 1, 3, 0], [0, 1, 3, 2], [1, 3, 0, 2], [3, 2, 1, 0]];
  cena(el, [{ id: 'c', r: 'Quem passa na frente', op: ['quem chegou antes', 'o mais grave', 'o mais novo', 'quem pagou'] }], s => { let g = R(0, 0, 360, 200, '#EAF1FB', { r: 8 }); O[s.c].forEach((k, i) => { const y = 12 + i * 46; g += R(14, y, 332, 40, i ? '#fff' : '#FFE3B8', { s: nv, w: i ? 1.5 : 3, r: 6 }) + T(34, y + 26, (i + 1) + 'º', { fs: 16, c: lr }) + T(62, y + 18, P[k][0] + ', ' + P[k][3] + ' anos', { fs: 14, a: 'start' }) + T(62, y + 34, P[k][1], { fs: 11.5, a: 'start', c: '#66708A' }) + R(236, y + 14, 96, 12, '#E3E7F0', { r: 5 }) + R(236, y + 14, P[k][2] * 10.6, 12, vm, { r: 5 }); }); return { f: [360, 200, g], n: ['Simples e difícil de fraudar. Mas Rui, o mais grave, fica por último.', 'Salva quem corre mais risco. Zeca espera há 45 dias e vê gente nova passar.', 'Conta os anos que ainda podem ser vividos. E o idoso vale menos?', 'No Brasil, é <b>proibido</b>: a fila do transplante é uma só e pública.'][s.c] + '<br><small>A barra vermelha mostra a gravidade. Pessoas inventadas.</small>' }; });
};
