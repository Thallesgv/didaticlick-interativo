// AR17 · Do Neoclássico ao Impressionismo: interativos e dados dos desafios.
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VM = '#C8321A', VD = '#2F9E6E';
const Pa = (d, f = 'none', c = NV, w = 2) => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const El = (x, y, a, b, f, c = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
const G = (g, t) => `<g transform="${t}">${g}</g>`, pr = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }, lim = (v, a, b) => Math.max(a, Math.min(b, v)), n1 = v => v.toFixed(1), q = n => [...Array(n).keys()], TAU = Math.PI * 2;
const Tela = (W, H, b, bg = '#F4F7FD') => [W, H, `<svg x="0" y="0" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${R(0, 0, W, H, bg)}${b}</svg>` + R(.5, .5, W - 1, H - 1, 'none', { s: '#9AA8C7', r: 4 })];
const Op = (g, o) => `<g opacity="${o}">${g}</g>`;
const Tx = (x, y, t, fs, o = {}) => `<text x="${x}" y="${y}" font-size="${fs}" font-family="${o.f || 'Poppins,Arial,sans-serif'}" font-weight="${o.w || 700}" text-anchor="${o.a || 'middle'}" fill="${o.c || NV}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.i ? ' font-style="italic"' : ''}>${t}</text>`;
const MAD = '#8A6A44', PEL = '#E8BE97', im = (f, x, y, w, h, o = '') => `<image href="../assets/obras/${f}" x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" preserveAspectRatio="none" ${o}/>`;
const hexA = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => { const A = hexA(a), B = hexA(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const vulto = (x, y, h, c, p = PEL, cb = '#3B2A1E') => Pa(`M${n1(x - h * .13)} ${n1(y - h * .72)}Q${n1(x)} ${n1(y - h * .82)} ${n1(x + h * .13)} ${n1(y - h * .72)}L${n1(x + h * .2)} ${n1(y)}H${n1(x - h * .2)}Z`, c, NV, 1.2) + C(n1(x), n1(y - h * .88), n1(h * .11), cb) + El(n1(x), n1(y - h * .86), n1(h * .08), n1(h * .095), p);
// ---- desafios
const visD = o => SVG(330, 104, R(14, 14, 302, 58, '#fff', { s: NV, w: 1.6, r: 5 }) + q(o.d).map(i => R(20 + (i % 15) * 19.4, 20 + Math.floor(i / 15) * 24, 16, 18, '#F6D9B8', { s: LJ, w: 1 })).join('') + T(165, 92, `${o.t} visitantes em ${o.d} dias`, { fs: 14 }));
const projD = o => SVG(330, 130, R(20, 78, o.l * .34, o.h * .34, '#2457D6', { s: NV, w: 1.6 }) + T(20 + o.l * .17, 72, o.l + ' cm', { fs: 12 }) + Ln(76, 90, 112, 90, LJ, 3) + T(94, 82, '× ' + o.k, { fs: 13, c: LJ }) + R(124, 12, 140, 140 * o.h / o.l, '#DDE7F7', { s: NV, w: 1.6 }) + T(286, 12 + 70 * o.h / o.l, '?', { fs: 26, c: LJ }));
// ---- módulo 1: editar a notícia
AW.noticia = function (el) {
  cena(el, [{ id: 'q', r: 'Quem aparece', op: ['só a vítima', 'a vítima e a assassina'] }, { id: 'f', r: 'Fundo', op: ['vazio', 'quarto cheio'] }, { id: 'l', r: 'Luz', op: ['por igual', 'de um lado'] }], s => {
    let g = R(0, 0, 340, 210, s.f ? '#B79C78' : '#4B4A3A');
    if (s.f) g += q(5).map(i => R(40 + i * 0, 0, 0, 0, 'none')).join('') + R(20, 14, 92, 58, '#7A5A38', { s: '#4A3420', w: 2 }) + q(9).map(i => R(25 + i * 9.4, 20 + pr(i) * 6, 7, 46 - pr(i) * 6, ['#8E3B2E', '#35557A', '#5E7A46', '#B98C3A'][i % 4])).join('') + R(136, 16, 64, 50, '#EFE3C4', { s: '#4A3420', w: 2 }) + Pa('M144 56L158 34L170 48L182 28L194 56', 'none', '#6B5A3E', 1.6) + R(222, 12, 44, 60, '#BFE0F5', { s: '#4A3420', w: 3 }) + Ln(244, 12, 244, 72, '#4A3420', 2);
    if (s.q) g += vulto(296, 200, 150, '#8C6FA8') + Pa('M282 100L262 122', 'none', PEL, 7);
    g += R(28, 128, 184, 78, '#E9E1CC', { s: NV, w: 1.4 }) + q(8).map(i => Ln(40 + i * 22, 134, 37 + i * 22 + pr(i) * 6, 202, '#C9BE9F', 1.6)).join('') + R(96, 120, 128, 14, '#3F6B4C', { s: NV, w: 1.2 });
    g += Pa('M50 130Q46 100 66 92Q92 86 104 104L108 128Z', PEL, NV, 1.4) + G(El(0, 0, 14, 17, PEL, NV, 1.4) + Pa('M-17 -3Q-20 -24 0 -24Q20 -24 17 -2Q0 -12 -17 -3Z', '#F6F1E2', NV, 1.4) + Pa('M-7 3h6M3 3h6M-3 11q3 -2 6 0', 'none', NV, 1.2), 'translate(66,80) rotate(-24)');
    g += Pa('M100 108Q128 112 156 118', 'none', '#B98F66', 13) + Pa('M100 108Q128 112 156 118', 'none', PEL, 10.5) + G(R(0, -16, 26, 20, '#FBF7EA', { s: NV, w: 1 }) + Ln(4, -10, 21, -10, NV, 1) + Ln(4, -5, 18, -5, NV, 1), 'translate(152,116) rotate(8)');
    g += Pa('M58 118Q50 154 66 186', 'none', '#B98F66', 13) + Pa('M58 118Q50 154 66 186', 'none', PEL, 10.5) + Pa('M66 190L84 170', 'none', '#fff', 2.4);
    g += R(176, 142, 60, 66, '#B98C55', { s: NV, w: 1.6 }) + Tx(206, 172, 'A', 13) + Tx(206, 188, 'MARAT', 12);
    if (s.l) g += '<defs><linearGradient id="lm" x1="0" y1="0" x2="1" y2=".5"><stop offset="0" stop-color="#FFF2C4" stop-opacity=".28"/><stop offset=".45" stop-color="#1A1710" stop-opacity=".08"/><stop offset="1" stop-color="#0D0B08" stop-opacity=".72"/></linearGradient></defs>' + R(0, 0, 340, 210, 'url(#lm)');
    const k = (s.q ? 0 : 1) + (s.f ? 0 : 1) + (s.l ? 1 : 0);
    return { f: Tela(340, 210, g), n: k == 3 ? 'A escolha de David: ninguém para acusar, nada para distrair. A notícia virou <b>altar</b>.' : s.q && s.f ? 'Agora é uma cena de crime. O olho procura <b>quem fez</b>, e não quem morreu.' : s.q ? 'Com ela no quadro, a história passa a ser dos <b>dois</b>.' : s.f ? 'Livros, mapa, janela: parece a casa de alguém, num dia comum.' : 'Falta só a luz vir de um lado.' };
  });
};
// ---- módulo 2: a lanterna de Goya e o viajante
AW.lanterna = function (el) {
  cena(el, [{ id: 'x', r: 'lugar da lanterna', a: 0, b: 10, v: 4, fmt: v => v < 4 ? 'atrás das vítimas' : v < 7 ? 'no meio' : 'atrás dos soldados' }, { id: 'f', r: 'força da luz', a: 1, b: 10, v: 8 }], s => {
    const X = 34 + s.x * 27, Lz = x => Math.max(0, 1 - Math.abs(x - X) / (60 + s.f * 16)) * (.35 + s.f * .065);
    let g = R(0, 0, 340, 200, '#15151B') + Pa('M0 90Q90 60 190 118V200H0Z', mix('#2A241A', '#C9A25E', Lz(90) * .8), 'none', 0) + R(0, 156, 340, 44, '#2B241B') + `<ellipse cx="${n1(X)}" cy="172" rx="${50 + s.f * 13}" ry="${12 + s.f * 1.6}" fill="#F2D58A" opacity="${n1(s.f * .5) / 10}"/>`;
    const V = [[40, 60], [66, 66], [132, 62]].map(([x, h], i) => { const l = Lz(x); return vulto(x, 174, h, mix('#1F1B18', ['#6B7A5A', '#8A6B4E', '#5C5A70'][i], l), mix('#1F1814', PEL, l), '#0E0B0A'); }).join('');
    const l = Lz(100), br = mix('#22201C', '#FFFDF2', l), pe = mix('#1F1814', PEL, l);
    g += V + Pa('M92 118L74 84M108 118L128 82', 'none', '#0E0B0A', 12) + Pa('M92 118L74 84M108 118L128 82', 'none', br, 9.5) + C(73, 80, 5, pe) + C(129, 78, 5, pe) + Pa('M88 112H112L114 148H86Z', br, '#0E0B0A', 1.4) + Pa('M86 148H114L116 176H84Z', mix('#1F1B12', '#E0B548', l), '#0E0B0A', 1.4) + C(100, 100, 9, '#0E0B0A') + El(100, 103, 6.5, 8, pe);
    g += q(4).map(i => { const x = 224 + i * 27, m = Lz(x) * (X < x ? .35 : 1); return Pa(`M${x - 12} 176L${x - 10} 118Q${x} 108 ${x + 12} 118L${x + 16} 176Z`, mix('#0F1016', '#7D7462', m), '#050508', 1.4) + R(x - 9, 90, 18, 26, mix('#0B0B10', '#4A4038', m), { s: '#050508', w: 1.2 }) + Ln(x - 6, 122, x - 74, 118, mix('#23232B', '#C9CBD2', Lz(x - 50)), 2.6); }).join('');
    g += R(X - 10, 152, 20, 24, '#FFF3C2', { s: '#6B5320', w: 2 }) + Ln(X - 10, 164, X + 10, 164, '#6B5320', 1.2);
    return { f: Tela(340, 200, g, '#15151B'), n: s.x < 4 ? 'A luz vem de trás: as vítimas viram vultos.' : s.x < 7 ? 'O lugar de Goya. A camisa branca <b>acende</b>; dos soldados, só vemos costas.' : 'Agora a lanterna ilumina os soldados. De quem é a história?' };
  });
};
AW.viajante = function (el) {
  cena(el, [{ id: 'p', r: 'Figura', op: ['ninguém', 'de frente', 'de costas'] }, { id: 'm', r: 'Folhas do caderno', a: 1, b: 4, v: 4 }, { id: 'n', r: 'névoa', a: 0, b: 10, v: 6 }], s => {
    let g = '<defs><linearGradient id="cv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9BBD6"/><stop offset="1" stop-color="#F1ECE6"/></linearGradient></defs>' + R(0, 0, 340, 214, 'url(#cv)');
    if (s.m > 1) g += Pa('M0 98Q60 84 104 50Q130 72 180 92L240 100H0Z', '#92A3C0', 'none', 0);
    if (s.m > 2) g += Pa('M254 98V66Q262 58 270 64Q282 58 284 70V98Z', '#7F90AF', 'none', 0);
    g += R(0, 96, 340, 118, '#C4CEDD');
    if (s.m > 3) g += [[30, 136, 40], [72, 146, 28], [262, 140, 46], [306, 150, 34]].map(([x, y, h], i) => Pa(`M${x - 20} ${y + 24}L${x - 15} ${y - h * .5}L${x - 5} ${y - h * .7}L${x + 4} ${y - h * .55}L${x + 13} ${y - h * .62}L${x + 21} ${y + 24}Z`, '#57637C', '#3B455A', 1)).join('');
    g += q(16).map(i => El(n1(pr(i) * 340), n1(104 + pr(i, 2) * 76), n1(46 + pr(i, 3) * 40), n1(7 + pr(i, 4) * 8), '#FFFFFF')).map(e => Op(e, n1(s.n * .85) / 10)).join('');
    g += Pa('M66 214L88 178L122 168L142 152L166 156L190 150L218 172L250 186L276 214Z', '#2A2622', '#15120F', 1.6) + Pa('M118 174L142 164M188 164L212 184M110 196L150 184', 'none', '#544A40', 1.4);
    const X = 168, Y = 154;
    if (s.p) g += Pa(`M${X - 9} ${Y}V${Y - 26}M${X + 8} ${Y}V${Y - 26}`, 'none', '#14161D', 7.5) + Pa(`M${X - 15} ${Y - 24}L${X - 13} ${Y - 62}Q${X} ${Y - 70} ${X + 13} ${Y - 62}L${X + 16} ${Y - 24}Z`, '#1F2A33', '#0D1116', 1.4) + Pa(`M${X + 13} ${Y - 60}L${X + 22} ${Y - 44}L${X + 14} ${Y - 34}`, 'none', '#1F2A33', 6) + Ln(X + 16, Y - 32, X + 24, Y + 2, '#3B2A1E', 2) + C(X, Y - 75, 9, '#C08A4A') + (s.p == 1 ? El(X, Y - 73, 6.6, 8, PEL) + Pa(`M${X - 3} ${Y - 74}h.1M${X + 3} ${Y - 74}h.1M${X - 2} ${Y - 69}q2 1.6 4 0`, 'none', NV, 1.6) + Pa(`M${X - 5} ${Y - 64}L${X} ${Y - 48}L${X + 5} ${Y - 64}`, '#fff', NV, 1) : '');
    return { f: Tela(340, 214, g), n: (s.p == 2 ? 'De costas, ele não é ninguém: pode ser <b>você</b>.' : s.p ? 'De frente, vira retrato. Olhamos para ele, e não com ele.' : 'Bonito, e sem medida. Que tamanho tem esta montanha?') + (s.m > 3 ? ' O lugar inteiro não existe: são folhas de caderno somadas.' : '') };
  });
};
// ---- módulo 3: tamanho real
const TEL = [['As respigadoras', 'respigad.jpg', 1.118, .838, 'gente simples, tela média. E já era grande demais para os críticos.'], ['Os britadores de pedra', 'britadores.jpg', 2.6, 1.5, 'dois trabalhadores quase em tamanho natural.'], ['A feira de cavalos', 'cavalos.jpg', 5.067, 2.445, 'maior que uma parede de quarto, e cheia de cavalos.'], ['O juramento dos Horácios', 'horacios.jpg', 4.248, 3.298, 'tamanho reservado a heróis antigos.']];
AW.tela = function (el) {
  cena(el, [{ id: 'o', r: 'Quadro', op: TEL.map(t => t[0]) }, { id: 'p', r: 'Você ao lado', op: ['sim', 'não'] }], s => { const t = TEL[s.o], k = 52, w = t[2] * k, h = t[3] * k, X = 60, Y = 188 - Math.max(0, 8) - h; let g = R(0, 0, 340, 214, '#EFE9DC') + R(0, 188, 340, 26, '#C9A777') + Ln(0, 188, 340, 188, MAD, 2) + R(X - 4, Y - 4, w + 8, h + 8, '#B98C3A', { s: '#6B4A1C', w: 1.4 }) + im(t[1], X, Y, w, h); if (!s.p) g += vulto(30, 200, 1.62 * k, '#2457D6'); g += Tx(200, 207, `${t[2].toFixed(2).replace('.', ',')} m × ${t[3].toFixed(2).replace('.', ',')} m`, 12); return { f: Tela(340, 214, g), n: `<b>${t[0]}</b>: ${t[4]}` }; });
};
// ---- módulo 4: o menino plano e o júri
AW.plano = function (el) {
  cena(el, [{ id: 'v', r: 'sombras no corpo', a: 0, b: 10, v: 0, fmt: v => v < 1 ? 'nenhuma' : v < 6 ? 'poucas' : 'muitas' }, { id: 'f', r: 'Fundo', op: ['cinza liso', 'praça'] }], s => {
    const o = s.v / 10; let g = '<defs><linearGradient id="so" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></linearGradient></defs>';
    g += s.f ? R(0, 0, 340, 150, '#BFD9EE') + q(7).map(i => R(i * 50 - 4, 60 + pr(i) * 30, 48, 100, ['#D9C3A0', '#C7A98A', '#E3D2B4'][i % 3], { s: '#8A7A62', w: 1 }) + q(4).map(j => R(4 + i * 50 + (j % 2) * 20, 98 + Math.floor(j / 2) * 22, 9, 12, '#6A7F96')).join('')).join('') + R(0, 150, 340, 64, '#CDBFA4') + q(5).map(i => Ln(170, 150, i * 85, 214, '#A8977A', 1.4)).join('') : R(0, 0, 340, 214, '#B9B6AB');
    const P = [['M150 118Q136 150 146 190L168 190L171 130L176 190H198Q208 150 192 118Z', '#C8321A'], ['M148 62Q170 54 194 62L200 122Q170 130 142 122Z', '#1B1D28'], ['M150 48Q150 30 171 30T192 48L190 40H152Z', '#C8321A']];
    g += El(172, 197, 44, 5, '#8F8B7E') + Pa(P[0][0], P[0][1], NV, 1.6) + Pa('M142 190H168V200H138ZM176 190H202L208 200H176Z', '#1B1D28', NV, 1) + R(143, 180, 24, 9, '#F5F1E6', { s: NV, w: 1 }) + R(177, 180, 24, 9, '#F5F1E6', { s: NV, w: 1 }) + Pa(P[1][0], P[1][1], NV, 1.6) + q(5).map(i => C(171, 70 + i * 11, 1.9, '#EDBE3F')).join('') + Pa('M150 62L194 118', 'none', '#F5F1E6', 8) + C(171, 46, 13, PEL, NV, 1.4) + Pa('M155 42Q154 24 171 24Q188 24 187 42Q171 34 155 42Z', '#1B1D28', NV, 1.4) + Pa('M160 36Q171 30 182 36', 'none', '#C8321A', 3) + Pa('M166 47h.1M176 47h.1', 'none', NV, 2.4) + Ln(168, 54, 212, 60, '#8A6A2A', 4) + Pa('M150 72L176 62M194 72L204 64', 'none', '#1B1D28', 9) + C(180, 59, 4.4, PEL) + C(200, 61, 4.4, PEL);
    g += Op(Pa(P[0][0], 'url(#so)', 'none', 0) + Pa(P[1][0], 'url(#so)', 'none', 0) + C(171, 46, 13, 'url(#so)'), o);
    return { f: Tela(340, 214, g), n: s.f ? (s.v > 5 ? 'Volume e cenário: um quadro que o júri <b>aceitaria</b>.' : 'O menino parece recortado e colado na praça.') : s.v > 5 ? 'Redondo como estátua, sozinho no vazio.' : 'O jeito de Manet: quase sem sombra, quase sem chão. O menino chega <b>de uma vez</b>.' };
  });
};
AW.juri = function (el) {
  const Q_ = q(24).map(i => [pr(i, 5) > .45, pr(i, 6) > .4, pr(i, 7) > .5]);
  cena(el, [{ id: 'r', r: 'Exigências do júri', a: 0, b: 3, v: 2, fmt: v => v + ' de 3' }], s => { let ok = 0; let g = R(0, 0, 340, 214, '#8E3B2E') + Q_.map((k, i) => { const t = k.filter(Boolean).length >= s.r; ok += t; const x = 12 + (i % 8) * 40.5, y = 12 + Math.floor(i / 8) * 56, w = k[2] ? 34 : 24, h = k[2] ? 42 : 28, X = x + 17 - w / 2, Y = y + 21 - h / 2; const c = R(X, Y, w, h, k[1] ? '#E9DDC0' : '#BFD9EE', { s: '#EDBE3F', w: 2.4 }) + (k[1] ? '' : q(7).map(j => Ln(n1(X + 3 + pr(i * 9 + j) * (w - 10)), n1(Y + 4 + j * (h - 8) / 7), n1(X + 9 + pr(i * 9 + j) * (w - 12)), n1(Y + 6 + j * (h - 8) / 7), ['#F7821F', '#2F9E6E', '#fff'][j % 3], 2.4)).join('')) + (k[0] ? vulto(X + w / 2, Y + h - 3, h * .74, '#F6F1E2') + Pa(`M${n1(X + w / 2 - 4)} ${n1(Y + h * .17)}h8`, 'none', '#EDBE3F', 2) : vulto(X + w / 2, Y + h - 3, h * .74, '#2B3A55')); return Op(c, t ? 1 : .28) + (t ? '' : Pa(`M${n1(x + 6)} ${y + 8}L${n1(x + 28)} ${y + 34}M${n1(x + 28)} ${y + 8}L${n1(x + 6)} ${y + 34}`, 'none', '#fff', 2.6)); }).join('') + Tx(170, 199, `entram ${ok} · ficam fora ${24 - ok}`, 15, { c: '#fff' }); return { f: Tela(340, 214, g), n: ['Sem exigência, entra tudo: foi o sonho de 1874, <b>sem júri nem prêmio</b>.', 'Basta uma: assunto antigo, pintura lisa ou tela grande.', 'Duas das três: assunto antigo, pintura lisa, tela grande.', 'As três juntas. Repare como os aceitos ficam <b>parecidos</b>.'][s.r] }; });
};
// ---- módulo 5: o sol sem cor e a manhã certa
AW.sol = function (el) {
  cena(el, [{ id: 'c', r: 'cor', a: 0, b: 10, v: 10, fmt: v => v * 10 + '%' }, { id: 'z', r: 'Chegar perto', op: ['quadro todo', 'só o sol'] }], s => { const h = 340 * 745 / 960, z = s.z ? 3 : 1, x = s.z ? -340 * .61 * 3 + 170 : 0, y = s.z ? -h * .31 * 3 + h / 2 : 0; const g = im('impressao.jpg', x, y, 340 * z, h * z, `style="filter:grayscale(${1 - s.c / 10})"`); return { f: Tela(340, Math.round(h), g), n: s.c < 2 ? 'Cadê o sol? Ele é quase tão claro quanto o céu em volta. O que o destacava era só a <b>cor</b>.' : s.c < 7 ? 'O laranja vai embora, e o sol vai junto.' : 'O sol salta da névoa. Tire a cor e veja se ele continua ali.' }; });
};
AW.datas = function (el) {
  const E = [['Maré', 19, 'Navios grandes só entravam no porto raso perto da <b>maré alta</b>. Com o sol nesse lugar, sobram 19 manhãs.'], ['Tempo', 6, 'Os registros do tempo tiram os dias de chuva, vento forte e mar agitado. Ficam 6.'], ['Fumaça', 2, 'No quadro, a fumaça vai para a direita: vento <b>leste</b>. Ficam 2.'], ['Assinatura', 1, 'Monet escreveu “72” ao lado do nome. Fica <b>13 de novembro de 1872</b>, umas 7h35.']], O_ = [7, 2, 15, 11, 0, 18, 5];
  cena(el, [{ id: 'e', r: 'Pista', op: E.map(e => e[0]) }], s => { const n = E[s.e][1], V = new Set(n == 19 ? q(19) : n == 6 ? O_.slice(0, 6) : O_.slice(0, n)); let g = R(0, 0, 340, 190, '#5E7F92') + q(19).map(i => { const x = 40 + (i % 7) * 43, y = 36 + Math.floor(i / 7) * 46, on = V.has(i); return R(x - 18, y - 18, 36, 38, on ? '#FDF6E6' : '#7895A5', { s: on ? NV : '#6B8898', w: 1.4, r: 4 }) + (on ? C(x, y + 3, n == 1 ? 13 : 9, '#F2642B') + Ln(x - 14, y + 13, x + 14, y + 13, '#5E7F92', 3) : Ln(x - 8, y - 6, x + 8, y + 10, '#5E7F92', 2.4)); }).join('') + Tx(170, 178, n == 1 ? '1 manhã' : n + ' manhãs possíveis', 16, { c: '#fff' }); return { f: Tela(340, 190, g), n: E[s.e][2] }; });
};
// ---- módulo 6: o piso e as chapas
AW.piso = function (el) {
  cena(el, [{ id: 'h', r: 'altura do olho', a: 1, b: 10, v: 7, fmt: v => v < 4 ? 'sentado' : v < 8 ? 'num degrau' : 'numa escada' }, { id: 'g', r: 'giro', a: 0, b: 10, v: 6, fmt: v => v < 2 ? 'de frente' : v < 7 ? 'na diagonal' : 'bem de lado' }], s => {
    const H = .7 + s.h * .28, a = s.g * .07, ca = Math.cos(a), sa = Math.sin(a), hy = 72 - s.h * 5, P = (x, y, z) => { const X = x * ca - z * sa, Z = x * sa + z * ca + 3.4; const k = 210 / Math.max(.35, Z); return [170 + X * k, hy + (H - y) * k, k, Z]; };
    let g = R(0, 0, 340, 210, '#C9D6C2') + R(0, Math.max(0, hy + H * 210 / 13.4), 340, 210, '#B98F5E');
    for (let i = -14; i <= 14; i++) { const A = P(i * .7, 0, -2.6), B = P(i * .7, 0, 12); if (A[3] > .4 && B[3] > .4) g += Ln(n1(A[0]), n1(A[1]), n1(B[0]), n1(B[1]), '#7A5630', 1.5); }
    const D = [[-1.6, 1.2], [.2, .4], [1.7, 1.8], [-.6, 3.2], [1.2, 4.4], [2.8, 5.2], [-2.4, 5]].map((d, i) => [...d, i]).map(d => [P(d[0], 0, d[1]), d[2]]).filter(d => d[0][3] > .9).sort((u, v) => v[0][3] - u[0][3]);
    g += D.map(([p, i]) => { const h = p[2] * 1.5, x = p[0], y = p[1]; return El(n1(x), n1(y), n1(h * .16), n1(h * .035), '#7A5630') + Pa(`M${n1(x - h * .05)} ${n1(y)}L${n1(x - h * .03)} ${n1(y - h * .4)}M${n1(x + h * .07)} ${n1(y - h * .01)}L${n1(x + h * .03)} ${n1(y - h * .4)}`, 'none', '#E9B9A0', n1(h * .045)) + Pa(`M${n1(x - h * .05)} ${n1(y - h * .58)}L${n1(x - h * .27)} ${n1(y - h * .32)}Q${n1(x)} ${n1(y - h * .24)} ${n1(x + h * .27)} ${n1(y - h * .32)}L${n1(x + h * .05)} ${n1(y - h * .58)}Z`, '#F8F6F0', '#9AA8C7', 1) + Pa(`M${n1(x - h * .07)} ${n1(y - h * .78)}H${n1(x + h * .07)}L${n1(x + h * .045)} ${n1(y - h * .55)}H${n1(x - h * .045)}Z`, '#F8F6F0', '#9AA8C7', 1) + Ln(n1(x - h * .055), n1(y - h * .565), n1(x + h * .055), n1(y - h * .565), ['#2457D6', '#C8321A', '#2F9E6E', '#EDBE3F'][i % 4], n1(h * .035)) + C(n1(x), n1(y - h * .88), n1(h * .075), '#4A2F1E') + El(n1(x), n1(y - h * .865), n1(h * .052), n1(h * .065), PEL); }).join('');
    return { f: Tela(340, 210, g), n: s.h > 5 && s.g > 2 ? 'Do alto e na diagonal, o <b>chão</b> aparece inteiro e puxa você para o fundo.' : s.h < 4 ? 'Baixinho, as figuras se tapam, e o piso some.' : 'De frente, as tábuas convergem para o meio, como num palco.' };
  });
};
AW.chapas = function (el) {
  cena(el, [{ id: 'n', r: 'chapas impressas', a: 1, b: 3, v: 3 }, { id: 'd', r: 'erro de encaixe', a: 0, b: 10, v: 0, fmt: v => v ? v + ' mm' : 'nenhum' }], s => {
    const d = s.d * 1.1, X = 'M116 200Q112 128 150 112Q188 126 196 200Z'; let g = R(0, 0, 340, 210, '#F6EFDF');
    const c2 = Pa(X, '#6E8FC4', 'none', 0) + Pa('M130 60Q132 34 156 36Q182 38 178 70Q170 56 152 58Z', '#2C2A33', 'none', 0) + R(60, 176, 220, 30, '#8FA9CF'), c3 = R(40, 12, 260, 164, '#E6D6AE') + q(24).map(i => C(56 + (i % 8) * 34, 30 + Math.floor(i / 8) * 52 + (i % 2) * 14, 5, '#C99A5B')).join('') + El(154, 78, 23, 28, '#F3CFB2') + Pa('M132 104L168 92L174 112L138 122Z', '#FFFDF4', 'none', 0) + R(224, 96, 56, 80, '#A86B3C');
    const l = R(40, 12, 260, 194, 'none', { s: NV, w: 1.8 }) + Pa(X, 'none', NV, 1.8) + El(154, 78, 23, 28, 'none', NV, 1.6) + Pa('M130 60Q132 34 156 36Q182 38 178 70Q170 56 152 58ZM144 78h7M160 78h7M150 94h8M132 104L168 92L174 112L138 122ZM132 104L156 111L168 92M118 166Q122 132 136 122M192 168Q190 134 172 112M60 176H280M224 176V96H280V176M224 122H280M224 148H280', 'none', NV, 1.6) + q(7).map(i => Pa(`M${126 + i * 10} ${134 + (i % 2) * 8}l3 5l3 -5`, 'none', NV, 1.2)).join('');
    if (s.n > 2) g += G(c3, `translate(${n1(-d)},${n1(d * .5)})`); if (s.n > 1) g += G(c2, `translate(${n1(d)},${n1(-d * .4)})`); g += l;
    return { f: Tela(340, 210, g), n: s.n < 2 ? 'A primeira chapa leva as <b>linhas</b>.' : s.d > 1 ? 'Saiu do lugar! As cores vazam da linha. Cada chapa precisa cair no <b>mesmo</b> ponto.' : s.n < 3 ? 'A segunda traz os azuis e os escuros.' : 'Três chapas, uma folha. Áreas lisas, sem sombra, como nas gravuras japonesas.' };
  });
};
// ---- módulo 7: a mesa de dois olhares e o céu
AW.mesa = function (el) {
  cena(el, [{ id: 'a', r: 'olho da esquerda', a: 1, b: 10, v: 9, fmt: v => v < 4 ? 'baixo' : v < 7 ? 'médio' : 'alto' }, { id: 'b', r: 'olho da direita', a: 1, b: 10, v: 4, fmt: v => v < 4 ? 'baixo' : v < 7 ? 'médio' : 'alto' }, { id: 'p', r: 'Toalha', op: ['tapando o meio', 'retirada'] }], s => {
    const M = v => [150 - v * 7, 160 + v * 3, .1 + v * .055], [ya, za, ea] = M(s.a), [yb, zb, eb] = M(s.b);
    let g = R(0, 0, 340, 214, '#C6D8D2') + Pa(`M20 ${n1(za)}L44 ${n1(ya)}H170V${n1(za)}Z`, '#B98F5E', NV, 1.4) + Pa(`M170 ${n1(yb)}H296L320 ${n1(zb)}H170Z`, '#C39A68', NV, 1.4) + R(20, za, 150, 14, '#8A6A44', { s: NV, w: 1.2 }) + R(170, zb, 150, 14, '#94734B', { s: NV, w: 1.2 });
    const fr = (x, k, c, y0, y1) => { const y = y0 + (y1 - y0) * k; return El(x, n1(y + 9), 13, 4, '#6B4F30') + C(x, n1(y), 12, c, NV, 1.2) + El(x - 4, n1(y - 4), 3, 3, '#FFF6D8'); };
    g += El(92, n1((ya + za) / 2 - 6), 44, n1(44 * ea), '#7A5A38', NV, 1.4) + El(92, n1((ya + za) / 2 - 8), 38, n1(38 * ea), '#4A3420') + [[72, '#D9A23A'], [92, '#C8321A'], [112, '#7FA84A']].map(([x, c], i) => C(x, n1((ya + za) / 2 - 12 - (i % 2) * 8 * ea * 2), 11, c, NV, 1.2)).join('') + El(248, n1((yb + zb) / 2 - 8), 40, n1(40 * eb), '#F6F4EE', NV, 1.4) + El(248, n1((yb + zb) / 2 - 8), 27, n1(27 * eb), '#E3E8EC', '#9AA8C7', 1) + [[238, '#E9B64C'], [258, '#C8321A']].map(([x, c]) => C(x, n1((yb + zb) / 2 - 16), 11, c, NV, 1.2)).join('') + fr(38 + 12, .85, '#C8321A', ya, za) + fr(300, .8, '#D9A23A', yb, zb);
    if (!s.p) g += Pa(`M140 ${n1(Math.min(ya, yb) - 6)}Q170 ${n1(Math.min(ya, yb) - 18)} 200 ${n1(Math.min(ya, yb) - 4)}L214 ${n1(Math.max(za, zb) + 10)}L190 ${n1(Math.max(za, zb) + 24)}L168 ${n1(Math.max(za, zb) + 8)}L146 ${n1(Math.max(za, zb) + 22)}L124 ${n1(Math.max(za, zb) + 6)}Z`, '#F8F7F2', '#5E6C86', 1.6) + Pa(`M152 ${n1(ya + 6)}L148 ${n1(za + 6)}M186 ${n1(yb + 2)}L194 ${n1(zb + 10)}M168 ${n1(ya + 14)}L170 ${n1(za)}`, 'none', '#A9B4C6', 2);
    const d = Math.abs(s.a - s.b); return { f: Tela(340, 214, g), n: d < 1 ? 'Um olho só, parado: a mesa é reta e obediente.' : s.p ? 'Sem a toalha, dá para ver: são <b>duas</b> mesas que não se encontram.' : d > 3 ? 'O cesto visto do alto, o prato visto de lado. A toalha esconde a emenda.' : 'Um passinho de lado, e a borda já não combina.' };
  });
};
AW.ceu = function (el) {
  const E = [[150, 82, 1, 60], [214, 96, -1, 40], [300, 40, 1, 34], [60, 46, 1, 24], [104, 128, 1, 20]];
  cena(el, [{ id: 'f', r: 'redemoinho', a: 0, b: 10, v: 8 }, { id: 't', r: 'tamanho do traço', a: 2, b: 14, v: 8 }].map(c => c.id == 't' ? { ...c, id: 'k' } : c), s => {
    let g = R(0, 0, 340, 210, '#1B3A7A'); g += q(760).map(i => { const x = (i % 38) * 9.2 + pr(i) * 7, y = Math.floor(i / 38) * 9 + pr(i, 2) * 7; let vx = 1, vy = .12 * Math.sin(x / 40), m = 0; for (const [a, b, d, r] of E) { const dx = x - a, dy = y - b, D = Math.hypot(dx, dy) + 1, w = Math.exp(-((D / r) ** 2)) * s.f * .9; vx += -dy / D * w * d; vy += dx / D * w * d; m = Math.max(m, Math.exp(-((D / (r * .42)) ** 2))); } const L = Math.hypot(vx, vy), k = s.k; const cor = m > .55 ? mix('#F2C84B', '#FFF3B8', pr(i, 3)) : m > .2 ? mix('#9CC3DE', '#F2E7A6', pr(i, 3)) : ['#2F5FAE', '#5B8CC9', '#1F4690', '#8FB4DA', '#244E9C'][i % 5]; return `<path d="M${n1(x - vx / L * k / 2)} ${n1(y - vy / L * k / 2)}l${n1(vx / L * k)} ${n1(vy / L * k)}" stroke="${cor}" stroke-width="3" stroke-linecap="round"/>`; }).join('');
    g += Pa('M0 182Q70 150 140 168T340 150V210H0Z', '#1F3560', '#0E1D3C', 1.6) + q(9).map(i => R(120 + i * 22, 184 + (i % 3) * 5, 15, 12, '#3E5C8C', { s: '#0E1D3C', w: 1 }) + R(125 + i * 22, 188 + (i % 3) * 5, 4, 4, '#F2C84B')).join('') + Pa('M206 184V152L210 134L214 152V184Z', '#3E5C8C', '#0E1D3C', 1.2) + Pa('M26 210Q12 150 34 116Q36 70 46 28Q58 76 60 112Q84 160 70 210Z', '#22301F', '#10180F', 2) + Pa('M44 200Q34 150 46 90M56 200Q64 160 52 120', 'none', '#4C5E37', 2.4);
    return { f: Tela(340, 210, g), n: s.f < 2 ? 'Traços deitados: um céu calmo. Bonito, mas parado.' : s.f < 7 ? 'O vento começa a girar em volta das estrelas.' : 'O traço <b>corre</b> em volta de cada luz. O céu parece ter correnteza, como um rio.' };
  });
};
// ---- módulo 8: estilo e tempo
const foto = (x, y) => y > 150 ? (x > 130 && x < 210 && (x - 170) ** 2 / 1600 + (y - 180) ** 2 / 900 < 1 ? '#9FD0E8' : '#7FA84A') : x > 96 && x < 186 && y > 92 ? (x > 130 && x < 152 && y > 118 ? '#5A3A22' : (x > 104 && x < 122 || x > 160 && x < 178) && y > 106 && y < 124 ? '#BFE0F5' : '#E9C9A0') : y > 56 && y <= 92 && Math.abs(x - 141) < (y - 52) * 1.35 ? '#B5432F' : (x - 266) ** 2 + (y - 92) ** 2 < 1500 ? '#3E7D42' : Math.abs(x - 266) < 6 && y > 100 ? '#6B4A2C' : (x - 300) ** 2 + (y - 32) ** 2 < 300 ? '#F6D54B' : '#9CC8EA';
AW.estilo = function (el) {
  const E = [['riscos que giram', ['#1B3A7A', '#5B8CC9', '#F2C84B', '#2F5FAE']], ['pontinhos', ['#F7821F', '#2457D6', '#2F9E6E', '#F2C84B']], ['quadrados lisos', ['#C8321A', '#1B1D28', '#F2C84B', '#F6F1E2']]];
  cena(el, [{ id: 'e', r: 'Estilo', op: E.map(e => e[0]) }, { id: 'p', r: 'peso do estilo', a: 0, b: 10, v: 5, fmt: v => v * 10 + '%' }], s => {
    const p = s.p / 10, pal = E[s.e][1]; let g = '';
    const dist = (a, b) => { const A = hexA(a), B = hexA(b); return A.reduce((t, v, i) => t + (v - B[i]) ** 2, 0); };
    const cor = (x, y, i) => { const c = foto(x, y), m = [...pal].sort((a, b) => dist(a, c) - dist(b, c)); return mix(c, s.e == 1 ? pal[Math.floor(pr(i, 4) * 4)] : m[pr(i, 4) < .8 ? 0 : 1], p * (s.e == 1 ? .6 : .85)); };
    const st = s.e == 2 ? 5 + Math.round(p * 17) : 6; for (let y = 0, i = 0; y < 210; y += st) for (let x = 0; x < 340; x += st, i++) { const X = x + st / 2, Y = y + st / 2, c = cor(X, Y, i); if (s.e == 0) { g += R(x, y, st + .5, st + .5, foto(X, Y)); } else g += R(x, y, st + .5, st + .5, s.e == 2 ? c : mix(foto(X, Y), '#F6F1E2', p * .5)); }
    if (s.e < 2 && s.p) g += q(s.e ? 1300 : 900).map(i => { const n = s.e ? 44 : 38, d = 340 / n, x = (i % n) * d + pr(i) * d, y = Math.floor(i / n) * (s.e ? 7.2 : 9) + pr(i, 2) * 7, c = cor(x, y, i); if (s.e) return C(n1(x), n1(y), n1(1 + p * 2.6), c); const a = Math.atan2(y - 70, x - 220) + 1.57 + Math.sin(x / 50) * .5, k = 3 + p * 12; return `<path d="M${n1(x - Math.cos(a) * k / 2)} ${n1(y - Math.sin(a) * k / 2)}l${n1(Math.cos(a) * k)} ${n1(Math.sin(a) * k)}" stroke="${c}" stroke-width="${n1(1.4 + p * 2.4)}" stroke-linecap="round"/>`; }).join('');
    return { f: Tela(340, 210, g), n: s.p < 1 ? 'Só a foto: casa, árvore, lago. O <b>conteúdo</b>.' : s.p > 8 ? 'O estilo engoliu a casa. Ainda dá para reconhecer?' : 'A casa continua no lugar; mudou o <b>jeito</b> da tinta.' };
  });
};
AW.desbota = function (el) {
  cena(el, [{ id: 'a', r: 'luz e tempo', a: 0, b: 10, v: 10, fmt: v => v < 1 ? 'tinta fresca' : v < 6 ? 'alguns anos' : 'mais de um século' }], s => {
    const t = s.a / 10, pa = mix('#9A7BC0', '#8FB2DB', t), ch = mix('#C0604A', '#A9875E', t), po = mix('#7C5AA8', '#5E8AC4', t);
    let g = R(0, 0, 340, 130, pa) + Pa('M0 130L60 118H280L340 130V210H0Z', ch, NV, 1.4) + q(9).map(i => Ln(70 + i * 25, 118, -40 + i * 52, 210, mix('#8E3B2E', '#7F6844', t), 1.4)).join('') + R(20, 36, 46, 94, po, { s: NV, w: 2 }) + C(58, 86, 3, '#EDBE3F') + R(136, 24, 56, 62, '#CFE3B0', { s: '#3E6B3A', w: 4 }) + Ln(164, 24, 164, 86, '#3E6B3A', 3) + Ln(136, 55, 192, 55, '#3E6B3A', 3) + R(212, 18, 28, 36, '#F2DDB4', { s: NV, w: 1.6 }) + R(248, 18, 28, 36, '#BFD9A8', { s: NV, w: 1.6 });
    g += R(206, 80, 118, 60, '#E0A33A', { s: '#7A4E16', w: 2.4 }) + Pa('M200 150L212 112H318L330 178H200Z', '#C8321A', '#7A1E10', 2) + R(222, 100, 40, 18, '#F3F0D8', { s: NV, w: 1.2, r: 4 }) + R(270, 100, 40, 18, '#F3F0D8', { s: NV, w: 1.2, r: 4 }) + R(196, 146, 138, 46, '#E0A33A', { s: '#7A4E16', w: 2.4 }) + Pa('M92 176V108M124 172V104M92 112H124M92 126H124M92 148L124 144L136 152L104 158ZM104 158V196M136 152V188M92 176L92 190', 'none', '#C98A1E', 5) + Pa('M92 148L124 144L136 152L104 158Z', '#E9C46A', '#7A4E16', 1.6);
    return { f: Tela(340, 210, g), n: s.a < 1 ? 'Paredes <b>roxas</b>, chão avermelhado. Roxo ao lado de amarelo: um salta contra o outro.' : s.a < 7 ? 'O vermelho da mistura enfraquece primeiro. O azul fica.' : 'Paredes azuladas: foi assim que o mundo conheceu o quarto.' };
  });
};
