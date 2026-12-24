// DidatiClick · História H12: simulações próprias (mapat, frete, colono, motivos, espiral, rachadura)
HW.mapat = function (el, p) {
  const nm = y => y < 0 ? -y + ' a.C.' : y + ' d.C.';
  cena(el, [{ id: 'y', r: 'Ano', a: p.ini, b: p.fim, v: p.v, st: p.st }], s => {
    const on = p.pts.filter(c => c[3] <= s.y), u = on.length ? on.reduce((a, b) => b[3] >= a[3] ? b : a) : null;
    return { f: [p.svg[0], p.svg[1], p.svg[2] + on.map(c => C(c[1], c[2], c == u ? 9 : 6.5, c == u ? LR : VM, '#fff', 1.6)).join('') + (u ? T(Math.min(p.svg[0] - 60, Math.max(60, u[1])), u[2] - 13, u[0], { fs: 13 }) : '') + R(p.svg[0] - 96, 6, 90, 24, '#fff', { r: 6 }) + T(p.svg[0] - 51, 23, nm(s.y), { fs: 14 })], n: !u ? p.vazio : `Última marca: <b>${u[0]}</b>, por volta de ${nm(u[3])} Já são <b>${on.length}</b> ${p.u}. ` + (on.length == p.pts.length ? p.cheio : '') };
  });
};
HW.frete = function (el) {
  const M = [['mar', 1, 110, '#2F6E9B'], ['rio', 5, 45, '#5FA3CF'], ['terra', 28, 25, '#B98A2E']];
  cena(el, [{ id: 'm', r: 'Caminho', op: M.map(m => m[0]), v: 2 }, { id: 'c', r: 'Carga', a: 1, b: 20, v: 5, u: ' t' }, { id: 'd', r: 'Distância', a: 100, b: 2000, v: 1000, st: 100, u: ' km' }], s => {
    const cs = M.map(m => m[1] * s.c * s.d / 1000), mx = 28 * s.c * s.d / 1000, dias = Math.ceil(s.d / M[s.m][2]);
    return { f: [360, 130, R(0, 0, 360, 130, '#F4F1E8') + M.map((m, i) => T(10, 34 + i * 38, m[0], { a: 'start', fs: 14 }) + R(58, 18 + i * 38, Math.max(4, cs[i] / mx * 220), 24, m[3], { r: 3, o: i == s.m ? 1 : .45 }) + T(64 + Math.max(4, cs[i] / mx * 220), 35 + i * 38, fmt(Math.round(cs[i] * 10) / 10), { a: 'start', fs: 13 })).join('')], n: `Por <b>${M[s.m][0]}</b>: ${fmt(Math.round(cs[s.m] * 10) / 10)} unidades de custo e uns <b>${dias}</b> dias. ` + (s.m == 2 ? 'Os bois comem parte do que carregam!' : s.m == 1 ? 'Rio abaixo é fácil; subir, nem tanto.' : 'Barato e rápido, se não houver tempestade nem pirata.') + ' <span class="muted">Proporção 1, 5 e 28 estimada por historiadores a partir de uma lista de preços do ano 301. Velocidades aproximadas.</span>' };
  });
};
HW.colono = function (el) {
  cena(el, [{ id: 'c', r: 'Colheita', a: 40, b: 200, v: 120, st: 10, u: ' sacos' }, { id: 'r', r: 'Renda ao dono', a: 10, b: 50, v: 33, u: '%' }, { id: 'i', r: 'Imposto', a: 5, b: 30, v: 10, u: '%' }], s => {
    const dn = Math.round(s.c * s.r / 100), im = Math.round(s.c * s.i / 100), sm = 20, so = s.c - dn - im - sm, P = [[dn, '#7A4BB5', 'dono'], [im, VM, 'imposto'], [Math.min(sm, Math.max(0, s.c - dn - im)), '#8A6414', 'semente'], [Math.max(0, so), VD, 'família']]; let k = 0, g = R(0, 0, 360, 150, '#F2F0DC'); P.forEach(q => { for (let j = 0; j < Math.round(q[0] / 2); j++, k++) g += R(12 + k % 20 * 17, 12 + Math.floor(k / 20) * 21, 13, 16, q[1], { r: 4 }); });
    return { f: [360, 150, g + P.map((q, i) => R(14 + i * 86, 130, 10, 10, q[1]) + T(28 + i * 86, 139, q[2], { a: 'start', fs: 12 })).join('')], n: `Sobram <b>${so}</b> sacos. ` + (so >= 48 ? 'A família de cinco come o ano todo.' : so > 0 ? `Falta comida para o ano (são precisos uns 48). É hora de pedir emprestado ao dono. E ele não esquece.` : 'Não sobra nem semente. Dívida, e a dívida prende à terra.') + ' <span class="muted">Cada desenho vale 2 sacos. Números de exemplo.</span>' };
  });
};
HW.motivos = function (el) {
  const Q = [['terremotos', 0, 'Natureza. Houve, mas o Oriente tremeu mais e durou mais.'], ['guerra demais', 1, 'Poder. Está na lista… junto com o seu contrário, paz demais!'], ['malária', 0, 'Natureza e saúde. Ainda é estudada.'], ['impostos altos', 2, 'Economia. Queixa muito repetida nas fontes.'], ['cansaço de viver', 3, 'Costumes. Como medir isso?'], ['falta de soldados', 1, 'Poder. Ligada a dinheiro e epidemias.'], ['comida requintada', 3, 'Costumes. Diz mais sobre quem critica que sobre Roma.'], ['falta de ouro e prata', 2, 'Economia. A moeda perdeu prata, isso se mede.'], ['chumbo na água', 0, 'Saúde. Havia, mas não explica sozinho.'], ['excesso de liberdade', 1, 'Poder. E tirania também está na lista.']], K = ['natureza e saúde', 'poder e guerra', 'economia', 'costumes']; let L = shuffle(Q), k = 0, ac = 0;
  const go = () => {
    if (k >= 6) { el.innerHTML = `<div class="msg ok"><b>${ac} de 6.</b> A lista tem 210 itens, muitos opostos. Uma causa que serve para tudo não explica nada: é preciso mostrar provas e ligar uma coisa à outra.</div><div class="row" style="margin-top:10px"><button type="button" class="or" id="rn">Mais seis</button></div>`; $('rn').onclick = () => { L = shuffle(Q); k = 0; ac = 0; go(); }; return; }
    let sel = -1, ft = 0; el.innerHTML = `<p style="text-align:right"><b>Carta ${k + 1} de 6 · Acertos: ${ac}</b></p><div class="fig" id="fg"></div>` + chipsQ('mk', K, -1) + '<div class="row" style="margin-top:10px"><button type="button" class="or" id="ok2">OK</button><button type="button" class="alt hide" id="px">Próxima</button></div><div id="dm"></div>';
    $('fg').innerHTML = SVG(360, 110, R(0, 0, 360, 110, '#F4F1E8') + R(40, 14, 280, 82, '#fff', { s: NV, r: 10 }) + T(180, 48, 'Roma caiu por causa de…', { fs: 13 }) + T(180, 76, L[k][0], { fs: 21, c: VM })); chipsOn('mk', v => sel = v);
    $('ok2').onclick = () => { if (ft) return; if (sel < 0) return msg('dm', 'Escolha antes do OK.', 'info'); ft = 1; const c = sel == L[k][1]; if (c) ac++; msg('dm', (c ? 'Certo! ' : `É ${K[L[k][1]]}. `) + L[k][2], c ? 'ok' : 'bad'); $('px').classList.remove('hide'); }; $('px').onclick = () => { k++; go(); };
  }; go();
};
HW.espiral = function (el) {
  cena(el, [{ id: 'e', r: 'Epidemia', a: 0, b: 10, v: 2 }, { id: 'g', r: 'Guerra civil', a: 0, b: 10, v: 2 }, { id: 'p', r: 'Pressão na fronteira', a: 0, b: 10, v: 3 }], s => {
    let ca = 100, im = 100, so = 100; const H = [[], [], []]; for (let t = 0; t <= 20; t++) { H[0].push(ca); H[1].push(im); H[2].push(so); const saque = Math.max(0, s.p * 10 - so) * .06; ca = Math.max(5, Math.min(110, ca + 1.6 - s.e * .45 - saque - s.g * .12)); im += (ca - im) * .5 - s.g * .5; im = Math.max(3, im); so += (im - so) * .45 - s.g * .3; so = Math.max(3, so); }
    const K = [VD, OURO2, VM], N = ['campo', 'imposto', 'soldados'], X = t => 26 + t * 15.6, Y = v => 140 - v * 1.1;
    return { f: [360, 176, R(0, 0, 360, 176, '#FBFAF6') + Ln(26, 140, 340, 140, NV, 1.4) + H.map((h, i) => `<path d="M${h.map((v, t) => X(t).toFixed(1) + ' ' + Y(v).toFixed(1)).join('L')}" fill="none" stroke="${K[i]}" stroke-width="3"/>`).join('') + T(183, 154, 'cem anos', { fs: 11 }) + N.map((n, i) => R(50 + i * 100, 162, 10, 10, K[i]) + T(64 + i * 100, 171, n, { a: 'start', fs: 12 })).join('')], n: `Em cem anos: campo ${Math.round(ca)}, imposto ${Math.round(im)}, soldados <b>${Math.round(so)}</b>. ` + (so > 80 ? 'O império aguenta.' : so > 45 ? 'Enfraquece, mas dá para negociar.' : 'Um problema alimenta o outro: menos campo, menos imposto, menos defesa, mais saque.') + ' <span class="muted">Modelo inventado, só para mostrar como as causas se ligam.</span>' };
  });
};
const OURO2 = '#D9A441';
HW.rachadura = function (el) {
  cena(el, [{ id: 'k', r: 'Concreto', op: ['romano', 'sem cal sobrando'], v: 0 }, { id: 'w', r: 'Semanas com água', a: 0, b: 6, v: 0 }], s => {
    const w = s.k ? 9 + s.w * 1.3 : Math.max(0, 9 - s.w * 2.25); let g = R(0, 0, 360, 170, s.k ? '#B9BDC3' : '#B8AB98'); [[30, 40], [80, 120], [120, 30], [60, 80], [250, 40], [300, 100], [230, 130], [330, 50], [270, 85], [110, 140]].forEach(([x, y], i) => { g += R(x - 8, y - 6, 18, 13, i % 2 ? '#8A6F5A' : '#6F6A66', { r: 4 }); }); if (!s.k) [[150, 50], [216, 70], [146, 104], [214, 118], [50, 60], [310, 70], [160, 145]].forEach(([x, y]) => { g += C(x, y, 6, '#fff', '#D8D2C6', 1.4); });
    const P = [[180, 0], [170, 34], [190, 68], [176, 104], [188, 136], [180, 170]]; if (w > 0) g += `<path d="M${P.map(q => (q[0] - w / 2) + ' ' + q[1]).join('L')}L${P.slice().reverse().map(q => (q[0] + w / 2) + ' ' + q[1]).join('L')}Z" fill="${s.w ? '#5FA3CF' : '#2B2B33'}"/>`; if (!s.k && s.w) g += `<path d="M${P.map(q => q.join(' ')).join('L')}" fill="none" stroke="#fff" stroke-width="${w > 0 ? 2 : 4}" opacity=".8"/>`;
    return { f: [360, 170, g], n: s.k ? (s.w ? 'A água entra, carrega material e <b>alarga</b> a fenda. É preciso consertar.' : 'Rachou. E agora, o que a água fará?') : (s.w >= 4 ? 'A cal dissolvida virou cristal e <b>fechou</b> a fenda.' : s.w ? 'A água dissolve a cal branca, que se deposita nas paredes da fenda.' : 'Rachou. Os pontos brancos são cal que não se dissolveu na mistura.') + ' <span class="muted">Tempo e largura ilustrativos.</span>' };
  });
};
