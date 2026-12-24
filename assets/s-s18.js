// S18 · Poder e Estado: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5', TQ = '#0E9AA7', MR = '#8B5E34';
const PHI = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), d = .3989423 * Math.exp(-z * z / 2), p = d * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
// M1: ponto de virada da desobediência
SW.obedece = function (el) {
  cena(el, [{ id: 'n', r: 'param primeiro', a: 0, b: 60, v: 10 }, { id: 'm', r: 'medo', a: 0, b: 10, v: 5 }], s => {
    let k = s.n; for (let i = 0; i < 80; i++) k = s.n ? s.n + (100 - s.n) * PHI((k - 20 - 6 * s.m) / 15) : 0; const f = Math.round(k), cai = f > 80; let g = '';
    for (let i = 0; i < 100; i++) { const x = 20 + (i % 20) * 17, y = 62 + Math.floor(i / 20) * 15; g += C(x, y, 5.6, i < s.n ? VM : i < f ? '#F3A6A6' : AZ); }
    g += cai ? `<g transform="translate(182 46) rotate(80)">${gente(0, 0, CZ, .8)}</g>` : gente(182, 50, NV, .85);
    return { f: [364, 132, g], n: `Começaram <b>${s.n}</b>; pararam <b>${f}</b>. ` + (!s.n ? 'Ninguém começou. A estátua dorme tranquila.' : cai ? '<b>A estátua caiu.</b> Agora tire uma pessoa de cada vez e ache o mínimo.' : f > s.n + 8 ? 'Alguns seguiram, mas não o bastante. Falta pouco?' : 'Poucos seguiram: olharam em volta e viram que estavam sós.') }; });
};
// M2: funde um país
SW.pais = function (el) {
  cena(el, [{ id: 'l', r: 'Lugar', op: ['um site', 'terra de outro país', 'ilha sem dono'] }, { id: 'p', r: 'Povo', op: ['ninguém', '3 mil moradores'] }, { id: 'g', r: 'Quem obedece ao governo?', op: ['quase ninguém', 'todos ali'] }, { id: 'c', r: 'Os outros países', op: ['ignoram', 'reconhecem'] }], s => {
    const V = [['território', s.l == 2], ['povo', !!s.p], ['governo', !!s.g], ['aceito', !!s.c]], k = V.filter(v => v[1]).length; let g = '';
    V.forEach((v, i) => { const x = 50 + i * 87; g += C(x, 32, 22, v[1] ? VD : '#E5E7EB') + T(x, 38, v[1] ? 'sim' : 'não', { fs: 13, c: v[1] ? '#fff' : CZ }) + T(x, 72, v[0], { fs: 12 }); });
    return { f: [360, 84, g], n: k == 4 ? '<b>Bem-vindo à ONU.</b> Agora vêm os problemas: imposto, lixo, escola.' : V[0][1] && V[1][1] && V[2][1] ? 'Tem tudo por dentro, mas o passaporte não passa em aeroporto nenhum. Há lugares assim.' : s.c && k < 3 ? 'Reconhecido no papel, sem mandar em nada. Também acontece, em guerras.' : s.l == 1 ? 'O dono da terra vem aí com a polícia. Isso se chama separatismo.' : !s.l ? 'Um site não tem fronteira nem chuva. Falta <b>chão</b>.' : 'Parece Sealand: falta o que está em cinza.' }; });
};
// M3: coalizão
SW.coalizao = function (el) {
  const P = [['Azul', 48, AZ], ['Laranja', 40, LJ], ['Verde', 36, VD], ['Roxo', 26, RX]];
  cena(el, P.map((p, i) => ({ id: 'p' + i, r: p[0] + ': ' + p[1], op: ['fora', 'no governo'] })), s => {
    const on = P.map((p, i) => s['p' + i]), t = P.reduce((a, p, i) => a + (on[i] ? p[1] : 0), 0), br = on[0] && (on[1] || on[2]); let g = '', x = 30;
    P.forEach((p, i) => { if (on[i]) { g += R(x, 24, p[1] * 2, 30, p[2]) + T(x + p[1], 44, p[1], { fs: 13, c: '#fff' }); x += p[1] * 2; } }); g = R(30, 24, 300, 30, '#EEF1F7') + g + Ln(182, 14, 182, 62, NV, 2.5) + T(182, 10, '76', { fs: 12 }) + T(180, 84, t + ' cadeiras', { fs: 17, c: t >= 76 && !br ? VD : VM });
    return { f: [360, 92, g], n: br ? '<b>Briga!</b> O Azul não se senta com ' + (on[1] && on[2] ? 'nenhum dos dois' : on[1] ? 'o Laranja' : 'o Verde') + '. O governo cai no primeiro dia.' : t >= 76 ? (t == 76 ? '<b>Governo formado, por um fio.</b> Com 76 exatos, qualquer deputado gripado derruba tudo.' : '<b>Governo formado</b>, com folga de ' + (t - 76) + '. O que cada partido pediu em troca?') : t ? `Faltam <b>${76 - t}</b>. Convide mais alguém.` : 'Dia 1 sem governo. Quem você chama primeiro?' }; });
};
// M4: o caminho da lei
SW.freios = function (el) {
  cena(el, [{ id: 'c', r: 'Congresso', op: ['rejeita', 'aprova'], v: 1 }, { id: 'p', r: 'Presidente', op: ['sanciona', 'veta'] }, { id: 'd', r: 'Se houver veto', op: ['Congresso mantém', 'Congresso derruba'] }, { id: 'j', r: 'Supremo, se chamado', op: ['a lei é válida', 'fere a Constituição'] }], s => {
    const F = !s.c ? 0 : s.p && !s.d ? 1 : s.j ? 2 : 3; let g = Ln(40, 36, 320, 36, '#C9D3E6', 6); ['Congresso', 'presidente', 'Supremo', 'vale'].forEach((t, i) => { const x = 40 + i * 93, c = i < F ? VD : i == F ? (F == 3 ? VD : VM) : '#C9D3E6'; g += C(x, 36, 17, c) + T(x, 42, i < F || F == 3 ? 'ok' : i == F ? 'não' : '', { fs: 12, c: '#fff' }) + T(x, 72, t, { fs: 12 }); });
    return { f: [360, 84, g], n: F == 3 ? '<b>A lei vale.</b> ' + (s.p ? 'Passou por cima do veto: foram precisos 257 deputados e 41 senadores.' : 'Três poderes disseram sim, ou não disseram não.') : ['Parou no começo. O presidente nem a viu.', 'Vetada, e o Congresso <b>aceitou</b> o veto. Tente derrubá-lo.', 'Aprovada por todos e <b>anulada</b>: nem a maioria pode ferir a Constituição.'][F] }; });
};
// M5: voto de cabresto
SW.cabresto = function (el) {
  cena(el, [{ id: 'v', r: 'O voto é', op: ['aberto', 'secreto'] }, { id: 'h', r: 'Remédio e escola são', op: ['favor do coronel', 'direito garantido'] }, { id: 'd', r: 'trabalham para ele', a: 0, b: 100, v: 60, st: 5, fmt: v => v + '%' }], s => {
    const p = s.v ? (s.h ? .15 : .4) : (s.h ? .55 : .95), k = Math.round(s.d * p + (100 - s.d) * .15); let g = '';
    for (let i = 0; i < 100; i++) g += gente(24 + (i % 20) * 16.4, 26 + Math.floor(i / 20) * 24, i < k ? MR : VD, .42); g += T(182, 142, 'coronel: ' + k + ' · outros: ' + (100 - k), { fs: 13 });
    return { f: [364, 150, g], n: k > 50 ? '<b>O coronel venceu.</b> ' + (s.v ? 'Mesmo com segredo, há quem dependa do remédio.' : 'Ele sabe quem votou contra, e a colheita está chegando.') : !s.v && !s.h ? 'Ele perdeu porque poucos dependem dele. Aumente os empregados.' : s.v && s.h ? '<b>O curral abriu.</b> Agora ele vai ter de fazer propostas.' : 'Ele perdeu desta vez. Qual das duas mudanças pesou mais?' }; });
};
// M6: panóptico
SW.torre = function (el) {
  cena(el, [{ id: 'w', r: 'O vidro da torre', op: ['claro', 'escuro'] }, { id: 'h', r: 'tempo com guarda', a: 0, b: 100, v: 50, st: 10, fmt: v => v + '%' }], s => {
    const n = Math.round(12 * (s.w ? (s.h ? .96 : .6) : s.h / 100)); let g = C(100, 66, 60, '#fff', NV, 2) + C(100, 66, 36, '#F6F7FB', NV, 1.2);
    for (let k = 0; k < 12; k++) { const a = Math.PI * k / 6, b = a + Math.PI / 12; g += Ln(100 + 36 * Math.cos(a), 66 + 36 * Math.sin(a), 100 + 60 * Math.cos(a), 66 + 60 * Math.sin(a), NV, 1.4) + C(100 + 48 * Math.cos(b), 66 + 48 * Math.sin(b), 5.5, k < n ? AZ : LJ); }
    g += C(100, 66, 15, s.w ? NV : '#DBEAFE', NV, 1.5) + (s.w ? T(100, 71, '?', { fs: 15, c: '#fff' }) : s.h >= 50 ? C(100, 66, 6, VM) : '') + C(190, 44, 5.5, AZ) + T(202, 49, 'quieto: ' + n, { fs: 13, a: 'start' }) + C(190, 72, 5.5, LJ) + T(202, 77, 'faz o que quer: ' + (12 - n), { fs: 13, a: 'start' });
    return { f: [344, 132, g], n: s.w ? (s.h ? (s.h <= 20 ? '<b>Quase sem guarda, e todos quietos.</b> Vigiam a si mesmos. Economia perfeita, e assustadora.' : 'Eles não sabem se há alguém. Na dúvida, obedecem. Diminua o tempo do guarda.') : 'A torre nunca tem ninguém. Com o tempo, alguns desconfiam e testam.') : `Com vidro claro, só obedecem enquanto veem o guarda: ${s.h}% do tempo.` }; });
};
// M7: tributos
SW.tributo = function (el) {
  const F = [['ganha 2 mil', 2000, .95], ['ganha 30 mil', 30000, .35]];
  cena(el, [{ id: 'c', r: 'sobre compras', a: 0, b: 40, v: 30, st: 5, fmt: v => v + '%' }, { id: 'q', r: 'sobre renda alta', a: 0, b: 40, v: 10, st: 5, fmt: v => v + '%' }], s => {
    const L = F.map(([t, w, g]) => { const ir = Math.max(0, w - 5000) * s.q / 100, c = (w - ir) * g * s.c / 100; return [t, (ir + c) / w * 100, ir + c]; }); let g = '';
    L.forEach((l, i) => { const y = 12 + i * 44; g += T(104, y + 20, l[0], { fs: 12, a: 'end' }) + R(112, y, 200, 30, '#EEF1F7', { r: 4 }) + R(112, y, Math.min(200, l[1] * 4), 30, [LJ, AZ][i], { r: 4 }) + T(320, y + 20, Math.round(l[1]) + '%', { fs: 14, a: 'start' }); });
    const d = L[0][1] - L[1][1], tt = L[0][2] * 20 + L[1][2]; return { f: [364, 100, g], n: `Parte da renda que vai em imposto. Arrecadado de 20 famílias pobres e 1 rica: <b>${fmt(Math.round(tt))}</b> reais. ` + (!s.c && !s.q ? 'Sem imposto e sem escola, polícia ou posto.' : d > 3 ? 'O bolso menor carrega <b>mais</b> peso.' : d < -3 ? 'O bolso maior carrega mais. O rico dirá: “vou embora”. E agora?' : 'Peso parecido para os dois. É justo, ou o rico devia pagar mais?') }; });
};
// M8: dependência da plataforma
SW.praca = function (el) {
  cena(el, [{ id: 'u', r: 'usam a rede', a: 0, b: 100, v: 80, st: 5, fmt: v => v + '%' }, { id: 'o', r: 'outras opções', a: 0, b: 5, v: 0 }, { id: 'l', r: 'A lei', op: ['não trata disso', 'exige aviso e recurso'] }], s => {
    const k = Math.round(s.u / (1 + s.o * .45) * (s.l ? .6 : 1)); let g = R(30, 30, 300, 26, '#EEF1F7', { r: 6 }) + R(30, 30, 3 * k, 26, k > 60 ? VM : k > 30 ? LJ : VD, { r: 6 }) + T(180, 20, 'poder da empresa sobre o país', { fs: 12.5 }) + T(180, 80, k + ' de 100', { fs: 18, c: k > 60 ? VM : k > 30 ? LJ : VD });
    return { f: [360, 90, g], n: k > 60 ? '<b>Se ela apagar a luz, o país fica no escuro.</b> O que baixa mais o número: lei ou concorrência?' : k > 30 ? 'Ela ainda pesa muito, mas já há saída. Um apagão incomodaria, sem calar todos.' : s.u < 30 ? 'Pouca gente usa: ela pode reclamar à vontade.' : 'Muita gente usa, e mesmo assim ela manda pouco: há para onde ir ou a quem recorrer.' }; });
};
// dados dos desafios
const PDC = ['econômico', 'ideológico', 'político'];
const PDQ = [['“Só vendo fiado a quem votar em mim.”', 0, 'usa a dívida para mandar'], ['“O fiscal lacrou a loja.”', 2, 'age em nome da lei'], ['“Todos compram o que a atriz recomenda.”', 1, 'vale pela admiração'], ['“Quem não aceitar o corte de salário pode sair.”', 0, 'controla o emprego'], ['“O decreto fecha as escolas amanhã.”', 2, 'ordem que obriga a todos'], ['“O mestre disse, e os alunos nem conferiram.”', 1, 'vale pela fama de saber'], ['“O único dono do poço cobra pela água.”', 0, 'é dono do que todos precisam'], ['“O delegado mandou soltar.”', 2, 'poder dado pela lei']];
const ELC = ['território', 'povo', 'governo soberano'];
const ELQ = [['“Temos leis, ministros e hino, mas vivemos todos em terras de outros países.”', 0, 'não há onde a lei valha'], ['“A ilha tem bandeira, farol e nenhum morador.”', 1, 'não há para quem a lei valha'], ['“O vizinho escolhe o nosso presidente.”', 2, 'outro país decide'], ['“O nosso reino existe só num jogo.”', 0, 'não ocupa lugar no mundo'], ['“Todos foram embora; ficou o palácio.”', 1, 'as pessoas partiram'], ['“Cinco grupos armados, e nenhum obedece ao outro.”', 2, 'ninguém consegue mandar'], ['“O mar cobriu a última praia.”', 0, 'o chão sumiu'], ['“As nossas leis vêm prontas da metrópole.”', 2, 'é uma colônia']];
const TPC = ['Legislativo', 'Executivo', 'Judiciário'];
const TPQ = [['“O vereador votou contra o aumento da passagem.”', 0, 'vota as leis da cidade'], ['“A governadora inaugurou o hospital.”', 1, 'administra'], ['“O juiz mandou devolver o dinheiro.”', 2, 'aplicou a lei ao caso'], ['“Os senadores aprovaram o novo código.”', 0, 'faz leis'], ['“O ministério começou a campanha de vacinação.”', 1, 'executa'], ['“O tribunal considerou nula a cláusula.”', 2, 'julgou'], ['“A comissão convocou o ministro a depor.”', 0, 'fiscaliza o governo'], ['“O prefeito contratou garis.”', 1, 'cuida do serviço']];
const IEC = ['soberania', 'separação dos poderes', 'clientelismo', 'vigilância'];
const IEQ = [['“A prefeitura só limpou o rio do lado que votou nela.”', 2, 'premiou o voto com serviço público'], ['“O diretor instalou escutas na sala dos professores.”', 3, 'controla pelo ouvido'], ['“O país expulsou a base militar estrangeira.”', 0, 'decidiu sobre o próprio chão'], ['“O presidente vetou, e o Congresso derrubou.”', 1, 'um limita o outro'], ['“Prometeu o emprego se a família toda votasse.”', 2, 'trocou favor por voto'], ['“O aplicativo avisa o chefe quando você para.”', 3, 'o olhar nunca descansa'], ['“Nenhum tribunal de fora manda aqui, a não ser que assinemos.”', 0, 'o Estado decide a que se obriga'], ['“Quem acusa não pode julgar.”', 1, 'as tarefas ficam em mãos diferentes']];
