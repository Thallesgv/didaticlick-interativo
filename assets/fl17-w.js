// FL17 · Iluminismo e liberdade: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414';
const LUZE = [
  ['Vale, porque está no livro antigo do mestre.', 0, 'O peso vem do mestre.'],
  ['Desde o tempo do meu bisavô, planta-se na lua cheia.', 1, 'É antigo. Funciona?'],
  ['Pesamos as duas colheitas, e a segunda deu mais.', 2, 'Quem quiser pesa de novo.'],
  ['O campeão usa esta marca de tênis.', 0, 'O pé é dele.'],
  ['Todo mundo aqui casa antes dos vinte.', 1, 'Hábito do lugar.'],
  ['Troquei só a lâmpada, e a luz voltou: era ela.', 2, 'Mudou uma coisa e observou.'],
  ['Papai disse, está dito.', 0, 'Confiança, e não prova.'],
  ['Nesta rua, sempre se varreu para a esquerda.', 1, 'Pergunte por quê.'],
  ['Em cem lançamentos, a moeda deu 52 caras.', 2, 'Conte você também.'],
  ['O manual do rei proíbe.', 0, 'Quem escreveu, manda.']];
const GALH = [
  ['Escreveu um poema sobre a chuva.', 2, 'Criou.'],
  ['Anotou o dia em que a ponte caiu.', 0, 'Guardou o que houve.'],
  ['Provou por que a ponte caiu.', 1, 'Explicou.'],
  ['Compôs uma sinfonia.', 2, 'Arte.'],
  ['Reuniu cartas de soldados da guerra.', 0, 'História.'],
  ['Demonstrou um teorema.', 1, 'Ciência.'],
  ['Inventou uma cidade com três luas.', 2, 'Só na cabeça, por enquanto.'],
  ['Listou os prefeitos da cidade, um por um.', 0, 'Registro.'],
  ['Discutiu se a mentira pode ser justa.', 1, 'Filosofia é do galho da razão.'],
  ['Pintou o avô mais novo do que era.', 2, 'Mudou o que viu.']];
const PODR = [
  ['O prefeito manda tapar os buracos da rua.', 1, 'Realizou.'],
  ['Os vereadores votam a lei das calçadas.', 0, 'Fizeram a regra.'],
  ['A juíza decide de quem é o terreno.', 2, 'Resolveu um caso.'],
  ['O tribunal anula uma lei contrária à Constituição.', 2, 'Freio do judiciário sobre o legislativo.'],
  ['A presidente nomeia o ministro da Saúde.', 1, 'Governo.'],
  ['Os deputados aprovam o orçamento do ano.', 0, 'Quem gasta não decide sozinho quanto.'],
  ['O governador inaugura uma escola.', 1, 'Aplicou a verba.'],
  ['O júri absolve o acusado.', 2, 'Julgou.'],
  ['O Senado muda a lei de trânsito.', 0, 'Nova regra para todos.'],
  ['Os fiscais da prefeitura multam a obra irregular.', 1, 'Aplicaram a lei.']];
const TOLE = [
  ['Discordo de tudo, e vou ao debate ouvir você.', 1, 'Discorda e respeita.'],
  ['Quem canta outro hino devia ir embora do país.', 0, 'Quer eliminar o diferente.'],
  ['Briguem à vontade, não é comigo.', 2, 'Nem se importa.'],
  ['Rasgaram o livro que contrariava o deles.', 0, 'Calar em vez de responder.'],
  ['Não creio nisso, e ajudei a erguer o templo depois do incêndio.', 1, 'Defendeu o direito do outro.'],
  ['Religião, política... tanto faz, muda de canal.', 2, 'Desinteresse.'],
  ['Se ele pensa assim, não merece emprego.', 0, 'Castigo por ideia.'],
  ['Acho o seu argumento fraco, e aqui vai o porquê.', 1, 'Levar a sério é respeitar.'],
  ['Proibiram o jornal deles? Nem fiquei sabendo.', 2, 'Hoje eles, amanhã você.'],
  ['Votou contra o rival e protestou quando quiseram prendê-lo.', 1, 'Adversário não é inimigo.']];
const SMIT = [
  ['Um corta, outro cola, outro pinta.', 0, 'A oficina de alfinetes.'],
  ['Capricho na coxinha porque quero que você volte.', 1, 'O padeiro mudou de ramo.'],
  ['O que alguém justo, vendo de fora, diria de mim?', 2, 'O juiz de dentro.'],
  ['Ganhei, mas trapaceei. Senti vergonha sozinho.', 2, 'Ninguém viu, e o espectador viu.'],
  ['Na cozinha do restaurante, cada um faz uma etapa.', 0, 'Rápido e repetido.'],
  ['Baixou o preço para tirar fregueses do vizinho.', 1, 'Concorrência.'],
  ['Ele só aperta parafusos, oito horas por dia.', 0, 'E a mente dele?'],
  ['Imaginei a cena com os papéis trocados.', 2, 'Trocar de lugar pela imaginação.'],
  ['Troco o meu queijo, que sobra, pelo seu mel.', 1, 'Bom para os dois.'],
  ['Um filma, outra edita, outro faz a legenda.', 0, 'Alfinetes em vídeo.']];
const UNIV = [
  ['Todos são iguais, menos os do porão.', 1, 'O “menos” estraga o “todos”.'],
  ['Toda pessoa tem direito a um julgamento justo.', 0, 'Sem lista de exceções.'],
  ['Vocês escreveram “todos”. Viemos nos inscrever.', 2, 'A frase usada contra a exclusão.'],
  ['Liberdade para os cidadãos; os da colônia trabalham.', 1, 'Duas medidas.'],
  ['Ninguém será torturado.', 0, 'Vale até para quem odiamos.'],
  ['Se nascemos livres, soltem o meu irmão.', 2, 'Exige a conclusão.'],
  ['O voto é do povo, isto é, dos proprietários.', 1, 'O “isto é” esvaziou a palavra.'],
  ['Cantaram a canção da liberdade diante do exército que vinha tirá-la.', 2, 'Crête-à-Pierrot.'],
  ['Toda criança tem direito à escola.', 0, 'E falta cumprir em muitos lugares.'],
  ['Escola para todos, contanto que não venham os da ocupação.', 1, 'Olhe o “contanto”.']];
const BERL = [
  ['Ninguém me proíbe de viajar; só não tenho dinheiro nem para o ônibus.', 1, 'A porta está aberta, e falta o caminho.'],
  ['Trancaram o portão com ela dentro.', 0, 'Alguém impede.'],
  ['Quero poder envenenar o rio, a fábrica é minha!', 2, 'Dano a muita gente.'],
  ['O governo fechou o jornal.', 0, 'Interferência direta.'],
  ['Decidi parar de jogar, e não consigo.', 1, 'Outra força manda em mim.'],
  ['A lei proíbe mulheres de dirigir.', 0, 'Uma porta trancada por lei.'],
  ['Exijo a liberdade de bater em quem discorda.', 2, 'Aqui a regra do dano entra.'],
  ['Pode ser médica, dizem. Não há escola num raio de cem quilômetros.', 1, 'Permissão sem meios.'],
  ['O pai proibiu a filha adulta de trabalhar.', 0, 'Impedimento.'],
  ['Quero correr a 180 na rua da creche.', 2, 'O risco é dos outros.']];
const ILUM = [
  ['Separem quem faz a lei de quem julga.', 0, 'Poder detém poder.'],
  ['Já errei muito; não vou queimar ninguém por discordar.', 1, 'Tolerância.'],
  ['O açougueiro capricha porque quer vender.', 2, 'Interesse e concorrência.'],
  ['Se só faz mal a ele, avise, mas não o proíba.', 3, 'Regra do dano.'],
  ['Reabram o processo: condenaram um inocente!', 1, 'O caso Calas.'],
  ['Pergunto-me o que diria um observador justo.', 2, 'Espectador imparcial.'],
  ['Deixem falar até quem está errado: a verdade agradece.', 3, 'Sobre a liberdade, II.'],
  ['Um viajante persa acharia isto muito estranho.', 0, 'Cartas persas.'],
  ['Com cada um num gesto, sai muito mais por dia.', 2, 'Alfinetes.'],
  ['Desgosto do avô não é dano.', 3, 'Incomodar não é ferir.']];

// M1
FW.gotas = function (el) {
  cena(el, [{ id: 'q', r: 'Mostrar', op: ['os números crus', 'de cada 100 pessoas'] }, { id: 'd', r: 'Uma dúvida honesta', op: ['nenhuma', 'e se já eram mais saudáveis?'] }], s => { let g = R(0, 0, 360, 200, '#F5F7FC', { r: 8 }) + T(90, 20, 'inoculados', { fs: 13 }) + T(270, 20, 'não inoculados', { fs: 13 }) + Ln(180, 10, 180, 190, '#C3CADB', 1.5); if (s.q) [2, 14].forEach((m, k) => { for (let i = 0; i < 100; i++) g += C(22 + k * 180 + (i % 10) * 15, 38 + Math.floor(i / 10) * 13, 4.6, i < m ? vm : (k ? '#9DB2DE' : '#8CC7A0')); g += T(90 + k * 180, 186, `${m} mortos em 100`, { fs: 13, c: vm }); }); else { g += C(90, 100, 13, '#8CC7A0', nv, 1.5) + C(90, 100, 2, vm) + C(270, 100, 60, '#9DB2DE', nv, 1.5) + C(270, 100, 22.7, vm) + T(90, 186, '6 mortos em 280', { fs: 13, c: vm }) + T(270, 186, '844 mortos em 5.889', { fs: 13, c: vm }); }
    return { f: [360, 200, g], n: s.d ? 'Boa pergunta! Boylston não sorteou os grupos. Se só os fortes aceitaram, parte da vantagem viria daí. Como testar? <b>Sortear</b> quem recebe. Foi preciso muito tempo até que isso virasse regra.' : s.q ? 'Agora os grupos têm o mesmo tamanho: cerca de <b>2</b> contra cerca de <b>14</b>. A cicatriz tinha razão.' : 'Seis contra 844! Mas um grupo é muito maior. Comparar números crus engana: toque em “de cada 100 pessoas”.' }; });
};
// M2
FW.censor = function (el) {
  const L = [['Tratado do pão', 'Ensina a amassar, assar e conferir o peso que o padeiro vende.', 'Os padeiros protestam; as donas de casa compram dez cópias.', 'Era só pão! Agora todos querem saber o que ele escondia.'], ['Do direito dos reis', '“O príncipe recebe o poder dos súditos.”', 'Discutem nos cafés. Ninguém morreu. O ministro perdeu o sono.', 'Imprimem na Holanda e entra escondido em barris de peixe. Custa o triplo e vende o triplo.'], ['Contra a inoculação', 'Um médico diz, sem provas, que ela transforma gente em boi.', 'Outro médico responde com números. Muitos leem os dois; alguns, só o primeiro.', '“Se proibiram, é verdade!”, dizem na feira.'], ['Lista de casas a incendiar', 'Nomes e endereços de protestantes da cidade.', 'Duas casas queimam nessa noite.', 'O impressor é preso. As casas continuam de pé.']]; let i = 0, H = []; const go = () => { const fim = i >= L.length; let g = R(0, 0, 360, 120, '#EFE6D4', { r: 8 }); L.forEach((x, k) => { const c = H[k] == null ? '#C3CADB' : H[k] ? vd : vm; g += R(26 + k * 82, 26, 62, 76, k == i ? '#FFF7E8' : '#E6DAC0', { s: k == i ? lr : nv, w: k == i ? 4 : 1.5, r: 3 }) + Ln(36 + k * 82, 26, 36 + k * 82, 102, nv, 1.5) + (H[k] == null ? T(62 + k * 82, 70, '?', { fs: 22, c }) : T(62 + k * 82, 64, H[k] ? 'SAIU' : 'NÃO', { fs: 13, c })); });
    el.innerHTML = `<div class="fig">${SVG(360, 120, g)}</div>` + (i ? quadro(H[i - 1] ? 'Você liberou' : 'Você proibiu', L[i - 1][H[i - 1] ? 2 : 3], lr) : '') + (fim ? quadro('Fim do expediente', `Você proibiu ${H.filter(x => !x).length} de 4. Os três primeiros são <b>ideias</b>, boas ou ruins; o último é um <b>plano de ataque</b>. A dificuldade do cargo: quem fiscaliza a tesoura do censor?`, az) + '<div class="row"><button type="button" class="alt" id="b_z">De novo</button></div>' : quadro(L[i][0], L[i][1], az) + '<div class="row"><button type="button" class="or" id="b_s">Liberar</button><button type="button" id="b_n">Proibir</button></div>'); if (fim) $('b_z').onclick = () => { i = 0; H = []; go(); }; else { $('b_s').onclick = () => { H.push(1); i++; go(); }; $('b_n').onclick = () => { H.push(0); i++; go(); }; } }; go();
};
FW.verbete = function (el) {
  const V = { 'Pão': ['Farinha, água e fogo. O alimento de quase todos.', ['Moinho', 'Fome', 'Padeiro']], 'Moinho': ['Máquina que mói o grão. Em muitas aldeias, só se pode usar o do senhor, pagando.', ['Senhor', 'Vento', 'Pão']], 'Padeiro': ['Ofício que se aprende em anos. Trabalha enquanto a cidade dorme.', ['Aprendiz', 'Pão']], 'Fome': ['Falta de pão. Às vezes por causa da seca; às vezes, do <b>preço</b>.', ['Imposto', 'Pão']], 'Senhor': ['Dono da terra e do moinho. Por qual direito? Ver...', ['Direito', 'Imposto']], 'Vento': ['Ar em movimento. Não cobra nada de ninguém.', ['Moinho', 'Liberdade']], 'Aprendiz': ['Menino que troca trabalho por um segredo de ofício.', ['Segredo', 'Padeiro']], 'Segredo': ['Saber que alguém guarda para si. Esta obra não gosta dele.', ['Enciclopédia', 'Imposto']], 'Imposto': ['Parte que o rei toma. Os nobres quase não pagam. Por quê? Ver...', ['Rei', 'Direito']], 'Direito': ['O que é devido a alguém por ser gente, e não por ser forte.', ['Liberdade', 'Rei']], 'Rei': ['Chefe do Estado. Recebe o poder... de quem?', ['Povo', 'Palácio']], 'Povo': ['Os que fazem o pão.', ['Pão', 'Liberdade']], 'Palácio': ['Casa muito grande, com muitos espelhos e muito pão.', ['Fome', 'Rei']], 'Liberdade': ['Ver todos os outros.', ['Povo', 'Enciclopédia']], 'Enciclopédia': ['Roda de saberes. Você está dentro de uma.', ['Pão', 'Liberdade']] }; let P = ['Pão']; const go = () => { const a = P[P.length - 1], v = V[a], u = P.slice(-5); let g = R(0, 0, 360, 90, '#EDEFF5', { r: 8 }); u.forEach((x, i) => { const cx = 40 + i * 70; if (i) g += Ln(cx - 60, 44, cx - 12, 44, lr, 3); g += C(cx, 44, 11, i == u.length - 1 ? lr : '#FFF7E8', nv, 2) + T(cx, 76, x, { fs: 10.5 }); });
    el.innerHTML = `<div class="fig">${SVG(360, 90, g)}</div>` + quadro(a.toUpperCase(), v[0], az) + `<p style="margin:8px 0 4px"><b>Ver também</b></p><div class="chips">${v[1].map(x => `<button type="button" data-v="${x}">${x}</button>`).join('')}</div><div class="row" style="margin-top:8px"><button type="button" class="alt" id="b_z">Voltar ao pão</button></div>` + quadro(`${P.length} verbetes lidos`, P.includes('Rei') ? 'Você saiu do <b>pão</b> e chegou ao <b>rei</b>. Era disso que os censores tinham medo.' : 'Continue pulando. Aonde isso vai dar?', P.includes('Rei') ? vd : lr) + '<p style="font-size:12px;color:#66708A">Verbetes inventados, no espírito da obra.</p>'; el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { P.push(b.dataset.v); go(); }); $('b_z').onclick = () => { P = ['Pão']; go(); }; }; go();
};
// M3
FW.poderes = function (el) {
  const N = ['o rei', 'a assembleia', 'os juízes'];
  cena(el, [{ id: 'l', r: 'Quem faz as leis?', op: N, v: 0 }, { id: 'e', r: 'Quem governa?', op: N, v: 0 }, { id: 'j', r: 'Quem julga?', op: N, v: 0 }], s => { const n = new Set([s.l, s.e, s.j]).size, X = [60, 180, 300], col = ['#B0263C', az, nv]; let g = R(0, 0, 360, 180, n == 3 ? '#E3F4E6' : n == 2 ? '#FFF3DC' : '#FBE0DC', { r: 8 }); X.forEach((x, i) => { const p = [['LEI', s.l], ['ESPADA', s.e], ['BALANÇA', s.j]].filter(q => q[1] == i); g += gente(x, 130, p.length ? col[i] : '#C3CADB', 1.4 + p.length * .45) + T(x, 150, N[i], { fs: 12 }) + p.map((q, k) => R(x - 32, 12 + k * 20, 64, 17, '#fff', { r: 5, s: col[i], w: 2 }) + T(x, 24.5 + k * 20, q[0], { fs: 11 })).join(''); }); g += n < 3 && s.l == s.e && s.e == s.j ? Array.from({ length: 6 }, (_, i) => Ln(330 + i * 5, 156, 330 + i * 5, 178, nv, 2)).join('') : ''; g += T(180, 172, ['', 'uma mão só', 'duas mãos', 'três mãos'][n], { fs: 13, c: n == 3 ? vd : vm });
    const t = n == 1 ? `O jornalista criticou ${N[s.l]}. De manhã, nova lei contra críticas. À tarde, preso. À noite, julgado, por... ${N[s.l]}. <b>“Tudo estaria perdido.”</b>` : s.l == s.j ? 'Quem escreveu a lei também a interpreta: “quis dizer exatamente o que me convém”. O jornalista não sabe o que é proibido até ser condenado.' : s.e == s.j ? 'Quem prendeu também julga. Já viu guarda confessar que se enganou?' : s.l == s.e ? 'Quem governa faz as leis sob medida. Resta um juiz independente: é pouco, mas o jornalista ainda respira.' : 'Prenderam o jornalista. O juiz pergunta: “que lei ele violou?” Nenhuma. <b>Solto</b>. No dia seguinte, ele critica os três.'; return { f: [360, 180, g], n: t }; });
};
// M4
FW.calas = function (el) {
  const E = [['O grito na rua', '“Foi o pai!”, berrou alguém na multidão. Não se sabe quem; não viu nada.', 0], ['A religião da família', 'São protestantes. Isso não diz nada sobre o crime, e diz muito sobre a multidão.', 0], ['A mudança de versão', 'Primeiro disseram “assassino”, depois “estava enforcado”. Suspeito! Mas havia um motivo: poupar o filho da vergonha.', 1], ['O outro filho', 'Louis já tinha virado católico, em 1756. E o pai não o matou.', -2], ['A criada', 'Jeanne, católica, estava na casa e defendeu o patrão.', -2], ['A idade', 'O pai tinha mais de 60 anos; o filho, 28. Enforcá-lo sozinho?', -1], ['A tortura', 'Torturado, Calas continuou dizendo que era inocente.', -1]], on = new Set(); let ver = -1; const go = () => { const w = [...on].reduce((a, i) => a + E[i][2], 0), t = Math.max(-1, Math.min(1, w / 5)), dy = t * 24; const g = R(0, 0, 360, 130, '#F5F7FC', { r: 8 }) + Ln(180, 30, 180, 112, nv, 4) + Ln(140, 114, 220, 114, nv, 5) + Ln(90, 36 - dy, 270, 36 + dy, nv, 4) + [[90, -dy, 'inocente', vd], [270, dy, 'culpado', vm]].map(([x, d, n, c]) => Ln(x, 36 + d, x - 22, 66 + d, nv, 1.5) + Ln(x, 36 + d, x + 22, 66 + d, nv, 1.5) + `<path d="M${x - 30} ${66 + d} q30 26 60 0z" fill="${c}" stroke="${nv}" stroke-width="1.5"/>` + T(x, 106 + d * .6, n, { fs: 12, c })).join('');
    el.innerHTML = `<div class="fig">${SVG(360, 130, g)}</div><p style="margin:8px 0 4px"><b>Peças do processo</b></p><div class="chips">${E.map((x, i) => `<button type="button" data-i="${i}" class="${on.has(i) ? 'on' : ''}">${x[0]}</button>`).join('')}</div>` + (ver >= 0 ? quadro(E[ver][0], E[ver][1] + `<br><b>${E[ver][2] > 0 ? 'Pesa um pouco contra ele.' : E[ver][2] < 0 ? 'Pesa a favor dele.' : 'Não pesa nada: barulho não é prova.'}</b>`, lr) : '') + quadro(on.size == E.length ? 'Balança completa' : `${on.size} de ${E.length} peças`, on.size == E.length ? 'O tribunal de Toulouse condenou com isto. Voltaire precisou de três anos para que outros olhassem <b>todas</b> as peças.' : 'Abra todas antes de decidir. Em Toulouse, muita gente parou na primeira.', on.size == E.length ? vd : az) + '<p style="font-size:12px;color:#66708A">Os pesos são uma proposta para discutir.</p>'; el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { ver = +b.dataset.i; on.add(ver); go(); }); }; go();
};
// M5
FW.alfinete = function (el) {
  const O = [[18, 'todos os 18 gestos', 10], [9, '9 gestos', 700], [4, '4 ou 5 gestos', 9000], [2, '1 ou 2 gestos', 48000]];
  cena(el, [{ id: 'k', r: 'Cada pessoa faz...', op: O.map(x => x[1]) }], s => { const o = O[s.k], q = Math.log10(o[2]) / Math.log10(48000), m = [92, 72, 46, 22][s.k]; let g = R(0, 0, 360, 190, '#EFE6D4', { r: 8 }) + R(14, 78, 332, 8, ma); for (let i = 0; i < 10; i++) { const x = 32 + i * 33; g += gente(x, 74, s.k ? [az, vd, lr, '#7A5AA8', vm][Math.floor(i * [0, 2, 4, 9][s.k] / 10) % 5] : az, 1.3); if (s.k > 1 && i < 9) g += Ln(x + 10, 92, x + 23, 92, nv, 2) + Ln(x + 23, 92, x + 18, 88, nv, 2) + Ln(x + 23, 92, x + 18, 96, nv, 2); } const b = (y, r, v, c, t) => T(14, y + 12, r, { a: 'start', fs: 12 }) + R(118, y, 160, 16, '#DDE2EE', { r: 5 }) + R(118, y, 160 * v, 16, c, { r: 5 }) + T(346, y + 12.5, t, { a: 'end', fs: 12 }); g += b(116, 'alfinetes/dia', q, vd, o[2].toLocaleString('pt-BR')) + b(148, 'variedade', m / 100, '#7A5AA8', m > 60 ? 'muita' : m > 30 ? 'média' : 'pouca');
    return { f: [360, 190, g], n: ['Dez artesãos, cada um do arame à caixa. Trabalho variado, e dez alfinetes, se tanto.', 'Metade dos gestos para cada um: já rende bem mais.', 'A fila anda. Cada um conhece só um pedaço.', 'Cerca de <b>48 mil</b> por dia! E alguém passou o dia inteiro fazendo <b>cabecinhas</b>. Smith viu as duas contas.'][s.k] + '<br><small>O primeiro e o último número vêm de Smith; os do meio são ilustrativos.</small>' }; });
};
FW.espectador = function (el) {
  const Q = [['Pediu um livro emprestado e o devolveu molhado', ['“Foi sem querer! Choveu, que culpa tenho eu?”', '“Era o meu preferido! Ele não respeita nada!”', '“Foi acidente. Mesmo assim, quem pega emprestado cuida: peça desculpas e ofereça outro. E você, aceite.”']], ['Furou a fila da cantina', ['“Eu só tinha cinco minutos!”', '“Que folgado! Todos têm pressa!”', '“A pressa era verdadeira. Pedir licença custaria dez segundos. Furar decidiu por todos.”']], ['Leu a mensagem e não respondeu', ['“Estava exausto, ia responder amanhã.”', '“Está me ignorando de propósito.”', '“Um viu descuido, o outro viu desprezo. Nenhum perguntou ao outro.”']]];
  folha(el, [{ id: 'q', r: 'A cena', op: Q.map(x => x[0]) }, { id: 'o', r: 'De onde você olha', op: ['de quem fez', 'de quem sofreu', 'da arquibancada'] }], s => { const g = R(0, 0, 360, 140, '#EAF1FA', { r: 8 }) + R(246, 60, 104, 14, '#C9B48A') + R(260, 46, 90, 14, '#B39C6C') + R(246, 74, 104, 40, '#DCCBA3') + gente(70, 122, az, s.o == 0 ? 2.8 : 1.9) + gente(168, 122, lr, s.o == 1 ? 2.8 : 1.9) + gente(304, 47, vd, s.o == 2 ? 1.45 : 1.1) + T(70, 138, 'fez', { fs: 11 }) + T(168, 138, 'sofreu', { fs: 11 }) + T(300, 132, 'espectador', { fs: 11 }) + (s.o == 2 ? Ln(290, 34, 190, 90, '#8A94AB', 1.5, '4 4') + Ln(290, 34, 92, 84, '#8A94AB', 1.5, '4 4') : ''); return `<div class="fig">${SVG(360, 140, g)}</div>` + quadro(['Quem fez diz', 'Quem sofreu diz', 'O espectador imparcial diz'][s.o], Q[s.q][1][s.o], [az, lr, vd][s.o]) + (s.o == 2 ? quadro('Repare', 'Ele não fica no meio por preguiça: entendeu os <b>dois</b> e depois julgou.', '#66708A') : ''); });
};
// M6
FW.declara = function (el) {
  const P = [['homem rico de Paris', 1, 1, 1, 'A frase foi escrita pensando nele.'], ['homem pobre de Paris', 1, 1, 0, 'Livre perante a lei. Para votar, em 1791, era preciso pagar certo imposto.'], ['mulher de Paris', 1, 0, 0, 'Fez a revolução nas ruas e ficou fora do voto. Em 1791, Olympe de Gouges responde com uma <b>Declaração dos Direitos da Mulher</b>.'], ['escravizado em São Domingos', 0, 0, 0, 'Nada. Nem a palavra chegou até ele por meio dos senhores; chegou apesar deles.'], ['homem negro livre da colônia', 1, 0, 0, 'Livre e discriminado. Só em 1792 a França lhe reconheceu a igualdade política.']], D = ['livre?', 'igual na lei?', 'vota?'];
  folha(el, [{ id: 'p', r: 'Quem lê, em 1789?', op: P.map(x => x[0]) }], s => { const p = P[s.p]; let g = R(0, 0, 360, 150, '#F7EBD0', { r: 8 }) + T(180, 30, '“Os homens nascem e permanecem', { fs: 14 }) + T(180, 50, 'livres e iguais em direitos.”', { fs: 14 }); D.forEach((d, i) => { const x = 66 + i * 114; g += R(x - 50, 72, 100, 62, '#FFFDF5', { r: 8, s: p[i + 1] ? vd : vm, w: 2.5 }) + T(x, 92, d, { fs: 12 }) + T(x, 120, p[i + 1] ? 'sim' : 'não', { fs: 20, c: p[i + 1] ? vd : vm }); }); return `<div class="fig">${SVG(360, 150, g)}</div>` + quadro(p[0][0].toUpperCase() + p[0].slice(1), p[4], p[1] + p[2] + p[3] == 3 ? vd : lr) + quadro('A lupa', 'A frase não diz quem fica de fora. Por isso, cada excluído pôde lê-la e dizer: “<b>sou eu</b>”.', az); });
};
FW.haiti = function (el) {
  const E = [['1789', 'Paris declara direitos. Na colônia, tudo segue igual: chicote e açúcar.', 2], ['agosto de 1791', 'Milhares de escravizados se levantam no norte. Os engenhos queimam.', 30], ['1793', 'Pressionado pela revolta, o comissário francês declara a <b>abolição</b> na colônia. Paris confirma em 1794.', 62], ['1801', 'Toussaint Louverture, que nasceu escravizado, governa a ilha.', 78], ['1802', 'Napoleão manda um exército. Toussaint é preso e levado para uma prisão gelada na França, onde morre.', 40], ['1º de janeiro de 1804', 'O exército francês foi vencido. Dessalines proclama a independência do <b>Haiti</b>.', 100]];
  cena(el, [{ id: 'k', r: 'data', a: 0, b: 5, v: 0, fmt: v => ['1789', '1791', '1793', '1801', '1802', '1804'][v] }], s => { const e = E[s.k], k = s.k; let g = R(0, 0, 360, 170, k == 1 ? '#F3C9A8' : '#CFE6F5', { r: 8 }) + `<path d="M0 130 q90 -50 180 -30 t180 -10 v80 h-360z" fill="#8CC07F"/>`; for (let i = 0; i < 11; i++) g += Ln(18 + i * 20, 160, 18 + i * 20, 126, k == 1 && i % 2 ? '#4A3B2A' : '#4C9A52', 4) + (k == 1 && i % 2 ? `<path d="M${18 + i * 20} 128 q-8 -12 0 -24 q9 12 0 24z" fill="${lr}"/>` : ''); const n = [2, 5, 6, 7, 6, 9][k]; for (let i = 0; i < n; i++) g += gente(30 + i * 23, 164, k == 0 ? '#66708A' : [az, vm][i % 2], 1.5); if (k == 0 || k == 4) g += [0, 1, 2].map(i => gente(262 + i * 20, 164, '#fff', 1.5) + '').join('') + T(284, 118, k ? 'tropas' : 'senhores', { fs: 11 }); if (k == 5) g += Ln(270, 160, 270, 60, ma, 4) + R(272, 60, 56, 17, az) + R(272, 77, 56, 17, vm); g += R(20, 14, 320, 14, '#fff', { r: 5, s: nv }) + R(20, 14, 3.2 * e[2], 14, vd, { r: 5 }) + T(180, 44, 'liberdade conquistada', { fs: 11 }); return { f: [360, 170, g], n: `<b>${e[0]}.</b> ${e[1]}` }; });
};
// M7
FW.milho = function (el) {
  cena(el, [{ id: 'o', r: 'Onde se diz', op: ['num jornal', 'num palanque de praça', 'na porta da casa dele, à noite'] }, { id: 'm', r: 'pessoas furiosas', a: 0, b: 20, v: 0 }], s => { const p = Math.min(100, s.m * [.8, 2.6, 5][s.o]), k = p < 25 ? 0 : p < 60 ? 1 : 2, noite = s.o == 2; let g = R(0, 0, 360, 180, noite ? '#1B2447' : '#DDEBFA', { r: 8 }) + R(0, 150, 360, 30, noite ? '#26402F' : '#9CC98B') + R(266, 82, 70, 68, '#F4D9B0', { s: nv, w: 2 }) + `<polygon points="258,84 301,50 344,84" fill="${vm}" stroke="${nv}" stroke-width="2"/>` + R(292, 116, 18, 34, ma) + R(274, 92, 14, 14, noite ? '#FFD166' : '#fff', { s: nv }); if (s.o == 0) g += R(24, 40, 74, 90, '#fff', { s: nv, w: 2 }) + T(61, 58, 'JORNAL', { fs: 12 }) + [70, 80, 90, 100, 110].map(y => Ln(32, y, 90, y, '#8A94AB', 2)).join(''); else g += gente(s.o == 1 ? 40 : 214, 140, lr, 2) + (s.o == 1 ? R(18, 140, 44, 12, ma) : ''); const x0 = [112, 78, 60][s.o]; for (let i = 0; i < s.m; i++) g += gente(x0 + (i % 10) * 14, 156 + Math.floor(i / 10) * 18, '#8A94AB', .95) + (noite && i % 3 == 0 ? C(x0 + (i % 10) * 14 + 5, 128 + Math.floor(i / 10) * 18, 3.2, lr) : ''); g += R(20, 12, 200, 12, '#fff', { r: 5, s: nv }) + R(20, 12, 2 * p, 12, [vd, lr, vm][k], { r: 5 }) + T(120, 38, 'perigo imediato', { fs: 11, c: noite ? '#fff' : nv });
    return { f: [360, 180, g], n: '<b>“Os vendedores de milho matam os pobres de fome!”</b><br>' + ['É uma opinião, talvez injusta. Responda com outra. Para Mill, deve circular livremente.', 'O clima esquentou. Ainda são palavras, mas já vale pensar em quem ouve e no que farão.', 'Agora a frase funciona como um <b>empurrão</b>: a multidão está pronta, e o alvo, a dois passos. Mill admite punir.'][k] }; });
};
// M8
FW.wiki = function (el) {
  const E = [['palavrão no título', .75, 'Salta aos olhos: um robô ou um leitor corrige logo.'], ['data trocada', .16, 'Só percebe quem conhece ou confere.'], ['apelido inventado e simpático', .035, 'Ninguém desconfia, porque é gostoso. E alguém pode copiá-lo antes.']];
  cena(el, [{ id: 'e', r: 'O erro', op: E.map(x => x[0]) }, { id: 'n', r: 'leitores atentos', a: 1, b: 10, v: 3 }, { id: 'd', r: 'dias', a: 0, b: 30, v: 5 }], s => { const f = d => Math.pow(1 - E[s.e][1], d * s.n / 5) * 100, v = f(s.d); let g = R(0, 0, 360, 170, '#F5F7FC', { r: 8 }) + Ln(44, 140, 344, 140, '#8A94AB', 1.5) + Ln(44, 20, 44, 140, '#8A94AB', 1.5) + T(194, 160, 'dias', { fs: 11, c: '#66708A' }) + T(38, 28, '100%', { a: 'end', fs: 10, c: '#66708A' }) + T(38, 143, '0', { a: 'end', fs: 10, c: '#66708A' }) + Pt(Array.from({ length: 31 }, (_, d) => [44 + d * 10, 140 - f(d) * 1.2]), '#C3CADB', 3); if (s.d) g += Pt(Array.from({ length: s.d + 1 }, (_, d) => [44 + d * 10, 140 - f(d) * 1.2]), v > 50 ? vm : vd, 4); g += C(44 + s.d * 10, 140 - v * 1.2, 6, v > 50 ? vm : vd, nv, 1.5) + T(340, 34, `chance de ainda estar lá: ${Math.round(v)}%`, { a: 'end', fs: 12 }); return { f: [360, 170, g], n: `${E[s.e][2]} ${s.e == 2 && s.d > 14 ? 'Depois que um jornal o copia, o erro ganha uma “fonte”.' : 'Quem conserta? <b>Você também pode.</b>'}<br><small>Curva para pensar; não é medida real.</small>` }; });
};
