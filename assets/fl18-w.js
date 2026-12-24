// FL18 · Hegel e Marx: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414', rx = '#7A5AA8';
const DIAL = [
  ['Não! Tudo o que os meus pais fazem é errado.', 1, 'Nega tudo, e ainda depende deles.'],
  ['Faço assim porque sempre fiz.', 0, 'Nem passou pela pergunta.'],
  ['Discordei do meu avô por anos; hoje uso metade do que ele dizia, do meu jeito.', 2, 'Negou e guardou.'],
  ['Rasguei todos os cadernos antigos: agora sou outro!', 1, 'Só o não.'],
  ['O mundo é como a minha rua.', 0, 'Certeza de quem ainda não saiu.'],
  ['O remix conserva a melodia e muda o sentido.', 2, 'Cancelou, conservou e elevou.'],
  ['Se a maioria gosta, eu detesto.', 1, 'A maioria continua mandando nele.'],
  ['Papai é o homem mais forte do mundo.', 0, 'Primeira ideia, inteira e feliz.'],
  ['Da briga entre os dois projetos nasceu um terceiro, melhor.', 2, 'Os dois estão dentro dele.'],
  ['Regras? Nenhuma! Nunca!', 1, 'O limite aparece no primeiro jogo.']];
const RECO = [
  ['Sem ele, não sei nem onde ficam as panelas.', 0, 'Manda e depende.'],
  ['Esta ponte existe porque eu a ergui.', 1, 'Descobre-se na obra.'],
  ['Você me ensinou, e eu lhe ensinei.', 2, 'Vai e volta.'],
  ['Todos me aplaudem, e nenhum deles me interessa.', 0, 'O aplauso de “ninguém”.'],
  ['Ele dá as ordens; quem conhece a terra sou eu.', 1, 'O saber passou para este lado.'],
  ['Discutimos feio, e nenhum tratou o outro como menos.', 2, 'Respeito dentro da briga.'],
  ['Façam! Não me perguntem como.', 0, 'Porque não sabe responder.'],
  ['Aprendi a consertar tudo o que ele quebra.', 1, 'O trabalho forma.'],
  ['Preciso de você, e você de mim. Podemos dizer isso em voz alta.', 2, 'Dependência reconhecida.'],
  ['Tenho medo, mas as minhas mãos sabem fazer.', 1, 'Medo e trabalho: os dois passos de Hegel.']];
const PROJ = [
  ['Vocês apenas interpretaram o mundo. Agora é preciso mudá-lo.', 2, 'É a última das teses sobre Feuerbach.'],
  ['O homem criou Deus à sua imagem, e não o contrário.', 1, 'Projeção.'],
  ['Cada época é um passo na consciência da liberdade.', 0, 'O espírito na história.'],
  ['Curem a dor, e o remédio ficará na gaveta.', 2, 'A religião como ópio.'],
  ['Tudo de bom que há em nós, pusemos no céu.', 1, 'As qualidades sem limite.'],
  ['O fruto guarda dentro de si a flor que negou.', 0, 'Superação.'],
  ['Perguntem primeiro quem é dono do moinho.', 2, 'A vida material.'],
  ['Ao se ajoelhar, a humanidade se ajoelha diante do próprio retrato.', 1, 'Alienação religiosa.'],
  ['Só sou alguém quando outro alguém me reconhece.', 0, 'O reconhecimento.'],
  ['O jeito de ganhar o pão muda o jeito de pensar.', 2, 'O ser social e a consciência.']];
const PRED = [
  ['O tear mecânico faz em uma hora o que se fazia num dia.', 0, 'Técnica.'],
  ['Um possui a oficina; os outros recebem por semana.', 1, 'Dono e assalariados.'],
  ['O hino diz que trabalhar calado é virtude.', 2, 'Ideias.'],
  ['Inventaram a colheitadeira.', 0, 'Mudou o modo de colher.'],
  ['O camponês entrega metade da colheita ao senhor.', 1, 'Quem trabalha e quem recebe.'],
  ['A lei pune quem junta gravetos.', 2, 'Direito.'],
  ['A internet permite vender para o outro lado do mundo.', 0, 'Força nova.'],
  ['O filme mostra o patrão bondoso e o grevista malvado.', 2, 'Arte com recado.'],
  ['O motorista paga ao aplicativo uma parte de cada corrida.', 1, 'Quem fica com o quê.'],
  ['A escola ensina que sempre foi assim.', 2, 'O andar de cima fala.']];
const VALO = [
  ['Esta cadeira é ótima para as costas.', 0, 'Serve para algo.'],
  ['Troco duas figurinhas comuns por uma brilhante.', 1, 'Quanto se dá.'],
  ['Fiz o meu salário até o meio-dia; o resto do dia foi do dono.', 2, 'Horas excedentes.'],
  ['O guarda-chuva me salvou hoje.', 0, 'Utilidade.'],
  ['Na praia, a mesma água custa o triplo.', 1, 'O uso é igual; a troca, não.'],
  ['Mais uma hora por dia, sem mudar o pagamento.', 2, 'Mais-valia absoluta.'],
  ['A foto não vale nada na feira, e eu não a venderia nunca.', 0, 'Uso, e nenhum preço.'],
  ['O quadro foi leiloado por milhões.', 1, 'Preço.'],
  ['Aceleraram a esteira, e o salário ficou igual.', 2, 'Mais-valia relativa.'],
  ['O dólar subiu, e o pão também.', 1, 'Relação entre preços.']];
const ALIE = [
  ['Aperto o mesmo parafuso oito horas; só acordo quando toca o sinal.', 1, 'O fazer não é dele.'],
  ['Construí o prédio, e o porteiro não me deixa entrar.', 0, 'A obra virou estranha.'],
  ['Aqui, se o colega erra, eu ganho o bônus.', 2, 'O arranjo os fez rivais.'],
  ['Colho uvas que nunca provei.', 0, 'O fruto vai embora.'],
  ['O robô diz cada passo que devo dar no depósito.', 1, 'Nem o caminho é escolha.'],
  ['Ninguém sabe o nome de quem senta ao lado.', 2, 'Juntos e sós.'],
  ['Escrevo textos que outra pessoa assina.', 0, 'O texto tem outro dono.'],
  ['Atendo com sorriso obrigatório, frase por frase do roteiro.', 1, 'Até o rosto foi contratado.'],
  ['Fizeram um ranking, e paramos de nos ajudar.', 2, 'Concorrência imposta.'],
  ['Costuro asas de fantasia e nunca vi o desfile.', 0, 'Separada do que fez.']];
const CAMI = [
  ['Juntos, conseguimos no congresso o décimo terceiro.', 0, 'Mudou a regra, dentro do sistema.'],
  ['As fábricas devem passar para quem trabalha nelas. Todas. Já.', 1, 'Outro sistema.'],
  ['Mexer nisso só vai piorar: deixem como está.', 2, 'Manter.'],
  ['Propomos imposto maior para grandes fortunas.', 0, 'Corrige sem trocar o sistema.'],
  ['Remendo não basta: a casa tem de ser refeita.', 1, 'Rejeita a reforma.'],
  ['Cada um no seu lugar, e haverá paz.', 2, 'Ordem atual.'],
  ['Votem na lei que limita a jornada.', 0, 'Pelo voto e pela lei.'],
  ['Mudar devagar é um jeito de não mudar.', 1, 'Crítica aos reformistas.'],
  ['As tradições sabem mais que os sonhadores.', 2, 'Um argumento conservador clássico.'],
  ['Sindicato forte, contrato melhor.', 0, 'Negociação.']];
const HEMA = [
  ['O céu é o espelho em que o homem se vê sem defeitos.', 1, 'Projeção.'],
  ['Libertem também a voz dos adversários.', 3, 'A liberdade de quem pensa diferente.'],
  ['Atrás desta etiqueta há mãos.', 2, 'Fetichismo.'],
  ['Compreendemos o dia quando ele já terminou.', 0, 'A coruja de Minerva.'],
  ['O senhor venceu e não sabe fazer café.', 0, 'Senhor e escravo.'],
  ['Quanto do seu dia pertence a outro?', 2, 'Mais-valia.'],
  ['Apoio a revolução, e por isso critico os seus chefes.', 3, 'Escrito na prisão, em 1918.'],
  ['A bondade que adoras em Deus é tua.', 1, 'Trazer de volta o que se projetou.'],
  ['A contradição não estraga a vida: é o que a faz andar.', 0, 'Dialética.'],
  ['Quem é dono do quê? Comece por aí.', 2, 'Relações de produção.']];

// M1
FW.botao = function (el) {
  const E = [['A semente', 'Está tudo ali, e nada se vê.'], ['O botão', 'Nega a semente: ela se rompeu. Mas veio dela.'], ['A flor', 'O botão sumiu! A flor o desmente, e só existe porque ele existiu.'], ['O fruto', 'As pétalas caem. O fruto diz: “a flor era só um caminho”.'], ['Nova semente', 'De volta ao começo? Não: era <b>uma</b>, e agora são muitas.']];
  cena(el, [{ id: 'k', r: 'tempo', a: 0, b: 4, v: 0, fmt: v => v + 1 }], s => { const k = s.k; let g = R(0, 0, 360, 200, '#EAF3FB', { r: 8 }) + R(0, 156, 360, 44, '#B08A5A'); if (k) g += Ln(180, 156, 180, 156 - [0, 60, 86, 86, 86][k], vd, 6) + `<path d="M180 132 q-28 -4 -32 -26 q26 0 32 26" fill="${vd}"/>` + (k > 1 ? `<path d="M180 116 q28 -4 32 -26 q-26 0 -32 26" fill="${vd}"/>` : ''); const y = 156 - 86; if (k == 0) g += `<ellipse cx="180" cy="174" rx="11" ry="8" fill="${ma}" stroke="${nv}" stroke-width="2"/>`; if (k == 1) g += `<path d="M180 100 q-16 -16 0 -38 q16 22 0 38z" fill="#E7799B" stroke="${nv}" stroke-width="2"/>`; if (k == 2) { for (let i = 0; i < 6; i++) g += `<ellipse cx="180" cy="${y - 20}" rx="10" ry="18" fill="#E7799B" stroke="${nv}" stroke-width="1.5" transform="rotate(${i * 60} 180 ${y})"/>`; g += C(180, y, 10, '#F7C948', nv, 1.5); } if (k >= 3) g += C(180, y - 4, 24, vm, nv, 2) + Ln(180, y - 28, 184, y - 38, ma, 4); if (k == 3) g += [[110, 168], [250, 172], [140, 186]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="12" ry="6" fill="#E7799B"/>`).join(''); if (k == 4) g += [-10, 0, 10].map(d => `<ellipse cx="${180 + d}" cy="${y - 4}" rx="3.4" ry="6" fill="#3B2A17"/>`).join('') + [80, 130, 240, 290].map(x => `<ellipse cx="${x}" cy="178" rx="8" ry="6" fill="${ma}" stroke="${nv}"/>`).join('');
    return { f: [360, 200, g], n: `<b>${E[k][0]}.</b> ${E[k][1]}` }; });
};
// M2
FW.senhor = function (el) {
  cena(el, [{ id: 'a', r: 'anos', a: 0, b: 20, v: 0 }], s => { const e = Math.min(100, 20 + s.a * 4), m = Math.max(6, 60 - s.a * 2.8); let g = R(0, 0, 360, 190, '#F6EFE2', { r: 8 }) + R(28, 120, 84, 44, '#B0263C', { r: 6, s: nv, w: 2 }) + gente(70, 150, rx, 2.6) + `<polygon points="56,70 54,56 63,64 70,54 77,64 86,56 84,70" fill="#F7C948" stroke="${nv}"/>` + gente(230, 164, az, 2.2 + s.a * .035); if (s.a > 3) g += Ln(256, 164, 256, 110, vd, 4) + C(256, 104, 12, vd); if (s.a > 8) g += R(276, 118, 50, 46, '#F4D9B0', { s: nv, w: 2 }) + `<polygon points="270,120 301,96 332,120" fill="${lr}" stroke="${nv}" stroke-width="2"/>`; if (s.a > 14) g += `<path d="M120 172 q40 -40 80 0" fill="none" stroke="${ma}" stroke-width="7"/>`; const b = (x, r, v, c) => T(x, 16, r, { a: 'start', fs: 11 }) + R(x, 22, 150, 12, '#fff', { r: 4, s: nv }) + R(x, 22, 1.5 * v, 12, c, { r: 4 }); g += b(14, 'o senhor sabe fazer', m, rx) + b(196, 'o escravo sabe fazer', e, az);
    return { f: [360, 190, g], n: s.a == 0 ? 'Um manda, o outro obedece. Quem parece independente?' : s.a < 6 ? 'O escravo planta e cozinha. O senhor já não lembra onde fica a lenha.' : s.a < 13 ? 'Casa, horta, ferramentas: tudo o que está de pé passou pelas mãos do escravo.' : 'O senhor não sobrevive uma semana sozinho. O outro olha a ponte e pensa: <b>eu fiz isto</b>. Falta o passo que ninguém lhe dará de presente: a liberdade.' }; });
};
// M3
FW.projetor = function (el) {
  const P = [['pescadores numa costa de tempestades', 'acalma os mares e conhece cada peixe', 'o medo do mar e o desejo de voltar para casa', '#3F78C9'], ['guerreiros das montanhas', 'nunca foge e vence sozinho mil inimigos', 'a coragem que nem sempre têm', vm], ['escribas de uma cidade enorme', 'anota tudo num livro sem erros', 'a vontade de saber tudo e de não esquecer', rx], ['cavalos (se soubessem desenhar)', 'galopa sem se cansar e tem a crina de fogo', 'a força e a velocidade. A piada é de Xenófanes, 2.300 anos antes!', ma]];
  cena(el, [{ id: 'p', r: 'O povo', op: P.map(x => x[0]) }, { id: 'l', r: 'O projetor', op: ['desligado', 'ligado'], v: 0 }], s => { const p = P[s.p], cav = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx="20" ry="10" fill="${c}"/><path d="M14 -4 l10 -18 l8 4 l-8 18z" fill="${c}"/>` + [-14, -7, 9, 15].map(d => Ln(d, 6, d, 26, c, 4)).join('') + '</g>', f = (x, y, k, c) => s.p == 3 ? cav(x, y - 26 * k * .8, k * .8, c) : gente(x, y, c, k); let g = R(0, 0, 360, 200, '#1B2447', { r: 8 }) + R(0, 160, 360, 40, '#2F3B66'); for (let i = 0; i < 18; i++) g += C((i * 71) % 360, (i * 37) % 100, 1.2, '#fff'); if (s.l) g += `<path d="M180 150 L70 12 L290 12z" fill="#FFF3B0" opacity=".28"/>` + f(s.p == 3 ? 172 : 180, s.p == 3 ? 116 : 124, s.p == 3 ? 2.3 : 3.4, '#FFE58A'); g += f(60, 190, 1.2, p[3]) + f(300, 190, 1.2, p[3]) + f(120, 192, 1.2, p[3]) + f(240, 192, 1.2, p[3]) + R(166, 150, 28, 18, '#8A94AB', { s: '#fff', r: 3 }); return { f: [360, 200, g], n: s.l ? `O deus deles <b>${p[1]}</b>.<br>O que Feuerbach veria no projetor: ${p[2]}.` : 'Olhe só as pessoas. O que elas temem? O que admiram? Agora ligue.' }; });
};
// M4
FW.lenha = function (el) {
  cena(el, [{ id: 'd', r: 'donos de floresta, em 10', a: 0, b: 10, v: 8 }], s => { let g = R(0, 0, 360, 190, '#EFE9DC', { r: 8 }); for (let i = 0; i < 10; i++) { const x = 34 + i * 32.5; g += gente(x, 78, i < s.d ? vd : '#8A6414', 1.5) + (i < s.d ? `<path d="M${x} 6 l-9 16 h18z" fill="${vd}"/>` : Ln(x - 8, 20, x + 8, 14, ma, 3)); } g += R(14, 82, 332, 8, nv); const k = s.d >= 8 ? 0 : s.d >= 6 ? 1 : s.d >= 4 ? 2 : 3; g += R(40, 104, 280, 74, '#FFFDF5', { s: nv, w: 2 }) + T(180, 124, 'LEI DA LENHA', { fs: 13 }) + [['Juntar galho caído é roubo.', 'A multa vai para o dono.'], ['Juntar galho caído é proibido.', 'A multa vai para o Estado.'], ['Galho caído pode.', 'Cortar árvore viva, não.'], ['Galho caído é direito dos pobres.', 'O dono deve abrir o portão.']][k].map((t, i) => T(180, 146 + i * 20, t, { fs: 13, c: k < 2 ? vm : vd })).join(''); return { f: [360, 190, g], n: ['“Falei como legislador!”, jura o dono da floresta. A lei saiu do tamanho do bolso dele. Era o caso que Marx noticiou.', 'Um pouco mais discreta. O galho continua proibido.', 'Com mais gente que sente frio na sala, aparece a diferença entre galho e árvore.', 'Os sem-floresta mandam. E se exagerarem? Quem protegerá as árvores? Uma lei justa pede os <b>dois</b> na mesa.'][k] }; });
};
// M5
FW.jornada = function (el) {
  cena(el, [{ id: 'j', r: 'jornada (horas)', a: 4, b: 14, v: 10 }, { id: 'n', r: 'pagam o salário (h)', a: 1, b: 8, v: 4 }], s => { const n = Math.min(s.n, s.j), e = s.j - n; const arc = (a, b, c) => { const p = h => [96 + 66 * Math.sin(h / 14 * 6.2832), 96 - 66 * Math.cos(h / 14 * 6.2832)]; if (b <= a) return ''; const A = p(a), B = p(Math.min(b, 13.99)); return `<path d="M96 96 L${A} A66 66 0 ${(b - a) > 7 ? 1 : 0} 1 ${B}z" fill="${c}" stroke="#fff" stroke-width="1.5"/>`; }; let g = R(0, 0, 360, 192, '#F5F7FC', { r: 8 }) + C(96, 96, 70, '#DDE2EE', nv, 3) + arc(0, n, vd) + arc(n, s.j, vm) + C(96, 96, 6, nv) + R(196, 40, 16, 16, vd, { r: 3 }) + T(220, 53, `salário: ${n} h`, { a: 'start', fs: 14 }) + R(196, 72, 16, 16, vm, { r: 3 }) + T(220, 85, `excedente: ${e} h`, { a: 'start', fs: 14 }) + T(196, 126, `Para cada hora paga,`, { a: 'start', fs: 12 }) + T(196, 144, `${(e / n).toFixed(1).replace('.', ',')} h não paga`, { a: 'start', fs: 14, c: vm }); return { f: [360, 192, g], n: e == 0 ? 'Não sobra nada para o dono. Ele fecha a oficina, a não ser que ela seja de todos.' : s.j >= 12 ? 'Esticar o dia: <b>mais-valia absoluta</b>. O limite é o corpo; ou a lei.' : s.n <= 2 ? 'O salário se paga depressa: <b>mais-valia relativa</b>. O dia tem o mesmo tamanho, e o vermelho cresceu.' : 'Verde: o que ela produz para si. Vermelho: o que fica com o dono, de onde ainda saem despesas e impostos.' }; });
};
FW.fabrica = function (el) {
  const O = [['Demitir metade', 5, 8, 100, 'Mesma produção, metade dos salários. O ganho foi para o dono; o custo, para cinco famílias.'], ['Todos com meia jornada', 10, 4, 100, 'Mesma produção e mesmo salário, com a tarde livre. O ganho foi para quem trabalha. O concorrente fará igual?'], ['Produzir o dobro', 10, 8, 200, 'Se houver quem compre, o preço pode cair, e o ganho se reparte com os fregueses. Se não houver, sobra estoque.'], ['Repartir', 10, 6, 150, 'Um pouco de tempo livre, um pouco mais de produto. Dá trabalho combinar.']];
  folha(el, [{ id: 'o', r: 'A máquina dobrou o rendimento. Você decide:', op: O.map(x => x[0]) }], s => { const o = O[s.o]; let g = R(0, 0, 360, 160, '#EFE9DC', { r: 8 }) + R(20, 18, 74, 50, '#8A94AB', { s: nv, w: 2, r: 4 }) + C(42, 44, 12, '#DDE2EE', nv, 2) + C(70, 44, 12, '#DDE2EE', nv, 2); for (let i = 0; i < 10; i++) g += gente(116 + i * 24, 66, i < o[1] ? az : '#C9C2B2', 1.3); const b = (y, r, v, c, t) => T(20, y + 12, r, { a: 'start', fs: 12 }) + R(110, y, 160, 16, '#fff', { r: 4, s: nv }) + R(110, y, 160 * v, 16, c, { r: 4 }) + T(344, y + 12, t, { a: 'end', fs: 12 }); g += b(82, 'empregos', o[1] / 10, az, o[1] + ' de 10') + b(106, 'horas por dia', o[2] / 8, lr, o[2] + ' h') + b(130, 'produção', o[3] / 200, vd, o[3] + ' peças'); return `<div class="fig">${SVG(360, 160, g)}</div>` + quadro(o[0], o[4], lr) + quadro('Repare', 'A máquina é a mesma nos quatro casos. <b>Quem decidiu</b> foi gente.', az); });
};
// M6
FW.casaco = function (el) {
  const E = [['no corpo, no inverno', 100, 0, 'Esquenta. Ninguém pergunta o preço de um casaco enquanto treme.'], ['na loja de penhores', 0, 40, 'Virou 40 moedas emprestadas. Pendurado, não esquenta ninguém.'], ['na vitrine', 0, 100, 'Vale 100. Parece que o preço nasceu com ele, como os botões.'], ['no ateliê da costureira', 0, 25, 'Quinze horas de costura, 25 moedas para ela. A etiqueta não vai contar.'], ['no baile', 60, 160, 'Agora serve também para <b>mostrar</b> quem se é. Ou quem se quer parecer.'], ['no abrigo, doado', 100, 0, 'Sem preço, e esquenta igual.']];
  cena(el, [{ id: 'k', r: 'Onde está o casaco?', op: E.map(x => x[0]) }], s => { const e = E[s.k], casa = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-14 -26 l-16 8 l-12 34 l12 5 l6 -16 v40 h48 v-40 l6 16 l12 -5 l-12 -34 l-16 -8 q-14 10 -28 0z" fill="#5B4A8A" stroke="${nv}" stroke-width="2.4"/><path d="M0 -20 v64" stroke="${nv}" stroke-width="2"/>` + [0, 14, 28].map(y => C(5, y, 2.4, '#F7C948')).join('') + '</g>'; let g = R(0, 0, 360, 180, ['#DCE8F5', '#E5D9C3', '#FBEFD9', '#F1E4EC', '#3A2B55', '#E3F1DC'][s.k], { r: 8 }); if (s.k == 0 || s.k == 5) for (let i = 0; i < 26; i++) g += C((i * 47) % 200, (i * 29) % 175, 2, '#fff'); if ([0, 4, 5].includes(s.k)) g += C(100, 40, 15, '#F2C9A0', nv, 2) + Ln(90, 130, 88, 168, nv, 7) + Ln(110, 130, 112, 168, nv, 7); else if (s.k == 3) g += gente(44, 160, vm, 2.4); else g += Ln(40, 34, 160, 34, ma, 5) + `<path d="M100 34 v10 m-18 14 l18 -14 l18 14" fill="none" stroke="${nv}" stroke-width="2.5"/>`; g += casa(100, 84, 1.12); if (s.k == 1 || s.k == 2) g += R(128, 116, 46, 22, '#FFFDF5', { s: vm, w: 2, r: 4 }) + T(151, 131, e[2], { fs: 13, c: vm }); const cl = s.k == 4 ? '#fff' : nv, b = (y, r, v, c, t) => T(200, y, r, { a: 'start', fs: 12, c: cl }) + R(200, y + 7, 140, 16, '#fff', { r: 4, s: nv }) + R(200, y + 7, Math.min(140, v), 16, c, { r: 4 }) + T(270, y + 19.5, t, { fs: 11 }); g += b(44, 'valor de uso', e[1] * 1.4, vd, e[1] ? 'serve' : 'parado') + b(100, 'valor de troca', e[2] * .87, lr, e[2] ? e[2] + ' moedas' : 'nenhum'); return { f: [360, 180, g], n: e[3] + '<br><small>Moedas inventadas.</small>' }; });
};
FW.alien = function (el) {
  const LG = ['ao produto', 'à atividade', 'a si', 'aos outros'], Q = [['do produto', 'leva pão para casa e assina a receita', 'faz mil pães e não pode levar um'], ['da atividade', 'decide a massa e o ritmo', 'aperta o botão quando a luz acende'], ['de si', 'inventa um pão novo por semana', '“aqui não é lugar de ideias”'], ['dos outros', 'a equipe divide o lucro e se ajuda', 'quem fizer menos pães será demitido']], on = [0, 0, 0, 0]; const go = () => { const n = on.reduce((a, b) => a + b, 0); let g = R(0, 0, 360, 170, n == 4 ? '#FFF3DC' : '#EDEFF5', { r: 8 }) + gente(180, 128, n > 2 ? lr : n ? az : '#8A94AB', 3); [[52, 46, 'produto'], [308, 46, 'atividade'], [52, 134, 'si mesmo'], [308, 134, 'os outros']].forEach(([x, y, t], i) => { const o = on[i]; g += Ln(x < 180 ? 94 : 266, y, x < 180 ? 152 : 208, y < 90 ? 74 : 104, o ? vd : '#B8C0D2', o ? 5 : 2, o ? '' : '4 6') + R(x - 42, y - 18, 84, 34, '#fff', { r: 8, s: o ? vd : vm, w: 2.5 }) + T(x, y + 4, t, { fs: 13, c: o ? vd : vm }); }); g += T(180, 156, ['sem ninguém em casa', 'uma ligação', 'duas ligações', 'três ligações', 'trabalho seu'][n], { fs: 12 });
    el.innerHTML = `<div class="fig">${SVG(360, 170, g)}</div>` + Q.map((q, i) => `<p style="margin:9px 0 3px"><b>${on[i] ? 'Ligado ' + LG[i] : 'Separado ' + q[0]}:</b> ${on[i] ? q[1] : q[2]}</p><div class="chips"><button type="button" data-i="${i}" class="${on[i] ? 'on' : ''}">${on[i] ? 'desligar' : 'religar'}</button></div>`).join('') + quadro(`${n} de 4`, n == 0 ? 'É o trabalho alienado dos Manuscritos: o padeiro só se sente em casa fora da padaria.' : n == 4 ? 'O salário pode até ser o mesmo. Por que a segunda-feira ficou diferente?' : 'Qual destas ligações mudaria mais a vida dele? E a sua?', n == 4 ? vd : lr); el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { on[+b.dataset.i] ^= 1; go(); }); }; go();
};
// M7
FW.greve = function (el) {
  cena(el, [{ id: 'n', r: 'quantos param, em 40', a: 0, b: 40, v: 1 }, { id: 'u', r: 'E os outros bairros?', op: ['seguem trabalhando', 'param também'] }], s => { const f = s.n / 40 * (s.u ? 1.25 : .8), k = s.n == 0 ? 0 : f < .2 ? 1 : f < .55 ? 2 : 3; let g = R(0, 0, 360, 190, '#EFE9DC', { r: 8 }) + R(236, 50, 108, 90, '#B5654A', { s: nv, w: 2 }) + `<path d="M236 50 l27 -20 v20 l27 -20 v20 l27 -20 v20 l27 -20 v20" fill="#8C4A35" stroke="${nv}" stroke-width="2"/>` + R(322, 4, 14, 30, '#8C4A35', { s: nv }) + (f < .55 ? C(330, -2 + 6, 5, '#9AA3B5') + C(318, 8, 7, '#C3CADB') + C(304, 6, 5, '#DDE2EE') : '') + R(280, 106, 22, 34, k == 3 ? '#FFF3B0' : nv); for (let i = 0; i < 40; i++) g += gente(18 + (i % 10) * 21, 56 + Math.floor(i / 10) * 40, i < s.n ? vm : '#9AA3B5', 1); g += T(290, 162, ['trabalho normal', '“Quem parou, rua!”', '“Vamos conversar...”', '“O que pedem?”'][k], { fs: 12 }); return { f: [360, 190, g], n: ['Todos reclamam baixinho, um por um, no caminho de casa.', 'Poucos param, e são demitidos antes do almoço. Os outros viram e se calam.', 'A produção emperra. O dono propõe um agrado aos líderes, para dividir o grupo.', 'As máquinas pararam. ' + (s.u ? 'E a cidade inteira parou junto, como em julho de <b>1917</b>.' : 'Só há acordo se ninguém furar.') + ' Lembra-se do gigante sem base?'][k] }; });
};
FW.caminhos = function (el) {
  const C_ = [['a reformista', 'Voto, sindicato, lei. Cada direito conquistado fica.', 'Quem perde com a reforma também sabe fazer leis, e desfaz.', vd], ['o revolucionário', 'O jogo é viciado: é preciso trocar as regras e os donos.', 'Quem segura o novo poder? No século XX, quase ninguém segurou.', vm], ['o liberal', 'Abram concorrência e escolas; a riqueza cresce e chega a mais gente.', 'Chega a todos? E quem larga cem metros atrás?', az], ['o conservador', 'Mudem devagar: o que existe custou séculos, e os sonhos já fizeram ruínas.', 'Devagar para quem? A tecelã tem só uma vida.', ma]];
  folha(el, [{ id: 'c', r: 'Quem fala?', op: C_.map(x => x[0]) }, { id: 'v', r: 'Ouvir', op: ['o argumento', 'a melhor objeção'] }], s => { const c = C_[s.c]; const g = R(0, 0, 360, 130, '#EDEFF5', { r: 8 }) + R(120, 84, 120, 12, ma) + R(174, 96, 12, 28, ma) + C_.map((x, i) => gente(48 + i * 88, 122, x[3], i == s.c ? 3 : 1.8)).join(''); return `<div class="fig">${SVG(360, 130, g)}</div>` + quadro(s.v ? 'Objeção' : c[0][0].toUpperCase() + c[0].slice(1), '“' + c[s.v ? 2 : 1] + '”', c[3]) + quadro('Antes de escolher', s.v ? 'O que esta voz responderia? Procure a <b>melhor</b> resposta, e não a mais fácil de derrubar.' : 'Todas olham para a mesma fábrica. Ouça também a objeção.', '#66708A'); });
};
// M8
FW.turco = function (el) {
  const M = [['o Turco de 1770', 'Um boneco vence reis no xadrez.', 'Um mestre encolhido, à luz de vela, com o tabuleiro sobre a cabeça.', 1], ['o programa que responde tudo', 'Escreve como gente e nunca se cansa.', 'Milhares de pessoas que escreveram os textos, corrigiram respostas e marcaram o que era ofensivo.', 5], ['a rede sem imagens violentas', '“O sistema filtra sozinho.”', 'Moderadores que assistem ao pior da internet, oito horas por dia, para que você não veja.', 4], ['o tênis na vitrine', 'Novo, limpo, sem história.', 'Quem plantou, costurou, colou, embarcou, dirigiu e arrumou a vitrine.', 6]];
  folha(el, [{ id: 'm', r: 'A máquina', op: M.map(x => x[0]) }, { id: 'a', r: 'As portas', op: ['fechadas', 'abertas'] }], s => { const m = M[s.m]; let g = R(0, 0, 360, 190, '#2B2145', { r: 8 }) + R(70, 96, 220, 84, '#8A5A2B', { s: '#E9C46A', w: 3 }); if (s.a) { g += R(80, 104, 200, 70, '#FFF3C9'); for (let i = 0; i < m[3]; i++) g += gente(180 + (i - (m[3] - 1) / 2) * 32, 170, [az, vm, vd, lr, rx, ma][i], m[3] == 1 ? 2 : 1.7); } else g += Ln(180, 96, 180, 180, '#E9C46A', 3) + C(170, 138, 4, '#E9C46A') + C(190, 138, 4, '#E9C46A'); if (s.m == 0) { g += C(180, 34, 13, '#F2C9A0', nv, 2) + `<path d="M163 32 q17 -28 34 0z" fill="#fff" stroke="${nv}" stroke-width="2"/><path d="M160 92 q4 -44 20 -44 q16 0 20 44z" fill="${vm}" stroke="${nv}" stroke-width="2"/>` + Ln(194, 66, 224, 84, vm, 8); for (let i = 0; i < 6; i++) g += R(212 + i * 9, 88, 9, 8, i % 2 ? nv : '#fff'); } else if (s.m == 3) g += `<path d="M130 88 v-30 q14 10 28 0 l40 18 q30 4 32 12z" fill="${az}" stroke="#fff" stroke-width="3"/>`; else g += R(134, 22, 92, 62, '#DDEBFA', { s: '#8A94AB', w: 4, r: 6 }) + (s.m == 1 ? T(180, 58, '“Claro!”', { fs: 15 }) : C(180, 52, 16, vd) + Ln(172, 52, 179, 60, '#fff', 4) + Ln(179, 60, 190, 44, '#fff', 4)); return `<div class="fig">${SVG(360, 190, g)}</div>` + quadro(s.a ? 'Dentro da caixa' : 'O que se vê', s.a ? m[2] : m[1] + ' Abra as portas.', s.a ? vm : az); });
};
FW.app = function (el) {
  cena(el, [{ id: 'e', r: 'entregador (R$)', a: 3, b: 12, v: 6 }, { id: 't', r: 'taxa do aplicativo (%)', a: 5, b: 30, v: 25 }, { id: 'm', r: 'minutos por pedido', a: 15, b: 60, v: 35 }].map(x => x.id == 't' ? { ...x, id: 'x' } : x), s => { const tx = 40 * s.x / 100, rest = 40 - tx - s.e, h = 60 / s.m * s.e, liq = h - 60 / s.m * 1.5; let g = R(0, 0, 360, 170, '#F5F7FC', { r: 8 }) + T(12, 22, 'pedido de R$ 40, “entrega grátis”', { a: 'start', fs: 13 }), x = 12; [[tx, rx], [s.e, lr], [rest, vd]].forEach(([v, c]) => { const w = v / 40 * 336; g += R(x, 32, w, 34, c, { s: '#fff', w: 1.5 }); x += w; }); const f = v => v.toFixed(2).replace('.', ','); [['aplicativo', tx, rx], ['entregador', s.e, lr], ['restaurante', rest, vd]].forEach(([n, v, c], i) => { g += R(12 + i * 114, 78, 12, 12, c, { r: 2 }) + T(29 + i * 114, 88, n, { a: 'start', fs: 11.5 }) + T(29 + i * 114, 104, 'R$ ' + f(v), { a: 'start', fs: 12.5, c }); }); g += R(12, 118, 336, 40, '#FFF3E3', { r: 6, s: lr }) + T(180, 143, `por hora: R$ ${f(h)}, menos moto: R$ ${f(liq)}`, { fs: 13 }); return { f: [360, 170, g], n: `${s.m > 40 ? 'A espera na porta do restaurante ninguém paga. ' : ''}O restaurante ainda paga comida, cozinha e aluguel com a parte verde. Quem decide a taxa? Quem decide o tempo?<br><small>Valores inventados; supõe R$ 1,50 de gasto com a moto por pedido.</small>` }; });
};
