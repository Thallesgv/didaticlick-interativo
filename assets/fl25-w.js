// FL25 · Estética e Indústria Cultural: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414', rx = '#7A5AA8';
const JUIZ = [
  ['Que curva linda faz este rio!', 0, 'Fala do que aparece e do que isso provoca.'],
  ['Foi covardia zombar dele.', 1, 'Fala do certo e do errado.'],
  ['Esta cadeira aguenta bem o peso.', 2, 'Serve ou não serve.'],
  ['O silêncio antes do refrão me arrepia.', 0, 'A forma da música em primeiro lugar.'],
  ['Copiar o desenho da colega sem dizer foi desonesto.', 1, 'A pergunta é sobre a ação.'],
  ['O guarda-chuva é pequeno demais para dois.', 2, 'Olha para a função.'],
  ['As cores desta feira parecem brigar e dançar.', 0, 'Atenção ao que se vê.'],
  ['Este aplicativo economiza meia hora por dia.', 2, 'Mede o resultado.'],
  ['Eles deviam ter dividido o prêmio.', 1, 'Fala do que é justo.'],
  ['A ruína é triste, e não consigo parar de olhar.', 0, 'Estético não quer dizer só “bonito”.']];
const HUME = [
  ['O filme é ruim: é daquele país de que não gosto.', 2, 'Julgou o país, e não o filme.'],
  ['É a primeira ópera que ouço. Todas são chatas.', 0, 'Uma só não treina o ouvido.'],
  ['É o melhor romance do mundo. Só li este.', 1, 'Melhor que quais?'],
  ['O bolo é ótimo: foi a minha mãe que fez.', 2, 'O carinho entrou na nota.'],
  ['Nunca joguei xadrez, mas achei a partida sem graça.', 0, 'Quem não pratica não vê o lance.'],
  ['Esta é a banda mais original que existe. As outras? Não conheço.', 1, 'Original em relação a quê?'],
  ['A pintura é péssima: a pintora me tratou mal.', 2, 'A mágoa não está na tela.'],
  ['Provei queijo uma vez e já sei tudo.', 0, 'O paladar se afina repetindo.'],
  ['Este é o rap mais lento de todos. Ouvi dois.', 1, 'Amostra curta para “de todos”.'],
  ['Se é de adolescente, não presta.', 2, 'Condenou antes de ouvir.']];
const KANTB = [
  ['Diante da cachoeira enorme, eu me senti minúsculo e, ao mesmo tempo, exaltado.', 3, 'Grande demais para os sentidos.'],
  ['Adoro doce de leite.', 0, 'Gosto meu. Ninguém precisa concordar.'],
  ['Que flor bela! Nem sei que flor é, nem para que serve.', 1, 'Agrada sem conceito e sem interesse.'],
  ['Este martelo é bom: não escapa da mão.', 2, 'Sabe-se para que serve.'],
  ['Da janela segura, vi a tempestade e não consegui sair dali.', 3, 'A força da natureza, sem perigo.'],
  ['O banho quente é uma delícia.', 0, 'Prazer do corpo.'],
  ['Olhe o desenho desta concha! Todos deviam vê-lo.', 1, 'Pede a concordância dos outros.'],
  ['Foi bom você ter devolvido o dinheiro.', 2, 'O bem moral também se julga por conceito.'],
  ['Tentei imaginar todas as estrelas, e a cabeça não deu conta.', 3, 'O sublime do que é grande demais.'],
  ['Prefiro a almofada mais macia.', 0, 'Conforto, e só.']];
const TEOR = [
  ['Se está no museu e os críticos discutem, é arte.', 2, 'Quem decide é o mundo da arte.'],
  ['Parece tanto que dá vontade de tocar. Isso é arte!', 0, 'A medida é a semelhança.'],
  ['O que vale é a dor que ele pôs em cada pincelada.', 1, 'A obra como sentimento posto para fora.'],
  ['O retrato é ruim: o nariz dela não é assim.', 0, 'Compara a obra com o modelo.'],
  ['Virou obra no dia em que entrou no catálogo da exposição.', 2, 'O batismo veio da instituição.'],
  ['Canto torto, mas canto o que sinto.', 1, 'O sentimento antes da técnica.'],
  ['A cena é boa porque a vida é assim mesmo.', 0, 'O teatro como espelho.'],
  ['Um curador escolheu; logo, vamos olhar como obra.', 2, 'Um papel social faz a diferença.'],
  ['Se não saiu das entranhas do artista, é só enfeite.', 1, 'Expressão em primeiro lugar.'],
  ['As uvas pintadas enganaram os passarinhos.', 0, 'É uma velha lenda grega sobre pintores.']];
const AURA = [
  ['O cartaz do show está em cem pontos de ônibus.', 1, 'Só funciona se for visto.'],
  ['A imagem passa o ano coberta por um véu, e só sai na festa.', 0, 'Benjamin cita imagens assim.'],
  ['O bisonte foi pintado no fundo escuro da caverna.', 0, 'Quase ninguém o veria.'],
  ['A foto teve dois milhões de visualizações.', 1, 'Vale por circular.'],
  ['Só o sacerdote entra na sala da estátua.', 0, 'Importa que ela esteja lá.'],
  ['O busto foi feito leve, para viajar de cidade em cidade.', 1, 'Feito para ser mostrado.'],
  ['A medalhinha fica escondida debaixo da roupa.', 0, 'Protege sem aparecer.'],
  ['O filme estreou em três mil salas no mesmo dia.', 1, 'Nasce para muitos.'],
  ['O retrato do avô morto: ninguém mexe, ninguém empresta.', 0, 'Benjamin achava que o culto se refugia nos retratos dos ausentes.'],
  ['Trocaram a capa para chamar mais atenção na vitrine.', 1, 'Tudo pela vista.']];
const INDU = [
  ['Vejo qualquer coisa à noite, só para aguentar o dia seguinte.', 2, 'Diversão que recarrega a máquina.'],
  ['O casal briga aos 60 minutos e se beija aos 85, como em todos.', 0, 'A fórmula de sempre.'],
  ['A mesma bebida, em lata azul para uns e preta para outros.', 1, 'Mudou a lata.'],
  ['Todo refrão desta lista entra antes dos 30 segundos.', 0, 'Medida única.'],
  ['“Edição exclusiva para quem é diferente”: um milhão de unidades.', 1, 'Um milhão de diferentes iguais.'],
  ['Depois da firma, quero algo que não me faça pensar.', 2, 'O cansaço escolhe por nós.'],
  ['Trocaram o ator, e a história é idêntica.', 0, 'Peças que se substituem.'],
  ['Seu perfil é único! E recebeu a mesma lista que o vizinho.', 1, 'Único no nome.'],
  ['No domingo, só recupero forças para a segunda.', 2, 'Até a folga pertence ao trabalho.'],
  ['Todo vilão desta marca de filmes tem uma cicatriz e um sotaque.', 0, 'Molde repetido.']];
const ARTP = [
  ['O estádio, as tochas e a música foram planejados para que todos adorassem o chefe.', 1, 'A beleza a serviço da obediência.'],
  ['Mandaram apagar o mural durante a noite.', 0, 'Calar a obra.'],
  ['A peça parou, e perguntaram à plateia o que ela faria.', 2, 'O público vira autor.'],
  ['O livro saiu com trechos cortados pelo censor.', 0, 'Alguém decidiu o que se pode ler.'],
  ['O filme oficial mostra o país sem nenhum problema.', 1, 'Propaganda bonita.'],
  ['O rap conta o que o jornal não contou sobre o bairro.', 2, 'Mostra o que se escondia.'],
  ['Prenderam o músico por causa do pandeiro.', 0, 'O instrumento virou suspeito.'],
  ['Pintaram o governante três vezes maior que os outros.', 1, 'Tamanho também é discurso.'],
  ['O grupo encena o despejo na porta da prefeitura.', 2, 'A cena cobra resposta.'],
  ['Desfile obrigatório, com todos sorrindo.', 1, 'Até o sorriso foi ensaiado.']];
const FEST = [
  ['Este filme é o anterior com outro título, e já anunciam o próximo.', 3, 'Padronização e promessa sem fim.'],
  ['Antes de dar nota, ouça mais dez discos do gênero.', 0, 'Prática e comparação.'],
  ['Não quero comprar, nem usar, nem provar. Só olhar já me basta.', 1, 'Prazer sem interesse.'],
  ['Tenho mil fotos do lugar, e nenhuma tem aquela tarde.', 2, 'O aqui e agora.'],
  ['Você detestou a música ou detestou quem a mostrou?', 0, 'Livre-se do preconceito.'],
  ['Acho belo e espero que você também ache, embora não possa provar.', 1, 'Pede concordância sem conceito.'],
  ['A cópia foi até quem nunca iria ao museu.', 2, 'A reprodução leva a obra ao público.'],
  ['Escolha à vontade: são todos iguais.', 3, 'Liberdade para o sempre igual.'],
  ['Um paladar treinado achou a chave dentro do barril.', 0, 'A história dos parentes de Sancho.'],
  ['Descansar assim é trabalhar de outro jeito.', 3, 'Diversão como prolongamento do trabalho.']];

// M1
FW.moldura = function (el) {
  const O = ['um sapato velho', 'uma pedra', 'uma folha seca'], X = [['Alguém esqueceu isso aqui. Tropecei.', 'Quantos caminhos andou? De quem era o pé? O couro tem rugas, como um rosto.'], ['Pedra. Próximo assunto.', 'Tem uma faixa clara de ponta a ponta. Quantos milhares de anos cabem nela?'], ['Precisa varrer.', 'As nervuras parecem um mapa de rios. Está toda enrolada, como quem sente frio.']];
  cena(el, [{ id: 'o', r: 'A coisa', op: O }, { id: 'l', r: 'O lugar', op: ['na calçada', 'na moldura'] }], s => { const m = s.l == 1, k = m ? 1.25 : .8, ob = [`<path d="M-44 14 v-34 q16 6 26 -2 q8 22 40 24 q24 2 24 14 v6 h-90z" fill="#8A5A2B" stroke="${nv}" stroke-width="3"/><path d="M-14 -14 l12 -5 M-8 -5 l12 -5 M2 2 l11 -5" stroke="#fff" stroke-width="2.4"/>`, `<path d="M-46 20 q-6 -28 18 -38 q30 -14 54 2 q24 18 14 36z" fill="#8F97A3" stroke="${nv}" stroke-width="3"/><path d="M-42 0 q40 14 84 -4" stroke="#fff" stroke-width="5" fill="none"/>`, `<path d="M-46 18 q8 -44 88 -42 q-6 46 -62 44 q-14 0 -26 -2z" fill="#C67A2B" stroke="${nv}" stroke-width="3"/><path d="M-46 18 q40 -14 80 -38 M-18 6 l2 -20 M-18 6 l22 10 M4 -5 l4 -16 M4 -5 l20 8" stroke="${nv}" stroke-width="2" fill="none"/>`][s.o]; let g = m ? R(0, 0, 360, 200, '#F3ECDD', { r: 8 }) + R(88, 18, 184, 142, '#fff', { s: '#B98A2E', w: 11 }) + R(136, 172, 88, 18, '#fff', { s: nv, w: 1 }) + T(180, 185, 'sem título', { fs: 11 }) : R(0, 0, 360, 200, '#AEB4BE', { r: 8 }) + Ln(0, 120, 360, 120, '#8A909B', 2) + Ln(90, 120, 40, 200, '#8A909B', 2) + Ln(250, 120, 300, 200, '#8A909B', 2) + gente(306, 150, az, 1.8) + gente(48, 160, rx, 1.8); g += `<g transform="translate(180 ${m ? 92 : 158}) scale(${k})">${ob}</g>`; return { f: [360, 200, g], n: '“' + X[s.o][s.l] + '”<br>' + (m ? 'A coisa é a mesma. O que mudou foi a sua <b>atenção</b>. A moldura diz: pare e olhe.' : 'Na calçada, vemos para que serve ou se atrapalha. Ponha-a numa moldura.') }; });
};
// M2
FW.vinho = function (el) {
  cena(el, [{ id: 'p', r: 'Quem prova', op: ['a multidão', 'parente 1', 'parente 2'] }, { id: 'b', r: 'O barril', op: ['fechado', 'esvaziado'] }], s => { let g = R(0, 0, 360, 200, '#F6EAD4', { r: 8 }) + R(0, 170, 360, 30, '#C9A878'); g += `<path d="M196 40 q58 -14 116 0 q18 62 0 128 q-58 12 -116 0 q-18 -66 0 -128z" fill="${s.b ? '#EAD0A2' : '#A9672F'}" stroke="${nv}" stroke-width="3"/><path d="M188 76 q66 14 132 0 M188 134 q66 14 132 0" stroke="#5B6474" stroke-width="7" fill="none"/>`; if (s.b) g += C(232, 112, 11, 'none', '#5B6474', 6) + Ln(243, 112, 284, 112, '#5B6474', 6) + Ln(270, 112, 270, 122, '#5B6474', 6) + Ln(281, 112, 281, 122, '#5B6474', 6) + `<path d="M224 119 q-14 14 4 22 q10 4 6 14" stroke="#8A4B1B" stroke-width="5" fill="none"/>`; if (s.p == 0) [40, 70, 100, 130].forEach((x, i) => g += gente(x, 172, [az, vd, rx, lr][i], 1.5)); else g += gente(86, 172, s.p == 1 ? lr : az, 2.4); g += R(14, 16, 160, 50, '#fff', { s: nv, w: 1.5, r: 10 }) + (s.b && s.p == 0 ? T(94, 46, 'Oh! Uma chave!', { fs: 13 }) : s.p == 0 ? T(94, 37, 'Vinho ótimo!', { fs: 13 }) + T(94, 55, 'Não há gosto de nada.', { fs: 11.5 }) : T(94, 37, 'É bom, mas tem um', { fs: 12.5 }) + T(94, 55, s.p == 1 ? 'gostinho de couro.' : 'gostinho de ferro.', { fs: 12.5 })); return { f: [360, 200, g], n: s.b ? (s.p == 0 ? 'No fundo, uma <b>chave de ferro</b> presa a uma tira de <b>couro</b>. Quem riu dos dois parou de rir.' : `O parente ${s.p} estava certo: ${s.p == 1 ? 'o couro da tira' : 'o ferro da chave'} estava lá. O outro também!`) : s.p == 0 ? 'Todos riem dos dois parentes de Sancho. A maioria decide?' : 'Será frescura ou um paladar fino? Esvazie o barril.' }; });
};
// M3
FW.sublime = function (el) {
  cena(el, [{ id: 'o', r: 'O que você olha', op: ['lago calmo', 'tempestade no mar'] }, { id: 'd', r: 'distância', a: 0, b: 10, v: 5, fmt: v => v < 3 ? 'dentro' : v < 8 ? 'praia' : 'longe' }], s => { const st = s.o == 1, k = 1.55 - s.d * .1; let g = R(0, 0, 360, 200, st ? '#55607A' : '#BFE3F7', { r: 8 }); if (st) { g += `<path d="M20 40 q20 -26 60 -16 q30 -20 70 0 q40 -18 80 4 q50 -14 90 14 q10 18 -20 20 H40 q-28 -4 -20 -22z" fill="#2B3247"/><path d="M250 58 l-18 34 h16 l-14 32 l40 -44 h-17 l14 -22z" fill="#FFD166"/>`; } else g += C(290, 44, 20, '#F7C948') + `<path d="M0 120 l70 -58 l58 58 M96 120 l74 -74 l92 74" fill="#8FB08A" stroke="${nv}" stroke-width="2"/>`; const y = 200 - 66 * k, A = st ? 26 * k : 2.5; let p = `M0 ${y.toFixed(1)}`; for (let x = 0; x <= 360; x += 6) p += ` L${x} ${(y - A * Math.max(-.4, Math.sin(x / (30 * k)))).toFixed(1)}`; g += `<path d="${p} V200 H0z" fill="${st ? '#2F5F86' : '#5FA9D6'}" stroke="${nv}" stroke-width="2"/>`; g += s.d < 3 ? gente(180, 176, lr, 1.7) : s.d < 8 ? `<path d="M0 200 v-24 q70 -14 140 24z" fill="#E8D3A0"/>` + gente(48, 188, lr, 1.6) : R(16, 14, 328, 172, 'none', { s: '#8A5A2B', w: 12 }) + Ln(180, 14, 180, 186, '#8A5A2B', 6); return { f: [360, 200, g], n: !st ? (s.d < 3 ? 'Água fresca, corpo leve. Isto é <b>agradável</b>.' : 'Formas calmas, em harmonia. Kant diria: <b>belo</b>.') : s.d < 3 ? 'Socorro! Aqui não há estética nenhuma: há <b>medo</b>.' : s.d < 8 ? 'Imensa, violenta, e você está a salvo. O arrepio que dá gosto: isto é o <b>sublime</b>.' : 'Pela janela, a tempestade vira quadro. Continua grandiosa, com menos arrepio.' }; });
};
// M4
FW.fonte = function (el) {
  cena(el, [{ id: 'l', r: 'O lugar', op: ['loja', 'exposição'] }, { id: 'p', r: 'A posição', op: ['na parede', 'deitado'] }, { id: 'a', r: 'Assinatura', op: ['sem', 'R. Mutt'] }], s => { const n = s.l + s.p + s.a; let g = R(0, 0, 360, 200, s.l ? '#F1EEE6' : '#D8E2EE', { r: 8 }) + (s.l ? R(118, 142, 124, 58, '#fff', { s: nv, w: 2 }) : [0, 1, 2, 3, 4].map(i => Ln(i * 90, 0, i * 90, 200, '#C2CEDD', 1.5)).join('') + R(262, 26, 72, 30, '#fff', { s: vm, w: 2, r: 4 }) + T(298, 46, 'oferta!', { fs: 13, c: vm })); g += `<g transform="${s.p ? 'translate(180 88) rotate(-90)' : 'translate(180 88)'}"><path d="M-34 -54 q34 -14 68 0 l8 62 q-2 40 -42 46 q-40 -6 -42 -46z" fill="#fff" stroke="${nv}" stroke-width="3"/><path d="M-20 -36 q20 -8 40 0 l5 42 q-4 22 -25 24 q-21 -2 -25 -24z" fill="#E3EAF3" stroke="${nv}" stroke-width="2"/>${[-8, 0, 8].map(x => C(x, 14, 2.4, nv)).join('')}</g>` + (s.a ? T(s.p ? 246 : 226, s.p ? 112 : 138, 'R. Mutt 1917', { fs: 13, a: 'start' }) : ''); return { f: [360, 200, g], n: n == 0 ? 'Um mictório de louça. Serve para o que serve.' : n == 3 ? '“Fonte”. Ele não fez a peça: <b>escolheu</b>, virou, deu nome e pôs no lugar onde se olha. Criou outro pensamento para o mesmo objeto. É arte?' : s.l ? 'Está na exposição, e as pessoas rodeiam sem saber se podem rir.' : s.a ? 'Assinado, na loja. O vendedor acha que é defeito e dá desconto.' : 'Deitado na loja. Alguém vem pôr no lugar.' }; });
};
FW.teorias = function (el) {
  const TT = ['imita bem', 'expressa emoção', 'tem forma marcante', 'o mundo da arte aceita'], O = [['um retrato igualzinho', [1, .5, .5, 1]], ['o pássaro de Brancusi', [0, 1, 1, 1]], ['a Fonte', [0, 0, .5, 1]], ['desenho de criança', [0, 1, .5, 0]], ['um ninho', [0, 0, 1, 0]]];
  const P = ['Se arte é imitar, o que fazer com a música, que não imita quase nada?', 'E se o artista estava calmo e o público chorou? E se foi o contrário?', 'Um ninho também tem forma bonita. O joão-de-barro é escultor?', 'E antes de haver museus? E se todos os críticos errarem?'];
  folha(el, [{ id: 'q', r: 'É arte quando...', op: TT }], s => { const g = O.map((o, i) => { const v = o[1][s.q]; return R(6, 6 + i * 34, 348, 29, v == 1 ? '#DDF0E0' : v ? '#FFF1CF' : '#F9D9DC', { r: 7 }) + T(18, 26 + i * 34, o[0], { fs: 14, a: 'start' }) + T(342, 26 + i * 34, v == 1 ? 'entra' : v ? 'discutível' : 'fica fora', { fs: 13, a: 'end', c: v == 1 ? vd : v ? ma : vm }); }).join(''); return `<div class="fig">${SVG(360, 178, g)}</div>` + quadro('Uma pancada nesta teoria', P[s.q], lr) + quadro('Repare', 'Cada teoria deixa entrar algo estranho ou deixa de fora algo que você queria. Discuta as notas: elas são nossas.', '#66708A'); });
};
// M5
FW.copia = function (el) {
  const V = [1, 10, 100, 1000, 10000, 100000, 1000000];
  cena(el, [{ id: 'n', r: 'cópias', a: 0, b: 6, v: 0, fmt: v => v == 6 ? '1 milhão' : fmt(V[v]) }], s => { const k = [1, 3, 5, 7, 9, 11, 13][s.n], ret = (x, y, w) => { const u = w / 40; return R(x, y, w, w * 1.3, '#D9C48F', { s: ma, w: Math.max(1, 2.5 * u) }) + `<ellipse cx="${x + 20 * u}" cy="${y + 20 * u}" rx="${8 * u}" ry="${10 * u}" fill="#F3D9B8" stroke="${nv}" stroke-width="${1.2 * u}"/>` + `<path d="M${x + 6 * u} ${y + 50 * u} q1 ${-19 * u} ${14 * u} ${-19 * u} q${13 * u} 0 ${14 * u} ${19 * u}z" fill="#3E4A3A"/>`; }; const w = Math.min(100, 330 / k - 3); let g = R(0, 0, 360, 200, '#F6F0E2', { r: 8 }); if (s.n == 0) g += ret(130, 14, 100); else for (let i = 0; i < k; i++) for (let j = 0; j < 9; j++) { const y = 6 + j * (w * 1.3 + 4); if (y + w * 1.3 < 146) g += ret(14 + i * (332 / k), y, w); } const c = 100 - s.n * 14, e = 4 + s.n * 16; g += T(12, 166, 'culto', { fs: 13, a: 'start' }) + R(92, 154, 250, 14, '#E4DCC6', { r: 5 }) + R(92, 154, 2.5 * c, 14, rx, { r: 5 }) + T(12, 189, 'exposição', { fs: 13, a: 'start' }) + R(92, 177, 250, 14, '#E4DCC6', { r: 5 }) + R(92, 177, 2.5 * e, 14, lr, { r: 5 }); return { f: [360, 200, g], n: (s.n == 0 ? 'Um só, num só lugar. Quem quiser ver tem de viajar até ele.' : s.n < 3 ? 'Já circula entre amigos. O original ainda é “o” original.' : s.n < 5 ? 'Está nos livros e nas salas de aula. Mais gente conhece, menos gente se espanta.' : 'Caneca, camiseta, figurinha. Todos já viram. Quem ainda <b>olha</b>?') + '<br><small>As barras são só uma ilustração da ideia de Benjamin.</small>' }; });
};
FW.falso = function (el) {
  const X = [['As cores, a luz, o silêncio. “A obra-prima de Vermeer!”, escreveu um especialista.', 'Uma fortuna. Museus disputam.', 'Um gênio de 1660 em plena forma.'], ['As cores são exatamente as mesmas. Por que agora parecem pesadas?', 'Despenca. Comprava-se também um <b>nome</b>.', 'Um falsário hábil, que imitou o que outro tinha inventado.']];
  folha(el, [{ id: 'q', r: 'Quando', op: ['1937: “é um Vermeer!”', '1945: “fui eu que pintei”'] }, { id: 'v', r: 'O que você avalia', op: ['a beleza', 'o preço', 'o feito'] }], s => { const g = R(0, 0, 360, 170, s.q ? '#DDE2EA' : '#EFE3C8', { r: 8 }) + R(96, 14, 168, 126, '#4B3B2A', { s: '#B98A2E', w: 9 }) + `<path d="M104 22 h40 v52 h-40z" fill="#F6E7B4"/><path d="M104 22 l150 112 v-60 L144 22z" fill="#F6E7B4" opacity=".25"/>` + R(112, 104, 136, 30, '#fff') + C(150, 72, 12, '#F0CFA6') + `<path d="M130 106 q2 -24 20 -24 q18 0 20 24z" fill="${az}"/>` + C(206, 74, 12, '#F0CFA6') + `<path d="M186 106 q2 -22 20 -22 q18 0 20 22z" fill="#D9B036"/>` + C(178, 110, 8, '#D8A05A') + T(180, 161, s.q ? 'Han van Meegeren, 1937' : 'Johannes Vermeer, cerca de 1660', { fs: 13 }) + (s.q ? `<g transform="rotate(-14 180 78)">${R(116, 60, 128, 34, '#fff', { s: vm, w: 4, r: 5, op: .92 })}${T(180, 84, 'FALSO', { fs: 22, c: vm })}</g>` : ''); return `<div class="fig">${SVG(360, 170, g)}</div>` + quadro(['A beleza', 'O preço', 'O feito'][s.v], X[s.q][s.v], s.q ? vm : vd) + quadro('Repare', s.q ? 'Nem uma gota de tinta mudou de lugar. Então, o que mudou?' : 'Guarde a sua resposta e avance até 1945.', '#66708A') + '<p style="margin:6px 0"><small>Desenho inventado, e não a tela verdadeira.</small></p>'; });
};
// M6
FW.formula = function (el) {
  const H = [['um policial cansado', 'Um policial cansado'], ['uma chef de cozinha', 'Uma chef de cozinha'], ['um robô tímido', 'Um robô tímido']], P = [['perde a memória', 'perde a memória'], ['volta à cidade natal', 'volta à cidade natal'], ['tem 24 horas', 'tem só 24 horas']], F = [['no telhado', 'no telhado'], ['na chuva', 'na chuva'], ['num casamento', 'num casamento']];
  folha(el, [{ id: 'h', r: 'Quem?', op: H.map(x => x[0]) }, { id: 'p', r: 'O problema', op: P.map(x => x[0]) }, { id: 'f', r: 'O final', op: F.map(x => x[0]) }], s => { const A = [['10 min', 'tudo calmo'], ['25 min', 'o problema'], ['60 min', 'tudo perdido'], ['85 min', 'grande final']]; let g = R(0, 0, 360, 96, '#1D2440', { r: 8 }); for (let i = 0; i < 18; i++) g += R(6 + i * 20, 5, 10, 8, '#fff', { r: 2 }) + R(6 + i * 20, 83, 10, 8, '#fff', { r: 2 }); A.forEach((a, i) => g += R(8 + i * 87, 20, 82, 56, ['#FFE3B8', '#CFE3F5', '#D9D3E8', '#DDF0E0'][i], { r: 4 }) + T(49 + i * 87, 42, a[0], { fs: 14 }) + T(49 + i * 87, 63, a[1], { fs: 11 })); return `<div class="fig">${SVG(360, 96, g)}</div>` + quadro('O seu filme', `${H[s.h][1]} ${P[s.p][1]}. Aos 25 minutos, conhece alguém que irrita e encanta. Aos 60, tudo está perdido. Aos 85, vence e se declara ${F[s.f][1]}. Uma última cena anuncia a <b>continuação</b>.`, lr) + quadro('Quantos filmes você fez?', 'São 27 combinações. Olhe para a fita: quantas mudaram os minutos?', '#66708A'); });
};
FW.mundos = function (el) {
  const Q = [.3, .75, .5, .62, .4, .56, .68, .45], N = 'ABCDEFGH'; let d = [], modo = 1;
  const roda = () => { d = [0, 1].map(() => { const c = Q.map(() => 0); for (let i = 0; i < 400; i++) { const w = Q.map((q, k) => modo ? Math.pow(c[k] + 1, 1.15) * (.6 + q) : .2 + q), tt = w.reduce((a, b) => a + b, 0); let r = Math.random() * tt, k = 0; while (r > w[k] && k < 7) { r -= w[k]; k++; } c[k]++; } return c; }); }; roda();
  cena(el, [{ id: 'm', r: 'O número de downloads', op: ['escondido', 'à vista'], v: 1, on: s => { modo = s.m; roda(); } }, { id: 'r', bt: 'Recomeçar os dois mundos', on: roda }], s => { let g = R(0, 0, 360, 214, '#F4F6FB', { r: 8 }); const mx = Math.max(...d[0], ...d[1]); d.forEach((c, j) => { const y = 98 + j * 104, top = c.indexOf(Math.max(...c)); g += T(10, y - 78, 'Mundo ' + (j + 1), { fs: 12, a: 'start', c: '#66708A' }) + Ln(8, y - 12, 352, y - 12, nv, 1.5); c.forEach((v, i) => { const x = 14 + i * 43, h = 62 * v / mx; g += R(x, y - 12 - h, 32, h, i == top ? lr : az, { r: 3 }) + T(x + 16, y + 3, N[i], { fs: 13 }); }); }); const t = d.map(c => N[c.indexOf(Math.max(...c))]); return { f: [360, 214, g], n: (s.m ? `As campeãs: <b>${t[0]}</b> no mundo 1 e <b>${t[1]}</b> no mundo 2. ` + (t[0] == t[1] ? 'Coincidiram desta vez. Recomece.' : 'As mesmas músicas, o mesmo tipo de público, outra parada de sucessos!') : 'Sem ver os outros, os dois mundos ficam <b>parecidos</b>, e ninguém dispara.') + '<br><small>Simulação nossa, com 400 ouvintes por mundo, inspirada no estudo de 2006.</small>' }; });
};
// M7
FW.montagem = function (el) {
  const X = [['fome', 'um prato de sopa'], ['tristeza', 'uma despedida'], ['ternura', 'um bebê']];
  cena(el, [{ id: 'c', r: 'A cena seguinte', op: X.map(x => x[1]) }], s => { let g = R(0, 0, 360, 170, '#1D2440', { r: 8 }); for (let i = 0; i < 18; i++) g += R(6 + i * 20, 5, 10, 8, '#fff', { r: 2 }) + R(6 + i * 20, 157, 10, 8, '#fff', { r: 2 }); g += R(12, 22, 162, 126, '#D8D8D8') + R(186, 22, 162, 126, '#D8D8D8') + `<ellipse cx="93" cy="86" rx="36" ry="46" fill="#F1F1F1" stroke="${nv}" stroke-width="2.5"/><path d="M57 76 q2 -44 36 -42 q36 -2 36 42 q-8 -20 -36 -22 q-28 2 -36 22z" fill="#444"/>` + C(79, 86, 3.4, nv) + C(107, 86, 3.4, nv) + Ln(71, 77, 86, 77, nv, 2.4) + Ln(100, 77, 115, 77, nv, 2.4) + `<path d="M93 90 l-4 13 h7" fill="none" stroke="${nv}" stroke-width="2"/>` + Ln(82, 115, 104, 115, nv, 2.6); g += [`<path d="M218 90 h98 q-4 38 -49 38 q-45 0 -49 -38z" fill="#fff" stroke="${nv}" stroke-width="3"/><path d="M244 80 q-8 -12 0 -22 q8 -10 0 -20 M267 80 q-8 -12 0 -22 q8 -10 0 -20 M290 80 q-8 -12 0 -22 q8 -10 0 -20" fill="none" stroke="#777" stroke-width="3"/>`, R(210, 66, 114, 50, '#9AA1AD', { s: nv, w: 2.5, r: 6 }) + [0, 1, 2].map(i => R(218 + i * 35, 74, 28, 18, '#fff', { s: nv, w: 1.5 })).join('') + C(232, 120, 8, '#444') + C(302, 120, 8, '#444') + Ln(190, 129, 346, 129, nv, 3) + gente(334, 128, '#777', 1.2), C(267, 80, 28, '#F1F1F1', nv, 2.5) + C(257, 78, 3, nv) + C(277, 78, 3, nv) + `<path d="M257 90 q10 9 20 0" fill="none" stroke="${nv}" stroke-width="2.5"/><path d="M262 53 q8 -10 12 0" fill="none" stroke="${nv}" stroke-width="2.5"/><path d="M226 146 q2 -34 41 -36 q39 2 41 36z" fill="#fff" stroke="${nv}" stroke-width="2.5"/>`][s.c]; return { f: [360, 170, g], n: `O rosto parece sentir <b>${X[s.c][0]}</b>. Agora troque a cena e olhe só para o rosto: ele <b>não mudou</b>. Quem pôs o sentimento ali foi a montagem, com a sua ajuda.<br><small>Cenas adaptadas; Kuleshov usou outras.</small>` }; });
};
// M8
FW.autor = function (el) {
  const Q = ['quem escreveu o pedido', 'quem programou', 'quem fez as imagens usadas no treino', 'a máquina', 'ninguém'], X = ['Escolheu, pediu, recusou vinte versões. Duchamp também só <b>escolheu</b>. Mas quem encomenda um retrato vira pintor?', 'Fez a ferramenta. O fabricante do pincel assina o quadro? E se o pincel “decide” as pinceladas?', 'Milhões de traços vieram deles, quase sempre sem pedido nem pagamento. Mas todo artista aprende <b>olhando</b> os outros.', 'Ela produz formas. Queria dizer alguma coisa? Para uma teoria da expressão, falta alguém que sinta.', 'Uma concha é bela e não tem autor. Será que basta a obra? Então, quem responde se ela ofender ou copiar?'];
  folha(el, [{ id: 'q', r: 'Quem é o autor?', op: Q }], s => { const g = R(0, 0, 360, 150, '#EEF1F8', { r: 8 }) + R(120, 14, 120, 92, '#fff', { s: '#B98A2E', w: 7 }) + `<path d="M124 102 l34 -44 l22 26 l20 -34 l36 52z" fill="${az}" opacity=".75"/>` + C(212, 38, 11, lr) + T(180, 134, s.q == 4 ? 'autor: —' : 'autor: ?', { fs: 14 }) + [[40, 60, 'pedido'], [320, 60, 'programa'], [40, 128, 'imagens'], [320, 128, 'máquina']].map((p, i) => R(p[0] - 36, p[1] - 22, 72, 34, s.q == i ? lr : '#fff', { s: nv, w: 1.5, r: 8 }) + T(p[0], p[1], p[2], { fs: 12, c: s.q == i ? '#fff' : nv })).join(''); return `<div class="fig">${SVG(360, 150, g)}</div>` + quadro(Q[s.q][0].toUpperCase() + Q[s.q].slice(1), X[s.q], lr) + quadro('E você?', 'Escolha a resposta que acha pior e tente defendê-la por um minuto.', '#66708A'); });
};
FW.bolha = function (el) {
  const cr = [lr, az, vd, rx, vm, '#E0B020'], nm = ['sertanejo', 'rap', 'samba', 'ópera', 'metal', 'jazz']; let p = [1, 1, 1, 1, 1, 1], h = [], u = 0;
  const zera = () => { p = [1, 1, 1, 1, 1, 1]; h = []; }, toca = (s, n) => { for (let i = 0; i < n; i++) { let k; if (Math.random() * 10 < s.f) k = p.indexOf(Math.max(...p)); else k = Math.floor(Math.random() * 6); if (p.every(x => x == p[0])) k = Math.floor(Math.random() * 6); p[k]++; h.push(k); } };
  cena(el, [{ id: 'f', r: 'repetir o que já toquei', a: 0, b: 10, v: 9, fmt: v => v + ' em 10', on: zera }, { id: 'q', bt: 'Tocar mais 12', on: s => toca(s, 12) }, { id: 'z', bt: 'Zerar', c: 'alt', on: zera }], s => { let g = R(0, 0, 360, 176, '#1D2440', { r: 8 }); const L = h.slice(-48); for (let i = 0; i < 48; i++) g += C(22 + (i % 12) * 28.7, 24 + Math.floor(i / 12) * 28, 11, L[i] == null ? '#323B5E' : cr[L[i]]); nm.forEach((n, i) => { const x = 18 + (i % 3) * 116, y = 138 + Math.floor(i / 3) * 22; g += C(x, y, 7, cr[i]) + T(x + 13, y + 5, n, { fs: 13, a: 'start', c: '#fff' }); }); const v = new Set(L).size, mx = L.length ? Math.max(...nm.map((_, i) => L.filter(q => q == i).length)) : 0; return { f: [360, 176, g], n: !h.length ? 'Escolha o quanto o aplicativo repete o que você já ouviu e aperte o botão.' : `Nas últimas ${L.length} músicas: <b>${v}</b> ${v == 1 ? 'estilo' : 'estilos'}; o mais tocado apareceu ${mx} vezes. ` + (mx / L.length > .7 ? 'Você gosta <b>mesmo</b> só disso? Ou foi a primeira que tocou?' : mx / L.length > .4 ? 'Uma bolha se formando.' : 'Muita novidade. Cansa? Descobriu alguma?') + '<br><small>Um aplicativo inventado, bem mais simples que os verdadeiros.</small>' }; });
};
