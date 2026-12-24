// FL13 · Empirismo: experiências e bancos dos desafios (o item 0 é a questão da apostila)
const nv = '#0E2354', lr = '#F7821F', az = '#2457D6', vd = '#15803D', vm = '#D7263D', ma = '#8A6414';
const IDEI = [
  ['“Senti o cheiro da chuva.”', 0, 'Entrou pelo nariz e não se divide.'],
  ['“Imaginei um cavalo com asas.”', 2, 'Cavalo mais asas.'],
  ['“Percebi que estava duvidando.”', 1, 'Observou a própria mente.'],
  ['“Que azul bonito.”', 0, 'Uma cor só, pelos olhos.'],
  ['“Uma cidade embaixo do mar.”', 2, 'Cidade, água, dentro: montagem.'],
  ['“Sei o que é querer.”', 1, 'Só se aprende querendo e notando.'],
  ['“O gelo é frio.”', 0, 'O frio vem do tato.'],
  ['“Amizade.”', 2, 'Junta afeto, confiança, tempo, duas pessoas.'],
  ['“Notei que estava me lembrando da infância.”', 1, 'Lembrar é um ato da mente.'],
  ['“Um relógio de chocolate.”', 2, 'Dois tijolos conhecidos, uma parede nova.']];
const PODE = [
  ['“O limão é azedo.” O azedo é:', 1, 'Sem língua, há ácido, e não azedume.'],
  ['“O limão é redondo.” A forma redonda é:', 0, 'A figura está nele.'],
  ['“O fogo dói na mão.” A dor é:', 1, 'Ninguém acha que a dor está no fogo. Locke: com o calor é igual.'],
  ['“São três moedas.” O três é:', 0, 'O número não depende da língua nem do olho.'],
  ['“O céu está laranja.” O laranja é:', 1, 'Efeito da luz em quem vê.'],
  ['“A bola rola.” O movimento é:', 0, 'Rola com ou sem plateia.'],
  ['“A flauta é doce.” O som doce é:', 1, 'No ar há vibração.'],
  ['“O tijolo é maior que a moeda.” O tamanho é:', 0, 'Continua assim no escuro.'],
  ['“A pimenta arde.” O ardor é:', 1, 'Há pássaros que a comem sem sentir nada.'],
  ['“O dado tem seis faces.” As faces são:', 0, 'Forma e número.']];
const MESM = [
  ['“A mesma vela, derretida e refeita com a mesma cera.”', 0, 'Os mesmos grãos, outra forma.'],
  ['“A mangueira do quintal, de muda a árvore enorme.”', 1, 'Trocou quase toda a matéria; a vida seguiu.'],
  ['“Eu me lembro de ter mentido aos sete anos; aquele era eu.”', 2, 'Reconhece-se como autor.'],
  ['“O gato que era filhote e hoje é velho.”', 1, 'O mesmo organismo.'],
  ['“O príncipe que acorda na oficina.”', 2, 'O corpo é outro; a lembrança de si, não.'],
  ['“O anel fundido e transformado em brinco.”', 0, 'O ouro é o mesmo.'],
  ['“O bebê que você foi e o adulto que você é, sem lembrar.”', 1, 'O mesmo corpo vivo.'],
  ['“Acordei e continuei preocupado com o que pensava ontem.”', 2, 'A corrente atravessou o sono.'],
  ['“A água do copo, despejada na jarra.”', 0, 'As mesmas gotas em outro lugar.'],
  ['“A lagarta que virou borboleta.”', 1, 'Mudou de forma, e a vida é uma só.']];
const SERP = [
  ['Tire o gosto, a cor e a forma do pão: não sobra pão.', 1, 'A coisa é o conjunto das percepções.'],
  ['A forma está no pão; o gosto está em mim.', 0, 'Primárias e secundárias.'],
  ['Refuto assim! (E dá um chute.)', 2, 'O pé como argumento.'],
  ['A sensação começou sem mim: há uma causa lá fora.', 3, 'Tudo o que começa tem causa.'],
  ['Matéria que ninguém percebe? Essa palavra não quer dizer nada.', 1, 'Nega a matéria por trás.'],
  ['Não sei como são as coisas por dentro, mas sei que continuam lá.', 3, 'Conhece-as como causas.'],
  ['Há corpos feitos de partículas que não vemos.', 0, 'Aceita a matéria e as suas partes.'],
  ['Quem não crê na mesa, que tente atravessá-la!', 2, 'Apela à resistência, sem discutir.'],
  ['Quando saio, Deus continua a ver a árvore.', 1, 'O mundo não some, porque é sempre percebido.'],
  ['A experiência escreve no papel em branco.', 0, 'É a imagem dele.']];
const CAUS = [
  ['Tomei o chá e a gripe passou em sete dias.', 0, 'Sem chá, ela costuma passar em sete dias.'],
  ['Regamos metade dos vasos, com o mesmo sol e a mesma terra; só essa metade cresceu.', 1, 'Só a água mudou.'],
  ['Mudei de casa e comecei a ter sorte.', 0, 'Mudou muita coisa junto.'],
  ['Desliguei só esse disjuntor, e a luz da cozinha apagou. Liguei, e voltou.', 1, 'Tirou e repôs só um fator.'],
  ['O time ganhou depois que o presidente trocou de gravata.', 0, 'O pombo também girava.'],
  ['Passou um gato preto e, logo depois, tropecei.', 0, 'E os dias de gato sem tropeço?'],
  ['Sortearam mil pessoas: a metade que recebeu a vacina adoeceu bem menos.', 1, 'O sorteio iguala o resto.'],
  ['O novo prefeito assumiu, e choveu bastante.', 0, 'A chuva não votou.'],
  ['Assamos dois bolos iguais, um sem fermento. Só ele não cresceu.', 1, 'Comparação limpa.'],
  ['Desde que uso esta pulseira, durmo melhor.', 0, 'Talvez. O que mais mudou?']];
const CERT = [
  ['Todo solteiro é não casado.', 0, 'O contrário se contradiz.'],
  ['O Sol nascerá amanhã.', 1, 'O contrário é imaginável, mas toda a experiência é a favor.'],
  ['Vai chover no próximo feriado.', 2, 'Bem possível que não.'],
  ['Metade de cem é cinquenta.', 0, 'Basta pensar.'],
  ['Uma pedra solta no ar cai.', 1, 'Nunca falhou. Não é contradição pensar que falhe.'],
  ['O próximo carro a passar será branco.', 2, 'Um palpite.'],
  ['O fogo queima.', 1, 'Adão não saberia; nós sabemos.'],
  ['Um quadrado tem quatro lados.', 0, 'Está na ideia.'],
  ['Esse aplicativo ainda existirá daqui a vinte anos.', 2, 'Poucos duraram tanto.'],
  ['Todos os seres humanos morrem.', 1, 'Fato confirmadíssimo.']];
const EDEV = [
  ['Ele é rico, então deve pagar a conta.', 0, 'Falta dizer: “quem tem mais deve contribuir mais”.'],
  ['Sempre foi assim, logo deve continuar.', 0, 'Falta: “o costume deve ser mantido”. Deve?'],
  ['Mentir quebra a confiança. Não devemos quebrar a confiança. Logo, não devemos mentir.', 2, 'O valor foi dito, e a conclusão segue.'],
  ['A Lua é feita de queijo; é por isso que é amarela.', 1, 'Aqui o problema é o fato.'],
  ['É natural sentir raiva; então pode bater.', 0, 'Do que é natural não sai o que é permitido.'],
  ['Todos devem ter água limpa. Este bairro não tem. Logo, deve receber.', 2, 'Valor, fato e conclusão.'],
  ['Ela é mulher, então deve cozinhar.', 0, 'O valor escondido, escrito, envergonha quem o disse.'],
  ['As vacinas têm um microchip; cuidado com elas.', 1, 'O fato é falso.'],
  ['A maioria quer; logo, é o certo.', 0, 'Falta: “o que a maioria quer é certo”. Nem sempre!'],
  ['Prometi. Promessas devem ser cumpridas. Então devo ir.', 2, 'Nada escondido.']];
const EMPI = [
  ['Nada está na mente que não tenha vindo da experiência.', 0, 'O papel em branco.'],
  ['Você viu uma bola e depois a outra; o “tinha de” é seu.', 2, 'A necessidade vem do hábito.'],
  ['Uma mudança sem causa seria uma contradição.', 3, 'A razão vê, sem esperar o hábito.'],
  ['Uma cor que ninguém pode ver? Isso não é nada.', 1, 'Ser é ser percebido.'],
  ['Quem se lembra do trono é o príncipe, seja qual for o corpo.', 0, 'Pessoa é consciência.'],
  ['Procurei o meu eu e só achei fome e uma música.', 2, 'O feixe.'],
  ['Você passou do “é” ao “deve” sem avisar.', 2, 'O salto que ele denunciou.'],
  ['Algo continua lá fora, causando o que sinto quando volto.', 3, 'Contra Berkeley.'],
  ['Quando ninguém olha, Deus olha.', 1, 'Assim a árvore fica no pátio.'],
  ['Se fosse inato, a criança pequena já saberia.', 0, 'Contra as ideias inatas.']];

// M1
FW.montar = function (el) {
  const A = [['peixe', '#9CC8EE'], ['leão', '#E9B44C'], ['cavalo', '#B98A5A']], B = ['de gente', 'de águia', 'de peixe'], X = ['asas', 'um chifre', 'nada'];
  folha(el, [{ id: 'c', r: 'Corpo de', op: A.map(x => x[0]) }, { id: 'h', r: 'Cabeça', op: B, v: 1 }, { id: 'x', r: 'E mais', op: X }, { id: 'k', r: 'Cor', op: ['azul', 'roxo de bolinhas', 'uma cor que ninguém viu'] }], s => { const c = ['#8FB4F2', '#B79AE0', '#E3E7F2'][s.k]; let g = R(0, 0, 360, 180, '#EAF3E6', { r: 8 }) + '<g stroke="#0E2354" stroke-width="2.5" stroke-linejoin="round">'; if (s.x == 0) g += `<path d="M190 84 q30 -70 92 -62 q-14 16 -20 26 q-6 6 -18 12 q-4 12 -22 20z" fill="#fff"/>`; if (s.c == 0) g += `<path d="M120 100 q60 -46 130 0 l46 -30 v64 l-46 -28 q-70 44 -130 -6z" fill="${c}"/>`; else { g += [140, 158, 232, 250].map(x => R(x, 116, 11, 48, c, { s: nv, w: 2.5 })).join('') + `<ellipse cx="200" cy="100" rx="70" ry="30" fill="${c}"/><path d="M268 92 q34 -8 30 32" fill="none"/>` + (s.c == 1 ? C(299, 128, 7, ma, nv, 2) : `<path d="M298 118 l-8 30 l16 -4z" fill="${ma}"/>`); }
    const hx = 116, hy = 68; g += C(hx, hy, 26, s.h == 0 ? '#F2C9A0' : s.h == 1 ? '#fff' : '#9CC8EE', nv, 2.5) + (s.h == 0 ? `<path d="M92 60 q22 -34 48 0" fill="#5A3A1C"/><path d="M106 80 q8 6 16 0" fill="none"/>` : s.h == 1 ? `<path d="M94 62 l-26 12 l24 8z" fill="${lr}"/>` : `<path d="M90 72 l-10 -8 v18z M126 48 l14 -14 v24z" fill="#9CC8EE"/>`) + C(108, 64, 3, nv); if (s.x == 1) g += `<polygon points="104,44 112,10 122,42" fill="#FFE08A"/>`; g += '</g>'; if (s.k == 1) for (let i = 0; i < 9; i++) g += C(150 + (i % 5) * 24, 92 + Math.floor(i / 5) * 17, 4, '#fff'); if (s.k == 2) g += T(200, 106, '?', { fs: 40, c: '#8A94AB' });
    return `<div class="fig">${SVG(360, 180, g)}</div>` + quadro('Os tijolos', `corpo: já vi ${['um peixe', 'um leão, ao menos em foto', 'um cavalo'][s.c]}; cabeça: já vi ${['gente', 'águia, ao menos em foto', 'peixe'][s.h]}${s.x < 2 ? '; ' + ['asas: já vi num pássaro', 'chifre: já vi num boi'][s.x] : ''}.`, az) + quadro(s.k == 2 ? 'Travou!' : 'Você inventou a parede, e não os tijolos', s.k == 2 ? 'Tente mesmo. O que aparece é sempre mistura de cores que você já viu. A cor é ideia <b>simples</b>: não se monta.' : `Ninguém jamais viu este bicho${s.c == 1 && s.h == 1 && s.x == 0 ? ' (os gregos o chamavam de grifo)' : s.c == 0 && s.h == 0 ? ' (uma sereia sem braços!)' : ''}, e cada parte veio da <b>experiência</b>.`, s.k == 2 ? vm : vd); });
};
// M2
FW.moly = function (el) {
  const F = [['cubo', (x, y, r) => `<polygon points="${x - r},${y - r * .5} ${x},${y - r} ${x + r},${y - r * .5} ${x + r},${y + r * .6} ${x},${y + r * 1.1} ${x - r},${y + r * .6}" fill="#9CC8EE" stroke="${nv}" stroke-width="2.5"/>` + Pt([[x - r, y - r * .5], [x, y], [x + r, y - r * .5]], nv, 2) + Ln(x, y, x, y + r * 1.1, nv, 2), (a, r) => { const c = Math.cos(a), s = Math.sin(a), m = Math.max(Math.abs(c), Math.abs(s)); return r / m; }], ['esfera', (x, y, r) => C(x, y, r, '#F9B36B', nv, 2.5) + `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .3}" fill="none" stroke="${nv}" stroke-width="1.5"/>`, (a, r) => r], ['pirâmide', (x, y, r) => `<polygon points="${x},${y - r} ${x + r},${y + r * .6} ${x - r},${y + r * .6}" fill="#BFE0A8" stroke="${nv}" stroke-width="2.5"/>` + Pt([[x, y - r], [x + r * .35, y + r * .95], [x + r, y + r * .6]], nv, 2) + Ln(x + r * .35, y + r * .95, x - r, y + r * .6, nv, 2), (a, r) => { let m = 9; [[-Math.PI / 6], [Math.PI / 2], [7 * Math.PI / 6]].forEach(([n]) => { const c = Math.cos(a - n); if (c > 0) m = Math.min(m, .62 / c); }); return r * m; }]];
  let k = rnd(0, 2), fase = 0, esc = -1, P = [], ord = shuffle([0, 1, 2]); const go = () => { let g; if (!fase) { g = R(0, 0, 360, 190, '#0B1226', { r: 8 }) + P.map(p => C(p[0], p[1], 4, '#F9B36B')).join('') + T(180, 180, P.length ? 'as marcas mostram onde o dedo sentiu a borda' : 'passe o dedo por aqui', { fs: 12, c: '#C9D4F5' }); } else g = R(0, 0, 360, 190, '#F5F7FC', { r: 8 }) + ord.map((f, i) => `<g data-f="${f}" style="cursor:pointer">` + R(12 + i * 116, 20, 104, 130, esc == f ? '#FFE3C6' : '#fff', { r: 8, s: '#C9CFDD' }) + F[f][1](64 + i * 116, 86, 34) + '</g>').join('');
    el.innerHTML = `<div class="fig" id="mg" style="touch-action:none">${SVG(360, 190, g)}</div><div class="row" style="margin-top:8px">${fase ? '<button type="button" class="alt" id="b_o">Outra forma</button>' : '<button type="button" class="or" id="b_l">Acender a luz</button>'}</div>` + (!fase ? quadro('No escuro', `Arraste o dedo devagar por toda a área. ${P.length > 25 ? 'Você já tem uma ideia? Acenda a luz.' : 'Procure cantos.'}`, lr) : esc < 0 ? quadro('Agora com os olhos', 'Qual era a forma que você tocou?', lr) : quadro(esc == k ? 'Certo!' : `Era: ${F[k][0]}`, 'Você liga tato e visão desde bebê: fez a tradução sem notar. Os jovens de 2011, no primeiro dia, <b>quase chutavam</b>.', esc == k ? vd : vm));
    const sv = document.querySelector('#mg svg'); if (!fase) { const mv = e => { const b = sv.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 360, y = (e.clientY - b.top) / b.height * 190, dx = x - 180, dy = y - 88, d = Math.hypot(dx, dy), r = F[k][2](Math.atan2(dy, dx), 62); if (Math.abs(d - r) < 9 && !P.some(p => Math.hypot(p[0] - x, p[1] - y) < 5)) { P.push([x, y]); sv.insertAdjacentHTML('beforeend', C(x, y, 4, '#F9B36B')); } }; sv.onpointermove = mv; sv.onpointerdown = mv; $('b_l').onclick = () => { fase = 1; go(); }; } else { el.querySelectorAll('[data-f]').forEach(q => q.onclick = () => { if (esc < 0) { esc = +q.dataset.f; go(); } }); $('b_o').onclick = () => { k = rnd(0, 2); fase = 0; esc = -1; P = []; ord = shuffle([0, 1, 2]); go(); }; } }; go();
};
FW.bacias = function (el) {
  cena(el, [{ id: 'e', r: 'esquerda', a: 5, b: 45, v: 10, u: '°C' }, { id: 'm', r: 'do meio', a: 5, b: 45, v: 27, u: '°C' }, { id: 'd', r: 'direita', a: 5, b: 45, v: 42, u: '°C' }], s => { const co = v => { const k = (v - 5) / 40; return `rgb(${Math.round(90 + 150 * k)},${Math.round(170 - 30 * k)},${Math.round(240 - 150 * k)})`; }, dz = a => { const q = s.m - a; return Math.abs(q) < 3 ? 'igual' : q > 12 ? 'QUENTE!' : q > 0 ? 'morna' : q < -12 ? 'FRIA!' : 'fresca'; }; let g = R(0, 0, 360, 190, '#F5F7FC', { r: 8 }); [['e', 62], ['m', 180], ['d', 298]].forEach(([k, x]) => g += `<path d="M${x - 50} 120 q4 48 30 48 h40 q26 0 30 -48z" fill="#fff" stroke="${nv}" stroke-width="2.5"/><ellipse cx="${x}" cy="120" rx="50" ry="13" fill="${co(s[k])}" stroke="${nv}" stroke-width="2.5"/>`); const h = (x, c) => `<path d="M${x - 9} 118 v-46 q0 -9 9 -9 q9 0 9 9 v46z" fill="#E8B48A" stroke="${nv}" stroke-width="2"/>`; g += h(166) + h(196); [[62, 166, s.e, 74], [298, 196, s.d, 286]].forEach(([x0, x1, v, tx]) => { g += `<path d="M${x0} 100 Q${(x0 + x1) / 2} 34 ${x1} 62" fill="none" stroke="#8A94AB" stroke-width="1.5" stroke-dasharray="4 4"/>`; const t = dz(v); g += R(tx - 44, 16, 88, 24, t.includes('QU') || t == 'morna' ? '#FAD7C0' : t == 'igual' ? '#DDE2EE' : '#CFE2F8', { r: 8, s: nv }) + T(tx, 33, t, { fs: 13 }); }); const a = dz(s.e), b = dz(s.d);
    return { f: [360, 190, g], n: a == b ? 'As duas mãos concordam, porque vieram de temperaturas parecidas. Mude uma delas.' : `A <b>mesma</b> água, a ${s.m} °C: uma mão diz “${a.toLowerCase().replace('!', '')}”, e a outra, “${b.toLowerCase().replace('!', '')}”. O termômetro diz um número só. O que é da água e o que é de quem sente?` }; });
};
// M3
FW.troca = function (el) {
  folha(el, [{ id: 'm', r: 'Memórias do príncipe', op: ['ficam no palácio', 'vão para o sapateiro', 'nos dois'], v: 1 }, { id: 'j', r: 'Jeito de ser do príncipe', op: ['fica no palácio', 'vai para o sapateiro'] }, { id: 'c', r: 'O príncipe cometera um crime. Quem responde?', op: ['o corpo do palácio', 'o homem da oficina'] }], s => { let g = R(0, 0, 360, 170, '#F5F7FC', { r: 8 }); [[96, 0], [264, 1]].forEach(([x, i]) => { const mem = i ? s.m > 0 : s.m != 1, jei = i ? s.j == 1 : s.j == 0; g += gente(x, 146, i ? ma : az, 2.2) + (i ? R(x - 17, 104, 34, 28, '#C99A5B', { r: 3, s: nv }) : `<path d="M${x - 13} 70 l-3 -16 l9 8 l7 -10 l7 10 l9 -8 l-3 16z" fill="#E9B44C" stroke="${nv}"/>`) + `<ellipse cx="${x + 46}" cy="42" rx="42" ry="24" fill="${mem ? '#FFE3C6' : '#fff'}" stroke="${nv}"/>` + T(x + 46, 40, mem ? 'o trono...' : i ? 'a oficina...' : '...', { fs: 11 }) + T(x + 46, 53, jei ? 'gosta de mandar' : i ? 'gosta de couro' : 'outro jeito', { fs: 9, c: '#66708A' }) + T(x, 163, i ? 'na oficina' : 'no palácio', { fs: 12 }); if (s.c == i) g += R(x - 34, 60, 68, 90, 'none', { s: vm, w: 3, r: 8 }); }); const lk = s.m == 1 ? 1 : s.m == 0 ? 0 : -1;
    return `<div class="fig">${SVG(360, 170, g)}</div>` + quadro('Locke', lk < 0 ? '<b>Dois</b> homens se lembram do trono. Pela memória, os dois são o príncipe, e um só não pode ser dois. A minha teoria está em apuros.' : `A pessoa do príncipe está ${lk ? 'na oficina' : 'no palácio'}: é lá que alguém se lembra dos atos dele.` + (s.c == lk ? ' Você prendeu quem se reconhece no crime.' : ' Você prendeu alguém que <b>não se lembra</b> de nada. Justo?'), lk < 0 ? vm : az) + quadro('Uma vizinha', s.j == (lk < 0 ? 1 : lk) ? 'Lembra-se de tudo e age como ele: já não tenho dúvida.' : 'Lembra-se de uma vida e age como quem viveu outra. Quem é, então: o que lembra ou o que faz?', '#C2560C') + quadro('O juiz', 'No tribunal, só vejo rostos e digitais. Se alguém disser “hoje eu era outro”, como vou saber?', '#66708A'); });
};
// M4
FW.cereja = function (el) {
  const Q = [['vermelho', 'cor'], ['doce e azedo', 'gosto'], ['macio', 'tato'], ['redondo', 'forma'], ['frio', 'temperatura'], ['cheiro', 'cheiro']], off = new Set();
  const go = () => { const h = i => !off.has(i), n = off.size; let g = R(0, 0, 360, 170, '#FFF7E8', { r: 8 }); if (n < 6) { const cor = h(0) ? '#D7263D' : '#DDE2EE'; g += (h(3) ? C(180, 100, 42, cor, h(2) ? '#7A1020' : '#8A94AB', 2.5) : `<path d="M140 96 q8 -50 44 -30 q48 -14 38 26 q22 40 -26 42 q-34 22 -44 -8 q-24 -10 -12 -30z" fill="${cor}" opacity=".6"/>`) + (h(2) ? `<path d="M156 84 q8 -16 22 -18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` : '') + (h(3) ? `<path d="M180 60 q4 -30 34 -42" fill="none" stroke="${vd}" stroke-width="4"/>` : '') + (h(5) ? `<path d="M240 78 q10 -10 0 -20 q-10 -10 0 -20 M256 84 q10 -10 0 -20 q-10 -10 0 -20" fill="none" stroke="#C9A877" stroke-width="2.5"/>` : '') + (h(4) ? T(108, 60, '❄', { fs: 22, c: az }) : '') + (h(1) ? T(108, 122, 'hum!', { fs: 17, c: lr }) : ''); } else g += T(180, 92, '(nada)', { fs: 18, c: '#8A94AB' });
    el.innerHTML = `<div class="fig">${SVG(360, 170, g)}</div><div class="chips">` + Q.map((q, i) => `<button type="button" data-i="${i}" class="${h(i) ? 'on' : ''}">${q[0]}</button>`).join('') + '</div>' + quadro(n == 0 ? 'Uma cereja' : n < 6 ? `Tirou ${n} de 6` : 'E a matéria?', n == 0 ? 'Vermelha, doce, macia, redonda, fria, cheirosa. Tire uma por uma.' : n < 6 ? (h(3) ? 'Ainda há alguma coisa? Locke diria: “a forma fica, ela está na coisa”. Tire a forma também.' : 'Berkeley: “A forma também só a conheço vendo e tocando.”') : 'Berkeley: “Procure, atrás das qualidades, a cereja <b>em si</b>. Achou?” Locke: “Havia algo ali que as segurava. Não sei dizer o quê.”', n == 6 ? vm : lr); el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; off.has(i) ? off.delete(i) : off.add(i); go(); }); }; go();
};
FW.quarto = function (el) {
  let h = 0; cena(el, [{ id: 'p', r: 'A porta', op: ['aberta', 'fechada'], on: s => { if (!s.p) h++; } }, { id: 'e', r: 'Quem explica', op: ['Berkeley', 'Locke', 'Shepherd', 'um cético'] }], s => { const v = Math.min(5, h); let g = R(0, 0, 360, 190, '#E6EAF5', { r: 8 }); if (!s.p) { g += R(70, 16, 220, 158, '#FFF7E8', { s: nv, w: 3 }) + R(196, 36, 60, 46, '#BFE0F5', { s: nv, w: 2 }) + `<path d="M150 172 l-10 -34 h40 l-10 34z" fill="${ma}"/>` + Ln(160, 138, 160, 96 - v * 9, vd, 4); for (let i = 0; i < 2 + v; i++) g += `<ellipse cx="${160 + (i % 2 ? 13 : -13)}" cy="${126 - i * 11}" rx="12" ry="5.5" fill="${vd}"/>`; g += C(232, 158, 12, '#B98A5A', nv, 1.5) + Ln(222, 153, 242, 163, '#fff', 1.5) + gente(320, 178, lr, 1.6); } else g += R(70, 16, 220, 158, '#B98A5A', { s: nv, w: 3 }) + R(92, 34, 78, 122, 'none', { s: ma, w: 3 }) + R(190, 34, 78, 122, 'none', { s: ma, w: 3 }) + C(278, 98, 6, '#FFD166', nv) + gente(320, 178, lr, 1.6) + T(180, 104, '?', { fs: 46, c: '#fff' });
    return { f: [360, 190, g], n: s.p ? ['“O vaso continua, porque é percebido por <b>Deus</b>, que nunca pisca.”', '“O vaso continua: é um corpo, com forma e tamanho, haja ou não quem olhe.”', '“Quando eu voltar, terei as mesmas sensações. Algo ali dentro continua pronto para <b>causá-las</b>.”', '“Você não sabe. Só sabe do que viu antes e do que verá depois.”'][s.e] : h ? 'Voltou, e a planta <b>cresceu</b>! Se ela só existisse quando você olha, quem a fez crescer? Feche de novo e ouça outra explicação.' : 'Um vaso, uma janela, uma bola. Feche a porta.' }; });
};
// M5
FW.bilhar = function (el) {
  let t0 = -1, n = 0, estr = 0; cena(el, [{ id: 'q', r: 'O que você aposta', op: ['a vermelha sai', 'a branca volta', 'as duas param', 'a vermelha voa'], on: () => { t0 = -1; } }, { id: 'm', r: 'O mundo', op: ['o de sempre', 'um em que tudo é possível'], on: () => { t0 = -1; } }, { id: 'j', bt: 'Tacada', on: s => { t0 = s.t; n++; estr = s.m ? rnd(1, 3) : 0; } }], s => { const u = t0 < 0 ? 0 : (s.t - t0) / 40, a = Math.min(1, u), d = Math.max(0, Math.min(1, u - 1)); let g = R(0, 0, 360, 170, '#8A5A2B', { r: 10 }) + R(14, 14, 332, 142, '#2E8B57', { r: 4 }); let bx = 60 + 118 * a, vx = 200, vy = 90; if (estr == 0) { vx += 110 * d; bx += 10 * d; } else if (estr == 1) bx -= 100 * d; else if (estr == 3) { vy -= 60 * d; vx += 10 * d; } g += C(bx, 90, 11, '#fff', nv, 1.5) + C(vx, vy, 11 + (estr == 3 ? 4 * d : 0), '#D7263D', nv, 1.5) + (a == 1 && d < .15 ? T(189, 66, 'toc!', { fs: 14, c: '#fff' }) : ''); if (t0 < 0) g += T(180, 136, 'aposte e bata', { fs: 13, c: '#fff' });
    const fim = d >= 1; return { f: [360, 170, g], n: t0 < 0 ? 'Antes de bater, tente imaginar <b>cada</b> aposta. Alguma é impossível de imaginar? Nenhuma!' : !fim ? 'Olhe bem: o que você vê?' : `Você viu: contato, depois ${['a vermelha saindo', 'a branca voltando', 'as duas paradas', 'a vermelha voando'][estr]}. ${s.q == estr ? 'Acertou a aposta. ' : ''}${estr ? 'Estranho? Só porque o hábito esperava outra coisa. <b>Contradição</b>, não há.' : n > 3 ? `Com ${n} tacadas, a espera ficou firme em <b>você</b>. A mesa continua a mesma.` : 'Viu algum “<b>tinha de</b>” em cima da mesa?'}` }; }, true);
};
FW.pombo = function (el) {
  const B = ['girar', 'bicar a parede', 'erguer a asa', 'curvar a cabeça']; let t = 0, com = 0, H = [], ult = -1, tm = null, rev = false, ang = 0; const L = 8;
  el.innerHTML = '<div class="fig" id="fg"></div><div class="chips" id="ch">' + B.map((b, i) => `<button type="button" data-i="${i}">${b}</button>`).join('') + '</div><div class="row" style="margin-top:8px"><button type="button" class="or" id="b_r">Já sei! Mostrar</button><button type="button" class="alt" id="b_z">Recomeçar</button></div><div class="nota" id="nt"></div>';
  const des = () => { let g = R(0, 0, 360, 180, '#E6EAF5', { r: 8 }) + R(40, 12, 280, 156, '#fff', { s: nv, w: 3 }) + R(268, 104, 44, 34, nv, { r: 4 }) + (com ? [0, 1, 2, 3].map(i => C(276 + i * 9, 132, 3.5, '#F7C948')).join('') : ''); const a = ult; g += `<g transform="translate(150 112) ${a == 0 ? `scale(${ang % 2 ? -1 : 1} 1)` : ''} ${a == 3 ? 'rotate(18)' : ''}"><ellipse cx="0" cy="0" rx="42" ry="24" fill="#9AA3B5" stroke="${nv}" stroke-width="2"/><path d="M-40 -2 l-30 -10 l6 22z" fill="#7F899E" stroke="${nv}" stroke-width="2"/>` + C(a == 1 ? 50 : 40, -26, 14, '#7FA08F', nv, 2) + C(a == 1 ? 55 : 45, -29, 2.4, lr) + `<polygon points="${a == 1 ? 63 : 53},-29 ${a == 1 ? 77 : 67},-24 ${a == 1 ? 63 : 53},-21" fill="${lr}"/><path d="${a == 2 ? 'M-20 -14 q0 -44 34 -44 q-2 28 -12 44z' : 'M-22 -10 q22 -12 34 6 q-14 14 -34 -6z'}" fill="#7F899E" stroke="${nv}" stroke-width="2"/>${Ln(-6, 23, -6, 42, lr, 3)}${Ln(10, 23, 10, 42, lr, 3)}</g>`; $('fg').innerHTML = SVG(360, 180, g); };
  const nota = () => { const c = H.filter(h => h == ult).length; $('nt').innerHTML = rev ? `A comida cai a cada <b>${L} segundos</b>, faça você o que fizer. Os botões não servem para nada! Antes de cada milho, você tinha feito: ${H.length ? H.map(h => h < 0 ? 'nada' : B[h]).join(', ') : 'nada'}. Achou um padrão? O pombo também achava.` : com ? `<b>Milho!</b> ${ult < 0 ? 'E você não fez nada...' : `Logo depois de “${B[ult]}”${c > 1 ? `, já pela ${c}ª vez` : ''}. Será isso?`}` : `Milhos: ${H.length}. O que será que faz a comida cair? Teste.`; };
  $('ch').querySelectorAll('button').forEach(b => b.onclick = () => { ult = +b.dataset.i; ang++; $('ch').querySelectorAll('button').forEach(x => x.className = x == b ? 'on' : ''); com = 0; des(); nota(); }); $('b_r').onclick = () => { rev = true; nota(); }; $('b_z').onclick = () => { rev = false; H = []; t = 0; com = 0; ult = -1; des(); nota(); }; des(); nota();
  clearInterval(window.__pb); window.__pb = setInterval(() => { t++; if (t % L == 0) { com = 1; if (H.length < 12) H.push(ult); des(); if (!rev) nota(); } else if (t % L == 3 && com) { com = 0; des(); if (!rev) nota(); } }, 1000);
};
// M6
FW.galinha = function (el) {
  cena(el, [{ id: 'd', r: 'dias', a: 0, b: 300, v: 0, st: 1 }, { id: 'c', r: 'a sua confiança', a: 0, b: 100, v: 50, fmt: v => v + '%' }], s => { const fim = s.d == 300, cf = Math.round(100 * (s.d + 1) / (s.d + 2)); let g = R(0, 0, 360, 190, fim ? '#F9D5D8' : '#EAF3E6', { r: 8 }) + R(0, 160, 360, 30, '#C9B18A') + `<path d="M60 150 q-24 -50 20 -48 q24 6 40 -22 q22 -10 20 16 q-4 60 -52 64 q-20 2 -28 -10z" fill="#fff" stroke="${nv}" stroke-width="2.5"/><path d="M118 78 q2 -14 8 -4 q6 -12 9 1 q9 -4 5 8" fill="${vm}"/><polygon points="139,92 153,97 139,102" fill="${lr}"/>` + C(130, 91, 2.6, nv) + gente(250, 162, nv, 2.6) + (fim ? `<path d="M276 114 l34 -16 l4 9 l-34 16z" fill="#C9CFDD" stroke="${nv}" stroke-width="2"/>` : R(270, 108, 26, 20, '#F7C948', { r: 3, s: nv })) + T(180, 26, fim ? 'véspera de Natal' : `dia ${s.d}: milho às nove`, { fs: 15 }); return { f: [360, 190, g], n: fim ? `Contando casos, a certeza estava em ${cf}%: <b>a maior de todas</b>, justamente hoje. ${s.c > 80 ? 'Você também confiou.' : 'Você desconfiou. Por quê? Talvez porque sabe para que se criam galinhas: olhou a <b>causa</b>, e não a contagem.'}` : s.d == 0 ? 'Avance os dias. A cada manhã, mude a sua confiança em que amanhã haverá milho.' : `Uma conta simples, só com os casos vistos, daria <b>${cf}%</b>. Você deu ${s.c}%. ${s.d > 150 ? 'Nenhuma falha até hoje...' : ''}` }; });
};
FW.balanca = function (el) {
  const N = [['choveu ontem em Recife', 30], ['achou 100 reais na rua', 300], ['viu uma onça no centro da cidade', 3e4], ['um homem ressuscitou', 1e10]], Q = [['um desconhecido na internet', 5], ['um amigo sério', 100], ['dez pessoas que não se conhecem', 1e4], ['dez pessoas, com vídeo conferido', 1e6]];
  cena(el, [{ id: 'n', r: 'A notícia', op: N.map(x => x[0]) }, { id: 'q', r: 'Quem conta', op: Q.map(x => x[0]) }], s => { const a = Math.log10(N[s.n][1]), b = Math.log10(Q[s.q][1]), d = Math.max(-1, Math.min(1, (a - b) / 4)), an = d * 16 * Math.PI / 180; const x1 = 180 - 108 * Math.cos(an), y1 = 62 + 108 * Math.sin(an) * 1, x2 = 180 + 108 * Math.cos(an), y2 = 62 - 108 * Math.sin(an); let g = R(0, 0, 360, 200, '#F5F7FC', { r: 8 }) + `<polygon points="180,58 196,176 164,176" fill="${nv}"/>` + R(140, 174, 80, 8, nv, { r: 3 }) + Ln(x1, y1, x2, y2, ma, 6); [[x1, y1, 'o fato é', 'espantoso', 8 + a * 3.4, vm], [x2, y2, 'o engano', 'seria espantoso', 8 + b * 3.4, vd]].forEach(([x, y, t1, t2, r, c]) => { g += Ln(x, y, x - 34, y + 58, '#8A94AB', 1.5) + Ln(x, y, x + 34, y + 58, '#8A94AB', 1.5) + C(x, y + 58 - r, r, c) + `<path d="M${x - 40} ${y + 58} h80 q-8 16 -40 16 q-32 0 -40 -16z" fill="#E9B44C" stroke="${nv}" stroke-width="2"/>` + T(x, 20, t1, { fs: 11, c }) + T(x, 33, t2, { fs: 11, c }); });
    return { f: [360, 200, g], n: b - a > .8 ? '<b>Pode crer.</b> Mais espantoso seria que todos estivessem enganados.' : b - a > -.8 ? '<b>Em equilíbrio.</b> Espere: procure outra fonte.' : `<b>O engano é bem mais provável</b> que o fato. ${s.n == 3 ? 'Aqui há toda a experiência humana de um lado.' : 'Isso não chama ninguém de mentiroso: gente séria também se confunde.'} O que faria você mudar de lado?` }; });
};
// M7
FW.feixe = function (el) {
  const Q = [['fome', '🍞'], ['uma música grudada', '🎵'], ['frio nos pés', '🧊'], ['lembrança da praia', '🌊'], ['medo da prova', '😟'], ['luz da janela', '☀️'], ['vontade de rir', '😄'], ['coceira no nariz', '👃'], ['saudade do avô', '👴'], ['raiva do trânsito', '🚗']]; const got = new Set(); let par = false; cena(el, [{ id: 'p', bt: 'Parar / continuar', on: s => { par = !par; if (par) got.add(Math.floor(s.u / 34) % 10); } }], s => { if (!par) s.u = (s.u || 0) + 1; const i = Math.floor((s.u || 0) / 34) % 10, f = ((s.u || 0) % 34) / 34; let g = R(0, 0, 360, 190, '#2B1B2F', { r: 8 }) + R(50, 26, 260, 126, par ? '#FFF7E8' : '#FBEBD3') + `<path d="M20 10 h320 v18 q-26 14 -40 0 q-26 14 -40 0 q-26 14 -40 0 q-26 14 -40 0 q-26 14 -40 0 q-26 14 -40 0 q-26 14 -40 0 q-26 14 -40 0z M20 10 h40 q8 80 -14 146 h-26z M340 10 h-40 q-8 80 14 146 h26z" fill="#B0263C"/>`; const x = par ? 180 : 100 + 160 * f; g += T(x, 92, Q[i][1], { fs: 40 }) + T(180, 136, Q[i][0], { fs: 16 }) + R(20, 154, 320, 26, '#5A3A1C') + T(180, 172, 'plateia: vazia', { fs: 11, c: '#E9D9A8' });
    return { f: [360, 190, g], n: par ? `Apanhou: <b>${Q[i][0]}</b>. Era você? Era algo que <b>passava</b> por você. ${got.size > 3 ? `Já foram ${got.size} percepções diferentes, e nenhum “eu” sozinho em cena. Hume diria: não há outro ator. Descartes perguntaria: e <b>quem</b> apertou o botão?` : 'Continue e pare de novo: tente apanhar o eu sem nada junto.'}` : 'As percepções entram e saem de cena. Pare quando achar que vai apanhar o seu <b>eu</b>.' }; }, true);
};
// M8
FW.treino = function (el) {
  const bicho = (x, y, lobo, f = 1) => `<g transform="translate(${x} ${y}) scale(${f})"><path d="M-16 -8 l2 -18 l10 9 h8 l10 -9 l2 18 q0 18 -16 24 q-16 -6 -16 -24z" fill="${lobo ? '#7F899E' : '#5B6B8C'}" stroke="${nv}" stroke-width="1.6"/><path d="M-9 -2 q9 -8 18 0 q-1 12 -9 17 q-8 -5 -9 -17z" fill="#fff"/>` + C(-6, -3, 2, lobo ? '#C28A1A' : '#2FA3E0') + C(6, -3, 2, lobo ? '#C28A1A' : '#2FA3E0') + C(0, 7, 2.4, nv) + '</g>';
  cena(el, [{ id: 'l', r: 'Lobos fotografados na neve', a: 0, b: 10, v: 10, fmt: v => v + ' de 10' }, { id: 'c', r: 'Cães na neve', a: 0, b: 10, v: 0, fmt: v => v + ' de 10' }], s => { let g = R(0, 0, 360, 214, '#F5F7FC', { r: 8 }) + T(8, 16, 'treino: lobos', { a: 'start', fs: 11 }) + T(8, 72, 'treino: cães', { a: 'start', fs: 11 }); [[s.l, 1, 22], [s.c, 0, 78]].forEach(([n, lb, y]) => { for (let i = 0; i < 10; i++) g += R(8 + i * 35, y, 32, 36, i < n ? '#EAF6FF' : '#A9CF9B', { r: 4, s: '#8A94AB' }) + (i < n ? C(14 + i * 35, y + 31, 1.6, '#9CC8EE') + C(33 + i * 35, y + 6, 1.6, '#9CC8EE') : '') + bicho(24 + i * 35, y + 20, lb, .7); }); const df = (s.l - s.c) / 10, forte = Math.abs(df), pn = 50 + df * 45; g += R(8, 128, 344, 80, '#fff', { r: 6, s: '#C9CFDD' }) + T(18, 146, 'teste: um cão na neve', { a: 'start', fs: 12 }) + R(18, 154, 58, 46, '#EAF6FF', { r: 5, s: nv }) + bicho(47, 180, 0, 1); const lob = forte > .35 ? pn : 18, r = lob > 50; g += R(92, 168, 244, 16, '#DDE2EE', { r: 4 }) + R(92, 168, 2.44 * lob, 16, r ? vm : vd, { r: 4 }) + T(214, 200, `“lobo”, diz o programa: ${Math.round(lob)}%`, { fs: 12 });
    return { f: [360, 214, g], n: forte > .35 ? (df > 0 ? `<b>Errou${r ? '' : ' por pouco'}.</b> No treino, neve vinha com lobo. Foi isso que ele aprendeu, e não o focinho. ${s.l == 10 && s.c == 0 ? 'E no treino ele acertava 100%!' : ''}` : 'Acertou! Mas pelo motivo errado: aprendeu que neve vem com <b>cão</b>. Mostre um lobo na neve, e ele errará.') : '<b>Acertou, e olhando para o bicho.</b> Quando a neve aparece igualmente nos dois grupos, ela não ajuda, e sobra o focinho. Mudar uma coisa e igualar o resto: a regra de sempre.' }; });
};
