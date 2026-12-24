// FL19 · Virtude, Dever e Consequências: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414', rx = '#7A5AA8';
const REGR = [
  ['Aqui, a gente tira o sapato antes de entrar.', 0, 'Quem esquece ganha um olhar torto.'],
  ['Pena: detenção, de um a seis meses, ou multa.', 1, 'O Estado cobra.'],
  ['Não se ri de quem está sofrendo.', 2, 'Nenhum guarda multa, e é errado mesmo assim.'],
  ['No aniversário, o primeiro pedaço vai para alguém especial.', 0, 'Bonito, e podia ser de outro jeito.'],
  ['Prazo para declarar o imposto: até o fim de maio.', 1, 'Regra do Estado, com data.'],
  ['Quem prometeu deve cumprir.', 2, 'Vale mesmo sem papel assinado.'],
  ['Em festa junina, vai-se de camisa xadrez.', 0, 'Quem for de azul liso não fez mal a ninguém.'],
  ['Não use um amigo como escada.', 2, 'Fere a pessoa, e não o regulamento.'],
  ['Proibido dirigir sem habilitação.', 1, 'Há fiscal, multa e processo.'],
  ['Cumprimentar com três beijinhos.', 0, 'Muda de cidade para cidade.']];
const VIRT = [
  ['Eu sabia que era errado. Fiquei com medo e não falei nada.', 2, 'O medo decidiu.'],
  ['Quis ajudar e liguei a tomada sem olhar. Queimou tudo.', 0, 'Boa intenção sem enxergar os meios.'],
  ['Dividi o bolo: metade para mim, metade para os outros seis.', 1, 'Não deu a cada um o seu.'],
  ['Era só mais uma partida. Amanheceu.', 3, 'O desejo governou.'],
  ['Dei nota alta porque é meu sobrinho.', 1, 'Favor no lugar do merecido.'],
  ['Comprei hoje; descobri depois que não tinha como pagar.', 0, 'Faltou deliberar antes.'],
  ['Vi a injustiça e troquei de calçada.', 2, 'Sabia, e fugiu.'],
  ['Falei tudo o que me veio à cabeça, porque estava com raiva.', 3, 'A raiva dirigiu a língua.'],
  ['Fiz a mudança para a praia sem perguntar se havia trabalho lá.', 0, 'O fim era bom; o caminho, nem pensado.'],
  ['O trabalho foi dos quatro; pus só o meu nome.', 1, 'Tirou dos outros o que era deles.']];
const DEVE = [
  ['Eu disse que vinha, e vim, mesmo com chuva.', 0, 'A palavra dada.'],
  ['Estraguei a sua bicicleta; aqui está a peça nova.', 1, 'Consertar o que se quebrou.'],
  ['Ela me deu abrigo quando eu não tinha nada. Hoje a casa é dela também.', 2, 'Um bem recebido.'],
  ['Nunca vi essa senhora; carreguei as sacolas dela.', 3, 'Só porque ela precisava.'],
  ['Assinei o contrato: entrego na sexta.', 0, 'Assinar é prometer.'],
  ['Publiquei uma mentira e publiquei o desmentido no mesmo lugar.', 1, 'O dano pede conserto.'],
  ['Dediquei o prêmio à minha primeira professora.', 2, 'Reconhece quem ajudou.'],
  ['Doei sangue. Não sei para quem foi.', 3, 'Fazer o bem a quem precisa.'],
  ['Fiquei com o cachorro até ela voltar, como combinado.', 0, 'Combinado é combinado.'],
  ['Cheguei atrasado e fiz a parte mais chata para compensar.', 1, 'Compensar um prejuízo.']];
const FORA = [
  ['O rio lá embaixo ficou sujo, mas a nossa cidade economizou.', 0, 'A cidade de baixo não foi ouvida.'],
  ['Gastamos toda a água do poço; que ano ótimo!', 1, 'O poço era também dos próximos.'],
  ['Noventa por cento gostaram da escada nova, sem rampa.', 2, 'Os outros dez não sobem.'],
  ['A roupa é barata. Quem costura? Ah, é em outro país.', 0, 'Longe dos olhos, fora da soma.'],
  ['A dívida vence daqui a quarenta anos: aproveitem!', 1, 'Quem pagará nem votou.'],
  ['A turma quase toda riu da piada.', 2, 'Um não riu, e era sobre ele.'],
  ['Mandamos o lixo eletrônico num navio.', 0, 'Ele chega a algum lugar.'],
  ['Derrubar a mata deu lucro por três anos.', 1, 'Os netos herdam o deserto.'],
  ['O cardápio agrada à maioria; quem é alérgico que não coma.', 2, 'Poucos, e com fome.'],
  ['Queimem o combustível: o clima só muda no fim do século.', 1, 'Alguém estará lá.']];
const MEIO = [
  ['Prendam o filho dele até ele confessar.', 0, 'Sem o filho, o plano acaba.'],
  ['A ambulância fez barulho e acordou o bairro.', 1, 'Ninguém precisava do bairro acordado.'],
  ['Aceitei ser cobaia da vacina: li tudo e assinei.', 2, 'Foi informado e disse sim.'],
  ['Fiquei amigo dela só para chegar ao irmão famoso.', 0, 'Ela foi a escada.'],
  ['A ponte nova tirou fregueses do barqueiro.', 1, 'Perda real; o plano não dependia dela.'],
  ['Doei um rim à minha irmã.', 2, 'Deu, e não lhe tomaram.'],
  ['Testaram o remédio nos presos sem avisar.', 0, 'Usados, e enganados.'],
  ['Ele topou ser o alvo da torta na festa.', 2, 'Sabia e quis.'],
  ['O remédio cura e dá sono.', 1, 'O sono é previsto, e não procurado.'],
  ['Espalhe que foi ela, para a turma esquecer de mim.', 0, 'O plano precisa dela como culpada.']];
const VOZC = [
  ['Todo mundo passou por ele no corredor. Problema dele.', 2, 'Virou o rosto.'],
  ['A regra vale para o dono e para o porteiro.', 0, 'Igual para todos.'],
  ['Trouxe sopa. Prefere agora ou mais tarde?', 1, 'Percebeu, respondeu e perguntou.'],
  ['Cada um com os seus problemas.', 2, 'Nem direito nem pessoa.'],
  ['Ela trabalhou o dobro; merece o dobro.', 0, 'A cada um o que lhe é devido.'],
  ['Você está diferente hoje. Quer conversar?', 1, 'Perceber é o começo.'],
  ['Li a mensagem dele às dez. Ah, deixa.', 2, 'Viu, e não respondeu.'],
  ['Meu filho errou e vai responder como qualquer um.', 0, 'Sem exceção para os meus.'],
  ['Sentei no chão para falar da altura dela.', 1, 'Adaptou-se a quem estava ali.'],
  ['Sorteiem a ordem: ninguém escolhe primeiro.', 0, 'Procedimento imparcial.']];
const LINH = [
  ['Entrar numa casa em chamas para salvar o vizinho.', 3, 'Heroico; ninguém pode exigir.'],
  ['Tomar sorvete de manhã.', 1, 'Nem crítica nem aplauso.'],
  ['Ligar para o socorro ao ver um atropelamento.', 2, 'Custa quase nada, e uma vida depende disso.'],
  ['Ler o diário da irmã sem ela saber.', 0, 'Viola a confiança.'],
  ['Pagar a faculdade de um desconhecido.', 3, 'Generosidade que não se cobra.'],
  ['Devolver o dinheiro emprestado.', 2, 'Quem não devolve merece crítica.'],
  ['Usar meias de cores diferentes.', 1, 'Só moda.'],
  ['Pôr a culpa do seu erro no estagiário.', 0, 'Usa e fere alguém.'],
  ['Passar as férias inteiras reformando a casa de quem perdeu tudo.', 3, 'Além do que se pode pedir.'],
  ['Escolher o filme numa noite em que se está só.', 1, 'Ninguém é atingido.']];
const OLHA = [
  ['Antes de decidir por ela, perguntei do que precisava.', 3, 'Perceber, perguntar, responder.'],
  ['Não quero me tornar alguém que mente com facilidade.', 0, 'Que pessoa serei?'],
  ['Façam as contas: a faixa de pedestres evita dez acidentes por ano.', 2, 'O resultado, somado.'],
  ['Prometi. Não importa se deixou de ser vantagem.', 1, 'A palavra obriga.'],
  ['Coragem se treina: hoje falei primeiro na reunião.', 0, 'O hábito forma o caráter.'],
  ['Pessoas não são ferramentas, nem para salvar o planeta.', 1, 'Limite que não se negocia.'],
  ['A lei é dura com poucos e protege milhões: aprovo.', 2, 'Soma de ganhos e perdas.'],
  ['Ninguém melhora sozinho. Fiquei ao lado dele.', 3, 'A ligação vem primeiro.'],
  ['O que faria aqui a minha avó, que era justa?', 0, 'Olha para um exemplo.'],
  ['E se todos fizessem o mesmo? Então, não faço.', 1, 'O teste da regra para todos.']];
const maos = (x, y, c, h, up) => gente(x, y, c, h) + (up ? Ln(x + 6 * h, y - 19 * h, x + 12 * h, y - 32 * h, c, 2.6 * h) : '');

// M1
FW.plateia = function (el) {
  cena(el, [{ id: 'n', r: 'outras testemunhas', a: 0, b: 12, v: 0 }, { id: 'p', r: 'A vítima', op: ['grita “alguém ajude!”', 'aponta: “você, ligue 192!”'] }], s => { const n = s.n + 1; let g = R(0, 0, 360, 190, '#26315C', { r: 8 }) + R(0, 140, 360, 50, '#3B4775') + `<g transform="rotate(90 180 168)">${gente(180, 186, vm, 1.3)}</g>`; for (let i = 0; i < n; i++) { const x = n == 1 ? 180 : 24 + i * 312 / (n - 1), a = s.p && i == Math.floor(n / 2); g += maos(x, 132, a ? lr : i ? '#9FB0D8' : '#FFE58A', 1.7, a); if (n > 1 && !a && i % 2 == 0) g += T(x, 66, '?', { c: '#fff', fs: 16 }); } g += T(180, 26, n == 1 ? '“Se eu não for, ninguém vai.”' : s.p ? '“Eu? Sim! Já estou ligando.”' : n < 5 ? '“Será que alguém já ligou?”' : '“Com tanta gente, alguém já ligou.”', { c: '#fff', fs: 15 }); return { f: [360, 190, g], n: s.p ? 'O dever ganhou um <b>rosto</b>. Uma pessoa apontada quase não tem como olhar para o lado.' : n == 1 ? 'Só você. No estudo de 1968, dos que se achavam os únicos ouvintes, <b>85%</b> ajudaram.' : n < 5 ? 'Cada um olha o outro, e todos parecem calmos. O peso começa a se dividir.' : n == 5 ? 'Você e mais quatro. No estudo de 1968, com essa crença, só <b>31%</b> ajudaram.' : 'Muita gente, e o dever dividido em pedacinhos. Mude a fala da vítima.' }; });
};
// M2
FW.vistos = function (el) {
  const O = ['obedecer', 'ajudar só os que têm todos os papéis', 'escrever para todos'], N = [0, 3, 12];
  const TX = [['O portão continua cheio. Você cumpriu a ordem, manteve o emprego e vai se lembrar dos rostos.', 'Quem obedece também escolhe.'], ['Alguns passam. Os outros, que perderam os papéis fugindo, ficam. Justamente eles.', 'A regra pedia papel de quem perdeu tudo.'], ['A mão incha, a tinta acaba, a fila anda. Mais de 2.100 vistos saíram assim, muitos para famílias inteiras.', 'O preço veio em 1947: ficou sem o cargo.']];
  folha(el, [{ id: 'n', r: 'Tóquio respondeu “não”. Quantas vezes já?', op: ['uma', 'duas', 'três'] }, { id: 'e', r: 'O que você faz?', op: O }], s => { let g = R(0, 0, 360, 180, '#E6EEF8', { r: 8 }) + R(14, 44, 96, 110, '#F4E3C3', { s: nv, w: 2 }) + `<polygon points="6,46 62,14 118,46" fill="${vm}" stroke="${nv}" stroke-width="2"/>` + R(48, 104, 28, 50, ma) + R(24, 62, 24, 24, '#fff', { s: nv }) + C(36, 74, 7, vm) + Ln(130, 60, 130, 154, nv, 4) + Ln(130, 80, 130, 154, nv, 4) + R(0, 154, 360, 26, '#B9C7A0'); for (let i = 0; i < 12; i++) { const ok = i < N[s.e]; g += gente(154 + (i % 6) * 36, 106 + Math.floor(i / 6) * 46, ok ? vd : '#8A94AB', 1.3) + (ok ? R(162 + (i % 6) * 36, 76 + Math.floor(i / 6) * 46, 11, 14, '#fff', { s: nv }) : ''); } g += T(240, 28, `${s.n + 1}ª recusa`, { c: vm, fs: 16 }) + T(240, 48, ['“Só com destino garantido.”', '“Sem exceção.”', '“Não insista.”'][s.n], { fs: 12 }); return `<div class="fig">${SVG(360, 180, g)}</div>` + quadro(O[s.e][0].toUpperCase() + O[s.e].slice(1), TX[s.e][0], [vm, ma, vd][s.e]) + quadro('Pense', s.n == 2 && s.e == 2 ? 'Foi o que Sugihara fez, depois da terceira recusa. Perguntar três vezes antes de desobedecer: que virtude é essa?' : TX[s.e][1], az) + '<p><small>Frases dos telegramas resumidas em linguagem de hoje. Cada boneco representa muita gente.</small></p>'; });
};
FW.pressa = function (el) {
  cena(el, [{ id: 'h', r: 'O relógio', op: ['há tempo de sobra', 'você está atrasado!'] }, { id: 'p', r: 'A palestra é sobre', op: ['o bom samaritano', 'empregos'] }], s => { const n = s.h ? 1 : 6; let g = R(0, 0, 360, 190, '#EAF0E2', { r: 8 }) + R(20, 60, 60, 100, '#8C6A4A', { s: nv, w: 2 }) + `<g transform="rotate(82 56 160)">${gente(56, 172, vm, 1.7)}</g>` + T(60, 48, 'cof, cof', { fs: 12 }) + R(0, 164, 360, 26, '#C9BFA6') + C(320, 32, 20, '#fff', nv, 3) + Ln(320, 32, 320, 19, nv, 3) + Ln(320, 32, s.h ? 312 : 332, s.h ? 24 : 32, s.h ? vm : nv, 3); for (let i = 0; i < 10; i++) g += i < n ? gente(108 + i * 22, 160, vd, 1.6) : gente(130 + i * 21, 118, '#8A94AB', 1.4); return { f: [360, 190, g], n: (s.h ? 'Com pressa, só <b>10%</b> pararam: um em cada dez.' : 'Sem pressa, <b>63%</b> pararam: uns seis em cada dez.') + '<br>' + (s.p ? 'Metade falaria de outro assunto. O tema fez pouca diferença; o relógio fez muita.' : 'Alguns iam falar justamente de quem para e socorre. E passaram direto.') + ' Que horário da sua semana torna você pior?' }; });
};
// M3
FW.balanca = function (el) {
  const P = [['um café', 1], ['a apresentação do grupo', 3], ['buscar o irmão na creche', 5]], U = [['um pneu furado, com ajuda a caminho', 1], ['um senhor perdido e confuso', 4], ['um ferido, e só você por perto', 7]];
  cena(el, [{ id: 'p', r: 'Prometi', op: P.map(x => x[0]) }, { id: 'u', r: 'No caminho, encontro', op: U.map(x => x[0]) }], s => { const a = P[s.p][1], u = U[s.u][1], d = Math.max(-24, Math.min(24, (u - a) * 6)); const yl = 60 - d, yr = 60 + d; let g = R(0, 0, 360, 200, '#F6F1E4', { r: 8 }) + Ln(180, 60, 180, 176, nv, 6) + Ln(140, 178, 220, 178, nv, 7) + Ln(80, yl, 280, yr, nv, 5) + C(180, 60, 7, lr, nv, 2); [[80, yl, a, az, 'fidelidade'], [280, yr, u, vd, 'beneficência']].forEach(([x, y, k, c, t]) => { g += Ln(x, y, x - 34, y + 56, nv, 1.6) + Ln(x, y, x + 34, y + 56, nv, 1.6) + `<path d="M${x - 40} ${y + 56} h80 q-8 18 -40 18 q-32 0 -40 -18z" fill="#E9C46A" stroke="${nv}" stroke-width="2"/>` + R(x - 11 - k * 1.6, y + 34 - k * 1.6, 22 + k * 3.2, 22 + k * 1.6, c, { r: 4, s: nv, w: 1.5 }) + T(x, y + 92, t, { fs: 13, c }); }); return { f: [360, 200, g], n: (u > a ? 'Ajudar pesa mais. O que sobra da promessa: <b>avisar</b>, explicar e compensar.' : u == a ? 'Empate. Procure uma saída que cumpra os dois.' : 'A promessa pesa mais. Ofereça uma ajuda rápida, como um telefonema, e siga: contam com você.') + (s.p == 2 && s.u == 2 ? ' Aqui os dois deveres são enormes: ligue para o 192 <b>e</b> para a creche, já.' : '') + '<br><small>Os pesos são palpites nossos. Ross diria que ninguém tem uma tabela. Você mudaria algum?</small>' }; });
};
// M4
FW.conta = function (el) {
  cena(el, [{ id: 'i', r: 'show: força', a: 1, b: 10, v: 9 }, { id: 'd', r: 'show: horas', a: 1, b: 6, v: 2 }, { id: 'n', r: 'show: pessoas', a: 10, b: 100, v: 40, st: 10 }, { id: 'q', r: 'quadra: força', a: 1, b: 10, v: 3 }, { id: 'h', r: 'quadra: horas', a: 1, b: 40, v: 20 }, { id: 'm', r: 'quadra: pessoas', a: 10, b: 100, v: 30, st: 10 }], s => { const A = s.i * s.d * s.n, Q = s.q * s.h * s.m, M = Math.max(A, Q); const br = (x, v, c, t) => { const h = 108 * v / M; return R(x, 146 - h, 74, h, c, { r: 4, s: nv }) + T(x + 37, 138 - h, v.toLocaleString('pt-BR'), { fs: 14, c }) + T(x + 37, 164, t, { fs: 13 }); }; let g = R(0, 0, 360, 176, '#F5F7FC', { r: 8 }) + Ln(30, 146, 330, 146, nv, 2) + br(74, A, rx, 'um show') + br(212, Q, vd, 'uma quadra'); return { f: [360, 176, g], n: `${A > Q ? 'Bentham escolheria o <b>show</b>.' : A < Q ? 'Bentham escolheria a <b>quadra</b>.' : 'Empate!'} Conta: força × horas × pessoas.<br>Quem não gosta de nenhum dos dois entrou na soma? E como você mediu a “força”?` }; });
};
// M5
FW.bote = function (el) {
  const V = [['como foi', 'Mataram o mais fraco, doente, sem perguntar.', 'Três vivos em vez de talvez nenhum. Mas uma vela surgiu poucos dias depois: a conta usou um futuro que ninguém conhecia.', 'Um inocente foi usado como coisa. Proibido.', 'Escolheram quem não podia se defender: nem justiça nem coragem.'], ['com sorteio aceito por todos', 'Os quatro concordam antes, e o risco é igual.', 'O número é o mesmo; há menos crueldade e mais confiança.', 'Houve respeito à voz de cada um. Ainda assim, matar quem quer viver segue proibido.', 'Mais justo. E quem teria a coragem de cumprir?'], ['alguém se oferece', 'Um deles decide, por si, dar a vida.', 'A soma aprova; o luto da família também entra nela.', 'Não foi tomado: foi dado. Resta saber se ele estava mesmo livre, com fome e medo.', 'Além do dever. Ninguém pode pedir.'], ['esperar juntos', 'Ninguém mata ninguém. Dividem o que há e aguardam.', 'Podem morrer quatro. Ou, como no caso real, passar um navio.', 'Ninguém foi usado. A cerca ficou de pé.', 'Firmeza e companhia até o fim.']];
  folha(el, [{ id: 'v', r: 'A versão', op: V.map(x => x[0]) }, { id: 'e', r: 'Quem fala?', op: ['consequências', 'dever', 'virtude'] }], s => { const v = V[s.v]; let g = R(0, 0, 360, 170, '#CFE3F5', { r: 8 }) + (s.v == 3 ? `<path d="M296 78 h40 l-8 14 h-26z" fill="${nv}"/><path d="M316 76 v-36 l18 32z" fill="#fff" stroke="${nv}"/>` : '') + R(0, 118, 360, 52, '#3F78C9'); g += [[118, az], [158, ma], [198, rx]].map(([x, c]) => gente(x, 118, c, 2)).join('') + (s.v == 0 ? `<g transform="rotate(74 240 112)">${gente(240, 124, vm, 1.7)}</g>` : gente(238, 118, vm, 1.8)); if (s.v == 1) g += [[118, 0], [158, 1], [198, 2], [238, 3]].map(([x, i]) => Ln(x + 13, 60, x + 13, i == 2 ? 72 : 82, nv, 3)).join(''); g += `<path d="M74 104 h210 q-10 40 -44 42 h-122 q-34 -2 -44 -42z" fill="#B5793C" stroke="${nv}" stroke-width="3"/>`; for (let i = 0; i < 6; i++) g += `<path d="M${10 + i * 60} 156 q12 -8 24 0 q12 8 24 0" fill="none" stroke="#CFE3F5" stroke-width="2.5"/>`; return `<div class="fig">${SVG(360, 170, g)}</div>` + quadro('A cena', v[1], '#66708A') + quadro(['Consequências', 'Dever', 'Virtude'][s.e], v[2 + s.e], [lr, az, vd][s.e]); });
};
FW.cirurgiao = function (el) {
  const M = [['tomar à força', 'Um rapaz saudável é morto para isso.', vm], ['pedir, e ele dá um rim', 'Ele sobrevive, foi informado e disse sim.', vd], ['usar os órgãos de quem já morreu, com autorização', 'É assim que se faz: a família autoriza, e uma fila pública decide.', az]];
  cena(el, [{ id: 'm', r: 'O modo', op: M.map(x => x[0]) }, { id: 'n', r: 'pacientes à espera', a: 1, b: 50, v: 5 }], s => { const salvos = s.m == 1 ? 1 : s.m == 2 ? Math.min(8, s.n) : s.n; let g = R(0, 0, 360, 180, '#EDF4F2', { r: 8 }); for (let i = 0; i < s.n; i++) { const k = s.n <= 10 ? 1.5 : .85, c = s.n <= 10 ? 5 : 10; g += gente(140 + (i % c) * (k > 1 ? 44 : 22), (k > 1 ? 74 : 38) + Math.floor(i / c) * (k > 1 ? 58 : 33), i < salvos ? vd : '#9AA3B5', k); } g += (s.m == 0 ? `<g transform="rotate(90 56 100)">${gente(56, 134, vm, 2.4)}</g>` : s.m == 1 ? gente(56, 134, lr, 2.6) : C(56, 98, 30, '#fff', az, 3) + `<path d="M56 116 q-24 -16 -20 -30 q10 -14 20 0 q10 -14 20 0 q4 14 -20 30z" fill="${vm}"/>`) + T(56, 160, ['morto', 'vivo', 'doador'][s.m], { fs: 13 }); return { f: [360, 180, g], n: s.m == 0 ? `${s.n} contra 1. ${s.n < 6 ? 'Quase todos dizem não.' : s.n < 25 ? 'O número cresceu. O seu “não” ficou igual?' : 'E agora? Se existe um número que o faria aceitar, qual é? Se não existe, por quê?'}` : s.m == 1 ? 'Um rim salva uma pessoa. Menos gente na soma, e ninguém protesta. O que mudou? O <b>consentimento</b>.' : 'Um só doador falecido pode ajudar até oito pessoas com órgãos. Converse com a sua família: no Brasil, é ela quem autoriza.' }; });
};
// M6
FW.rede = function (el) {
  const N = [['Heinz', 180, 96, lr], ['esposa', 62, 50, vm], ['farmacêutico', 292, 50, az], ['vizinhos', 62, 156, ma], ['justiça', 292, 156, rx]];
  const O = [['rouba o remédio', [1, 1, 0, 1, 0], 'O remédio chega. Heinz pode ser preso, e a esposa, ainda fraca, ficar só.', 'Jake: “a vida vale mais que a propriedade”. Amy: “e na semana que vem?”'], ['desiste', [1, 0, 1, 1, 1], 'Nenhuma lei foi quebrada. E a esposa morre.', 'Obedecer pode ser um jeito de largar alguém.'], ['conversa e propõe pagar aos poucos', [1, 1, 1, 1, 1], 'Se o farmacêutico olhar para ela, e não só para o caixa, ninguém é largado.', 'E se ele disser não de novo? Amy precisa de uma segunda ideia.'], ['pede ajuda aos vizinhos e denuncia o preço', [1, 1, 1, 1, 1], 'A vaquinha paga o primeiro mês; a denúncia pode mudar o preço para todos.', 'Cuidado que vira justiça: outros doentes ganham também.']];
  folha(el, [{ id: 'o', r: 'Heinz...', op: O.map(x => x[0]) }], s => { const o = O[s.o]; let g = R(0, 0, 360, 200, '#FBF6EA', { r: 8 }); N.slice(1).forEach((n, i) => { const k = o[1][i + 1]; g += Ln(180, 92, n[1], n[2] - 12, k ? vd : vm, k ? 5 : 2.5, k ? '' : '5 7'); }); N.forEach((n, i) => { g += C(n[1], n[2] - 8, 25, '#fff', o[1][i] ? vd : vm, 3) + gente(n[1], n[2] + 10, n[3], 1.15) + T(n[1], n[2] + 32, n[0], { fs: 12 }); }); return `<div class="fig">${SVG(360, 200, g)}</div>` + quadro('O que acontece', o[2], lr) + quadro('Repare', o[3], az); });
};
// M7
FW.lago = function (el) {
  const D = ['a 2 metros', 'a 2 quilômetros', 'a 10 mil quilômetros'], P = ['ninguém mais', 'dez pessoas paradas'];
  cena(el, [{ id: 'd', r: 'A criança está', op: D }, { id: 'p', r: 'Quem mais está olhando?', op: P }, { id: 'k', r: 'custa a você (R$)', a: 0, b: 2000, v: 300, st: 100 }], s => { const x = [150, 250, 316][s.d], k = [1.7, 1.1, .6][s.d]; let g = R(0, 0, 360, 180, '#DDEEDB', { r: 8 }) + `<ellipse cx="${x}" cy="126" rx="${58 * k}" ry="${22 * k}" fill="#6FA8E0" stroke="${az}" stroke-width="2"/>` + C(x, 118, 6 * k, '#F2C9A0', nv, 1.5) + Ln(x + 9 * k, 118, x + 17 * k, 118 - 17 * k, '#D9A27A', 4 * k) + gente(38, 158, lr, 2.3); if (s.p) for (let i = 0; i < 10; i++) g += gente(70 + i * 28, 48, '#8A94AB', 1.2); g += T(180, 172, D[s.d], { fs: 13 }); return { f: [360, 180, g], n: (s.k >= 1500 ? 'Ficou caro. O dever diminuiu, ou só a vontade? ' : s.k == 0 ? 'De graça: quem não entraria? ' : 'Um tênis por uma vida. ') + ['Você vê, pode e está ali.', 'Longe, mas dá para chegar. Você iria?', 'Você não a vê. Sabe que ela existe e que há quem possa agir com o seu dinheiro. O que mudou: o dever ou a <b>certeza</b>?'][s.d] + (s.p ? '<br>Dez parados. Se nenhum entrar, a criança se afoga menos?' : '') }; });
};
FW.quanto = function (el) {
  cena(el, [{ id: 'r', r: 'renda do mês (R$)', a: 1500, b: 30000, v: 5000, st: 500 }, { id: 'p', r: 'doação (%)', a: 0, b: 60, v: 5 }], s => { const d = s.r * s.p / 100, l = s.r - d, m = Math.floor(d / 50), fm = v => Math.round(v).toLocaleString('pt-BR'); let g = R(0, 0, 360, 176, '#F5F7FC', { r: 8 }) + T(14, 24, 'fica com você: R$ ' + fm(l), { a: 'start', fs: 13, c: az }) + R(14, 32, 332, 20, '#fff', { r: 4, s: nv }) + R(14, 32, 332 * l / s.r, 20, az, { r: 4 }) + T(14, 76, 'vai: R$ ' + fm(d), { a: 'start', fs: 13, c: vd }) + T(346, 76, `${m} ${m == 1 ? 'pessoa atendida' : 'pessoas atendidas'}`, { a: 'end', fs: 13, c: vd }); for (let i = 0; i < Math.min(m, 48); i++) g += gente(24 + (i % 16) * 20.8, 112 + Math.floor(i / 16) * 29, vd, .72); return { f: [360, 176, g], n: (s.p == 0 ? 'Nada. É proibido não dar nada, ou só pouco bonito?' : l < 1500 ? 'Sobrou menos que o básico para viver. Aqui, até Singer mandaria parar.' : s.p <= 10 ? 'Muita gente conseguiria. É dever ou bondade?' : s.p <= 30 ? 'Já aperta. Quem ganha pouco e quem ganha muito sentem igual a mesma porcentagem?' : 'Poucos chegariam aqui. Kravinsky iria além.') + '<br><small>Valores inventados: cada R$ 50 atende uma pessoa.</small>' }; });
};
// M8
FW.petrov = function (el) {
  const S = [['a sirene', 'O sistema informa: um míssil lançado. Confiança máxima.', 'É tudo o que você tem. O manual manda avisar.'], ['a contagem', 'Agora são cinco.', 'Quem começaria uma guerra total com cinco, tendo centenas?'], ['a idade do sistema', 'Entrou em serviço há pouco tempo.', 'Máquina nova, erro novo.'], ['o radar de terra', 'Nada aparece no horizonte.', 'Um segundo aparelho, que funciona de outro jeito, discorda. Prova valiosa.']];
  const E = ['avisar: é ataque', 'avisar: alarme falso', 'pedir mais tempo'];
  folha(el, [{ id: 's', r: 'O que olhar?', op: S.map(x => x[0]) }, { id: 'e', r: 'A sua decisão', op: E }], s => { const c = S[s.s]; let g = R(0, 0, 360, 170, '#0D1B2A', { r: 8 }) + R(16, 14, 220, 142, '#12324A', { s: '#5BC0BE', w: 3, r: 8 }); if (s.s == 3) { g += [22, 42, 60].map(r => C(126, 86, r, 'none', '#5BC0BE', 1.5)).join('') + Ln(126, 86, 168, 44, '#5BC0BE', 3) + T(126, 150, 'nada', { c: '#5BC0BE' }); } else if (s.s == 2) g += T(126, 82, 'sistema de alerta', { c: '#5BC0BE' }) + T(126, 104, 'versão nova', { c: '#fff', fs: 16 }); else for (let i = 0; i < (s.s ? 5 : 1); i++) { const x = s.s ? 46 + i * 40 : 126; g += `<path d="M${x} 46 l8 16 v36 h-16 v-36z" fill="#fff" stroke="${vm}" stroke-width="2"/><path d="M${x - 7} 99 l7 26 l7 -26z" fill="${lr}"/>`; } g += C(292, 34, 13, s.s < 2 ? vm : '#66708A', '#fff', 2) + gente(292, 158, ['#D7263D', '#7BD389', '#F7C948'][s.e], 3); return `<div class="fig">${SVG(360, 170, g)}</div>` + quadro(c[0][0].toUpperCase() + c[0].slice(1), c[1] + ' ' + c[2], az) + quadro('Você decidiu: ' + E[s.e], ['Seguiu o manual. Seus chefes têm poucos minutos e muito medo.', 'Foi a escolha de Petrov. Ele não tinha certeza; tinha <b>razões</b>, e assumiu a responsabilidade.', 'Razoável, e o relógio corre. Não decidir também é uma decisão.'][s.e], [vm, vd, ma][s.e]); });
};
FW.cinto = function (el) {
  const O = [['só os nossos carros', 1, 3, 'Vantagem nas vendas. Quem anda em outra marca continua voando pelo para-brisa.', 'Dever: posso guardar para mim o que salva vidas?'], ['cobrar de quem copiar', 5, 2, 'Dinheiro certo. Muitos fabricantes adiam para economizar.', 'Consequências: quantos se perdem por ano de atraso?'], ['liberar para todos', 12, 1, 'Foi o que a Volvo fez. A empresa perdeu a exclusividade e ganhou uma reputação que dura até hoje.', 'Virtude: generosidade com lucro ainda é generosidade?']];
  folha(el, [{ id: 'o', r: 'A patente é sua. O que faz?', op: O.map(x => x[0]) }], s => { const o = O[s.o]; let g = R(0, 0, 360, 170, '#EEF1F8', { r: 8 }); for (let i = 0; i < 12; i++) { const x = 16 + (i % 6) * 57, y = 24 + Math.floor(i / 6) * 58, k = i < o[1]; g += `<path d="M${x} ${y + 26} v-8 l10 -2 l7 -13 h18 l8 13 l5 2 v8z" fill="${k ? vd : '#B8C0D2'}" stroke="${nv}" stroke-width="1.5"/>` + C(x + 12, y + 27, 5, nv) + C(x + 37, y + 27, 5, nv) + (k ? Ln(x + 19, y + 5, x + 31, y + 15, '#fff', 3) : ''); } g += T(16, 154, 'dinheiro da patente:', { a: 'start', fs: 12 }); for (let i = 0; i < 3; i++) g += C(166 + i * 24, 150, 9, i < o[2] ? '#F7C948' : '#fff', nv, 1.5); return `<div class="fig">${SVG(360, 170, g)}</div>` + quadro(o[0][0].toUpperCase() + o[0].slice(1), o[3], s.o == 2 ? vd : lr) + quadro('Pergunta', o[4], az) + '<p><small>Desenho ilustrativo: carros verdes têm o cinto.</small></p>'; });
};
