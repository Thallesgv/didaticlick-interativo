// FL28 · Mulheres na Filosofia: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414', rx = '#7A5AA8';
const CANO = [
  ['Os livros dela são citados por outros, e nenhum exemplar sobrou.', 2, 'Só restam notícias da obra.'],
  ['A universidade não aceitava alunas.', 0, 'A porta estava fechada antes do primeiro livro.'],
  ['Saiu com o nome do marido na capa.', 1, 'O trabalho ficou, e a autora sumiu.'],
  ['A biblioteca copiou os livros dele e não copiou os dela.', 2, 'Copiar é escolher.'],
  ['“Menina não precisa de latim”, disse o pai.', 0, 'E os livros estavam em latim.'],
  ['Publicou como “um cavalheiro”.', 1, 'O disfarce ajudou a vender e escondeu a pessoa.'],
  ['O manual novo resumiu o antigo e cortou as autoras.', 2, 'Some-se também de um resumo para outro.'],
  ['Escolheu um nome de homem para ser lida a sério.', 1, 'Foi comum no século XIX.'],
  ['Podia assistir à aula, mas não receber o diploma.', 0, 'Em Oxford, foi assim até 1920.'],
  ['As cartas dela ficaram numa caixa, como “papéis de família”.', 2, 'Ninguém achou que fossem filosofia.']];
const GENE = [
  ['“Nenhuma mulher sabe governar.” E esta rainha governou bem.', 0, 'Uma só basta contra “nenhuma”.'],
  ['“Muitos gatos têm medo de água.” E o meu nada.', 1, '“Muitos” não é “todos”.'],
  ['“Todo filósofo tem barba.” Olhe Hipácia.', 0, 'Caiu com um retrato.'],
  ['“Em geral, chove em março aqui.” Este março foi seco.', 1, 'A frase aceita exceção.'],
  ['“Nunca uma menina ganhou esta olimpíada.” Ela ganhou ontem.', 0, '“Nunca” acabou.'],
  ['“A maioria dos ônibus atrasa.” O de hoje veio na hora.', 1, 'Um pontual não desmente a maioria.'],
  ['“Todas as mulheres são fofoqueiras.” Minha avó guarda segredo há 50 anos.', 0, 'Generalização derrubada.'],
  ['“É raro ver neve no Brasil.” Eu vi.', 1, 'Raro não é impossível.'],
  ['“Ninguém aprende grego sozinho.” Ela aprendeu.', 0, 'Uma pessoa vence “ninguém”.'],
  ['“Quase todos gostam de pão.” Eu não gosto.', 1, 'O “quase” salvou a frase.']];
const COZI = [
  ['Joga farinha no chão para ver que linha o pião desenha.', 2, 'Preparou uma prova.'],
  ['Repara que o teto do dormitório parece baixar ao longe.', 0, 'Ela notou o efeito andando pelo corredor.'],
  ['“Por que o ovo se une na gordura e se desfaz na calda?”', 1, 'A curiosidade virou frase.'],
  ['Separa a clara da gema e põe cada uma no açúcar.', 2, 'Mudou uma coisa de cada vez.'],
  ['Vê duas meninas brincando e percebe o giro do pião.', 0, 'Olhar com cuidado.'],
  ['“Será um círculo, ou outra curva?”', 1, 'Pergunta que se pode testar.'],
  ['Repete com outra farinha para conferir.', 2, 'Repetir é testar de novo.'],
  ['Percebe que a massa cresce mais perto do fogão.', 0, 'Primeiro, a observação.'],
  ['“Que diferença faz o calor?”', 1, 'Um porquê bem posto.'],
  ['Põe uma massa no frio e outra no quente.', 2, 'Comparação controlada.']];
const WOLL = [
  ['Se a mulher pode subir ao patíbulo, deve poder subir à tribuna.', 1, 'Está no artigo 10 da declaração dela.'],
  ['Ensinem meninos e meninas juntos, na mesma escola.', 0, 'Proposta do livro de 1792.'],
  ['A educação da mulher deve ser feita em função do homem.', 2, 'É a ideia que as outras duas combatem.'],
  ['Criadas para agradar, como saberiam pensar?', 0, 'O costume fabrica o defeito que depois critica.'],
  ['Mulher, acorda!', 1, 'O fim do texto chama as leitoras.'],
  ['Sofia deve aprender cedo a ser contrariada.', 2, 'Assim ele educa a noiva de Emílio.'],
  ['A razão não tem sexo: exercitem-na, e ela aparece.', 0, 'O centro do argumento.'],
  ['Reescrevi os dezessete artigos, porque faltava alguém.', 1, 'Artigo por artigo, em 1791.'],
  ['Um ser educado para depender não será virtuoso, só obediente.', 0, 'Virtude pede independência.'],
  ['Quem paga imposto deve ter voz nas contas.', 1, 'Outra exigência da declaração.']];
const ATEN = [
  ['“Conte. Eu estou aqui.” E ficou calada.', 0, 'Abriu espaço para o outro.'],
  ['“Você tem é que fazer exercício.”', 1, 'Resposta antes de ouvir.'],
  ['“Isso não é nada! Comigo foi pior...”', 2, 'A conversa mudou de dono.'],
  ['“O que é que você está atravessando?”', 0, 'É a pergunta que Weil mais admirava.'],
  ['“Basta pensar positivo.”', 1, 'Frase que serve para tudo e para ninguém.'],
  ['“Ah, eu também! Uma vez, em 2019...”', 2, 'O assunto virou eu.'],
  ['“Não entendi bem. Pode me explicar de novo?”', 0, 'Suspendeu o que achava saber.'],
  ['“Larga ele e pronto.”', 1, 'Receita sem consulta.'],
  ['“Nossa, que coincidência, minha prima...”', 2, 'E a dor ficou esperando.'],
  ['Desligou o celular e olhou para ela.', 0, 'Atenção também se vê.']];
const OXFO = [
  ['A sogra percebe que o problema estava no olhar dela.', 1, 'O exemplo de M e D.'],
  ['Levantou-se para votar contra a homenagem ao presidente da bomba.', 0, 'Truman, em Oxford, 1956.'],
  ['Somos animais. Isso não é um insulto.', 2, 'Tema da obra dela, começada depois dos 50.'],
  ['Dizer “é bom” tem a ver com o que os seres vivos precisam.', 3, 'Uma boa raiz, um bom amigo.'],
  ['A lista do detetive e a lista de compras são iguais no papel e diferentes no uso.', 0, 'Está no livro Intenção.'],
  ['Escrevia romances e filosofia.', 1, 'Publicou mais de vinte romances.'],
  ['A filosofia é como o encanamento: só se nota quando entope.', 2, 'Comparação famosa.'],
  ['Inventou a primeira versão do dilema do bonde.', 3, 'Está no primeiro volume da coleção.'],
  ['Matar inocentes como meio para um fim é sempre assassinato.', 0, 'O argumento contra Truman.'],
  ['Amar é a descoberta difícil de que outra pessoa existe.', 1, 'Ideia dela, em outras palavras.']];
const FALA = [
  ['Ela disse, e ninguém ligou. Ele repetiu, e foi genial.', 0, 'Mesma frase, outro crédito.'],
  ['Sofria uma perseguição no trabalho e não havia nome para aquilo.', 1, 'A palavra “assédio” veio depois.'],
  ['Pediram a opinião dela e mudaram o plano por causa dela.', 2, 'Crédito justo.'],
  ['“Deve ser exagero seu”, disse o médico, sem examinar.', 0, 'Desconto por preconceito.'],
  ['Só entendeu o que viveu quando leu a palavra num livro.', 1, 'Faltava o conceito.'],
  ['O júri não acreditou no réu por causa da cor.', 0, 'O exemplo que Fricker tira de um romance.'],
  ['O chefe ouviu a estagiária até o fim e agradeceu.', 2, 'Hierarquia não é surdez.'],
  ['Corrigiram a fala dela e não ouviram a ideia.', 0, 'Lélia Gonzalez denunciou isso.'],
  ['Todas sentiam o mesmo cansaço, e cada uma achava que era só ela.', 1, 'Conversando, criaram a palavra.'],
  ['A comissão leu os trabalhos sem ver os nomes.', 2, 'Um jeito de proteger o crédito.']];
const FILM = [
  ['“Mulher não sabe dirigir.” E a motorista do nosso ônibus?', 0, 'Um tijolo da cidade.'],
  ['Deixei o celular na mochila enquanto ela falava.', 1, 'Atenção é rara.'],
  ['Deram à menina só panelinhas e se espantam por ela gostar de panelinhas.', 2, 'O costume se disfarça de natureza.'],
  ['Na reunião, a ideia dela só valeu quando ele repetiu.', 3, 'Desconto no crédito.'],
  ['“Toda mãe é paciente.” Conheço uma que não é, e é ótima mãe.', 0, 'Até elogio pode ser generalização.'],
  ['“Homem não chora”, ensinam. Depois dizem que é da natureza.', 2, 'Vale para eles também.'],
  ['A delegada perguntou, anotou tudo e não a interrompeu.', 1, 'Ouvir sem pressa.'],
  ['“Você está nervosinha”, e não respondeu ao argumento.', 3, 'Ataca quem fala e foge do que foi dito.'],
  ['Se nunca lhe ensinaram a trocar um pneu, não diga que ela não leva jeito.', 2, 'Primeiro ensinem.'],
  ['“Os jovens não leem.” A fila da biblioteca discorda.', 0, 'O método serve para qualquer grupo.']];

// M1
FW.peneira = function (el) {
  const N = [40, 22, 12, 6, 2], F = ['pensaram e discutiram', 'puderam estudar', 'escreveram com o próprio nome', 'tiveram a obra copiada', 'entraram no manual'];
  cena(el, [{ id: 'n', r: 'peneiras', a: 0, b: 4, v: 0 }], s => { const q = N[s.n]; let g = R(0, 0, 360, 200, '#EEF1F8', { r: 8 }); for (let i = 0; i < 40; i++) { const on = i * 17 % 40 < q; g += gente(22 + (i % 10) * 35, 44 + Math.floor(i / 10) * 48, on ? rx : '#D3D9E6', 1.2); } return { f: [360, 200, g], n: `<b>${q}</b> de 40: ${F[s.n]}. ` + ['Elas existiam. Passe a primeira peneira.', 'Muitas portas de escola e de universidade estavam fechadas.', 'Algumas assinaram com nome de homem, ou o marido assinou.', 'Antes da imprensa, livro que ninguém copia desaparece.', 'E então alguém abre o manual e pergunta: “por que não houve filósofas?”'][s.n] + (s.n == 4 ? '<br><small>Números inventados, só para mostrar o mecanismo.</small>' : '') }; });
};
FW.hidro = function (el) {
  cena(el, [{ id: 'l', r: 'O líquido', op: ['álcool', 'água doce', 'água do mar', 'mel'] }], s => { const y = [118, 96, 90, 58][s.l], c = ['#E6EEF7', '#BFE0F7', '#7FB2DE', '#E9B44C'][s.l]; let g = R(0, 0, 360, 220, '#F6F0E2', { r: 8 }) + R(120, 60, 120, 150, '#fff', { s: nv, w: 3, r: 8 }) + R(123, 80, 114, 127, c, { r: 6 }) + `<g transform="translate(180 ${y})">${R(-9, -50, 18, 108, '#F4EFE2', { s: nv, w: 2.5, r: 5 })}<path d="M-9 44 h18 l-9 18z" fill="#66708A" stroke="${nv}" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6].map(i => Ln(-9, -40 + i * 12, 1, -40 + i * 12, nv, 1.8)).join('')}</g>` + Ln(108, 80, 252, 80, lr, 2); return { f: [360, 220, g], n: ['O tubo <b>afunda</b>: o líquido é leve para o volume que tem.', 'Este é o ponto de comparação.', 'Subiu um pouquinho: o sal deixa a água mais densa.', 'Quase não afunda: o mel é bem mais denso.'][s.l] + ' Lê-se a marca na altura da linha laranja.' }; });
};
// M2
FW.muro = function (el) {
  const D = ['governaram', 'combateram', 'escreveram', 'inventaram', 'curaram', 'ensinaram', 'sustentaram a casa', 'enfrentaram o rei'];
  cena(el, [{ id: 'n', r: 'exemplos', a: 0, b: 8, v: 0 }], s => { let g = R(0, 0, 360, 210, '#DCE8F5', { r: 8 }) + R(0, 180, 360, 30, '#8FB66B'); for (let i = 0; i < s.n; i++) { const l = Math.floor(i / 2), x = 24 + (i % 2) * 158 + (l % 2 ? 6 : 0), y = 146 - l * 34; g += R(x, y, 152, 32, ['#E9B98A', '#D9A25B', '#C9A7E0', '#F4C6A0'][i % 4], { s: nv, w: 2, r: 3 }) + T(x + 76, y + 21, D[i], { fs: 13 }); } if (s.n == 8) g += `<polygon points="60,42 60,14 78,14 78,42" fill="${rx}" stroke="${nv}" stroke-width="2"/><polygon points="270,42 270,14 288,14 288,42" fill="${rx}" stroke="${nv}" stroke-width="2"/>` + Ln(69, 14, 69, 2, nv, 2) + Ln(279, 14, 279, 2, nv, 2); return { f: [360, 210, g], n: s.n == 0 ? '“Todos os livros dizem que as mulheres não prestam.” Terreno vazio. Comece a construir.' : s.n == 1 ? 'Um exemplo só já derruba o “<b>todas</b>”. Mas alguém dirá: “é uma exceção”.' : s.n < 8 ? `${s.n} exemplos. Quantas exceções são precisas para a regra passar vergonha?` : 'A cidade está de pé. Ninguém derruba uma muralha de <b>exemplos</b> com um insulto.' }; });
};
// M3
FW.piao = function (el) {
  cena(el, [{ id: 'v', r: 'voltas', a: 1, b: 8, v: 2 }, { id: 'h', r: 'O que você esperava?', op: ['círculos', 'espiral'] }], s => { let g = R(0, 0, 360, 220, '#C98A3C', { r: 8 }) + `<ellipse cx="180" cy="112" rx="158" ry="98" fill="#FBF6EA"/>`, d = ''; const N = s.v * 40; let X = 0, Y = 0; for (let i = 0; i <= N; i++) { const a = i / 40 * 6.2832, r = 88 * (1 - i / 330); X = 180 + r * 1.5 * Math.cos(a); Y = 112 + r * Math.sin(a); d += (i ? 'L' : 'M') + X.toFixed(1) + ' ' + Y.toFixed(1); } if (s.h == 0) g += `<ellipse cx="180" cy="112" rx="132" ry="88" fill="none" stroke="${az}" stroke-width="2.500" stroke-dasharray="7 6"/>`; g += `<path d="${d}" fill="none" stroke="${ma}" stroke-width="3.500"/>` + `<g transform="translate(${X.toFixed(1)} ${Y.toFixed(1)})"><path d="M-15 -26 q15 -12 30 0 q-2 16 -15 26 q-13 -10 -15 -26z" fill="${vm}" stroke="${nv}" stroke-width="2.500"/>${Ln(0, -32, 0, -42, nv, 3)}</g>`; return { f: [360, 220, g], n: (s.v < 3 ? 'O pião começa a riscar a farinha. Parece um círculo...' : 'O pião perde força, e a curva se <b>fecha</b>: é uma <b>espiral</b>.') + (s.h == 0 && s.v > 2 ? ' O círculo pontilhado era só o que você esperava ver.' : '') }; });
};
FW.ovo = function (el) {
  const L = ['gordura', 'calda de açúcar'], P = ['ovo inteiro', 'só a clara', 'só a gema'];
  cena(el, [{ id: 'l', r: 'Na panela', op: L }, { id: 'p', r: 'O que você põe', op: P }], s => { const jun = s.l == 0, c = jun ? '#F3E3A8' : '#D9964A'; let g = R(0, 0, 360, 190, '#F6EBD3', { r: 8 }) + `<ellipse cx="170" cy="112" rx="116" ry="56" fill="#4B5570" stroke="${nv}" stroke-width="3"/><ellipse cx="170" cy="106" rx="102" ry="46" fill="${c}"/>` + R(280, 104, 74, 14, '#4B5570', { s: nv, w: 2, r: 6 }); if (jun) { if (s.p != 2) g += `<path d="M118 108 q-8 -26 26 -28 q26 -14 48 2 q34 0 30 26 q2 26 -36 26 q-28 12 -46 -2 q-26 -2 -22 -24z" fill="#fff" stroke="#D8CFBC" stroke-width="2"/>`; if (s.p != 1) g += C(168, 104, 16, '#F7A81B', '#C97A12', 2); } else if (s.p == 0) [[110, 96], [134, 122], [160, 92], [186, 126], [214, 98], [150, 112], [232, 118], [196, 104]].forEach((q, i) => g += `<path d="M${q[0]} ${q[1]} q8 -8 16 0 t12 4" fill="none" stroke="${i % 3 ? '#fff' : '#F7A81B'}" stroke-width="6" stroke-linecap="round"/>`); else g += `<ellipse cx="170" cy="106" rx="${s.p == 1 ? 58 : 26}" ry="${s.p == 1 ? 24 : 15}" fill="${s.p == 1 ? '#fff' : '#F7A81B'}" stroke="#C9A25B" stroke-width="2"/>`; return { f: [360, 190, g], n: (jun ? 'Na gordura quente, o ovo se <b>junta</b> e frita.' : s.p == 0 ? 'Na calda, o ovo inteiro se <b>desfaz</b> em fiapos.' : 'Separada, cada parte aguenta a calda.') + ' Foi assim que a freira contou. Ela mudou uma coisa de cada vez e anotou.' + '<br><small>Desenho a partir do relato dela. Na sua cozinha, teste com um adulto.</small>' }; });
};
// M4
FW.roda4 = function (el) {
  const E = [['Não ensinam a pensar', 'Só bordado, dança e boas maneiras.'], ['Ela parece frívola', 'Fala do que lhe ensinaram.'], ['“Viu? É da natureza”', 'O costume é tomado por natureza.'], ['Então, para que ensinar?', 'E a roda dá mais uma volta.']];
  cena(el, [{ id: 'p', r: 'O passo', op: ['1', '2', '3', '4'] }, { id: 'c', r: 'A roda', op: ['girando', 'com escola'] }], s => { const P = [[180, 34], [282, 104], [180, 176], [78, 104]]; let g = R(0, 0, 360, 210, '#EAE6F4', { r: 8 }) + `<ellipse cx="180" cy="104" rx="100" ry="68" fill="none" stroke="${s.c ? vd : nv}" stroke-width="5" ${s.c ? 'stroke-dasharray="300 240" stroke-dashoffset="60"' : ''}/>`; P.forEach((p, i) => { const on = i == s.p; g += C(p[0], p[1], 21, on ? lr : '#fff', nv, 3) + T(p[0], p[1] + 6, '' + (i + 1), { fs: 17, c: on ? '#fff' : nv }); }); g += T(180, 110, s.c ? 'abriu!' : 'roda', { fs: 16, c: s.c ? vd : '#8A94AB' }); return { f: [360, 210, g], n: s.c ? '<b>Wollstonecraft:</b> ensinem primeiro, e meçam depois. Quem tranca a escola não pode usar a ignorância como prova.' : `<b>${E[s.p][0]}.</b> ${E[s.p][1]}` }; });
};
FW.olympe = function (el) {
  const A = [['Os homens nascem livres e iguais em direitos.', 'A mulher nasce livre e tem direitos iguais aos do homem.', 'Ela não apagou o homem. Acrescentou quem faltava.'], ['Ninguém deve ser perturbado por suas opiniões.', 'A mulher tem o direito de subir ao cadafalso; deve ter também o de subir à tribuna.', 'Se a lei a acha gente para ser punida, que a ache gente para falar.'], ['Os impostos são repartidos entre os cidadãos.', 'A mulher paga e trabalha; deve ter parte nos cargos e nas honras.', 'Dever sem direito é meia cidadania.']];
  folha(el, [{ id: 'a', r: 'O artigo', op: ['1', '10', '13'] }, { id: 'v', r: 'A versão', op: ['1789', 'Olympe, 1791'] }], s => `<div class="fig" style="padding:18px 14px;text-align:center"><div class="dq" style="margin:0">${A[s.a][s.v]}</div></div>` + quadro(s.v ? 'O que mudou?' : 'Pergunte', s.v ? A[s.a][2] : 'Quem está fora desta frase? Troque a versão.', s.v ? vd : az) + '<p style="margin:6px 0"><small>Frases resumidas e adaptadas dos dois textos.</small></p>');
};
// M5
FW.esteira = function (el) {
  cena(el, [{ id: 'r', r: 'peças por hora', a: 1, b: 8, v: 2, fmt: v => '' + v * 100 }], s => { let g = R(0, 0, 360, 190, '#DCE1EA', { r: 8 }) + R(0, 128, 360, 16, '#4B5570') + [30, 90, 150, 210, 270, 330].map(x => C(x, 152, 8, '#66708A', nv, 2)).join(''); const n = s.r + 1; for (let i = 0; i < n; i++) g += R(12 + i * (336 / n), 108, 22, 20, '#C98A3C', { s: nv, w: 1.5 }); g += `<g>${gente(180, 104, rx, 2)}</g>`; const f = Math.max(0, 1 - (s.r - 1) / 5), w = 26 + 60 * f; g += `<ellipse cx="258" cy="42" rx="${w}" ry="${12 + 20 * f}" fill="#fff" stroke="${nv}" stroke-width="2"/>` + C(212, 62, 4, '#fff', nv, 1.5) + T(258, 47, s.r < 3 ? 'e se eu...' : s.r < 6 ? 'mais uma' : '...', { fs: 14 }); return { f: [360, 190, g], n: s.r < 3 ? 'Ritmo humano: a mão trabalha e a cabeça ainda passeia.' : s.r < 6 ? 'O balão encolhe. Só cabe a próxima peça.' : 'Não cabe mais nada. Weil contou que o pior não era a dor: era <b>deixar de pensar</b> e sentir-se uma coisa.' }; });
};
FW.escuta = function (el) {
  const F = ['“Meu cachorro morreu.”', '“Acho que vou reprovar.”', '“Briguei com o meu pai.”'], X = [['Compre outro!', 'O meu morreu também, e foi bem pior...', '(silêncio) Como ele se chamava?'], ['É só estudar.', 'Eu quase reprovei em 2023, imagine...', 'O que está mais difícil?'], ['Peça desculpas e pronto.', 'O meu é que é bravo!', 'Quer me contar o que houve?']], R_ = ['Ela mudou de assunto.', 'Ela ficou ouvindo a <b>sua</b> história.', 'Ela começou a falar. Demorou, e valeu.'];
  folha(el, [{ id: 'f', r: 'Alguém diz', op: ['cachorro', 'escola', 'pai'] }, { id: 'x', r: 'Você responde com', op: ['conselho', 'minha história', 'atenção'] }], s => `<div class="fig" style="padding:16px 12px;text-align:center"><div class="dq" style="margin:0">${F[s.f]}</div></div>` + quadro('Você', X[s.f][s.x], [vm, ma, vd][s.x]) + quadro('E então?', R_[s.x], '#66708A'));
};
// M6
FW.sogra = function (el) {
  const W = [['vulgar', 'espontânea'], ['barulhenta', 'alegre'], ['infantil', 'jovem e leve']];
  cena(el, [{ id: 'o', r: 'olhar de novo', a: 0, b: 3, v: 0, fmt: v => v + ' vez' + (v == 1 ? '' : 'es') }], s => { let g = R(0, 0, 360, 200, '#F3E9F2', { r: 8 }) + gente(70, 150, ma, 2.6) + gente(290, 150, lr, 2.6) + T(70, 178, 'sogra', { fs: 14 }) + T(290, 178, 'nora', { fs: 14 }) + `<ellipse cx="180" cy="86" rx="68" ry="68" fill="#fff" stroke="${nv}" stroke-width="3"/>`; W.forEach((w, i) => { const v = i < s.o; g += T(180, 60 + i * 30, w[v ? 1 : 0], { fs: 15.5, c: v ? vd : vm }); }); return { f: [360, 200, g], n: s.o == 0 ? 'A sogra é educada e trata bem a nora. Por dentro, pensa isto.' : s.o < 3 ? '“Sou antiquada? Talvez ciumenta. Vou olhar outra vez.”' : 'A nora não mudou <b>nada</b>. Quem mudou foi o olhar. Para Murdoch, isso já é uma ação moral, embora ninguém a veja.' }; });
};
FW.lista = function (el) {
  const I = ['pão', 'leite', 'manteiga'];
  cena(el, [{ id: 'q', r: 'Quem está com a lista', op: ['quem faz compras', 'o detetive'] }, { id: 'e', r: 'No carrinho há', op: ['manteiga', 'margarina'] }], s => { const er = s.e == 1; let g = R(0, 0, 360, 190, '#EEF3E6', { r: 8 }) + R(20, 18, 116, 150, '#fff', { s: nv, w: 2.5, r: 4 }) + T(78, 42, 'LISTA', { fs: 14, c: lr }) + I.map((x, i) => T(78, 74 + i * 32, x, { fs: 16, c: i == 2 && er ? vm : nv })).join('') + `<path d="M190 70 h140 l-16 62 h-108z" fill="#fff" stroke="${nv}" stroke-width="3"/>` + Ln(176, 54, 190, 70, nv, 3) + C(220, 150, 9, nv) + C(300, 150, 9, nv) + ['pão', 'leite', er ? 'margarina' : 'manteiga'].map((x, i) => T(260, 88 + i * 18, x, { fs: 14, c: i == 2 && er ? vm : nv })).join(''); return { f: [360, 190, g], n: !er ? 'As duas listas são iguais, palavra por palavra. Troque a manteiga por margarina.' : s.q ? 'O detetive anotou “manteiga”, e era margarina. Errou a <b>lista</b>. Corrige-se o papel.' : 'A lista mandava manteiga, e veio margarina. Errou-se a <b>compra</b>. Corrige-se o carrinho.' }; });
};
// M7
FW.credito = function (el) {
  const Q = [['um homem de terno', 95], ['uma mulher', 70], ['uma mulher negra', 50], ['uma faxineira', 40], ['um adolescente', 45]];
  cena(el, [{ id: 'q', r: 'Quem diz', op: ['homem de terno', 'mulher', 'mulher negra', 'faxineira', 'adolescente'] }, { id: 'o', r: 'Como se escuta', op: ['no automático', 'com cuidado'] }], s => { const v = s.o ? 85 : Q[s.q][1]; let g = R(0, 0, 360, 190, '#EEF1F8', { r: 8 }) + gente(60, 160, [az, lr, rx, vd, ma][s.q], 2.8) + `<path d="M96 24 h244 v52 h-214 l-20 18 v-18 h-10z" fill="#fff" stroke="${nv}" stroke-width="2.500"/>` + T(222, 56, 'Há um erro nesta conta.', { fs: 16 }) + T(124, 120, 'crédito que recebe', { fs: 13, a: 'start' }) + R(124, 130, 216, 24, '#E3E7F0', { s: nv, w: 1.5, r: 6 }) + R(124, 130, 2.16 * v, 24, s.o ? vd : v < 60 ? vm : lr, { r: 6 }); return { f: [360, 190, g], n: s.o ? 'Você olhou a <b>conta</b>, e não a roupa. O crédito fica igual para todos, e a conta estava errada mesmo.' : `A frase é a mesma, dita por ${Q[s.q][0]}. ` + (v > 90 ? '“Ele deve saber.”' : v > 60 ? '“Será?”' : '“Quem é que perguntou?”') + '<br><small>As barras são inventadas. A diferença, infelizmente, não é.</small>' }; });
};
FW.biombo = function (el) {
  cena(el, [{ id: 'm', r: 'O biombo', op: ['sem', 'com'] }], s => { let g = R(0, 0, 360, 190, '#F3E9DC', { r: 8 }) + R(0, 160, 360, 30, '#C98A3C'); [30, 62, 94].forEach((x, i) => g += gente(x, 158, [az, vd, ma][i], 1.5)); const v = `<g>${gente(272, 158, rx, 2.4)}<path d="M286 104 q16 -10 22 6 q-2 10 6 16 q4 14 -12 14 q-16 0 -14 -14 q4 -10 -2 -22z" fill="#A9622B" stroke="${nv}" stroke-width="2"/>${Ln(302, 100, 324, 66, nv, 4)}</g>`; g += v; if (s.m) g += R(196, 26, 150, 134, '#7A5AA8', { s: nv, w: 3 }) + Ln(246, 26, 246, 160, nv, 2) + Ln(296, 26, 296, 160, nv, 2); [[130, 60], [150, 90], [168, 50]].forEach(p => g += C(p[0], p[1], 6, nv) + Ln(p[0] + 6, p[1], p[0] + 6, p[1] - 24, nv, 2.5)); return { f: [360, 190, g], n: s.m ? 'Agora só chega o <b>som</b>. Os jurados descobrem que ouviam também com os olhos.' : 'Os jurados veem quem toca. Acham que julgam só a música.' }; });
};
// M8
FW.dia = function (el) {
  cena(el, [{ id: 'c', r: 'horas de casa', a: 0, b: 8, v: 2 }, { id: 'f', r: 'horas fora', a: 0, b: 10, v: 8 }], s => { const liv = 24 - 8 - s.c - s.f, P = [[8, '#B9C3DA', 'sono'], [s.f, az, 'fora'], [s.c, lr, 'casa'], [Math.max(0, liv), vd, 'livre']]; let g = R(0, 0, 360, 190, '#F6F0E2', { r: 8 }), a0 = -1.5708; P.forEach(p => { if (!p[0]) return; const a1 = a0 + p[0] / 24 * 6.2832; g += `<path d="M100 95 L${(100 + 76 * Math.cos(a0)).toFixed(1)} ${(95 + 76 * Math.sin(a0)).toFixed(1)} A76 76 0 ${a1 - a0 > 3.1416 ? 1 : 0} 1 ${(100 + 76 * Math.cos(a1)).toFixed(1)} ${(95 + 76 * Math.sin(a1)).toFixed(1)}z" fill="${p[1]}" stroke="#fff" stroke-width="2.500"/>`; a0 = a1; }); P.forEach((p, i) => g += R(200, 32 + i * 34, 18, 18, p[1], { s: nv, w: 1.5 }) + T(226, 46 + i * 34, p[2] + ': ' + p[0] + 'h', { fs: 13, a: 'start' })); return { f: [360, 190, g], n: liv <= 0 ? 'Não sobrou nada. Nem para ler esta apostila.' : liv < 4 ? `Sobram <b>${liv} h</b>, em pedacinhos. Dá para escrever um livro assim?` : `Sobram <b>${liv} h</b>. Tempo livre é a matéria-prima do pensamento. Quem o tem na sua casa?` }; });
};
FW.tradutor = function (el) {
  const J = ['doctor', 'nurse', 'engineer', 'teacher'], A = [['o médico', 'o médico ou a médica'], ['a enfermeira', 'o enfermeiro ou a enfermeira'], ['o engenheiro', 'o engenheiro ou a engenheira'], ['a professora', 'o professor ou a professora']];
  folha(el, [{ id: 'j', r: 'A palavra em inglês, sem gênero', op: J }, { id: 'm', r: 'O tradutor', op: ['adivinha', 'mostra as duas'] }], s => `<div class="fig" style="padding:18px 14px;text-align:center"><div style="width:100%"><div class="dq" style="margin:0">the ${J[s.j]}</div><div style="font-size:24px;margin:2px 0">↓</div><div class="dq" style="margin:0">${A[s.j][s.m]}</div></div></div>` + quadro(s.m ? 'Melhor' : 'De onde ele tirou isso?', s.m ? 'Diz que não sabe e deixa você escolher.' : 'De milhões de textos antigos. A máquina repete o costume e o chama de resposta.', s.m ? vd : vm) + quadro('Quem já explicou isto?', 'Wollstonecraft: o <b>costume</b> se disfarça de natureza.', '#66708A'));
};
