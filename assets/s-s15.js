// S15 · Raça e Racismo: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5', TQ = '#0E9AA7';
// M1: dois grupos, um traço
SW.grupos = function (el) {
  cena(el, [{ id: 'd', r: 'distância entre os grupos', a: 0, b: 5, v: 4, st: .1, fmt: v => fmt(Math.round(v * 10) / 10) }], s => {
    const X = v => 180 + v * 34, P = (m, c) => { let p = `M${X(-5)} 100`; for (let i = -5; i <= 5; i += .1) p += ` L${X(i).toFixed(1)} ${(100 - 76 * Math.exp(-((i - m) ** 2) / 2)).toFixed(1)}`; return `<path d="${p} L${X(5)} 100 Z" fill="${c}" fill-opacity=".45" stroke="${c}" stroke-width="2"/>`; };
    const k = 1 / (1 + s.d * s.d / 4), pc = Math.round(k * 100), g = P(-s.d / 2, AZ) + P(s.d / 2, LJ) + Ln(8, 100, 352, 100, NV, 1.6) + R(60, 110, 240, 12, LJ, { r: 3 }) + R(60, 110, 240 * k, 12, TQ, { r: 3 });
    return { f: [360, 128, g], n: `Variedade <b>dentro</b> dos grupos: <b>${pc}%</b>. Entre eles: ${100 - pc}%. ` + (pc > 98 ? 'As curvas são uma só: não há dois grupos para ver.' : pc >= 82 ? '<b>É a situação humana</b>, segundo Lewontin. Saber o grupo quase não ajuda a adivinhar a pessoa.' : pc >= 45 ? 'Mais separados do que os humanos jamais foram. Aproxime.' : 'Aqui, sim, seriam dois mundos. Aproxime até chegar perto de 85%.') }; });
};
// M2: onde cortar a fila de tons
SW.fronteira = function (el) {
  const M = (a, b, t) => Math.round(a + (b - a) * t), tom = i => { const t = i / 19; return `rgb(${M(247, 62, t)},${M(222, 38, t)},${M(200, 26, t)})`; };
  cena(el, [{ id: 'a', r: 'branca até a pessoa', a: 1, b: 19, v: 9 }, { id: 'c', r: 'parda até a pessoa', a: 1, b: 20, v: 16 }], s => {
    const f1 = s.a, f2 = Math.max(s.a, s.c), N = [f1, f2 - f1, 20 - f2]; let g = ''; for (let i = 0; i < 20; i++) g += C(18 + i * 17, 34, 7.6, tom(i), NV, 1.2) + `<path d="M${10.5 + i * 17} 66 V55 Q${10.5 + i * 17} 45 ${18 + i * 17} 45 Q${25.5 + i * 17} 45 ${25.5 + i * 17} 55 V66 Z" fill="${i < f1 ? AZ : i < f2 ? TQ : LJ}"/>`;
    [f1, f2].forEach(f => { if (f < 20) g += Ln(9.5 + f * 17, 16, 9.5 + f * 17, 74, VM, 2, '4 3'); }); ['branca', 'parda', 'preta'].forEach((t, i) => g += R(28 + i * 112, 88, 11, 11, [AZ, TQ, LJ][i], { r: 2 }) + T(44 + i * 112, 98, t + ' ' + N[i] * 5 + '%', { fs: 12, a: 'start' }));
    return { f: [360, 106, g], n: `Negros (pretos e pardos): <b>${(20 - f1) * 5}%</b>. ` + (f1 >= 16 ? 'Um país quase todo branco, sem ninguém ter mudado de pele.' : f1 <= 3 ? 'Agora quase ninguém é branco. As pessoas são as mesmas.' : 'As vinte pessoas não mudaram. Só a linha se moveu. Quem a traça?') }; });
};
// M3: censos e a previsão
SW.censos = function (el) {
  const D = [['1872', 38, 38, 20], ['1890', 44, 32, 15], ['1940', 63, 21, 15], ['1991', 52, 42, 5], ['2010', 48, 43, 8], ['2022', 43, 45, 10], ['previsão para 2012', 80, 3, 0]];
  cena(el, [{ id: 'k', r: 'Censo de', op: D.map(d => d[0]) }], s => {
    const d = D[s.k]; let g = ''; ['brancos', 'pardos', 'pretos'].forEach((t, i) => { const y = 8 + i * 34; g += T(76, y + 17, t, { fs: 12, a: 'end' }) + R(84, y, 220, 24, '#EEF1F7', { r: 4 }) + R(84, y, 220 * d[i + 1] / 100, 24, [AZ, TQ, LJ][i], { r: 4 }) + Ln(84 + 220 * [80, 3, 0][i] / 100, y - 3, 84 + 220 * [80, 3, 0][i] / 100, y + 27, VM, 2, '4 3') + T(312, y + 17, d[i + 1] + '%', { fs: 13, a: 'start' }); });
    return { f: [360, 124, g + T(194, 119, 'tracejado: previsão de Lacerda', { fs: 10.5, c: VM })], n: ['Mais da metade do país era parda ou preta. É este o povo que se queria mudar.', 'Dois anos depois da abolição. A imigração em massa está começando.', '<b>O ponto mais alto</b> de brancos. Chegaram milhões de europeus, e muita gente se declarou mais clara.', 'A curva virou. A imigração acabou havia décadas.', 'Era para haver 80% de brancos e nenhum preto. O censo achou 48% e 8%.', 'Pela primeira vez desde 1872, pardos passam os brancos. E o número de pretos cresce.', 'Lacerda contava ainda 17% de indígenas. Errou em todas as linhas.'][s.k] }; });
};
// M4: teste dos pares em três hotéis
SW.hotel = function (el) {
  const H = [[.7, .7], [.8, .35], [.15, .15]], al = (h, i, c) => { const x = Math.sin((i + 1) * 12.9898 + h * 78.233 + c * 37.719) * 2718.28; return x - Math.floor(x); };
  cena(el, [{ id: 'h', r: 'Hotel', op: ['Aurora', 'Bristol', 'Central'] }, { id: 'n', r: 'pares enviados', a: 1, b: 100, v: 1 }], s => {
    let A = 0, B = 0; for (let i = 0; i < s.n; i++) { if (al(s.h, i, 0) < H[s.h][0]) A++; if (al(s.h, i, 1) < H[s.h][1]) B++; }
    const a = A / s.n, b = B / s.n, L = [['cliente branco', a, A, AZ], ['cliente negro', b, B, LJ]]; let g = ''; L.forEach((l, i) => { const y = 14 + i * 44; g += T(104, y + 18, l[0], { fs: 12, a: 'end' }) + R(112, y, 180, 27, '#EEF1F7', { r: 4 }) + R(112, y, 180 * l[1], 27, l[3], { r: 4 }) + T(300, y + 18, l[2] + ' de ' + s.n, { fs: 12, a: 'start' }); });
    const d = a - b; return { f: [360, 98, g], n: s.n < 15 ? 'Com tão poucos pares, tudo pode ser acaso. <b>Envie mais.</b>' : Math.abs(d) < .16 ? (a < .35 ? 'Recusa quase todos, dos dois grupos. Está sempre cheio, ou é ruim com todo mundo.' : 'Diferença pequena: não há sinal de discriminação aqui.') : '<b>Mesmo pedido, respostas diferentes.</b> Nenhum gerente disse nada ofensivo. A conta disse.' }; });
};
// M5: currículos e anos de experiência
SW.curriculo = function (el) {
  cena(el, [{ id: 'n', r: 'currículos de cada', a: 20, b: 2000, v: 200, st: 20, fmt: v => fmt(v) }, { id: 'x', r: 'anos a mais (Lakisha)', a: 0, b: 12, v: 0 }], s => {
    const a = .0965 * s.n, tb = .0645 + .004 * s.x, b = tb * s.n, m = Math.max(a, b); let g = ''; [['Emily', a, AZ], ['Lakisha', b, LJ]].forEach((l, i) => { const y = 12 + i * 44; g += T(70, y + 18, l[0], { fs: 13, a: 'end' }) + R(78, y, 210 * l[1] / m, 27, l[2], { r: 4 }) + T(86 + 210 * l[1] / m, y + 19, fmt(Math.round(l[1])), { fs: 14, a: 'start' }); });
    const f = Math.round(a) - Math.round(b); return { f: [360, 94, g], n: `Telefonemas esperados. ` + (s.x == 0 ? (s.n < 60 ? 'Com poucos envios, quase não se nota. Aumente.' : `Mesmo currículo, e faltam <b>${f}</b> para Lakisha. Dê anos de experiência a ela.`) : s.x < 8 ? `Com ${s.x} ${s.x == 1 ? 'ano' : 'anos'} a mais, ainda não alcançou Emily.` : s.x == 8 ? '<b>Empate.</b> Oito anos de trabalho para apagar o efeito de um nome.' : 'Agora ela passa. Precisou ser muito melhor para ser um pouco mais chamada.') }; });
};
// M6: prateleira e chance de se ver
SW.prateleira = function (el) {
  const cc = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return n < k ? 0 : r; };
  cena(el, [{ id: 'k', r: 'livros com alguém como ela', a: 0, b: 10, v: 1 }, { id: 'p', r: 'Quantos ela pega', op: ['3', '1', '5'] }], s => {
    const p = [3, 1, 5][s.p], ch = 1 - cc(10 - s.k, p) / cc(10, p); let g = ''; for (let i = 0; i < 10; i++) { const h = 58 + (i * 7) % 14; g += R(28 + i * 31, 88 - h, 25, h, i < s.k ? LJ : AZ, { r: 3 }) + C(40.5 + i * 31, 88 - h + 18, 6.5, '#fff'); }
    g += R(18, 88, 324, 8, NV, { r: 2 }); const q = Math.round(ch * 100); return { f: [360, 102, g], n: `Chance de se encontrar: <b>${q}%</b>. ` + (!s.k ? 'Nunca. Ela pode ler a estante inteira.' : q < 50 ? 'Na maioria das vezes, sai sem se ver. E ninguém proibiu nada.' : q < 90 ? 'Já é provável. Mas veja o que aparece: há papéis variados ou sempre o mesmo?' : s.k == 10 ? 'Sempre. E as outras crianças, onde se veem?' : 'Quase sempre se encontra. E ainda há lugar para todos.') }; });
};
// M7: repartição das vagas
SW.cotas = function (el) {
  cena(el, [{ id: 'n', r: 'vagas do curso', a: 20, b: 200, v: 80, st: 20 }, { id: 'p', r: 'grupo no estado', a: 10, b: 90, v: 60, st: 10, fmt: v => v + '%' }, { id: 'c', r: 'Regra', op: ['com a lei', 'sem a lei'] }], s => {
    const e = s.c ? 0 : s.n / 2, x = Math.ceil(e * s.p / 100), V = [[s.n - e, AZ, 'vagas gerais'], [e - x, TQ, 'escola pública'], [x, LJ, 'escola pública e do grupo']]; let g = '', X = 14; V.forEach((v, i) => { const w = 332 * v[0] / s.n; if (w > 0) g += R(X, 8, w, 36, v[1]) + (w > 22 ? T(X + w / 2, 32, v[0], { fs: 15, c: '#fff' }) : ''); X += w; g += R(14, 56 + i * 19, 11, 11, v[1], { r: 2 }) + T(32, 66 + i * 19, v[2] + ': ' + v[0], { fs: 12, a: 'start' }); });
    return { f: [360, 112, g], n: s.c ? 'Todos disputam tudo. Quem teve cursinho e escola cara larga na frente. Foi assim até a primeira universidade adotar cotas.' : `Metade é geral, <b>aberta a todos</b>, cotistas inclusive. Das ${e} reservadas, ${x} seguem a população do estado.` + (s.p >= 70 ? ' Onde o grupo é maioria, a parte cresce.' : '') }; });
};
// M8: composição do treino e erro
SW.treino = function (el) {
  cena(el, [{ id: 'p', r: 'rostos escuros no treino', a: 2, b: 98, v: 10, st: 2, fmt: v => v + '%' }, { id: 'n', r: 'rostos na festa, de cada', a: 1000, b: 20000, v: 5000, st: 1000, fmt: v => fmt(v) }], s => {
    const er = q => Math.min(35, .5 + 34 * Math.exp(-q / 11)), a = er(100 - s.p), b = er(s.p); let g = ''; [['pele clara', a, AZ], ['pele escura', b, LJ]].forEach((l, i) => { const y = 12 + i * 44, w = Math.max(3, l[1] * 5.4); g += T(86, y + 18, l[0], { fs: 12, a: 'end' }) + R(94, y, w, 27, l[2], { r: 3 }) + T(100 + w, y + 19, fmt(Math.round(l[1] * 10) / 10) + '%', { fs: 13, a: 'start' }); });
    const A = Math.round(a * s.n / 100), B = Math.round(b * s.n / 100); return { f: [360, 96, g], n: `Erros na festa: <b>${fmt(A)}</b> com pele clara e <b>${fmt(B)}</b> com pele escura. ` + (Math.abs(s.p - 50) <= 6 ? 'Equilibrado: os dois erros caem juntos. Ainda sobram enganos. Quem responde por eles?' : s.p < 44 ? 'A máquina viu poucos rostos escuros e tropeça neles.' : 'Agora é o contrário. Quem falta no álbum falta no acerto, seja quem for.') }; });
};
// dados dos desafios
const MOC = ['marca', 'origem'];
const MOQ = [['“Ele tem olhos azuis, mas a avó era negra: sente-se lá atrás.”', 1, 'contou o antepassado, e não a aparência'], ['“Se prender esse cabelo, a vaga é sua.”', 0, 'o alvo é a aparência'], ['“O sobrenome da mãe entregou: fora do clube.”', 1, 'investigaram a família'], ['“Você é a mais clarinha, fica na recepção.”', 0, 'graduou o tom da pele'], ['“Basta um bisavô para perder o direito ao voto.”', 1, 'uma gota decide'], ['“Dos dois irmãos, só pararam o mais escuro.”', 0, 'a família é a mesma; a aparência, não'], ['“Descobriram a certidão da avó, e o noivado acabou.”', 1, 'nada se via nele'], ['“Com esses traços, só serve para figurante.”', 0, 'julgaram pelo rosto']];
const FAC = ['discriminação', 'negação', 'denúncia'];
const FAQ = [['“Lá vem você com esse assunto. Aqui ninguém liga para cor.”', 1, 'apaga o problema e cala quem fala'], ['“O apartamento já foi alugado”, disse, com a placa ainda na janela.', 0, 'recusou com uma desculpa'], ['“Filmei os dois atendimentos e entreguei ao Ministério Público.”', 2, 'mostrou a diferença com prova'], ['“Racista, eu? Minha babá era negra.”', 1, 'usa um afeto como escudo'], ['“Só ele teve de abrir a mochila na saída.”', 0, 'tratamento desigual'], ['“Escrevemos ao jornal contando quem foi barrado.”', 2, 'tornou público'], ['“Isso é mania de perseguição.”', 1, 'culpa quem reclama'], ['“A entrada de serviço é por ali”, disse à nova moradora.', 0, 'supôs o lugar dela pela cor']];
const APC = ['ausência', 'estereótipo', 'representação'];
const APQ = [['“Na série inteira, o ator negro só abre a porta e diz ‘sim, senhor’.”', 1, 'aparece preso a um papel'], ['“Folheei a revista toda: nenhum rosto negro.”', 0, 'não aparece'], ['“A detetive negra tem humor, filhos e um passado.”', 2, 'é uma pessoa inteira'], ['“Curativo ‘cor da pele’, só bege.”', 0, 'outras peles foram esquecidas'], ['“No jogo, o personagem africano só tem lança.”', 1, 'um continente virou um clichê'], ['“O livro conta a vida do engenheiro negro André Rebouças.”', 2, 'tem nome e história'], ['“Entre os quarenta retratos do salão, nenhum é negro.”', 0, 'ninguém foi lembrado'], ['“Chamaram a modelo só para a campanha de samba.”', 1, 'sempre o mesmo lugar']];
const IRC = ['construção social', 'mito', 'racismo estrutural', 'reparação'];
const IRQ = [['“O sistema do banco nega mais crédito a quem mora no bairro negro. Ninguém mandou.”', 2, 'o resultado se repete sem ordem de ninguém'], ['“No Brasil me chamam de branco; lá fora, de latino.”', 0, 'a categoria muda com o lugar'], ['“O país do samba não pode ser racista.”', 1, 'a história bonita esconde a barreira'], ['“O concurso reservou vagas a negros.”', 3, 'abre uma porta que estava fechada'], ['“O chefe só promove quem joga golfe com ele.”', 2, 'o costume exclui os mesmos'], ['“O censo mudou a pergunta, e o número mudou.”', 0, 'as pessoas criam as categorias'], ['“Quem denuncia é que divide o país.”', 1, 'a história manda calar'], ['“A comunidade recebeu, enfim, o título da terra.”', 3, 'devolve um direito negado']];
