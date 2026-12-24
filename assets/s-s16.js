// S16 · Gênero: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5', TQ = '#0E9AA7', RS = '#E86A9A';
// M1: como nasce uma moda de cor
SW.moda = function (el) {
  cena(el, [{ id: 'p', r: 'começam com o rosa', a: 10, b: 90, v: 52, st: 2, fmt: v => v + '%' }, { id: 'k', r: 'quanto imitam', a: 0, b: 10, v: 6 }, { id: 'g', r: 'gerações', a: 0, b: 12, v: 0 }], s => {
    let p = s.p / 100; for (let i = 0; i < s.g; i++) p = Math.max(0, Math.min(1, p + s.k / 10 * 4 * p * (1 - p) * (2 * p - 1))); const n = Math.round(p * 100); let g = '';
    for (let i = 0; i < 100; i++) { const x = 18 + (i % 20) * 17, y = 14 + Math.floor(i / 20) * 20; g += C(x, y, 7.2, i < n ? RS : AZ) + C(x - 2.4, y - 1, 1, '#fff') + C(x + 2.4, y - 1, 1, '#fff'); }
    return { f: [360, 106, g], n: `Meninas de rosa: <b>${n}%</b>. ` + (!s.g ? 'Passe as gerações e veja.' : !s.k ? 'Ninguém imita ninguém: a mistura fica como estava.' : s.p == 50 ? 'Empate perfeito: ninguém tem uma maioria para seguir. Mude uma pessoa.' : n > 97 || n < 3 ? '<b>Virou regra.</b> Quem nascer agora dirá que é natural. Comece do outro lado e veja a cor oposta vencer.' : 'A maioria cresce porque é maioria. Passe mais gerações.') }; });
};
// M2: direitos por lugar, época e pessoa
SW.portas = function (el) {
  const Dn = ['herdar a casa', 'chefiar a família', 'trabalhar sem licença', 'falar na assembleia', 'casar e ter filhos'], M = [[[0, 0, 0, 0, 1], [1, 1, 1, 1, 0], [1, 1, 1, 1, 1]], [[1, 0, 0, 1, 1], null, [1, 1, 1, 1, 1]], [[1, 1, 1, 1, 1], null, [1, 1, 1, 1, 1]]];
  cena(el, [{ id: 'l', r: 'Lugar e época', op: ['Kanun, Albânia', 'Brasil, 1950', 'Brasil, hoje'] }, { id: 'p', r: 'Pessoa', op: ['mulher', 'mulher que jurou', 'homem'] }], s => {
    const m = M[s.l][s.p]; let g = ''; Dn.forEach((d, i) => { const y = 4 + i * 23, ok = m && m[i]; g += R(40, y, 280, 19, m ? (ok ? '#DCFCE7' : '#FDECEC') : '#EEF1F7', { r: 5 }) + T(52, y + 14, d, { fs: 12, a: 'start' }) + T(308, y + 14, m ? (ok ? 'aberta' : 'fechada') : 'não existe', { fs: 11, a: 'end', c: m ? (ok ? VD : VM) : CZ }); });
    return { f: [360, 120, g], n: !m ? 'Aqui ninguém precisou desse juramento. <b>Ele só faz sentido onde as portas estão fechadas.</b>' : ['Quase tudo trancado. E o casamento era escolhido pela família.', 'Quatro portas se abrem, e uma se fecha para sempre.', 'Todas abertas, sem juramento nenhum.', 'Já vota, mas precisa de licença do marido para trabalhar. Isso durou até 1962.', '', 'Todas abertas. Ele ainda assina a licença dela.', 'Na lei, tudo aberto. E na prática? Veja os módulos 4 e 5.', '', 'Na lei, os mesmos direitos dela.'][s.l * 3 + s.p] }; });
};
// M3: rótulo e brinquedo
SW.bebex = function (el) {
  const D = [[65, 20, 15], [15, 80, 5], [25, 40, 35]];
  cena(el, [{ id: 'r', r: 'Dizem que é', op: ['menino', 'menina', 'não sei'] }], s => {
    const d = D[s.r]; let g = `<path d="M34 104 Q28 52 60 52 Q92 52 86 104 Z" fill="#FACC15"/>` + C(60, 36, 22, '#FBE3CF', NV, 2) + C(52, 35, 2.4, NV) + C(68, 35, 2.4, NV) + `<path d="M53 44 Q60 50 67 44" fill="none" stroke="${NV}" stroke-width="2"/>`;
    ['bola', 'boneca', 'argola'].forEach((b, i) => { const y = 8 + i * 34; g += T(162, y + 17, b, { fs: 12, a: 'end' }) + R(170, y, 140, 24, '#EEF1F7', { r: 4 }) + R(170, y, 1.4 * d[i], 24, [AZ, RS, CZ][i], { r: 4 }) + T(318, y + 17, d[i] + '%', { fs: 13, a: 'start' }); });
    return { f: [360, 112, g], n: ['“Que menino forte!” A bola vai na frente.', '“Que mocinha delicada!” <b>É o mesmo bebê</b>, com o mesmo macacão.', 'Sem rótulo, a escolha se espalha. E todos perguntam: mas é o quê?'][s.r] }; });
};
// M4: a semana de um casal
SW.semana = function (el) {
  cena(el, [{ id: 'a', r: 'emprego dela', a: 0, b: 60, v: 40, st: 2, u: ' h' }, { id: 'c', r: 'emprego dele', a: 0, b: 60, v: 44, st: 2, u: ' h' }, { id: 'n', r: 'serviço da casa', a: 10, b: 60, v: 30, st: 2, u: ' h' }, { id: 'f', r: 'parte dela na casa', a: 0, b: 100, v: 65, st: 5, fmt: v => v + '%' }], s => {
    const h1 = s.n * s.f / 100, h2 = s.n - h1, L = [['ela', s.a, h1], ['ele', s.c, h2]]; let g = ''; L.forEach((l, i) => { const y = 8 + i * 40, k = 262 / 168, d = 63, r = Math.max(0, 168 - l[1] - l[2] - d); let x = 40; [[l[1], AZ], [l[2], LJ], [d, NV], [r, VD]].forEach(([v, c]) => { g += R(x, y, v * k, 28, c); if (v * k > 24) g += T(x + v * k / 2, y + 19, Math.round(v), { fs: 12, c: '#fff' }); x += v * k; }); g += T(32, y + 19, l[0], { fs: 13, a: 'end' }); });
    ['emprego', 'casa', 'sono', 'livre'].forEach((t, i) => g += R(40 + i * 76, 92, 10, 10, [AZ, LJ, NV, VD][i], { r: 2 }) + T(54 + i * 76, 101, t, { fs: 11, a: 'start' }));
    const d = (s.c + h2) - (s.a + h1); return { f: [312, 108, g], n: `Trabalho somado: ela, <b>${Math.round(s.a + h1)} h</b>; ele, <b>${Math.round(s.c + h2)} h</b>. ` + (Math.abs(d) < 2 ? 'Equilibrado. Repare: igual no total, mesmo que não seja igual em cada tarefa.' : d < 0 ? `Ela trabalha ${Math.round(-d)} horas a mais. Em um ano, são ${Math.round(-d * 52 / 8)} dias de oito horas.` : `Agora é ele quem trabalha ${Math.round(d)} horas a mais.`) }; });
};
// M5: cargos e média salarial
SW.cargos = function (el) {
  const S = [2000, 4000, 12000], H = [40, 40, 20];
  cena(el, [{ id: 'd', r: 'delas na direção', a: 0, b: 20, v: 5 }, { id: 'e', r: 'No mesmo cargo', op: ['elas ganham 10% menos', 'salário igual'] }], s => {
    const m = [40 + (20 - s.d), 40, s.d], w = s.e ? 1 : .9, mh = H.reduce((a, h, i) => a + h * S[i], 0) / 100, mm = m.reduce((a, h, i) => a + h * S[i] * w, 0) / 100; let g = '';
    ['apoio', 'técnico', 'direção'].forEach((t, i) => { const y = 84 - i * 34; g += T(56, y + 17, t, { fs: 11.5, a: 'end' }) + R(64, y, H[i] * 1.6, 11, AZ, { r: 2 }) + R(64, y + 13, m[i] * 1.6, 11, LJ, { r: 2 }) + T(68 + H[i] * 1.6, y + 10, H[i], { fs: 10, a: 'start', c: AZ }) + T(68 + m[i] * 1.6, y + 23, m[i], { fs: 10, a: 'start', c: LJ }); });
    const dif = Math.round((1 - mm / mh) * 100); g += T(272, 28, 'média deles: ' + fmt(mh), { fs: 11, c: AZ }) + T(272, 46, 'média delas: ' + fmt(Math.round(mm)), { fs: 11, c: LJ }) + T(272, 80, dif ? '−' + dif + '%' : 'igual', { fs: 24, c: dif ? VM : VD });
    return { f: [360, 112, g], n: s.e && s.d < 20 ? `Mesmo cargo, mesmo salário, e a média <b>ainda</b> difere ${dif}%. Falta mulher na direção.` : s.e ? '<b>Igual.</b> Foram precisas as duas mudanças: o salário e a escada.' : s.d >= 20 ? 'Elas chegaram ao topo, e ainda ganham menos por cargo. Falta a outra metade.' : `Diferença de ${dif}%: salário menor no cargo e poucas na direção. Mexa em uma coisa de cada vez.` }; });
};
// M6: mulheres na Câmara
SW.camara = function (el) {
  const D = [['1933', 0, '1 deputada eleita pelo povo: Carlota.'], ['1986', 5, 'Na eleição da Constituinte, eram cerca de 5 em cada 100.'], ['2018', 15, '77 de 513.'], ['2022', 18, '91 de 513.'], ['2026', 21, '109 de 513, o recorde até aqui.'], ['mesmo ritmo', 50, '']];
  cena(el, [{ id: 'k', r: 'Eleição de', op: D.map(d => d[0]) }], s => {
    const d = D[s.k], n = s.k ? d[1] : 1; let g = '', P = []; for (let r = 0; r < 5; r++) { const m = 14 + r * 3; for (let i = 0; i < m; i++) { const a = Math.PI * (1 - i / (m - 1)), R0 = 52 + r * 13; P.push([180 + R0 * 1.45 * Math.cos(a), 112 - R0 * Math.sin(a), a]); } } P.sort((a, b) => b[2] - a[2]);
    P.forEach((p, i) => g += C(p[0], p[1], 4.4, i < n ? LJ : '#C9D3E6')); g += T(180, 104, s.k ? n + ' em 100' : 'uma', { fs: 20, c: LJ });
    return { f: [360, 120, g], n: s.k == 5 ? 'Subindo 18 cadeiras por eleição, como de 2022 a 2026, a metade só chega por volta de <b>2062</b>. Quantos anos você terá?' : d[2] + (s.k == 0 ? ' A Assembleia tinha mais de duzentos homens.' : s.k == 4 ? ' As mulheres são mais da metade dos eleitores.' : '') }; });
};
// M7: ciclo da violência e ajuda
SW.ciclo = function (el) {
  cena(el, [{ id: 'f', r: 'Fase', op: ['tensão', 'explosão', '“lua de mel”'] }, { id: 'n', r: 'voltas que já deu', a: 1, b: 6, v: 1 }], s => {
    let g = '', p = ''; for (let a = 0; a <= s.n * 2 * Math.PI + .01; a += .1) { const r = 58 - a * 1.25, x = 100 + r * 1.35 * Math.sin(a), y = 62 - r * Math.cos(a) * .92; p += (p ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } g += `<path d="${p}" fill="none" stroke="${VM}" stroke-width="2.4"/>`;
    const a0 = [0, 2.1, 4.2][s.f] + (s.n - 1) * 2 * Math.PI, r0 = 58 - a0 * 1.25; g += C(100 + r0 * 1.35 * Math.sin(a0), 62 - r0 * Math.cos(a0) * .92, 7, LJ, NV, 2);
    g += T(272, 40, ['tensão', 'explosão', 'desculpas'][s.f], { fs: 16, c: [LJ, VM, TQ][s.f] }) + T(272, 62, 'volta ' + s.n, { fs: 12 }) + T(272, 84, s.n < 3 ? 'intervalo longo' : s.n < 5 ? 'mais curto' : 'quase sem pausa', { fs: 12, c: CZ });
    return { f: [360, 126, g], n: ['<b>O que fazer:</b> não deixe a pessoa se isolar. Convide, escute, guarde com ela uma cópia dos documentos.', '<b>O que fazer:</b> ligue 190. Não entre sozinho na briga. Fique com ela depois.', '<b>O que fazer:</b> não brigue com a esperança dela. Diga: “acredito em você” e ofereça o 180. É quando ela mais duvida.'][s.f] + (s.n >= 4 ? ' O risco está crescendo.' : '') }; });
};
// M8: altura da barra e quem alcança
SW.barra = function (el) {
  const F = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), d = .3989423 * Math.exp(-z * z / 2), p = d * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
  cena(el, [{ id: 'h', r: 'altura da barra', a: 170, b: 230, v: 200, st: 1, u: ' cm' }], s => {
    const n = s.h / 1.2, h = 1 - F((n - 173) / 7), m = 1 - F((n - 160) / 6.5), y = 118 - s.h * .46; let g = Ln(10, 118, 200, 118, NV, 2) + Ln(20, y, 190, y, VM, 5);
    [[70, 173, AZ], [140, 160, LJ]].forEach(([x, a, c]) => { const al = a * 1.2 >= s.h; g += gente(x, 118, c, a * .46 / 48.5) + Ln(x + 12, 118 - a * .36, x + 18, 118 - Math.min(a * 1.2, s.h) * .46, c, 4) + (al ? C(x + 18, y, 4, c) : ''); });
    [['homens', h, AZ], ['mulheres', m, LJ]].forEach((l, i) => { g += T(222, 34 + i * 46, l[0], { fs: 12, a: 'start' }) + R(222, 40 + i * 46, 100, 16, '#EEF1F7', { r: 3 }) + R(222, 40 + i * 46, 100 * l[1], 16, l[2], { r: 3 }) + T(328, 53 + i * 46, Math.round(l[1] * 100) + '%', { fs: 12, a: 'start' }); });
    return { f: [366, 124, g], n: h > .97 && m > .97 ? '<b>Quase todos alcançam.</b> Mas os mais altos batem a cabeça? Talvez a saída sejam duas barras.' : h - m > .3 ? 'Feita para o homem médio. De cada 100 mulheres, ' + Math.round(100 - m * 100) + ' viajam sem apoio, e o cartaz diz “segure-se”.' : h < .3 ? 'Quase ninguém alcança. Para quem foi feita?' : 'A diferença diminuiu. Alguns centímetros mudam quem cabe no ônibus.' }; });
};
// dados dos desafios
const SGC = ['sexo (corpo)', 'gênero (costume)'];
const SGQ = [['“Moça de família não ri alto.”', 1, 'a regra muda com a época e o lugar'], ['“O corpo dela produz leite depois do parto.”', 0, 'é um processo do corpo'], ['“Rapaz que dança balé é estranho.”', 1, 'na Rússia, é motivo de orgulho'], ['“A barba cresce por ação de hormônios.”', 0, 'vem do corpo'], ['“Quem dirige na viagem é o pai.”', 1, 'é divisão de papéis'], ['“Ela tem dois cromossomos X.”', 0, 'está nas células'], ['“Presente de menina é cozinha de plástico.”', 1, 'alguém decidiu isso'], ['“Só quem tem útero engravida.”', 0, 'depende do corpo']];
const PQC = ['papel de gênero', 'identidade de gênero', 'orientação sexual'];
const PQQ = [['“Deixe que o seu irmão troca a lâmpada; você põe a mesa.”', 0, 'reparte tarefas pelo gênero'], ['“Desde criança eu sabia que era uma menina.”', 1, 'diz quem a pessoa é'], ['“Minha tia e a esposa dela vêm no domingo.”', 2, 'fala de quem ela ama'], ['“Homem não usa creme no rosto.”', 0, 'dita um modo de ser'], ['“No meu documento novo está o nome que me representa.”', 1, 'é reconhecimento de quem se é'], ['“Eu me apaixono por garotos.”', 2, 'fala de atração'], ['“Secretária tem de estar maquiada.”', 0, 'exige um modo só delas'], ['“Não me sinto nem homem nem mulher.”', 1, 'fala de si']];
const VIC = ['psicológica', 'moral', 'patrimonial'];
const VIQ = [['“Todo mês entrega o salário a ele e pede dinheiro para o ônibus.”', 2, 'ele controla o que é dela'], ['“Ele confere as mensagens dela toda noite.”', 0, 'vigia e tira a liberdade'], ['“Contou na igreja uma traição que não houve.”', 1, 'atacou a reputação'], ['“Escondeu os documentos para ela não viajar.”', 2, 'reteve o que é dela'], ['“Diz que ela é burra e que ninguém mais a quer.”', 0, 'humilha para prender'], ['“Criou um perfil falso para difamá-la.”', 1, 'espalhou mentiras'], ['“Jogou fora os livros do curso dela.”', 2, 'destruiu bens dela'], ['“Se sair com as amigas, ele passa três dias sem falar.”', 0, 'castiga para controlar']];
const IGC = ['socialização', 'divisão sexual do trabalho', 'teto de vidro', 'androcentrismo'];
const IGQ = [['“A farda da bombeira foi feita com o molde do colega.”', 3, 'o corpo masculino virou padrão'], ['“O menino aprendeu cedo que chorar dá castigo.”', 0, 'o costume foi ensinado'], ['“Quem falta ao trabalho quando a criança adoece é sempre ela.”', 1, 'o cuidado ficou para uma só'], ['“Há vinte anos na empresa, treinou todos os seus chefes.”', 2, 'algo invisível segura a subida'], ['“O manual do infarto só descrevia sintomas de homens.”', 3, 'metade ficou de fora do estudo'], ['“A avó só chama as netas para tirar a mesa.”', 0, 'a lição começa cedo'], ['“Ele cozinha no restaurante; em casa, quem cozinha é ela.”', 1, 'a mesma tarefa muda de dono'], ['“Metade das professoras; um só nome feminino entre os reitores.”', 2, 'elas somem no topo']];
