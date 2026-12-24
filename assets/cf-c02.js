// C02 · Sistema Nervoso: simulações
const NV = '#0E2354', CZ = '#6B7A99', LJ = '#F7821F', VM = '#D7263D', VD = '#15803D', AZ = '#2457D6', RX = '#7A4BB5';
const El = (x, y, a, b, f, s = 'none', w = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const Pa = (d, f = 'none', s = NV, w = 1.6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${b}</g>`;
const lim = (v, a, b) => Math.max(a, Math.min(b, v)), N_ = n => Array.from({ length: n }, (_, i) => i);
const hora = h => { const m = Math.round(h * 60) % 1440; return `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`; };
// ponto a uma fração f do comprimento de uma linha quebrada
const noCam = (P, f) => { const d = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])); let r = lim(f, 0, 1) * d.reduce((a, b) => a + b); for (let i = 0; i < d.length; i++) { if (r <= d[i]) return [P[i][0] + (P[i + 1][0] - P[i][0]) * r / d[i], P[i][1] + (P[i + 1][1] - P[i][1]) * r / d[i]]; r -= d[i]; } return P[P.length - 1]; };
// encéfalo de perfil, frente à esquerda; h = região em destaque (0 frontal, 1 parietal, 2 temporal, 3 occipital, 4 cerebelo, 5 tronco)
const CER = 'M-58 6 C-66 -22 -44 -46 -18 -46 C4 -58 40 -52 52 -32 C70 -22 72 4 58 16 C52 26 34 26 24 22 C10 30 -14 28 -24 20 C-42 26 -56 20 -58 6z';
const encefalo = h => { const c = k => h == k ? ['#F9A58C', '#8FC0F2', '#A9D67F', '#FBD04A', '#B79BE8', '#EFC95C'][k] : '#F2EEF0'; return Pa('M10 22 C14 34 14 48 12 60 H26 C26 46 28 34 34 24z', c(5), NV, 1.8) + El(42, 28, 20, 12, c(4), NV, 1.8) + N_(5).map(j => Pa(`M${28 + j * 7} ${20 + Math.abs(2 - j)} q4 8 0 16`, 'none', RX, 1)).join('') + `<clipPath id="ce"><path d="${CER}"/></clipPath><g clip-path="url(#ce)">` + R(-70, -62, 72, 100, c(0)) + R(2, -62, 40, 70, c(1)) + Pa('M42 -62 H80 V40 H30 L42 0z', c(3), 'none', 0) + Pa('M-40 40 L-30 4 C-10 -6 20 -2 44 4 L30 40z', c(2), 'none', 0) + '</g>' + Pa('M2 -50 C-4 -32 4 -22 -4 -6 M-34 6 C-14 -6 14 -2 36 4 M44 -40 C38 -26 46 -12 42 0', 'none', '#8A4B3A', 1.6) + Pa('M-44 -16 q8 -10 18 -4 M-30 -34 q8 4 6 12 M14 -36 q10 2 8 12 M52 -16 q8 2 6 10 M-14 12 q12 -6 24 0', 'none', '#C98C78', 1.4) + Pa(CER, 'none', NV, 2.2); };

BW.mapa = function (el) {
  const M = ['<b>Lobo frontal:</b> planejar, decidir, segurar um impulso e disparar movimentos. É o último a amadurecer, perto dos 25 anos.', '<b>Lobo parietal:</b> sentir o toque e saber onde cada parte do corpo está.', '<b>Lobo temporal:</b> ouvir, entender a fala, reconhecer rostos e guardar lembranças.', '<b>Lobo occipital:</b> ver. Fica longe dos olhos, na parte de trás.', '<b>Cerebelo:</b> equilíbrio e precisão. É pequeno, mas tem a maior parte dos neurônios do encéfalo.', '<b>Tronco encefálico:</b> respirar, bater o coração, dormir e acordar. Trabalha sem parar, sem você mandar.'];
  cena(el, [{ id: 'q', r: 'Região', op: ['frontal', 'parietal', 'temporal', 'occipital', 'cerebelo', 'tronco'] }], s => ({ f: [340, 210, G(166, 100, 1.7, encefalo(s.q)) + T(22, 24, 'frente', { fs: 12, c: CZ, a: 'start' }) + T(318, 24, 'trás', { fs: 12, c: CZ, a: 'end' })], n: M[s.q] }));
};
BW.sinapse = function (el) {
  // limite do modelo: força 4; acima dele, o pulso tem sempre a mesma altura e muda a quantidade de pulsos
  cena(el, [{ id: 'f', r: 'força do estímulo', a: 1, b: 10, v: 6, on: s => s.g = 0 }, { id: 'g', bt: 'Disparar', on: s => { s.g = s.t; } }], s => {
    const ok = s.f >= 4, n = ok ? Math.ceil((s.f - 3) * .8) : 0, d = s.g ? s.t - s.g : -1; let b = '', ch = 0;
    b += Pa('M40 80 q-14 -22 -30 -26 M38 88 q-18 0 -30 8 M46 98 q-8 16 -24 22 M48 70 q0 -18 -10 -30', 'none', AZ, 4) + C(54, 84, 20, d >= 0 && d < 14 ? '#FBD04A' : '#CFE3F7', AZ, 2.5) + C(54, 84, 7, RX) + R(74, 79, 110, 10, '#CFE3F7', { s: AZ, w: 2, r: 5 }) + Pa('M184 78 H206 Q234 60 234 84 Q234 108 206 90 H184z', '#CFE3F7', AZ, 2.5);
    b += Pa('M344 34 H288 Q262 58 262 84 Q262 110 288 134 H344z', '#FDE9D3', LJ, 2.5) + [62, 77, 92, 107].map(y => R(256, y - 4, 12, 8, RX, { r: 2 })).join('');
    if (d >= 0) for (let i = 0; i < n; i++) { const e = d - i * 16; if (e > 8 && e < 58) b += C(74 + (e - 8) * 2.5, 84, 6, LJ); if (e >= 58) { const z = Math.min(1, (e - 58) / 34); if (z < 1) b += N_(4).map(j => C(236 + z * 20, 66 + j * 13 + (i % 3) * 3, 3, VM)).join(''); else ch++; } }
    if (d >= 0 && !ok && d < 40) b += T(54, 128, 'pouco demais', { fs: 11, c: CZ });
    if (ch) b += T(306, 80, `${ch} ${ch > 1 ? 'pulsos' : 'pulso'}`, { fs: 13, c: LJ }) + T(306, 96, 'recebidos', { fs: 11 });
    b += T(120, 68, 'elétrico', { fs: 12, c: AZ }) + T(247, 150, 'químico', { fs: 12, c: VM });
    return { f: [350, 158, b], n: !s.g ? 'Escolha a força e toque em Disparar.' : ok ? `O pulso tem sempre o mesmo tamanho. Com força ${s.f}, o neurônio dispara <b>${n} ${n > 1 ? 'vezes' : 'vez'}</b>. Na fenda, a mensagem vira substância.` : `Força ${s.f}: não chegou ao limite. <b>Nada é enviado.</b> É tudo ou nada.` };
  }, true);
};
BW.coracoes = function (el) {
  // ritmos em batidas por minuto, só para comparar: normal 60, com o nervo que freia 30, com o que acelera 90
  const RT = [30, 90, 60]; const z = s => { s.g = 0; };
  const cor = (x, y, r, t, st) => { const f = (t * r / 3600) % 1, k = 1 + .16 * Math.exp(-f * 7); st.a = 1; return G(x, y, k * 1.25, Pa('M0 24 C-34 2 -24 -24 -6 -18 Q-2 -16 0 -10 Q2 -16 6 -18 C24 -24 34 2 0 24z', '#EF7F72', VM, 2)); };
  cena(el, [{ id: 'q', r: 'Nervo estimulado no primeiro coração', op: ['o que freia', 'o que acelera', 'nenhum'], on: z }, { id: 'g', bt: 'Passar o líquido', on: s => s.g = s.t }], s => {
    const r = RT[s.q], d = s.g ? (s.t - s.g) / 70 : 0, ch = d >= 1, r2 = ch ? r : 60, st = {}, pot = x => Pa(`M${x} 34 V128 Q${x} 138 ${x + 10} 138 H${x + 100} Q${x + 110} 138 ${x + 110} 128 V34`, '#EAF4FC', AZ, 2.5);
    let b = pot(26) + pot(214) + cor(81, 88, r, s.t, st) + cor(269, 88, r2, s.t, st) + (s.q < 2 ? Pa('M81 62 C84 30 60 20 40 8', 'none', '#D9A441', 4) + T(34, 14, 'nervo', { fs: 11, a: 'end', c: CZ }) : '') + T(81, 156, `${r} por minuto`, { c: VM }) + T(269, 156, `${r2} por minuto`, { c: VM });
    if (s.q < 2) b += N_(9).map(i => C(40 + (i * 37) % 84, 50 + (i * 29) % 80, 2.6, RX)).join('');
    if (s.g) b += Pa('M124 44 C150 10 200 10 226 44', 'none', '#B9D8F0', 7) + (d < 1 ? N_(5).map(i => { const p = noCam([[124, 44], [150, 22], [200, 22], [226, 44]], (d * 1.3 - i * .06)); return C(p[0], p[1], 3, s.q < 2 ? RX : AZ); }).join('') : s.q < 2 ? N_(6).map(i => C(228 + (i * 37) % 84, 50 + (i * 29) % 80, 2.6, RX)).join('') : '');
    return { f: [350, 166, b], n: !s.g ? 'O segundo coração não tem nervo ligado. Passe o líquido de um pote para o outro.' : !ch ? 'O líquido está passando.' : s.q == 2 ? 'O segundo continua igual. <b>O líquido sozinho não muda nada</b>: é o teste de comparação.' : `O segundo também ficou mais ${s.q ? 'rápido' : 'lento'}, sem nervo nenhum. <b>Uma substância</b> veio no líquido.` };
  }, true);
};
BW.arco = function (el) {
  // tempos médios: reflexo 30 ms; resposta pensada 220 ms. Câmera lenta: 1 ms = 1 quadro no reflexo e 1,2 ms por quadro na outra
  const P = [[[52, 150], [130, 128], [226, 116], [240, 126], [130, 146], [62, 166]], [[52, 150], [130, 128], [226, 116], [230, 60], [214, 34], [250, 30], [244, 70], [240, 126], [130, 146], [62, 166]]], TM = [30, 220], z = s => s.g = 0;
  cena(el, [{ id: 'q', r: 'Caminho', op: ['reflexo: só a medula', 'pensado: passa pelo cérebro'], on: z }, { id: 'g', bt: 'Soltar o sinal', on: s => s.g = s.t }], s => {
    const p = P[s.q], dur = s.q ? 184 : 60, f = s.g ? lim((s.t - s.g) / dur, 0, 1) : 0, fim = s.g && f >= 1, rec = fim ? Math.min(26, (s.t - s.g - dur) * 2) : 0; let b = G(232, 44, .62, encefalo(s.q ? 0 : -1)) + R(224, 84, 22, 84, '#F3E3B8', { r: 6, s: NV, w: 1.8 }) + T(256, 130, 'medula', { a: 'start', fs: 12 });
    b += Pt(p, '#D5DEEC', 5) + G(24 + rec, 150, 1, Pa('M-6 12 q-2 -12 8 -14 h34 q10 0 10 8 q0 7 -10 7 h-26', '#FBE6D8', NV, 2)) + G(12, 156, .8, Pa('M0 0 q-8 -12 0 -20 q2 8 7 10 q0 -12 9 -16 q-2 12 6 16 q4 -4 3 -8 q8 10 0 18z', '#F9B26B', VM, 2));
    if (s.g && !fim) { const [x, y] = noCam(p, f); b += C(x, y, 7, LJ); }
    b += T(16, 26, fmt(Math.round(TM[s.q] * f)), { a: 'start', fs: 20, c: LJ }) + T(16, 42, 'milésimos de segundo', { a: 'start', fs: 11, c: LJ });
    return { f: [330, 176, b], n: !s.g ? 'Toque em Soltar o sinal. A cena está em câmera lenta.' : !fim ? 'O sinal está a caminho.' : s.q ? 'A mão saiu depois de cerca de <b>220 milésimos</b>. O cérebro viu, pesou e decidiu. Tempo de sobra para queimar.' : 'A mão saiu em cerca de <b>30 milésimos</b>. O cérebro só fica sabendo depois.' };
  }, true);
};
BW.reacao = function (el) {
  let st = 0, t0 = 0, tm = null, L = [];
  el.innerHTML = '<button type="button" id="rq" style="width:100%;height:220px;border-radius:16px;border:3px solid #0E2354;background:#E9EEF7;color:#0E2354;font:600 20px Poppins,sans-serif">Toque para começar</button><div class="nota" id="nt">Faça cinco vezes e veja a sua média.</div>';
  const P = (c, t, k = '#0E2354') => { $('rq').style.background = c; $('rq').style.color = k; $('rq').textContent = t; };
  $('rq').onclick = () => {
    if (st == 0) { st = 1; P('#0E2354', 'Espere ficar laranja…', '#fff'); tm = setTimeout(() => { st = 2; t0 = performance.now(); P('#F7821F', 'AGORA!', '#0E2354'); }, 1200 + Math.random() * 2300); }
    else if (st == 1) { clearTimeout(tm); st = 0; P('#E9EEF7', 'Cedo demais! Toque para tentar de novo'); }
    else { const d = Math.round(performance.now() - t0); L.push(d); if (L.length > 5) L = [d]; st = 0; P('#E9EEF7', `${d} milésimos. Toque para repetir`); const m = Math.round(L.reduce((a, b) => a + b) / L.length); $('nt').innerHTML = `Tentativas: ${L.join(', ')}. Média: <b>${m} milésimos de segundo</b>.` + (L.length == 5 ? ` A maioria das pessoas fica entre 200 e 350. ${m < 200 ? 'Você foi muito rápido!' : ''} Agora repita contando de 100 para trás.` : ` Faltam ${5 - L.length}.`); }
  };
};
BW.pimenta = function (el) {
  // receptor do calor abre acima de 43 °C ou com capsaicina; o do frio, abaixo de 26 °C, ou de 33 °C com mentol (valores aproximados)
  cena(el, [{ id: 'q', r: 'Na boca', op: ['só água', 'pimenta', 'hortelã'] }, { id: 'c', r: 'temperatura', a: 5, b: 55, v: 30, u: '°C' }], s => {
    const h = s.c >= 43 || s.q == 1, f = s.c < (s.q == 2 ? 33 : 26);
    const ca = (x, on, c, n) => R(x - 62, 74, 40, 34, '#FBE59A', { s: '#C79A1E', w: 2 }) + R(x + 22, 74, 40, 34, '#FBE59A', { s: '#C79A1E', w: 2 }) + R(x - 22 - (on ? 0 : -8), 66, 14, 50, c, { r: 6 }) + R(x + 8 - (on ? 0 : 8), 66, 14, 50, c, { r: 6 }) + (on ? N_(4).map(i => C(x, 42 + ((s.t * 1.2 + i * 26) % 104), 4, LJ)).join('') : '') + T(x, 170, n, { fs: 13 }) + T(x, 187, on ? 'aberto: dispara' : 'fechado', { fs: 12, c: on ? VM : CZ }) + (n == 'calor' && s.q == 1 ? C(x - 30, 62, 7, VM) : '') + (n == 'frio' && s.q == 2 ? C(x - 30, 62, 7, VD) : '');
    const b = ca(92, h, '#D7263D', 'calor') + ca(248, f, '#2457D6', 'frio') + T(170, 24, `${s.c} °C no termômetro`, { fs: 14 });
    const m = h && f ? 'Os <b>dois</b> disparam: gelado e ardendo ao mesmo tempo. Pimenta de geladeira é assim.' : h ? s.c >= 43 ? 'Está <b>quente de verdade</b>. Pode queimar.' : 'O termômetro não mudou, mas a capsaicina abriu o receptor do <b>calor</b>. O cérebro acredita nele.' : f ? s.c >= 26 ? 'A água está morna, mas o mentol abriu o receptor do <b>frio</b>.' : 'Está frio, e o receptor avisa.' : 'Nenhum dos dois dispara: temperatura <b>agradável</b>.';
    return { f: [340, 196, b], n: m };
  }, true);
};
BW.toque = function (el) {
  // menor distância (mm) em que se sentem duas pontas; valores aproximados para adultos
  const K = [['dedo', 3], ['lábio', 5], ['testa', 18], ['costas', 40], ['perna', 45]];
  cena(el, [{ id: 'q', r: 'Parte do corpo', op: K.map(x => x[0]) }, { id: 'd', r: 'distância', a: 1, b: 60, v: 10, u: 'mm' }], s => {
    const [n, l] = K[s.q], dois = s.d >= l, x = s.d * 2.2; let b = R(20, 96, 300, 26, '#FBD9BD', { r: 8, s: '#C27A4E', w: 2 }); for (let i = 170; i < 316; i += l * 2.2) b += C(i, 109, 3, RX) + (i > 170 ? C(340 - i, 109, 3, RX) : '');
    b += [-1, 1].map(k => Pa(`M${170 + k * x / 2} 94 V34`, 'none', CZ, 4) + C(170 + k * x / 2, 94, 3, NV)).join('') + Pa(`M${170 - x / 2} 34 Q170 10 ${170 + x / 2} 34`, 'none', CZ, 4) + T(170, 150, dois ? 'você sente duas pontas' : 'você sente uma ponta só', { fs: 15, c: dois ? VD : VM }) + T(20, 88, 'pele', { fs: 11, a: 'start', c: CZ });
    return { f: [340, 162, b], n: `No mapa do cérebro, ${({ dedo: 'o dedo ocupa muito espaço', 'lábio': 'o lábio ocupa muito espaço', testa: 'a testa ocupa pouco espaço', costas: 'as costas ocupam pouquíssimo espaço', perna: 'a perna ocupa pouquíssimo espaço' })[n]}. Limite aproximado: <b>${l} mm</b>. Os pontos roxos lembram a distância entre os receptores.` };
  });
};
BW.cruza = function (el) {
  // pessoa de costas: a esquerda dela é a nossa esquerda
  const M = ['Os fios cruzam: para o lado <b>direito</b> do corpo. É o que se vê em muitos derrames.', 'Os fios cruzam: para o lado <b>esquerdo</b> do corpo.', 'Param <b>as duas pernas</b>. Os braços saem mais acima e continuam bem.', 'Para só o <b>braço direito</b>, do mesmo lado da lesão. O nervo vem depois do cruzamento.'];
  cena(el, [{ id: 'q', r: 'Onde o caminho foi interrompido?', op: ['cérebro, lado esquerdo', 'cérebro, lado direito', 'medula, na barriga', 'nervo do braço direito'] }], s => {
    const q = s.q, be = q == 1, bd = q == 0 || q == 3, pe = q == 1 || q == 2, pd = q == 0 || q == 2, c = on => on ? '#C9CFDB' : '#FBE6D8', x = 170; let b = C(x, 34, 26, '#FBE6D8', NV, 2) + R(x - 30, 66, 60, 74, '#FBE6D8', { r: 14, s: NV, w: 2 }) + R(x - 54, 70, 19, 74, c(be), { r: 9, s: NV, w: 2 }) + R(x + 35, 70, 19, 74, c(bd), { r: 9, s: NV, w: 2 }) + R(x - 29, 136, 25, 86, c(pe), { r: 11, s: NV, w: 2 }) + R(x + 4, 136, 25, 86, c(pd), { r: 11, s: NV, w: 2 });
    const f = (k, cr) => Pa(`M${x + k * 11} 28 C${x + k * 9} 52 ${x - k * 4} 52 ${x - k * 4} 66 V130 L${x - k * 16} 146 V210 M${x - k * 4} 78 L${x - k * 44} 84 V136`, 'none', cr, 3); b += f(-1, VM) + f(1, AZ);
    const lx = [[x - 11, 28], [x + 11, 28], [x, 118], [x + 44, 100]][q]; b += Pa(`M${lx[0] - 8} ${lx[1] - 8} l16 16 m0 -16 l-16 16`, 'none', NV, 5) + T(60, 40, 'esquerda', { fs: 12, c: CZ }) + T(280, 40, 'direita', { fs: 12, c: CZ }) + T(60, 56, '(vista de costas)', { fs: 10, c: CZ });
    return { f: [340, 230, b], n: M[q] + ' Em cinza, a parte que perde força.' };
  });
};
BW.numeros = function (el) {
  let n = 4, cur = '', bl = 0, vis = false, melhor = 0, tm = null;
  el.innerHTML = '<p style="margin:6px 0 4px"><b>Como mostrar</b></p>' + chipsQ('bl', ['um a um', 'em blocos de três'], 0) + '<div class="fig" style="padding:26px 8px;text-align:center"><div id="nn" style="font:700 30px Poppins,sans-serif;min-height:42px;letter-spacing:2px"></div></div><div class="row" style="margin-top:10px"><button type="button" class="or" id="mo">Mostrar</button><input class="n" id="rp" inputmode="numeric" autocomplete="off" aria-label="números" style="width:150px"><button type="button" class="or" id="ok">OK</button></div><div class="nota" id="nt"></div>';
  const nota = t => $('nt').innerHTML = t + ` <br>Agora: ${n} algarismos. Melhor: ${melhor || '—'}.`; nota('Toque em Mostrar.');
  chipsOn('bl', v => { bl = v; });
  $('mo').onclick = () => { clearTimeout(tm); clearInterval(tm); cur = N_(n).map(() => rnd(0, 9)).join(''); $('rp').value = ''; vis = true; const G3 = bl ? cur.match(/.{1,3}/g) : cur.split(''); let i = 0; const ps = () => { if (i < G3.length) { $('nn').textContent = G3[i++]; } else { clearInterval(tm); $('nn').textContent = '?'; vis = false; } }; ps(); tm = setInterval(ps, bl ? 1500 : 700); nota('Decore…'); };
  $('ok').onclick = () => { if (!cur) return nota('Toque em Mostrar primeiro.'); if (vis) return nota('Espere acabar.'); const r = $('rp').value.replace(/\D/g, ''); if (!r) return nota('Digite os números na ordem.'); if (r == cur) { melhor = Math.max(melhor, n); n = Math.min(15, n + 1); $('nn').textContent = cur; cur = ''; nota('<b>Certo!</b> Vamos aumentar.'); } else { $('nn').textContent = cur; n = Math.max(3, n - 1); cur = ''; nota(`Não foi dessa vez. Você digitou ${r}. ${n < 7 ? '' : 'Pouca gente passa de sete soltos.'} Tente em blocos.`); } };
};
BW.noite = function (el) {
  // modelo: ciclos de 1 h 30; o sono profundo encolhe e o REM cresce a cada ciclo (minutos por ciclo)
  const PF = [45, 35, 20, 8, 0, 0, 0, 0], RM = [5, 12, 20, 28, 34, 36, 36, 36];
  cena(el, [{ id: 'd', r: 'dormir às', a: 20, b: 27, v: 22, st: .5, fmt: hora }, { id: 'a', r: 'acordar às', a: 4.5, b: 10, v: 7, st: .5, fmt: hora }], s => {
    const h = 24 - s.d + s.a, W = 260, k = W / 14, y = [20, 48, 76, 104], x = q => 74 + q * k; let b = ['acordado', 'sonho', 'leve', 'profundo'].map((n, i) => T(68, y[i] + 4, n, { fs: 11, a: 'end', c: [CZ, VM, AZ, NV][i] }) + Ln(74, y[i], 74 + W, y[i], '#E1E7F1', 1)).join(''), pr = 0, re = 0, P = [[x(0), y[0]]];
    const sg = (a, c, e) => { if (a >= h) return; c = Math.min(c, h); P.push([x(a), y[e]], [x(c), y[e]]); if (e == 1) { b += Ln(x(a), y[1], x(c), y[1], VM, 7); re += c - a; } if (e == 3) { b += Ln(x(a), y[3], x(c), y[3], NV, 7); pr += c - a; } };
    for (let i = 0; i * 1.5 < h; i++) { const t = i * 1.5, p = (PF[i] || 0) / 60, r = (RM[i] || 36) / 60, l = (1.5 - p - r); sg(t, t + l * .5, 2); if (p) sg(t + l * .5, t + l * .5 + p, 3); sg(t + l * .5 + p, t + 1.5 - r, 2); sg(t + 1.5 - r, t + 1.5, 1); }
    P.push([x(h), y[0]]); b += Pt(P, AZ, 2); for (let i = 0; i <= 14; i += 2) b += T(x(i), 126, `${(s.d + i) % 24 % 1 ? hora((s.d + i) % 24) : (s.d + i) % 24 + 'h'}`, { fs: 9.5, c: CZ });
    const mm = v => { const m = Math.round(v * 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + m % 60 + ' min' : ''}`; };
    return { f: [345, 134, b], n: `<b>${mm(h)} de sono</b>, ${Math.floor(h / 1.5)} ciclos completos. Sono profundo: ${mm(pr)}. Sonho: ${mm(re)}. ${h < 8 ? 'Abaixo das 8 a 10 horas recomendadas dos 13 aos 18 anos. O que mais se perde é o <b>sonho</b>.' : h <= 10 ? 'Dentro do recomendado dos 13 aos 18 anos.' : 'Mais do que a maioria precisa.'}` };
  });
};
BW.cafeina = function (el) {
  // xícara de 80 mg; metade some a cada 5 h
  cena(el, [{ id: 'x', r: 'xícaras', a: 1, b: 4, v: 1 }, { id: 'h', r: 'hora do café', a: 7, b: 21, v: 16, fmt: v => v + 'h' }], s => {
    const q = s.x * 80, f = t => t < s.h ? 0 : q * 2 ** (-(t - s.h) / 5), X = t => 44 + (t - 6) * 15.5, Y = v => 140 - v * .36, P = []; for (let t = s.h; t <= 24; t += .25) P.push([X(t), Y(f(t))]); let b = Ln(44, 140, 330, 140) + Ln(44, 20, 44, 140) + [80, 160, 240, 320].map(v => T(38, Y(v) + 4, v, { fs: 10, a: 'end', c: CZ }) + Ln(44, Y(v), 330, Y(v), '#E1E7F1', 1)).join('') + [6, 9, 12, 15, 18, 21, 24].map(t => T(X(t), 155, t + 'h', { fs: 10, c: CZ })).join('') + T(38, 14, 'mg', { fs: 10, a: 'end', c: CZ });
    b += R(X(22), 20, X(24) - X(22), 120, '#E4DCF5') + Ln(X(s.h), 140, X(s.h), Y(q), '#8A5A2B', 3) + Pt(P, '#8A5A2B', 3) + C(X(22), Y(f(22)), 5, LJ) + T(X(23), 32, 'cama', { fs: 11, c: RX });
    const r = Math.round(f(22)); return { f: [345, 162, b], n: `Às 22h ainda restam <b>${r} mg</b>, ${r >= 80 ? 'o mesmo que tomar uma xícara ou mais na hora de deitar' : r >= 40 ? 'como meia xícara na hora de deitar' : 'pouco'}. A cafeína tapa o receptor que avisa “estou cansado”. O cansaço continua lá.` };
  });
};
BW.receptores = function (el) {
  // modelo ilustrativo: receptores caem de 10 até 4 em 12 semanas de uso e voltam em cerca de 24 semanas sem usar
  cena(el, [{ id: 'u', r: 'semanas usando', a: 0, b: 12, v: 0 }, { id: 'p', r: 'semanas sem usar', a: 0, b: 24, v: 0 }], s => {
    const mn = 10 - s.u * .5, n = Math.round(mn + (10 - mn) * s.p / 24), dr = s.u > 0 && s.p == 0, na = n * 10; let b = Pa('M20 14 H190 V34 Q190 54 105 54 Q20 54 20 34z', '#DCE9FB', AZ, 2.5) + Pa('M20 160 V126 Q20 108 105 108 Q190 108 190 126 V160z', '#FDE9D3', LJ, 2.5) + N_(10).map(i => R(28 + i * 16, 101, 9, 12, i < n ? RX : '#E6E0F2', { r: 3 })).join('') + N_(dr ? 26 : 6).map(i => C(32 + (i * 47 + 9) % 148, 62 + (i * 13 + s.t * .15) % 34, 3.4, VM)).join('') + T(105, 146, `${n} receptores`, { fs: 13 });
    const br = (x, v, c, t, u) => R(x, 134 - v * .84, 40, v * .84, c, { r: 3 }) + T(x + 20, 128 - v * .84, Math.round(v), { fs: 12 }) + T(x + 20, 150, t, { fs: 11 }) + T(x + 20, 163, u, { fs: 9.5, c: CZ }); b += br(222, na, VD, 'música,', 'amigos') + br(284, dr ? Math.min(130, 130 * n / 10) : 0, VM, 'droga', 'efeito') + Ln(214, 134, 334, 134);
    return { f: [345, 170, b], n: s.u == 0 ? 'Cérebro sem a droga: as coisas boas do dia a dia dão o recado inteiro. Avance as semanas de uso.' : s.p == 0 ? `Excesso de recado: o cérebro <b>retira receptores</b>. O efeito da droga cai, e o prazer das coisas comuns cai para ${na}%.` : s.p < 24 ? `Sem usar, os receptores <b>voltam aos poucos</b>. As primeiras semanas são as mais difíceis. É quando a ajuda mais conta.` : 'Neste modelo, tudo voltou. Na vida real, o tempo varia, e a vontade pode reaparecer. <b>Tratamento funciona.</b>' };
  }, true);
};
BW.ondas = function (el) {
  const K = [['sono profundo', 2, 34, NV, 'Lentas e altas: milhões de neurônios disparam <b>juntos</b>.'], ['quase dormindo', 6, 22, RX, 'As ondas ficam mais lentas quando você apaga.'], ['calmo', 10, 18, AZ, 'Basta <b>fechar os olhos</b> e relaxar para elas aparecerem.'], ['atento', 20, 9, LJ, 'Rápidas e baixas: cada grupo de neurônios cuida de uma coisa.']];
  cena(el, [{ id: 'q', r: 'Estado', op: K.map(x => x[0]) }, { id: 'p', bt: 'Parar ou seguir', c: 'alt', on: s => { s.x = s.x == null ? s.t : null; } }], s => {
    const [n, f, a, c, m] = K[s.q], t = (s.x == null ? s.t : s.x) / 150, P = N_(301).map(i => { const u = i / 150 + t; return [30 + i, 70 - a * (Math.sin(2 * Math.PI * f * u) + .14 * Math.sin(2 * Math.PI * f * .37 * u))]; });
    return { f: [360, 146, R(30, 20, 300, 100, '#F7F9FD', { s: '#C9D3E6' }) + R(30, 20, 150, 100, '#FFF3E3') + Pt(P, c, 2.2) + T(105, 138, '1 segundo', { fs: 12, c: LJ }) + T(255, 138, 'mais 1 segundo', { fs: 12, c: CZ })], n: `<b>${n[0].toUpperCase() + n.slice(1)}:</b> cerca de ${f} ondas por segundo. ${m} Pare o traçado e conte na faixa laranja.` };
  }, true);
};
