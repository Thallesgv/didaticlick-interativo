// FL26 · Foucault e Arendt: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414', rx = '#7A5AA8';
const LOUC = [
  ['A menina que não parava quieta passou a se chamar, para todos, “a problemática”.', 1, 'Um nome grudou nela.'],
  ['O bairro foi murado para ninguém ver quem morava ali.', 0, 'Pôr longe dos olhos.'],
  ['Ele só sai quando responder como os outros respondem.', 2, 'O alvo é tornar igual.'],
  ['No boletim, veio escrito: “aluno desinteressado”.', 1, 'Uma palavra que vai segui-lo.'],
  ['Mandaram os pobres da cidade para fora dos portões.', 0, 'Exclusão no mapa.'],
  ['Amarraram a mão esquerda do menino para ele escrever com a direita.', 2, 'Fizeram isso com muitos canhotos.'],
  ['A ficha dizia “incurável”, e ninguém mais perguntou nada.', 1, 'O rótulo encerra a conversa.'],
  ['Na festa, a mesa dos “diferentes” ficou atrás da coluna.', 0, 'Separar também se faz com mesas.'],
  ['O curso promete tirar o sotaque em trinta dias.', 2, 'O sotaque virou defeito a consertar.'],
  ['Chamaram a revolta dos escravizados de doença.', 1, 'Houve médico que inventou esse nome.']];
const DISC = [
  ['Às cinco e quinze, segundo toque do tambor: todos de pé.', 1, 'O dia cortado em pedaços.'],
  ['Cada um na sua carteira, e o mapa da sala na mesa do professor.', 0, 'Cada corpo no seu lugar.'],
  ['Pés juntos, mão a três dedos da folha, cotovelo para dentro.', 2, 'O movimento foi decomposto.'],
  ['O intervalo dura 18 minutos. Dezoito.', 1, 'Relógio que manda.'],
  ['Fila por altura, e ninguém troca de posição.', 0, 'Quadro vivo.'],
  ['Sorria, diga o nome do cliente e incline a cabeça.', 2, 'Até o sorriso tem manual.'],
  ['Chegou às 8h03? Conta como atraso.', 1, 'Três minutos viraram falta.'],
  ['Baias iguais, de vidro, voltadas para a chefia.', 0, 'O espaço faz o serviço.'],
  ['O soldado deve carregar a arma em doze movimentos.', 2, 'Gesto por gesto.'],
  ['O aplicativo marca: seis segundos por pacote.', 1, 'Tempo medido por máquina.']];
const PANO = [
  ['A prova dá uma nota, e a nota entra no seu arquivo.', 2, 'Olha, compara e registra: é o exame.'],
  ['Do alto da escada, veem-se todas as mesas.', 0, 'O prédio ajuda a olhar.'],
  ['“Você está abaixo da média.”', 1, 'A média virou a régua.'],
  ['A câmera pode estar ligada. Ou não.', 0, 'Na dúvida, todos se comportam.'],
  ['Medem, pesam, anotam na ficha e comparam com a tabela.', 2, 'O corpo vira documento.'],
  ['Quem conversa vai para a mesa dos atrasados.', 1, 'Punir para acertar o passo.'],
  ['O fiscal fiscaliza o vendedor, e o gerente fiscaliza o fiscal.', 0, 'Um olho sobre o outro.'],
  ['Estrelinha para quem ficou igual ao modelo.', 1, 'Prêmio também normaliza.'],
  ['Entrevista, teste e relatório: agora sabemos quem você é.', 2, 'Saber produzido pelo exame.'],
  ['O funcionário do mês ganha foto na parede. O último, também.', 1, 'Classificar é empurrar para a norma.']];
const FPOD = [
  ['O governo faz campanha para que nasçam mais crianças.', 2, 'O alvo é a população.'],
  ['O rei pode mandar matar ou deixar viver.', 0, 'Poder que toma.'],
  ['O treinador corrige cada passo até sair sozinho.', 1, 'Poder que adestra o corpo.'],
  ['A cidade acompanha a taxa de vacinação por bairro.', 2, 'Cuida da vida em números.'],
  ['Confisquem as terras dele!', 0, 'Toma o que é do súdito.'],
  ['A fábrica cronometra o gesto de cada operária.', 1, 'Um corpo por vez.'],
  ['O plano de saúde calcula a expectativa de vida do grupo.', 2, 'Vida, médias e riscos.'],
  ['Por ordem do trono, a execução será em praça pública.', 0, 'O espetáculo da força.'],
  ['Na escola, aprende-se a ficar sentado por horas.', 1, 'Ninguém nasce sabendo.'],
  ['O censo conta quantos somos, de que morremos e com que idade.', 2, 'Governar é conhecer os números.']];
const TOTA = [
  ['Os fatos desmentem o partido? Então os fatos estão errados.', 0, 'A ideia única explica tudo.'],
  ['Ninguém sabe quem será levado amanhã, nem mesmo os obedientes.', 1, 'O medo não precisa de motivo.'],
  ['Não converse com o vizinho: ele pode denunciar você.', 2, 'Quebra-se a confiança.'],
  ['A História tem um só caminho, e nós o conhecemos.', 0, 'Certeza que dispensa a experiência.'],
  ['Até o chefe da polícia foi preso pela polícia.', 1, 'O terror engole os seus.'],
  ['Clubes, sindicatos e grupos de amigos: tudo fechado.', 2, 'Cada um sozinho diante do Estado.'],
  ['Se uma parte do povo é “inferior”, o resto se deduz.', 0, 'De uma premissa falsa, uma máquina de conclusões.'],
  ['O campo existe para mostrar que tudo é possível.', 1, 'Arendt via nos campos o centro do sistema.'],
  ['Os filhos foram ensinados a vigiar os pais.', 2, 'Nem em casa se fala.'],
  ['Quem duvida só prova que é inimigo.', 0, 'A teoria se protege de tudo.']];
const BANA = [
  ['Eu não decido nada: só carimbo.', 1, 'A máquina é grande, e eu sou pequeno.'],
  ['O chefe mandou. Pergunte a ele.', 0, 'A culpa sobe a escada.'],
  ['No grupo, todo mundo repassou.', 2, 'A multidão como abrigo.'],
  ['Minha parte era o horário dos trens. O destino não era comigo.', 1, 'A tarefa cortada em fatias.'],
  ['Estava na norma. Eu segui a norma.', 0, 'E quem julga a norma?'],
  ['Se eu não fizesse, outro faria.', 2, 'Pode ser. Mas foi você.'],
  ['Eu só programei. Quem usa é que sabe.', 1, 'Uma engrenagem com diploma.'],
  ['Fui contratado para obedecer.', 0, 'O contrato não assina pela consciência.'],
  ['Naquela época, era normal.', 2, 'Alguns, na mesma época, disseram não.'],
  ['Só apertei o botão que me coube.', 1, 'Fatia pequena, efeito grande.']];
const ARPO = [
  ['Mil moradores decidem juntos não pagar a taxa injusta.', 0, 'Nasce quando agem de comum acordo.'],
  ['O tanque entrou na praça.', 2, 'Usa instrumentos.'],
  ['Ela carrega o saco de cimento sozinha.', 1, 'É de uma pessoa só.'],
  ['O grupo se desfez, e o líder ficou falando sozinho.', 0, 'O poder era do grupo, e foi embora com ele.'],
  ['Sem apoio de ninguém, mandou atirar.', 2, 'A arma onde faltou o acordo.'],
  ['O campeão levanta 200 quilos.', 1, 'Dom de um corpo.'],
  ['A assembleia votou, e todos se puseram a trabalhar.', 0, 'Agir em conjunto.'],
  ['Com a faca no pescoço, ele assinou.', 2, 'Consegue obediência, e não apoio.'],
  ['Mesmo de braços cruzados, os operários pararam a cidade.', 0, 'Poder sem uma arma.'],
  ['Ele tem uma memória de elefante.', 1, 'Qualidade individual.']];
const FAPO = [
  ['Não sei se há alguém atrás da câmera, e já arrumei a postura.', 0, 'O panóptico no corredor.'],
  ['Repassei sem ler. Nem pensei.', 2, 'A falta de pensamento.'],
  ['Deram à moça um rótulo, e tudo o que ela faz virou “sintoma”.', 1, 'Quem define o normal?'],
  ['Sozinha, eu reclamava. Com trinta vizinhas, a praça abriu.', 3, 'Poder é agir em conjunto.'],
  ['O relógio do trabalho conta até quanto demoro no banheiro.', 0, 'Vigilância miúda.'],
  ['“São ordens do sistema”, disse, e desligou.', 2, 'Frase feita no lugar do juízo.'],
  ['A tabela decide quem é normal e quem precisa de conserto.', 1, 'A norma produz o anormal.'],
  ['Cada criança que nasce pode começar o que ninguém previu.', 3, 'A natalidade.'],
  ['Todos vigiam todos, e a torre está vazia.', 0, 'O olhar passou para dentro.'],
  ['Antes de obedecer, converse consigo mesmo.', 2, 'Pensar é esse diálogo.']];

// M1
FW.rotulo = function (el) {
  const A = [['escreve num caderno', ['Está fazendo anotações. Deve estudar aqui.', 'Comportamento de escrita persistente. Anotar.', 'Registra tudo. Será que nos vigia?']], ['anda pelo corredor', ['Esticando as pernas.', 'Agitação. Ansiedade?', 'Está procurando a saída?']], ['ri sozinha', ['Lembrou-se de algo engraçado.', 'Ri sem motivo aparente.', 'Está zombando de nós.']]], L = ['visitante', 'paciente', 'detenta'];
  folha(el, [{ id: 'l', r: 'O crachá', op: L }, { id: 'a', r: 'O que ela faz', op: A.map(x => x[0]) }], s => { let g = R(0, 0, 360, 160, '#E9EDF6', { r: 8 }) + R(0, 128, 360, 32, '#C9CFDB') + R(24, 22, 60, 106, '#fff', { s: nv, w: 2 }) + C(74, 78, 3, nv) + `<g>${C(180, 50, 20, '#F0CFA6', nv, 2.5)}<path d="M158 50 q0 -28 22 -27 q22 -1 22 27 q-8 -14 -22 -14 q-14 0 -22 14z" fill="#5A3A1E"/><path d="M146 132 q0 -56 34 -58 q34 2 34 58z" fill="${lr}" stroke="${nv}" stroke-width="2.5"/>${C(173, 52, 2, nv)}${C(187, 52, 2, nv)}<path d="M${s.a == 2 ? '170 59 q10 10 20 0' : '174 61 h12'}" fill="none" stroke="${nv}" stroke-width="2"/></g>` + R(152, 92, 56, 20, '#fff', { s: nv, w: 1.5, r: 3 }) + T(180, 106, L[s.l], { fs: 11 }); if (s.a == 0) g += R(222, 88, 34, 40, '#fff', { s: nv, w: 2 }) + [0, 1, 2].map(i => Ln(227, 98 + i * 9, 250, 98 + i * 9, '#8A94AB', 2)).join('') + Ln(212, 104, 236, 98, nv, 3); if (s.a == 1) g += [0, 1, 2, 3].map(i => `<ellipse cx="${234 + i * 28}" cy="${i % 2 ? 142 : 150}" rx="8" ry="4" fill="#8A94AB"/>`).join(''); if (s.a == 2) g += T(238, 42, 'ha!', { fs: 17, c: lr }) + T(264, 60, 'ha!', { fs: 14, c: lr }); return `<div class="fig">${SVG(360, 160, g)}</div>` + quadro('A equipe anota', '“' + A[s.a][1][s.l] + '”', [vd, vm, ma][s.l]) + quadro('Repare', 'O gesto é o mesmo. Troque só o <b>crachá</b> e leia de novo. Quem está sendo descrito: ela ou o rótulo?', '#66708A'); });
};
// M2
FW.corpo = function (el) {
  const Q = ['Quem vê?', 'O que atinge?', 'O que quer?'], X = [['A cidade inteira, na praça. É para ser visto.', 'A pele, os ossos: a <b>dor</b>.', 'Mostrar a força do rei, a quem o crime ofendeu.'], ['Quase ninguém. O muro esconde.', 'O tempo, o hábito, a <b>alma</b>.', 'Fabricar alguém pontual, calado e útil.']];
  folha(el, [{ id: 'e', r: 'O castigo', op: ['a praça, 1757', 'a prisão, 1838'] }, { id: 'q', r: 'A pergunta', op: Q }], s => { let g = R(0, 0, 360, 150, s.e ? '#DCE1EA' : '#F3DDC0', { r: 8 }); if (!s.e) { g += R(0, 118, 360, 32, '#CDA777') + R(140, 78, 80, 42, '#8A5A2B', { s: nv, w: 2 }) + Ln(180, 78, 180, 22, nv, 5) + Ln(180, 24, 214, 24, nv, 5); for (let i = 0; i < 16; i++) g += gente(12 + i * 22.5, i % 2 ? 146 : 140, [az, vd, rx, ma][i % 4], .8); } else { g += R(14, 14, 150, 122, '#fff', { s: nv, w: 2.5, r: 6 }); [['5h', 'levantar'], ['6h', 'trabalho'], ['10h', 'sopa'], ['11h', 'escola'], ['13h', 'trabalho'], ['19h30', 'cela']].forEach((a, i) => g += T(26, 34 + i * 18.5, a[0], { fs: 12.5, a: 'start', c: vm }) + T(84, 34 + i * 18.5, a[1], { fs: 12.5, a: 'start' })); g += C(262, 72, 46, '#fff', nv, 4) + Ln(262, 72, 262, 38, nv, 4) + Ln(262, 72, 286, 84, nv, 4) + [0, 1, 2, 3].map(i => C(262 + 39 * Math.cos(i * 1.571), 72 + 39 * Math.sin(i * 1.571), 3, nv)).join('') + gente(332, 142, '#8A94AB', 1.2); } return `<div class="fig">${SVG(360, 150, g)}</div>` + quadro(Q[s.q], X[s.e][s.q], s.e ? az : vm) + quadro('A pergunta de Foucault', 'Ficou mais humano? Ou ficou mais <b>eficiente</b>?', '#66708A') + (s.e ? '<p style="margin:6px 0"><small>Horários simplificados, no espírito do regulamento.</small></p>' : ''); });
};
FW.classe = function (el) {
  cena(el, [{ id: 'l', r: 'Os lugares', op: ['soltos', 'em fileiras'] }, { id: 'h', r: 'O sinal', op: ['sem', 'a cada 50 min'] }, { id: 'n', r: 'As notas', op: ['só para mim', 'na parede'] }], s => { const t = s.l + s.h + s.n; let g = R(0, 0, 360, 210, '#F4EFE2', { r: 8 }) + R(110, 8, 140, 30, '#2E6B4F', { s: nv, w: 2 }); const P = [[40, 80], [84, 96], [62, 128], [150, 76], [196, 100], [170, 132], [260, 84], [310, 96], [286, 134], [100, 176], [212, 180], [320, 178]]; for (let i = 0; i < 12; i++) { const x = s.l ? 72 + (i % 4) * 72 : P[i][0], y = s.l ? 78 + Math.floor(i / 4) * 50 : P[i][1]; g += R(x - 15, y + 4, 30, 14, '#C98A3C', { s: nv, w: 1.5, r: 2 }) + C(x, y - 5, 9, t == 3 ? '#8A94AB' : [lr, az, vd, rx][i % 4], nv, 1.5); } if (s.h) g += C(30, 26, 17, '#fff', nv, 2.5) + Ln(30, 26, 30, 14, nv, 2.5) + Ln(30, 26, 38, 30, nv, 2.5); if (s.n) g += R(268, 6, 84, 42, '#fff', { s: vm, w: 2 }) + T(310, 22, '1º ... 12º', { fs: 12, c: vm }) + T(310, 40, 'abaixo da média', { fs: 9.5 }); return { f: [360, 210, g], n: ['Barulho, conversa, descoberta e bagunça. Quem controla? Difícil dizer.', 'Um detalhe só, e a sala já se comporta de outro jeito.', 'Duas engrenagens encaixadas. Ninguém gritou nenhuma ordem.', 'Cada um no seu lugar, na sua hora, na sua nota. <b>Ninguém precisou gritar.</b>'][t] + (s.l ? ' Do quadro, vê-se cada um num golpe de olhos.' : '') + (t == 3 ? '<br>Pergunta difícil: o que disso ajuda a <b>aprender</b>, e o que só ajuda a <b>mandar</b>?' : '') }; });
};
// M3
FW.torre = function (el) {
  cena(el, [{ id: 'j', r: 'As janelas da torre', op: ['claras', 'com persianas'] }, { id: 'g', r: 'O guarda', op: ['está lá', 'foi almoçar'] }], s => { const N = 14, bem = s.j == 1 || s.g == 0; let g = R(0, 0, 360, 230, '#E9EDF6', { r: 8 }) + C(180, 115, 106, '#fff', nv, 2.5); for (let i = 0; i < N; i++) { const a = i / N * 6.283, c = Math.cos(a), n = Math.sin(a), b = a + 3.1416 / N; g += Ln(180 + 66 * c, 115 + 66 * n, 180 + 106 * c, 115 + 106 * n, nv, 2); const x = 180 + 87 * Math.cos(b), y = 115 + 87 * Math.sin(b); g += C(x, y, 9, bem ? '#8A94AB' : [lr, vd, rx][i % 3], nv, 1.5) + (bem ? Ln(x - 4, y + 3, x + 4, y + 3, '#fff', 1.6) : `<path d="M${(x - 4).toFixed(1)} ${(y + 1).toFixed(1)} q4 5 8 0" stroke="#fff" stroke-width="1.8" fill="none"/>`); } g += C(180, 115, 66, 'none', nv, 2) + C(180, 115, 27, s.j ? '#4B5570' : '#CFE3F5', nv, 3); g += s.j ? [-12, -4, 4, 12].map(d => Ln(180 - Math.sqrt(27 * 27 - d * d) + 4, 115 + d, 180 + Math.sqrt(27 * 27 - d * d) - 4, 115 + d, '#9AA6C4', 2.5)).join('') : s.g ? '' : C(180, 108, 8, vm, nv, 1.5) + `<path d="M168 130 q0 -13 12 -13 q12 0 12 13z" fill="${vm}" stroke="${nv}" stroke-width="1.5"/>`; return { f: [360, 230, g], n: s.j == 0 ? (s.g ? 'Torre vazia, à vista de todos. Festa nas celas!' : 'O guarda olha, e todos se comportam. Mas ele precisa estar <b>sempre</b> ali.') : s.g ? '<b>A torre está vazia, e todos se comportam.</b> Não dá para saber. O guarda passou a morar na cabeça de cada um.' : 'O guarda está lá. Os presos não veem. Agora, mande-o almoçar.' }; });
};
FW.olhos = function (el) {
  cena(el, [{ id: 'c', r: 'O cartaz sobre a caixinha', op: ['flores', 'olhos'] }], s => { let g = R(0, 0, 360, 200, '#F6F0E2', { r: 8 }) + R(20, 14, 150, 62, '#fff', { s: nv, w: 2.5 }); g += s.c ? [62, 128].map(x => `<path d="M${x - 26} 45 q26 -28 52 0 q-26 28 -52 0z" fill="#fff" stroke="${nv}" stroke-width="3"/>` + C(x, 45, 11, '#6B4A2B', nv, 2) + C(x, 45, 4, '#000')).join('') : [55, 95, 135].map((x, i) => [0, 1, 2, 3, 4].map(k => C(x + 10 * Math.cos(k * 1.257), 42 + 10 * Math.sin(k * 1.257), 7, ['#F4A7B9', '#F7C948', '#B79CF0'][i])).join('') + C(x, 42, 5, ma) + Ln(x, 57, x, 72, vd, 3)).join(''); g += R(50, 120, 90, 60, '#C98A3C', { s: nv, w: 2.5, r: 4 }) + R(78, 128, 34, 6, nv) + T(95, 162, 'café', { fs: 14, c: '#fff' }) + Ln(210, 180, 346, 180, nv, 2); const h = [50, 138]; [0, 1].forEach(i => g += R(222 + i * 64, 180 - h[i], 48, h[i], i == s.c ? lr : '#D8CFBC', { r: 4 }) + T(246 + i * 64, 196, ['flores', 'olhos'][i], { fs: 12 })); g += T(310, 34, '2,76 vezes', { fs: 12.5, c: s.c ? lr : '#A79F8C' }); return { f: [360, 200, g], n: s.c ? 'Em semanas de olhos, pagaram em média <b>2,76 vezes</b> mais pelo café. Era só papel!' : 'Ninguém confere quem pagou. Em semanas de flores, a caixinha recebe pouco.' + '<br><small>O teste foi pequeno, e outros grupos nem sempre acharam o mesmo.</small>' }; });
};
// M4
FW.rede = function (el) {
  const N = [['prefeita', 180, 30], ['médica', 62, 74], ['chefe', 298, 74], ['aluna', 62, 156], ['professor', 180, 112], ['operário', 298, 156], ['mãe', 180, 196]], E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 6], [4, 3], [2, 5], [5, 6], [6, 3], [4, 5]], X = ['Manda na cidade. E obedece à médica, à lei e a quem vota.', 'Decide quem está doente. Precisa que confiem nela, e é avaliada pela prefeita.', 'Manda no operário. E treme se todos os operários pararem.', 'Obedece a quase todos. Mas uma turma inteira em silêncio derruba uma aula.', 'Dá notas. Também é avaliado, e corrigido pela aluna de vez em quando.', 'Cumpre ordens na fábrica e dá ordens em casa. Repare!', 'Educa, cuida, vigia. E a filha lhe ensina a mexer no celular.'];
  cena(el, [{ id: 'q', r: 'Quem você olha', op: N.map(x => x[0]) }], s => { let g = R(0, 0, 360, 226, '#EEF1F8', { r: 8 }); E.forEach(e => { const on = e.includes(s.q); g += Ln(N[e[0]][1], N[e[0]][2], N[e[1]][1], N[e[1]][2], on ? lr : '#BFC8DC', on ? 5 : 2); }); N.forEach((n, i) => { const v = E.some(e => e.includes(s.q) && e.includes(i)) && i != s.q; g += R(n[1] - 42, n[2] - 15, 84, 30, i == s.q ? nv : v ? '#FFE3B8' : '#fff', { s: nv, w: 2, r: 15 }) + T(n[1], n[2] + 5, n[0], { fs: 13, c: i == s.q ? '#fff' : nv }); }); return { f: [360, 226, g], n: `<b>${N[s.q][0][0].toUpperCase() + N[s.q][0].slice(1)}.</b> ${X[s.q]}` }; });
};
// M5
FW.foto = function (el) {
  cena(el, [{ id: 'a', r: 'o ano', a: 0, b: 3, v: 0, fmt: v => ['antes', 'prisão', 'depois', 'livro'][v] }], s => { const q = [1, 1, .18, 0][s.a]; let g = R(0, 0, 360, 190, '#C9C2B2', { r: 8 }) + R(22, 14, 316, 156, '#E7E1D2', { s: '#fff', w: 9 }) + `<path d="M26 104 h308 v62 h-308z" fill="#A9B3B0"/><path d="M26 118 q30 -5 60 0 t60 0 t60 0 t60 0 t68 0 M26 140 q30 -5 60 0 t60 0 t60 0 t60 0 t68 0" stroke="#C7CFCB" stroke-width="2.5" fill="none"/>` + R(26, 146, 230, 20, '#8D867A'); const p = (x, c, h) => `<path d="M${x - 19} 148 q0 -60 19 -62 q19 2 19 62z" fill="${c}" stroke="#3B3A38" stroke-width="2"/>` + C(x, 72, 13, '#D8CDB8', '#3B3A38', 2) + `<path d="M${x - 16} 66 h32 q-2 -${h} -16 -${h} q-14 0 -16 ${h}z" fill="${c}"/>`; g += p(80, '#6E6A62', 10) + p(136, '#54514B', 14) + `<g opacity="${q}">${p(198, '#7B766C', 12)}</g>`; if (s.a == 1) g += `<path d="M176 54 l44 96 M220 54 l-44 96" stroke="${vm}" stroke-width="4"/>`; return { f: [360, 190, g], n: ['Três homens à beira de um canal. O da direita chefia a polícia política. É temido por todos.', 'Ele cai em desgraça e é preso. Quem vigiava passou a ser vigiado.', 'No laboratório, um pincel paciente pinta <b>água</b> por cima dele.', 'A foto sai no livro. Quem guarda a antiga corre perigo. Ele <b>nunca esteve</b> ali.'][s.a] + '<br><small>Desenho inspirado em fotos verdadeiras do tempo de Stálin.</small>' }; });
};
FW.papel = function (el) {
  const D = ['com país', 'refugiado aceito', 'sem pátria'], Q = ['Fui roubado', 'Quero trabalhar', 'Quero casar', 'Quero voltar'], X = [['Vá à delegacia. Há um consulado também.', 'Mostre a carteira. Pode começar.', 'Traga a certidão.', 'O seu país é obrigado a recebê-lo.'], ['Registre a queixa. A lei daqui protege você.', 'Com esta autorização, sim.', 'Há um caminho para quem não tem a certidão.', 'Não pode ser mandado de volta ao perigo.'], ['Queixa em nome de quem? O senhor não existe aqui.', 'Sem documento, não. Trabalhe escondido, por metade.', 'Falta a certidão. Que certidão?', 'Voltar para onde? Nenhum país responde.']];
  folha(el, [{ id: 'd', r: 'Quem está na fila', op: D }, { id: 'q', r: 'O pedido', op: Q }], s => { const c = [vd, ma, vm][s.d]; const g = R(0, 0, 360, 150, '#E9EDF6', { r: 8 }) + R(196, 62, 164, 88, '#C98A3C', { s: nv, w: 2.5 }) + R(206, 16, 144, 28, '#fff', { s: nv, w: 2, r: 4 }) + T(278, 35, 'ATENDIMENTO', { fs: 13 }) + C(286, 56, 9, '#F0CFA6', nv, 2) + gente(90, 142, c, 2.4) + (s.d < 2 ? R(118, 78, 34, 44, s.d ? '#CFE3F5' : '#1F6B45', { s: nv, w: 2, r: 3 }) + C(135, 96, 7, 'none', s.d ? nv : '#F7C948', 2) : R(118, 78, 34, 44, 'none', { s: vm, w: 2.5, r: 3 }) + T(135, 107, '?', { fs: 20, c: vm })); return `<div class="fig">${SVG(360, 150, g)}</div>` + quadro('O guichê responde', '“' + X[s.d][s.q] + '”', c) + quadro('Repare', s.d == 2 ? 'Ninguém negou que ele é <b>humano</b>. Só não havia quem respondesse por ele. Falta-lhe o direito a ter direitos.' : 'Alguém, em algum lugar, tem o <b>dever</b> de ouvi-lo. Troque para “sem pátria”.', '#66708A'); });
};
// M6
FW.fatias = function (el) {
  const F = ['faz a lista', 'carimba', 'marca o trem', 'abre a porta', 'conduz', 'guarda a chave', 'anota os nomes', 'limpa a sala'];
  cena(el, [{ id: 'n', r: 'mãos', a: 1, b: 8, v: 1 }], s => { let g = R(0, 0, 360, 190, '#ECEAF3', { r: 8 }) + T(180, 22, 'um crime grande, em fatias', { fs: 13, c: '#66708A' }); for (let i = 0; i < s.n; i++) { const a = i / s.n * 6.2832 - 1.571, b = (i + 1) / s.n * 6.2832 - 1.571, m = (a + b) / 2, x = 180, y = 108; g += s.n == 1 ? C(x, y, 52, vm, '#fff', 3) : `<path d="M${x} ${y} L${(x + 52 * Math.cos(a)).toFixed(1)} ${(y + 52 * Math.sin(a)).toFixed(1)} A52 52 0 ${b - a > 3.15 ? 1 : 0} 1 ${(x + 52 * Math.cos(b)).toFixed(1)} ${(y + 52 * Math.sin(b)).toFixed(1)}z" fill="${vm}" stroke="#fff" stroke-width="3"/>`; const X = x + 112 * Math.cos(m), Y = y + 68 * Math.sin(m) + 4; if (s.n > 1) g += T(Math.min(304, Math.max(56, X)), Y, F[i], { fs: 11.5 }); } return { f: [360, 190, g], n: s.n == 1 ? 'Um só faz tudo. Todos dizem: que monstro!' : s.n < 5 ? `${s.n} pessoas, ${s.n} tarefas pequenas. Cada uma diz: “eu só fiz a minha parte”.` : `${s.n} pessoas educadas, pontuais, com família. Ninguém fez “o crime”. E o crime está <b>do mesmo tamanho</b>.` }; });
};
// M7
FW.conjunto = function (el) {
  cena(el, [{ id: 'p', r: 'pessoas juntas', a: 0, b: 40, v: 4 }, { id: 'w', r: 'armas do governo', a: 0, b: 5, v: 2 }], s => { let g = R(0, 0, 360, 200, '#E8F0E4', { r: 8 }) + R(250, 40, 100, 120, '#C9CFDB', { s: nv, w: 3 }) + `<polygon points="242,40 300,8 358,40" fill="#9AA6C4" stroke="${nv}" stroke-width="3"/>` + [0, 1, 2].map(i => R(264 + i * 28, 60, 14, 78, '#fff', { s: nv, w: 1.5 })).join(''); for (let i = 0; i < s.w; i++) g += `<g transform="translate(236 ${58 + i * 26})">${R(-26, 0, 26, 12, '#4B5570', { r: 3 })}${Ln(-26, 4, -40, 2, '#4B5570', 4)}${C(-20, 14, 4, nv)}${C(-7, 14, 4, nv)}</g>`; for (let i = 0; i < s.p; i++) g += gente(16 + (i % 10) * 17, 62 + Math.floor(i / 10) * 42, [lr, az, vd, rx][i % 4], .95); const P = s.p >= 25, V = s.w >= 3; return { f: [360, 200, g], n: !P && !V ? 'Pouca gente reunida, poucas armas. Nada se move por enquanto.' : !P && V ? 'Praça vazia, tanques na porta. Obedecem por medo. Há <b>violência</b>, e o poder é fraco: ninguém o apoia.' : P && !V ? '<b>Poder</b>: muita gente agindo junto, sem um tiro. O palácio parece menor, não?' : 'Os dois lados frente a frente. A violência pode <b>esvaziar</b> a praça. Não pode fazer com que as pessoas apoiem quem atirou.' }; });
};
// M8
FW.perfil = function (el) {
  const P = [['onde você dorme', 'O bairro, e quando viaja.'], ['com quem fala à meia-noite', 'Quem importa para você.'], ['o que procurou', 'O que o preocupa esta semana.'], ['o quanto parou num vídeo', 'O que você não contaria.'], ['quantas vezes abriu', 'Se está ansioso.'], ['o que comprou', 'Quanto pode gastar.'], ['o seu rosto', 'Que é você, em qualquer câmera.']];
  cena(el, [{ id: 'n', r: 'permissões', a: 0, b: 7, v: 0 }], s => { let g = R(0, 0, 360, 206, '#EEF1F8', { r: 8 }) + R(12, 10, 92, 186, '#1D2440', { r: 14 }) + R(19, 24, 78, 156, '#fff', { r: 4 }); for (let i = 0; i < 7; i++) g += R(24, 30 + i * 21, 68, 16, i < s.n ? vd : '#E3E7F0', { r: 8 }) + C(i < s.n ? 84 : 32, 38 + i * 21, 6, '#fff', nv, 1); for (let i = 0; i < s.n; i++) g += T(116, 42 + i * 21, P[i][0], { fs: 12.5, a: 'start' }); if (!s.n) g += T(230, 100, 'não sei nada', { fs: 15, c: '#8A94AB' }) + T(230, 122, 'de você', { fs: 15, c: '#8A94AB' }); return { f: [360, 206, g], n: s.n == 0 ? 'Aceite a primeira permissão. É só uma, para o aplicativo “funcionar melhor”.' : `<b>O que se pode deduzir:</b> ${P[s.n - 1][1]} ` + (s.n < 4 ? 'Sozinho, parece pouco.' : s.n < 7 ? 'Juntas, as peças começam a formar um retrato.' : 'O retrato está pronto. Bentham precisava de uma torre. Você a carrega no bolso, e <b>paga</b> por ela.') }; });
};
FW.pausa = function (el) {
  const M = ['“Compartilhe antes que apaguem!”', '“Todo mundo já sabe quem foi. Olhe a foto.”', '“É a norma da empresa: não informe o cliente.”'], A = [['repassar', 'perguntar', 'agir com outros']], X = [['Repassou em dois segundos. Quem tem pressa que você não pense?', 'De onde veio? Quem ganha com a minha raiva?', 'Avisar o grupo: “alguém achou a fonte?”']
    , ['E se a foto for de outra pessoa? Já houve gente agredida por engano.', 'Eu aceitaria isto se o rosto fosse o meu?', 'Pedir ao grupo que apague e procurar a família ou a polícia.'], ['“Só cumpri a norma.” Você já leu essa frase no módulo 6.', 'Posso viver comigo depois de esconder isto?', 'Falar com os colegas: um reclama; vinte mudam a norma.']];
  folha(el, [{ id: 'm', r: 'Chegou no celular', op: ['o vídeo', 'a acusação', 'a ordem'] }, { id: 'a', r: 'O que você faz', op: A[0] }], s => `<div class="fig" style="padding:16px 12px;text-align:center"><div class="dq" style="margin:0">${M[s.m]}</div></div>` + quadro(['Dois segundos', 'Dez segundos', 'Dez minutos'][s.a], X[s.m][s.a], [vm, az, vd][s.a]) + quadro('Quem falaria assim?', ['Arendt chamaria isto de ausência de pensamento.', 'Pensar, para Arendt: a conversa silenciosa comigo mesmo.', 'Para Arendt, o poder nasce quando pessoas agem juntas.'][s.a], '#66708A'));
};
