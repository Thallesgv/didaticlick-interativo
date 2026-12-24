// FL03 · Pré-socráticos: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const SIM = 0, NAO = 1;
const LADO = [
  ['Uma bola está parada no fundo de uma tigela redonda.', SIM, 'No fundo, todos os lados são iguais.'],
  ['Uma bola é solta no alto de uma ladeira.', NAO, 'Um lado é mais baixo: há razão para ir por ele.'],
  ['Um lápis perfeito está em pé, exatamente sobre a ponta, sem vento nenhum.', SIM, 'Num mundo perfeito, nada decide para que lado cair. No real, um sopro decide.'],
  ['Uma balança de dois pratos tem o mesmo peso em cada um.', SIM, 'Arquimedes usou essa razão: pesos iguais, distâncias iguais, equilíbrio.'],
  ['Uma balança tem um quilo num prato e dois no outro.', NAO, 'O prato mais pesado desce.'],
  ['Um burro com fome está exatamente no meio de dois montes de feno iguais.', SIM, 'É um exemplo famoso, chamado “o asno de Buridan”. Um burro de verdade escolheria um deles.'],
  ['Um burro com fome está mais perto de um dos dois montes de feno.', NAO, 'A distância faz a diferença.'],
  ['Uma corda é puxada por duas equipes de força exatamente igual.', SIM, 'Nenhum lado tem mais razão para vencer.'],
  ['Uma folha cai da árvore num dia de vento.', NAO, 'O vento e a forma da folha decidem o caminho.'],
  ['Um dado perfeito vai ser lançado: alguma face tem mais razão para cair?', SIM, 'Por isso damos a mesma chance, 1/6, a cada face.']];
const HERA = [
  ['Só dou valor ao recreio porque existe aula.', 1, 'Como a doença faz o prazer da saúde.'],
  ['O time trocou todos os jogadores em dez anos e continua sendo o meu time.', 0, 'O mesmo rio, com outras águas.'],
  ['O frio que me gela é uma delícia para o pinguim.', 2, 'Como a água do mar para peixes e homens.'],
  ['As estações mudam sempre, e sempre na mesma ordem.', 3, 'A mudança segue o logos: tem medida.'],
  ['A chama da vela é a mesma, e a cera que a alimenta já é outra.', 0, 'Dura porque troca.'],
  ['Sem o silêncio entre as notas não haveria música.', 1, 'Um contrário faz o outro aparecer.'],
  ['Aquela lombada é um alívio para quem atravessa e um tormento para quem dirige.', 2, 'A mesma coisa, contrários diferentes.'],
  ['O Sol não ultrapassará as suas medidas.', 3, 'É quase um fragmento de Heráclito: há uma justiça na natureza.'],
  ['A língua portuguesa muda todo dia, e por isso continua viva.', 0, 'O que para de mudar morre.'],
  ['Quem nunca sentiu cansaço não sabe o que é descansar.', 1, 'O descanso ganha sentido pelo cansaço.'],
  ['Os porcos preferem a lama à água limpa.', 2, 'É um fragmento dele: o sujo para uns é bom para outros.']];
const PARM = [
  ['O mundo surgiu do nada.', 0, 'O nada não pode dar o que não tem.'],
  ['Quando a vela queima, ela vira nada.', 1, 'O que é não pode tornar-se não ser. E de fato vira gás e luz.'],
  ['Estou pensando no nada.', 2, 'Se pensa, pensa em algo.'],
  ['O que existe existe.', 3, 'É a via da verdade: o que é, é.'],
  ['Antes de haver qualquer coisa, houve um grande nada.', 2, '“Houve um nada” trata o não ser como se fosse.'],
  ['De uma caixa vazia de verdade saiu um coelho.', 0, 'Se estava vazia, não podia sair nada.'],
  ['Um dia tudo deixará de existir por completo.', 1, 'Seria o ser virando nada.'],
  ['A verdade não depende do que os olhos mostram.', 3, 'Ele pede que se julgue com a razão.'],
  ['A alegria apareceu sem vir de coisa alguma.', 0, 'Tudo o que aparece viria de algo.'],
  ['Eu conheço muito bem o que não existe.', 2, 'Do que não é, nada se pode saber.'],
  ['O que é nunca começou nem terminará.', 3, 'É uma conclusão do próprio poema.']];
const EMPA = [
  ['O osso é feito de duas partes de terra, duas de água e quatro de fogo.', 0, 'São as raízes, em proporção.'],
  ['Nada nasce do nada: o que chamamos nascer é juntar-se.', 2, 'Os dois aceitam a lição de Parmênides.'],
  ['Em cada migalha de pão já há um pouco de cabelo.', 1, 'Em tudo há porções de tudo.'],
  ['O Amor aproxima o que é diferente.', 0, 'É uma das duas forças.'],
  ['Tudo estava junto até que a Mente pôs as coisas para girar.', 1, 'O Nous de Anaxágoras.'],
  ['Morrer é separar-se aquilo que estava misturado.', 2, 'Para os dois, nada vira nada.'],
  ['Com poucas tintas o pintor faz homens, árvores e peixes.', 0, 'A comparação é de Empédocles.'],
  ['Por menor que seja o pedaço, sempre há um menor ainda, e nele, de tudo.', 1, 'Para Anaxágoras não há o mínimo.'],
  ['Quando o Ódio vence, as raízes se separam em quatro montes.', 0, 'É o fim de um ciclo do mundo.'],
  ['O Sol é uma massa em brasa, maior do que o Peloponeso.', 1, 'A frase que o levou ao tribunal.']];
const LETR = [
  ['AMOR', 'ROMA', 1, 'As mesmas quatro letras em outra sequência.'], ['N', 'Z', 2, 'O N deitado é um Z.'], ['A', 'N', 0, 'São letras de desenho diferente.'], ['BOLA', 'LOBA', 1, 'As mesmas letras, outra sequência.'], ['u', 'n', 2, 'Vire o “u” de cabeça para baixo.'], ['6', '9', 2, 'É o mesmo desenho, girado.'], ['GATO', 'PATO', 0, 'Trocou-se uma letra por outra: G por P.'], ['MALA', 'LAMA', 1, 'Mudou só a sequência.'], ['M', 'W', 2, 'De cabeça para baixo, o M vira W.'], ['CASA', 'CAMA', 0, 'Uma letra de outra forma entrou no lugar do S.'], ['ÁTOMOS', 'ÁTOMO', 0, 'Falta uma letra, o S: mudaram os átomos que entram.'], ['PRATO', 'TRAPO', 1, 'As cinco letras são as mesmas.']];
LETR.splice(10, 1);
const QUEM = [
  ['A água e o fogo lutam, e dessa luta vive o mundo; tirem a tensão, e nada restará.', 2, 'A tensão dos contrários é de Heráclito.'],
  ['Mostre-me a semente seca: ela espera a água para viver.', 0, 'Tales via no úmido a origem.'],
  ['Você diz que a folha mudou. Eu pergunto: de onde veio o que ela é agora?', 3, 'Do nada, nada vem.'],
  ['Conte os pontos, meça as cordas: a beleza está na razão entre eles.', 1, 'A proporção explica.'],
  ['Triture o queijo quanto quiser: no fim, haverá pedacinhos que faca nenhuma corta.', 4, 'São os átomos.'],
  ['A chama não descansa, e é por isso que ainda é a mesma chama.', 2, 'O fogo é a imagem preferida dele.'],
  ['Feche os olhos e raciocine: o que é não pode não ser.', 3, 'A razão acima dos sentidos.'],
  ['O vermelho não está na maçã. Nela há formas que tocam os seus olhos.', 4, 'Por convenção, a cor.'],
  ['Dez é o número perfeito: um, dois, três e quatro somados.', 1, 'É a tetraktys.'],
  ['A terra boia como um tronco, e às vezes balança.', 0, 'Assim ele explicaria os terremotos.']];
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D';

// M1
FW.eclipse = function (el) {
  cena(el, [{ id: 'l', r: 'Lua', a: -100, b: 100, v: -70, fmt: () => '' }, { id: 'k', r: 'Quem explica', op: ['um soldado assustado', 'um filósofo de Mileto'] }], s => {
    const d = Math.abs(s.l), e = Math.max(0, 1 - d / 46), tot = d <= 3, mix = (a, b) => Math.round(a + (b - a) * Math.pow(e, 2.5)), ceu = `rgb(${mix(200, 14)},${mix(228, 22)},${mix(255, 58)})`, ch = `rgb(${mix(214, 60)},${mix(196, 58)},${mix(140, 70)})`;
    let g = R(0, 0, 360, 130, ceu) + R(0, 128, 360, 50, ch) + (e > .75 ? [[40, 30], [92, 60], [280, 24], [322, 70], [140, 20]].map(([x, y]) => C(x, y, 1.6, '#fff')).join('') : '') + (tot ? C(180, 56, 34, '#FFF6D8') : '') + C(180, 56, 24, '#F5B700') + C(180 + s.l * 1.04, 56, 24.6, tot ? '#0E1A3A' : e > 0 ? `rgb(${mix(190, 14)},${mix(218, 22)},${mix(246, 58)})` : '#BDD6F2');
    const f = tot ? 18 : 0; g += [40, 66, 92, 118].map(x => gente(x - f, 164, az, .8) + (tot ? Ln(x + 6, 172, x + 24, 170, '#6B7280', 2) : Ln(x + 6 - f, 150, x + 20 - f, 128, '#6B7280', 2))).join('') + [242, 268, 294, 320].map(x => gente(x + f, 164, vm, .8) + (tot ? Ln(x - 24, 172, x - 6, 170, '#6B7280', 2) : Ln(x - 6 + f, 150, x - 20 + f, 128, '#6B7280', 2))).join('');
    return { f: [360, 178, g], n: tot ? (s.k ? '<b>Noite no meio do dia.</b> “Algo se pôs na frente do Sol. Vai passar, e um dia acontecerá de novo.” A Lua cobriu o Sol: é um acontecimento com causa e com medida.' : '<b>Noite no meio do dia.</b> “Os deuses estão furiosos com esta guerra! Larguem as armas!”') : e > 0 ? 'A Lua começou a cobrir o Sol. No campo, ainda ninguém reparou.' : 'Dia claro, e a batalha continua. Arraste a Lua até o Sol.' };
  });
};
FW.apoio = function (el) {
  let n = 0; const Z = s => n = 0;
  cena(el, [{ id: 'k', r: 'A Terra se apoia', op: ['na água (Tales)', 'no ar (Anaxímenes)', 'em nada (Anaximandro)'], on: Z }, { id: 'p', bt: 'E isso, apoia-se em quê?', on: () => { if (n < 4) n++; } }, { id: 'z', bt: 'Recomeçar', c: 'alt', on: Z }], s => {
    let g = ''; const N = [['a Terra', 'a água', 'um fundo', 'outro fundo', '?'], ['a Terra', 'o ar', 'mais ar', 'mais ar ainda', '?']];
    if (s.k < 2) for (let i = 0; i <= n; i++) g += R(80 + i * 8, 12 + i * 34, 200 - i * 16, 28, ['#CFE3FF', s.k ? '#EAF3FD' : '#9CC2F5', '#E9DFC8', '#D9CBA8', '#FFE1C7'][i], { s: nv, r: 14 }) + T(180, 31 + i * 34, N[s.k][i], { fs: 13 });
    else { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, k = 44 + n * 11; g += Ln(180 + 30 * Math.cos(a), 92 + 30 * Math.sin(a), 180 + k * Math.cos(a), 92 + k * Math.sin(a), lr, 2.5, '4 4'); } g += C(180, 92, 26, '#CFE3FF', az, 3) + T(180, 97, 'Terra', { fs: 12 }); }
    return { f: [360, 184, g], n: s.k == 2 ? ['A Terra está no centro. Pergunte em que ela se apoia.', '“Em nada. Por que ela cairia para baixo, e não para cima ou para o lado?”', '“De todos os lados, a distância é a mesma.”', '“Sem uma diferença, não há razão para ir a lugar nenhum.”', '<b>A pergunta acabou.</b> Em vez de um novo apoio, ele deu uma <b>razão</b>.'][n] : n < 4 ? `${n ? 'A pergunta voltou. ' : ''}Toda resposta que dá um apoio convida a perguntar de novo.` : '<b>Não tem fim.</b> Cada apoio pede outro apoio. Experimente a resposta de Anaximandro.' };
  });
};
// M2
FW.corda = function (el) {
  const F = [[1, 'a corda inteira', 'o mesmo som'], [.5, '1/2', '<b>oitava</b>: o mesmo som, mais agudo. Razão 1 : 2.'], [2 / 3, '2/3', '<b>quinta</b>: combina muito bem. Razão 2 : 3.'], [3 / 4, '3/4', '<b>quarta</b>: combina. Razão 3 : 4.'], [.53, 'um ponto qualquer', 'arranha: as duas cordas parecem brigar. Aqui não há razão simples.']];
  let ac = null, t0 = -999, qual = 0; const toca = f => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime; f.forEach(h => [1, .4, .2].forEach((v, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = h * (i + 1); g.gain.setValueAtTime(.12 * v, t); g.gain.exponentialRampToValueAtTime(.0008, t + 1.8); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 1.9); })); } catch (e) { } };
  cena(el, [{ id: 'k', r: 'Parte que vibra', op: F.map(x => x[1]), v: 1 }, { id: 'p', bt: 'Tocar as duas', on: s => { t0 = s.t; toca([196, 196 / F[s.k][0]]); } }], s => {
    const q = F[s.k][0], a = Math.max(0, 1 - (s.t - t0) / 110), on = (x0, w, y, k, c) => { const P = []; for (let i = 0; i <= 40; i++) P.push([x0 + w * i / 40, y + 13 * a * Math.sin(Math.PI * i / 40) * Math.cos((s.t - t0) * k)]); return Pt(P, c, 3); };
    let g = R(14, 20, 332, 46, '#F3E3C4', { s: '#8A6414', r: 8 }) + R(14, 90, 332, 46, '#F3E3C4', { s: '#8A6414', r: 8 }) + on(30, 300, 43, .5, az) + on(30, 300 * q, 113, .5 / q, lr);
    if (q < 1) g += Ln(30 + 300 * q, 113, 330, 113, '#B9A98A', 2) + `<path d="M${30 + 300 * q} 113 l-8 22 h16z" fill="${nv}"/>`; [0, 1].forEach(i => g += C(30, 43 + 70 * i, 4, nv) + C(330, 43 + 70 * i, 4, nv));
    g += T(180, 14, 'corda inteira: 60 cm', { fs: 11, c: az }) + T(30 + 150 * q, 84, `vibram ${dec(60 * q, q == .53 ? 1 : 0)} cm`, { fs: 11, c: '#C2560C' });
    return { f: [360, 142, g], n: F[s.k][2] + '<br><small>Aumente o volume e toque.</small>' };
  }, true);
};
const dec = (x, n = 1) => x.toFixed(n).replace('.', ',');
FW.pedras = function (el) {
  const cor = ['#F7821F', '#2457D6'];
  cena(el, [{ id: 'k', r: 'Forma', op: ['triângulo', 'quadrado'] }, { id: 'n', r: 'fileiras', a: 1, b: 7, v: 4 }], s => {
    const n = s.n; let g = '', L = []; for (let i = 0; i < n; i++) { if (s.k == 0) { L.push(i + 1); for (let j = 0; j <= i; j++) g += C(180 + (j - i / 2) * 25, 20 + i * 23, 9, cor[i % 2], nv); } else { L.push(2 * i + 1); for (let j = 0; j <= i; j++) { g += C(104 + i * 25, 20 + j * 23, 9, cor[i % 2], nv); if (j < i) g += C(104 + j * 25, 20 + i * 23, 9, cor[i % 2], nv); } } }
    const S_ = L.reduce((a, b) => a + b, 0); return { f: [360, 176, g], n: `${L.join(' + ')} = <b>${S_}</b>.<br>` + (s.k == 0 ? (n == 4 ? '<b>É a <i>tetraktys</i></b>: 1, 2, 3 e 4 somam 10. Neles estão as razões da oitava, da quinta e da quarta.' : `Número triangular. Cada fileira tem uma pedra a mais.`) : `É ${n} × ${n}. As cores mostram os ímpares: cada “esquadro” novo completa outro quadrado. <b>Dá para ver por que a regra nunca falha.</b>`) };
  });
};
// M3
FW.rio = function (el) {
  const G = Array.from({ length: 46 }, () => ({ x: Math.random() * 360, y: Math.random(), v: .5 + Math.random() * .7, n: 0 })); let seg = 0;
  cena(el, [{ id: 'c', r: '“O mesmo rio” quer dizer:', op: ['a mesma água', 'o mesmo leito', 'o mesmo correr'] }, { id: 'v', r: 'correnteza', a: 0, b: 5, v: 2 }, { id: 'z', bt: 'Entrar de novo', on: () => { G.forEach(p => p.n = 0); seg = 0; } }], s => {
    const Y = x => 86 + 16 * Math.sin(x / 48); seg += s.v ? 1 : 0; G.forEach(p => { p.x += p.v * s.v; if (p.x > 366) { p.x = -6; p.y = Math.random(); p.n = 1; } });
    let a = '', b = ''; for (let x = 0; x <= 360; x += 12) { a += `${x},${Y(x) - 34} `; b = `${x},${Y(x) + 34} ` + b; }
    let g = R(0, 0, 360, 176, '#CFE8BF', { r: 8 }) + `<polygon points="${a}${b}" fill="${s.v ? '#BFDDF7' : '#A9C7B4'}" stroke="#7FA66B" stroke-width="3"/>`; G.forEach(p => g += C(p.x, Y(p.x) - 28 + p.y * 56, 4, p.n ? lr : az)); g += gente(180, Y(180) + 12, nv, 1.1);
    const v = G.filter(p => !p.n).length, pc = Math.round(100 * v / G.length); const r = !s.v ? '<b>Parou.</b> Agora a água é sempre a mesma. Mas isto ainda é um rio? Virou um lago.' : s.c == 0 ? (pc > 0 ? `Pela água, ainda é <b>${pc}%</b> o mesmo rio de quando você entrou.` : 'Pela água, já é <b>outro rio</b>. E, no entanto, você não saiu do lugar.') : s.c == 1 ? 'Pelo leito, é o mesmo. Mas o leito também se gasta e muda: só que devagar.' : 'Pelo correr, é o mesmo <b>porque</b> as águas passam. É a resposta de Heráclito.';
    return { f: [360, 176, g], n: r + '<br><small>Azul: águas que estavam aqui quando você entrou. Laranja: águas novas.</small>' };
  }, true);
};
FW.opostos = function (el) {
  const K = [['água do mar', ['um peixe', 'um náufrago'], ['É vida: sem ela, sufoco.', 'É morte: quanto mais bebo, mais sede tenho.'], 'A água não mudou. O contrário está na relação.'], ['ladeira', ['quem mora em cima', 'quem mora embaixo'], ['Desce, para ir à escola.', 'Sobe, para ir à escola.'], 'O caminho para cima e o caminho para baixo são um só.'], ['noite', ['uma criança', 'um guarda-noturno'], ['É hora de parar.', 'É hora de começar.'], 'Dia e noite são um: cada um só existe porque o outro passa.'], ['remédio amargo', ['a língua', 'o corpo doente'], ['É ruim!', 'É bom!'], 'Os médicos cortam e queimam, observa Heráclito, e isso cura.'], ['começo do círculo', ['quem anda para a direita', 'quem anda para a esquerda'], ['Começa aqui e termina ali.', 'Começa ali e termina aqui.'], 'Na circunferência, diz um fragmento, o começo e o fim são o mesmo ponto.']];
  let s = { k: 0, q: 0 }; el.innerHTML = '<p style="margin:8px 0 4px"><b>Coisa</b></p>' + chipsQ('ck', K.map(k => k[0]), 0) + '<p style="margin:12px 0 4px"><b>Quem olha</b></p><div id="cq"></div><div id="fo" style="margin-top:10px"></div>';
  const go = () => { const k = K[s.k]; $('cq').innerHTML = chipsQ('cqq', k[1], s.q); chipsOn('cqq', v => { s.q = v; go(); }); $('fo').innerHTML = quadro(`${k[0]}, para ${k[1][s.q]}`, `<span style="font-size:18px;color:#0E2354">“${k[2][s.q]}”</span>`, s.q ? '#2457D6' : '#C2560C') + quadro('Uma coisa só', k[3], '#15803D'); };
  chipsOn('ck', v => { s = { k: v, q: 0 }; go(); }); go();
};
// M4
FW.deusa = function (el) {
  const E = [['O que é, é; e o que não é, não é.', 'Mas eu penso em unicórnios, que não existem!', 'Você pensa em cavalos e em chifres, que são alguma coisa. Tente pensar em <b>nada</b>: já não é nada se você o pensa.'], ['Então o que é não nasceu: do nada, nada vem.', 'O meu irmão nasceu ontem!', 'Veio de pai e mãe, que eram; do alimento, que era. Mostre-me algo que tenha vindo de <b>coisa nenhuma</b>.'], ['E não morrerá: não pode virar nada.', 'A vela acabou!', 'Virou fumaça, luz e calor. Você a perdeu de vista. Isso não é virar nada.'], ['E não muda: mudar é deixar de ser o que é.', 'A folha ficou amarela e continua folha!', '<b>Boa objeção.</b> “Não ser verde” é o mesmo que “não ser”? Muitos filósofos vão atacar exatamente aqui. Eu insisto: onde estava o amarelo antes?'], ['E é um só: o que separaria duas coisas? Um nada?', 'Pode haver um vazio entre elas.', 'O vazio é nada, e nada não é. Um dia, Demócrito dirá que <b>o vazio existe</b>, e o mundo voltará a se mover. Mas ele terá de explicar como o nada é alguma coisa.']];
  let i = 0, a = 0, r = null;
  const go = () => { if (i >= 5) { el.innerHTML = quadro('O coração da verdade', 'O que é, é um, inteiro, sem começo nem fim, imóvel, igual a si mesmo como uma <b>esfera</b> bem redonda.', '#C2560C') + '<div class="fig">' + SVG(300, 120, C(150, 60, 48, '#FFE9C9', lr, 3) + C(134, 44, 12, '#fff')) + '</div>' + quadro(a ? `Você contestou ${a} ${a > 1 ? 'vezes' : 'vez'}` : 'Você aceitou tudo', a ? 'Ótimo: foi assim que a Filosofia continuou. Qual das suas objeções a deusa respondeu pior?' : 'E o mundo que você vê, com ruas, vento e gente? A deusa o chama de opinião. Volte e tente contestar.', '#2457D6') + '<div class="row"><button type="button" class="alt" id="rz">Fazer a viagem de novo</button></div>'; $('rz').onclick = () => { i = a = 0; r = null; go(); }; return; }
    const e = E[i]; el.innerHTML = `<div class="placar">Passo ${i + 1} de 5</div>` + quadro('A deusa', `<span style="font-size:18px;color:#0E2354">${e[0]}</span>`, '#C2560C') + (r ? quadro('Você', e[1], '#2457D6') + quadro('A deusa', e[2], '#C2560C') : '') + `<div class="row" style="margin-top:10px"><button type="button" class="or" id="sm">${r ? 'Seguir viagem' : 'Aceito'}</button>${r ? '' : '<button type="button" class="alt" id="na">Contesto!</button>'}</div>`;
    $('sm').onclick = () => { i++; r = null; go(); }; if (!r) $('na').onclick = () => { r = 1; a++; go(); }; }; go();
};
FW.copo = function (el) {
  cena(el, [{ id: 'h', r: 'água', a: 0, b: 100, v: 60, fmt: v => v + '%' }, { id: 'm', r: 'Mostrar', op: ['o que os olhos veem', 'o que o dedo sente'] }], s => {
    const top = 156 - s.h * 1.05, x0 = 228, y0 = 14, x1 = 140, y1 = 150, k = (y1 - y0) / (x0 - x1), xs = x0 - (top - y0) / k, vis = s.m == 0 && s.h > 4; let g = R(110, 156 - s.h * 1.05, 130, s.h * 1.05, '#CFE6FB') + (s.h ? Ln(110, top, 240, top, '#5B8DEF', 2) : '') + Pt([[110, 40], [110, 157], [240, 157], [240, 40]], nv, 4);
    if (vis && top > y0) { const f = .72, dx = (y1 - top) / k, yb = top + (y1 - top) * f; g += Ln(x0, y0, xs, top, lr, 9) + `<path d="M${xs - 4} ${top} L${xs - dx - 4} ${yb}" stroke="${lr}" stroke-width="11" stroke-linecap="round" opacity=".85"/>` + Ln(xs, top, x1, y1, '#9AA8C7', 1.5, '4 4'); } else g += Ln(x0, y0, x1, y1, lr, 9);
    if (s.m) g += gente(300, 150, az, 1.2) + Ln(292, 127, (x0 + x1) / 2 + 12, 82, az, 3);
    return { f: [360, 170, g], n: s.m ? 'O dedo percorre o lápis: está <b>reto</b>. Mude a água à vontade.' : s.h <= 4 ? 'Sem água, os olhos veem um lápis reto.' : 'Os olhos veem um lápis <b>quebrado</b> na água. O tracejado é onde ele está de fato.<br>Dois sentidos discordam. <b>Quem decide?</b> A razão: a luz se desvia ao sair da água, e o lápis não.' };
  });
};
// M5
FW.aquiles = function (el) {
  let n = 0, cont = 0, x = 0;
  cena(el, [{ id: 'k', r: 'Aquiles é', op: ['2 vezes mais rápido', '5 vezes mais rápido'], on: () => { n = 0; cont = 0; x = 0; } }, { id: 'p', bt: 'Mais uma etapa', on: () => { cont = 0; if (n < 14) n++; } }, { id: 'c', bt: 'Deixar correr', on: () => { cont = 1; x = 0; n = 0; } }, { id: 'z', bt: 'Recomeçar', c: 'alt', on: () => { n = 0; cont = 0; x = 0; } }], s => {
    const k = s.k ? 5 : 2, L = 100 * k / (k - 1); let A, B; if (cont) { x = Math.min(L * 1.25, x + L / 160); A = x; B = 100 + x / k; } else { A = L * (1 - Math.pow(1 / k, n)); B = L * (1 - Math.pow(1 / k, n + 1)); }
    const M = L * 1.3, X = v => 16 + v / M * 328; let g = Ln(10, 74, 350, 74, '#8B5A2B', 4) + Ln(X(L), 30, X(L), 82, vd, 2, '5 4') + T(X(L), 24, dec(L, 0) + ' m', { fs: 12, c: vd }) + gente(X(A), 72, az, 1) + `<ellipse cx="${X(B)}" cy="66" rx="9" ry="6" fill="${vd}" stroke="${nv}"/>` + C(X(B) + 10, 66, 3.4, '#7BC48A', nv);
    const d = B - A, w = Math.max(d, 1e-4) * 1.6, U = v => 60 + (v - A) / w * 200; g += R(10, 100, 340, 70, '#F7FAFF', { s: az, r: 10 }) + T(20, 116, 'lente', { fs: 11, a: 'start', c: az }); if (d > 1e-3) g += Ln(20, 158, 340, 158, '#8B5A2B', 3) + gente(U(A), 156, az, 1) + `<ellipse cx="${U(B)}" cy="149" rx="13" ry="9" fill="${vd}" stroke="${nv}"/>` + C(U(B) + 15, 149, 5, '#7BC48A', nv) + T((U(A) + U(B)) / 2, 134, (d >= .01 ? dec(d, d < 10 ? 2 : 0) + ' m' : dec(d * 1000, 1) + ' mm'), { fs: 12, c: '#C2560C' }); else g += T(180, 142, 'Aquiles passou!', { fs: 15, c: az });
    return { f: [360, 176, g], n: cont ? (x < L ? 'Correndo sem parar...' : `Alcançou aos <b>${dec(L, 0)} m</b> e passou. As infinitas etapas couberam num tempo comum.`) : n == 0 ? 'A tartaruga sai 100 m à frente. Cada etapa leva Aquiles ao lugar <b>onde ela estava</b>.' : `Etapa ${n}: Aquiles andou ${String(+A.toFixed(3)).replace('.', ',')} m. A tartaruga está ${d >= .01 ? dec(d, 2) + ' m' : 'uns ' + dec(d * 1000, 2) + ' mm'} à frente. Na lente, a cena é <b>sempre igual</b>. A soma se aproxima de ${dec(L, 0)} e não passa.` };
  }, true);
};
FW.flecha = function (el) {
  let pr = 0, f = 0, ult = 0; const Q = [1, 4, 12, 24];
  cena(el, [{ id: 'q', r: 'Quadros por segundo', op: Q.map(String), v: 0 }, { id: 'p', bt: 'Congelar / soltar', on: () => pr = 1 - pr }], s => {
    const agora = performance.now(); if (!pr && agora - ult > 1000 / Q[s.q]) { f = (agora % 2600) / 2600; ult = agora; } const x = 20 + f * 260, y = 86 - 120 * f * (1 - f); let g = R(6, 6, 348, 136, '#EAF3FD', { s: nv, r: 8 }) + Array.from({ length: 14 }, (_, i) => R(14 + i * 24.6, 10, 12, 8, '#fff', { r: 2 }) + R(14 + i * 24.6, 130, 12, 8, '#fff', { r: 2 })).join('') + C(330, 84, 16, '#fff', vm, 5) + C(330, 84, 5, vm);
    g += Ln(x, y, x + 44, y, '#8B5A2B', 4) + `<path d="M${x + 44} ${y - 7} l14 7 l-14 7z" fill="${nv}"/><path d="M${x} ${y} l-9 -7 M${x + 6} ${y} l-9 -7 M${x} ${y} l-9 7 M${x + 6} ${y} l-9 7" stroke="${lr}" stroke-width="2.5"/>`;
    return { f: [360, 148, g], n: pr ? '<b>Congelada.</b> Neste instante a flecha está num só lugar. O que a distingue de uma flecha parada? Nada que se veja <b>neste</b> quadro: é preciso comparar com o seguinte.' : ['Uma foto por segundo: você vê <b>fotos</b>, e não movimento.', 'Aos pulos. O movimento começa a aparecer?', 'Já parece voar, com um tremor.', 'Vinte e quatro por segundo, como no cinema. São todas <b>paradas</b>, e você vê voo. Onde está o movimento: na tela ou em você?'][s.q] };
  }, true);
};
// M6
FW.raizes = function (el) {
  const co = ['#B08D57', '#5B8DEF', '#BFD9F7', '#F7821F'], nm = ['terra', 'água', 'ar', 'fogo'], P = Array.from({ length: 64 }, (_, i) => ({ a: Math.random() * 6.283, r: Math.sqrt(Math.random()), h: Math.random() * 6.283, u: Math.random() })), RC = [['tudo igual', [16, 16, 16, 16]], ['osso', [16, 16, 0, 32]], ['sangue', [16, 16, 16, 16]]];
  cena(el, [{ id: 'k', r: 'Receita', op: ['o mundo todo', 'osso'] }, { id: 'o', r: 'Amor ↔ Ódio', a: 0, b: 100, v: 45, fmt: v => v < 12 ? 'Amor' : v > 88 ? 'Ódio' : 'os dois' }], s => {
    const q = s.k ? RC[1][1] : RC[0][1], o = s.o / 100; let g = R(4, 4, 352, 168, '#0E2354', { r: 12 }), i = 0; const cs = [[72, 48], [288, 48], [72, 128], [288, 128]];
    q.forEach((n, t) => { for (let j = 0; j < n; j++, i++) { const p = P[i], ang = p.a + s.t * .004 * (1 - o), r0 = 62 * p.r, w = 26 * Math.sin(Math.PI * o) * Math.sin(p.h + s.t * .02), X0 = 180 + r0 * Math.cos(ang), Y0 = 88 + r0 * Math.sin(ang), X1 = cs[t][0] + 30 * p.r * Math.cos(p.a), Y1 = cs[t][1] + 28 * p.r * Math.sin(p.a); g += C((X0 * (1 - o) + X1 * o + w).toFixed(1), (Y0 * (1 - o) + Y1 * o + w * .5).toFixed(1), 5.2, co[t], '#fff', .6); } });
    if (s.o > 88) nm.forEach((n, t) => { if (q[t]) g += T(cs[t][0] + (t % 2 ? -52 : 52), cs[t][1] + 4, n, { fs: 12, c: '#fff' }); });
    return { f: [360, 176, g], n: (s.o < 12 ? '<b>Só Amor:</b> tudo misturado numa esfera. Não há mares, nem árvores, nem você. Nada se distingue.' : s.o > 88 ? '<b>Só Ódio:</b> cada raiz no seu canto. Nada se mistura, nada vive.' : '<b>Entre os dois</b>, as raízes se juntam e se separam: aqui podem nascer e morrer coisas. É o nosso mundo.') + (s.k ? '<br>Osso: 2 partes de terra, 2 de água, 4 de fogo.' : '') + '<br>As bolinhas nunca nascem nem somem. Conte: são sempre 64.' };
  }, true);
};
FW.clepsidra = function (el) {
  let ag = 0, y = 0;
  cena(el, [{ id: 'd', r: 'Dedo no tubo', op: ['tapado', 'aberto'] }, { id: 'm', r: 'Vaso', op: ['no ar', 'mergulhado'] }], s => {
    y += ((s.m ? 1 : 0) - y) * .08; if (s.d) { if (y > .8) ag = Math.min(1, ag + .012); else if (y < .4) ag = Math.max(0, ag - .012); }
    const Y = 34 + 62 * y, h = 56 * ag; let g = R(60, 116, 240, 58, '#9CC2F5') + Pt([[60, 96], [60, 175], [300, 175], [300, 96]], nv, 4) + `<path d="M150 ${Y + 14} h60 v56 h-60z" fill="#FBEBD3"/>` + (h ? R(150, Y + 70 - h, 60, h, '#5B8DEF') : '') + `<path d="M172 ${Y - 12} v26 h-22 v56 M188 ${Y - 12} v26 h22 v56" fill="none" stroke="#8A5A2B" stroke-width="4"/>` + [0, 1, 2, 3, 4].map(i => Ln(153 + i * 12, Y + 70, 158 + i * 12, Y + 70, '#8A5A2B', 4)).join('');
    if (!s.d) g += `<path d="M180 ${Y - 14} q4 -14 34 -22" stroke="#E0A77C" stroke-width="13" fill="none" stroke-linecap="round"/>`; if (s.d && y < .4 && ag > 0) g += [0, 1, 2, 3].map(i => Ln(162 + i * 12, Y + 74, 162 + i * 12, 116, '#5B8DEF', 2.5)).join(''); if (ag < .95) g += T(180, Y + 40 - h / 2, 'ar', { fs: 13, c: '#8A6414' });
    const n = s.d ? (y > .5 ? (ag < .98 ? 'O ar <b>sai</b> pelo tubo, e a água entra pelos furos.' : 'Cheio. Agora <b>tape</b> o tubo e levante.') : ag > .02 ? 'O ar entra por cima, e a água <b>cai</b> pelos furos.' : 'Vaso “vazio”: só ar. Tape o tubo e mergulhe.') : (y > .5 ? (ag < .5 ? 'Mergulhado, e a água <b>não entra</b>! O que a impede? O <b>ar</b> preso lá dentro. Solte o dedo.' : 'Cheio e tapado. Levante o vaso.') : ag > .5 ? 'Furado, e a água <b>não cai</b>! O ar de baixo a empurra, e por cima não entra ar. Solte o dedo.' : 'Tapado e cheio de ar. Mergulhe.');
    return { f: [360, 180, g], n };
  }, true);
};
// M7
FW.acaso = function (el) {
  let k = 0;
  cena(el, [{ id: 'q', r: 'Ponto de vista', op: ['o homem', 'a águia', 'quem vê tudo'], on: () => k = 0 }, { id: 'p', bt: 'Soltar a tartaruga', on: () => { k = .001; } }], s => {
    if (k && k < 1) k = Math.min(1, k + .014); const ty = 40 + 96 * k * k; let g = R(0, 0, 360, 176, '#DDF0FF', { r: 8 }) + R(0, 152, 360, 24, '#D9C48A') + `<ellipse cx="70" cy="150" rx="26" ry="14" fill="#9CA3AF" stroke="${nv}"/><ellipse cx="300" cy="150" rx="22" ry="12" fill="#9CA3AF" stroke="${nv}"/>`;
    if (s.q != 1) g += k >= 1 ? `<g transform="rotate(80 190 152)">${gente(190, 152, nv, 1.1)}</g>` : gente(190, 152, nv, 1.1); else g += `<ellipse cx="190" cy="146" rx="20" ry="13" fill="#C9CDD4" stroke="${nv}"/>` + C(184, 140, 3, '#fff');
    if (s.q != 0) g += `<path d="M190 26 q-26 -22 -52 -8 q24 4 42 20z M190 26 q26 -22 52 -8 q-24 4 -42 20z" fill="#6B4A2B"/>` + C(190, 28, 8, '#6B4A2B') + `<path d="M186 34 l4 7 l4 -7z" fill="#F5B700"/>`; if (s.q != 0 || k > .55) g += `<ellipse cx="190" cy="${ty}" rx="11" ry="7" fill="${vd}" stroke="${nv}"/>`; if (s.q == 2) g += Ln(190, 50, 190, 116, vm, 1.5, '4 4');
    return { f: [360, 180, g], n: ['“Eu só ia passear. Do nada, uma tartaruga! <b>Que azar.</b>” Ele não vê a águia: chama de acaso o que não conhece.', '“Tenho fome, a tartaruga tem casco, e lá embaixo brilha uma <b>pedra</b>.” Do alto, uma careca parece uma pedra.', '1. A águia come tartarugas. 2. Quebra o casco nas pedras. 3. O homem saiu a pé, sem chapéu. 4. A careca brilha ao Sol.<br><b>Nada aconteceu sem causa.</b> O que ninguém planejou foi o encontro das duas histórias.'][s.q] };
  }, true);
};
FW.atomos = function (el) {
  const P = Array.from({ length: 40 }, (_, i) => ({ x: 20 + (i % 10) * 34, y: 22 + Math.floor(i / 10) * 40, u: Math.random() * 6.28, vx: Math.random() - .5, vy: Math.random() - .5, X: Math.random() * 330 + 15, Y: Math.random() * 140 + 15 }));
  cena(el, [{ id: 'f', r: 'Forma', op: ['com ganchos', 'redondos', 'pontudos', 'finíssimos'] }, { id: 'v', r: 'vazio', a: 0, b: 100, v: 20, fmt: v => v < 5 ? 'nenhum' : v < 40 ? 'pouco' : v < 75 ? 'médio' : 'muito' }], s => {
    const o = s.v / 100, mv = s.v >= 5, mult = [.25, .8, .8, 1.6][s.f]; let g = R(4, 4, 352, 168, '#0E2354', { r: 10 }); const n = Math.round(40 - 26 * o);
    P.slice(0, n).forEach((p, i) => { if (mv) { p.X += p.vx * mult * (1 + 5 * o); p.Y += p.vy * mult * (1 + 5 * o); if (p.X < 16 || p.X > 344) p.vx *= -1; if (p.Y < 16 || p.Y > 160) p.vy *= -1; } const w = Math.min(1, o * 1.6), x = p.x * (1 - w) + p.X * w + (mv && s.f ? 2 * Math.sin(s.t * .06 + p.u) : 0), y = p.y * (1 - w) + p.Y * w;
      g += s.f == 0 ? `<path d="M${x - 9} ${y} h18 q9 0 8 -8 M${x - 9} ${y} q-9 0 -8 8" stroke="#C9CDD4" stroke-width="6" fill="none" stroke-linecap="round"/>` : s.f == 1 ? C(x, y, 12, '#5B8DEF', '#fff') : s.f == 2 ? `<path d="M${x} ${y - 14} l4 9 l10 -1 l-7 7 l5 10 l-10 -4 l-8 8 l0 -11 l-10 -5 l11 -3z" fill="#A3D977" stroke="#fff"/>` : C(x, y, 5, '#F7821F', '#FFE1A8', 2); });
    const r = !mv ? '<b>Sem vazio, nada se move.</b> É o mundo de Parmênides: cheio, inteiro e parado.' : s.f == 0 ? (o < .5 ? 'Presos uns nos outros: algo <b>duro</b>, como o ferro.' : 'Os ganchos se soltaram: o ferro se desfez em pó.') : s.f == 1 ? (o < .5 ? 'Rolam uns sobre os outros: algo que <b>corre</b>, como a água.' : 'Muito vazio entre eles: um <b>vapor</b>.') : s.f == 2 ? 'Espetam a língua: um gosto <b>azedo</b>. O azedo está neles ou em você?' : 'Redondos, minúsculos e velozes, atravessam tudo: assim ele imaginava o <b>fogo</b> e a <b>alma</b>.';
    return { f: [360, 176, g], n: r + '<br><small>É a imaginação de Demócrito. Os átomos da ciência não têm ganchos.</small>' };
  }, true);
};
// M8
FW.papiro = function (el) {
  const L = [['Sobre os que entram nos mesmos rios correm sempre ▢ e ▢ águas.', [['outras', 'O texto que nos chegou: “outras e outras”. O rio é o mesmo, e as águas, não.', 1], ['as mesmas', 'O rio viraria um lago. Perde-se a tensão entre “mesmos” e “outras”.', 0], ['puras', 'Fala de limpeza, e não de mudança. A palavra “mesmos” ficaria sem função.', 0]], 'Heráclito, fragmento 12'], ['A natureza ama ▢.', [['mostrar-se', 'Seria uma frase confiante: basta olhar. Muda tudo!', 0], ['esconder-se', 'É o texto que temos. Por isso é preciso investigar: a verdade não está à vista.', 1], ['os homens', 'A natureza viraria uma mãe carinhosa. Não combina com o resto do que ele escreveu.', 0]], 'Heráclito, fragmento 123'], ['O que aparece é uma visão do que ▢.', [['não se vê', 'É o texto de Anaxágoras. O visível serve de pista para o invisível: assim trabalha a ciência.', 1], ['é falso', 'Viraria Parmênides: a aparência engana.', 0], ['já passou', 'Seria uma frase sobre a memória.', 0]], 'Anaxágoras, fragmento 21a'], ['Muito saber não ensina a ter ▢.', [['amigos', 'Curioso, mas ele fala de outra coisa.', 0], ['inteligência', 'É o texto que temos. Heráclito critica quem junta informações sem entender o <i>logos</i> que as liga.', 1], ['dinheiro', 'Lembraria a história de Tales e das prensas.', 0]], 'Heráclito, fragmento 40']];
  let i = 0; el.innerHTML = '<div class="fig" id="fg" style="background:#E9D3A2;padding:22px 16px;text-align:center;border:2px dashed #8A6414"></div><div class="chips" id="op"></div><div id="rs2"></div><div class="row" style="margin-top:10px"><button type="button" class="alt" id="nv">Outro fragmento</button></div>';
  const pinta = w => $('fg').innerHTML = `<div style="font-size:20px;line-height:1.6;color:#4A3413;font-weight:600">“${L[i % 4][0].replace(/▢/g, w ? `<span style="color:#C2560C">${w}</span>` : '<span style="background:#fff;border-radius:40% 60% 50% 50%;padding:0 26px">&nbsp;</span>')}”</div>`;
  const go = () => { pinta(''); $('rs2').innerHTML = ''; $('op').innerHTML = L[i % 4][1].map((o, k) => `<button type="button" data-k="${k}">${o[0]}</button>`).join(''); document.querySelectorAll('#op button').forEach(b => b.onclick = () => { const o = L[i % 4][1][+b.dataset.k]; document.querySelectorAll('#op button').forEach(x => x.classList.toggle('on', x == b)); pinta(o[0]); $('rs2').innerHTML = quadro(o[2] ? L[i % 4][2] : 'Outro sentido', o[1], o[2] ? '#15803D' : '#C2560C'); }); };
  $('nv').onclick = () => { i++; go(); }; go();
};
FW.conselho = function (el) {
  const Q = ['De que tudo é feito?', 'Por que as coisas mudam?', 'Posso confiar nos sentidos?', 'O que é uma pessoa?'], F = ['Tales', 'Pitágoras', 'Heráclito', 'Parmênides', 'Zenão', 'Empédocles', 'Anaxágoras', 'Demócrito'], X = [
    ['De água.', 'Porque a água sobe, desce, endurece e some no ar.', 'Sim: olhe a semente úmida, o vapor, o lodo.', 'Um ser vivo como os outros, com alma: até o ímã, que move o ferro, tem uma.'],
    ['De números e proporções.', 'Mudam as coisas; as razões entre elas ficam.', 'O ouvido percebe a harmonia; é o número que a explica.', 'Uma alma que já passou por outros corpos. Trate bem os animais.'],
    ['De um fogo sempre vivo, que acende e apaga com medida.', 'Porque a tensão dos contrários nunca cessa.', 'Olhos e ouvidos são más testemunhas para quem não entende a língua deles.', 'Um rio. E o seu caráter é o seu destino.'],
    ['Pergunta errada: o que é, é um só.', 'Não mudam. Parece que mudam.', 'Não. Julgue com a razão.', 'Pensar e ser são o mesmo, diz um verso meu. O resto é opinião.'],
    ['Se fosse de muitas partes, seria pequeno e infinito ao mesmo tempo. Absurdo!', 'Explique-me primeiro como uma flecha sai do lugar.', 'Eles dizem que Aquiles passa a tartaruga. Peça que provem.', 'Alguém que pode calar diante de um tirano.'],
    ['De terra, água, ar e fogo.', 'Porque o Amor junta e o Ódio separa.', 'Cada sentido é um caminho. Use todos, e não despreze nenhum.', 'Uma mistura passageira, e uma alma em viagem.'],
    ['De porções de tudo, em tudo.', 'Porque a Mente pôs tudo para girar.', 'São fracos, mas o que aparece é uma pista do que não se vê.', 'O mais inteligente dos animais, porque tem mãos.'],
    ['De átomos e vazio.', 'Porque os átomos se encontram e se separam, por necessidade.', 'Eles dão as pistas; a razão vai mais fundo. Só não os expulse.', 'Um pequeno mundo.']];
  folha(el, [{ id: 'q', r: 'Pergunta', op: Q }, { id: 'f', r: 'Quem responde', op: F, v: 2 }], s => quadro(F[s.f], `<span style="font-size:18px;color:#0E2354">${X[s.f][s.q]}</span>`, ['#2457D6', '#7A4BB5', '#C2560C', '#0E2354', '#6B7280', '#15803D', '#0E9AA7', '#DC2626'][s.f]) + quadro('Agora compare', 'Peça a mesma resposta a outro filósofo. Em que <b>ponto</b> os dois discordam?<br><small>As falas resumem, em palavras de hoje, o que os textos antigos lhes atribuem.</small>', '#6B7280'));
};
