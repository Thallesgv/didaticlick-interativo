// FL07 · Filosofias helenísticas: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D';
const CONV = [
  ['É proibido arrotar à mesa.', 1, 'Em outros lugares e épocas, foi aceito.'],
  ['Todo ser humano precisa dormir.', 0, 'Nenhum povo dispensa o sono.'],
  ['A noiva se veste de branco.', 1, 'Em muitos lugares, usa vermelho.'],
  ['A água mata a sede.', 0, 'Vale para qualquer corpo humano.'],
  ['Segunda-feira é dia de trabalho.', 1, 'A própria semana de sete dias é combinada.'],
  ['Bebês choram quando têm fome.', 0, 'Em toda parte, sem ninguém ensinar.'],
  ['Quem tem o carro mais caro merece mais respeito.', 1, 'Diógenes latiria.'],
  ['O fogo queima a mão.', 0, 'Queima igual na Grécia e na Pérsia.'],
  ['Homem não chora.', 1, 'Aquiles chorava, e era herói.'],
  ['Papel colorido com um número vale um almoço.', 1, 'Só vale porque todos combinam que vale.']];
const DESE = [
  ['Quero ter mais seguidores que qualquer pessoa da escola.', 2, 'Sempre haverá quem tenha mais: não há limite.'],
  ['Quero um copo de água depois da corrida.', 0, 'Sem ele, o corpo sofre; com ele, a sede acaba.'],
  ['Quero experimentar aquela fruta que nunca provei.', 1, 'Agrada, mas viver sem ela não dói.'],
  ['Quero um amigo com quem possa falar de tudo.', 0, 'Para Epicuro, a amizade é necessária à felicidade.'],
  ['Quero que meu nome nunca seja esquecido.', 2, 'Vem da opinião, e não tem fim.'],
  ['Quero um teto que não pingue.', 0, 'Abrigo é necessário.'],
  ['Quero o hambúrguer com molho especial no sábado.', 1, 'Variar o prato agrada; a fome passaria com outro.'],
  ['Quero ser a pessoa mais rica do país.', 2, 'E depois, do mundo?'],
  ['Quero ver o mar nas férias.', 1, 'Um belo prazer, e se não der, vive-se bem.'],
  ['Quero mandar em todos os que me contrariam.', 2, 'O poder sem limite traz medo sem limite.']];
const REME = [
  ['Preciso de uma casa enorme para ser feliz.', 2, 'O que a natureza pede é pouco.'],
  ['Choveu na minha festa: é castigo do céu.', 0, 'A chuva tem causas naturais.'],
  ['Não consigo dormir pensando que um dia vou acabar.', 1, 'Quando ela chegar, você não a sentirá.'],
  ['Tenho pavor da vacina.', 3, 'Dor breve, e logo passa.'],
  ['Sem aquela marca de tênis, minha vida não anda.', 2, 'Um calçado comum faz o caminho.'],
  ['O cometa apareceu porque os deuses estão com raiva.', 0, 'Conhecer a natureza tira esse medo.'],
  ['E depois que eu morrer, como será não existir?', 1, 'Como era antes de nascer, diria Lucrécio.'],
  ['Não vou suportar o aparelho nos dentes.', 3, 'A dor longa costuma ser leve, e a gente se acostuma.'],
  ['Só serei feliz quando ganhar na loteria.', 2, 'Pão, água, amigos: já dá para começar.'],
  ['Se eu tiver um pensamento ruim, serei punido por um raio.', 0, 'Um ser feliz não vigia nem castiga.']];
const DEPE = [
  ['O que os outros vão achar da minha roupa.', 1, 'A opinião é deles.'],
  ['Cumprir o que prometi.', 0, 'É um ato meu. Se algo me impedir, ainda depende de mim tentar e avisar.'],
  ['O trânsito de hoje.', 1, 'Posso sair mais cedo; o trânsito, não o comando.'],
  ['Concordar ou não com uma ideia.', 0, 'Ninguém pode concordar no meu lugar.'],
  ['A família em que nasci.', 1, 'Não escolhi.'],
  ['Desejar o mal a alguém.', 0, 'O desejo é meu, e posso examiná-lo.'],
  ['Ser eleito representante da turma.', 1, 'Depende dos votos. A campanha honesta é que é minha.'],
  ['O modo como falo com quem me serve.', 0, 'É escolha minha, todos os dias.'],
  ['Ter um corpo sem nenhuma doença.', 1, 'Cuidar depende de mim; adoecer, muitas vezes, não.'],
  ['Reconhecer que errei.', 0, 'Pode custar, mas só eu posso fazê-lo.']];
const FATO = [
  ['Aquele professor me persegue.', 1, '“Persegue” interpreta. O que ele fez, exatamente?'],
  ['A aula começou às sete e dez.', 0, 'Um relógio confirma.'],
  ['Ela me olhou com desprezo.', 1, 'O olhar é fato; o desprezo é leitura sua.'],
  ['Tirei cinco na prova.', 0, 'Está escrito na folha.'],
  ['Tirar cinco é uma vergonha.', 1, 'O número não diz isso.'],
  ['Ele chegou vinte minutos depois do combinado.', 0, 'Dá para medir.'],
  ['Quem chega atrasado não me respeita.', 1, 'Talvez o ônibus tenha quebrado.'],
  ['Choveu no dia do passeio.', 0, 'Todos se molharam.'],
  ['O passeio foi um desastre.', 1, 'Houve quem adorasse a chuva.'],
  ['O grupo mudou de nome e eu não fui avisado.', 0, 'São dois acontecimentos. O que significam, ainda não se sabe.']];
const QUEM = [
  ['Escrevo este caderno só para mim, entre uma batalha e outra.', 2, 'As Meditações nasceram nas campanhas do Danúbio.'],
  ['Já fui propriedade de outro homem, e nem então ele mandou no meu juízo.', 1, 'Epicteto foi escravo em Roma.'],
  ['Lucílio, recebi a tua carta. Falemos de como tratas os teus escravos.', 0, 'São as Cartas a Lucílio.'],
  ['Fui professor de um príncipe que virou tirano.', 0, 'Sêneca educou Nero.'],
  ['Não escrevi nada. Foi um aluno que anotou as minhas aulas.', 1, 'Arriano salvou as aulas.'],
  ['Cuidado para não te tornares um César, tingido de púrpura.', 2, 'É um aviso dele a si mesmo.'],
  ['Expulso de Roma com os outros filósofos, abri escola em Nicópolis.', 1, 'O imperador Domiciano os expulsou.'],
  ['Mandei leiloar as joias do palácio para pagar a guerra.', 2, 'O leilão é do seu reinado.'],
  ['Acusam-me de ser rico e elogiar a pobreza. Ataco primeiro os meus próprios vícios.', 0, 'É a defesa dele em “Da vida feliz”.'],
  ['Li as aulas de um antigo escravo, e elas me guiam no trono.', 2, 'Marco Aurélio agradece a quem lhe emprestou Epicteto.']];
const MODO = [
  ['O mel me pareceu amargo no dia da febre.', 2, 'A pessoa é a mesma; o estado dela, não.'],
  ['Para a mosca, o lixo cheira a jantar.', 0, 'Outra espécie, outros sentidos.'],
  ['Da serra, a cidade parece um brinquedo.', 3, 'A distância muda o tamanho aparente.'],
  ['Ali, cumprimenta-se com um beijo; lá, isso é um escândalo.', 4, 'Mudou o povo, e não o gesto.'],
  ['Eu acho o coentro delicioso; para o meu irmão, tem gosto de sabão.', 1, 'Duas pessoas, dois sabores.'],
  ['O remo reto parece quebrado dentro da água.', 3, 'Muda o lugar em que ele está.'],
  ['Depois de comer chocolate, o suco ficou azedo.', 2, 'O estado da língua mudou.'],
  ['O cão ouve um apito que para nós é silêncio.', 0, 'O ouvido do cão alcança sons mais agudos.'],
  ['Comer com as mãos: lá é educação, aqui é falta dela.', 4, 'É o modo dos costumes.'],
  ['Guilherme sente frio na sala em que Manu sente calor.', 1, 'Mesma sala, pessoas diferentes.']];
const ESCO = [
  ['Antes de comprar, pergunto se vou querer sempre um maior.', 1, 'É o teste do limite.'],
  ['Fiz a minha parte. O resultado não é comigo.', 2, 'O arqueiro soltou a flecha.'],
  ['Todos riram da minha marmita. E daí? Quem inventou que marmita é feia?', 0, 'Natureza ou costume?'],
  ['Há bons argumentos dos dois lados; não vou fingir certeza.', 3, 'Suspender o juízo.'],
  ['Melhor pão com amigos que banquete com estranhos.', 1, 'Antes do que comer, pense com quem.'],
  ['O que me irrita não é a frase dele: é o que penso dela.', 2, 'Entre o fato e a emoção, um juízo.'],
  ['Se posso beber na mão, para que a caneca?', 0, 'Foi o que a criança ensinou a Diógenes.'],
  ['Parece-me assim, por ora. Amanhã posso examinar de novo.', 3, 'Aceita o que aparece, sem dogma.'],
  ['Não vou àquela festa: a dor de amanhã será maior que a diversão.', 1, 'É a conta dos prazeres.'],
  ['Perdi o emprego, e não a honestidade.', 2, 'Só a virtude é um bem.']];

// M1
FW.mochila = function (el) {
  const I = [['celular', 'Falar com quem está longe. E ser achado a qualquer hora.'], ['caneca', 'A criança bebeu nas mãos.'], ['remédio de uso diário', 'O corpo precisa: isto é natureza.'], ['roupa de marca', 'A roupa aquece; a marca, não.'], ['cobertor', 'Diógenes usava o manto dobrado.'], ['espelho', 'Para quem você se arruma?'], ['livro', 'Os cínicos diziam desprezar os livros, e escreveram vários.'], ['foto de alguém querido', 'Não serve para nada. Será?']]; let f = new Set(), u = -1;
  const go = () => { const n = I.length - f.size; el.innerHTML = `<div class="placar">Na mochila: ${n} de 8</div><div style="background:#EEF1F8;border-radius:8px;margin:8px 0"><div style="width:${n * 12.5}%;height:16px;border-radius:8px;background:${lr}"></div></div><div class="chips" id="mm">` + I.map((x, i) => `<button type="button" data-i="${i}" ${f.has(i) ? 'style="opacity:.4;text-decoration:line-through"' : ''}>${x[0]}</button>`).join('') + '</div>' + (u >= 0 ? quadro(I[u][0][0].toUpperCase() + I[u][0].slice(1) + (f.has(u) ? ': ficou para trás' : ': voltou'), I[u][1], '#C2560C') : '') + quadro('Balanço', n == 8 ? 'Mochila cheia. O que pesa mais nela: a coisa ou o medo de perdê-la?' : n > 4 ? 'Mais leve. Algum desses objetos fez falta de verdade ou só fez falta aos olhos dos outros?' : n > 1 ? 'Diógenes sorri. Agora repare nos que ficaram: por que justamente esses?' : n == 1 ? 'Sobrou um. Ele diz algo sobre você.' : 'Vazia! Mas alguém terá de lhe dar água, abrigo e remédio. A liberdade do cínico também se apoia nos outros.', vd); el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { u = +b.dataset.i; f.has(u) ? f.delete(u) : f.add(u); go(); }); }; go();
};
// M2
FW.conta = function (el) {
  const D = [['virar a noite numa série', [50, 60, 55, 30, -20, -55, -45, -30], 'O prazer foi real, e a conta também. O pior é que ela chega quando ninguém está rindo.'], ['jantar com amigos', [30, 55, 60, 50, 25, 20, 20, 25], 'Pouco gasto, e a lembrança continua dando prazer no dia seguinte.'], ['treinar', [-25, -35, -20, 20, 30, 35, 35, 30], 'Começa com dor e termina com prazer. Epicuro aceita essa troca.'], ['comer até não poder mais', [55, 60, 20, -40, -50, -25, -10, 0], 'Depois de matar a fome, o prazer não aumentou: só mudou, e virou dor.']];
  cena(el, [{ id: 'k', r: 'Hoje à noite', op: D.map(x => x[0]) }], s => { const v = D[s.k][1], x = i => 46 + i * 41, y = q => 80 - q; const so = v.reduce((a, b) => a + b); let g = R(30, 10, 316, 140, '#F6F8FD', { r: 6 }) + Ln(30, 80, 346, 80, '#8A94AB', 1.5) + T(34, 24, 'prazer', { fs: 11, a: 'start', c: vd }) + T(34, 146, 'dor', { fs: 11, a: 'start', c: vm }); v.forEach((q, i) => { g += R(x(i) - 13, q > 0 ? y(q) : 80, 26, Math.abs(q), q > 0 ? vd : vm, { r: 3, op: .75 }); }); g += T(107, 166, 'hoje à noite', { fs: 11 }) + T(271, 166, 'amanhã', { fs: 11 }) + Ln(189, 12, 189, 148, '#8A94AB', 1, '4 4'); return { f: [360, 174, g], n: `<b>Saldo: ${so > 20 ? 'mais prazer que dor' : so < -20 ? 'mais dor que prazer' : 'quase empate'}.</b> ${D[s.k][2]}<br><small>As alturas são inventadas. Como seria a sua curva?</small>` }; });
};
FW.pote = function (el) {
  cena(el, [{ id: 'q', r: 'vezes por mês', a: 0, b: 30, v: 4 }], s => { const q = s.q, z = q ? Math.round(100 * Math.pow(.93, q - 1)) : 0; let g = R(140, 60, 80, 62, '#E9C48A', { r: 10, s: nv, w: 2 }) + R(132, 46, 96, 18, '#C98A45', { r: 6, s: nv, w: 2 }) + T(180, 98, 'queijo', { fs: 14 }); const n = Math.round(z / 10); for (let i = 0; i < n; i++) { const a = Math.PI + Math.PI * (i + .5) / 10; g += Ln(180 + 66 * Math.cos(a), 52 + 40 * Math.sin(a) , 180 + 86 * Math.cos(a), 52 + 52 * Math.sin(a), lr, 4); } g += T(180, 142, q ? `gosto de cada pote: ${z}%` : 'sem queijo', { fs: 12 }); return { f: [360, 150, g], n: q == 0 ? 'Nenhum pote. Pão e água bastam, e a fome passa. Mas onde está a festa?' : q <= 2 ? '<b>É um banquete.</b> Foi assim que Epicuro o pediu: para quando quisesse festejar.' : q <= 10 ? 'Ainda é gostoso, mas já ninguém o chama de banquete.' : q < 26 ? 'Virou costume. Agora, sem ele, você reclama; com ele, nem percebe.' : '<b>Todo dia.</b> O queijo é o mesmo; quem mudou foi você. E, se faltar, vai doer: o prazer raro virou necessidade.' + '<br><small>A conta é um modelo inventado. O que na sua vida já foi festa e virou costume?</small>' }; });
};
// M3
FW.linha = function (el) {
  cena(el, [{ id: 'a', r: 'ano', a: 1800, b: 2200, v: 2025, fmt: v => '' + v }], s => { const x = v => 20 + (v - 1800) * .8, n = 2010, f = 2095, viv = s.a >= n && s.a <= f; let g = R(20, 56, 320, 14, '#DDE2EE', { r: 7 }) + R(x(n), 56, x(f) - x(n), 14, lr, { r: 7 }) + C(x(s.a), 63, 11, viv ? lr : '#8A94AB', '#fff', 3) + T((x(n) + x(f)) / 2, 92, 'uma vida', { fs: 12 }) + T(20, 92, '1800', { fs: 11, a: 'start' }) + T(340, 92, '2200', { fs: 11, a: 'end' }) + T(180, 32, viv ? 'há alguém para sentir' : 'ninguém para sentir', { fs: 15, c: viv ? '#C2560C' : '#66708A' }); return { f: [360, 104, g], n: s.a < n ? `Em ${s.a}, essa pessoa não existia. <b>Isso lhe fez falta?</b> Lucrécio diz que ninguém lamenta esse tempo.` : viv ? 'Aqui há sede e água, medo e riso. Para Epicuro, <b>todo o bem e todo o mal estão neste trecho</b>.' : `Em ${s.a}, ela já não existe. Lucrécio: é igual ao lado esquerdo. <b>Você concorda?</b> Uma diferença: à esquerda, nada lhe foi tirado; à direita, talvez sim.` + '<br><small>As datas da vida são só um exemplo.</small>' }; });
};
// M4
FW.divide = function (el) {
  const X = [['prova na sexta', 'estudar hoje; dormir bem; ler com calma cada questão', 'o que vai cair; a nota da turma; o humor de quem corrige'], ['briga com um amigo', 'pedir desculpas pela minha parte; ouvir', 'ele aceitar; o que os outros vão comentar'], ['jogo decisivo', 'treinar; jogar limpo; ajudar o colega que errou', 'o juiz; a chuva; o talento do outro time'], ['boato sobre mim', 'dizer a verdade a quem importa; pedir ajuda a um adulto; não espalhar outro', 'quem vai acreditar; quanto tempo dura'], ['doença na família', 'fazer companhia; ajudar em casa; perguntar aos médicos', 'o resultado do exame; o tempo da cura']];
  folha(el, [{ id: 'k', r: 'O problema', op: X.map(x => x[0]) }, { id: 'v', r: 'Mostrar', op: ['o que é meu', 'o que não é meu'] }], s => quadro(s.v ? 'Não depende de mim' : 'Depende de mim', '<ul style="margin:4px 0;padding-left:20px">' + X[s.k][1 + s.v].split('; ').map(t => `<li>${t}</li>`).join('') + '</ul>', s.v ? '#66708A' : vd) + quadro('Agora', s.v ? 'Para cada item desta lista, veja se há algo na outra que o <b>influencia</b>. Gaste ali a sua energia.' : 'Por qual destes você pode começar <b>hoje</b>? Repare que todos são verbos.'));
};
FW.arqueiro = function (el) {
  let tiro = null, n = 0, ac = 0;
  cena(el, [{ id: 'm', r: 'mira', a: 0, b: 100, v: 20, on: () => tiro = null }, { id: 'k', r: 'calma', a: 0, b: 100, v: 30, on: () => tiro = null }, { id: 's', bt: 'Soltar a flecha', on: s => { const v = rnd(-30, 30); tiro = { v, y: (100 - s.m) * .5 * (n % 2 ? 1 : -1) + v * .9 + (100 - s.k) * .12 }; n++; if (Math.abs(tiro.y) < 12) ac++; } }], s => {
    const bom = s.m >= 80 && s.k >= 70, Y = tiro ? Math.max(-66, Math.min(66, tiro.y)) : 0, hit = tiro && Math.abs(tiro.y) < 12; let g = [44, 29, 13].map((r, i) => C(300, 80, r, ['#fff', '#FFE1C7', lr][i], nv, 1.5)).join('') + `<path d="M40 36 Q78 80 40 124" fill="none" stroke="${nv}" stroke-width="4"/>` + Ln(40, 36, 40, 124, '#8A94AB', 1.5);
    if (tiro) { g += `<path d="M44 80 Q190 80 300 ${80 + Y}" fill="none" stroke="${az}" stroke-width="2" stroke-dasharray="6 5"/>` + C(300, 80 + Y, 5, vm, '#fff', 2) + T(170, 24, tiro.v ? `vento ${Math.abs(tiro.v)} ${tiro.v > 0 ? '↓' : '↑'}` : 'sem vento', { fs: 13, c: az }); } else g += Ln(44, 80, 150, 80, lr, 3);
    return { f: [360, 156, g], n: !tiro ? 'Ajuste o que é seu, mira e calma, e solte.' : `<b>${hit ? 'Acertou o alvo.' : 'A flecha saiu do centro.'}</b> ${bom ? (hit ? 'E o tiro foi bom. As duas coisas nem sempre andam juntas.' : 'Mas <b>o tiro foi bom</b>: você fez o que dependia de você. O estoico guarda o arco em paz.') : (hit ? 'Foi sorte: o vento corrigiu um tiro mal cuidado. O estoico não se orgulha.' : 'E havia mais a fazer: cuide da mira e da calma.')}<br><small>Tiros: ${n}. No centro: ${ac}.</small>` };
  });
};
// M5
FW.juizo = function (el) {
  const X = [['Riram quando você entrou.', ['Estão rindo de mim.', 'Alguém contou uma piada.', 'Não sei do que riem.'], ['vergonha e raiva', 'vontade de saber a piada', 'curiosidade, talvez um incômodo leve']], ['O ônibus foi embora na sua cara.', ['O motorista fez de propósito.', 'Ele tem horário a cumprir.', 'Tenho dez minutos livres.'], ['raiva', 'chateação passageira', 'calma']], ['Seu gol foi anulado.', ['Fui roubado!', 'Eu estava impedido.', 'Vou ver o lance depois.'], ['fúria', 'pena, e vontade de tentar outra vez', 'foco no jogo']]];
  let s = { f: 0, j: 0 }; el.innerHTML = '<p style="margin:8px 0 4px"><b>O fato</b></p>' + chipsQ('cf', X.map(x => x[0]), 0) + '<p style="margin:12px 0 4px"><b>O juízo</b></p><div id="cj"></div><div id="fo" style="margin-top:10px"></div>';
  const go = () => { const x = X[s.f]; $('cj').innerHTML = chipsQ('cjj', x[1], s.j); chipsOn('cjj', v => { s.j = v; go(); }); $('fo').innerHTML = quadro('A emoção que vem', `<span style="font-size:18px;color:#0E2354">${x[2][s.j]}</span>`, '#C2560C') + quadro('Repare', ['O fato não mudou. Este juízo diz <b>mais</b> do que o fato mostra. Que prova há dele?', 'Outro juízo, outra emoção. Também é só um palpite: pode ser examinado.', 'Este juízo fica do <b>tamanho do fato</b>. É o que o estoico treina.'][s.j], vd); }; chipsOn('cf', v => { s = { f: v, j: 0 }; go(); }); go();
};
FW.carroca = function (el) {
  cena(el, [{ id: 'r', r: 'resistência do cão', a: 0, b: 100, v: 70, fmt: v => v + '%' }], s => { const x = (s.t * 1.1) % 300, k = s.r / 100, cx = 150, dx = 96 - 34 * k, tr = 7 * k * Math.sin(s.t / 5); let g = R(0, 112, 360, 34, '#E6D8C0'); for (let i = 0; i < 9; i++) g += R(((i * 45 - s.t * 1.6) % 405 + 405) % 405 - 45, 126, 20, 4, '#C9AE86', { r: 2 }); const ro = a => C(a, 104, 16, 'none', nv, 4) + [0, 1, 2].map(i => { const t = s.t / 14 + i * Math.PI / 3; return Ln(a - 14 * Math.cos(t), 104 - 14 * Math.sin(t), a + 14 * Math.cos(t), 104 + 14 * Math.sin(t), nv, 1.5); }).join('');
    g += R(170, 58, 130, 34, '#D9A15B', { s: nv, w: 2, r: 4 }) + ro(196) + ro(274) + Ln(170, 84, dx + 22, 88 + (k < .3 ? 10 : 0), '#8A6414', 2.5); const y = 100; g += `<g transform="rotate(${k * 14} ${dx} ${y})"><ellipse cx="${dx}" cy="${y - 8}" rx="19" ry="9" fill="${lr}"/>` + C(dx + 20, y - 18 , 8, lr) + `<polygon points="${dx + 15},${y - 24} ${dx + 18},${y - 34} ${dx + 23},${y - 25}" fill="${nv}"/>` + C(dx + 23, y - 19, 1.6, nv) + [-13, -7, 8, 14].map((q, i) => Ln(dx + q, y - 2, dx + q + (k > .5 ? 7 : 6 * Math.sin(s.t / 5 + i * 1.6)), y + 12, lr, 4)).join('') + Ln(dx - 18, y - 10, dx - 28, y - 20 + tr, lr, 4) + '</g>';
    return { f: [360, 146, g], n: s.r < 20 ? '<b>Anda junto.</b> A vontade dele e o caminho coincidem. É isso que os estoicos chamam de viver de acordo com a natureza.' : s.r < 60 ? 'Reclama e vai. Gasta metade da força contra a corda.' : '<b>Arrastado.</b> Machuca-se, cansa-se e chega <b>ao mesmo lugar</b>, na mesma hora.' + '<br><small>E quando a corda pode ser cortada? Saber se é destino ou injustiça é a parte difícil.</small>' }; }, true);
};
// M6
FW.alto = function (el) {
  const N = [['a sala', '10 metros', 'A briga ocupa a sala inteira.'], ['o bairro', '1 quilômetro', 'Na rua, ninguém soube da briga.'], ['a cidade', '30 quilômetros', 'Milhares de pessoas também tiveram um dia ruim. E um dia bom.'], ['o país', '4 mil quilômetros', 'Já não se distingue ninguém.'], ['a Terra', '13 mil quilômetros', 'Uma bola azul. Todas as guerras da história aconteceram ali.'], ['o Sistema Solar', '9 bilhões de quilômetros', 'A Terra é um ponto.'], ['a galáxia', '100 mil anos-luz', 'O Sol é uma entre mais de cem bilhões de estrelas.']];
  cena(el, [{ id: 'z', r: 'altura', a: 0, b: 6, v: 0, fmt: v => N[v][0] }], s => { const z = s.z; let g = R(0, 0, 360, 170, z < 3 ? '#EAF1FF' : z == 3 ? '#CFE0F7' : '#0B1533', { r: 8 }); if (z == 0) g += gente(140, 130, lr, 2.2) + gente(220, 130, az, 2.2) + T(180, 40, 'você nem me ouviu!', { fs: 13 }); else if (z == 1) { for (let i = 0; i < 24; i++) g += R(18 + (i % 8) * 42, 18 + Math.floor(i / 8) * 50, 30, 34, i == 11 ? lr : '#B9C6E2', { r: 3 }); } else if (z == 2) { for (let i = 0; i < 260; i++) g += R((i * 47) % 352 + 2, (i * 83) % 162 + 2, 8, 6, i == 120 ? lr : '#9FB0D3', { r: 1 }); } else if (z == 3) g += `<path d="M150 20 L200 16 L236 44 L276 60 L262 96 L232 118 L212 150 L190 146 L186 112 L150 92 L112 78 L118 44z" fill="#8FBF9A" stroke="${vd}"/>` + C(236, 108, 2.5, lr); else if (z == 4) g += C(180, 85, 62, '#2F6FD0') + `<path d="M150 50 q24 -14 36 4 q-4 18 -18 20 q14 10 8 30 q-14 14 -18 -8 q-16 -18 -8 -46z M206 66 q22 -6 26 14 q-8 24 -22 18z" fill="#5BAA6B"/>`; else if (z == 5) { g += C(20, 85, 24, '#F7B500'); [40, 56, 74, 92, 150, 210, 270, 330].forEach((x, i) => g += C(x + 8, 85, [2, 3, 3, 2.5, 10, 8, 5, 5][i], ['#aaa', '#E9C48A', '#5AA0FF', '#D7623D', '#D9A15B', '#E9D3A0', '#9FD8E0', '#4B7BE5'][i])); g += T(82, 116, 'Terra', { fs: 11, c: '#fff' }); } else { for (let i = 0; i < 420; i++) { const a = i * .06 + (i % 2) * Math.PI, r = 5 + i * .17; g += C(180 + r * 2 * Math.cos(a) + (i * 7) % 11 - 5, 85 + r * .95 * Math.sin(a) + (i * 5) % 9 - 4, .7 + (i % 3) * .4, '#fff'); } g += C(180, 85, 9, '#FFE9B0'); }
    return { f: [360, 170, g], n: `<b>${N[z][0]}</b> (cerca de ${N[z][1]})<br>${N[z][2]}${z == 6 ? '<br>Marco Aurélio não conclui que nada importa. Conclui: já que é tudo tão breve, <b>aja bem agora</b>. Volte à sala: o que você diria?' : ''}` }; });
};
FW.circulos = function (el) {
  const N = ['eu', 'família', 'parentes', 'vizinhos', 'cidade', 'país', 'humanidade'];
  cena(el, [{ id: 'p', r: 'puxar', a: 0, b: 100, v: 0, fmt: v => v + '%' }], s => { const k = 1 - s.p * .0052; let g = ''; for (let i = 6; i >= 1; i--) { const r = (18 + i * 23) * k; g += C(180, 170, r, ['', '#FFD9B8', '#FFE6CF', '#E8F2E9', '#DCEBFB', '#E9ECF7', '#F4F6FB'][i], nv, 1.2) + (T(180, 170 - r + 13 * Math.max(.72, k), N[i], { fs: 12.5 * k })); } g += C(180, 170, 13 * Math.max(.6, k), lr) + T(180, 174, 'eu', { fs: 11 * Math.max(.7, k), c: '#fff' }); return { f: [360, 336, g], n: s.p < 15 ? 'Cada círculo está longe do outro. O que acontece no mais largo parece notícia de jornal.' : s.p < 60 ? '<b>Mais perto.</b> Hiérocles dá uma dica prática: mude os nomes. Chame os primos de irmãos, os tios de pais.' : s.p < 95 ? 'O desconhecido já é quase vizinho. O que você faria por um vizinho em apuros?' : '<b>Os círculos não sumiram</b>: ninguém ama o mundo inteiro como ama o irmão. Mas a distância diminuiu. Quem, para você, ainda está no círculo de fora?' }; });
};
// M7
FW.torre = function (el) {
  cena(el, [{ id: 'd', r: 'distância', a: 1, b: 100, v: 100, fmt: v => v * 20 + ' m' }], s => { const d = s.d, h = Math.min(150, 22 + 260 / (d * .35 + 1.4)), w = h * .5, x = 180 - w / 2, y = 156 - h, rx = d > 70 ? w * .48 : d > 40 ? w * .25 : 0; let g = R(0, 0, 360, 156, '#EAF1FF') + R(0, 156, 360, 18, '#CFE0C8'); if (d <= 2) { g = R(0, 0, 360, 174, '#E9C48A'); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) g += R(j * 54 - (i % 2) * 27, i * 23, 50, 19, '#D9A15B', { r: 3, s: '#B9803A' }); } else { g += R(x, y, w, h, '#E9C48A', { r: rx, s: nv, w: d > 60 ? 1 : 2 }); if (d <= 40) { for (let i = 0; i < 4; i++) g += R(x - 2 + i * (w + 4) / 4 + 1, y - 8, (w + 4) / 4 - 4, 10, '#E9C48A', { s: nv, w: 1.5 }); g += Ln(x + w * .34, y + 2, x + w * .34, 156, '#B9803A', 1.5) + R(x + w * .55, y + h * .3, w * .16, h * .14, nv, { r: 2 }); } }
    return { f: [360, 174, g], n: d <= 2 ? '<b>Colado à parede.</b> Nem redonda nem quadrada: só pedras. Então perto demais também engana?' : d <= 40 ? '<b>Quadrada.</b> Veem-se os cantos. “É esta a verdadeira”, diz o dogmático. “Por que esta distância, e não a outra?”, pergunta o cético.' : d <= 70 ? 'Os cantos se apagam. Em que metro ela deixou de ser quadrada?' : '<b>Redonda.</b> De longe, o olho não separa os cantos. Se você nunca chegasse perto, teria certeza.' }; });
};
// M8
FW.registro = function (el) {
  const X = [['Vou falar diante da turma', '“Vou travar, e todos vão rir.”', ['“Vai ser perfeito.”', '“Posso ficar nervoso e dar conta.”', '“Tanto faz a turma.”']], ['Meu amigo saiu com outros', '“Ele não liga mais para mim.”', ['“Ele tem outros amigos, e eu também posso ter.”', '“Nunca precisei dele.”', '“Com certeza vai me chamar amanhã.”']], ['Errei o passe no fim do jogo', '“Perdemos por minha culpa.”', ['“Foi culpa do goleiro.”', '“O futebol não vale nada.”', '“Errei um passe; o jogo teve muitos lances.”']]], CE = [1, 0, 2], F = [['Agrada, mas não cabe nos fatos: ninguém garante a perfeição. Se algo falhar, o tombo é maior.', 'Cabe nos fatos e deixa agir. É o pensamento <b>mais justo</b>.', 'Finge que não importa. Se não importasse, o coração não dispararia.'], ['Cabe nos fatos e abre uma saída. É o pensamento <b>mais justo</b>.', 'Troca a tristeza por orgulho, e não é verdade.', 'Promete o que você não sabe.'], ['Troca de culpado sem olhar os fatos.', 'Diminui o jogo para diminuir a dor. Você gosta dele, ou não doeria.', 'Reconhece o erro no tamanho certo. É o pensamento <b>mais justo</b>.']];
  let s = { k: 0, p: -1 }; el.innerHTML = '<p style="margin:8px 0 4px"><b>Situação</b></p>' + chipsQ('ck', X.map(x => x[0]), 0) + '<div id="fo" style="margin-top:10px"></div>';
  const go = () => { const x = X[s.k]; $('fo').innerHTML = quadro('Pensamento que veio', x[1], vm) + '<p style="margin:12px 0 4px"><b>Qual destes é o mais justo?</b></p>' + chipsQ('cp', x[2], s.p) + '<div class="row" style="margin-top:10px"><button class="or" id="ok" type="button">OK</button></div><div id="dm"></div>'; chipsOn('cp', v => { s.p = v; msg('dm', ''); }); $('ok').onclick = () => { if (s.p < 0) return msg('dm', 'Escolha um pensamento e toque em OK.', 'info'); const c = s.p == CE[s.k]; msg('dm', F[s.k][s.p], c ? 'ok' : 'bad'); }; }; chipsOn('ck', v => { s = { k: v, p: -1 }; go(); }); go();
};
FW.conselho = function (el) {
  const Q = ['cínico', 'epicurista', 'estoico', 'cético'], X = [['Não tenho a roupa certa para a festa', ['Certa para quem? Vá como está e veja quem ri. É um bom treino.', 'Você quer a roupa ou a companhia? A companhia já tem.', 'A opinião deles sobre a roupa não é sua. Ser boa companhia, sim.', 'Como sabe que vão reparar? Já perguntou a alguém?']], ['Discuti com meu pai', ['Disse a verdade ou só gritou? Franqueza não é grosseria.', 'Quanta paz essa briga lhe custa por dia? Fale com ele e durma bem.', 'Mudar o que ele pensa não depende de você. Pedir desculpas pelo grito depende.', 'Escreva a razão dele com a mesma força da sua. E agora?']], ['Não sei que profissão seguir', ['Tire da lista as que só servem para impressionar.', 'De quanto você precisa para viver bem? Talvez a escolha fique mais larga.', 'Escolha com cuidado e trabalhe bem. O mercado de daqui a dez anos não está nas suas mãos.', 'Ninguém tem certeza. Siga o que parece melhor, experimente e reveja.']], ['Recebi uma notícia espantosa', ['Quem ganha com o seu espanto?', 'Ela serve para viver melhor ou só para perder o sono?', 'O que há aqui para você fazer? Se nada, respire.', 'Não repasse ainda. Quem diz? Que provas dá? E o outro lado?']]];
  folha(el, [{ id: 'k', r: 'O problema', op: X.map(x => x[0]) }, { id: 'q', r: 'Quem responde', op: Q }], s => quadro(`O ${Q[s.q]} responde`, `<span style="font-size:17px;color:#0E2354">${X[s.k][1][s.q]}</span>`, ['#8A6414', vd, '#2457D6', '#7A3FB0'][s.q]) + quadro('Pense', ['O que ele ajuda a enxergar? E que sofrimento ele leva pouco a sério?', 'O conselho vale para uma pessoa. E se o problema for de todos?', 'Você separaria do mesmo jeito o que é seu e o que não é?', 'Quando é preciso decidir já, a dúvida ajuda ou atrapalha?'][s.q], '#C2560C'));
};
