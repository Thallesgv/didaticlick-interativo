// FL08 · Filosofia medieval: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414';
const MALE = [
  ['Um raio queimou a plantação.', 1, 'Nenhuma vontade o lançou.'],
  ['Alguém espalhou uma mentira sobre a colega.', 0, 'Podia ter ficado calado.'],
  ['O bebê nasceu com uma doença rara.', 1, 'Ninguém escolheu nem errou.'],
  ['O dono da obra economizou no cimento, e o muro caiu.', 0, 'Houve descuido que se podia evitar.'],
  ['Um terremoto derrubou a ponte antiga.', 1, 'O tremor não tem culpado. Se a ponte estava abandonada, a conversa muda.'],
  ['O motorista dirigiu olhando o celular.', 0, 'Escolheu arriscar os outros.'],
  ['A velhice levou a visão do avô.', 1, 'É um mal que se sofre.'],
  ['A turma viu a humilhação e riu.', 0, 'Como na noite das peras: em grupo, a vontade se escondeu.'],
  ['Uma onda levou a casa do pescador.', 1, 'O mar não quer nada.'],
  ['Roubaram a merenda da escola.', 0, 'Alguém preferiu um bem menor, o dinheiro, à comida das crianças.']];
const NECE = [
  ['Se Fernando está cantando, então é certo que está cantando.', 1, 'Ele poderia ter ficado em silêncio.'],
  ['Todo quadrado tem quatro lados.', 0, 'Não há quadrado de outro jeito.'],
  ['Se o jogo acabou em dois a um, então acabou em dois a um.', 1, 'Antes do apito, podia ser outro placar.'],
  ['Três é maior que dois.', 0, 'Vale ontem, hoje e sempre.'],
  ['Se Mikaela casou, então casou.', 1, 'Ela podia ter dito não.'],
  ['O todo não é menor que uma parte sua.', 0, 'Não depende de nenhum acontecimento.'],
  ['Se vejo que você sorri, você sorri.', 1, 'Ver não obrigou você a sorrir.'],
  ['Nenhum solteiro é casado.', 0, 'Está no sentido das palavras.'],
  ['Se já escolhi o curso, escolhi o curso.', 1, 'O fato é certo; a escolha foi livre.'],
  ['A soma de dois números pares é par.', 0, 'Não podia ser de outro modo.']];
const PALA = [
  ['álgebra', 0, 'de <i>al-jabr</i>, no título de um livro de al-Khwarizmi, em Bagdá.'],
  ['filosofia', 2, '<i>philía</i>, amizade, e <i>sophía</i>, sabedoria.'],
  ['algodão', 0, 'de <i>al-qutun</i>.'],
  ['açúcar', 0, 'de <i>as-sukkar</i>, que o árabe recebeu da Índia, pelo persa.'],
  ['livro', 1, 'de <i>liber</i>, que era a casca interna da árvore.'],
  ['escola', 2, 'de <i>skholé</i>, que queria dizer tempo livre!'],
  ['azeite', 0, 'de <i>az-zayt</i>.'],
  ['universidade', 1, 'de <i>universitas</i>, corporação.'],
  ['alma', 1, 'começa com “al” e engana: vem de <i>anima</i>.'],
  ['teatro', 2, 'de <i>théatron</i>, lugar de ver.'],
  ['almofada', 0, 'de <i>al-mukhadda</i>, onde se apoia a face.']];
const FERA = [
  ['A ciência diz como o céu anda; a fé, como se vai para o céu.', 1, 'Cada uma cuida de um assunto.'],
  ['Quem pensa demais perde a fé: feche os livros.', 0, 'Obriga a escolher.'],
  ['A verdade não contraria a verdade.', 2, 'É a frase de Averróis.'],
  ['Só acredito no que se mede. O resto é bobagem.', 0, 'Exclui o outro lado.'],
  ['Estudo as estrelas e, por elas, admiro quem as fez.', 2, 'Um caminho confirma o outro.'],
  ['No laboratório sou cientista; no templo, fiel. Não misturo.', 1, 'Dois lugares, dois assuntos.'],
  ['Se a demonstração é certa, o texto sagrado deve ser lido em sentido figurado.', 2, 'É a regra de Averróis para manter a concordância.'],
  ['Ou Darwin ou a Bíblia: não dá para ficar com os dois.', 0, 'A frase vê uma briga. Muitos cientistas e religiosos discordam dela.'],
  ['A fé responde “para quê”; a ciência, “como”.', 1, 'Divide as perguntas.'],
  ['A razão nos leva até a porta, e a fé entra na mesma casa.', 2, 'Tomás gostaria da imagem.']];
const PRIO = [
  ['Vi pegadas na areia; logo, alguém passou por aqui.', 1, 'Partiu das pegadas.'],
  ['Todo círculo tem centro.', 0, 'Basta entender o que é círculo.'],
  ['As aves têm penas.', 1, 'Só observando aves.'],
  ['Se Priscila é mais velha que Manu, Manu é mais nova que Priscila.', 0, 'Não é preciso ver os documentos.'],
  ['O sino toca; logo, alguém puxou a corda.', 1, 'Partiu do som ouvido.'],
  ['Nada pode ser verde e não ser verde ao mesmo tempo e no mesmo ponto.', 0, 'É o princípio de não contradição.'],
  ['As coisas mudam; logo, algo as faz mudar.', 1, 'É o começo da primeira via: parte do que se vê.'],
  ['Deus é aquilo de que não se pode pensar nada maior; logo, existe.', 0, 'É o argumento de Anselmo: só ideias. Se é bom, é outra questão.'],
  ['O gelo derrete no sol.', 1, 'Alguém precisou ver.'],
  ['Sete mais cinco são doze.', 0, 'A conta não depende do que há no mundo.']];
const UNIV = [
  ['O triângulo em si existe, mesmo que se apaguem todos os desenhos.', 0, 'É uma coisa real, fora da mente.'],
  ['“Cachorro” é só o som que usamos para chamar muitos bichos parecidos.', 2, 'O comum é a palavra.'],
  ['Vejo muitas cadeiras e formo na mente a noção de cadeira.', 1, 'O comum é um conceito.'],
  ['Só há esta rosa e aquela rosa. “A rosa” é um nome.', 2, 'Só existem indivíduos.'],
  ['A beleza estava aí antes de haver qualquer coisa bela.', 0, 'Platão assinaria.'],
  ['A mente compara as semelhanças e guarda uma ideia geral.', 1, 'Fica na mente, mas nasce das coisas.'],
  ['O que Duda e Nicole têm em comum é uma mesma natureza humana, real, presente nas duas.', 0, 'O comum está nas próprias coisas.'],
  ['“O Brasil quer” não quer dizer nada: quem quer são brasileiros.', 2, 'Só os indivíduos querem.'],
  ['“Fruta” não está na feira nem é só barulho: é um modo de pensar maçãs e bananas juntas.', 1, 'Nem coisa, nem puro nome.'],
  ['Os números existem, e os matemáticos os descobrem.', 0, 'Ainda hoje há matemáticos realistas.']];
const DISP = [
  ['Parece que não se deve estudar Filosofia, porque ela não dá emprego.', 0, 'Ataca a tese.'],
  ['Mas Aristóteles diz que todos desejam saber.', 1, 'Uma autoridade do outro lado.'],
  ['Digo que se deve estudá-la, porque é preciso decidir como viver.', 2, 'É a posição do autor, com o motivo.'],
  ['Ao que se disse do emprego: argumentar bem serve em qualquer trabalho.', 3, 'Rebate o ataque sobre o emprego.'],
  ['Além disso, os filósofos nunca concordam; logo, perde-se tempo.', 0, 'Mais um ataque.'],
  ['Quanto à falta de acordo, discordar com razões já é um ganho.', 3, 'Rebate o ataque sobre o desacordo.'],
  ['Contra isso está o costume das melhores escolas.', 1, 'Apoia a tese por uma autoridade ou costume.'],
  ['Respondo que sim, pois quem não examina as ideias é governado por elas.', 2, 'Afirma e dá a razão.'],
  ['Parece que não, porque é difícil demais para os jovens.', 0, 'É um ataque.'],
  ['À dificuldade, digo que se começa por perguntas simples.', 3, 'Rebate o ataque da dificuldade.']];
const PENS = [
  ['Entre duas explicações que dão conta do caso, fico com a que inventa menos.', 4, 'É a navalha.'],
  ['Sei o que é o tempo, até que você me pergunte.', 0, 'Confissões, livro XI.'],
  ['Se a sorte me deu, a sorte pode levar.', 1, 'É a roda da Fortuna.'],
  ['A lei nos manda pensar, e pensar bem é demonstrar.', 2, 'É o Tratado decisivo.'],
  ['Tente pensar algo maior. Não consegue? Então ouça.', 3, 'É a definição do Proslógio.'],
  ['Fiz aquilo só porque era proibido, e porque os outros riam.', 0, 'A noite das peras.'],
  ['Ver você caminhar não empurra os seus pés.', 1, 'Saber não é causar.'],
  ['Só há árvores. “A árvore” é um nome.', 4, 'É o nominalismo.'],
  ['Se o texto parece brigar com a demonstração, procure o sentido figurado.', 2, 'A verdade não contraria a verdade.'],
  ['Copiem o meu livro junto com a crítica do meu adversário.', 3, 'Foi o que pediu, por causa de Gaunilo.']];

// M1
FW.peras = function (el) {
  cena(el, [{ id: 'g', r: 'amigos na cena', a: 0, b: 6, v: 6 }, { id: 'f', r: 'Agostinho está', op: ['sem fome', 'faminto'] }], s => { let g = R(0, 0, 360, 170, '#16244B', { r: 8 }) + C(310, 32, 14, '#FFF3C4') + R(0, 146, 360, 24, '#24381F') + R(262, 84, 12, 64, '#6B4A2B') + C(268, 66, 38, '#2E6B3A') + C(238, 80, 24, '#2E6B3A') + C(298, 80, 24, '#2E6B3A'); for (let i = 0; i < 9; i++) g += `<ellipse cx="${232 + (i * 29) % 76}" cy="${56 + (i * 17) % 44}" rx="4.5" ry="6.5" fill="#E8D44D"/>`; g += gente(196, 150, lr, 1.1); for (let i = 0; i < s.g; i++) g += gente(166 - i * 26, 150, '#B9C6E2', 1.05); const p = s.f ? 0 : 1; return { f: [360, 170, g], n: s.f ? (s.g ? 'Com fome, o roubo tem outro motivo: a <b>pera</b>. Continua errado, e fica fácil de entender. Não foi o caso dele.' : 'Um rapaz faminto e uma pereira. A maioria de nós perdoaria. É o caso que ele <b>não</b> viveu.') : s.g > 3 ? '<b>Aconteceu assim.</b> Uns riem dos outros, e ninguém quer ser o primeiro a dizer “não”. O proveito não eram as peras.' : s.g > 0 ? 'Menos gente, menos riso. Em que número o roubo deixa de acontecer?' : '<b>Sozinho, sem fome.</b> “Eu não o teria feito”, diz ele. Então, de quem foi a vontade naquela noite: dele ou do grupo?' }; });
};
FW.agora = function (el) {
  const N = [['este século', '100 anos'], ['este ano', '12 meses'], ['este mês', '30 dias'], ['hoje', '24 horas'], ['esta hora', '60 minutos'], ['este minuto', '60 segundos'], ['este segundo', '1 segundo'], ['este milésimo', '0,001 segundo']];
  cena(el, [{ id: 'k', r: 'corte', a: 0, b: 7, v: 0, fmt: v => N[v][0] }], s => { const w = Math.max(2, 300 * Math.pow(.5, s.k)), x = 180 - w / 2; const g = R(20, 50, 160 - w / 2, 34, '#C9CFDD') + R(180 + w / 2, 50, 160 - w / 2, 34, '#EEF1F8') + R(x, 44, w, 46, lr, { r: Math.min(6, w / 3) }) + (s.k > 0 ? T(20 + (160 - w / 2) / 2, 106, 'já não é', { fs: 12, c: '#66708A' }) + T(180 + w / 2 + (160 - w / 2) / 2, 106, 'ainda não é', { fs: 12, c: '#66708A' }) : '') + T(180, 32, `${N[s.k][0]} (${N[s.k][1]})`, { fs: 13 }); return { f: [360, 120, g], n: s.k < 7 ? `Você chama <b>${N[s.k][0]}</b> de presente. Mas uma parte dele já passou e outra ainda não chegou. Corte mais.` : '<b>Quase sem tamanho.</b> E dá para cortar ainda. Se o presente não dura, o que medimos quando dizemos “demorou”? Agostinho: medimos na alma o que <b>lembramos</b>, a que <b>atentamos</b> e o que <b>esperamos</b>.' }; });
};
// M2
FW.fortuna = function (el) {
  const B = ['fama', 'dinheiro', 'cargo', 'beleza', 'honestidade', 'o que aprendi'], X = ['Os aplausos mudaram de endereço.', 'Veio de outros bolsos e foi para outros.', 'Um rei dá, um rei tira.', 'O tempo cobra o empréstimo.', '', '']; let a = 0, al = 0;
  cena(el, [{ id: 'q', r: 'O que você pôs na roda', op: B, on: () => { a = al = 0; } }, { id: 'g', bt: 'Girar a roda', on: () => { al += Math.PI * (2 * rnd(1, 2) + rnd(3, 13) / 8); } }], s => {
    if (a < al) a = Math.min(al, a + Math.max(.01, (al - a) * .05)); if (al - a < .012) a = al; const fx = s.q > 3, th = -Math.PI / 2 + a, x = 180 + 66 * Math.cos(th), y = 92 + 66 * Math.sin(th), para = a == al; let g = C(180, 92, 66, '#FFF7E8', nv, 5) + C(180, 92, 9, nv); for (let i = 0; i < 8; i++) { const t = a + i * Math.PI / 4; g += Ln(180, 92, 180 + 64 * Math.cos(t), 92 + 64 * Math.sin(t), nv, 2); } g += fx ? C(180, 92, 21, vd, '#fff', 3) + T(180, 97, 'eu', { fs: 13, c: '#fff' }) : C(x, y, 14, lr, '#fff', 3); g += T(296, 34, 'no alto', { fs: 11, c: '#8A94AB' }) + T(296, 156, 'embaixo', { fs: 11, c: '#8A94AB' }); const h = y < 60 ? 0 : y < 124 ? 1 : 2;
    return { f: [360, 180, g], n: fx ? `<b>${B[s.q][0].toUpperCase() + B[s.q].slice(1)}</b> não fica na borda: fica no eixo. A roda gira, e isto não sai do lugar. Só você pode largá-lo.` : !para ? 'Girando...' : a == 0 ? 'Está no alto. Aproveite e lembre-se: é uma <b>roda</b>.' : h == 0 ? 'Voltou para o alto. Mérito ou volta da roda?' : h == 1 ? 'No meio do caminho. Subindo ou descendo? Dali não dá para saber.' : `<b>Embaixo.</b> ${X[s.q]} A Fortuna diria: “Nunca escondi que giro.”` }; }, true);
};
FW.mirante = function (el) {
  cena(el, [{ id: 'v', r: 'Você olha', op: ['da estrada', 'do mirante'] }, { id: 'p', r: 'passo', a: 0, b: 10, v: 3 }], s => { const x = i => 24 + i * 24, y = i => 132 - 12 * Math.sin(i * .9); let g = R(0, 0, 360, 170, '#EAF1FF', { r: 8 }); for (let i = 0; i < 10; i++) { const vis = s.v || Math.abs(i + .5 - s.p) < 1.2; g += Ln(x(i), y(i), x(i + 1), y(i + 1), vis ? ma : '#CBD3E4', 7); } [[2, 'ponte'], [5, 'chuva'], [8, 'amigo']].forEach(([i, t]) => { const vis = s.v || Math.abs(i - s.p) < 1.2; g += C(x(i), y(i) - 26, 6, vis ? az : '#CBD3E4') + (vis ? T(x(i), y(i) - 38, t, { fs: 11 }) : ''); }); g += gente(x(s.p), y(s.p), lr, .9) + R(300, 50, 34, 100, '#C9CFDD', { s: nv }) + R(294, 40, 46, 12, '#C9CFDD', { s: nv }) + (s.v ? C(317, 30, 8, vd) + T(317, 16, 'você', { fs: 11 }) : ''); return { f: [360, 170, g], n: s.v ? `<b>Tudo de uma vez.</b> O viajante está no passo ${s.p}, e você vê a ponte, a chuva e o amigo juntos. Mexa nos passos: quem decide andar é <b>ele</b>, e não o seu olhar.` : `Só se vê o trecho em volta. ${s.p < 4 ? 'A chuva ainda é futuro.' : s.p < 7 ? 'A ponte é passado; o amigo, futuro.' : 'A chuva já é lembrança.'} Suba ao mirante e compare.` }; });
};
// M3
FW.viagem = function (el) {
  const P = ['Atenas, séc. IV a.C.', 'mosteiros da Síria, séc. VI', 'Bagdá, séc. IX', 'Toledo, séc. XII'], X = [['grego', 'Aristóteles e os alunos do Liceu', 'Tudo foi escrito à mão. Um rolo que se perde pode ser o último.'], ['siríaco', 'monges cristãos, sobretudo os livros de lógica', 'Interessavam mais os textos úteis para discutir.'], ['árabe', 'Hunayn, o filho e outros, cristãos, muçulmanos e sabeus', 'Faltavam palavras: foi preciso criar o vocabulário da filosofia em árabe.'], ['latim', 'Gerardo de Cremona e outros, com a ajuda de falantes de árabe', 'Uma palavra passou por três ou quatro línguas. Algo sempre muda.']];
  folha(el, [{ id: 'p', r: 'Parada', op: P }, { id: 'q', r: 'Pergunte', op: ['em que língua?', 'quem trabalhou nele?', 'que risco correu?'] }], s => { const g = [0, 1, 2, 3].map(i => R(10 + i * 90, 20, 66, 30, i <= s.p ? lr : '#EEF1F8', { r: 6 }) + T(43 + i * 90, 40, X[i][0], { fs: 13, c: i <= s.p ? '#fff' : '#8A94AB' }) + (i < 3 ? Ln(78 + i * 90, 35, 96 + i * 90, 35, i < s.p ? lr : '#C9CFDD', 3) : '')).join(''); return `<div class="fig">${SVG(360, 70, g)}</div>` + quadro(P[s.p], `<span style="font-size:17px;color:#0E2354">${X[s.p][s.q]}</span>`, '#C2560C') + quadro('Pense', ['Se faltasse esta parada, o que o seguinte leria?', 'Eles liam o mesmo autor com perguntas diferentes.', 'Muitos livros não chegaram até o fim da viagem.', 'No século seguinte, buscaram-se de novo os originais gregos. Por quê?'][s.p], vd); });
};
FW.voador = function (el) {
  const N = ['visão', 'audição', 'tato', 'olfato', 'paladar', 'sentir o próprio corpo']; const off = new Set();
  const go = () => { const n = off.size, f = Math.max(.12, 1 - n * .15); const g = R(0, 0, 360, 180, '#0E1B40', { r: 8 }) + `<g opacity="${f}">` + C(180, 52, 15, lr) + Ln(180, 68, 180, 116, lr, 10) + Ln(180, 78, 138, 60, lr, 6) + Ln(180, 78, 222, 60, lr, 6) + Ln(180, 114, 158, 158, lr, 7) + Ln(180, 114, 202, 158, lr, 7) + '</g>' + C(180, 86, 8 + n * 2.2, '#FFE9B0') + (n == 6 ? T(180, 91, 'eu', { fs: 13 }) : ''); el.innerHTML = `<div class="fig">${SVG(360, 180, g)}</div><div class="chips">` + N.map((t, i) => `<button type="button" data-i="${i}" class="${off.has(i) ? '' : 'on'}">${t}${off.has(i) ? ' (desligado)' : ''}</button>`).join('') + '</div>' + quadro(n == 6 ? 'Tudo desligado' : `Desligados: ${n} de 6`, n == 0 ? 'Ele vê, ouve e toca. Pergunte-lhe se existe, e ele ri da pergunta.' : n < 6 ? 'O mundo encolhe. Ele ainda sabe que existe? Continue.' : '“<b>Eu sou.</b>” Para Ibn Sina, isso ele ainda sabe, e sem saber que tem corpo. Você concorda? Alguém que nunca sentiu nada teria em que pensar?', n == 6 ? vd : '#C2560C'); el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; off.has(i) ? off.delete(i) : off.add(i); go(); }); }; go();
};
// M4
FW.degraus = function (el) {
  folha(el, [{ id: 'm', r: 'O que se faz', op: ['dar dinheiro ou comida', 'emprestar, contratar ou fazer sociedade'] }, { id: 'v', r: 'Com que vontade', op: ['de má vontade', 'sorrindo, mas menos do que podia', 'de bom grado, o que é preciso'], v: 2 }, { id: 'a', r: 'Quando', op: ['depois que pediu', 'antes de pedir'] }, { id: 'k', r: 'Quem sabe de quem', op: ['os dois se conhecem', 'só quem recebe sabe quem deu', 'só quem deu sabe quem recebe', 'nenhum sabe do outro'] }], s => {
    const d = s.v == 0 ? 1 : s.m ? 8 : s.v == 1 ? 2 : s.k == 3 ? 7 : s.k == 2 ? 6 : s.k == 1 ? 5 : s.a ? 4 : 3; let g = ''; for (let i = 1; i <= 8; i++) g += R(14 + (i - 1) * 42, 132 - i * 13, 40, i * 13, i == d ? lr : '#DDE2EE') + T(34 + (i - 1) * 42, 148, i, { fs: 12, c: i == d ? '#C2560C' : '#8A94AB' }); g += gente(34 + (d - 1) * 42, 132 - d * 13, nv, .85);
    return `<div class="fig">${SVG(360, 156, g)}</div>` + quadro(`Degrau ${d} de 8`, ['', 'Deu, mas com a cara fechada. Ainda alimenta; e fere.', 'Pouco, com gentileza.', 'Deu o preciso, depois do pedido. A pessoa teve de se expor.', 'Chegou antes do pedido e poupou a vergonha.', 'Quem recebe sabe a quem agradecer; quem dá não pode se exibir diante dele.', 'Quem recebe não precisa baixar os olhos na rua.', 'Ninguém deve nada a ninguém. É o que faz um fundo bem administrado.', 'A pessoa <b>não vai mais precisar</b> pedir. Quem sabe, um dia, contrate outros.'][d], '#C2560C') + '<p><small>Aqui o degrau 8 é o mais alto. Maimônides conta de cima para baixo. As perguntas simplificam o texto dele.</small></p>'; });
};
// M5
FW.ilha = function (el) {
  const I = ['palmeira', 'rio', 'montanha', 'amigo', 'livro', 'rede']; let L = [];
  const go = () => { const n = L.length, rx = Math.min(165, 60 + n * 5); let g = R(0, 0, 360, 190, '#BFE0F5', { r: 8 }) + `<ellipse cx="180" cy="146" rx="${rx}" ry="${Math.min(40, 18 + n)}" fill="#F0DCA0" stroke="${ma}"/>`; L.slice(-26).forEach((k, i) => { const m = Math.min(26, n), x = 180 + (rx - 22) * (m < 2 ? 0 : (2 * ((i * 7) % m) / (m - 1) - 1)), y = 146 + ((i * 5) % 3 - 1) * 9; g += [Ln(x, y, x + 2, y - 30, '#6B4A2B', 4) + Pt([[x - 14, y - 26], [x + 2, y - 34], [x + 18, y - 26]], vd, 4) + Pt([[x - 10, y - 38], [x + 2, y - 33], [x + 14, y - 38]], vd, 4), Pt([[x - 12, y - 6], [x - 4, y], [x + 4, y - 4], [x + 13, y + 3]], az, 4), `<polygon points="${x - 18},${y} ${x},${y - 34} ${x + 18},${y}" fill="#8A94AB"/>`, gente(x, y, lr, .75), R(x - 7, y - 10, 14, 10, vm, { r: 1 }), Ln(x - 12, y, x - 12, y - 16, ma, 3) + Ln(x + 12, y, x + 12, y - 16, ma, 3) + Pt([[x - 12, y - 15], [x, y - 6], [x + 12, y - 15]], lr, 3)][k]; });
    el.innerHTML = `<div class="fig">${SVG(360, 190, g)}</div><div class="chips">` + I.map((t, i) => `<button type="button" data-i="${i}">+ ${t}</button>`).join('') + '</div><div class="row" style="margin-top:8px"><button type="button" class="or" id="pf">Está perfeita!</button><button type="button" class="alt" id="rz">Recomeçar</button></div><div id="rs">' + quadro(`Coisas na ilha: ${n}`, n == 0 ? 'Uma ilha vazia. O que falta?' : n < 6 ? 'Melhorou. Dá para pensar numa ainda melhor?' : n < 16 ? 'Bela ilha. E com mais uma palmeira?' : 'Você pode continuar para sempre. Uma ilha <b>não tem máximo</b>. É isso que Anselmo pode responder a Gaunilo.', '#C2560C') + '</div>';
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { L.push(+b.dataset.i); go(); }); $('rz').onclick = () => { L = []; go(); }; $('pf').onclick = () => { $('rs').innerHTML = quadro('Tem certeza?', `Penso na sua ilha <b>e mais um coqueiro com sombra</b>. É melhor, não é? Então a sua ainda não era a perfeita. ${n < 6 ? 'E, mesmo que fosse, pensar nela a faria existir?' : 'E há outra pergunta: ela existe só porque você a imaginou tão bem?'}`, vd); }; }; go();
};
FW.prova = function (el) {
  folha(el, [{ id: 'p', r: 'Desconfio de que...', op: ['temos mesmo na mente essa ideia', 'existir na realidade é ser maior', 'da ideia se passe à existência', 'não desconfio: o argumento é bom'] }], s => quadro('O passo', ['“O tolo entende a frase; logo, aquilo existe na mente dele.”', '“Se existisse só na mente, poderíamos pensar algo maior.”', '“Logo, existe também na realidade.”', 'A definição, a mente, a contradição, a conclusão.'][s.p], az) + quadro('Quem está com você', ['<b>Tomás de Aquino.</b> Entendemos as palavras, mas não conhecemos o que Deus é a ponto de tirar daí a existência. Outros perguntam: essa ideia é mesmo coerente, como “triângulo”, ou não, como “o maior número”?', '<b>Kant.</b> Existir não aumenta a coisa: cem moedas reais são tantas quanto cem pensadas.', '<b>Gaunilo.</b> Com esse salto, também a ilha perfeita existiria.', '<b>Descartes</b> e, no século XX, versões de <b>Gödel</b> e de <b>Plantinga</b>. A discussão passa a ser: é <b>possível</b> um ser assim?'][s.p], '#C2560C') + quadro('E agora a outra parte', ['Anselmo responderia: se você a nega, entendeu o que negou.', 'E, no entanto, você prefere cem moedas reais. Por quê?', 'Anselmo responderia: a ilha pode sempre ser melhorada; aquilo de que falo, não.', 'O que você responde a quem monta a mesma prova para um mal máximo?'][s.p], vd));
};
// M6
FW.simnao = function (el) {
  const X = [['“O silêncio vale ouro.”', '“Quem cala consente.”', [0, 'As palavras são claras. O problema é outro.', 'Uma fala da conversa inútil; a outra, de quem vê algo errado e não reage. <b>Resolvido.</b>', 'Ajuda pouco: as duas são conselhos.'], 2], ['“O homem é um ser racional.”', '“O homem não sabe o que faz.”', [0, '“Racional” quer dizer <b>capaz</b> de razão, e não que a usa sempre. <b>Resolvido.</b>', 'O contexto ajuda, mas falta ver uma palavra.', 'Uma é definição, a outra é queixa. Ajuda, mas ainda falta ver uma palavra.'], 1], ['“Nunca minta.”', '“Esconda dos assassinos onde está o seu amigo.”', [0, '“Mentir” e “esconder” não são a mesma coisa. Mas e se perguntarem na sua cara?', 'O contexto pesa muito. Mesmo assim, resta uma dúvida.', 'Será “nunca minta” uma regra <b>com exceções</b>? Aqui a briga é de verdade: só comparar as razões resolve.'], 3], ['“Só sei que nada sei”, disse Sócrates.', '“Sei que é mau cometer injustiça”, disse Sócrates.', ['A primeira frase, tal como é citada, <b>não está</b> em Platão. O que ele diz é que não pensa saber o que não sabe. <b>Resolvido.</b>', 'O sentido de “saber” ajuda; mas confira antes se a frase é autêntica.', 'O contexto é o mesmo livro. Confira antes se a frase é autêntica.', 'Não é questão de opinião ou regra.'], 0]];
  const a0 = 'O texto parece autêntico. Tente outra ferramenta.'; folha(el, [{ id: 'k', r: 'O caso', op: ['calar', 'razão', 'mentira', 'Sócrates'] }, { id: 'f', r: 'Ferramenta', op: ['o texto é autêntico?', 'as palavras têm o mesmo sentido?', 'qual é o contexto?', 'é regra ou opinião?'] }], s => { const x = X[s.k], r = x[2][s.f] || a0; return quadro('Sim', x[0], vd) + quadro('Não', x[1], vm) + quadro(s.f == x[3] ? 'Boa ferramenta' : 'Ainda não', r, s.f == x[3] ? az : '#8A94AB'); });
};
FW.intencao = function (el) {
  const O = ['ajudar', 'aparecer', 'prejudicar'], F = ['deu certo', 'não deu em nada', 'causou dano'];
  folha(el, [{ id: 'i', r: 'Ela quis', op: O }, { id: 'r', r: 'O resultado', op: F }], s => quadro('Abelardo olha a intenção', ['Agiu bem. O resultado não acrescenta nem tira mérito.' + (s.r == 2 ? ' Mas pergunte: ela se informou antes?' : ''), 'O ato foi vazio por dentro, mesmo que alguém se beneficie.', 'Agiu mal' + (s.r == 0 ? ', ainda que o outro tenha saído ganhando.' : s.r == 1 ? ', ainda que nada tenha acontecido.' : '.')][s.i], '#C2560C') + quadro('O tribunal olha o ato', s.r == 2 ? (s.i == 2 ? 'Pune: houve dano, e de propósito.' : 'Manda reparar o dano; a pena é menor, porque não foi de propósito.') : s.i == 2 && s.r == 1 ? 'Pode punir a tentativa, se conseguir prová-la.' : 'Não há o que julgar.', az) + quadro('Quem só vê resultados diria', ['ótimo: o mundo ficou melhor.', 'nem bom nem mau: nada mudou.', 'péssimo: o mundo ficou pior.'][s.r], '#66708A') + quadro('E você?', s.i == 0 && s.r == 2 ? 'É o caso mais difícil. O que você diria a ela?' : s.i == 2 && s.r == 0 ? 'Você agradeceria?' : 'Mude uma peça de cada vez. Qual delas muda o <b>seu</b> juízo?', vd));
};
// M7
FW.disputa = function (el) {
  const P = ['questão', 'objeções', 'em contrário', 'respondo', 'às objeções'], Q = ['mentir para agradar', 'colar na prova', 'comer animais'], X = [['É lícito mentir para agradar?', '1. Parece que sim, porque não faz mal a ninguém. 2. Além disso, a verdade pode ferir.', 'Quem descobre uma mentira passa a duvidar de todas as palavras.', 'Não é lícito, porque a fala existe para que confiemos uns nos outros. Mas nem tudo o que é verdade precisa ser dito.', '1. Faz mal à confiança. 2. Pode-se calar ou dizer a verdade com cuidado.'], ['É lícito colar, se a prova é injusta?', '1. Parece que sim, porque a uma regra injusta não se deve obediência. 2. Além disso, todos colam.', 'Quem cola tira vantagem de quem estudou.', 'Não, porque a cola não corrige a injustiça: esconde-a e cria outra.', '1. Contra a regra injusta, reclama-se às claras. 2. O número de pessoas não faz o certo.'], ['É lícito comer animais?', '1. Parece que não, porque eles sentem dor. 2. Além disso, podemos viver bem com outros alimentos.', 'Muitos povos dependem da caça e da pesca para viver.', 'Aqui a página se cala: escreva a <b>sua</b> resposta, com o motivo.', 'Responda à dor e à alternativa. Se não conseguir, talvez as objeções tenham razão. Mudar de lado também é resultado.']];
  folha(el, [{ id: 'q', r: 'A questão', op: Q }, { id: 'p', r: 'A parte', op: P }], s => quadro(P[s.p][0].toUpperCase() + P[s.p].slice(1), `<span style="font-size:17px;color:#0E2354">${X[s.q][s.p]}</span>`, [nv, vm, '#8A6414', vd, az][s.p]) + quadro('Para que serve', ['Uma pergunta clara, de sim ou não, evita que cada um fale de um assunto.', 'O adversário fala primeiro e com as melhores razões. Que objeção mais forte você poria?', 'Mostra que há algo do outro lado. Ainda não é a resposta.', 'O autor se compromete e diz por quê.', 'Nenhuma objeção pode ficar sem resposta.'][s.p], '#C2560C'));
};
FW.navalha = function (el) {
  const C_ = [['A rua amanheceu molhada', [['choveu à noite', 1], ['foi só nesta rua que um caminhão-pipa passou', 0], ['um vizinho quis nos enganar', 0], ['a água cai para baixo', 1]]], ['O celular não liga', [['a bateria acabou', 1], ['alguém o invadiu à distância', 0], ['sem energia, aparelhos não funcionam', 1], ['ele está ofendido', 0], ['há um defeito raro na tela', 0]]], ['Os planetas às vezes parecem andar para trás', [['a Terra e os planetas giram em torno do Sol', 1], ['cada um gira com seu próprio período', 1], ['cada planeta anda numa rodinha presa a outra roda', 0], ['anjos os empurram de volta', 0]]]]; let k = 0, cut = new Set();
  const go = () => { const L = C_[k][1], falta = L.some((x, i) => x[1] && cut.has(i)), sobra = L.filter((x, i) => !x[1] && !cut.has(i)).length; el.innerHTML = '<p style="margin:8px 0 4px"><b>O fato</b></p>' + chipsQ('cf', C_.map(x => x[0]), k) + '<p style="margin:12px 0 4px"><b>Suposições</b> (toque para cortar ou devolver)</p><div class="chips">' + L.map((x, i) => `<button type="button" data-i="${i}" ${cut.has(i) ? 'style="opacity:.45;text-decoration:line-through"' : ''}>${x[0]}</button>`).join('') + '</div>' + (falta ? quadro('Cortou demais', 'Sem isso, o fato ficou <b>sem explicação</b>. A navalha não manda cortar o que é necessário.', vm) : sobra ? quadro(`Sobram ${sobra}`, 'A explicação funciona, mas carrega suposições sem nenhuma razão independente.', '#C2560C') : quadro('Na medida', 'Explica tudo com o mínimo. Isso <b>não prova</b> que seja verdade: agora é preciso testar. ' + ['Os telhados também estão molhados?', 'Ligue o carregador.', 'A explicação pelas rodinhas funcionou por mil anos; a de Copérnico venceu também por outras provas.'][k], vd)); chipsOn('cf', v => { k = v; cut = new Set(); go(); }); el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; cut.has(i) ? cut.delete(i) : cut.add(i); go(); }); }; go();
};
// M8
FW.guerra = function (el) {
  const N = ['decidida por autoridade legítima', 'causa justa: responde a uma agressão grave', 'intenção de chegar à paz', 'último recurso: o resto foi tentado', 'dano proporcional ao que se evita', 'civis protegidos']; const on = new Set();
  const go = () => { const n = on.size, f = N.filter((_, i) => !on.has(i)); el.innerHTML = '<p style="margin:8px 0 4px"><b>Pense num caso real ou inventado. O que ele cumpre?</b></p><div class="chips">' + N.map((t, i) => `<button type="button" data-i="${i}" class="${on.has(i) ? 'on' : ''}">${t}</button>`).join('') + '</div>' + quadro(n == 6 ? 'Cumpre todas' : `Cumpre ${n} de 6`, n == 6 ? 'Pela tradição, seria justa. Agora a parte difícil: <b>quem</b> disse que cumpre? O próprio governo que quer lutar?' : !on.has(1) ? 'Falta a <b>causa justa</b>. As outras não a salvam.' : `Não passa. Falta: <b>${f[0]}</b>${f.length > 1 ? ', entre outras' : ''}. Basta uma falha para a guerra não ser justa.`, n == 6 ? '#C2560C' : vm) + quadro('Outra voz', n == 6 ? 'O pacifista pergunta: na história, quantas guerras cumpriram mesmo as seis?' : 'As três primeiras são de Tomás. As outras foram acrescentadas pela tradição. Você tiraria ou poria alguma?', vd); el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); go(); }); }; go();
};
