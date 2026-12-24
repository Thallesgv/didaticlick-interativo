// S13 · Classes e Estratificação: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5', TQ = '#0E9AA7';
// M1: em que camada se nasce, em que camada se fica
SW.nascer = function (el) {
  const C = ['base', 'baixa', 'média', 'alta', 'topo'], S = [['castas', 1], ['estamentos', .92], ['classes', .3], ['sorteio puro', 0]];
  cena(el, [{ id: 's', r: 'Sistema', op: S.map(x => x[0]) }, { id: 'n', r: 'nasce na camada', a: 1, b: 5, v: 1, fmt: v => C[v - 1] }], s => {
    const n = s.n - 1, f = S[s.s][1]; let w = C.map((_, i) => s.s == 2 ? [40, 27, 16, 10, 7][Math.abs(i - n)] : s.s == 1 ? (Math.abs(i - n) == 1 ? 4 : 0) : 0); if (s.s == 1) w[n] = 100 - w.reduce((a, b) => a + b, 0); if (s.s == 0) w[n] = 100; if (s.s == 3) w = [20, 20, 20, 20, 20]; if (s.s == 2) { const t = w.reduce((a, b) => a + b, 0); w = w.map(x => Math.round(x * 100 / t)); w[n] += 100 - w.reduce((a, b) => a + b, 0); }
    let g = ''; C.forEach((c, i) => { const y = 104 - i * 25; g += T(72, y + 14, c, { fs: 12, a: 'end', c: i == n ? LJ : NV }) + R(80, y, 220, 20, '#EEF1F7', { r: 4 }) + (w[i] ? R(80, y, 2.2 * w[i], 20, i == n ? LJ : AZ, { r: 4 }) : '') + T(306, y + 14, w[i] + '%', { fs: 12, a: 'start' }); });
    return { f: [360, 130, g], n: ['<b>Ninguém sai.</b> O berço é a sentença, e a religião explica o porquê.', 'Quase ninguém sai. De vez em quando, um rei vende um título.', 'Dá para sair, e o berço ainda <b>pesa</b>: a camada de origem é a mais provável.', 'Aqui o berço não diria nada. Nenhum país conhecido funciona assim.'][s.s] }; });
};
// M2: quem pode vestir o quê
SW.roupa = function (el) {
  const P = ['criado', 'mercador rico', 'cavaleiro', 'rainha'], K = [['lã grossa', '#B08D57', 0], ['lã fina', '#4B6B3C', 1], ['veludo', '#8B1E3F', 2], ['seda púrpura', '#6B2FA0', 3]], D = [0, 3, 2, 3];
  cena(el, [{ id: 'p', r: 'Quem é', op: P }, { id: 'k', r: 'Tecido', op: K.map(k => k[0]) }], s => {
    const k = K[s.k], ok = k[2] <= s.p, din = k[2] <= D[s.p]; let g = `<path d="M50 118 L74 48 H106 L130 118 Z" fill="${k[1]}" stroke="${NV}" stroke-width="2"/><circle cx="90" cy="30" r="17" fill="#F2C9A5" stroke="${NV}" stroke-width="2"/><circle cx="84" cy="28" r="2" fill="${NV}"/><circle cx="96" cy="28" r="2" fill="${NV}"/><path d="M83 ${ok ? 36 : 39} Q90 ${ok ? 42 : 33} 97 ${ok ? 36 : 39}" fill="none" stroke="${NV}" stroke-width="2"/>` + (s.p == 3 ? `<path d="M76 16 L78 2 L85 10 L90 0 L95 10 L102 2 L104 16 Z" fill="${LJ}" stroke="${NV}"/>` : '');
    [['tem dinheiro para comprar?', din], ['a lei permite?', ok]].forEach((q, i) => { const y = 24 + i * 46; g += T(160, y, q[0], { fs: 12, a: 'start' }) + R(160, y + 8, 60, 22, q[1] ? VD : VM, { r: 5 }) + T(190, y + 23, q[1] ? 'sim' : 'não', { fs: 12.5, c: '#fff' }); });
    return { f: [360, 122, g], n: ok && din ? (s.k < s.p ? 'Pode, mas quem está em cima quase nunca se veste para baixo.' : 'Cada tecido no seu degrau. A rua inteira sabe quem passou.') : din ? '<b>Aqui está o problema.</b> Ele pode pagar, e a lei diz não: multa de dez libras por dia.' : s.p == 0 ? 'Nem dinheiro nem permissão. Um criado foi preso por menos: um calção estufado.' : 'Falta dinheiro, mesmo com título. As escadas não são a mesma.' }; });
};
// M3: faixas da FGV e a renda por pessoa
SW.faixa = function (el) {
  const F = [['E', 0, 1580, '#1E3A8A'], ['D', 1580, 2525, AZ], ['C', 2525, 10885, TQ], ['B', 10885, 14191, LJ], ['A', 14191, 20000, '#F5C542']];
  cena(el, [{ id: 'r', r: 'renda da casa', a: 1000, b: 20000, v: 3000, st: 500, fmt: v => fmt(v) }, { id: 'p', r: 'moradores', a: 1, b: 8, v: 6 }], s => {
    const k = F.findIndex(f => s.r <= f[2]), X = v => 20 + v * .016; let g = ''; F.forEach((f, i) => g += R(X(f[1]), 26, X(f[2]) - X(f[1]), 26, f[3], { r: 2 }) + (i == 1 ? '' : T((X(f[1]) + X(f[2])) / 2, 44, f[0], { fs: 13, c: i == 4 ? NV : '#fff' })) + (i == 1 ? T((X(f[1]) + X(f[2])) / 2, 44, 'D', { fs: 11, c: '#fff' }) : ''));
    g += `<path d="M${X(s.r)} 24 l-7 -11 h14 Z" fill="${VM}"/>`; for (let i = 0; i < s.p; i++) g += gente(40 + i * 26, 116, TQ, .9);
    g += T(300, 88, 'por pessoa', { fs: 11, c: CZ }) + T(300, 110, fmt(Math.round(s.r / s.p)), { fs: 18, c: VM });
    return { f: [360, 122, g], n: `Classe <b>${F[k][0]}</b>, com ${fmt(Math.round(s.r / s.p))} reais por pessoa. ` + (k == 2 ? (s.r / s.p < 700 ? 'A mesma letra de quem mora sozinho com nove mil.' : s.r / s.p > 5000 ? 'A mesma letra de seis pessoas com três mil.' : 'É a faixa mais larga: nela cabem 60,9% do país.') : k > 2 ? 'A e B, juntas, são pouco mais de 17% do país.' : 'D e E, juntas, são cerca de 22% do país.') }; });
};
// M4: cem crianças nascidas entre os 25% mais pobres
SW.cem = function (el) {
  const D = [['todos', 48], ['homens', 33], ['mulheres', 65], ['brancos', 36], ['não brancos', 52], ['mulheres não brancas', 69]];
  cena(el, [{ id: 'k', r: 'Nasceram entre os mais pobres', op: D.map(d => d[0]) }, { id: 'x', r: 'se o berço não pesasse', op: ['esconder', 'comparar'] }], s => {
    const n = D[s.k][1]; let g = ''; for (let i = 0; i < 100; i++) { const x = 24 + (i % 20) * 16.2, y = 14 + Math.floor(i / 20) * 19; g += `<circle cx="${x}" cy="${y}" r="6.6" fill="${i < n ? VM : '#BBE3C8'}"/>` + (s.x && i < 25 ? `<circle cx="${x}" cy="${y}" r="7.6" fill="none" stroke="${NV}" stroke-width="2"/>` : ''); }
    g += R(40, 106, 11, 11, VM, { r: 5 }) + T(57, 116, 'seguem na base', { fs: 11.5, a: 'start' }) + R(200, 106, 11, 11, '#BBE3C8', { r: 5 }) + T(217, 116, 'saíram dela', { fs: 11.5, a: 'start' });
    return { f: [360, 122, g], n: `De cada 100, <b>${n}</b> continuam entre os 25% mais pobres. ` + (s.x ? 'Com contorno: os 25 que haveria se o berço não contasse.' : ['Quase metade. E 8 chegam ao quarto mais rico.', 'Um terço dos homens.', 'Quase dois terços: o dobro dos homens.', 'Bem menos que entre os não brancos.', 'Mais da metade.', 'O berço, o gênero e a cor se somam.'][s.k]) }; });
};
// M5: peso da sorte numa seleção
SW.sorte = function (el) {
  const rg = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const conta = (w, N, sem) => { const r = rg(sem * 7919 + N), L = []; for (let i = 0; i < N; i++) { const m = r(), q = r(); L.push([m, m * (1 - w) + q * w, q]); } const A = [...L].sort((a, b) => b[0] - a[0]).slice(0, 10), B = [...L].sort((a, b) => b[1] - a[1]).slice(0, 10); return [B.map(b => A.includes(b)), B.reduce((a, b) => a + b[2], 0) / 10]; };
  let sem = 1;
  cena(el, [{ id: 'w', r: 'peso da sorte', a: 0, b: 50, v: 5, st: 5, fmt: v => v + '%' }, { id: 'n', r: 'candidatos', a: 50, b: 2000, v: 1000, st: 50, fmt: v => fmt(v) }, { id: 'go', bt: ['nova seleção'], c: 'alt', on: () => { sem++; } }], s => {
    const [b, q] = conta(s.w / 100, s.n, sem), k = b.filter(x => !x).length; let g = T(180, 14, 'os dez aprovados', { fs: 12 }); b.forEach((x, i) => g += gente(30 + i * 33, 82, x ? VD : LJ, 1.1));
    g += R(30, 94, 11, 11, VD, { r: 3 }) + T(47, 104, 'dez melhores em mérito', { fs: 11, a: 'start' }) + R(210, 94, 11, 11, LJ, { r: 3 }) + T(227, 104, 'entrou pela sorte', { fs: 11, a: 'start' });
    return { f: [360, 112, g], n: !s.w ? 'Sem sorte, entram exatamente os dez melhores.' : `<b>${k} de 10</b> não estavam entre os dez melhores. ` + (k == 0 ? 'Desta vez, deu certo. Faça outra seleção.' : k < 5 ? 'E são todos muito bons: o mérito deles é quase o mesmo.' : 'Com muita gente boa, o empate é grande, e a sorte desempata.') + ` A sorte média dos aprovados foi ${Math.round(q * 100)} em 100.` }; });
};
// M6: jogo viciado
SW.tabuleiro = function (el) {
  cena(el, [{ id: 'm', r: 'Regras', op: ['iguais', 'só o começo', 'viciadas'] }, { id: 'n', r: 'jogadas de cada um', a: 0, b: 120, v: 40, st: 10 }], s => {
    const A = n => (s.m ? 2000 : 1000) + n * (s.m == 2 ? 7 : 3.5) / 40 * (s.m == 2 ? 200 : 100), B = n => 1000 + n * 3.5 / 40 * 100, mx = 6400, X = n => 40 + n * 2.4, Y = v => 106 - v / mx * 96; let g = Ln(40, 106, 332, 106, NV, 1.6) + Ln(40, 8, 40, 106, NV, 1.6);
    [[B, VM], [A, VD]].forEach(([f, c]) => { g += Ln(X(0), Y(f(0)), X(s.n), Y(f(s.n)), c, 3.6) + `<circle cx="${X(s.n)}" cy="${Y(f(s.n))}" r="5" fill="${c}"/>`; });
    const a = A(s.n), b = B(s.n), i = s.m == 0; g += R(70, 118, 11, 11, VD, { r: 3 }) + T(87, 128, (i ? 'jogador 1: ' : 'rico: ') + fmt(Math.round(a)), { fs: 11.5, a: 'start' }) + R(210, 118, 11, 11, VM, { r: 3 }) + T(227, 128, (i ? 'jogador 2: ' : 'pobre: ') + fmt(Math.round(b)), { fs: 11.5, a: 'start' });
    return { f: [360, 134, g], n: i ? 'Mesmo começo, mesmos dados: na média, empatam. Agora, sim, a estratégia decide.' : `Distância: <b>${fmt(Math.round(a - b))}</b>. ` + (s.m == 1 ? 'Só o começo é desigual: a distância fica parada. Ainda dá para virar.' : s.n < 30 ? 'Acabou de começar, e o rico já se sente bom de jogo.' : 'Cada volta aumenta a distância. Nenhuma boa jogada do pobre alcança.') }; });
};
// M7: gradiente de Whitehall
SW.degraus = function (el) {
  cena(el, [{ id: 'a', r: 'Descontar cigarro, pressão e colesterol?', op: ['não', 'sim'] }, { id: 'v', r: 'Olhar', op: ['só topo e base', 'os quatro degraus'] }], s => {
    const V = s.a ? [1, 1.3, 1.7, 2.1] : [1, 1.6, 2.2, 3], N = ['topo', '2º degrau', '3º degrau', 'base'], K = [VD, TQ, LJ, VM]; let g = '';
    V.forEach((v, i) => { const x = 22 + i * 82, on = s.v || i == 0 || i == 3, h = v * 27; if (on) g += R(x, 104 - h, 62, h, K[i], { r: 4 }) + T(x + 31, 98 - h, i == 0 || i == 3 ? fmt(v) : '?', { fs: 14, c: K[i] }); g += T(x + 31, 120, N[i], { fs: 11, c: on ? NV : '#C3CAD8' }); });
    g += Ln(14, 104, 346, 104, NV, 1.6) + Ln(14, 77, 346, 77, NV, 1.2);
    return { f: [360, 126, g], n: (s.a ? 'A base cai de 3 para <b>2,1</b>. Diminuiu, e não sumiu: há algo além dos hábitos. ' : 'A base morre cerca de <b>3 vezes</b> mais que o topo. ') + (s.v ? 'Repare na forma: é uma escada, e não um muro. Até o segundo degrau perde para o primeiro.' : 'Parece um caso de pobres e ricos. Olhe os degraus do meio.') }; });
};
// M8: planta do avião
SW.aviao = function (el) {
  cena(el, [{ id: 'p', r: 'Primeira classe', op: ['não tem', 'tem'] }, { id: 'e', r: 'Embarque', op: ['pelo meio', 'pela frente'] }], s => {
    const o = s.p ? (s.e ? 3.84 * 2.18 : 3.84) : 1; let g = `<path d="M44 10 Q8 36 44 62 H318 L336 36 L318 10 Z" fill="#F4F6FB" stroke="${NV}" stroke-width="2"/>`;
    const x0 = s.p ? 128 : 54; if (s.p) { for (let i = 0; i < 3; i++) [16, 42].forEach(y => g += R(54 + i * 21, y, 15, 14, LJ, { r: 3 })); g += Ln(121, 12, 121, 60, NV, 2); }
    for (let x = x0; x < 306; x += 13) [15, 24, 41, 50].forEach(y => g += R(x, y, 9, 7, AZ, { r: 1.5 }));
    const d = s.e ? 48 : 190; g += `<path d="M${d} 80 V66 M${d - 5} 71 L${d} 64 L${d + 5} 71" fill="none" stroke="${VD}" stroke-width="3"/>` + T(d + 10, 80, 'entrada', { fs: 11, a: 'start', c: VD });
    g += T(20, 102, 'chance de confusão na econômica', { fs: 11, a: 'start', c: CZ }) + R(20, 108, 320, 14, '#EEF1F7', { r: 4 }) + R(20, 108, 320 * o / 9, 14, s.p ? VM : VD, { r: 4 });
    return { f: [360, 126, g], n: `<b>${fmt(Math.round(o * 10) / 10)} ${o == 1 ? 'vez' : 'vezes'}</b> a chance do avião sem primeira classe. ` + (!s.p ? (s.e ? 'Sem primeira classe, não há o que atravessar.' : 'As poltronas azuis serão as mesmas em todas as plantas.') : s.e ? 'Quem vai para trás atravessa as poltronas largas, uma a uma.' : 'As poltronas de trás não pioraram. Só ganharam vizinhos.') }; });
};
// dados dos desafios
const SIC = ['casta', 'estamento', 'classe'];
const SIQ = [['“Só quem tem sangue nobre pode ser general.”', 1, 'a lei reserva o cargo por nascimento e honra'], ['“Eles lavam os pratos à parte, porque ela os teria contaminado.”', 0, 'a ideia de pureza separa as pessoas'], ['“Abriu uma banca, depois três, e mudou de bairro.”', 2, 'a posição mudou com a economia'], ['“O camponês deve tirar o chapéu; está no regulamento do reino.”', 1, 'a honra é garantida por lei'], ['“Filho de lixeiro será lixeiro: é a sua dívida de outra vida.”', 0, 'o nascimento decide, com razão religiosa'], ['“Demitido, vendeu a casa e foi morar com a irmã.”', 2, 'caiu porque perdeu a renda'], ['“O duque deve a todo mundo, mas não paga imposto.”', 1, 'o privilégio não depende do bolso'], ['“Ninguém a proíbe de entrar; o preço faz isso.”', 2, 'a barreira é econômica']];
const ESC = ['riqueza', 'prestígio', 'poder'];
const ESQ = [['“Ninguém começa a festa antes de a benzedeira chegar.”', 1, 'ela é respeitada, e não paga nem manda por cargo'], ['“Ele vive dos aluguéis de vinte lojas.”', 0, 'tem bens que rendem'], ['“Com um telefonema, ela fecha a avenida.”', 2, 'decide pelos outros'], ['“A família perdeu tudo, menos o sobrenome.”', 1, 'sobrou o respeito ao nome'], ['“Trocou de carro três vezes no ano, e ninguém o cumprimenta.”', 0, 'há dinheiro sem respeito'], ['“O secretário escolhe quais ruas serão asfaltadas.”', 2, 'a decisão é dele'], ['“Chamam a cozinheira de mestra, até os médicos.”', 1, 'o saber dela é honrado'], ['“Sem cargo nenhum, é ele quem define os candidatos.”', 2, 'manda nos bastidores']];
const IDC = ['fechamento', 'mobilidade', 'meritocracia', 'gradiente'];
const IDQ = [['“O curso só aceita indicados por antigos sócios.”', 0, 'o grupo limita quem entra'], ['“O pai cortava cana; ela projeta pontes.”', 1, 'houve subida entre gerações'], ['“Os melhores vencem sempre; o resto é desculpa.”', 2, 'tudo se explica por talento e esforço'], ['“Cada ano a mais de estudo vem com um pouco mais de saúde.”', 3, 'muda degrau por degrau'], ['“No bairro, só se vende casa a quem os vizinhos aprovam.”', 0, 'a entrada é vigiada'], ['“Depois da crise, o gerente virou motorista.”', 1, 'desceu de camada'], ['“Ganhou o prêmio, e ninguém citou o treinador particular.”', 2, 'a vantagem sumiu atrás do mérito'], ['“Do diretor ao mensageiro, a pressão sobe em cada andar.”', 3, 'acompanha a hierarquia, sem salto']];
