// S06 · Pesquisa em Sociologia: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5';
// M1: o cavalo Hans
SW.cavalo = function (el) {
  cena(el, [{ id: 'k', r: 'Quem pergunta', op: ['sabe a resposta', 'não sabe'] }, { id: 'o', r: 'Hans', op: ['vê a pessoa', 'está de viseira'] }, { id: 'v', r: 'batidas', a: 0, b: 11, v: 3 }], s => {
    const le = !s.k && !s.o, n = le ? Math.min(s.v, 7) : s.v, ten = s.k ? .45 : s.v < 7 ? .3 + s.v * .1 : .12, up = n % 2 ? 7 : 0;
    let g = T(180, 18, 'Quanto é 3 + 4?', { fs: 14 }) + R(0, 140, 360, 6, '#C9D2E6');
    g += `<g fill="#8A5A33"><rect x="190" y="70" width="86" height="36" rx="17"/><polygon points="196,86 170,46 184,38 214,74"/><rect x="146" y="36" width="40" height="17" rx="8"/><polygon points="176,38 180,24 187,38"/><rect x="200" y="100" width="9" height="${40 - up}"/><rect x="216" y="100" width="9" height="40"/><rect x="248" y="100" width="9" height="40"/><rect x="263" y="100" width="9" height="40"/><path d="M274 78 Q296 86 288 116 L281 114 Q285 92 270 90z"/></g>` + C(168, 42, 2.2, '#fff') + (s.o ? R(160, 33, 15, 16, NV, { r: 3 }) : '');
    g += gente(52, 140, s.k ? CZ : LJ, 1.5, 1) + T(98, 74, 'tensão', { fs: 10.5, c: CZ }) + R(92, 80, 12, 52, '#E7ECF6', { r: 3 }) + R(92, 132 - 52 * ten, 12, 52 * ten, ten > .7 ? VM : VD, { r: 3 }) + T(320, 74, n, { fs: 30, c: n == 7 ? VD : NV }) + T(320, 92, n == 1 ? 'batida' : 'batidas', { fs: 11, c: CZ });
    return { f: [360, 148, g], n: s.v < 7 ? (s.k ? 'Quem pergunta não sabe a resposta: o corpo não muda. ' : 'A cada batida, a pessoa fica mais tensa, sem notar. ') + 'Continue até passar de 7.' : le ? 'Na sétima batida, a pessoa <b>relaxa</b>, e Hans para. Avance mais: ele não bate de novo. Público encantado!' : s.k ? 'Nenhum sinal chegou. Hans <b>não sabe quando parar</b>. Se soubesse contar, isso não faria diferença.' : 'A pessoa relaxou no 7, mas ele não viu. Hans segue batendo. A resposta estava no <b>corpo dela</b>.' }; });
};
// M2: quantos agem como sempre
SW.presenca = function (el) {
  cena(el, [{ id: 'k', r: 'Você chega', op: ['com crachá e prancheta', 'apresentado por um amigo', 'ajudando no balcão'] }, { id: 'd', r: 'dias', a: 1, b: 40, v: 1 }], s => {
    const a = [2, 7, 9][s.k], m = [17, 22, 23][s.k], t = [14, 8, 6][s.k], n = Math.round(a + (m - a) * (1 - Math.exp(-(s.d - 1) / t))), r = sem(5), O = Array.from({ length: 24 }, (_, i) => [r(), i]).sort((x, y) => x[0] - y[0]).map(x => x[1]); let g = R(0, 128, 360, 6, '#C9D2E6') + gente(26, 128, LJ, 1.2, 1); if (s.k == 0) g += R(32, 88, 13, 17, '#fff', { s: NV });
    for (let i = 0; i < 24; i++) g += gente(78 + (i % 12) * 23.5, i < 12 ? 74 : 128, O.indexOf(i) < n ? VD : '#B9C3D9', .68, 0);
    return { f: [360, 138, g], n: `Agem como sempre: <b>${n}</b> de 24. ` + (s.d < 4 ? 'Os outros representam para a visita.' : s.d < 20 ? 'Já se esquecem de você por alguns minutos.' : 'Você virou parte da paisagem. Cuidado: a cantina também virou paisagem <b>para você</b>.') + ' <i>Números ilustrativos.</i>' }; });
};
// M3: entrevista
SW.entrevista = function (el) {
  const P = ['Sofreu muito, não foi?', 'Gostou do emprego?', 'Como foi o primeiro dia?'], A = [['Foi, foi…', 'É, a gente sofria.', 'É… Você já sabe, né? Era isso mesmo.'], ['Gostei.', 'Gostei, sim. Era bom.', 'Gostei… Quer dizer, do patrão, não.'], ['Ih, faz tempo!', 'Cheguei de sapato emprestado do meu irmão.', 'O sapato era dois números maior. Passei o dia com jornal na ponta. E ninguém viu! Só uma moça. Casei com ela.']], H = [['nada', 'nada', 'quase nada'], ['nada', 'pouco', 'uma pista'], ['pouco', 'uma cena', 'uma história']];
  cena(el, [{ id: 'p', r: 'Sua pergunta', op: P }, { id: 's', r: 'você espera', a: 0, b: 12, v: 1, fmt: v => v + ' s' }], s => {
    const f = s.s < 3 ? 0 : s.s < 8 ? 1 : 2, t = A[s.p][f].split(' '), L = ['']; t.forEach(w => { if ((L[L.length - 1] + ' ' + w).length > 34) L.push(w); else L[L.length - 1] += ' ' + w; });
    let g = gente(28, 146, AZ, 1.3, 1) + gente(332, 146, LJ, 1.4, -1) + R(50, 8, 200, 30, '#EEF3FF', { r: 10, s: AZ }) + T(150, 28, P[s.p], { fs: 12 }) + R(58, 54, 250, 24 + L.length * 16, '#FFF4E8', { r: 12, s: LJ }) + `<polygon points="306,66 322,88 306,84" fill="${LJ}"/>`; L.forEach((l, i) => g += T(183, 74 + i * 16, l.trim(), { fs: 12 }));
    return { f: [360, 152, g], n: `O que você descobriu: <b>${H[s.p][f]}</b>. ` + (s.p == 0 ? 'A pergunta já trazia a resposta. Ele só concordou.' : s.p == 1 ? 'Cabia num sim. Com paciência, algo escapa.' : f == 2 ? 'Pergunta aberta e silêncio: a melhor parte estava <b>depois</b> da pausa.' : 'A pergunta é boa. Espere mais.') }; });
};
// M4: palavras
SW.palavras = function (el) {
  const K = ['permitir ou proibir', 'com adjetivo', 'a ordem das opções'], D = [[['“O país deveria permitir discursos contra a democracia?”', 'barrariam', 75], ['“O país deveria proibir discursos contra a democracia?”', 'barrariam', 54]], [['“Você apoia o projeto da ponte?”', 'apoiam', 58], ['“Você apoia o caro projeto da ponte?”', 'apoiam', 41]], [['“Prefere praia ou serra?”', 'praia', 49], ['“Prefere serra ou praia?”', 'praia', 55]]], N = ['A mesma ideia, 21 pontos de diferença. “Proibir” assusta, e muitos recuam.', 'Uma palavrinha, e a pesquisa já vem com opinião. Números ilustrativos.', 'Ouvida, a última opção fica na memória e costuma ganhar uns pontos. Por isso se <b>embaralha</b> a ordem. Números ilustrativos.'];
  cena(el, [{ id: 'k', r: 'O teste', op: K }, { id: 'w', r: 'A pergunta', op: ['versão 1', 'versão 2', 'as duas'] }], s => {
    let g = ''; D[s.k].forEach((d, i) => { const y = 8 + i * 70, on = s.w == 2 || s.w == i; g += `<g opacity="${on ? 1 : .16}">` + T(180, y + 14, d[0], { fs: 11.5 }) + R(24, y + 24, 312, 26, '#E7ECF6', { r: 5 }) + R(24, y + 24, 312 * d[2] / 100, 26, i ? LJ : AZ, { r: 5 }) + (on ? T(34, y + 42, `${d[1]}: ${d[2]}%`, { fs: 13, a: 'start', c: '#fff' }) : T(34, y + 42, '?', { fs: 13, a: 'start', c: '#fff' })) + '</g>'; });
    return { f: [360, 136, g], n: s.w < 2 ? 'Leia a pergunta, guarde o número e troque de versão.' : N[s.k] }; });
};
// M5: sorteio e viés
SW.sorteio = function (el) {
  const r0 = sem(21), P = Array.from({ length: 400 }, () => { const tel = r0() < .35; return [tel, r0() < (tel ? .66 : .27) ? 1 : 0]; }), tot = P.reduce((a, p) => a + p[1], 0) / 4;
  cena(el, [{ id: 'k', r: 'Ouvir', op: ['só quem tem telefone', 'gente sorteada'] }, { id: 'n', r: 'pessoas', a: 10, b: 130, v: 20, st: 10 }, { id: 'nv', bt: 'Fazer outra pesquisa', c: 'alt', on: s => s.z = (s.z || 0) + 1 }], s => {
    const r = sem(100 + (s.z || 0) * 7 + s.k), ord = P.map((p, i) => [r(), i]).filter(x => s.k || P[x[1]][0]).sort((a, b) => a[0] - b[0]).slice(0, s.n).map(x => x[1]), S = new Set(ord), v = ord.reduce((a, i) => a + P[i][1], 0), pc = Math.round(v / ord.length * 100); let g = '';
    P.forEach((p, i) => { const x = 9 + (i % 40) * 8.8, y = 10 + Math.floor(i / 40) * 11; g += S.has(i) ? C(x, y, 4, p[1] ? VM : AZ) : C(x, y, 2.6, p[0] ? '#C3B2DE' : '#D5DCEA'); });
    g += R(60, 124, 240, 16, '#E7ECF6', { r: 4 }) + R(60, 124, 2.4 * pc, 16, VM, { r: 4 }) + Ln(60 + 2.4 * tot, 118, 60 + 2.4 * tot, 146, NV, 2.4) + T(52, 137, 'L.', { fs: 12, a: 'end' }) + T(308, 137, pc + '%', { fs: 13, a: 'start' }) + T(60 + 2.4 * tot, 158, 'na cidade: ' + Math.round(tot) + '%', { fs: 11 });
    return { f: [360, 164, g], n: `${ord.length} ouvidos: <b>${pc}%</b> votam em L. (vermelho). ` + (s.k ? 'O sorteio às vezes passa, às vezes falta, mas gira em torno do valor certo. Com mais gente, balança menos.' : 'Aumente a amostra: o número fica firme, <b>no lugar errado</b>. Quem tem telefone (lilás) é mais rico e pensa diferente.') }; });
};
// M5: muitas pesquisas
SW.margem = function (el) {
  const N = [25, 100, 400, 2500];
  cena(el, [{ id: 'k', r: 'Cada pesquisa ouve', op: N.map(n => fmt(n)) }, { id: 'nv', bt: 'Repetir as 120', c: 'alt', on: s => s.z = (s.z || 0) + 1 }], s => {
    const n = N[s.k], r = sem(9 + (s.z || 0) * 13 + s.k), sd = Math.sqrt(24 / n * 100), mg = 100 / Math.sqrt(n), H = {}, X = v => 30 + (v - 10) * 5; let g = R(X(40 - mg), 8, mg * 10, 122, '#FFF1E3') + Ln(24, 130, 336, 130) + Ln(X(40), 8, X(40), 130, LJ, 2, '4 4'), d = 0;
    const ps = Array.from({ length: 120 }, () => { const z = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r()); return Math.max(11, Math.min(69, Math.round(40 + z * sd))); }), mx = Math.max(...ps.map(p => H[p] = (H[p] || 0) + 1)), h = Math.min(6, 118 / mx); Object.keys(H).forEach(k => H[k] = 0);
    ps.forEach(p => { const y = 127 - H[p]++ * h; if (Math.abs(p - 40) <= mg) d++; g += R(X(p) - 2.1, y - h + 1.4, 4.2, h - .8, Math.abs(p - 40) <= mg ? AZ : VM); }); for (let v = 10; v <= 70; v += 10) g += T(X(v), 145, v + '%', { fs: 11, c: CZ });
    return { f: [360, 150, g], n: `Cada quadradinho é uma pesquisa com ${fmt(n)} pessoas. Margem: <b>${fmt(mg)}</b> ${mg == 1 ? 'ponto' : 'pontos'} (faixa clara). Dentro dela caíram ${d} de 120. ` + (s.k < 3 ? 'Ouça mais gente e veja o monte se estreitar.' : 'Quase todas concordam. Mas foi preciso ouvir 100 vezes mais gente do que com 25.') }; });
};
// M6: Berkeley
SW.berkeley = function (el) {
  const D = [['A', 825, 62, 108, 82], ['B', 560, 63, 25, 68], ['C', 325, 37, 593, 34], ['D', 417, 33, 375, 35], ['E', 191, 28, 393, 24], ['F', 373, 6, 341, 7]];
  cena(el, [{ id: 'k', r: 'Mostrar', op: ['aceitos, no total', 'aceitos, por departamento', 'aonde se candidataram'] }], s => {
    let g = Ln(20, 128, 346, 128); const L = R(200, 4, 11, 11, AZ, { r: 2 }) + T(216, 14, 'homens', { fs: 11, a: 'start' }) + R(270, 4, 11, 11, LJ, { r: 2 }) + T(286, 14, 'mulheres', { fs: 11, a: 'start' }); if (s.k == 0) [['homens', 45, AZ, 110], ['mulheres', 30, LJ, 210]].forEach(([t, v, c, x]) => g += R(x, 128 - v * 2, 54, v * 2, c, { r: 3 }) + T(x + 27, 122 - v * 2, v + '%', { fs: 14 }) + T(x + 27, 144, t, { fs: 12 }));
    else { g += L; D.forEach((d, i) => { const x = 30 + i * 53, a = s.k == 1 ? d[2] : Math.round(d[1] / 26.91), b = s.k == 1 ? d[4] : Math.round(d[3] / 18.35), e = s.k == 1 ? 1.1 : 2.6; g += R(x, 128 - a * e, 19, a * e, AZ) + R(x + 21, 128 - b * e, 19, b * e, LJ) + T(x + 9, 124 - a * e, a, { fs: 11, c: AZ }) + T(x + 31, 124 - b * e, b, { fs: 11, c: '#C2560C' }) + T(x + 20, 144, d[0], { fs: 12 }); }); }
    return { f: [360, 150, g], n: ['Dos 2 691 homens, entraram 45%. Das 1 835 mulheres, 30%. Caso encerrado? Abra por departamento.', 'Em A, B, D e F, a taxa das mulheres é <b>maior</b>. Em C e E, um pouco menor. Onde foi parar a diferença?', 'De cada 100 homens, 52 tentaram A ou B, onde se entrava mais. Das mulheres, só <b>7</b>. Elas foram para as portas mais estreitas.'][s.k] }; });
};
// M7: anonimato
SW.reconhece = function (el) {
  const M = [['a', 'Sexo', .52], ['c', 'Bairro', .16], ['d', 'Idade exata', .024], ['e', 'Profissão', .035], ['f', 'Número de filhos', .3]];
  cena(el, M.map(m => ({ id: m[0], bt: m[1], c: 'alt', on: s => s[m[0] + 'k'] = !s[m[0] + 'k'] })), s => {
    const on = M.filter(m => s[m[0] + 'k']), n = Math.max(1, Math.round(600 * on.reduce((a, m) => a * m[2], 1))), r = sem(4), O = Array.from({ length: 600 }, (_, i) => [r(), i]).sort((x, y) => x[0] - y[0]).slice(0, n), S = new Set(O.map(x => x[1])); let g = '';
    for (let i = 0; i < 600; i++) { const x = 9 + (i % 40) * 8.8, y = 8 + Math.floor(i / 40) * 8.4; g += C(x, y, S.has(i) ? n < 6 ? 6 : 3.4 : 2, S.has(i) ? n < 6 ? VM : LJ : '#D5DCEA'); }
    return { f: [360, 134, g], n: `Publicado: ${on.length ? on.map(m => m[1].toLowerCase()).join(', ') : 'nada'}. Cabem na descrição: <b>${n}</b> ${n == 1 ? 'pessoa' : 'pessoas'}. ` + (n == 1 ? 'Sem nome, e todos já sabem quem é.' : n < 6 ? 'Os vizinhos adivinham fácil.' : n < 40 ? 'Está ficando arriscado. Troque a idade exata por uma faixa.' : 'Por enquanto, ela está protegida.') + ' <i>Números aproximados.</i>' }; });
};
// M8: o termômetro da gripe
SW.gripe = function (el) {
  const on = i => 10 + 32 * Math.exp(-(((i - 16) / 6) ** 2)) + 27 * Math.exp(-(((i - 46) / 6) ** 2)), nt = i => Math.exp(-(((i - 13) / 7) ** 2)) + 1.2 * Math.exp(-(((i - 42) / 7) ** 2));
  cena(el, [{ id: 's', r: 'susto na TV', a: 0, b: 10, v: 6 }, { id: 'm', r: 'ouvir médicos', a: 0, b: 100, v: 0, st: 10, fmt: v => v + '%' }], s => {
    const X = i => 20 + i * 5.3, Y = v => 128 - v * 1.35, B = i => { const b = on(i) * 1.08 + nt(i) * s.s * 3.2; return b + (on(i) - b) * s.m / 100; }, I = Array.from({ length: 61 }, (_, i) => i), e = Math.round((I.reduce((a, i) => a + B(i), 0) / I.reduce((a, i) => a + on(i), 0) - 1) * 100);
    const g = Ln(16, 128, 344, 128) + Pt(I.map(i => [X(i), Y(on(i))]), AZ, 3) + Pt(I.map(i => [X(i), Math.max(6, Y(B(i)))]), LJ, 3) + T(180, 26, 'buscas', { fs: 12, c: '#C2560C' }) + T(180, 42, 'médicos', { fs: 12, c: AZ }) + T(104, 144, 'um inverno', { fs: 11, c: CZ }) + T(264, 144, 'o seguinte', { fs: 11, c: CZ });
    return { f: [360, 150, g], n: `As buscas exageram a gripe em <b>${e}%</b>. ` + (s.m == 100 ? 'Ficou perfeito porque você só ouviu os médicos. O bom é a <b>mistura</b>: buscas rápidas, corrigidas por quem examina.' : s.m > 30 ? 'Pequeno conserto, grande efeito. Rastro e pesquisa <b>juntos</b>.' : s.s > 3 ? 'Muita gente sadia viu a notícia e foi pesquisar.' : 'Sem susto, a ferramenta vai bem. Mas quem controla a TV?') + ' <i>Curvas ilustrativas.</i>' }; });
};
// dados dos desafios
const PAC = ['tema', 'pergunta', 'hipótese', 'juízo de valor'];
const PAQ = [['“Festas populares.”', 0, 'só nomeia o assunto'], ['“Quem estuda de manhã tem notas maiores.”', 2, 'arrisca uma resposta que os dados podem derrubar'], ['“Quantos alunos vêm de bicicleta?”', 1, 'pede um dado'], ['“Os jovens deveriam votar mais.”', 3, 'diz como deveria ser'], ['“Migração.”', 0, 'falta recortar'], ['“Quanto maior a turma, menos se pergunta.”', 2, 'liga duas variáveis e pode falhar'], ['“Por que a feira mudou de rua?”', 1, 'busca uma explicação'], ['“Novela é perda de tempo.”', 3, 'avalia']];
const VSC = ['visto', 'suposto'];
const VSQ = [['“Ele bateu na porta três vezes.”', 0, 'dá para contar'], ['“O vendedor é preconceituoso.”', 1, 'é um julgamento, a investigar'], ['“As duas trocaram de lugar.”', 0, 'é um gesto observado'], ['“Ela tem ciúme da irmã.”', 1, 'sentimento não se vê; supõe-se'], ['“O guarda não respondeu ao cumprimento.”', 0, 'é o que aconteceu'], ['“O guarda é arrogante.”', 1, 'interpreta o silêncio'], ['“Às 10h, havia 14 pessoas na fila.”', 0, 'hora e número'], ['“A fila estava impaciente.”', 1, 'é preciso dizer o que se viu: suspiros, reclamações']];
const PEC = ['é aberta', 'é fechada', 'induz a resposta'];
const PEQ = [['“Como era o Natal na sua infância?”', 0, 'convida a contar'], ['“Todo mundo adorou a festa. E você?”', 2, 'pressiona a concordar'], ['“Você tem irmãos?”', 1, 'cabe num sim ou não'], ['“Você não acha que o som estava alto demais?”', 2, 'já traz o julgamento'], ['“O que aconteceu quando a fábrica fechou?”', 0, 'deixa a pessoa conduzir'], ['“Prefere campo ou cidade?”', 1, 'só há duas saídas'], ['“Conte como aprendeu a cozinhar.”', 0, 'pede uma história'], ['“Que idade tinha quando casou?”', 1, 'pede um número']];
const DFC = ['induz', 'é dupla', 'é vaga', 'está boa'];
const DFQ = [['“Você apoia essa reforma desastrosa?”', 0, '“Desastrosa” já julga.'], ['“O ônibus é cheio e caro?”', 1, 'São dois assuntos numa pergunta.'], ['“Você pratica esporte com frequência?”', 2, 'Cada um entende “frequência” a seu modo.'], ['“Quantos dias você veio à escola na semana passada?”', 3, 'Clara, com período certo.'], ['“Como bom cidadão, você separa o lixo?”', 0, 'Quem diria que não é bom cidadão?'], ['“Gosta de frutas e verduras?”', 1, 'Há quem goste só de uma.'], ['“Sua casa é grande?”', 2, 'Grande, comparada a quê?'], ['“Quantas pessoas dormiram na sua casa ontem?”', 3, 'Um fato, com data.']];
const ETC = ['consentimento', 'sigilo', 'não causar dano', 'retorno'];
const ETQ = [['Gravou a conversa sem avisar.', 0, 'a pessoa não sabia nem aceitou'], ['Contou ao diretor quem reclamou.', 1, 'revelou a fonte'], ['Insistiu num assunto que fazia a pessoa chorar.', 2, 'causou sofrimento evitável'], ['A comunidade ajudou e nunca viu o resultado.', 3, 'ninguém voltou para contar'], ['Disse que quem não participasse perderia ponto.', 0, 'aceitar por medo não é consentir'], ['Publicou “o único padre da vila” falando mal do prefeito.', 1, 'o detalhe identifica'], ['Perguntou em voz alta quem não tem dinheiro para o lanche.', 2, 'expôs e envergonhou'], ['Prometeu voltar com o relatório e sumiu.', 3, 'usou as pessoas e não devolveu nada']];
