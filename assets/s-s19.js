// S19 · Democracia: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5';
// M1: votar ou sortear um conselho de 10
SW.sorteio = function (el) {
  let k = 1, H = [0, 0], N = [0, 0], u = '';
  cena(el, [{ id: 'm', r: 'Como escolher as 10 pessoas?', op: ['voto', 'sorteio'] }, { id: 'go', bt: 'Escolher de novo', on: () => { k++; } }, { id: 'c', bt: 'Escolher 50 vezes', c: 'alt', on: s => { for (let i = 0; i < 49; i++) { k++; tira(s.m); } k++; } }], s => {
    if (u != s.m + '|' + k) { u = s.m + '|' + k; s.L = tira(s.m); } const L = s.L, f = L.filter(x => x).length; let g = '';
    L.forEach((x, i) => { g += gente(34 + 33 * i, 62, x ? LJ : AZ, 1); }); g += C(60, 84, 5, LJ) + T(70, 89, 'famosos: ' + f, { fs: 13, a: 'start' }) + C(190, 84, 5, AZ) + T(200, 89, 'trabalhadores: ' + (10 - f), { fs: 13, a: 'start' });
    const md = i => N[i] ? fmt(Math.round(H[i] / N[i] * 10) / 10) : '?';
    return { f: [364, 98, g], n: `Na cidade, 2 em cada 10 são famosos. Média de famosos no conselho: voto <b>${md(0)}</b>, sorteio <b>${md(1)}</b>. ` + (N[0] > 20 && N[1] > 20 ? 'O sorteio se parece com a cidade; o voto, com a lista de convidados da festa.' : 'Escolha 50 vezes de cada jeito e compare.') }; });
  function tira(m) { let F = 20, O = 80; const L = []; for (let i = 0; i < 10; i++) { const w = m ? 1 : 8, x = Math.random() < F * w / (F * w + O); if (x) F--; else O--; L.push(x); } H[m] += L.filter(x => x).length; N[m]++; return L; }
};
// M2: peso do voto
SW.peso = function (el) {
  cena(el, [{ id: 'dm', r: 'Deputados do morro', op: ['0', '1', '2'], v: 2 }, { id: 'dc', r: 'Deputados da cidade', op: ['0', '1', '2', '10'] }, { id: 'e', r: 'eleitores da cidade', a: 100, b: 10000, v: 5000, st: 100 }], s => {
    const c = [0, 1, 2, 10][s.dc], pm = s.dm / 11, pc = c / s.e, M = Math.max(pm, pc, 1e-9); let g = '';
    [['morro, 11', pm, LJ], ['cidade, ' + fmt(s.e), pc, AZ]].forEach((l, i) => { const y = 24 + i * 40; g += T(112, y + 19, l[0], { fs: 12, a: 'end' }) + R(120, y, 220, 28, '#EEF1F7', { r: 4 }) + R(120, y, Math.max(l[1] ? 2 : 0, 220 * l[1] / M), 28, l[2], { r: 4 }); }); g += T(230, 14, 'peso de cada voto', { fs: 12.5 });
    const z = pc ? pm / pc : 0; return { f: [360, 104, g], n: !s.dm && !c ? 'Ninguém representa ninguém. O rei agradece.' : !c ? 'A cidade <b>não vota em ninguém</b>. Era o caso de Manchester até 1832.' : !s.dm ? 'O morro ficou sem deputado. Os onze donos vão reclamar no jornal.' : z > 1.5 ? `Um voto do morro vale <b>${fmt(Math.round(z))}</b> da cidade. Como deixar os dois iguais?` : z < .67 ? 'Agora a cidade pesa mais. Os lugares pequenos vão sumir do Parlamento?' : '<b>Quase iguais.</b> Repare no que foi preciso para chegar aqui.' }; });
};
// M3: urna
SW.urna = function (el) {
  cena(el, [{ id: 'a', r: 'faltaram', a: 0, b: 60, v: 20 }, { id: 'n', r: 'nulos e brancos', a: 0, b: 39, v: 6 }, { id: 'p', r: 'A tem, dos válidos', a: 0, b: 100, v: 55, fmt: v => v + '%' }], s => {
    const v = 100 - s.a - s.n, A = Math.round(v * s.p / 100), B = v - A, K = [[A, AZ], [B, LJ], [s.n, '#9CA3AF'], [s.a, '#E1E5EC']]; let g = '', i = 0;
    K.forEach(([q, c]) => { for (let j = 0; j < q; j++, i++) g += C(18 + (i % 20) * 17, 14 + Math.floor(i / 20) * 16, 6.2, c); });
    [['A: ' + A, AZ], ['B: ' + B, LJ], ['nulo: ' + s.n, '#9CA3AF'], ['faltou: ' + s.a, '#C9D3E6']].forEach((l, j) => { const x = [16, 76, 136, 230][j]; g += C(x, 104, 5, l[1]) + T(x + 9, 109, l[0], { fs: 12, a: 'start' }); });
    const w = Math.max(A, B); return { f: [360, 118, g], n: A == B ? 'Empate. Um único faltoso decidiria tudo.' : `Venceu ${A > B ? 'A' : 'B'}, escolhido por <b>${w} em cada 100</b>. ` + (w > 50 ? 'Mais da metade de todos os eleitores: é raro.' : w < 25 ? 'Menos de um quarto da cidade decidiu por todos. E a eleição vale.' : 'Ganhou de forma limpa, sem a maioria da cidade. Aumente os nulos: a eleição cai?') }; });
};
// M4: recorte de distritos
SW.recorte = function (el) {
  const D = [[...Array(25)].map((_, i) => Math.floor(i / 5)), [...Array(25)].map((_, i) => i % 5), [0, 0, 0, 3, 3, 1, 0, 0, 3, 3, 1, 1, 1, 1, 3, 2, 2, 2, 2, 4, 2, 4, 4, 4, 4]];
  cena(el, [{ id: 'k', r: 'Recorte', op: ['faixas deitadas', 'faixas em pé', 'salamandra'] }, { id: 'v', r: 'Contar por', op: ['distrito', 'proporção dos votos'] }], s => {
    const d = D[s.k], cor = i => i % 5 < 2 ? 1 : 0; let g = ''; for (let i = 0; i < 25; i++) { const x = 110 + (i % 5) * 28, y = 8 + Math.floor(i / 5) * 28; g += R(x, y, 28, 28, cor(i) ? LJ : AZ, { s: '#fff' }); }
    if (!s.v) for (let i = 0; i < 25; i++) { const c = i % 5, r = Math.floor(i / 5), x = 110 + c * 28, y = 8 + r * 28; if (c < 4 && d[i] != d[i + 1]) g += Ln(x + 28, y, x + 28, y + 28, NV, 5); if (r < 4 && d[i] != d[i + 5]) g += Ln(x, y + 28, x + 28, y + 28, NV, 5); }
    g += `<rect x="110" y="8" width="140" height="140" fill="none" stroke="${NV}" stroke-width="4"/>`;
    const w = [0, 1, 2, 3, 4].map(q => d.reduce((a, z, i) => a + (z == q ? cor(i) : 0), 0)), l = s.v ? 2 : w.filter(z => z > 2).length;
    g += T(180, 172, `azul ${5 - l} · laranja ${l}`, { fs: 17, c: l > 2 ? LJ : AZ }); return { f: [360, 182, g], n: s.v ? 'Com 60% e 40% dos votos, <b>3 e 2</b> cadeiras. Mude o recorte: agora ele não importa.' : ['O laranja tem 40% dos votos e <b>nenhuma</b> cadeira.', 'As cadeiras seguem os votos, por sorte do mapa.', '<b>A minoria venceu.</b> Conte: três distritos com 3 laranja e 2 azuis; os outros azuis, amontoados.'][s.k] }; });
};
// M5: eleição ou teatro
SW.teatro = function (el) {
  const P = [['Voto', ['aberto', 'secreto'], 'segredo'], ['Oposição', ['presa', 'na TV'], 'disputa'], ['Jornais', ['censurados', 'livres'], 'notícia'], ['Quem conta', ['o governo', 'todos os partidos'], 'contagem'], ['Se perder, o governo', ['fica', 'sai'], 'saída']];
  cena(el, P.map((p, i) => ({ id: 'p' + i, r: p[0], op: p[1] })), s => {
    const V = P.map((p, i) => s['p' + i]), k = V.reduce((a, b) => a + b, 0); let g = ''; V.forEach((v, i) => { const x = 38 + i * 71; g += C(x, 28, 19, v ? VD : VM) + T(x, 33, v ? 'ok' : 'não', { fs: 12, c: '#fff' }) + T(x, 64, P[i][2], { fs: 11.5 }); });
    return { f: [360, 76, g], n: k == 5 ? '<b>Eleição de verdade.</b> Só agora o resultado é surpresa até para o governo.' : k == 0 ? '<b>Teatro.</b> O vencedor já mandou imprimir as fotos da posse.' : !V[4] ? 'De que adianta votar se, perdendo, ele <b>fica</b>? Tudo o mais é cenário.' : !V[3] ? 'Quem conta os votos escolhe o vencedor. Chame fiscais.' : !V[0] ? 'Com o voto aberto, vota o <b>medo</b>.' : !V[1] ? 'Uma corrida com um corredor só.' : 'O eleitor escolhe no escuro: os jornais não podem contar o que sabem.' }; });
};
// M6: a maioria e o direito
SW.maioria = function (el) {
  cena(el, [{ id: 'c', r: 'A Constituição', op: ['não diz nada', 'garante a voz de todos'] }, { id: 'j', r: 'O tribunal', op: ['obedece ao governo', 'é independente'] }, { id: 'm', r: 'grupo menor', a: 5, b: 45, v: 20 }, { id: 'a', r: 'maioria a favor', a: 0, b: 100, v: 80, st: 5, fmt: v => v + '%' }], s => {
    const sim = Math.round((100 - s.m) * s.a / 100); let g = ''; for (let i = 0; i < 100; i++) g += C(20 + (i % 20) * 17, 14 + Math.floor(i / 20) * 16, 6.2, i < sim ? VM : i < 100 - s.m ? AZ : LJ);
    [['a favor: ' + sim, VM], ['contra: ' + (100 - s.m - sim), AZ], ['grupo menor: ' + s.m, LJ]].forEach((l, j) => { const x = [22, 122, 220][j]; g += C(x, 104, 5, l[1]) + T(x + 9, 109, l[0], { fs: 12, a: 'start' }); });
    return { f: [364, 118, g], n: sim <= 50 ? `<b>Rejeitada</b>, por 100 − ${sim} = ${100 - sim}. A minoria foi salva por quem não era dela.` : s.c && s.j ? `Aprovada por ${sim}, e <b>anulada</b> pelo tribunal. Suba o apoio a 100%: muda algo?` : s.c ? 'A Constituição protege, mas o juiz tem <b>medo</b>. O papel sozinho não segura ninguém.' : 'Aprovada. O grupo menor <b>perdeu a voz</b>, com a conta certinha. ' + (s.j ? 'O juiz é livre, mas não tem lei em que se apoiar.' : 'Quem será o próximo?') }; });
};
// M7: orçamento do bairro
SW.orcamento = function (el) {
  const P = [['Água encanada', 5, 900, 'sede'], ['Asfalto', 4, 1500, 'lama'], ['Quadra', 2, 700, 'lazer'], ['Creche', 3, 200, 'creche'], ['Portal com estátua', 4, 0, 'portal']];
  cena(el, P.map((p, i) => ({ id: 'p' + i, r: `${p[0]}: ${p[1]} milhões`, op: ['não', 'sim'] })), s => {
    const on = P.map((p, i) => s['p' + i]), t = P.reduce((a, p, i) => a + (on[i] ? p[1] : 0), 0), q = P.reduce((a, p, i) => a + (on[i] ? p[2] : 0), 0); let g = R(30, 22, 300, 26, '#EEF1F7', { r: 5 }) + R(30, 22, Math.min(310, t * 30), 26, t > 10 ? VM : VD, { r: 5 }) + Ln(330, 14, 330, 56, NV, 2.5) + T(180, 14, 'gasto: ' + t + ' de 10 milhões', { fs: 13 }) + T(180, 74, 'atende ' + fmt(q) + ' moradores', { fs: 14, c: AZ });
    return { f: [360, 84, g], n: t > 10 ? `<b>Estourou</b> em ${t - 10}. Alguém vai ouvir “no ano que vem”. Quem?` : !t ? 'Dez milhões parados. A reunião vai longe.' : on[4] ? 'O portal está lindo. O prefeito já marcou a foto. E a ' + (on[0] ? 'creche' : 'água') + '?' : !on[0] ? 'Atende bastante gente, mas 900 continuam <b>sem água</b>. Mais gente ou mais urgência?' : t == 10 ? '<b>Fechou certinho.</b> O que ficou de fora, e como você explicaria a quem pediu?' : `Sobram ${10 - t}. Dá para mais alguma coisa?` }; });
};
// M8: consenso
SW.consenso = function (el) {
  const F = [['Celular é vício, proíbam tudo!', 92, 8], ['Quem proíbe parou no tempo.', 6, 90], ['Durante a prova, celular guardado.', 95, 88], ['Celular liberado no recreio.', 45, 94], ['Quem precisa falar com a família pode pedir.', 90, 96]];
  cena(el, [{ id: 'f', r: 'Publique uma frase', op: F.map(f => f[0]) }], s => {
    const f = F[s.f]; let g = ''; [['a favor da proibição', f[1], AZ], ['contra a proibição', f[2], LJ]].forEach((l, i) => { const y = 20 + i * 46; g += T(30, y - 5, l[0], { fs: 12.5, a: 'start' }) + R(30, y, 260, 22, '#EEF1F7', { r: 4 }) + R(30, y, 2.6 * l[1], 22, l[2], { r: 4 }) + T(298, y + 16, l[1] + '%', { fs: 14, a: 'start' }); });
    const m = Math.min(f[1], f[2]); return { f: [350, 94, g], n: m > 80 ? '<b>Consenso!</b> Os dois lados aprovam. É concreta, diz quando e para quem, e não insulta ninguém.' : m > 40 ? 'Quase. Um lado está dividido. O que você mudaria na frase?' : 'Um lado aplaude, o outro ferve. Numa rede comum, seria a <b>mais vista</b>.' }; });
};
// dados dos desafios
const DEC = ['direta', 'representativa', 'por sorteio'];
const DEQ = [['“Em outubro, cada cidadão disse sim ou não à venda de armas.”', 0, 'o povo votou a própria questão'], ['“Os vereadores aprovaram a nova praça.”', 1, 'os eleitos decidiram por todos'], ['“Tiraram os jurados de uma urna com nomes.”', 2, 'o acaso escolheu'], ['“O condomínio inteiro votou a reforma.”', 0, 'cada morador votou a obra'], ['“O grêmio decidiu o tema da feira pela escola.”', 1, 'a chapa foi eleita para isso'], ['“Bola preta: você está dispensado.”', 2, 'foi a máquina de Atenas'], ['“O Senado confirmou a embaixadora.”', 1, 'os senadores falam pelos estados'], ['“Todos na praça ergueram a mão.”', 0, 'ninguém falou por ninguém']];
const CDC = ['imprensa livre', 'voto secreto', 'disputa aberta', 'alternância'];
const CDQ = [['“O governo fechou a rádio na semana da eleição.”', 0, 'o eleitor ficou sem notícia'], ['“Dobre a cédula aqui na minha frente.”', 1, 'alguém vigia a escolha'], ['“O único rival foi preso na véspera.”', 2, 'sobrou um candidato só'], ['“Perdemos, mas não sairemos do palácio.”', 3, 'quem perde tem de sair'], ['“O jornal só pode publicar notícias boas.”', 0, 'a crítica foi proibida'], ['“Fotografe a urna para o seu chefe.”', 1, 'o voto virou prova'], ['“Partidos novos estão proibidos.”', 2, 'ninguém mais pode concorrer'], ['“O mandato passa a ser para sempre.”', 3, 'o poder não troca de mãos']];
const LMC = ['a maioria decide', 'é direito garantido'];
const LMQ = [['“A assembleia decidiu que canhotos não falam.”', 1, 'a palavra é de todos'], ['“A turma escolheu a camiseta verde.”', 0, 'ninguém perde um direito'], ['“O bairro votou a expulsão de uma família estrangeira.”', 1, 'não se vota quem pode existir ali'], ['“O clube trocou o dia da reunião.”', 0, 'é combinado comum'], ['“Votaram que o acusado não precisa de defesa.”', 1, 'todos têm direito a ela'], ['“A rua preferiu árvores a vagas de carro.”', 0, 'é escolha de uso do espaço'], ['“Por 40 a 2, ninguém pode rezar de outro jeito.”', 1, 'a fé é livre'], ['“O time votou o novo capitão.”', 0, 'escolher o líder é do grupo']];
const IDC = ['sorteio', 'representação', 'participação', 'direito da minoria'];
const IDQ = [['“O conselho da praça foi tirado de um chapéu.”', 0, 'a sorte escolheu'], ['“A deputada explicou o seu voto aos eleitores.”', 1, 'prestou contas de quem fala por outros'], ['“Os moradores votaram a ordem das obras.”', 2, 'decidiram junto com o governo'], ['“O tribunal anulou a lei contra um grupo pequeno.”', 3, 'a maioria tem limite'], ['“Noventa e nove nomes, com cotas de idade.”', 0, 'são cidadãos ao acaso'], ['“O estado menor também tem três senadores.”', 1, 'ganhou voz igual'], ['“Colhemos assinaturas para o projeto.”', 2, 'a lei começou no povo'], ['“Mesmo com 90% contra, a festa deles aconteceu.”', 3, 'a fé não vai a voto']];
