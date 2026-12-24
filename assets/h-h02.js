// DidatiClick · História H02: simulações próprias (relógio de 7 milhões de anos, pegada, espécies, viagem humana, milho, antepassados)
HW.dia = function (el) {
  const E = [[0, 'Os ramos de humanos e chimpanzés se separam.'], [11.7, 'Pegadas de Laetoli: três pessoas na cinza.'], [13.03, 'Lucy caminha na Etiópia.'], [15.1, 'Primeiras ferramentas de pedra lascada.'], [17.5, '<i>Homo erectus</i>: corpo parecido com o nosso.'], [20.57, 'Fogo na caverna de Wonderwerk.'], [22.97, 'Surge o <i>Homo sapiens</i>.'], [23.77, 'Uma mão pintada numa caverna da Indonésia.'], [23.962, 'Primeiras roças.'], [23.982, 'Primeira escrita.']];
  cena(el, [{ id: 'm', r: 'Hora', a: 0, b: 1440, v: 780, fmt: v => `${Math.floor(v / 60)}h${String(v % 60).padStart(2, '0')}` }], s => {
    const h = s.m / 60, atr = 7e6 * (1 - h / 24), P = (x, r) => [180 + r * Math.sin(x / 24 * 2 * Math.PI), 100 - r * Math.cos(x / 24 * 2 * Math.PI)]; let k = E[0]; E.forEach(e => { if (e[0] <= h + .001) k = e; });
    let g = C(180, 100, 86, '#F7F9FD', NV, 3); for (let i = 0; i < 24; i += 6) { const [x, y] = P(i, 70); g += T(x, y + 5, i || 24, { fs: 13 }); } E.forEach(e => { const [x, y] = P(e[0], 86); g += C(x, y, 5, e == k ? LR : '#9AA8C7', '#fff', 1.5); }); const [x, y] = P(h, 60); g += Ln(180, 100, x, y, LR, 4) + C(180, 100, 6, NV);
    return { f: [360, 200, g], n: `<b>${atr < 1 ? 'Hoje' : 'Há ' + (atr >= 1e6 ? (atr / 1e6).toFixed(1).replace('.', ',') + ' milhões de anos' : fmt(Math.round(atr / 1000)) + ' mil anos')}.</b> ${k[1]} <span class="muted">Cada minuto vale quase 5 mil anos.</span>` };
  });
};
HW.pegada = function (el) {
  cena(el, [{ id: 'p', r: 'Pé', a: 10, b: 30, v: 21, u: 'cm' }], s => {
    const h = s.p / .15, H = h * .8; let g = R(0, 176, 360, 14, '#D9D2C3') + Ln(50, 176, 50, 16, '#9AA8C7', 1); for (let k = 0; k <= 200; k += 50) g += Ln(46, 176 - k * .8, 54, 176 - k * .8, NV) + T(40, 180 - k * .8, k, { a: 'end', fs: 11 });
    const x = 150, r = H * .075; g += C(x, 176 - H + r, r, '#8A5A38', NV, 1.5) + Ln(x, 176 - H + 2 * r, x, 176 - H * .46, '#8A5A38', H * .11) + Ln(x, 176 - H * .46, x - H * .07, 172, '#8A5A38', H * .065) + Ln(x, 176 - H * .46, x + H * .07, 172, '#8A5A38', H * .065) + Ln(x, 176 - H * .78, x - H * .15, 176 - H * .46, '#8A5A38', H * .045) + Ln(x, 176 - H * .78, x + H * .15, 176 - H * .46, '#8A5A38', H * .045) + Ln(100, 176 - H, 210, 176 - H, LR, 2, '5 4') + T(270, 92, `${Math.round(h)} cm`, { fs: 26, c: LR, w: 700 }) + `<ellipse cx="270" cy="140" rx="${s.p * 2}" ry="${s.p * .7}" fill="#8A6A45"/>` + T(270, 145, `${s.p} cm`, { fs: 12, c: '#fff' });
    return { f: [360, 190, g], n: `${s.p} ÷ 0,15 = <b>${Math.round(h)} cm</b>. ` + (h < 115 ? 'Perto da altura de Lucy, ou de uma criança de hoje.' : h < 150 ? 'Altura parecida com a dos menores que andaram em Laetoli, ou de um adolescente.' : h < 185 ? 'Altura de um adulto de hoje.' : 'Alto até para um jogador de basquete!') + ' <span class="muted">É uma estimativa.</span>' };
  });
};
const ESP = [['Australopithecus', 3.9, 2.9, 110, 450, '#15803D', 'África. A espécie de Lucy andava em pé e talvez ainda subisse em árvores.'], ['Homo habilis', 2.4, 1.5, 125, 640, '#C98A00', 'África. Ligado às primeiras pedras lascadas.'], ['Homo erectus', 1.9, .11, 170, 950, '#2457D6', 'África, Ásia. Primeiro grande viajante; usou fogo e machados de mão.'], ['Neandertal', .4, .04, 165, 1500, '#7A4BB5', 'Europa e oeste da Ásia. Forte, bom artesão, cuidava dos feridos.'], ['Denisovano', .3, .05, 0, 0, '#0E9AA7', 'Ásia. Conhecido sobretudo pelo DNA; há poucos ossos. Ainda se discute o tamanho dele.'], ['Homo sapiens', .3, 0, 168, 1350, '#F7821F', 'Nós. Da África para o mundo inteiro.']];
HW.parentes = function (el) {
  cena(el, [{ id: 'e', r: 'Espécie', op: ESP.map(x => x[0]), v: 0 }], s => {
    const x = ESP[s.e], sp = ESP[5], bar = (y, r, v, m, u, c) => T(12, y + 13, r, { a: 'start', fs: 12 }) + R(90, y, 200, 18, '#E5E9F2', { r: 4 }) + R(90, y, 200 * v / m, 18, c, { r: 4 }) + T(296, y + 14, v ? `${fmt(v)} ${u}` : '?', { a: 'start', fs: 12 });
    return { f: [360, 130, T(12, 20, x[0], { a: 'start', fs: 17, c: x[5], w: 700 }) + bar(32, 'altura', x[3], 200, 'cm', x[5]) + bar(58, 'cérebro', x[4], 1600, 'cm³', x[5]) + Ln(90 + 200 * sp[3] / 200, 28, 90 + 200 * sp[3] / 200, 54, NV, 2, '3 3') + Ln(90 + 200 * sp[4] / 1600, 56, 90 + 200 * sp[4] / 1600, 80, NV, 2, '3 3') + T(12, 104, `de ${x[1].toString().replace('.', ',')} a ${x[2] ? x[2].toString().replace('.', ',') : 'hoje'}${x[2] ? ' milhões de anos atrás' : ' (começo em milhões de anos)'}`, { a: 'start', fs: 12 }) + T(12, 122, 'linha tracejada: nós, hoje', { a: 'start', fs: 11, c: '#6B7280' })], n: x[6] + ' <span class="muted">Valores médios, aproximados.</span>' };
  });
};
HW.conviveu = function (el) {
  cena(el, [{ id: 'a', r: 'Milhares de anos atrás', a: 0, b: 4000, v: 100, st: 10, fmt: v => fmt(v) }], s => {
    const m = s.a / 1000, on = ESP.filter(x => m <= x[1] && m >= x[2]); let g = ''; ESP.forEach((x, i) => { const v = on.includes(x), y = 8 + i * 27; g += R(10, y, 200, 22, v ? x[5] : '#EEF1F7', { r: 5 }) + T(20, y + 16, x[0], { a: 'start', fs: 13, c: v ? '#fff' : '#9AA8C7' }) + (v ? T(222, y + 16, 'vivo', { a: 'start', fs: 12, c: x[5] }) : ''); });
    return { f: [360, 172, g + T(310, 92, on.length, { fs: 44, c: LR, w: 700 }) + T(310, 112, on.length == 1 ? 'espécie' : 'espécies', { fs: 12 })], n: on.length > 1 ? 'Mais de um tipo de gente no planeta ao mesmo tempo.' : on.length ? (on[0] == ESP[5] ? 'Só nós. Isso é raro na história: aconteceu há pouco tempo.' : 'Neste gráfico simples aparece uma; havia outras que não entraram aqui.') : 'Nenhuma destas seis. Os fósseis dessa época são poucos, e há outras espécies fora da lista.' };
  });
};
HW.rota = function (el, p) {
  cena(el, [{ id: 'a', r: 'Mil anos atrás', a: 0, b: 300, v: 0, fmt: v => `${300 - v}` }], s => {
    const t = 300 - s.a, on = p.pts.filter(q => q[2] >= t), u = on[on.length - 1]; let g = p.svg[2]; on.forEach(q => g += C(q[0], q[1], q == u ? 9 : 6, q == u ? LR : NV, '#fff', 2)); if (u) g += T(Math.max(60, Math.min(300, u[0])), u[1] < 30 ? u[1] + 24 : u[1] - 14, u[3], { fs: 13, c: VM });
    return { f: [p.svg[0], p.svg[1], g], n: u ? `<b>${u[3]}, há uns ${String(u[2]).replace('.', ',')} mil anos.</b> ${u[4]}` : '' };
  });
};
HW.milho = function (el) {
  cena(el, [{ id: 'g', r: 'Colheitas', a: 0, b: 5000, v: 0, st: 100, fmt: v => fmt(v) }], s => {
    const k = Math.pow(s.g / 5000, .6), n = Math.round(8 + k * 492), L = 34 + k * 240, H = 12 + k * 50; let g = R(0, 0, 360, 130, '#F4FBF1') + `<ellipse cx="180" cy="66" rx="${L / 2}" ry="${H / 2}" fill="#F5C542" stroke="#8A6414" stroke-width="2"/>`; const c = Math.max(4, Math.round(L / 11)), l = Math.max(1, Math.round(H / 10)); for (let i = 0; i < c; i++) for (let j = 0; j < l; j++) { const x = 180 - L / 2 + (i + .5) * L / c, y = 66 - H / 2 + (j + .5) * H / l; if (((x - 180) / (L / 2)) ** 2 + ((y - 66) / (H / 2)) ** 2 < .86) g += C(x, y, 3.6, '#E0A100', '#fff', .6); }
    return { f: [360, 130, g + T(180, 122, `uns ${n} grãos`, { fs: 14 })], n: s.g == 0 ? 'Teosinto: menos de dez grãos, com casca dura como pedra.' : s.g < 2000 ? 'A cada ano, alguém guarda a semente da maior. A diferença de um ano para o outro quase não se vê.' : s.g < 4500 ? 'A espiga já tem fileiras. A planta não consegue mais se semear sozinha: precisa de nós.' : 'Milho como o conhecemos. Povos do México e de toda a América criaram centenas de tipos.' };
  });
};
HW.avos = function (el) {
  cena(el, [{ id: 'g', r: 'Gerações', a: 1, b: 35, v: 3 }], s => {
    const n = 2 ** s.g, P = [[0, 8000], [500, 700], [1000, 450], [2000, 300]], anos = s.g * 25, pop = anos < 100 ? 2500 : anos < 250 ? 1000 : anos < 550 ? 500 : 400, N = ['', 'pais', 'avós', 'bisavós', 'trisavós'][s.g] || 'antepassados'; let g = ''; const k = Math.min(s.g, 5); for (let i = 0; i <= k; i++) { const c = 2 ** i, y = 120 - i * 22; for (let j = 0; j < c; j++) { const x = 180 + (j - (c - 1) / 2) * Math.min(60, 320 / c); g += C(x, y, c > 16 ? 3.6 : 6, i ? AZ : LR); } }
    return { f: [360, 170, g + T(180, 160, `${fmt(n)} ${N}`, { fs: 22, c: LR, w: 700 })], n: `Há uns <b>${anos} anos</b>. ` + (n > pop * 1e6 ? `O mundo inteiro tinha uns ${pop} milhões de pessoas. A conta passou: os mesmos antepassados se <b>repetem</b> na sua árvore. Somos todos primos.` : s.g < 5 ? 'Você talvez saiba o nome de alguns.' : 'Quase nenhum nome foi anotado. E basta faltar um para você não existir.') };
  });
};
