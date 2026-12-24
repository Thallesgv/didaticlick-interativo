// FL12 · Racionalismo: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414';
const METO = [
  ['Vou ver primeiro se a impressora está na tomada.', 2, 'O mais simples vem antes.'],
  ['Isso eu ainda não vi com clareza: não vou afirmar.', 0, 'Só aceita o que não dá para duvidar.'],
  ['Separei o trabalho em pesquisa, escrita e figuras.', 1, 'Partiu em pedaços.'],
  ['Refiz a lista de compras antes de sair, para não faltar nada.', 3, 'Conferiu o conjunto.'],
  ['Aprendo a boiar, depois a bater as pernas, depois a respirar.', 2, 'Do simples ao composto.'],
  ['Que parte da conta de luz subiu: o chuveiro, a geladeira ou a tarifa?', 1, 'Dividiu a dificuldade.'],
  ['Todo mundo repete, mas ninguém sabe dizer como sabe.', 0, 'Falta clareza: não se aceita.'],
  ['Li o texto inteiro mais uma vez antes de enviar.', 3, 'Revisão geral.'],
  ['Antes das frações, vou garantir a divisão.', 2, 'Cada degrau apoia o seguinte.'],
  ['Contei os parafusos no começo e no fim.', 3, 'Enumerou para nada ficar de fora.']];
const DUVI = [
  ['Estou sentado perto do fogo.', 1, 'Os sentidos parecem firmes aqui, mas já sonhei isso.'],
  ['Aquela torre lá longe é redonda.', 0, 'De perto, era quadrada.'],
  ['Dois mais três são cinco.', 2, 'Vale até em sonho. Só o gênio a derrubaria.'],
  ['Eu estou pensando.', 3, 'Ser enganado já é pensar.'],
  ['Tenho duas mãos.', 1, 'No sonho também tenho.'],
  ['O quadrado tem quatro lados.', 2, 'Acordado ou dormindo, tem. Resta o gênio.'],
  ['Vi um conhecido do outro lado da avenida.', 0, 'De longe e depressa: quantas vezes não era?'],
  ['Eu existo, neste momento em que duvido.', 3, 'É o ponto firme.'],
  ['Estou lendo uma questão no celular.', 1, 'Há sonhos bem chatos.'],
  ['O remo dentro da água está torto.', 0, 'A água engana o olho.']];
const CORP = [
  ['“Pesei minha mala: 12 quilos.”', 0, 'Peso e tamanho são do que ocupa lugar.'],
  ['“Duvido que ele venha.”', 1, 'A dúvida não tem largura.'],
  ['“Meu joelho dói.”', 2, 'O joelho é corpo; a dor é sentida.'],
  ['“Meu cabelo cresceu dois centímetros.”', 0, 'Cresce sem consultar você.'],
  ['“Entendi por que o triângulo tem três lados.”', 1, 'Puro entendimento.'],
  ['“Estou com sede.”', 2, 'O corpo precisa, e alguém sente.'],
  ['“O coração bate 70 vezes por minuto.”', 0, 'Uma bomba, diria Descartes.'],
  ['“Decidi perdoar.”', 1, 'Um ato da vontade.'],
  ['“Fiquei com frio na barriga antes de falar.”', 2, 'Um pensamento mexe no estômago. Como? Elisabeth pergunta.'],
  ['“Imagino um número enorme.”', 1, 'O número é grande; o pensamento não ocupa espaço.']];
const TEST = [
  ['“O papagaio diz bom-dia toda vez que a porta abre.”', 0, 'Se abrirem à noite, dirá bom-dia.'],
  ['“A criança de 3 anos inventou uma palavra para o barulho do trator.”', 1, 'Linguagem nova e adequada.'],
  ['“Perdida, ela seguiu o rio, fez fogo e marcou as árvores.”', 2, 'Um problema novo atrás do outro.'],
  ['“A secretária eletrônica pede que você deixe recado.”', 0, 'Até para um engano.'],
  ['“O surdo explicou a piada em Libras, trocando o final.”', 1, 'Linguagem não é só voz. Descartes já notava isso.'],
  ['“O relógio acerta as horas melhor que qualquer pessoa.”', 0, 'E só faz isso. É exemplo dele.'],
  ['“Sem abridor, o rapaz usou a dobradiça da porta.”', 2, 'Adaptou um meio a um fim novo.'],
  ['“Perguntaram uma bobagem, e ela respondeu com outra, rimando.”', 1, 'Palavras arrumadas de modo novo.'],
  ['“O semáforo muda a cada 40 segundos, com ou sem carros.”', 0, 'Uma regra só.'],
  ['“Faltou farinha, e o cozinheiro mudou a receita toda.”', 2, 'A razão serve em qualquer situação.']];
const PEDR = [
  ['Fiquei com raiva dele porque ele me lembra alguém.', 1, 'Achou a mão que atirou.'],
  ['Comprei porque quis, ora!', 0, 'E por que quis?'],
  ['Quando durmo mal, acho todo mundo chato; hoje vou esperar.', 1, 'Conhece a causa e age com ela.'],
  ['É meu jeito, não tem explicação.', 0, 'Tudo tem; só não foi procurada.'],
  ['Notei que só quero o doce quando estou ansiosa.', 1, 'O desejo mostrou de onde vem.'],
  ['Me deu uma vontade do nada.', 0, 'Do nada, nada vem.'],
  ['Falei demais porque queria que gostassem de mim.', 1, 'Entender já muda a próxima conversa.'],
  ['Votei nele porque sim.', 0, 'A pedra também diria “porque sim”.'],
  ['Escolhi este curso sabendo que o meu avô me influenciou, e ainda o quero.', 1, 'Conhecer a causa não tira a escolha.'],
  ['Todo mundo postou, aí postei.', 0, 'Empurrada pela onda, sem notar.']];
const AFET = [
  ['Sinto-me bem, e a causa é ele.', 0, 'Alegria com a ideia de uma causa.'],
  ['Encolho por dentro, e a culpa é dela.', 1, 'Tristeza com a ideia de uma causa.'],
  ['Talvez a bolsa saia! Fico leve só de pensar.', 2, 'Alegria instável, com dúvida.'],
  ['E se o exame der ruim? Não consigo comer.', 3, 'Tristeza instável, com dúvida.'],
  ['A vizinha viajou, e eu fiquei amargo.', 4, 'Tristeza com o bem do outro.'],
  ['Quando a Gaby chega, a conversa melhora, e eu também.', 0, 'Ela é a causa da alegria.'],
  ['Só de ouvir o nome do rival, fecho a cara.', 1, 'Uma causa de fora para a tristeza.'],
  ['Não sei se passei, mas sonho com a lista.', 2, 'Falta certeza, sobra alegria.'],
  ['Meu irmão foi elogiado, e perdi a fome.', 4, 'O bem é dele; a tristeza, minha.'],
  ['Ouvi um barulho no quintal e gelei.', 3, 'Não sei o que é: a dúvida faz parte.']];
const RAZF = [
  ['Choveu ontem em Manaus.', 1, 'Podia não ter chovido.'],
  ['Um dia tem mais horas que a sua metade.', 0, 'O contrário não faz sentido.'],
  ['A Lua tem crateras.', 1, 'Podia ser lisa. Galileu precisou olhar.'],
  ['Se A é maior que B, B é menor que A.', 0, 'Basta entender as palavras.'],
  ['O número 8 é par.', 0, 'Em qualquer mundo.'],
  ['O ouro afunda na água.', 1, 'Descobriu-se olhando.'],
  ['Todo triângulo tem três ângulos.', 0, 'Está na própria ideia.'],
  ['A Independência do Brasil foi em 1822.', 1, 'A história podia ter sido outra.'],
  ['Quem é viúvo já foi casado.', 0, 'Negar é contradizer-se.'],
  ['Os gatos dormem muito.', 1, 'Um gato insone não é contraditório.']];
const RACI = [
  ['Posso duvidar de tudo, menos de que estou duvidando.', 0, 'O ponto firme.'],
  ['Explique-me como algo que não encosta pode empurrar.', 1, 'A pergunta de 1643.'],
  ['Você se diz livre porque não viu quem o empurrou.', 2, 'A pedra no ar.'],
  ['Se são iguais em tudo, por que uma está aqui e a outra ali?', 3, 'Razão suficiente, no jardim.'],
  ['Vire o cesto e examine maçã por maçã.', 0, 'O método.'],
  ['Não ria nem chore: procure a causa.', 2, 'Afetos como triângulos.'],
  ['Em vez de gritar, façamos a conta.', 3, '“Calculemos!”'],
  ['Prefiro admitir que a alma tenha matéria.', 1, 'Ela confessa isso na carta.'],
  ['Entre na máquina: verá peças, e nenhum sentir.', 3, 'O moinho.'],
  ['Fora do infinito não sobra lugar para mais nada.', 2, 'Uma só substância.']];

// M1
FW.cesto = function (el) {
  const N = 12; let P, on, modo = 0; const novo = () => { P = Array.from({ length: N }, () => 0); let k = 3; while (k) { const i = rnd(0, N - 1); if (!P[i]) { P[i] = 1; k--; } } on = new Set(); }; novo();
  const maca = (x, y, podre, op = 1) => `<g opacity="${op}">` + C(x, y, 17, podre ? '#9C6B3C' : '#D7363D', nv, 1.5) + (podre ? C(x + 5, y + 4, 5, '#5A3A1C') : '') + Ln(x, y - 16, x + 3, y - 24, ma, 3) + `<path d="M${x + 3} ${y - 22} q10 -7 14 1 q-8 6 -14 -1z" fill="${vd}"/></g>`;
  const go = () => { let g = R(0, 0, 360, 200, '#FFF7E8', { r: 8 }); if (!modo) { [[8, 64, 82], [9, 104, 78], [10, 146, 76], [11, 188, 78], [7, 230, 82]].forEach(([i, x, y]) => { g += maca(x + 34, y, on.has(i) && P[i]); }); g += `<path d="M76 88 h210 l-24 96 h-162z" fill="#C99A5B" stroke="${ma}" stroke-width="3"/>` + [0, 1, 2].map(i => Ln(84 + i * 7, 112 + i * 24, 278 - i * 7, 112 + i * 24, ma, 2)).join(''); } else P.forEach((p, i) => { const x = 36 + (i % 6) * 58, y = 62 + Math.floor(i / 6) * 84; g += `<g data-m="${i}" style="cursor:pointer">` + R(x - 26, y - 34, 52, 64, on.has(i) ? (p ? '#F9D5D8' : '#D7F0DF') : '#fff', { r: 8, s: '#C9CFDD' }) + maca(x, y, on.has(i) && p) + '</g>'; });
    const ach = [...on].filter(i => P[i]).length; el.innerHTML = `<div class="fig">${SVG(360, 200, g)}</div><div class="row" style="margin-top:8px"><button type="button" class="or" id="b_v">${modo ? 'Outro cesto' : 'Virar o cesto'}</button>${modo ? '' : '<button type="button" class="alt" id="b_c">Olhar por cima</button>'}</div>` + (modo ? quadro(`Examinadas: ${on.size} de ${N}. Podres: ${ach}`, on.size < N ? 'Toque em cada maçã. Achou uma podre? Continue: pode haver outra.' : 'Agora sim. As nove boas voltam; as três podres, não. Deu trabalho, e por isso se faz <b>uma vez na vida</b>.', on.size < N ? lr : vd) : on.size ? quadro('Por cima, cinco maçãs', (ach ? `Vi ${ach} podre${ach > 1 ? 's' : ''}.` : 'Nenhuma podre à vista. Tranquilo?') + ' As outras <b>sete</b> ficaram sem exame.', vm) : quadro('Doze maçãs', 'Há podres aí dentro? Olhe por cima ou vire o cesto.', lr));
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { on.add(+b.dataset.m); go(); }); $('b_v').onclick = () => { if (modo) { novo(); modo = 0; } else { modo = 1; on = new Set(); } go(); }; if ($('b_c')) $('b_c').onclick = () => { [7, 8, 9, 10, 11].forEach(i => on.add(i)); go(); }; }; go();
};
// M2
FW.duvida = function (el) {
  const X = [['a torre ao longe é redonda', 1], ['aquele é meu amigo, do outro lado da rua', 1], ['estou aqui, lendo', 2], ['tenho um corpo', 2], ['há um céu e uma Terra', 3], ['2 + 3 = 5', 3], ['eu penso; logo, existo', 9]];
  cena(el, [{ id: 'd', r: 'Até que degrau você sobe?', op: ['nenhuma dúvida', '1. sentidos', '2. sonho', '3. gênio'] }], s => { let g = R(0, 0, 360, 232, '#F5F7FC', { r: 8 }); X.forEach(([t, k], i) => { const cai = s.d >= k; g += `<g transform="translate(${cai ? 14 : 0} 0)">` + R(10, 10 + i * 31, 326, 25, cai ? '#F9D5D8' : '#D7F0DF', { r: 5 }) + T(20, 27 + i * 31, (cai ? '✗ ' : '✓ ') + t, { a: 'start', fs: 13, c: cai ? vm : vd }) + '</g>'; });
    return { f: [360, 232, g], n: ['Tudo parece firme. Suba um degrau.', 'Os sentidos já erraram de longe. Mas duvidar de que estou <b>aqui</b> seria loucura... ou não?', 'Quantas vezes sonhei que estava lendo? Não há sinal certo que separe o sonho da vigília. Ainda assim, no sonho, 2 + 3 são 5.', 'O gênio derruba o céu, a Terra e as contas. <b>Uma frase não cai</b>: para ser enganado, é preciso existir e pensar.'][s.d] }; });
};
FW.cera = function (el) {
  cena(el, [{ id: 'q', r: 'calor', a: 0, b: 10, v: 0 }], s => { const k = s.q / 10, w = 60 + 110 * k, h = 62 - 48 * k, col = `rgb(${244 - 10 * k},${200 + 20 * k},${96 + 60 * k})`; let g = R(0, 0, 360, 190, '#FFF7E8', { r: 8 }) + R(20, 152, 210, 8, '#66708A') + `<path d="M${125 - w / 2} 152 q0 ${-h} ${w * .22} ${-h} h${w * .56} q${w * .22} 0 ${w * .22} ${h}z" fill="${col}" stroke="${ma}" stroke-width="2"/>`; if (s.q) for (let i = 0; i < 5; i++) g += `<path d="M${72 + i * 26} 184 q-9 -12 0 ${-8 - 16 * k} q9 ${4 + 12 * k} 0 ${8 + 16 * k}z" fill="${lr}"/>`;
    const L = [['gosto', 'de mel', 'nenhum', .3], ['cheiro', 'de flores', 'sumiu', .4], ['cor', 'dourada', 'clara', .5], ['forma', 'de favo', 'espalhada', .6], ['ao tocar', 'dura, fria', 'mole, quente', .5], ['ao bater', 'faz som', 'muda', .6]]; L.forEach(([a, b, c, u], i) => { const m = k >= u; g += T(244, 26 + i * 27, a + ':', { a: 'start', fs: 10.5, c: '#66708A' }) + T(244, 39 + i * 27, m ? c : b, { a: 'start', fs: 13, c: m ? vm : vd }); });
    return { f: [360, 190, g], n: k < .3 ? 'Recém-tirada da colmeia. Os cinco sentidos a descrevem muito bem.' : k < .6 ? 'Alguns sinais já mudaram. Você diria que ela virou <b>outra</b> coisa?' : 'Nada da lista ficou. E você não hesita: <b>é a mesma cera</b>. Que sentido lhe contou isso? Nenhum, diz Descartes: foi o entendimento.' }; });
};
// M3
FW.espelho = function (el) {
  const mao = (x, y, ab, f, op = 1, d = '') => { let g = `<g transform="translate(${x} ${y}) scale(${f} 1)" opacity="${op}" fill="#E8B48A" stroke="${nv}" stroke-width="2"${d ? ` stroke-dasharray="${d}"` : ''}>`; g += `<rect x="-14" y="30" width="28" height="52"/>`; if (ab) g += [-15, -5, 5, 15].map((q, i) => `<rect x="${q - 4.5}" y="${-38 + Math.abs(i - 1.5) * 5}" width="9" height="42" rx="4.5"/>`).join('') + '<rect x="16" y="2" width="28" height="10" rx="5" transform="rotate(-34 16 6)"/>'; g += `<rect x="-21" y="-2" width="42" height="36" rx="12"/>`; if (!ab) g += [-14, -5, 5, 14].map(q => `<rect x="${q - 5}" y="-6" width="10" height="20" rx="5"/>`).join(''); return g + '</g>'; };
  cena(el, [{ id: 'e', r: 'O espelho', op: ['guardado', 'entre as mãos'] }, { id: 'm', r: 'A mão que ficou', op: ['fechada', 'aberta'] }], s => { let g = R(0, 0, 360, 190, '#F5F7FC', { r: 8 }) + mao(92, 74, s.m, 1); if (s.e) g += R(174, 12, 10, 160, '#9CC8EE', { s: nv }) + mao(264, 74, s.m, -1); else g += mao(264, 74, 0, -1, .4, '5 4'); g += T(92, 182, 'a mão que ficou', { fs: 12 }) + T(264, 182, s.e ? 'o reflexo' : 'a mão fantasma, fechada', { fs: 12 }); return { f: [360, 190, g], n: !s.e ? 'Não há mão ali, mas a pessoa a sente <b>apertada</b>, com as unhas cravadas. Não consegue abri-la: como abrir o que não existe?' : !s.m ? 'No espelho aparece uma mão inteira, também fechada. Agora <b>abra</b> a mão que ficou.' : 'Os olhos dizem ao cérebro: “a mão se abriu”. Em alguns pacientes, o aperto <b>cede</b>. A dor não estava no braço. Onde estava?' }; });
};
// M4
FW.hans = function (el) {
  let t0 = -1, alvo = 5, R0 = 5; cena(el, [{ id: 'k', r: 'Quem pergunta', op: ['sabe a resposta', 'não sabe'], on: () => { t0 = -1; } }, { id: 'v', r: 'Hans', op: ['vê a pessoa', 'usa viseiras'], on: () => { t0 = -1; } }, { id: 'p', bt: 'Perguntar outra conta', on: s => { const a = rnd(1, 4), b = rnd(1, 4); s.a = a; s.c = b; alvo = a + b; R0 = !s.k && !s.v ? alvo : (() => { let r = alvo; while (r == alvo) r = rnd(2, 11); return r; })(); t0 = s.t; } }], s => { const u = t0 < 0 ? 0 : Math.min(R0, Math.floor((s.t - t0) / 24)), fim = t0 >= 0 && u >= R0, ten = !s.k && t0 >= 0 && !fim; let g = R(0, 0, 360, 190, '#EAF3E6', { r: 8 }) + R(0, 158, 360, 32, '#C9B18A'); const lev = t0 >= 0 && !fim && (s.t - t0) % 24 < 12 ? 10 : 0; g += `<path d="M40 100 q0 -26 28 -26 h50 l26 -38 l8 -10 l5 9 l24 16 l-5 12 l-22 -1 l-16 32 v64 h-13 v-44 h-56 v44 h-13z" fill="#8A5A2B" stroke="${nv}" stroke-width="2" stroke-linejoin="round"/>` + C(162, 44, 2.6, '#fff') + (s.v ? R(154, 34, 16, 18, '#222', { r: 3 }) : '') + `<path d="M132 ${112 - lev} l22 ${18} l-6 26 h-11 l4 -22 l-14 -10z" fill="#8A5A2B" stroke="${nv}" stroke-width="2"/>` + gente(290, 158, ten ? vm : nv, 2) + (t0 >= 0 ? T(290, 74, s.k ? '?' : ten ? 'tensa...' : 'ufa!', { fs: 13, c: ten ? vm : vd }) : '') + T(200, 24, t0 < 0 ? 'faça uma pergunta' : `${s.a} + ${s.c} = ?`, { fs: 15 }) + T(214, 130, u ? `batidas: ${u}` : '', { fs: 14, c: ma });
    return { f: [360, 190, g], n: t0 < 0 ? 'Escolha as condições e pergunte. Teste as quatro combinações!' : !fim ? 'Hans bate o casco...' : R0 == alvo ? `Bateu ${R0} e parou. <b>Certo!</b> Repare na pessoa: ela relaxou bem na hora.` : `Bateu ${R0}. <b>Errado</b> (era ${alvo}). ${s.v ? 'Sem ver a pessoa, ele não sabe quando parar.' : 'Quem pergunta não sabia a resposta, e não relaxou em número nenhum.'}` }; }, true);
};
// M5
FW.pedra = function (el) {
  let t0 = -1; cena(el, [{ id: 's', r: 'A pedra sabe', op: ['só que voa', 'da mão que a lançou'] }, { id: 'f', r: 'empurrão', a: 3, b: 10, v: 7, on: () => { t0 = -1; } }, { id: 'g', r: 'direção', a: 25, b: 70, v: 50, u: '°', on: () => { t0 = -1; } }, { id: 'a', bt: 'Atirar', on: s => { t0 = s.t; } }], s => { const an = s.g * Math.PI / 180, V = 1.2 + s.f * .42, gr = .06, tv = 2 * V * Math.sin(an) / gr, q = t0 < 0 ? 0 : Math.min(tv, (s.t - t0) * 1.3), px = t => 52 + V * Math.cos(an) * t, py = t => 150 - V * Math.sin(an) * t + gr * t * t / 2, k = Math.min(1, 270 / (V * Math.cos(an) * tv), 118 / (V * V * Math.sin(an) ** 2 / 2 / gr)); const X = t => 52 + (px(t) - 52) * k, Y = t => 150 - (150 - py(t)) * k; let g = R(0, 0, 360, 200, '#DCEBFA', { r: 8 }) + R(0, 158, 360, 42, '#9CC58A') + gente(34, 160, s.s ? vm : '#8A94AB', 1.4); for (let i = 0; i <= 24; i++) { const u = q * i / 24; g += C(X(u), Y(u), 1.4, '#66708A'); } g += C(X(q), Y(q), 9, '#66708A', nv, 2) + C(X(q) - 3, Y(q) - 2, 1.4, '#fff') + C(X(q) + 3, Y(q) - 2, 1.4, '#fff'); const p = tv ? q / tv : 0; const fala = t0 < 0 ? '' : s.s ? 'fui lançada' : p < .5 ? 'quero subir!' : p < 1 ? 'agora quero descer' : 'escolhi pousar aqui'; if (fala) { const bx = Math.max(74, Math.min(286, X(q))), by = Math.max(20, Y(q) - 26); g += R(bx - 68, by - 14, 136, 20, '#fff', { r: 8, s: nv }) + T(bx, by, fala, { fs: 11.5 }); }
    return { f: [360, 200, g], n: t0 < 0 ? 'Atire a pedra e escute o que ela diz de si mesma.' : p < 1 ? 'Ouça...' : s.s ? 'Agora ela sabe da mão, da força e do ângulo. Continua pedra e não muda o voo. Uma <b>pessoa</b> que sabe, porém, ganha uma causa nova: o que entendeu.' : 'Cada “quis” dela já estava no <b>empurrão</b> e na <b>direção</b>. Mude os dois e ouça: ela dirá, de novo, que quis.' }; }, true);
};
// M6
FW.afetos = function (el) {
  folha(el, [{ id: 'k', r: 'A base', op: ['alegria', 'tristeza'] }, { id: 'c', r: 'A causa que vejo', op: ['nenhuma', 'alguém de fora', 'eu mesmo', 'o bem do outro'] }, { id: 'd', r: 'Certeza', op: ['já aconteceu', 'tenho dúvida'] }], s => { const A = [[['bom humor', 'Alegria sem dono. Aproveite.'], ['amor', 'Alegria + a ideia de alguém como causa.'], ['contentamento consigo', 'Vi que posso, e fui eu que fiz.'], ['simpatia, alegria pelo outro', 'O bem dele também me faz crescer. É o contrário da inveja.']], [['melancolia', 'Tristeza que não sabe de onde vem. Procure a causa.'], ['ódio', 'Tristeza + a ideia de alguém como causa.'], ['arrependimento', 'Fui eu. Dói; o que importa é entender por que fiz.'], ['inveja', 'O bem dele me encolhe. Tirou alguma coisa de mim?']]], D = [['esperança', 'Alegria instável. Traz sempre um medo escondido: e se não vier?'], ['medo', 'Tristeza instável. Traz uma esperança escondida: e se não for?']]; const [n, t] = s.d ? D[s.k] : A[s.k][s.c]; const h = s.d ? 26 : 44; let g = R(0, 0, 360, 110, s.k ? '#E6EAF5' : '#FFF1D6', { r: 8 }) + gente(110, 92, nv, 1.5) + T(110, 24, 'antes', { fs: 12, c: '#66708A' }) + `<polygon points="150,62 196,62 196,54 212,68 196,82 196,74 150,74" fill="${s.k ? vm : vd}"/>` + gente(256, 92, s.k ? vm : vd, s.k ? 1.5 - h / 90 : 1.5 + h / 110) + T(306, 24, 'depois', { fs: 12, c: '#66708A' }); return `<div class="fig">${SVG(360, 110, g)}</div>` + quadro(n[0].toUpperCase() + n.slice(1), t, s.k ? vm : vd) + quadro('E agora?', s.k ? 'Um afeto só perde para outro mais forte. <b>Entender</b> a causa já é uma alegria: aumenta o que você pode.' : 'A alegria que cresce com os <b>outros</b> dura mais que a que depende da sorte.', az); });
};
// M7
FW.folhas = function (el) {
  const F = [[30, 0, 5, .0, 0], [30, 0, 5, .02, 1], [31, 0, 5, 0, 0], [30, 2, 5, 0, 0], [30, 0, 5, 0, 2], [30, 0, 6, 0, 0]].map((f, i) => ({ w: f[0], c: f[1], n: f[2], d: f[3], m: f[4], i }));
  const folh = (f, x, y, z, det) => { const w = f.w * .55, h = 44; let g = `<g transform="translate(${x} ${y}) scale(${z}) rotate(${f.c})"><path d="M0 ${-h} C${w * 1.6} ${-h * .35} ${w * 1.3} ${h * .55} 0 ${h * .8} C${-w * 1.3} ${h * .55} ${-w * 1.6} ${-h * .35} 0 ${-h}z" fill="#7DB36B" stroke="#2E6B3A" stroke-width="1.6"/><path d="M0 ${-h + 4} V${h}" stroke="#2E6B3A" stroke-width="1.8"/>`; for (let i = 0; i < f.n; i++) { const yy = -24 + i * 52 / f.n; g += `<path d="M0 ${yy + 8} L${12} ${yy + (det ? f.d * 90 : 0)} M0 ${yy + 8} L-12 ${yy}" stroke="#2E6B3A" stroke-width="1"/>`; } if (det) { if (f.m == 1) g += C(8, 12, 1.5, '#6B4A2B'); if (f.m == 2) g += C(-9, -14, 1.7, '#EAF1FF', '#2E6B3A', .6); } return g + '</g>'; };
  let a = 0, b = 2, z = 1; const dif = () => { const p = F[a], q = F[b], L = []; if (p.w != q.w) L.push([1, 'uma é um pouco mais larga']); if (p.c != q.c) L.push([1, 'uma cresceu torta para a direita']); if (p.n != q.n) L.push([1, 'o número de nervuras não é o mesmo']); if (p.d != q.d) L.push([2, 'as nervuras da direita têm outra inclinação']); if (p.m != q.m) L.push([2, 'há uma marquinha que a outra não tem']); return L; };
  const go = () => { const same = a == b, L = dif().filter(x => x[0] < z); let g = R(0, 0, 360, 180, '#F1F7EC', { r: 8 }) + folh(F[a], 96, 92, [1, 1.35, 1.75][z - 1], z > 1) + folh(F[b], 264, 92, [1, 1.35, 1.75][z - 1], z > 1) + T(180, 172, ['a olho nu', 'com a lente', 'com o microscópio'][z - 1], { fs: 12, c: '#66708A' }); const O = F.map((_, i) => 'folha ' + (i + 1));
    el.innerHTML = '<p style="margin:6px 0 4px"><b>À esquerda</b></p>' + chipsQ('c_a', O, a) + '<p style="margin:6px 0 4px"><b>À direita</b></p>' + chipsQ('c_d', O, b) + '<p style="margin:6px 0 4px"><b>Olhar</b></p>' + chipsQ('c_z', ['a olho nu', 'lente', 'microscópio'], z - 1) + `<div class="fig">${SVG(360, 180, g)}</div>` + (same ? quadro('É a mesma folha!', 'Igual em tudo a si própria, e só a si própria. É a única dupla perfeita.', az) : L.length && z > 1 ? quadro('Diferentes', L.map(x => x[1]).join('; ')[0].toUpperCase() + L.map(x => x[1]).join('; ').slice(1) + '.', vd) : quadro(z == 1 ? 'Parecem iguais?' : 'Ainda iguais?', z < 3 ? 'Aumente o olhar antes de responder.' : 'Leibniz mandaria aumentar mais: alguma célula estará em outro lugar.', lr)); chipsOn('c_a', v => { a = v; go(); }); chipsOn('c_d', v => { b = v; go(); }); chipsOn('c_z', v => { z = v + 1; go(); }); }; go();
};
// M8
FW.moinho = function (el) {
  const N = ['moinho de vento', 'calculadora', 'cérebro'];
  cena(el, [{ id: 'o', r: 'A máquina', op: N }, { id: 'z', r: 'aumento', a: 0, b: 3, v: 0, fmt: v => ['de fora', 'à porta', 'lá dentro', 'de perto'][v] }], s => { let g = R(0, 0, 360, 200, '#F5F7FC', { r: 8 }); const eng = (x, y, r, w, c) => { let q = C(x, y, r, 'none', c, 5); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + s.t * w; q += Ln(x + (r - 2) * Math.cos(a), y + (r - 2) * Math.sin(a), x + (r + 7) * Math.cos(a), y + (r + 7) * Math.sin(a), c, 6); } return q + C(x, y, 4, c); };
    if (s.z < 2) { const k = s.z ? 1.5 : 1; g += `<g transform="translate(180 ${s.z ? 128 : 104}) scale(${k})">`; if (s.o == 0) { g += `<path d="M-26 62 l10 -90 h32 l10 90z" fill="#E9D9A8" stroke="${nv}" stroke-width="2"/>`; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + s.t * .015; g += Ln(0, -26, 52 * Math.cos(a), -26 + 52 * Math.sin(a), ma, 6); } } else if (s.o == 1) { g += R(-34, -56, 68, 112, nv, { r: 8 }) + R(-26, -48, 52, 22, '#CFE6C9', { r: 3 }) + T(20, -31, String(Math.floor(s.t / 30) % 100), { fs: 15, a: 'end' }); for (let i = 0; i < 12; i++) g += R(-26 + (i % 3) * 19, -18 + Math.floor(i / 3) * 18, 14, 12, '#fff', { r: 2 }); } else g += `<path d="M-52 10 q-10 -34 22 -46 q14 -18 38 -8 q30 -4 40 24 q16 22 -8 40 q-10 16 -36 10 q-14 10 -30 0 q-24 2 -26 -20z" fill="#F2B8B5" stroke="${nv}" stroke-width="2"/><path d="M-34 0 q14 -18 26 0 t26 0 t24 -4 M-20 20 q12 -12 24 0 t24 -2 M-20 -24 q12 -8 20 4 t24 -2" fill="none" stroke="#B5605C" stroke-width="2.5"/>`; g += '</g>'; g += gente(s.z ? 60 : 320, 188, lr, s.z ? 1.2 : .7); }
    else if (s.o == 2) { const K = [[60, 60], [150, 44], [250, 66], [320, 130], [210, 140], [100, 140]]; K.forEach((p, i) => { const q = K[(i + 1) % 6]; g += Ln(p[0], p[1], q[0], q[1], '#E3A39F', 4); const u = ((s.t * .012 + i * .3) % 1); g += C(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, 4, lr); }); K.forEach(p => g += C(p[0], p[1], s.z == 3 ? 20 : 13, '#F2B8B5', nv, 2)); g += gente(184, 122, nv, 1); }
    else { const c = s.o ? az : ma; g += eng(96, 76, 40, .012, c) + eng(190, 116, 40, -.012, c) + eng(280, 70, 34, .014, c) + (s.o ? [0, 1, 2].map(i => T(60 + i * 110, 186, ((s.t >> 4) + i) % 2 ? '1' : '0', { fs: 16, c: az })).join('') : '') + gente(334, 188, nv, 1); }
    return { f: [360, 200, g], n: [`De fora: ${['mói trigo', 'dá o resultado certo', 'alguém diz “estou com saudade”'][s.o]}. Aproxime-se.`, 'Já dá para entrar. Procure o lugar onde está o pensar.', ['Rodas que empurram rodas. Nenhuma sabe que há trigo.', 'Peças e sinais: liga, desliga. Nenhuma sabe que é uma conta.', 'Células e sinais que passam. Onde está a <b>saudade</b>?'][s.o], s.o == 2 ? 'Mais perto, só mais células. Falta algo na explicação ou o sentir é o <b>conjunto</b> inteiro funcionando, que de dentro não se vê?' : 'Mais perto, só mais peças. Leibniz conclui: o sentir não está nelas.'][s.z] }; }, true);
};
FW.libet = function (el) {
  let t0 = -1, tb = -1, L = []; cena(el, [{ id: 'q', r: 'quando notei a vontade', a: 0, b: 12, v: 2, fmt: v => v == 0 ? 'na hora' : (v / 10).toFixed(1).replace('.', ',') + ' s antes' }, { id: 'm', bt: 'Mexer agora', on: s => { tb = s.t; } }], s => { const a = s.t / 60 * 2 * Math.PI / 2.56 - Math.PI / 2; let g = R(0, 0, 360, 190, '#F5F7FC', { r: 8 }) + C(84, 92, 62, '#fff', nv, 3); for (let i = 0; i < 12; i++) { const u = i * Math.PI / 6; g += Ln(84 + 54 * Math.cos(u), 92 + 54 * Math.sin(u), 84 + 60 * Math.cos(u), 92 + 60 * Math.sin(u), nv, 2); } const aa = tb >= 0 ? tb / 60 * 2 * Math.PI / 2.56 - Math.PI / 2 : a; g += C(84 + 46 * Math.cos(aa), 92 + 46 * Math.sin(aa), 6, lr) + T(84, 176, tb >= 0 ? 'parado no toque' : 'o ponto dá voltas', { fs: 11 }); if (tb >= 0) { const X = v => 326 - v * 130; g += Ln(170, 120, 336, 120, nv, 2); const P = []; for (let i = 0; i <= 40; i++) { const v = 1.2 - i * .03; P.push([X(v), 112 - (v < .8 ? (0.8 - v) ** 1.6 * 62 : 0) + Math.sin(i * 1.9) * 2]); } g += Pt(P, az, 2.5) + Ln(X(0), 40, X(0), 128, vm, 2) + T(X(0) + 2, 34, 'mexeu', { fs: 11, c: vm, a: 'end' }) + Ln(X(s.q / 10), 66, X(s.q / 10), 128, vd, 2) + T(X(s.q / 10), 144, 'notei', { fs: 11, c: vd }) + T(172, 58, 'sinal do cérebro', { fs: 11, c: az, a: 'start' }) + T(X(.8), 160, 'começa', { fs: 11, c: az }); }
    return { f: [360, 190, g], n: tb < 0 ? 'Espere quanto quiser. Quando der vontade, toque em “Mexer agora” e repare no ponto do relógio.' : `Agora diga: quando você notou a vontade? No laboratório, as pessoas diziam uns 0,2 s antes. O sinal começava <b>antes disso</b>. ${s.q >= 8 ? 'Você marcou antes do sinal: quase ninguém marcava assim.' : 'Entre “notei” e “mexeu” sobra um tempinho: dá para dizer <b>não</b>.'} (A curva é um desenho, e não o seu cérebro.)` }; }, true);
};
