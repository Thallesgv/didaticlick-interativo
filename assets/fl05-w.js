// FL05 · Platão: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D';
const dec = (x, n = 1) => x.toFixed(n).replace('.', ',');
const VOZ = [
  ['A justiça não passa do interesse do mais forte!', 1, 'É Trasímaco. Sócrates vai refutá-lo.', 'Na República'],
  ['Prefiro sofrer uma injustiça a cometê-la.', 0, 'É uma tese central do Sócrates de Platão.', 'No Górgias'],
  ['Só somos justos porque não temos um anel que nos torne invisíveis.', 1, 'É o desafio de Glauco, que quer ouvir a resposta.', 'Na República'],
  ['Cada um de nós é a metade de um ser que foi cortado.', 1, 'É a história de Aristófanes; Sócrates a corrige depois.', 'No Banquete'],
  ['Enquanto os filósofos não governarem, não haverá trégua para os males da cidade.', 0, 'É a tese mais ousada da República.', 'Na República'],
  ['Virtude é poder mandar nos outros.', 1, 'É Mênon, na sua segunda tentativa de definição.', 'No Mênon'],
  ['A alma talvez seja só a harmonia do corpo.', 1, 'É a objeção de Símias, que recebe resposta.', 'No Fédon'],
  ['Educar é virar a alma inteira para a luz.', 0, 'É a conclusão da caverna.', 'Na República'],
  ['Piedoso é o que estou fazendo agora.', 1, 'É Eutífron, que confunde exemplo com definição.', 'No Eutífron'],
  ['O verdadeiro discurso é o que se escreve na alma de quem aprende.', 0, 'Resume a crítica de Sócrates à escrita.', 'No Fedro']];
const CAVE = [
  ['Vejo só as manchetes, e sei tudo o que acontece.', 0, 'A manchete é a sombra da notícia.'],
  ['Passei a noite sem dormir: aquilo em que eu acreditava não se sustenta.', 1, 'Virar o pescoço dói.'],
  ['Agora entendo por que todos aqueles fatos aconteciam: havia uma causa só.', 2, 'Quem vê o Sol compreende o resto.'],
  ['Tentei explicar aos meus amigos, e riram de mim.', 3, 'Os presos riem de quem volta.'],
  ['Conheço bem esse país: vi muitos filmes sobre ele.', 0, 'São imagens escolhidas por alguém.'],
  ['Que saudade de quando eu não sabia disso!', 1, 'Ele quer voltar às sombras, mais cômodas.'],
  ['Poderia ficar na universidade, mas resolvi dar aulas no meu bairro.', 3, 'É o dever de descer de novo.'],
  ['Ela é feliz: olhe as fotos que publica.', 0, 'A foto é a sombra de uma vida.'],
  ['A luz deste livro me cega; vou ler mais devagar.', 1, 'Os olhos precisam acostumar-se.'],
  ['Compreendi o que é justo, e isso ilumina todos os casos que julguei.', 2, 'O Bem torna visíveis as outras coisas.']];
const COID = [
  ['Esta rosa está murchando.', 0, 'Muda, e se pode apontar.'],
  ['A soma dos ângulos do triângulo é 180°.', 1, 'Fala do triângulo que se pensa, e não de um desenho.'],
  ['Este triângulo de madeira empenou com a chuva.', 0, 'A madeira empena; o triângulo, não.'],
  ['A justiça não depende de quem tem mais força.', 1, 'Fala da própria justiça.'],
  ['Aquele juiz foi justo ontem.', 0, 'É um homem, num dia.'],
  ['O que faz bela toda coisa bela não envelhece.', 1, 'É a Beleza, no Banquete.'],
  ['O número 7 é ímpar.', 1, 'O número não se vê: o que se vê é o algarismo.'],
  ['O algarismo 7 está apagado na placa.', 0, 'É tinta numa placa.'],
  ['Estes dois bastões têm quase o mesmo tamanho.', 0, 'São bastões que se medem.'],
  ['Coisas iguais a uma terceira são iguais entre si.', 1, 'Fala da igualdade em si mesma.']];
const LEMB = [
  ['Vendo o desenho torto, a menina entende o que é uma reta perfeita.', 0, 'A reta perfeita nunca esteve no papel.'],
  ['Pietra sabe que a parede da sala é verde porque a viu.', 1, 'Basta ter olhado.'],
  ['Diante de dois copos quase iguais, Gaby percebe que a igualdade deles não é perfeita.', 0, 'Compara com uma igualdade que não viu.'],
  ['Luís Otávio sabe que a padaria fecha às oito porque leu a placa.', 1, 'É uma informação recebida.'],
  ['Sem que ninguém lhe diga, o rapaz descobre que a diagonal dobra o quadrado.', 0, 'É a cena do Mênon.'],
  ['Mikaela sabe que o café está quente porque queimou a língua.', 1, 'Foi o sentido que ensinou.'],
  ['Nenhum ato que viu era totalmente justo, e ainda assim Manu sabe o que lhes faltava.', 0, 'Conhece a justiça que falta aos casos.'],
  ['Ícaro sabe que o cachorro late à noite porque o ouve.', 1, 'Basta ouvir.'],
  ['Maria Fernanda vê que, por mais que conte, sempre haverá um número maior.', 0, 'Ninguém contou até o fim: a razão vai além.'],
  ['Bernardo sabe o nome da rua porque o pai lhe contou.', 1, 'Alguém contou; não há o que recordar.']];
const GOVE = [
  ['Comi o bolo inteiro e nem estava com fome.', 2, 'O apetite decidiu sozinho.'],
  ['Joguei o tabuleiro no chão porque perdi.', 1, 'É o amor à vitória sem freio.'],
  ['Com muita vontade de responder, contei até dez e me calei.', 0, 'A razão freou, e houve briga por dentro.'],
  ['Estudo porque gosto, sei para que serve e me orgulho disso.', 3, 'Desejo, razão e ímpeto puxam para o mesmo lado.'],
  ['Gastei a mesada em figurinhas no primeiro dia.', 2, 'O desejo não olha o fim do mês.'],
  ['Entrei na briga só para não me chamarem de covarde.', 1, 'Quem mandou foi a honra.'],
  ['Queria ficar na cama, mas levantei para o treino de má vontade.', 0, 'A razão venceu, sem harmonia.'],
  ['Ajudei o colega com alegria; era justo, e eu tinha vontade.', 3, 'Nenhuma parte puxou para trás.'],
  ['Passei a madrugada rolando a tela sem saber por quê.', 2, 'Um desejo que nem dá prazer.'],
  ['Não pedi desculpas, embora soubesse que estava errado: orgulho.', 1, 'O ímpeto venceu a razão.']];
const REPU = [
  ['Os governantes comerão juntos e não terão ouro.', 0, 'Para que não lucrem com o poder.'],
  ['As mulheres com aptidão receberão a mesma educação dos homens.', 0, 'Está no livro V.'],
  ['O que importa é poder trocar os maus governantes sem derramar sangue.', 1, 'É a pergunta que Popper põe no lugar da de Platão.'],
  ['Todos votarão em todas as leis, sem exceção.', 2, 'Platão não confia no voto de quem não sabe, e Popper pensa em controlar o governo, não em votar tudo.'],
  ['Diremos às crianças que os deuses puseram ouro, prata ou bronze em suas almas.', 0, 'É a “nobre mentira”.'],
  ['Uma cidade que proíbe mudanças é uma sociedade fechada.', 1, 'É o coração da crítica.'],
  ['O trono passará do rei para o filho mais velho.', 2, 'Na República, governa quem tem aptidão e estudou, seja filho de quem for.'],
  ['Vigiaremos as histórias que se contam às crianças.', 0, 'É a censura aos poetas.'],
  ['Desconfie de quem promete a cidade perfeita: em nome dela se justificou muita violência.', 1, 'Popper prefere melhorar aos poucos.'],
  ['Os ricos governarão, porque pagam mais impostos.', 2, 'Isso é oligarquia, que Platão critica.']];
const AMOR = [
  ['Eu era só meio; com você, fiquei inteiro.', 0, 'É a metade que se junta.'],
  ['Por causa dela, comecei a amar a música, e depois tudo o que é harmonioso.', 1, 'De uma pessoa a algo maior.'],
  ['Em algum lugar existe alguém feito exatamente para mim.', 0, 'É a “alma gêmea”.'],
  ['No começo era o rosto; hoje é a coragem dele que eu amo.', 1, 'Subiu do corpo à alma.'],
  ['Não sei explicar: era ele, e só podia ser ele.', 0, 'Ama-se a metade porque é a sua, sem outra razão.'],
  ['Amar você me fez querer ser melhor.', 1, 'O amor deseja o bem e o faz crescer.'],
  ['Quando nos separamos, senti que me arrancaram um pedaço.', 0, 'É o corte de Zeus.'],
  ['O que é belo em você é belo também em outros, e nenhum de vocês o esgota.', 1, 'É a passagem do primeiro degrau ao segundo.'],
  ['Se nos fundissem num só, não pediríamos mais nada.', 0, 'É a oferta de Hefesto aos amantes, na história de Aristófanes.'],
  ['Quem ama quer que o bem seja seu para sempre.', 1, 'É a definição de Diotima.']];
const IMAG = [
  ['Sei de cor o telefone de alguém? Nenhum: está tudo no aparelho.', 3, 'É o esquecimento que o rei temia.'],
  ['Com perfil anônimo, ele escreve o que nunca diria em pessoa.', 1, 'O anonimato é o anel de hoje.'],
  ['A cidade dele, na tela, só tem gente que pensa igual.', 0, 'Vê só a parede da frente.'],
  ['Uma parte de mim quer estudar; a outra quer dormir.', 2, 'São os cavalos e o cocheiro.'],
  ['Começou gostando de uma canção; acabou apaixonado pela matemática dos sons.', 4, 'Do belo que se ouve ao belo que se pensa.'],
  ['Sem câmera na loja, você devolveria o troco a mais?', 1, 'Justo quando ninguém vê.'],
  ['Entregou um texto brilhante e não soube explicar uma linha.', 3, 'Parece sábio sem ser.'],
  ['Descobriu que o lugar onde vivia era um cenário e que os vizinhos eram atores.', 0, 'É a história de O show de Truman.'],
  ['A raiva me deu força; o juízo me disse para onde ir.', 2, 'O cavalo puxa, e o cocheiro dirige.'],
  ['Primeiro amou um rosto; depois, o caráter; hoje luta por leis mais belas.', 4, 'São degraus de Diotima.']];

// M1
FW.siracusa = function (el) {
  const C_ = ['“Governe pelas leis, e não pela vontade.”', '“O tirano é o mais infeliz dos homens.”', '“Vossa grandeza não tem igual!”'], J = ['em particular, com calma', 'diante da corte'];
  const X = [['Dionísio ouve, promete pensar e muda de assunto.', 'A corte se cala. O tirano sorri sem alegria.'], ['“Quem lhe disse isso?” Ele marca outra conversa, mas põe um guarda à sua porta.', '“Falas como um velho caduco!” Um navio espera por você, e o destino é o mercado de escravos.'], ['Você ganha uma casa.', 'Aplausos. Você ganha uma casa e um lugar à mesa.']], R_ = [[55, 45], [75, 95], [5, 0]], V = [70, 100, 0];
  folha(el, [{ id: 'c', r: 'O conselho', op: C_, v: 1 }, { id: 'j', r: 'O jeito', op: J }], s => { const b = (n, v, c) => `<p style="margin:8px 0 2px"><b>${n}</b></p><div style="background:#EEF1F8;border-radius:6px"><div style="width:${v}%;height:14px;background:${c};border-radius:6px"></div></div>`; return quadro('O que acontece', X[s.c][s.j], '#C2560C') + b('perigo para você', R_[s.c][s.j], vm) + b('verdade dita', V[s.c], vd) + '<div style="height:10px"></div>' + quadro('Pense', s.c == 2 ? 'Nenhum perigo e nenhum conselho. Para que serve um conselheiro que só elogia?' : s.c == 1 && s.j ? 'Foi mais ou menos o que fez Platão, segundo Diógenes Laércio.' : 'Dizer tudo e perder a chance de falar de novo, ou dizer menos e continuar ali?') + '<p><small>As barras são inventadas, para ajudar a comparar.</small></p>'; });
};
// M2
FW.caverna = function (el) {
  cena(el, [{ id: 'o', r: 'O que passa atrás do muro', op: ['um cavalo de madeira', 'um prato', 'duas mãos'] }, { id: 'd', r: 'perto do fogo', a: 0, b: 10, v: 4, fmt: v => v ? v * 10 + '%' : 'longe' }, { id: 'g', r: 'girar', a: 0, b: 90, v: 0, u: '°' }], s => {
    const k = 1 + s.d * .1, w = Math.max(.08, Math.cos(s.g * Math.PI / 180)); let g = R(0, 0, 360, 170, '#2B2A33', { r: 8 }) + `<rect x="8" y="10" width="190" height="150" rx="6" fill="#E9D3A6"/>`;
    const F = [`<path d="M-30 26 v-30 q0 -14 14 -14 h22 l12 -20 l16 8 l-6 14 l-4 28 v14 h-7 v-16 h-32 v16z"/>`, `<ellipse cx="0" cy="0" rx="26" ry="26"/>`, `<path d="M-34 24 q-6 -20 6 -28 q10 -12 22 -10 l20 -14 l-6 16 l22 2 l-18 8 l14 12 l-20 -2 l-8 20z"/>`][s.o];
    g += `<g transform="translate(103 92) scale(${(k * w).toFixed(3)} ${k.toFixed(3)})" fill="#1F1B24" opacity="${(.95 - s.d * .03).toFixed(2)}">${F}</g>` + T(103, 24, 'a parede', { fs: 11, c: '#7A5B1E' });
    const fx = 326, ox = 226 + s.d * 7; g += `<path d="M${fx} 128 q-12 -18 0 -36 q14 18 0 36z" fill="${lr}"/><path d="M${fx} 126 q-6 -10 0 -20 q8 10 0 20z" fill="#FFD35C"/>` + `<g transform="translate(${ox} 104) scale(${(.42 * w).toFixed(3)} .42)" fill="#B9A98A">${F}</g>` + Ln(210, 140, 350, 140, '#6B6675', 2) + T(ox, 156, 'objeto', { fs: 10, c: '#fff' }) + T(fx, 156, 'fogo', { fs: 10, c: '#fff' });
    const n = [['“É um cavalo!”', '“É um poste!”'], ['“É uma bola!”', '“É uma lança!”'], ['“É um pássaro!”', '“É um galho!”']][s.o][s.g > 72 ? 1 : 0]; return { f: [360, 170, g], n: `Os presos dizem: <b>${n}</b> ${s.o == 1 && s.g <= 72 ? 'Era um prato: a sombra não conta a espessura.' : s.o == 2 ? 'Eram só mãos.' : ''}<br>${s.d > 6 ? 'Perto do fogo, a sombra cresce, e o objeto continua do mesmo tamanho.' : 'Gire o objeto: ele é o mesmo, e a sombra não.'} Quem escolhe o ângulo escolhe o que eles pensam.` }; });
};
FW.subida = function (el) {
  const E = [['Acorrentado', '#3A3844', 'As sombras passam. Você é ótimo em adivinhar qual vem depois. Há prêmios para isso.', 'Virar a cabeça'], ['Diante do fogo', '#8A5A2B', 'Dói. Você vê vultos e um clarão. “As sombras eram mais nítidas!”', 'Continuar subindo'], ['À saída', '#C9B37E', 'O dia o cega. Olhe para baixo: sombras de árvores e reflexos na água, só isso.', 'Esperar os olhos se acostumarem'], ['Ao ar livre', '#8EC5F2', 'Agora vê as coisas, e à noite as estrelas.', 'Olhar para o Sol'], ['O Sol', '#FFE27A', 'Compreende: é ele que faz as estações e torna tudo visível. Você está feliz, e se lembra dos outros.', 'Descer de novo'], ['De volta', '#3A3844', 'Escuro. Você erra todas as sombras, e eles riem: “Subiu e estragou os olhos!”', 'Tentar soltar alguém'], ['O risco', '#7A2330', 'Eles se irritam. Platão pergunta: se pudessem, não o matariam? Você insiste, e <b>uma</b> pessoa vira o pescoço.', null]];
  let i = 0; const go = () => { const e = E[i]; let g = R(0, 0, 340, 96, e[1], { r: 10 }); for (let k = 0; k < 5; k++) g += R(30 + k * 58, 78 - k * 14, 58, 18 + k * 14, '#00000033'); const p = [0, 1, 2, 3, 4, 1, 0][i]; g += gente(59 + p * 58, 78 - p * 14, i == 4 ? nv : '#fff', .9) + (i == 4 ? C(318, 18, 13, lr) : '') + (i > 4 ? gente(20, 88, '#C9CFDD', .7) : '');
    el.innerHTML = `<div class="placar">Passo ${i + 1} de 7</div><div class="fig">${SVG(340, 96, g)}</div>` + quadro(e[0], `<span style="font-size:17px;color:#0E2354">${e[2]}</span>`, '#C2560C') + '<div class="row" style="margin-top:10px">' + (e[3] ? `<button type="button" class="or" id="sg">${e[3]}</button>` : '') + (i ? `<button type="button" class="alt" id="vt">${i == 6 ? 'Recomeçar' : 'Voltar à corrente'}</button>` : '') + '</div><div id="dm"></div>';
    if (e[3]) $('sg').onclick = () => { i++; go(); }; if (i) $('vt').onclick = () => { const f = i; i = 0; go(); if (f < 6) msg('dm', f < 4 ? 'De volta à parede. É confortável. Mas você consegue esquecer o clarão?' : 'Quem viu o Sol consegue sentar-se aqui como antes?', 'info'); }; }; go();
};
// M3
FW.circulo = function (el) {
  const N = [24, 90, 720];
  cena(el, [{ id: 'k', r: 'Quem desenhou', op: ['à mão', 'um compasso', 'uma impressora a laser'], v: 1 }, { id: 'z', r: 'ampliação', a: 0, b: 6, v: 0, fmt: v => '×' + [1, 3, 10, 30, 100, 300, 1000][v] }], s => {
    const Z = [1, 3, 10, 30, 100, 300, 1000][s.z], er = [.045, .008, .0012][s.k], r = 62 * Z, P = []; const h = 85 / r, A = Math.min(Math.PI, 1.6 * h * 1.6 + .02), n = 240; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 - A + 2 * A * i / n; const e = er * (Math.sin(a * 5 + 1) * .5 + Math.sin(a * 13) * .3 + Math.sin(a * 61 + 2) * .25 + Math.sin(a * 397) * .12 + Math.sin(a * 2503 + 1) * .05), q = 1 + (Z == 1 ? e : e); P.push([180 + r * q * Math.cos(a), (Z == 1 ? 84 : 84 + r) + r * q * Math.sin(a)]); }
    const I = []; for (let i = 0; i <= 120; i++) { const a = -Math.PI / 2 - A + 2 * A * i / 120; I.push([180 + r * Math.cos(a), (Z == 1 ? 84 : 84 + r) + r * Math.sin(a)]); }
    const vis = er * 62 * Z * .5 > 3; let g = `<defs><clipPath id="cl"><rect x="10" y="4" width="340" height="160" rx="10"/></clipPath></defs>` + R(10, 4, 340, 160, '#fff', { s: '#B9C4DB', r: 10 }) + `<g clip-path="url(#cl)">` + Pt(P, nv, Math.min(26, 2.5 + Z * .05)) + Pt(I, lr, 1.6) + '</g>';
    return { f: [360, 168, g], n: vis ? 'A linha escura é o desenho; a laranja, o círculo que você <b>pensa</b>. Eles não coincidem. E a linha do desenho tem largura!' : 'Parece perfeito. Amplie mais.' + (s.z == 6 ? '' : ' <small>A linha laranja é o círculo ideal.</small>') };
  });
};
// M4
FW.er = function (el) {
  const V = [['O tirano', 'Palácios, exércitos, ninguém lhe diz não.', 'Causará a morte dos próprios filhos.'], ['O atleta', 'Coroas, estátuas, corpo admirável.', 'A glória dura seis anos; os joelhos, menos.'], ['O cisne', 'Voo, canto, água limpa.', 'Não falará nunca mais. Foi a escolha de Orfeu.'], ['O homem comum', 'Uma casa, um ofício, amigos.', 'Ninguém escreverá o seu nome. Foi a escolha de Ulisses.'], ['A artesã habilidosa', 'Mãos que sabem fazer.', 'Trabalho duro todos os dias. Foi a escolha de Epeu, que fez o cavalo de Troia.']];
  let li = [], es = -1; const go = () => { el.innerHTML = '<p style="margin:0 0 6px">Você tirou um dos primeiros números. Os rótulos têm letra pequena.</p>' + V.map((v, i) => `<div class="nota" style="min-height:0;border-left-color:${es == i ? vd : lr}"><b>${v[0]}</b><br>${v[1]}${li.includes(i) || es >= 0 ? `<br><small><b>Letra pequena:</b> ${v[2]}</small>` : ''}${es < 0 ? `<div class="row" style="margin-top:6px">${li.includes(i) ? '' : `<button type="button" class="alt" data-l="${i}">Ler até o fim</button>`}<button type="button" class="or" data-e="${i}">Escolher</button></div>` : ''}</div>`).join('') + (es >= 0 ? quadro('Você escolheu: ' + V[es][0], (li.includes(es) ? 'Sabia o preço ao escolher. ' : '<b>Escolheu sem ler a letra pequena</b>, como o primeiro da fila. ') + `Leu ${li.length} de 5 rótulos. “A culpa é de quem escolhe.”`) + '<div class="row"><button type="button" class="alt" id="rz">Voltar ao campo</button></div>' : '');
    el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { li.push(+b.dataset.l); go(); }); el.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { es = +b.dataset.e; go(); }); if (es >= 0) $('rz').onclick = () => { li = []; es = -1; go(); }; }; go();
};
FW.iguais = function (el) {
  const A = [1, 5, 25, 125];
  cena(el, [{ id: 'z', r: 'Olhar', op: ['a olho nu', 'de perto', 'com lupa', 'com microscópio'] }, { id: 'c', r: 'cortar o de baixo', a: 0, b: 40, v: 0, fmt: v => dec(v / 100, 2) + ' mm' }], s => {
    const d = .23 - s.c / 100, z = A[s.z], px = d * z * 2.2, x = 262; let g = R(0, 0, 360, 130, '#F6F8FD', { r: 8 }) + (s.z ? '' : '') + R(s.z ? -5 : 40, 30, x - (s.z ? -5 : 40), 24, '#C79A5B', { s: '#7A5B1E' }) + R(s.z ? -5 : 40, 74, Math.max(0, x + px - (s.z ? -5 : 40)), 24, '#C79A5B', { s: '#7A5B1E' }) + Ln(x, 18, x, 112, lr, 1.5, '4 4');
    const v = Math.abs(px) < 1.2; return { f: [360, 130, g], n: v ? (s.z == 3 ? 'Nesta ampliação, iguais. E com uma ampliação maior? A madeira é feita de fibras e átomos: o corte nunca é exato.' : 'Parecem <b>iguais</b>. Olhe mais de perto.') : `O de baixo é ${d > 0 ? 'maior' : 'menor'} por ${dec(Math.abs(d), 2)} mm.<br>“Quase iguais”, você diz. <b>Quase em relação a quê?</b> À igualdade perfeita, que nenhum bastão lhe mostrou.` };
  });
};
// M5
FW.carro = function (el) {
  cena(el, [{ id: 'r', r: 'cocheiro (razão)', a: 0, b: 10, v: 3 }, { id: 'h', r: 'cavalo claro (ímpeto)', a: 0, b: 10, v: 5 }, { id: 'd', r: 'cavalo escuro (desejo)', a: 0, b: 10, v: 8 }], s => {
    const f = s.h + s.d, des = (s.d - s.h) * (1 - s.r / 10), P = []; const L = Math.min(300, f * 17); for (let i = 0; i <= 40; i++) { const u = i / 40; P.push([24 + L * u, 84 + des * 7 * u * u + (s.r < 4 ? (4 - s.r) * 2.2 * Math.sin(u * 14) * u : 0)]); }
    const e = P[40], y = Math.max(16, Math.min(152, e[1])), fora = Math.abs(e[1] - 84) > 30; let g = R(0, 0, 360, 168, '#DDEBD0', { r: 8 }) + R(0, 54, 360, 60, '#EADCC0') + Ln(0, 84, 360, 84, '#fff', 2, '10 8') + C(340, 84, 11, '#F5B700') + Pt(P.map(p => [p[0], Math.max(8, Math.min(160, p[1]))]), lr, 2.5);
    g += `<ellipse cx="${e[0] + 10}" cy="${y - 8}" rx="${5 + s.h * .7}" ry="${3 + s.h * .3}" fill="#fff" stroke="${nv}" stroke-width="1.5"/><ellipse cx="${e[0] + 10}" cy="${y + 8}" rx="${5 + s.d * .7}" ry="${3 + s.d * .3}" fill="${nv}"/>` + C(e[0] - 10, y, 6, az);
    return { f: [360, 168, g], n: f < 3 ? '<b>O carro mal se mexe.</b> A razão sabe o caminho e não tem quem puxe.' : fora ? `<b>Fora da estrada!</b> ${s.d > s.h ? 'O desejo puxou, e a razão não segurou.' : 'A raiva e a honra puxaram sozinhas.'}` : L < 290 ? 'Na estrada, mas falta força para chegar.' : s.r > 8 && Math.abs(s.d - s.h) > 4 ? 'Chegou, com o cocheiro exausto de segurar um cavalo muito mais forte. É <b>domínio</b>, e ainda não é harmonia.' : '<b>Chegou ao Sol.</b> Cada um fez a sua parte: é o que Platão chama de justiça na alma.' };
  });
};
// M6
FW.anel = function (el) {
  const S_ = ['Sobrou troco a mais no caixa.', 'O gabarito da prova está na mesa vazia.', 'O celular de um amigo está aberto numa conversa sobre você.', 'Alguém está sendo humilhado, e intervir é arriscado.', 'Você quebrou algo caro, e outro levará a culpa.'], O = [['devolvo', 'fico com ele'], ['não olho', 'olho'], ['não leio', 'leio'], ['ajudo', 'passo reto'], ['confesso', 'fico calado']];
  let f = 0, i = 0, r = [[], []]; const go = () => {
    if (i == 5) { if (!f) { f = 1; i = 0; go(); return; } const m = r[0].filter((x, k) => x != r[1][k]).length; el.innerHTML = quadro('O resultado', `Em <b>${m} de 5</b> casos, a sua resposta mudou com o anel.`, '#C2560C') + S_.map((q, k) => `<p style="margin:6px 0"><small>${q}<br><b>visível:</b> ${O[k][r[0][k]]} · <b>invisível:</b> ${O[k][r[1][k]]}</small></p>`).join('') + quadro('Glauco pergunta', m ? 'Nesses casos, você é justo ou tem medo de ser visto?' : 'Você acha que faria mesmo assim? E os outros?') + quadro('Sócrates responde', 'Repare no caso da humilhação: o anel também dá coragem para o <b>bem</b>. O que muda não é o anel, é quem o usa.', '#15803D') + '<div class="row"><button type="button" class="alt" id="rz">Tirar o anel e refazer</button></div>'; $('rz').onclick = () => { f = i = 0; r = [[], []]; go(); }; return; }
    el.innerHTML = `<div class="placar">${f ? 'Com o anel: invisível' : 'Sem o anel: todos o veem'} · ${i + 1} de 5</div>` + quadro(f ? 'Ninguém jamais saberá' : 'Há gente olhando', `<span style="font-size:18px;color:#0E2354">${S_[i]}</span>`, f ? '#6B21A8' : '#2457D6') + '<div class="row" style="margin-top:10px">' + O[i].map((o, k) => `<button type="button" class="alt" id="o${k}">${o}</button>`).join('') + '</div>'; [0, 1].forEach(k => $('o' + k).onclick = () => { r[f][i] = k; i++; go(); }); }; go();
};
FW.cidade = function (el) {
  const P = ['governantes sem bens', 'mulheres no governo', 'filhos criados em comum', 'censura aos poetas', 'a nobre mentira'], Q = ['Platão', 'Aristóteles ou outro crítico', 'uma leitora de hoje'];
  const X = [['Cães de guarda com fome viram lobos. Nada de ouro para quem tem as armas.', 'Aristóteles: do que é de todos, ninguém cuida bem.', 'E se tornássemos públicos os bens de quem governa? Muitos países já fazem isso.'], ['A natureza deu aptidões a homens e mulheres. Desperdiçar metade da cidade é tolice.', 'Aristóteles discorda: para ele, o homem manda por natureza. Quem dos dois envelheceu melhor?', 'Ótimo! Mas ele repete que elas são mais fracas em tudo, em geral. A defesa é pela metade.'], ['Se ninguém sabe quem é seu filho, todos são.', 'Aristóteles: o afeto se dilui como um pouco de mel em muita água. Melhor ser primo de verdade que filho desse jeito.', 'E o direito da criança de saber de onde veio?'], ['As histórias entram na alma antes da razão. Não se dá veneno a criança.', 'Popper: quem censura decide sozinho o que é veneno.', 'Classificar por idade é censura? E proibir para adultos?'], ['Uma só mentira, para que se amem como irmãos nascidos da mesma terra.', 'Popper: é propaganda, e serve a quem já está em cima.', 'Diga a uma criança que ela é de bronze, e veja o que acontece com ela.']];
  folha(el, [{ id: 'p', r: 'A proposta', op: P, v: 1 }, { id: 'q', r: 'Quem comenta', op: Q }], s => quadro(Q[s.q], `<span style="font-size:17px;color:#0E2354">“${X[s.p][s.q]}”</span>`, ['#2457D6', '#C2560C', '#15803D'][s.q]) + '<p><small>As falas resumem as posições; a leitora é inventada.</small></p>' + quadro('E você?', 'Guardaria a proposta, mudaria um ponto ou a jogaria fora? Diga a razão.', '#0E2354'));
};
// M7
FW.escada = function (el) {
  const E = [['Um corpo belo', 'Você se encanta com <b>uma</b> pessoa e só pensa nela.', 'A intensidade: ninguém mais existe.'], ['Todos os corpos belos', 'Percebe que a mesma beleza está em outros. O encanto deixa de ser prisão.', 'O “só você”.'], ['Uma alma bela', 'Prefere quem é justo e corajoso, ainda que o rosto não impressione.', 'A facilidade: a alma não se vê numa foto.'], ['As leis e os costumes', 'Acha bela uma cidade em que se vive bem junto.', 'O aconchego de amar um só.'], ['Os conhecimentos', 'A beleza de uma prova, de uma ideia clara, de uma teoria.', 'O abraço.'], ['A própria Beleza', 'Aquilo que faz belas todas as coisas: não nasce, não murcha, não depende de quem olha.', 'Há quem diga: a pessoa. Foi um degrau?']];
  let i = 0; const go = () => { let g = ''; for (let k = 0; k < 6; k++) g += R(20 + k * 54, 124 - k * 20, 54, 20 + k * 20, k == i ? '#FFE1C7' : '#E3E9F6', { s: nv }) + T(47 + k * 54, 138 - k * 20, k + 1, { fs: 12 }); g += C(326, 12, 9, '#F5B700') + gente(47 + i * 54, 124 - i * 20, lr, .62);
    el.innerHTML = `<div class="fig">${SVG(360, 148, g)}</div>` + quadro(`${i + 1}. ${E[i][0]}`, E[i][1], '#C2560C') + quadro('O que se ganhou', i ? 'O amor ficou mais largo e menos frágil: o novo objeto dura mais que o anterior.' : 'O começo. Sem ele, diz Diotima, não há subida.', '#15803D') + quadro('O que talvez se perca', E[i][2]) + '<div class="row"><button type="button" class="or" id="su">Subir</button><button type="button" class="alt" id="de">Descer</button></div>'; $('su').disabled = i == 5; $('de').disabled = i == 0; $('su').onclick = () => { if (i < 5) i++; go(); }; $('de').onclick = () => { if (i) i--; go(); }; }; go();
};
FW.cama = function (el) {
  const cx = (a, X, Y, W) => { const r = a * Math.PI / 180, B = (x, y, z) => { const u = x * Math.cos(r) - y * Math.sin(r), v = x * Math.sin(r) + y * Math.cos(r); return [X + u * W, Y - z * W + v * W * .34, v]; }, F = []; const cub = (x0, x1, y0, y1, z0, z1, c) => { const p = (x, y, z) => B(x, y, z); [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]].forEach(([a, b]) => { const q = [p(...a, z0), p(...b, z0), p(...b, z1), p(...a, z1)]; F.push([(q[0][2] + q[1][2]) / 2, q, c]); }); F.push([(p(x0, y0, z1)[2] + p(x1, y1, z1)[2]) / 2 + .01, [p(x0, y0, z1), p(x1, y0, z1), p(x1, y1, z1), p(x0, y1, z1)], c]); };
    [[-1, -.55], [.9, -.55], [-1, .45], [.9, .45]].forEach(([x, y]) => cub(x, x + .1, y, y + .1, 0, .22, '#8A6414')); const P1 = F.splice(0).sort((a, b) => a[0] - b[0]); cub(-1, 1, -.55, .55, .22, .42, '#DCE7FB'); const P2 = F.splice(0).sort((a, b) => a[0] - b[0]); cub(-1.06, -1, -.55, .55, .2, .95, '#B9803A'); const P3 = F.splice(0).sort((a, b) => a[0] - b[0]); const at = B(-1, 0, 0)[2] < 0; return (at ? [...P1, ...P3, ...P2] : [...P1, ...P2, ...P3]).map(f => `<polygon points="${f[1].map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="${f[2]}" stroke="${nv}" stroke-width="1.2" stroke-linejoin="round"/>`).join(''); };
  cena(el, [{ id: 'a', r: 'andar em volta', a: 0, b: 350, v: 30, st: 10, u: '°' }], s => { let g = R(6, 6, 196, 150, '#F1F4FB', { r: 8 }) + cx(s.a, 104, 108, 66) + T(104, 172, 'a cama do marceneiro', { fs: 11 }) + R(222, 22, 128, 106, '#fff', { s: '#8A6414', w: 7 }) + cx(30, 286, 92, 40) + T(286, 172, 'a cama do pintor', { fs: 11 }); return { f: [360, 180, g], n: s.a == 30 ? 'De onde o pintor estava, as duas parecem iguais. Agora ande.' : `Você vê ${s.a > 120 && s.a < 240 ? 'o outro lado' : 'mais um lado'} da cama; o quadro mostra sempre <b>o mesmo</b>. E nas duas ninguém vê o que a cama <b>é</b>: para que serve, por que tem essa forma. Isso, diz Platão, só se pensa.<br>Mas o quadro nos fez olhar a cama com atenção. Quem ensinou o quê?` }; });
};
// M8
FW.theuth = function (el) {
  const I = ['a escrita', 'a calculadora', 'o mapa no celular', 'o buscador', 'a inteligência artificial'], Q = ['Theuth, o inventor', 'o rei Tamos', 'o teste sem a tela'];
  const X = [['É o remédio da memória! Falaremos com quem ainda não nasceu.', 'Deixarão de lembrar por dentro e parecerão sábios.', 'Feche o livro: conte com as suas palavras o que acabou de ler.'], ['Contas enormes sem erro, e tempo para pensar no problema.', 'Não saberão se o resultado é absurdo.', '19 × 21 dá mais ou menos quanto? Se você disser “perto de 400”, está bem.'], ['Ninguém mais se perde!', 'Ninguém mais saberá onde está.', 'Desenhe de memória o caminho da sua casa à escola.'], ['Toda a biblioteca do mundo em um segundo.', 'Confundirão achar com saber.', 'Do que você pesquisou ontem, o que ainda sabe explicar?'], ['Um ajudante que escreve, resume e responde.', 'Terão respostas para perguntas que nunca fizeram.', 'Defenda em voz alta, sem ler, o texto que você entregou.']];
  folha(el, [{ id: 'i', r: 'O invento', op: I }, { id: 'q', r: 'Quem fala', op: Q }], s => quadro(Q[s.q], `<span style="font-size:18px;color:#0E2354">${X[s.i][s.q]}</span>`, ['#C2560C', '#2457D6', '#15803D'][s.q]) + quadro('Pense', s.q == 2 ? 'Não é para jogar o invento fora: é para saber o que ficou em você.' : 'O que o outro responderia? Toque no nome dele.'));
};
FW.bolha = function (el) {
  const N = ['futebol', 'música', 'ciência', 'política', 'culinária'], K = ['#15803D', '#F7821F', '#2457D6', '#D7263D', '#8B5CF6']; let w, tela, rod, vis; const sorteia = () => { const t = w.reduce((a, b) => a + b); let x = Math.random() * t; for (let i = 0; i < 5; i++) { x -= w[i]; if (x < 0) return i; } return 4; }, nova = () => { tela = Array.from({ length: 9 }, sorteia).map(k => [k, 0]); vis = N.map((_, k) => tela.filter(x => x[0] == k).length); }, z = () => { w = [1, 1, 1, 1, 1]; rod = 1; tela = [0, 1, 2, 3, 4, 0, 1, 2, 3].map(k => [k, 0]); vis = [2, 2, 2, 2, 1]; };
  z(); const go = () => { const p = w.map(x => Math.round(100 * x / w.reduce((a, b) => a + b))), m = p.indexOf(Math.max(...p)); el.innerHTML = `<div class="placar">Tela ${rod}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">` + tela.map((t, i) => `<button type="button" data-i="${i}" style="background:${K[t[0]]};color:#fff;border:${t[1] ? '4px solid #0E2354' : '4px solid transparent'};border-radius:10px;padding:14px 2px;font-size:13px;font-weight:600">${N[t[0]]}${t[1] ? ' ♥' : ''}</button>`).join('') + '</div><div class="row" style="margin-top:10px"><button type="button" class="or" id="av">Próxima tela</button><button type="button" class="alt" id="rz">Recomeçar</button></div>' + quadro('O que o programa acha de você', N.map((n, i) => `${n}: <b>${p[i]}%</b>`).join(' · ')) + (p[m] >= 60 ? quadro('A parede tem uma cor só', `Quase tudo agora é ${N[m]}. Ninguém o prendeu: você só curtiu. Como sair? Procure de propósito um assunto que sumiu.`, '#C2560C') : '<p><small>Toque em um ou mais vídeos para curtir e avance algumas telas.</small></p>');
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const t = tela[+b.dataset.i]; t[1] = 1 - t[1]; go(); }); $('av').onclick = () => { tela.forEach(t => { if (t[1]) w[t[0]] *= 1.6; }); rod++; nova(); go(); }; $('rz').onclick = () => { z(); go(); }; }; go();
};
