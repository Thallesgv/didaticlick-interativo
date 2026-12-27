// B18 · Sistema Nervoso e Sentidos: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', AM = '#F5B700', MR = '#8A5A33';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const acaso = n => { let h = Math.imul(Math.round(n * 1000) + 7, 0x9E3779B1); h = Math.imul(h ^ (h >>> 15), 0x85EBCA6B); h = Math.imul(h ^ (h >>> 13), 0xC2B2AE35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const barra = (x, y, w, h, v, f) => R(x, y, w, h, '#E6EBF5', { r: h / 2 }) + (v > 0 ? R(x, y, Math.max(h, w * Math.min(1, v)), h, f, { r: h / 2 }) : '');

const RO = '#8E4B9E', PL = '#F4C7BE', CE = '#CFE0F7';
const neuro = (x, y, f = CE) => { let g = ''; for (let k = 0; k < 6; k++) { const a = (60 + k * 48) * Math.PI / 180; g += Ln(x, y, x + 32 * Math.cos(a), y + 32 * Math.sin(a), NV, 3); } return g + C(x, y, 18, f, NV, 2) + C(x, y, 7, RO, NV, 1); };

BW.impulso = function (el) {
  cena(el, [{ id: 'f', r: 'Estímulo', op: ['fraco', 'médio', 'forte'], v: 1 }, { id: 'ms', r: 'tempo', a: 0, b: 5, st: .1, v: 0, u: ' ms' }], s => {
    const V = t => { if (t < .5) return -70; if (!s.f) return t < 1 ? -70 + (t - .5) * 16 : -70 + 8 * Math.exp(-(t - 1) * 3); if (t < 1) return -70 + (t - .5) * 30; if (t < 1.4) return -55 + (t - 1) / .4 * 85; if (t < 2.4) return 30 - (t - 1.4) * 110; return -70 - 10 * Math.exp(-(t - 2.4) * 1.6); };
    const X = t => 46 + t * 36, Y = v => 100 - (v + 85) * .74, P = []; for (let t = 0; t <= 5.001; t += .05) P.push([X(t), Y(V(t))]); const v = V(s.ms);
    let g = Ln(46, 8, 46, 104, NV, 2) + Ln(46, 104, 228, 104, NV, 2) + Ln(46, Y(-55), 226, Y(-55), VM, 1) + T(224, Y(-55) - 4, 'limiar', { fs: 9.5, c: VM, a: 'end' }) + T(42, Y(30) + 4, '+30', { fs: 9.5, a: 'end' }) + T(42, Y(-70) + 4, '−70', { fs: 9.5, a: 'end' }) + Pt(P, AZ, 3) + C(X(s.ms), Y(v), 6, LJ, NV, 1.5) + T(136, 119, 'tempo', { fs: 10, c: CZ }) + T(292, 48, Math.round(v) + ' mV', { fs: 19, c: AZ }) + T(292, 72, 'dentro da célula', { fs: 11, c: CZ });
    return { f: [360, 124, g], n: !s.f ? 'Não chegou ao limiar: <b>nada</b> é enviado.' : (s.ms < 1 ? 'A voltagem sobe até o <b>limiar</b>.' : s.ms < 1.4 ? 'Limiar! Os portões de <b>sódio</b> se abrem, e ele entra.' : s.ms < 2.4 ? 'O <b>potássio</b> sai, e a voltagem desce.' : 'Descanso curto, e pronto para outro.') + (s.f == 2 ? ' Estímulo forte dá o <b>mesmo</b> pico: só dispara mais vezes.' : '') };
  });
};
BW.mielina = function (el) {
  cena(el, [{ id: 'q', r: 'Fibra', op: ['sem mielina', 'com mielina'] }, { id: 'ms', r: 'tempo', a: 0, b: 1000, st: 5, v: 0, u: ' ms' }], s => {
    const v = s.q ? 100 : 1, d = Math.min(1, v * s.ms / 1000), x = 40 + d * 240; let g = Ln(40, 50, 280, 50, AM, 7); if (s.q) for (let i = 0; i < 8; i++) g += R(44 + i * 30, 40, 24, 20, '#EAF1FF', { r: 8, s: NV, w: 1.4 }); g += neuro(26, 50) + C(x, 50, 9, VM, NV, 1.6) + Ln(280, 50, 306, 38, NV, 3) + Ln(280, 50, 306, 62, NV, 3) + T(160, 92, `${dec(d, 2)} m de 1 m`, { fs: 15, c: AZ }) + T(328, 54, d >= 1 ? 'chegou' : '', { fs: 11, c: VD });
    return { f: [360, 104, g], n: s.q ? (d >= 1 ? 'O sinal <b>salta</b> de espaço em espaço: 1 metro em 10 milésimos de segundo.' : 'A 100 metros por segundo.') : 'Sem capa, o sinal refaz o caminho ponto a ponto: cerca de 1 metro por segundo.' };
  });
};
BW.sinapse = function (el) {
  const N = ['O impulso chega à ponta do neurônio.', 'O <b>cálcio</b> entra e empurra as bolsas para a borda.', 'As bolsas se abrem: o <b>neurotransmissor</b> cai na fenda.', 'Ele encaixa nos <b>receptores</b> da célula seguinte.', 'Os portões se abrem, e o sinal continua do outro lado.', 'A bomba <b>recolhe</b> o que sobrou. Pronto para outra.'];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 5, v: 0 }], s => {
    let g = Pa('M140 2 V26 Q88 34 92 66 Q96 78 130 78 H204 Q238 78 242 66 Q246 34 194 26 V2 Z', CE, NV, 2) + Pa('M84 140 V122 Q86 112 110 112 H224 Q248 112 250 122 V140', '#FBE0A8', NV, 2); for (let i = 0; i < 5; i++) g += R(110 + i * 27, 107, 11, 11, AZ, { r: 2, s: NV, w: 1 });
    if (s.k == 0) g += Pa('M172 4 L160 20 H174 L164 38', 'none', VM, 4); if (s.k < 2) for (let i = 0; i < 5; i++) { const x = 116 + i * 26, y = s.k ? 64 : 48; g += C(x, y, 9, '#fff', NV, 1.4) + C(x - 3, y, 2.4, LJ) + C(x + 3, y - 2, 2.4, LJ) + C(x + 1, y + 4, 2.4, LJ); }
    if (s.k >= 2) { for (let i = 0; i < 15; i++) { const x = 110 + acaso(i) * 118, r = 115.5 + (i % 5) * 27; const y = s.k == 2 ? 83 + acaso(i + 40) * 16 : s.k < 5 ? 103 : 70 - acaso(i + 40) * 24; g += C(s.k == 3 || s.k == 4 ? r + (Math.floor(i / 5) - 1) * 3.6 : x, y, 2.8, LJ, NV, .6); } } if (s.k == 4) for (let i = 0; i < 5; i++) g += Ln(115.5 + i * 27, 120, 115.5 + i * 27, 134, VM, 3);
    g += T(300, 50, 'quem fala', { fs: 11.5 }) + T(300, 98, 'fenda', { fs: 11.5, c: CZ }) + T(300, 128, 'quem ouve', { fs: 11.5 }); return { f: [360, 144, g], n: N[s.k] };
  });
};
BW.dopa = function (el) {
  cena(el, [{ id: 'q', r: 'Coelho', op: ['normal', 'com reserpina', 'depois da L-dopa'] }], s => {
    const n = [24, 2, 21][s.q]; let g = El(90, 82, 46, 25, '#E9DFD2', NV, 2) + C(46, 92, 9, '#fff', NV, 1.5); g += s.q == 1 ? El(150, 94, 21, 15, '#E9DFD2', NV, 2) + El(128, 86, 23, 6, '#E9DFD2', NV, 2) + Ln(156, 93, 164, 93, NV, 2) : El(146, 60, 21, 17, '#E9DFD2', NV, 2) + El(138, 28, 6, 22, '#E9DFD2', NV, 2) + El(152, 28, 6, 22, '#E9DFD2', NV, 2) + C(153, 57, 3, NV) + Ln(118, 100, 132, 108, NV, 4);
    g += Ln(20, 109, 186, 109, '#B9C3DA', 2) + R(214, 24, 128, 60, '#F4F7FD', { r: 10, s: NV, w: 1.5 }); for (let i = 0; i < n; i++) g += C(224 + acaso(i) * 108, 33 + acaso(i + 50) * 42, 4, LJ, NV, .8); g += T(278, 104, 'dopamina no cérebro', { fs: 11, c: CZ }); return { f: [360, 116, g], n: ['Orelhas em pé, alerta.', 'O remédio esvaziou a <b>dopamina</b>: o coelho não se mexe.', 'O corpo transforma L-dopa em dopamina, e ele <b>volta a andar</b>.'][s.q] + ' (Quantidade ilustrativa.)' };
  });
};
BW.regiao = function (el) {
  const O = ['lobo frontal', 'lobo parietal', 'lobo occipital', 'lobo temporal', 'cerebelo', 'tronco'], D = ['Planeja, decide e comanda o movimento. Só fica pronto na vida adulta.', 'Recebe o <b>tato</b> e sabe onde está cada parte do corpo.', 'Recebe a <b>visão</b>. Fica atrás, longe dos olhos.', 'Recebe o <b>som</b> e ajuda a formar lembranças.', 'Dá <b>equilíbrio</b> e acerta os movimentos.', 'Mantém a <b>respiração</b> e o coração, até no sono.'];
  cena(el, [{ id: 'q', r: 'Parte', op: O }], s => {
    const f = (i, c) => s.q == i ? LJ : c; let g = Pa('M196 104 Q206 128 200 150 H222 Q224 124 226 100 Z', f(5, '#E6D3C9'), NV, 2) + El(256, 112, 30, 19, f(4, '#D9C2E3'), NV, 2) + Pa('M170 18 Q92 16 82 66 Q80 90 118 88 L150 78 Z', f(0, PL), NV, 2) + Pa('M170 18 L150 78 L232 70 L250 38 Q216 16 170 18 Z', f(1, '#F9DDB1'), NV, 2) + Pa('M250 38 L232 70 L238 96 Q282 98 280 70 Q274 48 250 38 Z', f(2, '#CDE6D0'), NV, 2) + Pa('M118 88 L150 78 L232 70 L238 96 Q200 112 158 116 Q118 114 118 88 Z', f(3, CE), NV, 2);
    g += T(44, 70, 'frente', { fs: 10.5, c: CZ }) + T(318, 70, 'atrás', { fs: 10.5, c: CZ }); return { f: [360, 154, g], n: '<b>' + O[s.q] + '</b>. ' + D[s.q] };
  });
};
BW.dividido = function (el) {
  const des = (t, x, y) => t ? C(x - 7, y, 6, 'none', NV, 2.4) + Ln(x - 1, y, x + 13, y, NV, 2.6) + Ln(x + 11, y, x + 11, y + 6, NV, 2.6) : Ln(x - 12, y, x + 2, y, NV, 2.4) + El(x + 7, y, 7, 5, '#C9D3E8', NV, 2);
  cena(el, [{ id: 'p', r: 'Desenho aparece', op: ['à direita', 'à esquerda'] }, { id: 'c', r: 'Ponte entre os lados', op: ['inteira', 'cortada'], v: 1 }], s => {
    const x = s.p ? 104 : 256, h = s.p ? 206 : 154; let g = R(60, 6, 240, 36, '#fff', { r: 6, s: NV, w: 1.6 }) + Ln(180, 18, 180, 30, NV, 2) + Ln(174, 24, 186, 24, NV, 2) + des(1, x, 24); g += Pa('M176 66 Q120 62 120 98 Q122 130 176 130 Z', s.p && s.c ? CE : '#FBD08A', NV, 2) + Pa('M184 66 Q240 62 240 98 Q238 130 184 130 Z', !s.p && s.c ? CE : '#FBD08A', NV, 2);
    if (!s.c) for (let i = 0; i < 3; i++) g += Ln(172, 90 + i * 9, 188, 90 + i * 9, VM, 3); else g += Ln(180, 58, 180, 136, VM, 2.4); g += Ln(x + (s.p ? 16 : -16), 38, h, 74, LJ, 2.4) + T(148, 102, 'fala', { fs: 11 }) + T(216, 102, 'mão', { fs: 11 });
    const fala = !s.p || !s.c, mao = s.p || !s.c; g += T(58, 92, fala ? '“chave”' : '“não vi nada”', { fs: 13, c: fala ? VD : VM }) + T(58, 110, 'o que diz', { fs: 10, c: CZ }) + T(302, 92, mao ? 'pega a chave' : 'erra', { fs: 13, c: mao ? VD : VM }) + T(302, 110, 'mão esquerda', { fs: 10, c: CZ });
    return { f: [360, 140, g], n: !s.c ? 'Ponte inteira: um lado <b>conta</b> ao outro. A pessoa fala e pega.' : s.p ? 'Só o lado direito viu. A boca nega, e a mão esquerda <b>acerta</b>!' : 'O lado esquerdo viu e fala. A mão esquerda não ficou sabendo.' };
  });
};
BW.reflexo = function (el) {
  const N = ['A mão toca a panela quente.', 'O neurônio <b>sensorial</b> leva o aviso até a medula.', 'Na <b>medula</b>, o aviso troca de neurônio.', 'O neurônio <b>motor</b> manda o músculo puxar o braço.', 'A mão já saiu. Só agora o cérebro sente: <b>ai!</b>'];
  cena(el, [{ id: 'k', r: 'etapa', a: 0, b: 4, v: 0 }], s => {
    const on = i => s.k >= i ? VM : '#C3CCE0'; let g = El(250, 78, 44, 32, '#F4F7FD', NV, 2) + Pa('M250 60 Q262 62 270 56 Q274 70 262 78 Q274 88 268 98 Q258 92 250 96 Q242 92 232 98 Q226 88 238 78 Q226 70 230 56 Q240 62 250 60 Z', '#E4D3EA', NV, 1.4) + T(250, 126, 'medula', { fs: 11 });
    g += Pa('M62 66 Q150 30 232 62', 'none', on(1), 4) + C(150, 44, 7, on(1), NV, 1.4) + Ln(234, 64, 244, 84, on(2), 4) + Pa('M242 88 Q150 124 76 92', 'none', on(3), 4) + Pa('M262 62 Q300 34 322 34', 'none', on(4), 3) + C(334, 30, 15, s.k == 4 ? '#FBD08A' : '#F7E3DE', NV, 1.8) + T(334, 62, 'cérebro', { fs: 10.5 }) + T(150, 30, 'sensorial', { fs: 10, c: CZ }) + T(150, 124, 'motor', { fs: 10, c: CZ });
    const y = s.k == 4 ? -20 : 0; g += R(8, 100, 50, 14, '#6B7A99', { r: 3, s: NV, w: 1.4 }) + R(34, 72 + y, 40, 14, PL, { r: 6, s: NV, w: 1.6 }) + R(24, 78 + y, 20, 18, PL, { r: 6, s: NV, w: 1.6 }); return { f: [360, 134, g], n: N[s.k] };
  });
};
BW.lesma = function (el) {
  cena(el, [{ id: 'q', r: 'Treino', op: ['toques leves', 'um choque', 'choques por dias'] }, { id: 'd', r: 'depois', a: 0, b: 10, v: 0, u: ' d' }], s => {
    const F = [d => .25 + .55 * (1 - Math.exp(-d / 1.2)), d => .8 + 1.1 * Math.exp(-d * 2.6), d => .8 + 1.1 * Math.exp(-d / 22)][s.q](s.d), n = s.q == 2 ? 7 : 4, r = Math.min(1, F / 1.9); let g = Pa('M20 92 Q24 52 78 48 Q120 44 160 66 Q178 58 184 72 Q190 92 160 94 Z', '#C98F5E', NV, 2) + Ln(172, 64, 178, 48, NV, 3) + Pa(`M78 50 q${-16 + r * 10} ${-34 + r * 24} 8 ${-30 + r * 22} q10 ${-8 + r * 6} 16 4 q14 ${-4 + r * 4} 6 ${26 - r * 18} Z`, '#E8A0A8', NV, 1.8) + T(96, 112, 'Aplysia', { fs: 11, c: CZ });
    g += T(276, 24, 'encolhe', { fs: 11, c: CZ }) + barra(212, 30, 128, 12, r, LJ) + T(276, 66, 'ligações entre neurônios', { fs: 11, c: CZ }); for (let i = 0; i < n; i++) g += Ln(276, 76, 222 + i * 108 / (n - 1), 100, NV, 2) + C(222 + i * 108 / (n - 1), 102, 4.5, AZ, NV, 1);
    return { f: [360, 118, g], n: ['Toque leve e repetido cansa: a lesma <b>deixa de ligar</b>. Com descanso, volta.', 'Depois do choque, ela fica assustada, e isso <b>passa logo</b>: memória curta.', 'Treino <b>espaçado</b>: nascem ligações novas, e a lembrança dura semanas.'][s.q] + ' (Escala ilustrativa.)' };
  });
};
BW.olho = function (el) {
  cena(el, [{ id: 'o', r: 'Olho', op: ['normal', 'míope', 'hipermetrope'] }, { id: 'l', r: 'Óculos', op: ['nenhum', 'divergente', 'convergente'] }], s => {
    const R2 = 288, fo = [288, 262, 314][s.o] + [0, 26, -26][s.l], ok = Math.abs(fo - R2) < 5; let g = C(236, 60, 52, '#fff', NV, 2.2) + Pa('M273 23 A52 52 0 0 1 273 97', 'none', VM, 5) + El(196, 60, 9, 24, CE, NV, 1.8);
    if (s.l == 1) g += Pa('M116 28 H132 Q122 60 132 92 H116 Q126 60 116 28 Z', CE, NV, 1.6); if (s.l == 2) g += El(124, 60, 7, 32, CE, NV, 1.6);
    const yl = s.l == 1 ? 21 : s.l == 2 ? 15 : 18; for (const k of [-1, 1]) { g += Ln(20, 60 + 18 * k, 124, 60 + 18 * k, LJ, 2) + Ln(124, 60 + 18 * k, 196, 60 + yl * k, LJ, 2); const y2 = 60 + yl * k * (1 - (R2 - 196) / (fo - 196)); g += Ln(196, 60 + yl * k, R2, y2, LJ, 2); } g += T(326, 56, ok ? 'nítido' : 'borrado', { fs: 14, c: ok ? VD : VM }) + T(326, 74, 'na retina', { fs: 10, c: CZ });
    return { f: [360, 120, g], n: ok ? 'Os raios se juntam <b>em cima</b> da retina.' : fo < R2 ? 'Os raios se juntam <b>antes</b> da retina. Que lente os abre?' : 'Os raios se juntariam <b>depois</b> da retina. Que lente os fecha?' };
  });
};
BW.angulo = function (el) {
  cena(el, [{ id: 'a', r: 'ângulo da barra', a: 0, b: 180, st: 5, v: 90, u: '°' }], s => {
    let d = Math.abs(s.a - 45); d = Math.min(d, 180 - d); const n = Math.round(24 * Math.exp(-((d / 22) ** 2))), t = s.a * Math.PI / 180, c = 34 * Math.cos(t), q = 34 * Math.sin(t); let g = R(14, 8, 112, 92, NV, { r: 8 }) + Ln(70 - c, 54 + q, 70 + c, 54 - q, '#fff', 9) + Ln(146, 90, 344, 90, NV, 2); for (let i = 0; i < n; i++) { const x = 150 + (i + acaso(i) * .7) * 190 / Math.max(6, n); g += Ln(x, 90, x, 52, VM, 2.2); } g += T(245, 34, `${n} disparos por segundo`, { fs: 13, c: AZ }) + T(245, 107, 'uma célula do córtex', { fs: 10, c: CZ });
    return { f: [360, 112, g], n: (n > 20 ? 'Achou! Esta célula gosta de barras a <b>45°</b>.' : n > 3 ? 'Está perto do ângulo preferido.' : 'Quase muda. Gire a barra e procure o ângulo de que ela gosta.') + ' (Valores ilustrativos.)' };
  });
};
BW.coclea = function (el) {
  cena(el, [{ id: 'f', r: 'Som', op: ['trovão · 50 Hz', 'voz · 200 Hz', 'apito · 3 000 Hz', 'mosquito · 12 000 Hz'], v: 1 }], s => {
    const F = [50, 200, 3000, 12000][s.f], p = 1 - Math.log(F / 20) / Math.log(1000), x0 = 40 + p * 270, up = [], dn = []; for (let i = 0; i <= 100; i++) { const u = i / 100, x = 40 + u * 270, e = Math.exp(-(((x - x0) / (x < x0 ? 70 : 20)) ** 2)) * 26; up.push([x, 54 - e * Math.sin(u * 46 + 1)]); dn.push([x, 54 - e]); }
    let g = Pa('M40 14 H310 Q326 54 310 94 H40 Z', '#EAF1FF', NV, 2) + Pt(dn, '#F6B98A', 1.6) + Pt(up, AZ, 3) + C(x0, 54, 5, VM, NV, 1.3) + R(28, 32, 12, 44, '#C9D3E8', { r: 3, s: NV, w: 1.6 }) + T(74, 112, 'entrada: agudos', { fs: 11, c: CZ }) + T(280, 112, 'ponta: graves', { fs: 11, c: CZ });
    return { f: [360, 120, g], n: 'A onda corre e faz pico no ponto <b>vermelho</b>. Os pelinhos dali avisam o cérebro: o <b>lugar</b> diz a nota.' + (s.f == 3 ? ' O agudo gasta logo a entrada, que se perde primeiro com a idade.' : '') };
  });
};
BW.ruido = function (el) {
  cena(el, [{ id: 'n', r: 'nível', a: 80, b: 115, st: 5, v: 85, u: ' dB' }, { id: 'h', r: 'tempo por dia', a: .5, b: 8, st: .5, v: 2, u: ' h' }], s => {
    const L = s.n < 85 ? Infinity : 8 / 2 ** ((s.n - 85) / 5), d = s.h / L, ok = d <= 1; let g = ''; for (let i = 0; i < 9; i++) { const c = d > 1 && i < Math.min(9, Math.round(d * 1.5)); g += R(20 + i * 18, 68, 14, 28, PL, { r: 5, s: NV, w: 1.3 }); for (let k = 0; k < 3; k++) g += c ? Pa(`M${23 + i * 18 + k * 4} 68 q8 -6 ${10} 2`, 'none', NV, 2) : Ln(23 + i * 18 + k * 4, 68, 23 + i * 18 + k * 4, 48, NV, 2); } g += T(98, 32, 'células com pelinhos', { fs: 11, c: CZ });
    g += T(276, 42, L == Infinity ? 'sem limite' : L >= 1 ? `até ${dec(L, 0)} h` : `até ${Math.floor(L * 60)} min`, { fs: 19, c: AZ }) + T(276, 60, 'limite por dia', { fs: 11, c: CZ }) + barra(212, 72, 128, 13, Math.min(1, d), ok ? VD : VM) + T(276, 102, ok ? 'dentro do limite' : 'passou do limite', { fs: 12, c: ok ? VD : VM });
    return { f: [360, 112, g], n: (ok ? 'Cada 5 dB a mais corta o tempo permitido pela <b>metade</b>.' : 'Pelinho morto <b>não nasce de novo</b>. Abaixe o volume ou use protetor.') + ' (Limites da NR-15, para o trabalho; o dano é ilustrativo.)' };
  });
};
BW.cheiro = function (el) {
  const M = ['molécula A', 'molécula B', 'A + B'], P = [[0, 3, 4], [1, 4, 6], [0, 1, 3, 4, 6]], K = [VM, AZ, VD, AM, RO, LJ, '#3FA7A0', '#C96F9B'];
  cena(el, [{ id: 'q', r: 'No ar', op: M }], s => {
    let g = ''; for (let i = 0; i < 8; i++) { const on = P[s.q].includes(i), x = 34 + i * 42; g += Pa(`M${x} 58 V76 M${x - 5} 44 L${x} 58 L${x + 5} 44`, 'none', K[i], 3.4) + El(x, 86, 13, 10, on ? K[i] : '#EEF2FA', NV, 1.6) + Ln(x, 96, x, 112, on ? K[i] : '#C3CCE0', on ? 4 : 2) + R(x - 12, 112, 24, 12, on ? K[i] : '#EEF2FA', { r: 4, s: NV, w: 1.3 }); if (on) g += (s.q != 1 && P[0].includes(i) ? C(x - (s.q == 2 ? 5 : 0), 36, 6, '#7A4FA0', NV, 1.2) : '') + (s.q != 0 && P[1].includes(i) ? R(x + (s.q == 2 ? 1 : -5), 31, 10, 10, '#3FA7A0', { r: 2, s: NV, w: 1.2 }) : ''); }
    g += T(180, 16, 'cada célula tem um só tipo de receptor', { fs: 11, c: CZ }); return { f: [360, 130, g], n: `Acenderam <b>${P[s.q].length}</b> de 8. O cérebro lê o <b>conjunto</b>, como as teclas de um acorde.` + (s.q == 2 ? ' Mistura nova, cheiro novo.' : '') };
  });
};
BW.sabor = function (el) {
  cena(el, [{ id: 'c', r: 'Alimento', op: ['maçã', 'cebola', 'limão'] }, { id: 'z', r: 'Nariz', op: ['aberto', 'tapado'] }], s => {
    const V = [[.7, .25, .05], [.45, .05, .1], [.1, .95, .1]][s.c], N = ['doce', 'azedo', 'amargo'], ch = s.z ? 0 : [.8, .95, .9][s.c]; let g = ''; N.forEach((n, i) => { g += T(98, 24 + i * 27, n, { fs: 11.5, a: 'end' }) + barra(108, 14 + i * 27, 110, 12, V[i], [LJ, VD, AZ][i]); }); g += T(98, 105, 'aroma', { fs: 11.5, a: 'end' }) + barra(108, 95, 110, 12, ch, RO) + Pa('M292 20 Q276 58 262 72 Q264 86 282 84 M292 20 Q308 58 322 72 Q320 86 302 84', 'none', NV, 2.4) + C(284, 80, 4, NV) + C(300, 80, 4, NV); if (s.z) g += Ln(258, 90, 326, 58, VM, 5);
    return { f: [360, 116, g], n: (s.z ? 'Sem aroma, maçã e cebola ficam <b>bem mais parecidas</b>. É assim quando se está gripado.' : 'O <b>sabor</b> junta a língua com o cheiro, que sobe por trás da boca.') + ' (Valores ilustrativos.)' };
  });
};
BW.voz = function (el) {
  const W = ['b', 'o', 'm', ' ', 'd', 'i', 'a'];
  cena(el, [{ id: 'k', r: 'sons tentados', a: 0, b: 7, v: 0 }, { id: 'q', r: 'Aparelho', op: ['antigo · 14', 'implante · 78'], v: 1 }], s => {
    let g = El(74, 58, 56, 42, PL, NV, 2); for (let i = 0; i < 20; i++) g += C(48 + (i % 5) * 13, 38 + Math.floor(i / 5) * 12, 4, s.k && s.q && acaso(i + s.k * 31) > .5 ? LJ : '#fff', NV, 1.1); g += Ln(130, 58, 158, 58, NV, 2.4) + R(160, 38, 184, 38, NV, { r: 8 }); W.slice(0, s.k).forEach((c, i) => g += T(182 + i * 23, 64, c, { fs: 19, c: '#fff' })); const v = s.q ? 78 : 14; g += T(252, 24, `${v} palavras por minuto`, { fs: 12, c: AZ }) + T(252, 100, `discurso de 780 palavras: ${dec(780 / v, 0)} min`, { fs: 11, c: CZ });
    return { f: [360, 112, g], n: !s.k ? 'Ann <b>tenta</b> falar. A boca não mexe, mas o cérebro dispara.' : s.q ? 'O computador reconhece cada <b>som</b> pelo desenho dos disparos.' : 'No aparelho antigo, cada palavra demora.' };
  });
};
