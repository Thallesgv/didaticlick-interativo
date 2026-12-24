// DidatiClick · História H09: simulações próprias (gps, terra, agua, tupi, casar, casa, amostra, praga)
HW.gps = function (el) {
  cena(el, [{ id: 'n', r: 'Pontos marcados', a: 3, b: 40, v: 4 }], s => {
    const cx = 180, cy = 105, rx = 130, ry = 82, P = Array.from({ length: s.n }, (_, i) => [cx + rx * Math.cos(i * 2 * Math.PI / s.n - 1.2), cy + ry * Math.sin(i * 2 * Math.PI / s.n - 1.2)]), f = s.n / (2 * Math.PI) * Math.sin(2 * Math.PI / s.n), ha = 45 * f;
    return { f: [360, 210, R(0, 0, 360, 210, '#A9CFA0') + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#DCC79A" stroke="#6B4A2A" stroke-width="6"/>` + `<polygon points="${P.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${AZ}" fill-opacity=".22" stroke="${AZ}" stroke-width="2.4"/>` + P.map(q => C(q[0], q[1], 5, LR, '#fff', 1.4)).join('')], n: `Com <b>${s.n}</b> pontos, a área medida é <b>${ha.toFixed(1).replace('.', ',')} ha</b>. A real tem 45. Erro: <b>${((1 - f) * 100).toFixed(1).replace('.', ',')}%</b>. ` + (s.n < 8 ? 'Faltam pedaços da curva.' : s.n < 16 ? 'Já dá uma boa ideia.' : 'Mais pontos quase não mudam nada.') };
  });
};
HW.terra = function (el) {
  cena(el, [{ id: 'r', r: 'Restos de peixe e mandioca', a: 0, b: 10, v: 0 }, { id: 'k', r: 'Carvão e cinza', a: 0, b: 10, v: 0 }, { id: 'y', r: 'Anos', a: 0, b: 300, v: 100, st: 10 }], s => {
    const q = 1 - Math.exp(-s.y / 90), esc = q * (s.k * .75 + s.r * .25) / 10, nut = q * (s.r / 10) * (.35 + .65 * s.k / 10), fert = 1 + 1.4 * nut, m = (a, b) => Math.round(a + (b - a) * esc), cor = `rgb(${m(214, 44)},${m(140, 34)},${m(80, 26)})`, h = 12 + 78 * q * (s.k + s.r) / 20, a = 14 + 30 * nut;
    let g = R(0, 0, 360, 200, '#DDEEF9') + R(0, 70, 360, 130, '#DE934E') + R(0, 70, 360, h, cor); for (let i = 0; i < 7; i++) { const x = 40 + i * 47; g += `<path d="M${x} 70 v-${a} M${x} ${70 - a} q-10 -5 -14 5 M${x} ${70 - a} q10 -5 14 5" stroke="${VD}" stroke-width="3" fill="none"/>`; } for (let i = 0; i < s.k * 3; i++) g += C(20 + (i * 53) % 330, 76 + (i * 29) % Math.max(4, h - 8), 2, '#000');
    return { f: [360, 200, g], n: `A roça rende <b>${fert.toFixed(1).replace('.', ',')}</b> vezes o solo comum. ` + (!s.r && !s.k ? 'Sem nada, o chão continua laranja e pobre.' : s.r && !s.k ? 'Só restos: a chuva leva quase tudo.' : !s.r ? 'Só carvão: escuro, mas sem alimento.' : 'O carvão segura o alimento que os restos trazem.') + ' <span class="muted">Modelo simplificado nosso.</span>' };
  });
};
HW.agua = function (el) {
  const M = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], N = [1.2, 2.2, 2.9, 3, 2.4, 1.5, .8, .3, 0, 0, 0, .4];
  cena(el, [{ id: 'm', r: 'Mês', a: 1, b: 12, v: 3 }, { id: 't', r: 'Altura do teso', a: 0, b: 8, v: 1, u: 'm' }, { id: 'l', r: 'Fundura do lago', a: 0, b: 4, v: 0, u: 'm' }], s => {
    const n = N[s.m - 1], seco = s.t > n, peixe = n > .5 ? 'peixe por todo lado' : s.l >= 2 ? 'peixe guardado no lago' : 'quase sem peixe', y = 140 - n * 12, yt = 140 - s.t * 12;
    const lago = s.l ? `<path d="M236 140 Q250 ${140 + s.l * 13} 282 ${140 + s.l * 13} Q314 ${140 + s.l * 13} 328 140Z" fill="#6FB2DA" stroke="${AZ}"/>` : '';
    return { f: [360, 200, R(0, 0, 360, 200, '#DDEEF9') + R(0, 140, 360, 60, '#C49A5E') + lago + (n ? R(0, y, 360, 140 - y, '#6FB2DA') : '') + `<path d="M30 140 Q60 ${yt} 84 ${yt} H156 Q180 ${yt} 210 140Z" fill="#B4844A" stroke="#6B4A2A" stroke-width="2"/><path d="M104 ${yt} v-14 h32 v14z M96 ${yt - 13} l24 -20 l24 20z" fill="#D9B96A" stroke="${NV}" stroke-width="1.6"/>` + (seco ? '' : R(30, y, 190, Math.min(140, yt + 2) - y, 'rgba(111,178,218,.55)')) + (n > .5 || s.l >= 2 ? [250, 280, 306].map((x, i) => `<path d="M${x} ${n > .5 ? y + 12 + i * 4 : 152 + i * 5} q8 -7 16 0 q-8 7 -16 0 l-6 -4 v8z" fill="${NV}"/>`).join('') : '')], n: `<b>${M[s.m - 1]}</b>: a casa está <b>${seco ? 'no seco' : 'alagada'}</b>, com <b>${peixe}</b>. ` + (s.t && !s.l ? 'De onde sairá a terra do teso? De um lago cavado ao lado!' : s.t >= 4 && s.l >= 2 ? 'A mesma terra resolveu os dois problemas.' : '') + ' <span class="muted">Alturas da água aproximadas.</span>' };
  });
};
HW.tupi = function (el, p) {
  cena(el, [{ id: 'y', r: 'Ano', a: -3000, b: 1500, v: -3000, st: 100 }], s => {
    const on = p.pts.filter(q => q[2] <= s.y), u = on.reduce((a, b) => b[2] >= a[2] ? b : a);
    return { f: [p.svg[0], p.svg[1], p.svg[2] + on.map(q => C(q[0], q[1], Math.min(46, 9 + (s.y - q[2]) / 30), 'rgba(249,115,22,.28)')).join('') + on.map(q => C(q[0], q[1], 5, q == u ? VM : LR, '#fff', 1.4)).join('') + T(p.svg[0] - 14, 24, s.y < 0 ? -s.y + ' a.C.' : s.y || 'ano 1', { a: 'end', fs: 18 })], n: `Chegada mais recente no mapa: <b>${u[3]}</b>. ` + (s.y >= 1500 ? 'Em 1500, línguas tupi eram faladas em boa parte do litoral. No interior havia muitos outros povos.' : '') + ' <span class="muted">Datas aproximadas e discutidas entre os estudiosos.</span>' };
  });
};
HW.casar = function (el) {
  const N = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']; let S = [];
  el.innerHTML = '<div class="fig" id="fg"></div><div class="nota" id="nt"></div>';
  const go = () => {
    let g = R(0, 0, 360, 300, '#CFE0AE') + C(180, 150, 132, '#EBDDB8', '#8A6414') + Ln(48, 150, 312, 150, NV, 2, '7 5') + R(150, 130, 60, 40, '#B98F4E', { s: NV });
    N.forEach((n, i) => { const a = Math.PI + (i + .5) * Math.PI / 4, x = 180 + 108 * Math.cos(a), y = 150 + 108 * Math.sin(a); g += `<g data-i="${i}" style="cursor:pointer">${R(x - 23, y - 20, 46, 40, S.includes(i) ? LR : i < 4 ? VM : AZ, { s: NV, r: 6 })}${T(x, y + 7, n, { fs: 19, c: '#fff' })}</g>`; });
    $('fg').innerHTML = SVG(360, 300, g); document.querySelectorAll('#fg [data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (S.length == 2) S = []; if (!S.includes(i)) S.push(i); go(); });
    $('nt').innerHTML = S.length < 2 ? (S.length ? `Casa <b>${N[S[0]]}</b>. Toque em outra.` : 'Toque em duas casas da roda.') : (S[0] < 4) != (S[1] < 4) ? `<b>${N[S[0]]}</b> e <b>${N[S[1]]}</b>: <b>pode</b>. São de metades diferentes. Os filhos serão do clã da mãe, e o marido irá morar na casa dela.` : `<b>${N[S[0]]}</b> e <b>${N[S[1]]}</b>: <b>não pode</b>. São da mesma metade, como se fossem irmãos.`;
  }; go();
};
HW.casa = function (el) {
  cena(el, [{ id: 'f', r: 'Fundura da casa', a: 0, b: 5, v: 0, u: 'm' }, { id: 'n', r: 'Frio lá fora', a: -8, b: 12, v: -3, u: '°C' }, { id: 'g', r: 'Fogo', op: ['apagado', 'aceso'], v: 0 }], s => {
    const k = Math.exp(-s.f / 1.6), t = 15 + (s.n - 15) * (.25 + .7 * k) + (s.g ? 6 + s.f * .6 : 0), d = 70 + s.f * 20;
    return { f: [360, 200, R(0, 0, 360, 200, '#1D2B4F') + R(0, 70, 360, 130, '#A9713F') + R(0, 66, 360, 6, s.n <= 0 ? '#F4F7FB' : '#7FB06A') + `<path d="M92 71 H268 L250 ${d + 8} H110Z" fill="#E9D8AE" stroke="${NV}" stroke-width="2"/><path d="M72 72 Q180 ${8} 288 72Z" fill="#B98F4E" stroke="${NV}" stroke-width="2"/>` + (s.g ? `<path d="M168 ${d + 6} q-6 -18 12 -30 q16 14 10 30z" fill="${LR}"/>` : '') + C(218, d - 10, 6, '#8A4B1E') + R(211, d - 4, 14, 12, VM, { r: 3 }) + T(40, 40, s.n + ' °C', { c: '#fff', fs: 16 })], n: `Dentro: uns <b>${Math.round(t)} °C</b>. ` + (s.f == 0 ? 'O vento passa e leva o calor.' : s.f < 3 ? 'A terra em volta corta o vento e guarda calor.' : 'Lá embaixo, a noite quase não chega. Mas dá mais trabalho cavar, e a fumaça precisa sair.') + ' <span class="muted">Valores do nosso modelo.</span>' };
  });
};
HW.amostra = function (el) {
  const W = 30, H = 18; let O = [], V = [];
  const novo = () => { O = []; while (O.length < 60) { const x = Math.floor(W * Math.random() ** 1.7), y = rnd(0, H - 1); if (!O.some(o => o[0] == x && o[1] == y)) O.push([x, y]); } V = []; }; novo();
  el.innerHTML = '<div class="fig" id="fg"></div><div class="nota" id="nt"></div><div class="row" style="margin-top:8px"><button type="button" class="or" id="v1">Voar 10 vezes</button><button type="button" class="alt" id="vt">Ver tudo</button><button type="button" class="alt" id="rz">Outra floresta</button></div>'; let tudo = false;
  const go = () => { const a = V.filter(v => O.some(o => o[0] == v[0] && o[1] == v[1])).length, est = V.length ? Math.round(a / V.length * W * H) : 0;
    $('fg').innerHTML = SVG(360, 216, R(0, 0, 360, 216, '#3E8E5A') + V.map(v => R(v[0] * 12, v[1] * 12, 11, 11, '#DCC79A')).join('') + O.filter(o => tudo || V.some(v => o[0] == v[0] && o[1] == v[1])).map(o => `<circle cx="${o[0] * 12 + 5.5}" cy="${o[1] * 12 + 5.5}" r="3.8" fill="none" stroke="${VM}" stroke-width="2.4"/>`).join(''));
    $('nt').innerHTML = V.length ? `Você viu <b>${V.length}</b> de ${W * H} quadrados e achou <b>${a}</b>. Estimativa: <b>${est}</b> obras. ` + (tudo ? 'Na verdade, são <b>60</b>, e há mais delas de um lado. ' : '') + (V.length < 40 ? 'Com pouca amostra, o número pula muito.' : 'Com mais voos, a estimativa fica firme.') : 'A floresta esconde obras. Voe e tente adivinhar quantas.'; };
  $('v1').onclick = () => { for (let i = 0; i < 10 && V.length < W * H; i++) { let v; do v = [rnd(0, W - 1), rnd(0, H - 1)]; while (V.some(q => q[0] == v[0] && q[1] == v[1])); V.push(v); } go(); };
  $('vt').onclick = () => { tudo = !tudo; go(); }; $('rz').onclick = () => { tudo = false; novo(); go(); }; go();
};
HW.praga = function (el) {
  const K = ['#2E7D4F', '#8AB34A', '#C9A227', '#7A4BB5', '#DC7A2B', '#2457D6', '#B4693C', '#1F9E9E', '#D94F7A', '#5B6B8C']; let P = 0;
  cena(el, [{ id: 'k', r: 'Tipos de mandioca', a: 1, b: 10, v: 1 }, { id: 'p', r: 'A praga', op: ['ainda não chegou', 'ataca um tipo'], v: 0 }], s => {
    let g = R(0, 0, 360, 190, '#D9A66C'), m = 0; for (let i = 0; i < 60; i++) { const x = 24 + (i % 12) * 28.5, y = 26 + Math.floor(i / 12) * 34, t = (i * 7 + Math.floor(i / 12) * 3) % s.k, x_ = s.p && t == P; m += x_; g += x_ ? `<path d="M${x - 7} ${y - 7} l14 14 M${x + 7} ${y - 7} l-14 14" stroke="#5B4632" stroke-width="3"/>` : C(x, y, 9, K[t]) + Ln(x, y + 9, x, y + 15, '#5B4632', 3); }
    return { f: [360, 190, g], n: s.p ? `Morreram <b>${m}</b> de 60 pés: <b>${Math.round(m / .6)}%</b>. ` + (s.k == 1 ? 'Tudo igual, tudo perdido.' : s.k < 4 ? 'Sobrou uma parte.' : 'A aldeia come o ano inteiro e tem mudas para replantar.') : `Roça com <b>${s.k}</b> ${s.k > 1 ? 'tipos' : 'tipo'}. Agora solte a praga.` };
  });
};
