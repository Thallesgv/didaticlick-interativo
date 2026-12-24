// FL16 · Contratualistas: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414';
const CAUS = [
  ['Só há uma vaga, e os dois a querem.', 0, 'O mesmo bem, dois donos possíveis.'],
  ['Comprei um cão bravo porque ele comprou um.', 1, 'Medo que responde a medo.'],
  ['Ele disse que o meu time é de várzea!', 2, 'Honra ferida.'],
  ['Atacamos primeiro, porque eles iam atacar.', 1, 'Iam mesmo? Na dúvida, guerra.'],
  ['A fonte só enche um balde por dia.', 0, 'Pouca água, muita sede.'],
  ['Bateu nele por causa de um riso.', 2, 'Hobbes cita justamente “um sorriso”.'],
  ['Os dois querem o mesmo terreno.', 0, 'Ganho.'],
  ['Durmo com o taco ao lado da cama, por causa do vizinho.', 1, 'Segurança.'],
  ['Exigiu um pedido de desculpas em público.', 2, 'O que está em jogo é a reputação.'],
  ['Disputam o último ingresso.', 0, 'A mesma coisa, e só há uma.']];
const CONT = [
  ['Eu cuido do seu cachorro; você rega as minhas plantas.', 0, 'Os dois cedem e os dois ganham.'],
  ['Fique com a minha bicicleta, não quero nada em troca.', 1, 'Só um lado dá.'],
  ['Tomara que alguém limpe a rua.', 2, 'É um desejo; ninguém se comprometeu.'],
  ['Pago vinte por mês, e você me dá aula.', 0, 'Troca com prazo.'],
  ['Ela doou sangue para um desconhecido.', 1, 'Sem volta combinada.'],
  ['Achei uma nota na calçada.', 2, 'Não houve acordo com ninguém.'],
  ['Paro no sinal, contanto que os outros também parem.', 0, 'É a forma do pacto de Hobbes.'],
  ['Deixou a casa para a sobrinha, sem condições.', 1, 'Presente.'],
  ['Ele obedeceu ao vento e mudou de rumo.', 2, 'Vento não assina.'],
  ['Empresto o livro hoje, e você me devolve na sexta.', 0, 'Cada um tem um dever.']];
const CARO = [
  ['Assiste à aula do amigo no curso pago, e nunca divide a mensalidade.', 1, 'Outro paga, ele aproveita.'],
  ['Cada um rema de um lado do barco.', 0, 'Se um parar, o barco gira.'],
  ['Dois candidatos, um cargo.', 2, 'O que um ganha, o outro perde.'],
  ['Todos tomam vacina e protegem o bairro.', 0, 'Cada um faz a sua parte.'],
  ['Usa a praça que os vizinhos cuidam e larga o lixo lá.', 1, 'E ainda dá trabalho.'],
  ['Final de xadrez.', 2, 'Só um vence.'],
  ['Sonega e reclama do hospital sem remédio.', 1, 'Quem paga é o vizinho.'],
  ['Revezam a vigia do fogo durante a noite.', 0, "Como em 'Ata."],
  ['Dois cães, um osso.', 2, 'Não há como dividir a vitória.'],
  ['Copia o trabalho do grupo e assina junto.', 1, 'Nome na capa, mãos no bolso.']];
const MACA = [
  ['Colheu cem maçãs; noventa apodreceram no celeiro.', 1, 'Tomou mais do que podia usar.'],
  ['Colheu cinco, comeu cinco; o bosque segue cheio.', 0, 'Trabalhou, usou, sobrou.'],
  ['Cercou o único poço da aldeia.', 2, 'Nada ficou para os vizinhos.'],
  ['Pescou para o jantar, e o rio está cheio de peixes.', 0, 'Dentro dos dois limites.'],
  ['Caçou dez cervos e deixou nove no mato.', 1, 'Desperdício.'],
  ['Ocupou toda a terra boa; aos outros ficou o pântano.', 2, 'Sobrou, mas não “tão bom”.'],
  ['Fez uma cesta com palha que há de sobra.', 0, 'O trabalho é quase tudo.'],
  ['Plantou, e deixou a colheita secar no pé.', 1, 'Para Locke, outro já podia colher.'],
  ['Colheu mais do que comia e trocou o resto por nozes.', 0, 'Nada estragou na mão dele.'],
  ['Levou todos os ovos da praia das tartarugas.', 2, 'Nem para as pessoas, nem para as tartarugas.']];
const SENT = [
  ['Comi porque estava com fome.', 0, 'Cuidou da própria vida.'],
  ['Comprei porque ninguém da turma tem.', 1, 'O prazer é ter e os outros não.'],
  ['Correu para levantar a criança que caiu.', 2, 'Sofreu com quem sofre.'],
  ['Pus o casaco: estava frio.', 0, 'Sem plateia.'],
  ['Tirou nove e chorou, porque a prima tirou dez.', 1, 'A nota era ótima antes da comparação.'],
  ['Não conseguiu comer vendo o cão faminto.', 2, 'A dor do outro tocou nele.'],
  ['Pulou para trás quando viu a cobra.', 0, 'Conservação.'],
  ['Conta os seguidores antes de dormir.', 1, 'Vive na opinião alheia.'],
  ['Dividiu a água com um desconhecido na trilha.', 2, 'Antes de qualquer regra.'],
  ['Descansou porque estava cansado.', 0, 'O corpo pediu.']];
const LIBE = [
  ['Na floresta, pego o que alcanço, se ninguém me impedir.', 0, 'O limite é a força.'],
  ['Posso vender a minha casa, dentro da lei.', 1, 'Garantida e limitada por todos.'],
  ['Prometi a mim mesmo não mentir, e cumpri quando doeu.', 2, 'Obedeci à minha regra.'],
  ['O mais forte dorme na melhor caverna.', 0, 'Até chegar um mais forte.'],
  ['Digo o que penso, e a lei me protege.', 1, 'Direito.'],
  ['Larguei o cigarro: quem manda aqui sou eu.', 2, 'O impulso deixou de mandar.'],
  ['O náufrago sozinho faz o que o corpo permite.', 0, 'Sem lei e sem garantia.'],
  ['Escolho a minha religião, e o vizinho, a dele.', 1, 'A mesma lei para os dois.'],
  ['Estudo no horário que eu decidi, mesmo com vontade de dormir.', 2, 'Senhor de si.'],
  ['Entro e saio do país com o meu passaporte.', 1, 'Liberdade com regras comuns.']];
const FORA = [
  ['O chefe de família assina por ele e pela esposa.', 0, 'Ela não foi ouvida.'],
  ['Terra vazia, diz o mapa. Lá vivem três povos.', 1, 'O mapa apagou gente.'],
  ['A reunião é no quinto andar, sem elevador.', 2, 'A escada escolheu quem participa.'],
  ['Todos são livres, menos os trazidos à força.', 1, 'O “todos” com um buraco.'],
  ['O trabalho de casa não conta, pois não tem salário.', 0, 'Quem costuma fazê-lo?'],
  ['Cada um recebe conforme produz.', 2, 'E o bebê? E o doente?'],
  ['Falem a nossa língua ou não haverá acordo.', 1, 'Só um lado escreveu as regras.'],
  ['Médicos testaram o remédio só em homens.', 0, 'A dose delas pode ser outra.'],
  ['O site só funciona para quem enxerga.', 2, 'Um cidadão ficou na porta.'],
  ['O museu guarda a máscara sagrada, e a aldeia que espere.', 1, 'Quem decidiu de quem ela é?']];
const CTRA = [
  ['O pior governo ainda é melhor que nenhum.', 0, 'O medo da guerra civil.'],
  ['O governo que ataca os nossos direitos perde o cargo.', 1, 'Direito de resistência.'],
  ['Só é minha a lei que ajudei a fazer.', 2, 'Vontade geral.'],
  ['Leiam a lista: quem é esse “todos”?', 3, 'O contrato escondido.'],
  ['Trabalhei nela, a horta é minha.', 1, 'O trabalho cria a propriedade.'],
  ['Pactos sem espada são só palavras.', 0, 'Leviatã, XVII.'],
  ['Alguém cercou um terreno, e acreditaram nele.', 2, 'A origem da desigualdade.'],
  ['A igualdade do papel foi assinada só entre alguns.', 3, 'Sexo e raça na lista.'],
  ['Tranque a porta e depois me diga que confia.', 0, 'O argumento da porta.'],
  ['Comparar-se estragou a nossa paz.', 2, 'Amor-próprio.']];
const espada = (x, y, c, h = 20) => Ln(x, y, x, y - h, c || '#66708A', 3) + Ln(x - 5, y - 4, x + 5, y - 4, ma, 3);

// M1
FW.medo = function (el) {
  cena(el, [{ id: 'j', r: 'Há juiz e polícia?', op: ['não', 'sim'] }, { id: 'm', r: 'meses', a: 0, b: 12, v: 0 }], s => { const n = s.j ? 0 : Math.floor((s.m + 1) / 2), k = s.j ? 0 : Math.floor(s.m / 2), g0 = !s.j && s.m >= 11; let g = R(0, 0, 360, 180, g0 ? '#F3C9BE' : '#DDEBFA', { r: 8 }) + R(0, 150, 360, 30, '#9CC98B'); const casa = (x, c, q, d) => R(x - 34, 92, 68, 58, '#F4D9B0', { s: nv, w: 2 }) + `<polygon points="${x - 42},94 ${x},60 ${x + 42},94" fill="${c}" stroke="${nv}" stroke-width="2"/>` + R(x - 8, 120, 16, 30, ma) + (q > 1 ? R(x + d * 52 - 5, 150 - q * 10, 10, q * 10, '#8A94AB', { s: nv }) : '') + Array.from({ length: q }, (_, i) => espada(x - 26 + i * 10, 176, '#4B5570')).join(''); g += casa(90, az, n, 1) + casa(270, vd, k, -1) + (s.j ? gente(180, 150, nv, 2) + T(180, 92, 'juiz', { fs: 13 }) : '') + (g0 ? T(180, 40, 'GUERRA', { fs: 24, c: vm }) : '');
    const F = ['Dois vizinhos em paz. Avance os meses.', 'O da esquerda ouviu um boato e comprou uma espada. “Só por garantia.”', 'O da direita viu. “Para que ele quer isso?” Comprou também.', '“Ele se armou! Eu sabia.” Mais uma.', 'Cada compra parece defesa para quem compra e <b>ameaça</b> para quem vê.', 'Um muro. Quem se esconde está tramando?', 'Já não se cumprimentam.', 'Dormem pouco. Contam as espadas do outro.', 'Ninguém fez mal a ninguém até hoje.', '“Se ele atacar primeiro, estou perdido.”', '“Então ataco eu.” Os dois pensam isso, na mesma noite.', 'Começou. Quem é o culpado?', 'Nenhum dos dois queria a guerra. <b>Bastou não haver garantia.</b>'];
    return { f: [360, 180, g], n: s.j ? (s.m == 0 ? 'Agora há quem julgue as brigas. Avance os meses.' : 'O boato veio do mesmo jeito. Mas, se um atacar, há quem o prenda: ninguém precisou se armar.') : F[s.m] }; });
};
// M2
FW.leviata = function (el) {
  const N = 14, on = new Set(); const go = () => { const n = on.size, k = n / N; let g = R(0, 0, 360, 220, '#EDEFF5', { r: 8 }) + `<path d="M0 150 q90 -30 180 -8 t180 -6 v84 h-360z" fill="#BFD8B4"/>`; const pos = i => [186 + ((i * 37) % 5) * 0, 0]; if (n) { const h = 26 + 74 * k; g += `<path d="M${180 - 26 - 44 * k} 150 q${10 + 6 * k} ${-h} ${26 + 44 * k} ${-h} q${16 + 38 * k} 0 ${26 + 44 * k} ${h}z" fill="#FFF7E8" stroke="${nv}" stroke-width="2"/>`; let q = 0; for (let l = 0; l < 4; l++) for (let c = 0; c <= 4 - l && q < n; c++, q++) g += C(180 + (c - (4 - l) / 2) * 24 * Math.max(.45, k), 142 - l * h * .2, 5, [az, vd, lr, '#7A5AA8'][q % 4], nv, 1); const hy = 150 - h - 13; g += C(180, hy, 9 + 7 * k, '#F2C9A0', nv, 2) + C(177, hy - 1, 1.6, nv) + C(184, hy - 1, 1.6, nv) + (n == N ? `<polygon points="166,${hy - 13} 166,${hy - 27} 173,${hy - 20} 180,${hy - 30} 187,${hy - 20} 194,${hy - 27} 194,${hy - 13}" fill="#F7C948" stroke="${nv}"/>` + Ln(262, 108, 262, 24, '#4B5570', 5) + Ln(250, 100, 274, 100, ma, 5) : ''); } for (let i = 0; i < N; i++) { const x = 20 + i * 24.6, y = 206; g += `<g data-i="${i}" style="cursor:pointer">` + R(x - 12, y - 42, 24, 46, 'transparent') + gente(x, y, on.has(i) ? '#9AA3B5' : [az, vd, lr, '#7A5AA8'][i % 4], 1.05) + (on.has(i) ? '' : espada(x + 8, y - 8, '#4B5570', 24)) + '</g>'; }
    el.innerHTML = `<div class="fig">${SVG(360, 220, g)}</div><div class="row" style="margin-top:8px"><button type="button" id="b_a">Todos de uma vez</button><button type="button" class="alt" id="b_z">De novo</button></div>` + quadro(`${n} de ${N} entregaram a espada`, n == 0 ? 'Cada um tem a sua espada e o seu medo. Quem será o primeiro?' : n < 4 ? 'Quem entregou está em perigo: os outros seguem armados. Por isso o pacto diz “<b>se tu também</b>”.' : n < N ? 'O gigante cresce, e ainda há gente armada fora dele.' : 'Nasceu o Leviatã: paz entre todos, e uma espada só. <b>Quem o segura, se ele abusar?</b>', n == N ? vd : lr); el.querySelectorAll('[data-i]').forEach(q => q.onclick = () => { const i = +q.dataset.i; on.has(i) ? on.delete(i) : on.add(i); go(); }); $('b_a').onclick = () => { for (let i = 0; i < N; i++) on.add(i); go(); }; $('b_z').onclick = () => { on.clear(); go(); }; }; go();
};
// M3
FW.ilha = function (el) {
  cena(el, [{ id: 'h', r: 'na horta', a: 0, b: 6, v: 2 }, { id: 'c', r: 'na cozinha', a: 0, b: 6, v: 2 }, { id: 'v', r: 'na vigia', a: 0, b: 6, v: 2 }], s => { const tot = s.h + s.c + s.v, d = 6 - tot, w = s.c + s.v > 0; let g = R(0, 0, 360, 190, '#8FC1EA', { r: 8 }) + `<path d="M14 172 q30 -90 120 -86 l20 -44 q26 -20 50 4 l26 46 q92 0 116 80z" fill="#B9B58F" stroke="${nv}" stroke-width="2"/>` + R(40, 146, 90, 16, '#6B4A2B') + [0, 1, 2, 3, 4, 5].map(i => s.h ? Ln(50 + i * 14, 148, 50 + i * 14, 148 - 4 - Math.min(14, s.h * 6), vd, 4) : '').join('') + (s.c ? `<path d="M182 156 q-14 -16 0 -34 q16 18 2 34z" fill="${lr}" stroke="${vm}" stroke-width="2"/>` : '') + Ln(168, 158, 198, 158, ma, 5); const lug = (n, x, y, c) => Array.from({ length: Math.min(n, 6) }, (_, i) => gente(x + i * 15, y, c, 1)).join(''); g += lug(s.h, 48, 146, vd) + lug(s.c, 208, 162, lr) + lug(s.v, 164, 62, az) + (d > 0 ? lug(d, 268, 142, '#9AA3B5') : '') + T(84, 184, 'horta', { fs: 12, c: '#fff' }) + T(200, 184, 'cozinha e fogo', { fs: 12, c: '#fff' }) + T(236, 30, 'vigia', { fs: 12, a: 'start' });
    const r = tot > 6 ? `Você usou ${tot} pessoas, e só há 6. Alguém terá de dobrar o turno.` : !s.h ? 'Ninguém planta: os ovos das aves acabam, e a fome chega em semanas.' : !s.c ? 'O fogo apagou na primeira chuva. Acendê-lo com gravetos levou <b>dias</b>.' : !s.v ? 'Um barco passou longe, e ninguém viu.' : d > 0 ? `${d} descansando enquanto os outros trabalham. É rodízio ou <b>carona</b>?` : s.h == 2 && s.c == 2 && s.v == 2 ? "Duplas! Foi assim que eles fizeram em 'Ata: ninguém trabalha sozinho, e, se um adoece, o outro cobre." : 'Funciona. Mas quem está sozinho numa tarefa não pode adoecer.';
    return { f: [360, 190, g], n: r }; });
};
FW.repete = function (el) {
  const O = [['o espelho', 'Começa cooperando e repete o que você fez.'], ['o rancoroso', 'Coopera até a primeira traição. Depois, nunca mais.'], ['o traidor', 'Trai sempre.']]; let o = 0, H = [], a = 0, b = 0; const go = () => { const fim = H.length >= 10; let g = R(0, 0, 360, 132, '#F5F7FC', { r: 8 }) + T(12, 42, 'você', { a: 'start', fs: 13 }) + T(12, 86, O[o][0], { a: 'start', fs: 13 }); for (let i = 0; i < 10; i++) { const h = H[i], x = 112 + i * 25; [0, 1].forEach(l => g += C(x, 38 + l * 44, 10, h ? (h[l] ? vd : vm) : '#DDE2EE', nv, 1.2) + (h ? T(x, 42.5 + l * 44, h[l] ? 'C' : 'T', { fs: 12, c: '#fff' }) : '')); } g += T(12, 120, `pontos: você ${a}, ele ${b}`, { a: 'start', fs: 14 });
    el.innerHTML = `<p style="margin:4px 0"><b>O outro jogador</b></p><div class="chips">${O.map((x, i) => `<button type="button" data-o="${i}" class="${i == o ? 'on' : ''}">${x[0]}</button>`).join('')}</div><div class="fig" style="margin-top:10px">${SVG(360, 132, g)}</div><div class="row" style="margin-top:8px">${fim ? '<button type="button" class="alt" id="b_z">Jogar de novo</button>' : '<button type="button" class="or" id="b_c">Cooperar</button><button type="button" id="b_t">Trair</button>'}</div>` + quadro(fim ? 'Fim das dez rodadas' : O[o][0], fim ? (a >= 30 ? `<b>${a} pontos.</b> Dois que cooperam sempre fazem 30 cada um: ninguém passa a perna, e todos ganham.` : o == 2 ? `<b>${a} pontos.</b> Com quem só trai, o melhor é se proteger. Por isso queremos regras.` : `<b>${a} pontos.</b> Uma traição rende na hora e custa depois. Daria para fazer 30 cooperando.`) : O[o][1] + ' Os dois cooperam: 3 para cada. Os dois traem: 1. Um trai sozinho: 5 para ele, 0 para o outro.', fim ? vd : lr); el.querySelectorAll('[data-o]').forEach(q => q.onclick = () => { o = +q.dataset.o; H = []; a = b = 0; go(); }); if (fim) $('b_z').onclick = () => { H = []; a = b = 0; go(); }; else { $('b_c').onclick = () => joga(1); $('b_t').onclick = () => joga(0); } };
  const joga = v => { const r = o == 2 ? 0 : o == 1 ? (H.every(h => h[0]) ? 1 : 0) : H.length ? H[H.length - 1][0] : 1; a += v ? (r ? 3 : 0) : (r ? 5 : 1); b += r ? (v ? 3 : 0) : (v ? 5 : 1); H.push([v, r]); go(); }; go();
};
// M4
FW.maca = function (el) {
  cena(el, [{ id: 'n', r: 'maçãs que você colhe', a: 0, b: 30, v: 4 }, { id: 'v', r: 'vizinhos no bosque', a: 0, b: 5, v: 2 }, { id: 'd', r: 'Existe dinheiro?', op: ['não', 'sim'] }], s => { const come = Math.min(6, s.n), sob = s.n - come, pod = s.d ? 0 : sob, rest = 30 - s.n, falta = rest < s.v * 5; let g = R(0, 0, 360, 190, '#E3F1DC', { r: 8 }) + R(70, 80, 14, 60, ma) + C(77, 62, 50, '#5BA35F', nv, 2); for (let i = 0; i < rest; i++) { const r = 7 + 38 * Math.sqrt((i + .5) / 30), t = i * 2.4; g += C(77 + r * Math.cos(t), 62 + r * Math.sin(t), 4, vm); } g += gente(186, 140, lr, 2) + T(186, 158, 'você', { fs: 12 }); for (let i = 0; i < s.v; i++) g += gente(24 + i * 26, 178, falta && i >= Math.floor(rest / 5) ? '#9AA3B5' : az, 1); g += R(220, 20, 126, 130, '#FFF7E8', { s: nv, w: 2, r: 6 }) + T(283, 16, '', {}); for (let i = 0; i < s.n; i++) { const x = 234 + (i % 6) * 20, y = 38 + Math.floor(i / 6) * 22, e = i < come ? 0 : s.d ? 2 : 1; g += C(x, y, 7, [vm, '#7B6A4A', '#F7C948'][e], nv, 1) + (e == 2 ? T(x, y + 3.5, '$', { fs: 9 }) : ''); } g += T(283, 168, 'seu cesto', { fs: 12 });
    const l1 = pod ? `<b>${pod} apodreceram</b>: passaram do limite.` : s.d && sob ? `${sob} viraram moedas. Nada estragou, e você pode juntar <b>sem fim</b>.` : 'Nada estragou.'; return { f: [360, 190, g], n: `Você come ${come}. ${l1}<br>${!s.v ? 'Não há vizinhos.' : falta ? `Cada vizinho precisa de 5, e restaram ${rest}: <b>não sobrou bastante para todos</b>${s.d ? '. O dinheiro furou o primeiro limite; quem cuida do segundo?' : '.'}` : `Restaram ${rest} na árvore: sobra para todos.`}` }; });
};
// M5
FW.origem = function (el) {
  const E = [['Sozinhos na floresta', 'Cada um come, dorme e segue. Diferenças de força existem, e quase não importam.', 4], ['As cabanas', 'Famílias, vizinhos, primeiras palavras. Rousseau acha esta a época <b>mais feliz</b>.', 10], ['A roda em volta da árvore', 'Quem canta melhor? Quem é mais bonito? Cada um olha os outros e quer ser olhado: nasce a <b>comparação</b>.', 24], ['Ferro e trigo', 'Uns forjam, outros plantam. Um precisa do outro, e alguns juntam mais.', 46], ['A cerca', '“Isto é meu.” E acreditaram. Quem chegou tarde trabalha para quem cercou.', 72], ['As leis', 'O rico propõe leis “para todos”. Elas protegem o que cada um já tem.', 92]];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 5, v: 0, fmt: v => v + 1 }], s => { const k = s.k; let g = R(0, 0, 360, 190, '#EAF3E2', { r: 8 }) + R(0, 140, 250, 50, k >= 4 ? '#E8D49A' : '#B9D8A6') + [20, 60, 226].slice(0, 3 - Math.min(2, Math.floor(k / 2))).map(x => R(x - 4, 96, 8, 46, ma) + C(x, 84, 22, '#4C9A52')).join(''); if (k == 0) g += gente(110, 168, ma, 1.7) + gente(196, 178, ma, 1.5); if (k == 1) g += [100, 170].map(x => `<path d="M${x - 24} 140 l24 -36 l24 36z" fill="#C99A5B" stroke="${nv}" stroke-width="2"/>`).join('') + gente(92, 176, az, 1.4) + gente(114, 176, vd, 1.4) + gente(182, 176, lr, 1.4); if (k == 2) g += R(134, 90, 10, 60, ma) + C(139, 74, 32, '#4C9A52') + [70, 98, 180, 208].map((x, i) => gente(x, 178, [az, vd, lr, '#7A5AA8'][i], 1.6)).join('') + T(139, 28, '♪ ♫', { fs: 20 }); if (k == 3) g += [60, 80, 100, 120].map(x => Ln(x, 176, x, 146, '#C99A1B', 4)).join('') + gente(140, 178, vd, 1.6) + R(180, 160, 34, 12, '#4B5570') + gente(226, 178, '#4B5570', 1.6) + Ln(212, 146, 200, 158, nv, 4); if (k >= 4) g += Array.from({ length: 9 }, (_, i) => Ln(56 + i * 18, 178, 56 + i * 18, 142, ma, 5)).join('') + Ln(52, 152, 204, 152, ma, 4) + gente(126, 138, '#B0263C', 1.9) + gente(24, 180, '#66708A', 1.4) + gente(232, 180, '#66708A', 1.4) + T(126, 72, '“Isto é meu!”', { fs: 13 }); if (k == 5) g += R(196, 40, 44, 54, '#FFF7E8', { s: nv, w: 2 }) + T(218, 58, 'LEI', { fs: 13 }) + Ln(204, 68, 232, 68) + Ln(204, 78, 232, 78); g += T(304, 20, 'desigualdade', { fs: 12 }) + R(290, 30, 28, 146, '#DDE2EE', { r: 5 }) + R(290, 30 + 146 * (1 - E[k][2] / 100), 28, 146 * E[k][2] / 100, k > 3 ? vm : lr, { r: 5 }); return { f: [360, 190, g], n: `<b>${E[k][0]}.</b> ${E[k][1]}` }; });
};
FW.cervo = function (el) {
  let r = 0, tot = 0, ms = 'Cinco caçadores num círculo. Você é o laranja. Se o cervo cair, cada um come por 4 dias; a lebre alimenta só quem a pega, por 1.', conf = .9, F = null, cc = null; const go = () => { let g = R(0, 0, 360, 190, '#DCEBD2', { r: 8 }); const ang = i => 1.57 + i * 1.2566; for (let i = 0; i < 5; i++) { const x = 180 + 130 * Math.cos(ang(i)), y = 104 + 62 * Math.sin(ang(i)), saiu = F && !F[i]; g += saiu ? C(x, y, 12, 'none', '#8A94AB', 1.5) + T(x, y + 4, '?', { fs: 12, c: '#8A94AB' }) : gente(x, y + 14, i ? az : lr, 1.5); } g += cc === 0 ? T(180, 60, 'fugiu!', { fs: 15, c: vm }) : `<g transform="translate(180 ${cc ? 106 : 100})${cc ? ' rotate(180) scale(.85)' : ''}"><ellipse rx="26" ry="12" fill="#A8703A" stroke="${nv}" stroke-width="2"/>` + Ln(-16, 10, -18, 30, '#A8703A', 5) + Ln(14, 10, 16, 30, '#A8703A', 5) + C(30, -14, 8, '#A8703A', nv, 2) + Ln(32, -20, 40, -38, nv, 2.5) + Ln(28, -20, 22, -38, nv, 2.5) + Ln(36, -30, 46, -32, nv, 2) + '</g>'; g += `<g transform="translate(262 160)"><ellipse rx="10" ry="6" fill="#EDE6DA" stroke="${nv}"/>` + C(10, -5, 4, '#EDE6DA', nv) + Ln(9, -8, 7, -17, nv, 2) + Ln(12, -8, 13, -17, nv, 2) + '</g>' + T(12, 18, `caçada ${r}`, { a: 'start', fs: 12 }) + T(12, 182, `comida: ${tot} dias`, { a: 'start', fs: 12 });
    el.innerHTML = `<div class="fig">${SVG(360, 190, g)}</div><div class="row" style="margin-top:8px"><button type="button" class="or" id="b_f">Ficar no posto</button><button type="button" id="b_l">Pegar a lebre</button><button type="button" class="alt" id="b_z">De novo</button></div>` + quadro(`Confiança no grupo: ${Math.round(conf * 100)}%`, ms, conf > .7 ? vd : vm); $('b_f').onclick = () => joga(1); $('b_l').onclick = () => joga(0); $('b_z').onclick = () => { r = tot = 0; conf = .9; F = cc = null; ms = 'Outro grupo, outra floresta. O que você faz?'; go(); }; };
  const joga = v => { r++; F = [v, 0, 0, 0, 0].map((x, i) => i ? (Math.random() < conf ? 1 : 0) : x); cc = F.every(x => x) ? 1 : 0; tot += cc ? 4 : v ? 0 : 1; const o = F.slice(1).filter(x => !x).length; ms = cc ? '<b>O cervo caiu!</b> Todos comem, e todos confiam um pouco mais.' : v ? `Você ficou, e ${o == 1 ? 'um companheiro saiu' : o + ' saíram'} atrás da lebre. Hoje você não come.` : 'Você garantiu a lebre, e os outros ficaram sem jantar. Amanhã, quem ficará no posto?'; conf = Math.max(.3, Math.min(.98, conf + (cc ? .04 : v ? -.05 : -.15))); go(); }; go();
};
// M6
FW.praca = function (el) {
  const G = [['o comerciante', 'estacionamento', 'bom para a loja dele'], ['a corredora', 'pista', 'ela corre'], ['o pai de três', 'parquinho', 'os filhos dele'], ['o músico', 'palco', 'ele toca'], ['a vizinha', 'nada', 'ela quer silêncio']], P = [['estacionamento', 1, 'Só serve a quem tem carro.'], ['pista', 1, 'Só serve a quem corre.'], ['praça com sombra, bancos e brinquedos', 5, 'Criança, idoso, corredor, músico e vizinha: cada um cede um pouco, e <b>todos usam</b>.'], ['prédio para vender', 0, 'Ninguém daqui usaria.']]; 
  folha(el, [{ id: 'q', r: 'A pergunta', op: ['o que EU quero?', 'o que serve a TODOS?'] }, { id: 'p', r: 'Proposta em votação', op: P.map(x => x[0]) }], s => { const p = P[s.p]; let g = R(0, 0, 360, 176, '#EDF4E8', { r: 8 }); G.forEach((x, i) => { const cx = 38 + i * 71, sim = s.q ? s.p == 2 : x[1] == p[0]; g += R(cx - 32, 20, 64, 34, '#fff', { r: 8, s: sim ? vd : '#C3CADB', w: 2 }) + T(cx, 34, s.q ? 'penso em' : 'quero', { fs: 9, c: '#66708A' }) + T(cx, 47, s.q ? 'todos' : x[1], { fs: x[1].length > 9 && !s.q ? 8 : 11 }) + gente(cx, 128, sim ? vd : '#9AA3B5', 2) + T(cx, 146, sim ? 'sim' : 'não', { fs: 14, c: sim ? vd : vm }) + T(cx, 164, x[0], { fs: 9.5, c: '#4B5570' }); }); const v = s.q ? (s.p == 2 ? 5 : 0) : G.filter(x => x[1] == p[0]).length;
    return `<div class="fig">${SVG(360, 176, g)}</div>` + quadro(`${v} de 5 a favor`, s.q ? p[2] : v ? 'Cada um defende o seu: cinco desejos, cinco votos soltos. Mude a <b>pergunta</b>, lá em cima.' : 'Ninguém pensou nisso como desejo próprio. Mude a <b>pergunta</b>, lá em cima.', v == 5 ? vd : lr) + quadro('Para discutir', s.q ? 'E se alguém só <b>fingir</b> que pensa em todos? Como o grupo descobriria?' : 'Somar vontades particulares não produz, sozinho, uma vontade geral.', az); });
};
// M7
FW.tratado = function (el) {
  const Q = [['Dandara, nascida em Palmares', 'Fica <b>livre</b>, com terra em Cucaú, mais perto dos engenhos.', 'A minha mãe fugiu para cá. Ela volta para o senhor?', 1], ['Tomás, fugido há dois anos', 'É <b>devolvido</b> ao engenho.', 'A paz deles é a minha corrente.', 0], ['um chefe cansado da guerra', 'Salva parte do povo, os seus parentes presos e as roças.', 'Quantos morrem se eu disser não?', 1], ['o governador', 'Ganha paz e braços para os engenhos, sem gastar com soldados.', 'E, se eu descumprir, quem me cobra?', 2], ['um guerreiro do grupo de Zumbi', 'Teria de entregar companheiros.', 'Liberdade que se compra com gente não é liberdade.', 0]];
  folha(el, [{ id: 'q', r: 'Leia pelos olhos de...', op: Q.map(x => x[0]) }], s => { const q = Q[s.q], g = R(0, 0, 360, 150, '#F7EBD0', { r: 8 }) + `<path d="M130 14 h206 v122 h-206z" fill="#FFFDF5" stroke="${ma}" stroke-width="2"/>` + T(233, 36, 'PAZ DE 1678', { fs: 14, c: ma }) + ['Terras em Cucaú.', 'Livres os nascidos ali.', 'Os outros, devolvidos.'].map((t, i) => T(144, 62 + i * 22, `${i + 1}. ${t}`, { a: 'start', fs: 12.5, c: i == 2 ? vm : nv })).join('') + T(233, 128, 'assina: ____________', { fs: 11, c: '#8A94AB' }) + gente(66, 140, [vm, vd, az][q[3]], 3.2); return `<div class="fig">${SVG(360, 150, g)}</div>` + quadro('O que o papel lhe dá', q[1], az) + quadro('O que pensaria', '“' + q[2] + '”', lr) + quadro('Depois', 'Cucaú foi destruída em cerca de dois anos. Palmares resistiu até 1694.', '#66708A') + '<p style="font-size:12px;color:#66708A">Personagens e falas inventados; as cláusulas são as do acordo.</p>'; });
};
FW.eleitor = function (el) {
  const E = [[1824, 'Homens livres, com renda mínima. Escravizados e mulheres ficam fora. Analfabetos votam.', [1, 0, 0, 1, 0]], [1881, 'A lei passa a exigir <b>saber ler e escrever</b>: a grande maioria do país sai da lista.', [1, 0, 0, 0, 0]], [1891, 'República: cai a renda, fica a leitura. Só homens, a partir de 21 anos.', [1, 1, 0, 0, 0]], [1932, 'O Código Eleitoral reconhece o voto das <b>mulheres</b> e o voto secreto.', [1, 1, 1, 0, 0]], [1985, 'Os <b>analfabetos</b> voltam a votar, mais de cem anos depois.', [1, 1, 1, 1, 0]], [1988, 'Nova Constituição: a partir dos 16 anos, se quiser.', [1, 1, 1, 1, 1]]], L = [['homem', 'rico, lê'], ['homem', 'pobre, lê'], ['mulher', 'que lê'], ['homem', 'que não lê'], ['jovem', 'de 16']];
  cena(el, [{ id: 'k', r: 'ano', a: 0, b: 5, v: 0, fmt: v => E[v][0] }], s => { const e = E[s.k]; let g = R(0, 0, 360, 174, '#F5F7FC', { r: 8 }) + T(180, 26, e[0], { fs: 20 }); L.forEach((t, i) => { const x = 38 + i * 71, on = e[2][i]; g += gente(x, 112, on ? vd : '#C3CADB', 2.2) + T(x, 134, on ? 'vota' : 'fora', { fs: 13, c: on ? vd : vm }) + T(x, 152, t[0], { fs: 11, c: '#4B5570' }) + T(x, 166, t[1], { fs: 11, c: '#4B5570' }); }); return { f: [360, 174, g], n: `${e[1]}${s.k == 0 ? '<br>O “homem que não lê”, aqui, é livre e tem a renda exigida.' : ''}` }; });
};
// M8
FW.termos = function (el) {
  const C_ = ['O serviço pode mudar sem aviso.', 'Usamos o seu nome e a sua foto em anúncios.', 'Lemos os contatos do seu celular.', 'Como pagamento, você nos entrega o seu primeiro filho.', 'Vendemos os seus horários de sono a parceiros.', 'Brigas só serão julgadas em outro país.']; let e = 0, lidos = new Set(); const go = () => { if (e == 0) el.innerHTML = quadro('AmigoJá, a rede do momento', 'Entre agora! Todos os seus amigos estão aqui.', az) + '<div class="row"><button type="button" class="or" id="b_a">Li e aceito</button><button type="button" class="alt" id="b_l">Ler os termos</button></div>'; if (e == 1) el.innerHTML = `<p style="margin:4px 0">Toque em cada cláusula para lê-la de verdade.</p>` + C_.map((c, i) => `<button type="button" data-i="${i}" class="alt" style="display:block;width:100%;text-align:left;margin:6px 0;${lidos.has(i) ? 'font-weight:700;' : 'font-size:11px;opacity:.65;'}">${i + 1}. ${lidos.has(i) ? c : c.slice(0, 16) + '...'}</button>`).join('') + '<div class="row" style="margin-top:8px"><button type="button" class="or" id="b_a">Aceito</button><button type="button" id="b_n">Não aceito</button></div>'; if (e > 1) el.innerHTML = quadro(e == 2 ? 'Bem-vindo! Você aceitou:' : 'Você recusou', e == 2 ? '<b>' + C_.join('<br>') + '</b>' : 'E ficou de fora da rede em que estão todos os seus amigos. Foi uma recusa <b>livre</b>?', e == 2 ? vm : vd) + quadro('Conta', e == 2 ? `Das ${C_.length} cláusulas, você tinha lido ${lidos.size}. Na pesquisa, 98% aceitaram. A cláusula do filho não valeria em nenhum tribunal; e as <b>outras</b>?` : 'Consentir pede três coisas: saber, poder dizer não e poder sair sem castigo.', az) + '<div class="row"><button type="button" class="alt" id="b_z">Recomeçar</button></div>'; if (e < 2) $('b_a').onclick = () => { e = 2; go(); }; if (e == 0) $('b_l').onclick = () => { e = 1; go(); }; if (e == 1) { $('b_n').onclick = () => { e = 3; go(); }; el.querySelectorAll('[data-i]').forEach(q => q.onclick = () => { lidos.add(+q.dataset.i); go(); }); } if (e > 1) $('b_z').onclick = () => { e = 0; lidos = new Set(); go(); }; }; go();
};
FW.islandia = function (el) {
  const E = [['2008', 'Os bancos quebram, e o povo protesta.', 'a rua', 60], ['novembro de 2010', 'Cerca de 950 pessoas sorteadas discutem valores: igualdade, honestidade, justiça.', 'cidadãos sorteados', 75], ['2011', 'Um conselho de 25 pessoas, sem ser do parlamento, escreve o texto em quatro meses. Sugestões chegam pela internet.', '25 cidadãos e a internet', 85], ['20 de outubro de 2012', 'Consulta popular: cerca de 67% aprovam o texto como base.', 'os votantes', 95], ['2013', 'O parlamento não põe a proposta em votação. Vêm eleições, e ganham os adversários dela.', 'o parlamento', 15], ['depois', 'O texto segue na gaveta. A consulta não obrigava ninguém.', '?', 8]];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 5, v: 0, fmt: v => v + 1 }], s => { const e = E[s.k], g = R(0, 0, 360, 150, '#EAF1FA', { r: 8 }) + `<path d="M196 118 l34 -70 l16 26 l20 -40 l60 84z" fill="#8FA3C4" stroke="${nv}" stroke-width="2"/><path d="M257 52 l9 -18 l14 20 l-10 -4z" fill="#fff"/>` + R(24, 24, 92, 108, s.k > 3 ? '#C9B48A' : '#FFF7E8', { s: nv, w: 2 }) + (s.k > 3 ? R(24, 60, 92, 36, '#A88B55', { s: nv, w: 2 }) + C(70, 78, 5, nv) + R(38, 48, 64, 14, '#FFF7E8', { s: nv }) : T(70, 46, 'CONSTITUIÇÃO', { fs: 9.5 }) + Array.from({ length: s.k * 2 }, (_, i) => Ln(36, 60 + i * 11, 104 - (i % 3) * 10, 60 + i * 11, az, 2)).join('')) + R(130, 24, 18, 108, '#DDE2EE', { r: 4 }) + R(130, 24 + 108 * (1 - e[3] / 100), 18, 108 * e[3] / 100, e[3] > 50 ? vd : vm, { r: 4 }) + T(139, 146, 'força do povo', { fs: 10 }) + T(270, 140, e[0], { fs: 13 }); return { f: [360, 150, g], n: `${e[1]}<br><b>Quem decide aqui:</b> ${e[2]}` }; });
};
