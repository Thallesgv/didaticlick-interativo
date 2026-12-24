// S08 · Família, Escola e Religião: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5', TQ = '#0E9AA7';
const quebra = (t, m) => { const L = ['']; t.split(' ').forEach(w => { if ((L[L.length - 1] + ' ' + w).length > m) L.push(w); else L[L.length - 1] += ' ' + w; }); return L.map(l => l.trim()); };
// M1: as mesmas pessoas, três regras de moradia
SW.regras = function (el) {
  const P = [['avó materna', 0], ['avó paterna', 1], ['mãe', 0], ['pai', 1], ['tio materno', 0], ['tia paterna', 1]], IN = [[2, 3], [0, 2, 4], [1, 2, 3, 5]];
  const X = [70, 260, 120, 210, 40, 300], Y = [70, 70, 144, 144, 144, 144];
  cena(el, [{ id: 'k', r: 'Regra', op: ['casa nova para o casal', 'com a família da mãe', 'com a família do pai'] }], s => {
    const on = IN[s.k]; let g = Ln(120, 100, 210, 100, '#C9D2E6', 2) + Ln(165, 100, 165, 154, '#C9D2E6', 2);
    P.forEach((p, i) => { const a = on.includes(i); g += gente(X[i], Y[i] - 16, a ? (p[1] ? AZ : LJ) : '#D5DCEA', 1) + T(X[i], Y[i], p[0], { fs: 11, c: a ? NV : CZ }); });
    g += gente(165, 194, VD, .85) + T(165, 210, 'criança', { fs: 11.5, c: VD });
    return { f: [340, 216, g], n: ['A criança mora com <b>pai e mãe</b>. Avós e tios são visita. É a regra mais comum nas cidades brasileiras.', 'A criança mora com a <b>avó, a mãe e o tio materno</b>. O pai vem à noite e mora com a mãe <i>dele</i>. É a regra tradicional dos Mosuo.', 'A mãe se muda para a casa do marido, com a <b>sogra e a cunhada</b>. Foi comum em partes da China e da Índia.'][s.k] + ' As pessoas são as mesmas; a casa é outra.' }; });
};
// M2: famílias do Censo
SW.censofam = function (el) {
  const N = ['casal com filhos', 'casal sem filhos', 'mãe com filhos', 'pai com filhos', 'outros'], A = [56.4, 13, 11.6, 1.5, 17.5], B = [42, 24.1, 13.5, 2, 18.4], C5 = [AZ, TQ, LJ, RX, CZ];
  cena(el, [{ id: 'a', r: 'ano', a: 2000, b: 2022, v: 2000, fmt: v => v }], s => {
    const f = (s.a - 2000) / 22, V = A.map((x, i) => x + (B[i] - x) * f); let g = ''; V.forEach((v, i) => { const y = 6 + i * 27; g += T(118, y + 15, N[i], { fs: 11.5, a: 'end' }) + R(124, y, v * 3.4, 20, C5[i], { r: 3 }) + T(130 + v * 3.4, y + 15, fmt(Math.round(v * 10) / 10) + '%', { fs: 11.5, a: 'start' }); });
    return { f: [366, 144, g], n: (s.a == 2000 || s.a == 2022 ? `<b>Censo de ${s.a}.</b> ` : `<b>${s.a}</b>, estimativa. `) + (V[0] > 50 ? 'O casal com filhos ainda é mais da metade.' : 'O casal com filhos já é menos da metade. O casal sem filhos quase dobrou desde 2000, em parte porque há mais idosos.') }; });
};
// M3: a semana do casal
SW.semana = function (el) {
  cena(el, [{ id: 'a', r: 'Ela: trabalho pago', a: 0, b: 48, v: 36, st: 2, fmt: v => v + ' h' }, { id: 'c', r: 'Casa e cuidado, no total', a: 14, b: 60, v: 34, st: 2, fmt: v => v + ' h' }, { id: 'p', r: 'Parte dela na casa', a: 0, b: 100, v: 65, st: 5, fmt: v => v + '%' }, { id: 'e', r: 'Ele: trabalho pago', a: 0, b: 48, v: 40, st: 2, fmt: v => v + ' h' }], s => {
    const h1 = s.c * s.p / 100, h2 = s.c - h1, L = [['ela', s.a, h1], ['ele', s.e, h2]], so = L.map(l => 112 - l[1] - l[2]); let g = ''; L.forEach((l, i) => { const y = 8 + i * 44, k = 2.8; g += T(30, y + 20, l[0], { fs: 13, a: 'end' }) + R(38, y, l[1] * k, 30, AZ, { r: 0 }) + R(38 + l[1] * k, y, l[2] * k, 30, LJ, { r: 0 }) + R(38 + (l[1] + l[2]) * k, y, so[i] * k, 30, '#DCFCE7', { r: 0, s: VD }) + T(38 + (l[1] + l[2] + so[i] / 2) * k, y + 20, Math.round(so[i]) + ' h livres', { fs: 12, c: VD }); });
    [[AZ, 'pago'], [LJ, 'casa, cuidado'], [VD, 'sobra']].forEach((q, i) => g += R(38 + i * 112, 98, 11, 11, q[0], { r: 2 }) + T(54 + i * 112, 108, q[1], { fs: 11, a: 'start' }));
    const d = Math.round(so[1] - so[0]);
    return { f: [360, 114, g], n: d == 0 ? 'Empate: os dois têm o <b>mesmo</b> tempo livre.' : `${d > 0 ? 'Ele' : 'Ela'} tem <b>${Math.abs(d)} h</b> livres a mais por semana, cerca de ${fmt(Math.abs(d) * 52)} h por ano. Mexa nas partes até empatar.` }; });
};
// M4: palavras do tijolo
SW.tijolo = function (el) {
  const S1 = ['ta', 'te', 'ti', 'to', 'tu', 'ja', 'je', 'ji', 'jo', 'ju', 'la', 'le', 'li', 'lo', 'lu'], W = {  lata: 'lata', luta: 'luta', loja: 'loja', teto: 'teto', tela: 'tela', tatu: 'tatu', lote: 'lote', jato: 'jato', luto: 'luto', tule: 'tule', lula: 'lula', tala: 'tala', juta: 'juta', loto: 'loto', lute: 'lute', tato: 'tato', late: 'late', jota: 'jota', laje: 'laje', toto: 'totó' };
  const TOT = Object.values(W).filter(x => x).length, F = { luta: 'Uma das palavras que apareciam nas aulas.', loja: 'Quem compra, quem vende, quem deve?', teto: 'Quem faz casas tem casa?', laje: 'O tijolo sobe até ela.', lote: 'De quem é a terra?' }; let ach = new Set();
  cena(el, [{ id: 'x', r: 'primeira sílaba', op: S1 }, { id: 'y', r: 'segunda sílaba', op: S1 }], s => {
    const w = S1[s.x] + S1[s.y], ok = W[w]; if (ok) ach.add(ok);
    let g = R(20, 10, 100, 52, LJ, { r: 5 }) + T(70, 46, S1[s.x], { fs: 28, c: '#fff' }) + R(128, 10, 100, 52, LJ, { r: 5 }) + T(178, 46, S1[s.y], { fs: 28, c: '#fff' }) + T(292, 34, ok ? 'é palavra!' : 'ainda não', { fs: 15, c: ok ? VD : CZ }) + T(292, 54, `${ach.size} de ${TOT}`, { fs: 13 });
    return { f: [360, 72, g], n: (ok ? `<b>${ok}</b>. ${F[ok] || 'Mais uma tirada do tijolo.'}` : `“${w}” não está na nossa lista. Troque uma sílaba.`) + (ach.size ? ` Você já achou: ${[...ach].join(', ')}.` : '') }; });
};
// M5: a corrida com largadas diferentes
SW.largada = function (el) {
  cena(el, [{ id: 'v', r: 'Vantagem do azul na largada', a: 0, b: 60, v: 30, st: 5, fmt: v => v + ' m' }, { id: 'e', r: 'Passo do azul', a: 2, b: 8, v: 5, fmt: v => v + ' m/s' }, { id: 'l', r: 'Passo do laranja', a: 2, b: 8, v: 5, fmt: v => v + ' m/s' }], s => {
    const ta = (100 - s.v) / s.e, tl = 100 / s.l, m = Math.min(ta, tl), pa = s.v + s.e * m, pl = s.l * m, X = x => 24 + x * 2.9; let g = '';
    [[56, s.v, pa, AZ], [116, 0, pl, LJ]].forEach(r => g += Ln(X(0), r[0], X(100), r[0], '#C9D2E6', 2) + Ln(X(r[1]), r[0], X(r[2]), r[0], r[3], 5) + gente(X(r[2]), r[0] - 4, r[3], .95) + C(X(r[1]), r[0], 5, r[3])); g += Ln(X(100), 6, X(100), 124, NV, 4) + T(X(100), 138, 'chegada', { fs: 11, a: 'end' });
    const ne = 100 * s.e / (100 - s.v);
    return { f: [340, 144, g], n: (Math.abs(ta - tl) < .01 ? 'Chegam <b>juntos</b>.' : `Quando ${ta < tl ? 'o azul' : 'o laranja'} cruza a linha, o outro está ${fmt(Math.round(Math.abs(pa - pl)))} m atrás.`) + ` Para empatar, o laranja teria de correr a <b>${fmt(Math.round(ne * 10) / 10)} m/s</b>, ${s.v ? fmt(Math.round((ne / s.e - 1) * 100)) + '% mais rápido que o azul.' : 'o mesmo passo do azul.'}` }; });
};
// M6: ritos de passagem
SW.passagem = function (el) {
  const O = ['casamento', 'formatura', 'enterro', 'entrada no quartel'], L = [['solteira', 'casada'], ['aluna', 'formada'], ['entre os vivos', 'entre os ancestrais'], ['civil', 'soldado']], D = [['Despedida de solteira, última noite na casa dos pais.', 'Vestida de noiva, à porta. Todos esperam. Nada é banal nesse minuto.', 'Alianças, aplauso, festa. Todos a chamam de outro modo.'], ['Última prova, foto da turma, abraço na porta da sala.', 'De beca, na fila. Já não tem aula, e ainda não tem diploma.', 'O nome é chamado, o capelo voa. Agora é colega de profissão.'], ['O corpo é preparado, a notícia corre, a rotina para.', 'O velório. Fala-se baixo. Os parentes também ficam à margem: é o luto.', 'O enterro, a missa ou a festa. O morto ganha lugar na memória, e os vivos voltam à vida.'], ['Entrega as roupas, corta o cabelo, deixa o celular.', 'Semanas de treino. Todos iguais, sem nome, chamados por número.', 'Juramento à bandeira e farda. A família o vê marchar.']], N = ['separação', 'margem', 'agregação'];
  cena(el, [{ id: 'k', r: 'Rito', op: O }, { id: 'f', r: 'fase', a: 1, b: 3, v: 1, fmt: v => v + 'ª' }], s => {
    const x = [98, 180, 262][s.f - 1], c = [AZ, CZ, VD][s.f - 1]; let g = R(6, 10, 116, 96, '#EEF3FF', { r: 10, s: AZ }) + R(238, 10, 116, 96, '#DCFCE7', { r: 10, s: VD }) + R(130, 10, 100, 96, '#F4F6FB', { r: 0 }) + Ln(130, 10, 130, 106, NV, 3) + Ln(230, 10, 230, 106, NV, 3) + T(64, 28, L[s.k][0], { fs: 11.5, c: AZ }) + T(296, 28, L[s.k][1], { fs: 11.5, c: VD }) + T(180, 28, 'no meio', { fs: 11.5, c: CZ });
    [28, 52].forEach(q => g += gente(q, 98, '#AEC3F5', .85)); [310, 334].forEach(q => g += gente(q, 98, '#9FD8B4', .85)); g += gente(x, 98, c, 1.25);
    return { f: [360, 112, g], n: `<b>${N[s.f - 1][0].toUpperCase() + N[s.f - 1].slice(1)}.</b> ${D[s.k][s.f - 1]}` }; });
};
// M7: cem brasileiros
SW.cemfe = function (el) {
  const N = ['católicos', 'evangélicos', 'sem religião', 'espíritas', 'umbanda e candomblé', 'outras'], A = [65.1, 21.6, 7.9, 2.2, .3, 2.7], B = [56.7, 26.9, 9.3, 1.8, 1, 4], QA = [65, 22, 8, 2, 0, 3], QB = [57, 27, 9, 2, 1, 4], K = [AZ, LJ, CZ, RX, VM, TQ];
  cena(el, [{ id: 'a', r: 'Censo de', op: ['2010', '2022'] }, { id: 'd', r: 'Destacar', op: ['todos', ...N] }], s => {
    const Q = s.a ? QB : QA, V = s.a ? B : A, l = []; Q.forEach((q, i) => { for (let j = 0; j < q; j++) l.push(i); }); let g = ''; l.forEach((k, i) => g += C(16 + (i % 20) * 17, 14 + Math.floor(i / 20) * 19, 7, s.d == 0 || s.d - 1 == k ? K[k] : '#E3E8F2'));
    N.forEach((n, i) => g += C(16 + [0, 104, 248][i % 3], 116 + Math.floor(i / 3) * 18, 5, K[i]) + T(25 + [0, 104, 248][i % 3], 120 + Math.floor(i / 3) * 18, n, { fs: 10.5, a: 'start' }));
    const k = s.d - 1; return { f: [360, 142, g], n: s.d ? `<b>${N[k][0].toUpperCase() + N[k].slice(1)}</b>: ${fmt(A[k])}% em 2010 e ${fmt(B[k])}% em 2022. ` + (B[k] > A[k] ? 'Subiu ' : 'Caiu ') + fmt(Math.round(Math.abs(B[k] - A[k]) * 10) / 10) + ` ponto(s).` + (k == 4 && !s.a ? ' Menos de meia bolinha: não aparece.' : '') : `Em ${s.a ? 2022 : 2010}, ${fmt(V[0])}% eram católicos, e ${fmt(V[1])}%, evangélicos. Troque o ano e veja as cores andarem.` }; });
};
// M8: pessoa ou máquina
SW.maquina = function (el) {
  const O = ['lembrar o remédio', 'explicar uma conta', 'consolar um luto', 'conduzir um rito', 'vigiar o bebê'], Q = ['não falha', 'tem paciência', 'entende você', 'cria laço'], M = [[[3, 3, 3, 2], [5, 5, 1, 0]], [[4, 3, 5, 4], [4, 5, 3, 0]], [[3, 4, 5, 5], [4, 5, 1, 0]], [[3, 4, 4, 5], [5, 5, 1, 1]], [[3, 3, 5, 5], [4, 5, 1, 0]]], NT = ['Aqui a máquina ajuda muito. O risco é ninguém mais perguntar “e você, está bem?”.', 'Quase empate. A máquina repete sem cansar; o professor percebe a dúvida que você não disse.', 'A máquina acha palavras. Mas quem consola também já perdeu alguém.', 'Alguns ouvintes de Mindar choraram. Outros sentiram falta de alguém que também creia.', 'A câmera vê tudo e não pega no colo.'];
  cena(el, [{ id: 'o', r: 'Tarefa', op: O }, { id: 'q', r: 'Quem', op: ['pessoa', 'máquina'] }], s => {
    const v = M[s.o][s.q], c = s.q ? TQ : LJ; let g = (s.q ? R(24, 30, 44, 38, '#DDE3EF', { r: 8, s: NV }) + C(38, 48, 4, NV) + C(54, 48, 4, NV) + Ln(46, 68, 46, 100, NV, 5) + Ln(46, 78, 26, 92, NV, 4) + Ln(46, 78, 66, 92, NV, 4) : gente(46, 102, LJ, 1.9)) + T(46, 124, s.q ? 'máquina' : 'pessoa', { fs: 12.5 });
    Q.forEach((q, i) => { const y = 12 + i * 29; g += T(192, y + 14, q, { fs: 12, a: 'end' }); for (let j = 0; j < 5; j++) g += R(202 + j * 30, y, 26, 19, j < v[i] ? c : '#E9EDF5', { r: 4 }); });
    return { f: [360, 132, g], n: `<b>${O[s.o][0].toUpperCase() + O[s.o].slice(1)}.</b> ${NT[s.o]} Você daria as mesmas notas?` }; });
};
// dados dos desafios
const ARC = ['nuclear', 'extensa', 'monoparental', 'recomposta'];
const ARQ = [['“Pai viúvo e dois filhos.”', 2, 'há um só dos pais'], ['“Casal e a filha adotiva.”', 0, 'são pais e filha'], ['“Avó, mãe, tio e três crianças.”', 1, 'há três gerações e um tio'], ['“Ela trouxe um filho; ele, duas filhas.”', 3, 'os filhos vêm de uniões anteriores'], ['“Mãe solo e gêmeos.”', 2, 'há um só dos pais'], ['“Dois pais e o filho dos dois.”', 0, 'é um casal com filho'], ['“Pais, filhos, avô e um primo.”', 1, 'passa do casal com filhos'], ['“Mãe, padrasto e o filho dela.”', 3, 'o filho é de outra união']];
const FEC = ['ensinar', 'socializar', 'selecionar', 'guardar'];
const FEQ = [['“Explicar as leis de Mendel.”', 0, 'transmite um saber'], ['“Combinar regras para a quadra.”', 1, 'ensina a conviver'], ['“Prova de bolsa para dez vagas.”', 2, 'classifica e deixa muitos de fora'], ['“Merenda e turno integral.”', 3, 'cuida da criança enquanto a família trabalha'], ['“Oficina de leitura de mapas.”', 0, 'transmite um saber'], ['“Resolver um conflito numa roda de conversa.”', 1, 'ensina a conviver'], ['“O diploma pedido no emprego.”', 2, 'abre ou fecha portas'], ['“Creche aberta até as seis.”', 3, 'acolhe até os pais voltarem']];
const RTC = ['separação', 'margem', 'agregação'];
const RTQ = [['“De beca, na fila, à espera do nome.”', 1, 'já não é aluna e ainda não é formada'], ['“Festa de despedida antes do intercâmbio.”', 0, 'deixa o grupo antigo'], ['“O batizado recebe seu nome diante de todos.”', 2, 'entra no grupo'], ['“O recruta tem a cabeça raspada ao chegar.”', 0, 'deixa a vida civil'], ['“Semanas de treino sem ver a família.”', 1, 'nem civil, nem soldado'], ['“O juramento e a farda nova.”', 2, 'passa a fazer parte'], ['“A noiva parada à porta.”', 1, 'está entre dois estados'], ['“O novo médico é chamado de doutor pelos colegas.”', 2, 'o grupo o reconhece']];
const LAC = ['respeita', 'fere'];
const LAQ = [['“A praça só pode ser usada pelos fiéis de uma igreja.”', 1, 'uma crença ganhou privilégio sobre um espaço de todos'], ['“A praça recebe a festa de Iemanjá e o show gospel.”', 0, 'as duas têm o mesmo direito'], ['“Exigir batismo para matricular na escola pública.”', 1, 'um direito passou a depender da fé'], ['“O soldado escolhe se vai à missa.”', 0, 'ninguém é obrigado'], ['“A guarda municipal impede um culto de matriz africana e libera os demais.”', 1, 'uma crença foi perseguida'], ['“Uma vereadora ateia toma posse sem jurar sobre a Bíblia.”', 0, 'a crença não é condição para o cargo'], ['“O posto de saúde atende primeiro quem é da igreja do diretor.”', 1, 'a fé virou privilégio'], ['“A lei protege templos, terreiros e sinagogas de ataques.”', 0, 'protege todos por igual']];
