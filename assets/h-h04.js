// DidatiClick · História H04: simulações próprias (sal, números de cunha, Jogo de Ur, tribunal, selo, base 60, raiz de 2)
const CUN = (x, y, k = 1, c = '#6B4A2B') => `<path d="M${x - 6 * k} ${y} H${x + 6 * k} L${x + 1.4 * k} ${y + 7 * k} V${y + 24 * k} H${x - 1.4 * k} V${y + 7 * k}Z" fill="${c}"/>`;
const GAN = (x, y, k = 1, c = '#6B4A2B') => `<path d="M${x + 7 * k} ${y} L${x - 6 * k} ${y + 12 * k} L${x + 7 * k} ${y + 24 * k} L${x + k} ${y + 12 * k}Z" fill="${c}"/>`;
const NUM = (n, x, y, k = 1) => { const d = Math.floor(n / 10), u = n % 10; let g = ''; for (let i = 0; i < d; i++) g += GAN(x + 6 * k + (i % 3) * 15 * k, y + Math.floor(i / 3) * 26 * k, k); const X = x + 6 * k + (d ? Math.min(d, 3) * 15 * k + 5 * k : 0); for (let i = 0; i < u; i++) g += CUN(X + (i % 3) * 14 * k, y + Math.floor(i / 3) * 26 * k, k); return g; };
HW.sal = function (el) {
  cena(el, [{ id: 'a', r: 'Anos de rega', a: 0, b: 1000, v: 0, st: 20, fmt: v => fmt(v) }, { id: 'd', r: 'Descanso da terra', op: ['nunca', 'ano sim, ano não', 'com dreno'], v: 0 }], s => {
    const sal = Math.min(1, s.a / 1000 * [1, .55, .15][s.d]), tr = Math.max(0, 1 - sal * 2.2), ce = Math.max(0, 1 - sal * 1.05); let g = R(0, 0, 360, 96, '#EAF3FC') + R(0, 96, 360, 54, '#A9794B') + `<rect x="0" y="96" width="360" height="${6 + sal * 30}" fill="#fff" opacity="${sal}"/>`;
    for (let i = 0; i < 12; i++) { const h = 60 * (i < 6 ? tr : ce), x = 22 + i * 28 + (i > 5 ? 8 : 0); g += h > 4 ? Ln(x, 96, x, 96 - h, '#5F8A3A', 3) + `<ellipse cx="${x}" cy="${92 - h}" rx="4" ry="${3 + h * .14}" fill="${i < 6 ? '#D9A520' : '#C9B45A'}"/>` : Ln(x, 96, x, 92, '#8C6540', 3); }
    return { f: [360, 150, g + T(92, 142, 'trigo', { c: '#fff' }) + T(268, 142, 'cevada', { c: '#fff' })], n: `Colheita: trigo <b>${Math.round(tr * 100)}%</b>, cevada <b>${Math.round(ce * 100)}%</b>. ` + (sal < .1 ? 'Tudo parece bem.' : sal < .5 ? 'Uma crosta branca começa a aparecer. A cevada aguenta mais.' : 'O trigo sumiu. A cidade depende só da cevada.') + (s.d == 2 ? ' O dreno leva a água salgada embora.' : '') + ' <span class="muted">Modelo simples.</span>' };
  });
};
HW.barro = function (el) {
  cena(el, [{ id: 'n', r: 'Número', a: 1, b: 59, v: 12 }], s => ({ f: [360, 130, R(8, 6, 344, 118, '#E0C594', { r: 20, s: '#8A6414', w: 2 }) + NUM(s.n, 110, 24, 1.1) + T(326, 112, s.n, { fs: 18, c: LR, w: 700 })], n: `${Math.floor(s.n / 10)} ganchos de 10 e ${s.n % 10} cunhas de 1. São ${Math.floor(s.n / 10) + s.n % 10} apertos no barro.` }));
};
HW.base = function (el) {
  cena(el, [{ id: 'n', r: 'Número', a: 1, b: 3599, v: 84, fmt: v => fmt(v) }], s => {
    const a = Math.floor(s.n / 60), b = s.n % 60; return { f: [360, 150, R(8, 6, 166, 118, '#E0C594', { r: 16, s: '#8A6414', w: 2 }) + R(186, 6, 166, 118, '#E0C594', { r: 16, s: '#8A6414', w: 2 }) + (a ? NUM(a, 28, 24, .95) : '') + (b ? NUM(b, 206, 24, .95) : '') + T(91, 143, `${a} × 60`, { fs: 13 }) + T(269, 143, `${b} × 1`, { fs: 13 })], n: `<b>${a} · ${b}</b> em base 60: ${a} × 60 + ${b} = ${fmt(s.n)}. No relógio: ${s.n} minutos são ${a} h ${b} min.` + (b == 0 ? ' O lugar vazio confundia: por muito tempo não houve sinal para o zero.' : '') };
  });
};
HW.raiz = function (el) {
  cena(el, [{ id: 'l', r: 'Lado', a: 1, b: 60, v: 30 }, { id: 'p', r: 'Passos do escriba', a: 0, b: 4, v: 1 }], s => {
    let x = 1.5; const P = [x]; for (let i = 0; i < s.p; i++) { x = (x + 2 / x) / 2; P.push(x); } const v = (n, d) => n.toFixed(d).replace('.', ','), e = 24 + s.l * 1.4, q = e / Math.SQRT2;
    return { f: [360, 190, Pg([[180, 95 - q], [180 + q, 95], [180, 95 + q], [180 - q, 95]], '#E0C594', '#6B4A2B', 3) + Ln(180 - q, 95, 180 + q, 95, LR, 4) + T(180, 88, v(s.l * x, 3), { fs: 15, c: LR, w: 700 }) + T(180 - q / 2 - 12, 95 - q / 2 - 6, s.l, { fs: 14, a: 'end' })], n: `Raiz de 2, passo a passo: ${P.map(z => v(z, 6)).join(' → ')}. Diagonal: ${s.l} × ${v(x, 6)} = <b>${v(s.l * x, 3)}</b>. ` + (s.p == 0 ? 'Só um palpite. Dê um passo.' : s.p < 2 ? 'Já erra menos de 3 milésimos.' : 'Tão bom quanto a tabuinha: 1,414213.') };
  });
};
HW.julga = function (el) {
  const V = ['awilum (livre importante)', 'mushkenum (livre comum)', 'escravizado'], C1 = ['Furou o olho', 'Quebrou o osso', 'O filho bateu no pai', 'Construiu mal: a casa matou o dono'], P = [['Furam o olho do agressor.', 'Paga 60 siclos de prata, meio quilo.', 'Paga ao dono metade do preço dele.'], ['Quebram um osso do agressor.', 'Paga 60 siclos de prata, meio quilo.', 'Paga ao dono metade do preço dele.']];
  cena(el, [{ id: 'c', r: 'Caso', op: C1, v: 0 }, { id: 'v', r: 'Vítima', op: V, v: 0 }], s => {
    const t = s.c < 2 ? P[s.c][s.v] : s.c == 2 ? 'Cortam a mão do filho.' : s.v < 2 ? 'O construtor é morto.' : 'O construtor entrega outro escravizado.', k = s.c < 2 ? [9, 5, 2][s.v] : s.c == 2 ? 9 : s.v < 2 ? 10 : 3;
    return { f: [360, 96, T(180, 24, t, { fs: 14 }) + R(40, 44, 280, 18, '#E5E9F2', { r: 9 }) + R(40, 44, k * 28, 18, k > 6 ? VM : LR, { r: 9 }) + T(40, 82, 'mais leve', { a: 'start', fs: 11 }) + T(320, 82, 'mais dura', { a: 'end', fs: 11 })], n: s.c == 2 ? 'Lei 195. Vale para pai e filho, sem falar de classe. Mostra quanto poder o pai tinha.' : s.c == 3 ? (s.v < 2 ? 'Lei 229. Uma obra malfeita custava a vida.' : 'Lei 231. A vítima é tratada como coisa que se repõe.') : 'O agressor aqui é um awilum. O mesmo gesto, pena diferente: a lei mede a <b>posição</b> da vítima, e não a dor.' };
  });
};
HW.selo = function (el) {
  const D = [['leão e herói', '🦁🧔'], ['árvore e cabras', '🐐🌳🐐'], ['barco e peixe', '⛵🐟'], ['lua e estrela', '🌙⭐']];
  cena(el, [{ id: 'd', r: 'Desenho', op: D.map(x => x[0]), v: 0 }, { id: 'r', r: 'Voltas', a: 0, b: 30, v: 10, fmt: v => (v / 10).toFixed(1).replace('.', ',') }], s => {
    const w = s.r / 10 * 90, m = D[s.d][1]; let g = R(10, 30, 340, 90, '#E0C594', { r: 12, s: '#8A6414', w: 2 }) + `<clipPath id="cs"><rect x="24" y="30" width="${w}" height="90"/></clipPath><g clip-path="url(#cs)" style="filter:sepia(1) saturate(1.4) brightness(.6)">`; for (let i = 0; i < 4; i++) g += T(24 + i * 90 + 45, 88, m, { fs: 26 }) + Ln(24 + i * 90, 40, 24 + i * 90, 110, '#8A6414', 1.5); g += '</g>';
    return { f: [360, 140, g + R(18 + w, 22, 28, 106, '#3B5BA5', { r: 12, s: NV, w: 2 }) + Ln(32 + w, 12, 32 + w, 22, NV, 3)], n: s.r == 0 ? 'Role o cilindro sobre o barro mole.' : s.r < 10 ? 'O desenho vai saindo.' : 'O desenho <b>se repete</b> a cada volta. Difícil de copiar, fácil de reconhecer: uma assinatura para quem não sabe escrever.' };
  });
};
HW.ur = function (el) {
  const ROS = [4, 8, 14], N = 4, FIM = 15; let eu, ela, dado, vez, txt;
  const pos = (p, m) => p <= 4 ? [4 - p, m ? 2 : 0] : p <= 12 ? [p - 5, 1] : [7 - (p - 13), m ? 2 : 0];
  const pode = (A, B, i, d) => { const q = A[i] + d; return d > 0 && A[i] < FIM && q <= FIM && !(q < FIM && A.includes(q)) && !(q == 8 && B.includes(8)); };
  const anda = (A, B, i, d) => { const q = A[i] += d; let r = ''; if (q > 4 && q < 13) { const k = B.indexOf(q); if (k >= 0) { B[k] = 0; r = 'captura!'; } } return [ROS.includes(q), r]; };
  const joga = () => [0, 0, 0, 0].reduce(a => a + (Math.random() < .5 ? 1 : 0), 0);
  function nova() { eu = Array(N).fill(0); ela = Array(N).fill(0); dado = null; vez = 1; txt = 'Jogue os dados.'; des(); }
  function maq() {
    let nota = '', g = 0; while (g++ < 6) { const d = joga(), M = ela.map((_, i) => i).filter(i => pode(ela, eu, i, d)); if (!M.length) { nota += ` Tirou ${d} e não pôde andar.`; break; } const val = i => { const q = ela[i] + d; return (q > 4 && q < 13 && eu.includes(q) ? 30 : 0) + (ROS.includes(q) ? 20 : 0) + (q == FIM ? 15 : 0) + q / 10; }; M.sort((a, b) => val(b) - val(a)); const [ros, r] = anda(ela, eu, M[0], d); nota += ` Tirou ${d}${r ? ', ' + r : ''}${ros ? ' e caiu na roseta: joga de novo.' : '.'}`; if (!ros || ela.every(p => p == FIM)) break; }
    txt = 'Máquina:' + nota; vez = 1; dado = null; if (ela.every(p => p == FIM)) { vez = 0; txt += ' <b>Ela venceu.</b> Peça revanche!'; }
  }
  function mover(i) { if (vez != 1 || dado == null || !pode(eu, ela, i, dado)) return; const [ros, r] = anda(eu, ela, i, dado); dado = null; if (eu.every(p => p == FIM)) { vez = 0; txt = '<b>Você venceu!</b> Suas quatro peças saíram do tabuleiro.'; } else if (ros) txt = `${r ? 'Boa ' + r + ' ' : ''}Roseta: jogue de novo.`; else { maq(); if (r) txt = 'Boa captura! ' + txt; } des(); }
  function des() {
    let g = ''; const S = 42; for (let c = 0; c < 8; c++) for (let l = 0; l < 3; l++) { if ((c == 4 || c == 5) && l != 1) continue; const rs = (c == 0 && l != 1) || (c == 3 && l == 1) || (c == 6 && l != 1); g += R(6 + c * S, 6 + l * S, S - 2, S - 2, rs ? '#FFE3C4' : '#F4E4C4', { r: 4, s: NV, w: 1.4 }) + (rs ? T(6 + c * S + 20, 6 + l * S + 28, '✿', { fs: 24, c: VM }) : C(6 + c * S + 20, 6 + l * S + 20, 3, '#9DB4D8')); }
    const pc = (A, m) => A.forEach((p, i) => { if (p > 0 && p < FIM) { const [c, l] = pos(p, m), at = m && vez == 1 && dado != null && pode(eu, ela, i, dado); g += C(26 + c * S, 26 + l * S, 14, m ? LR : NV, at ? VD : '#fff', at ? 4 : 2) + (m ? T(26 + c * S, 31 + l * S, i + 1, { fs: 14, c: '#fff' }) : ''); } }); pc(ela, 0); pc(eu, 1);
    const q = (A, v) => A.filter(p => p == v).length, M = vez == 1 && dado != null ? eu.map((_, i) => i).filter(i => pode(eu, ela, i, dado)) : [];
    el.innerHTML = `<div class="fig">${SVG(346, 134, g)}</div><p class="muted">Você (laranja): ${q(eu, 0)} fora, ${q(eu, FIM)} já saíram. Máquina (azul): ${q(ela, 0)} fora, ${q(ela, FIM)} já saíram.</p><div class="nota">${txt}</div><div class="chips">${vez != 1 ? '' : dado == null ? '<button type="button" id="ur-d" class="on">Jogar os dados</button>' : M.map(i => `<button type="button" data-u="${i}">${eu[i] ? 'Andar com a peça ' + (i + 1) : 'Entrar com a peça ' + (i + 1)}</button>`).join('')}<button type="button" id="ur-n">Novo jogo</button></div><p class="muted">Caminho: você entra pela fila de baixo, atravessa a do meio, onde há captura, e sai por baixo. A roseta dá outra jogada, e a do meio protege. Para sair, o número deve ser exato. Regras reconstruídas; aqui, com menos peças.</p>`;
    const b = el.querySelector('#ur-d'); if (b) b.onclick = () => { dado = joga(); if (!eu.some((_, i) => pode(eu, ela, i, dado))) { const d = dado; maq(); txt = `Você tirou ${d} e não pôde andar. ` + txt; } else txt = `Você tirou <b>${dado}</b>. Escolha a peça.`; des(); };
    el.querySelectorAll('[data-u]').forEach(x => x.onclick = () => mover(+x.dataset.u)); el.querySelector('#ur-n').onclick = nova;
  }
  nova();
};
