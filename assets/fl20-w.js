// FL20 · Liberdade e Existencialismo: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414', rx = '#7A5AA8';
const VIDA = [
  ['Uma cidade por mês! Assim que enjoo, faço a mala.', 0, 'Foge do tédio.'],
  ['Prometi à minha irmã, e vou. Não é questão de vontade.', 1, 'A palavra dada.'],
  ['Ninguém vai entender o que Deus me pede. Vou mesmo assim.', 2, 'Sozinho diante de Deus.'],
  ['O começo do namoro é a melhor parte; depois, perde a graça.', 0, 'Só o interessante.'],
  ['Escolhi esta profissão, e respondo por ela também nos dias ruins.', 1, 'Compromisso assumido.'],
  ['Não tenho prova nenhuma. Tenho fé, e tremo.', 2, 'Fé com angústia.'],
  ['Se a festa ficar chata, vamos para outra.', 0, 'Novidade contra o tédio.'],
  ['Casar é repetir o sim todos os dias.', 1, 'Fidelidade que se renova.'],
  ['Abri mão do que mais amava, e não sei explicar por quê.', 2, 'Como Abraão no monte.'],
  ['A vida é um cardápio: quero provar de tudo.', 0, 'Provar sem ficar.']];
const FATO = [
  ['Sou tímido, não há o que fazer.', 2, 'Trata um jeito como destino.'],
  ['Tenho um metro e sessenta.', 0, 'Mede-se.'],
  ['No ano que vem, vou me inscrever no coral.', 1, 'Lança-se adiante.'],
  ['Reprovei no ano passado.', 0, 'Aconteceu; não se desfaz.'],
  ['Gente da minha família não termina o que começa.', 2, 'Esconde-se atrás do sobrenome.'],
  ['Quero ser o tipo de amigo com quem se pode contar.', 1, 'Escolhe quem vai se tornar.'],
  ['Meu avô veio do Ceará.', 0, 'Origem.'],
  ['Nasci sem dom para línguas.', 2, 'Quantas horas estudou?'],
  ['Vou ligar para ela hoje e pedir desculpas.', 1, 'Decisão com data.'],
  ['Brigo mesmo: é o meu sangue quente.', 2, 'O sangue levou a culpa.']];
const MAFE = [
  ['Sou explosivo. Quem quiser que me aguente.', 0, '“Sou” como a pedra é dura.'],
  ['Aquele que mentiu não era eu.', 1, 'Era, sim.'],
  ['Menti, tive medo, e hoje vou contar a verdade.', 2, 'Fato assumido, escolha nova.'],
  ['Funcionário não pensa: cumpre.', 0, 'Vira peça da máquina.'],
  ['O que passou não conta. Nunca devi nada a ninguém.', 1, 'Apaga o fato.'],
  ['Cresci com medo de água. Estou aprendendo a nadar.', 2, 'As duas metades juntas.'],
  ['Homem é assim mesmo.', 0, 'Uma natureza conveniente.'],
  ['Eu, bater no portão dela às duas da manhã? Deve ter sido outra pessoa.', 1, 'Nega o que fez.'],
  ['Errei a conta e a refiz.', 2, 'Simples e honesto.'],
  ['Nasci para mandar.', 0, 'Uma essência sob medida.']];
const OLHR = [
  ['Olhou para mim e só viu o uniforme.', 1, 'A pessoa sumiu atrás da função.'],
  ['Eu cantava no banho. Riram do lado de fora, e emudeci.', 0, 'Os passos no corredor.'],
  ['Ela me ouviu até o fim e disse: “não concordo, e gostei de saber”.', 2, 'Duas pessoas inteiras.'],
  ['“Mesa quatro quer a conta.”', 1, 'Gente virou número de mesa.'],
  ['Só percebi que falava alto quando todos se viraram.', 0, 'Descobriu-se nos olhos alheios.'],
  ['Meu avô me contou os erros dele, e eu, os meus.', 2, 'Confiança dos dois lados.'],
  ['Chamam-no de “o repetente”. Ninguém sabe o nome.', 1, 'Rótulo no lugar do nome.'],
  ['Vi a minha foto no telefone dela e estranhei: eu sou assim?', 0, 'A cara que os outros veem.'],
  ['Brigamos, choramos e rimos, tudo na mesma tarde.', 2, 'Ninguém virou coisa.'],
  ['“Quantos seguidores ele tem? Então, convida.”', 1, 'Usado como vitrine.']];
const TIPO = [
  ['O partido é tudo. Amigos? Só enquanto servirem.', 0, 'A causa engoliu as pessoas.'],
  ['Escola, amor, política: tudo a mesma bobagem.', 1, 'Nada vale, nada se escolhe.'],
  ['Foi emocionante! Quem se machucou? Nem reparei.', 2, 'Ação sem olhar para trás.'],
  ['Só estarei bem quando você também puder escolher.', 3, 'A liberdade alheia faz parte da minha.'],
  ['A empresa mandou. A empresa sabe. A empresa é a minha vida.', 0, 'Esconde-se no crachá.'],
  ['Para que votar? Para que levantar da cama?', 1, 'Desistiu antes de tentar.'],
  ['Conquisto, ganho e parto. O que fica para trás não me interessa.', 2, 'Quer o jogo, e não as pessoas.'],
  ['Ensino para que um dia não precisem de mim.', 3, 'Quer o outro livre.'],
  ['A regra é sagrada, mesmo que ninguém lembre para que serve.', 0, 'Valor pronto, sem pergunta.'],
  ['Aprendi a discordar dela sem querer calá-la.', 3, 'Liberdades lado a lado.']];
const ABSU = [
  ['Não quero pensar nisso. Põe outro vídeo.', 0, 'Vira o rosto.'],
  ['É assim, sempre foi, e ponto.', 1, 'Braços cruzados.'],
  ['Sei que a horta vai pedir água amanhã de novo. Bom dia, horta!', 2, 'Lucidez e gosto.'],
  ['Compro mais uma coisa, e passa.', 0, 'Distração com nota fiscal.'],
  ['Trabalho até morrer; o que se há de fazer?', 1, 'Aceitou o castigo como natural.'],
  ['Não posso acabar com a doença do mundo. Posso cuidar deste aqui.', 2, 'O médico de A peste.'],
  ['Um guru já respondeu tudo; é só repetir.', 0, 'Resposta pronta para calar a pergunta.'],
  ['Perdemos de novo. Nem adianta treinar.', 1, 'Desistiu.'],
  ['Disse não ao chefe, e metade da sala se levantou comigo.', 2, 'Do eu ao nós.'],
  ['Nasci para perder.', 1, 'Resignação com cara de destino.']];
const LIVR = [
  ['Você teria feito igual: genes e criação decidem tudo.', 0, 'Nenhuma margem.'],
  ['Sempre se pode dizer não, até com a faca no pescoço.', 1, 'O não absoluto.'],
  ['Com a rampa, ele escolhe a que hora chega.', 2, 'Mudou a situação, cresceu a margem.'],
  ['Se eu soubesse a posição de cada átomo, saberia o seu voto.', 0, 'Tudo calculável.'],
  ['Ninguém me fez triste: eu me faço triste.', 1, 'Autor de tudo.'],
  ['Estudei à luz de vela. Não desejo isso a ninguém: quero luz para todos.', 2, 'Usou a margem e quer alargá-la.'],
  ['Escolher é só o nome que damos ao que não vimos ser causado.', 0, 'A liberdade como ilusão.'],
  ['Desculpas não existem. Nem uma.', 1, 'Responsabilidade total.'],
  ['Sozinha, eu tinha duas saídas. No sindicato, temos dez.', 2, 'A margem cresce em grupo.'],
  ['A bola rola porque foi chutada; eu também.', 0, 'O dominó.']];
const EXIS = [
  ['Desço a montanha, olho a pedra lá embaixo e vou buscá-la.', 3, 'Lucidez e revolta.'],
  ['Chega uma hora em que é preciso saltar sem ver o outro lado.', 0, 'O salto.'],
  ['Você brinca de ser o que é, para não lembrar que pode mudar.', 1, 'O garçom.'],
  ['Deram-lhe bonecas e depois disseram: “ela nasceu para isso”.', 2, 'Torna-se.'],
  ['Quero-me livre; logo, quero-te livre.', 2, 'A liberdade dos outros.'],
  ['Olhei para o fundo, e o que me assustou fui eu.', 0, 'Vertigem da liberdade.'],
  ['Sem fabricante, não há manual.', 1, 'A existência vem antes.'],
  ['O mundo não responde. Plantemos assim mesmo.', 3, 'O absurdo e o sim.'],
  ['Não me peça conselho: você já sabe a quem pedir.', 1, 'O aluno e a escolha.'],
  ['Contra a peste, faço o meu trabalho.', 3, 'A honestidade do médico.']];

// M1
FW.abismo = function (el) {
  cena(el, [{ id: 'g', r: 'Na beira', op: ['sem grade', 'com grade alta'] }, { id: 'd', r: 'passos até a beira', a: 0, b: 10, v: 10, fmt: v => v }], s => { const x = 212 - s.d * 14, m = s.g ? Math.max(0, 14 - s.d) : (10 - s.d) * 8 + 16, a = s.g ? 12 : (10 - s.d) * 7 + 12; let g = R(0, 0, 360, 200, '#DCEBFA', { r: 8 }) + `<path d="M0 92 h226 l8 30 l-10 26 l12 52 h-236z" fill="#9C7A52" stroke="${nv}" stroke-width="2"/><path d="M360 128 l-34 6 l6 66 h28z" fill="#9C7A52"/>` + R(0, 88, 228, 7, vd) + gente(x, 88, az, 1.8); if (s.g) for (let i = 0; i < 4; i++) g += Ln(206 + i * 6, 88, 206 + i * 6, 44, nv, 3); if (s.g) g += Ln(204, 46, 226, 46, nv, 4); const b = (y, r, v, c) => T(244, y, r, { a: 'start', fs: 12 }) + R(244, y + 5, 104, 12, '#fff', { r: 4, s: nv }) + R(244, y + 5, Math.min(104, v * 1.04), 12, c, { r: 4 }); g += b(24, 'medo de cair', m, vm) + b(66, 'vertigem', a, rx); return { f: [360, 200, g], n: s.g ? 'Com a grade, o medo quase some. E ainda há um arrepio: “e se eu esticasse a mão?”. Isso não é medo. É saber que você pode.' : s.d > 6 ? 'Longe da beira, a paisagem é bonita e nada está em jogo.' : s.d > 1 ? 'O vento, a pedra solta: o <b>medo</b> tem endereço.' : 'Na beira, nada o segura. O <b>medo</b> é do vento. A <b>angústia</b> é de si: a decisão de recuar é sua.' }; });
};
FW.vidas = function (el) {
  const S = ['chove, e a festa foi cancelada', 'um amigo pede ajuda na mudança', 'está sozinho, em silêncio'], M = [['estético', lr, ['Que tédio! Liga para sete pessoas até achar outra festa.', 'Vai, se houver pizza. Sai quando perder a graça.', 'Silêncio? Põe música, vídeo e jogo, tudo ao mesmo tempo.']], ['ético', az, ['Aproveita para cumprir o que devia desde segunda.', 'Vai. Prometeu ser amigo, e amigo carrega geladeira.', 'Revê a semana: onde falhei? Fica com um pouco de culpa.']], ['religioso', rx, ['Nem nota a chuva. Está às voltas com uma pergunta que não divide com ninguém.', 'Vai, e não conta. Só ele e Deus precisam saber.', 'Era o que esperava. Reza, treme e confia, sem prova nenhuma.']]];
  folha(el, [{ id: 's', r: 'É sábado e...', op: S }, { id: 'm', r: 'Quem está em casa?', op: M.map(x => x[0]) }], s => { const m = M[s.m]; let g = R(0, 0, 360, 150, '#F3EDE0', { r: 8 }) + R(24, 20, 92, 70, ['#8FA3BF', '#CFE3F5', '#26315C'][s.s], { s: nv, w: 3 }) + Ln(70, 20, 70, 90, nv, 3); if (s.s == 0) for (let i = 0; i < 9; i++) g += Ln(34 + (i % 5) * 18, 32 + Math.floor(i / 5) * 26, 30 + (i % 5) * 18, 44 + Math.floor(i / 5) * 26, '#fff', 2); if (s.s == 1) g += R(258, 86, 52, 42, '#D9A25B', { s: nv, w: 2 }) + Ln(258, 100, 310, 100, nv, 1.5); if (s.s == 2) g += C(94, 38, 8, '#FFF3B0'); g += R(0, 130, 360, 20, '#C9B48F') + gente(190, 132, m[1], 2.6) + (s.m == 0 ? T(226, 48, '♪', { fs: 26, c: lr }) : s.m == 1 ? R(216, 60, 24, 30, '#fff', { s: nv, w: 2 }) + Ln(221, 70, 235, 70) + Ln(221, 78, 235, 78) : C(190, 48, 30, 'none', '#E9C46A', 2)); return `<div class="fig">${SVG(360, 150, g)}</div>` + quadro('Modo ' + m[0], m[2][s.s], m[1]) + quadro('E você?', 'Em qual deles passou o último sábado? Ninguém é um só o tempo todo. E nenhum argumento obriga a mudar: é preciso <b>saltar</b>.', '#66708A'); });
};
// M2
FW.ficha = function (el) {
  const F = [['um corta-papel', ['cortar papel', 'o artesão', 'corta bem', 'não corta: defeito'], 'Ficha completa, antes de o objeto existir. A <b>essência</b> veio primeiro.'], ['uma cafeteira', ['fazer café', 'a fábrica', 'café quente', 'vazou: vai para a garantia'], 'Tudo previsto no manual.'], ['um bebê', ['?', 'nenhum projetista', '?', 'não existe “bebê com defeito”'], 'Os pais têm planos. Ele ainda não assinou nenhum.'], ['você', ['você decide, e pode mudar', 'você, com o que lhe deram', 'só no fim se saberia', 'não há modelo'], 'A <b>existência</b> veio primeiro. A ficha é escrita com atos, a lápis.']];
  folha(el, [{ id: 'k', r: 'Sobre a mesa', op: F.map(x => x[0]) }], s => { const f = F[s.k]; let g = R(0, 0, 360, 176, '#F5F0E4', { r: 8 }) + R(134, 12, 214, 152, '#fff', { s: nv, w: 2, r: 4 }) + T(146, 32, 'FICHA TÉCNICA', { a: 'start', fs: 13, c: lr }); ['Para que serve', 'Quem projetou', 'Quando dá certo', 'Quando dá errado'].forEach((r, i) => { g += T(146, 52 + i * 29, r + ':', { a: 'start', fs: 10.5, c: '#66708A' }) + T(146, 66 + i * 29, f[1][i], { a: 'start', fs: 12 }); }); g += [`<path d="M58 28 l14 74 h-14z" fill="#C9D3E3" stroke="${nv}" stroke-width="2"/>` + R(52, 102, 26, 46, ma, { s: nv, w: 2, r: 4 }), R(34, 50, 60, 84, '#5B6B8C', { s: nv, w: 2, r: 6 }) + R(46, 86, 36, 34, '#fff', { s: nv }) + R(48, 100, 32, 18, '#6B4423'), C(64, 72, 22, '#F2C9A0', nv, 2) + C(56, 70, 2.5, nv) + C(72, 70, 2.5, nv) + `<path d="M57 81 q7 6 14 0" fill="none" stroke="${nv}" stroke-width="2"/><path d="M36 146 q4 -46 28 -46 q24 0 28 46z" fill="#BFE0F5" stroke="${nv}" stroke-width="2"/>`, gente(64, 146, az, 3.4)][s.k]; return `<div class="fig">${SVG(360, 176, g)}</div>` + quadro('Repare', f[2], s.k > 1 ? vd : lr); });
};
// M3
FW.garcom = function (el) {
  cena(el, [{ id: 'e', r: 'exagero no gesto', a: 0, b: 10, v: 4 }], s => { const e = s.e, a = e * 3.4, k = Math.min(9, 1 + e); let g = R(0, 0, 360, 200, '#F4E7D3', { r: 8 }) + R(0, 172, 360, 28, '#B08A5A') + R(20, 122, 74, 8, ma) + Ln(57, 130, 57, 174, ma, 6) + C(46, 116, 6, '#fff', nv, 1.5) + C(66, 116, 6, '#fff', nv, 1.5) + `<g transform="rotate(${-a} 206 174)">` + gente(206, 174, nv, 3.2) + `<path d="M193 98 h26 l-4 40 h-18z" fill="#fff" stroke="${nv}" stroke-width="1.5"/>` + Ln(184, 113, 162, 82, nv, 7) + `<ellipse cx="156" cy="76" rx="30" ry="6" fill="#C9D3E3" stroke="${nv}" stroke-width="2"/>`; for (let i = 0; i < k; i++) g += R(134 + (i % 3) * 16, 58 - Math.floor(i / 3) * 14, 11, 12, ['#F7C948', vm, '#6FA8E0'][i % 3], { s: nv, r: 2 }); g += '</g>' + T(290, 36, e < 3 ? '“Bom dia. O que vai ser?”' : e < 7 ? '“Pois não, senhor!”' : '“ÀS SUAS ORDENS!!”', { fs: e < 7 ? 11 : 12 }); return { f: [360, 200, g], n: e < 3 ? 'Faz bem o serviço e sabe que, às oito, tira o avental. Trabalha <b>como</b> garçom.' : e < 7 ? 'Rápido, atento, um pouco dançado. Capricho ou teatro? De fora, é difícil saber.' : 'Agora ele <b>é</b> garçom, como a mesa é mesa. Assim, não precisa pensar que poderia ir embora.<br>E se for só a graça de um trabalho bem-feito? Sartre não perguntou.' }; });
};
// M4
FW.fechadura = function (el) {
  cena(el, [{ id: 'c', r: 'No corredor', op: ['silêncio', 'passos ao longe', 'alguém o vê', 'era engano: ninguém'] }], s => { let g = R(0, 0, 360, 200, '#3A3357', { r: 8 }) + R(0, 172, 360, 28, '#5A4A78') + R(24, 26, 84, 146, '#8A5A2B', { s: nv, w: 3 }) + C(98, 106, 7, '#FFE58A') + C(98, 106, 3, nv) + `<polygon points="98,106 126,96 126,116" fill="#FFE58A" opacity=".5"/>` + `<g transform="rotate(-24 148 172)">${gente(154, 172, s.c >= 2 ? vm : az, 2.5)}</g>`; if (s.c == 1) g += T(290, 90, 'toc, toc...', { c: '#fff', fs: 16 }) + `<ellipse cx="270" cy="166" rx="9" ry="4" fill="#fff" opacity=".6"/><ellipse cx="298" cy="160" rx="9" ry="4" fill="#fff" opacity=".4"/>`; if (s.c == 2) g += gente(300, 172, lr, 3) + `<polygon points="292,82 170,86 170,150" fill="#FFF3B0" opacity=".3"/>` + T(296, 34, '!', { c: '#fff', fs: 24 }); if (s.c == 3) g += R(284, 130, 34, 42, '#5A4A78') + `<path d="M288 172 q-4 -30 12 -30 q16 0 12 30z" fill="#DDE2EE"/><path d="M289 150 l2 -14 l8 8 z M311 150 l-2 -14 l-8 8z" fill="#DDE2EE"/>` + C(296, 153, 1.8, nv) + C(305, 153, 1.8, nv); return { f: [360, 200, g], n: ['Você nem pensa em si. Só há a cena do outro lado da porta.', 'Um susto. Por um segundo, você se vê de fora: ajoelhado, espiando.', 'Pronto: você é <b>alguém que espia</b>. Não mudou de lugar, e mudou de ser. É a vergonha.', 'Era só o gato. E, no entanto, o rosto continua quente. O olhar do outro já mora em você.'][s.c] }; });
};
FW.sala = function (el) {
  const P = [['Garcin', az, 'Digam que não fui covarde.', 'Pede a Inês, justamente quem não vai dizer. O elogio de Estelle não serve: ela diria qualquer coisa.', 2], ['Estelle', vm, 'Como está o meu batom?', 'Sem espelho, pede que Inês a descreva. Inês brinca: “há uma mancha no seu rosto!”. Era mentira. Como saber?', 2], ['Inês', rx, 'Quero que Estelle olhe para mim.', 'Vê com clareza o jogo dos três e, mesmo assim, está presa nele: Estelle só quer os olhos de Garcin.', 1]];
  folha(el, [{ id: 'p', r: 'Quem pede?', op: P.map(x => x[0]) }, { id: 'o', r: 'A porta', op: ['fechada', 'aberta'] }], s => { const X = [80, 180, 280], p = P[s.p]; let g = R(0, 0, 360, 190, '#6E1F2B', { r: 8 }) + R(0, 158, 360, 32, '#4A1420') + (s.o ? R(316, 60, 34, 98, '#FFF3B0', { s: '#E9C46A', w: 3 }) : R(316, 60, 34, 98, '#3B2A17', { s: '#E9C46A', w: 3 })) + X.map((x, i) => R(x - 38, 116, 76, 42, ['#3F6B4A', '#2F4E86', '#8A6414'][i], { r: 8, s: '#E9C46A' })).join('') + P.map((q, i) => gente(X[i], 146, i == s.p ? '#fff' : q[1] == vm ? '#F29BA8' : '#C9B8E8', 2.1)).join(''); const a = X[s.p], b = X[p[4]]; g += `<path d="M${a} 76 Q${(a + b) / 2} 34 ${b} 74" fill="none" stroke="#FFE58A" stroke-width="4" stroke-dasharray="8 6"/>` + C(b, 74, 6, '#FFE58A') + P.map((q, i) => T(X[i], 176, q[0], { c: '#fff', fs: 13 })).join('') + T(170, 24, '“' + p[2] + '”', { c: '#fff', fs: 14 }); return `<div class="fig">${SVG(360, 190, g)}</div>` + quadro(p[0], p[3], p[1]) + (s.o ? quadro('A porta se abriu', 'Ninguém sai. Lá fora não haveria quem dissesse a frase que cada um espera. O que os prende?', lr) : ''); });
};
// M5
FW.caminho = function (el) {
  const E = [['0', 'manta azul', 'manta rosa'], ['4', 'bola, espada, “corre!”', 'boneca, fogão, “cuidado!”'], ['9', '“que esperto!”', '“que boazinha!”'], ['14', 'volta sozinho às dez', 'volta às sete, com alguém'], ['20', '“e a carreira?”', '“e os filhos?”']], F = [['uma cor qualquer'], ['bola, boneca e quintal'], ['“como você resolveu?”'], ['a mesma hora, o mesmo cuidado'], ['“o que você quer fazer?”']];
  cena(el, [{ id: 'r', r: 'O que recebem', op: ['como em 1949', 'as mesmas coisas'] }, { id: 'i', r: 'idade', a: 0, b: 4, v: 0, fmt: v => E[v][0] }], s => { const k = 1 + s.i * .42, d = s.r ? 0 : s.i * 17; let g = R(0, 0, 360, 200, '#EFF3E6', { r: 8 }) + `<path d="M180 196 Q${180 - d * .3} 130 ${100 - d * .5} 96" fill="none" stroke="#C9B48F" stroke-width="20"/><path d="M180 196 Q${180 + d * .3} 130 ${260 + d * .5} 96" fill="none" stroke="#C9B48F" stroke-width="20"/>`; g += gente(100 - d * .5, 104, s.r ? vd : az, k) + gente(260 + d * .5, 104, s.r ? vd : '#D6568C', k); const cx = (x, t, c) => R(x - 82, 126, 164, 28, '#fff', { r: 6, s: c, w: 2 }) + T(x, 144, t, { fs: 11.5 }); g += s.r ? cx(180, F[s.i][0], vd) : cx(92, E[s.i][1], az) + cx(268, E[s.i][2], '#D6568C'); return { f: [360, 200, g], n: s.r ? (s.i < 4 ? 'Continuam diferentes, como quaisquer duas crianças. Só que a diferença é <b>delas</b>.' : 'Dois caminhos ainda, e ninguém os traçou antes. Seriam iguais? Ninguém sabe: quase nunca se experimentou.') : ['Duas crianças. Quase nenhuma diferença, e já duas cores.', 'Uma treina correr; a outra, cuidar.', 'Um é elogiado pelo que <b>faz</b>; a outra, por não incomodar.', 'A rua é de um só. A outra aprende o medo.', '“Está vendo? É da natureza deles.” Quantos anos levou essa natureza?'][s.i] }; });
};
// M6
FW.sisifo = function (el) {
  const Q = ['“Por que eu?”', '“Tanto faz.”', '“A pedra é minha.”'];
  cena(el, [{ id: 'q', r: 'O que ele pensa', op: Q }, { id: 'p', r: 'caminho', a: 0, b: 20, v: 4, fmt: v => v <= 10 ? 'subida' : 'descida' }], s => { const up = s.p <= 10, u = up ? s.p / 10 : (20 - s.p) / 10, X = v => 50 + 200 * v, Y = v => 176 - 120 * v, x = X(u), y = Y(u); let g = R(0, 0, 360, 200, ['#C9CEDB', '#DDDDDD', '#FFE7C2'][s.q], { r: 8 }) + (s.q == 2 ? C(312, 40, 18, '#F7C948') : '') + `<path d="M0 200 L0 188 L50 178 L250 58 L282 60 L360 180 V200z" fill="#8C7A66" stroke="${nv}" stroke-width="2"/>`; const px = up ? x + 24 : 26, py = up ? y - 26 : 168; g += C(px, py, 19, '#6B6F7B', nv, 2.5) + Ln(px - 8, py - 6, px + 2, py + 4, nv, 1.5) + `<g transform="rotate(${up ? 14 : -4} ${x} ${y})">${gente(x - (up ? 8 : 0), y + 2, ['#4A5878', '#8A8A8A', lr][s.q], 1.9)}</g>`; return { f: [360, 200, g], n: up ? (s.p == 10 ? 'O alto! Um segundo de vista bonita. E a pedra rola.' : ['Cada passo, uma injustiça. A pedra parece mais pesada.', 'O corpo empurra; ele não está lá.', 'Conhece cada veio desta pedra e cada curva do caminho.'][s.q]) : ['Desce amaldiçoando os deuses. Ainda dependem deles as suas horas.', 'Desce sem olhar. Nem triste nem vivo.', 'É a hora da <b>consciência</b>. Ele sabe que recomeça, e vai. “É preciso imaginar Sísifo feliz.”'][s.q] }; });
};
FW.semana = function (el) {
  const A = ['nada', 'alguém ao lado', 'um não: “isto tem de mudar”'], D = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'];
  cena(el, [{ id: 'a', r: 'Você acrescenta', op: A }, { id: 'r', r: 'dias iguais', a: 0, b: 7, v: 6 }], s => { let g = R(0, 0, 360, 150, '#F5F7FC', { r: 8 }); D.forEach((d, i) => { const ig = i < s.r, x = 10 + i * 49; g += R(x, 34, 45, 90, ig ? (s.a == 0 ? '#C9CEDB' : s.a == 1 ? '#FFE0B8' : '#CFEAD6') : '#CFE3F5', { r: 6, s: nv }) + T(x + 22, 26, d, { fs: 12 }) + (ig ? C(x + 22, 106, 9, '#6B6F7B', nv, 1.5) : T(x + 22, 111, '★', { fs: 18, c: lr })) + gente(x + (s.a == 1 && ig ? 14 : 22), 88, az, 1.2) + (s.a == 1 && ig ? gente(x + 32, 88, lr, 1.2) : '') + (s.a == 2 && ig ? R(x + 24, 40, 18, 13, vm, { r: 2 }) + Ln(x + 26, 53, x + 24, 72, nv, 1.5) : ''); }); return { f: [360, 150, g], n: s.r == 0 ? 'Sete dias de novidade. Quantas semanas até a novidade virar rotina?' : s.a == 0 ? 'A pedra de sempre. Aqui aparece o “por quê?” da terça-feira. É um bom começo: quem pergunta acordou.' : s.a == 1 ? 'A mesma louça, o mesmo ônibus, e uma conversa. A tarefa não mudou.' : 'Nem toda pedra vem dos deuses. Um horário injusto foi feito por gente: a <b>revolta</b> pergunta com quem mudar isso.' }; });
};
// M7
FW.situacao = function (el) {
  cena(el, [{ id: 'p', r: 'portas abertas (situação)', a: 0, b: 6, v: 2 }, { id: 'f', r: 'atitude', a: 0, b: 6, v: 4 }, { id: 'j', bt: 'Abrir uma porta juntos', on: s => { if (s.p < 6) s.poe('p', s.p + 1); } }], s => { const al = s.f == 0 ? 0 : Math.min(6, Math.round(s.p * s.f / 6 + (s.f >= 4 ? .6 : 0))); let g = R(0, 0, 360, 170, '#EAF0F8', { r: 8 }) + R(0, 138, 360, 32, '#C9B48F'); for (let i = 0; i < 6; i++) { const x = 70 + i * 47, ab = i < s.p; g += R(x, 52, 32, 86, ab ? '#FFF3B0' : '#7A5230', { s: nv, w: 2 }) + (ab ? `<path d="M${x + 32} 52 l10 8 v80 l-10 -2z" fill="#B5793C" stroke="${nv}"/>` : C(x + 25, 96, 3, '#F7C948') + R(x + 9, 80, 14, 11, '#F7C948', { s: nv, r: 2 })); } const px = al ? 86 + (al - 1) * 47 : 34; g += gente(px, 144, s.f ? lr : '#8A94AB', 1.9) + T(180, 28, `chegou até ${al ? 'a porta ' + al : 'lugar nenhum'}`, { fs: 14 }); return { f: [360, 170, g], n: s.p == 0 && s.f >= 4 ? 'Tudo trancado, e ainda um passo. Era disto que <b>Frankl</b> falava. Quem trancou as portas?' : s.f == 0 ? 'Portas abertas não andam por ninguém.' : s.p >= 5 && s.f <= 2 ? 'Muitas portas e pouca vontade. Aqui, “não tive escolha” seria má-fé.' : s.p <= 2 && s.f >= 4 ? 'Muita vontade e pouca saída. “É só querer” seria crueldade. <b>Fanon</b> e <b>Beauvoir</b> iriam às portas.' : 'As duas coisas contam. Compare: um ponto a mais de atitude ou uma porta a mais?' }; });
};
FW.domino = function (el) {
  const P = ['genes', 'família', 'bairro', 'escola', 'ideia lida', 'conversa', 'escolha'];
  cena(el, [{ id: 'm', r: 'Mexer numa peça', op: ['nenhuma', 'tirar “ideia lida”', 'pôr uma conversa mais longa'] }, { id: 'k', r: 'peças caídas', a: 0, b: 7, v: 0 }], s => { const lim = s.m == 1 ? 4 : 7, k = Math.min(s.k, lim); let g = R(0, 0, 360, 170, '#F1ECF7', { r: 8 }) + Ln(8, 120, 352, 120, nv, 4); P.forEach((p, i) => { const x = 22 + i * 47; if (s.m == 1 && i == 4) { g += R(x, 60, 12, 60, 'none', { s: '#B8C0D2', w: 1.5 }); } else g += `<g transform="rotate(${i < k ? 58 : 0} ${x + 12} 120)">` + R(x, 60, s.m == 2 && i == 5 ? 17 : 12, 60, i == 6 ? lr : rx, { r: 3, s: nv, w: 1.5 }) + '</g>'; g += T(x + 10, i % 2 ? 156 : 140, p, { fs: 11, c: i == 6 ? lr : nv }); }); const caiu = k == 7; return { f: [360, 170, g], n: s.k == 0 ? 'Empurre a primeira. Quem a pôs ali? Outra, antes de você nascer.' : s.m == 1 && s.k >= 4 ? 'Sem a ideia que você leu, a fila para aqui, e a escolha seria outra. Um livro é uma causa também.' : caiu ? (s.m == 2 ? 'Caiu de outro jeito: a conversa mudou o rumo. O determinista diz: “e a conversa também tinha causa”. Você responde...' : 'Caiu tudo. Era inevitável? O determinista diz que sim. Repare, porém: “pensar melhor” é uma das peças.') : 'Cada peça derruba a seguinte. Você sente alguma dessas causas quando escolhe?' }; });
};
// M8
FW.geleia = function (el) {
  cena(el, [{ id: 'q', r: 'Você', op: ['não sabe o que quer', 'sabe: quer uva'] }, { id: 'n', r: 'sabores', a: 1, b: 24, v: 6 }], s => { let g = R(0, 0, 360, 170, '#FBF3E6', { r: 8 }); const cs = [vm, '#F7C948', rx, lr, vd, '#D6568C', '#6B4423', az]; for (let i = 0; i < s.n; i++) { const x = 100 + (i % 8) * 31, y = 18 + Math.floor(i / 8) * 48; g += R(x + 3, y, 18, 6, '#fff', { s: nv }) + R(x, y + 6, 24, 28, i == 2 && s.q ? rx : cs[i % 8], { r: 4, s: s.q && i == 2 ? lr : nv, w: s.q && i == 2 ? 4 : 1.2 }); } g += [0, 1, 2].map(i => Ln(92, 54 + i * 48, 352, 54 + i * 48, ma, 4)).join('') + gente(48, 160, az, 2.6) + (s.q ? '' : s.n > 12 ? T(48, 68, '???', { fs: 18, c: vm }) : s.n > 4 ? T(48, 68, '?', { fs: 18, c: lr }) : ''); return { f: [360, 170, g], n: s.q ? (s.n < 3 ? 'Não tem uva! Aqui, <b>mais</b> opções ajudariam.' : 'Achou a sua e foi embora. A prateleira cheia não o atrapalhou.') : s.n == 1 ? 'Um sabor: sem dúvida e sem escolha.' : s.n <= 8 ? 'Dá para provar, comparar e decidir. No estudo famoso, foi aqui que mais se comprou.' : 'Muitos rótulos, e o receio de perder o melhor. Uns desistem, outros se divertem: na média de muitos estudos, o efeito quase some.' }; });
};
FW.perfil = function (el) {
  const M = ['tocar no que ele sugere', 'procurar algo novo às vezes', 'apagar o histórico'], N = ['futebol', 'futebol', 'futebol', 'humor', 'música', 'ciência', 'culinária', 'dança'];
  cena(el, [{ id: 'm', r: 'Como você escolhe', op: M }, { id: 'v', r: 'vídeos vistos', a: 0, b: 30, v: 0 }], s => { const f = s.v / 30, w = s.m == 2 ? [1, 1, 1, 1, 1, 1] : s.m == 0 ? [1 + 14 * f, 1 - .8 * f, 1 - .7 * f, 1 - .9 * f, 1 - .9 * f, 1 - .9 * f] : [1 + 3 * f, 1, 1 + f, 1 + 1.4 * f, 1, 1 + .6 * f], L = ['futebol', 'humor', 'música', 'ciência', 'culinária', 'dança'], S = w.reduce((a, b) => a + b, 0), cs = [vd, lr, rx, az, vm, '#D6568C']; let g = R(0, 0, 360, 176, '#F5F7FC', { r: 8 }); L.forEach((l, i) => { const p = w[i] / S * 100; g += T(12, 26 + i * 26, l, { a: 'start', fs: 12 }) + R(88, 14 + i * 26, 216, 16, '#fff', { r: 4, s: nv }) + R(88, 14 + i * 26, 2.16 * p, 16, cs[i], { r: 4 }) + T(350, 26 + i * 26, Math.round(p) + '%', { a: 'end', fs: 12 }); }); return { f: [360, 176, g], n: (s.m == 0 ? (s.v < 5 ? 'Você viu um gol. Ele anotou.' : s.v < 18 ? 'Mais gols. Ainda é gosto ou já é costume?' : 'Você agora “é do futebol”. O seu passado virou o seu futuro, e ninguém o obrigou.') : s.m == 1 ? 'Os gostos crescem para lados que ele não previa. Dá um pouco de trabalho.' : 'Volta tudo ao começo. Ele esqueceu você. E você, sabe do que gosta sem que lhe mostrem?') + '<br><small>Modelo inventado, para mostrar a ideia.</small>' }; });
};
