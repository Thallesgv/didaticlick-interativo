// DidatiClick · História H10: simulações próprias (kober, colonias, ostracismo, clero, cem, esparta, prata, pinte, palavras)
HW.kober = function (el) {
  const S = { ka: 'M10 26 h20 M20 14 v24', zi: 'M12 14 l16 24 M28 14 l-16 24', ru: 'M12 38 v-20 q8 -10 16 0 v20', tu: 'M12 16 h16 v20 h-16z', po: 'M20 14 v24 M12 20 q8 10 16 0', na: 'M12 36 q8 -30 16 0', da: 'M20 12 l10 26 h-20z' };
  const F = [['ka', 'zi', 'na'], ['ka', 'zi', 'da'], ['ka', 'ru'], ['tu', 'po', 'na'], ['tu', 'po', 'da'], ['tu', 'ru']];
  const E = [['Estas são seis palavras de uma escrita desconhecida, em dois grupos de três. O que cada grupo tem em comum?', ['o começo', 'o fim', 'nada'], 0, 'Cada grupo começa sempre igual: é a mesma palavra, em formas diferentes.'],
    ['E o que os dois grupos têm em comum, linha a linha?', ['o começo', 'o fim', 'o tamanho'], 1, 'Os mesmos finais voltam nas duas palavras. É uma língua que muda o fim, como menino, menina.'],
    ['Já podemos dizer que língua é essa?', ['sim, é grego', 'sim, é latim', 'ainda não'], 2, 'Exato. Sabemos como ela funciona, mas não qual é. Foi até aqui que Kober quis ir. Ventris partiu daí.']]; let k = 0;
  const go = () => {
    if (k >= E.length) { el.innerHTML = '<div class="msg ok"><b>Você pensou como Kober.</b> Os trios que ela achou são chamados até hoje de “trigêmeos de Kober”. Os sinais aqui foram inventados por nós.</div><div class="row" style="margin-top:10px"><button type="button" class="or" id="rn">De novo</button></div>'; $('rn').onclick = () => { k = 0; go(); }; return; }
    const e = E[k]; let sel = -1; el.innerHTML = '<div class="fig" id="fg"></div><p>' + e[0] + '</p>' + chipsQ('kc', e[1], -1) + '<div class="row" style="margin-top:10px"><button type="button" class="or" id="ok2">OK</button><button type="button" class="alt hide" id="px">Continuar</button></div><div id="dm"></div>';
    $('fg').innerHTML = SVG(360, 190, R(0, 0, 360, 190, '#FBF3DF') + F.map((w, i) => { const x0 = i < 3 ? 16 : 196, y = 10 + (i % 3) * 58; return R(x0 - 6, y, 158, 50, '#fff', { s: '#C9A86A', r: 6 }) + w.map((s, j) => `<g transform="translate(${x0 + j * 48} ${y})"><path d="${S[s]}" fill="none" stroke="${NV}" stroke-width="3.4"/></g>`).join(''); }).join(''));
    chipsOn('kc', v => sel = v); $('ok2').onclick = () => { if (sel < 0) return msg('dm', 'Escolha antes do OK.', 'info'); if (sel == e[2]) { msg('dm', 'Certo! ' + e[3], 'ok'); $('px').classList.remove('hide'); } else msg('dm', 'Compare sinal por sinal, da esquerda para a direita.', 'bad'); }; $('px').onclick = () => { k++; go(); };
  }; go();
};
HW.colonias = function (el, p) {
  cena(el, [{ id: 'y', r: 'Ano (a.C.)', a: -800, b: -500, v: -780, st: 10 }], s => {
    const on = p.cols.filter(c => c[3] <= s.y), u = on.length ? on.reduce((a, b) => b[3] >= a[3] ? b : a) : null;
    return { f: [p.svg[0], p.svg[1], p.svg[2] + on.map(c => Ln(p.g[0], p.g[1], c[1], c[2], LR, 1.6, '4 4')).join('') + on.map(c => C(c[1], c[2], c == u ? 6.5 : 4.5, c == u ? VM : AZ, '#fff', 1.4)).join('') + C(p.g[0], p.g[1], 7, NV, '#fff', 2) + T(p.svg[0] - 10, 22, -s.y + ' a.C.', { a: 'end', fs: 16 })], n: u ? `Última do mapa: <b>${u[0]}</b>, por volta de ${-u[3]} a.C. São <b>${on.length}</b> das nove mostradas aqui; no total foram centenas.` + (u[0].startsWith('Massália') || s.y >= -575 ? ' Marselha ainda é uma grande cidade francesa.' : '') : 'As colônias ainda não começaram.' };
  });
};
HW.ostracismo = function (el) {
  cena(el, [{ id: 'n', r: 'Vieram votar', a: 3000, b: 10000, v: 5000, st: 200 }, { id: 't', r: 'Votos em Temístocles', a: 0, b: 100, v: 45, u: '%' }, { id: 'c', r: 'Votos em Címon', a: 0, b: 100, v: 30, u: '%' }], s => {
    const t = Math.round(s.n * s.t / 100), c = Math.round(s.n * Math.min(s.c, 100 - s.t) / 100), o = s.n - t - c, M = Math.max(t, c, 1), b = (y, l, v, cor) => T(8, y + 17, l, { a: 'start', fs: 13 }) + R(116, y, Math.max(2, v / s.n * 170), 24, cor, { r: 3 }) + T(122 + v / s.n * 170, y + 17, fmt(v), { a: 'start', fs: 13 }), ok = s.n >= 6000;
    return { f: [360, 130, R(0, 0, 360, 130, '#FBF3DF') + b(14, 'Temístocles', t, LR) + b(50, 'Címon', c, AZ) + b(86, 'outros', o, '#9AA3AE')], n: (ok ? t == c ? 'Empate no alto: seria preciso saber contar cada caco!' : `Passou de 6 000. Sai <b>${t > c ? 'Temístocles' : 'Címon'}</b>, por dez anos. Seus bens ficam guardados, e ele pode voltar.` : `Só ${fmt(s.n)} votos: faltaram ${fmt(6000 - s.n)}. <b>Ninguém sai.</b>`) + ' Contam que um camponês pediu a Aristides, sem reconhecê-lo, que escrevesse “Aristides” no caco: estava cansado de ouvi-lo ser chamado de “o Justo”.' };
  });
};
HW.clero = function (el) {
  let L = [], modo = '';
  el.innerHTML = '<div class="fig" id="fg"></div><div class="row" style="margin-top:8px"><button type="button" class="or" id="so">Sortear 10</button><button type="button" class="alt" id="el">Eleger 10</button></div><div class="nota" id="nt"></div>';
  const P = Array.from({ length: 100 }, (_, i) => i < 10 ? 2 : i < 40 ? 1 : 0), N = ['pobres', 'de renda média', 'ricos'], K = ['#B4693C', '#D9A441', '#7A4BB5'];
  const go = () => { const ct = [0, 1, 2].map(k => L.filter(i => P[i] == k).length);
    $('fg').innerHTML = SVG(360, 200, R(0, 0, 360, 200, MARMORE) + P.map((k, i) => { const x = 20 + i % 20 * 17, y = 18 + Math.floor(i / 20) * 36; return R(x - 6, y - 9, 13, 26, K[k], { r: 2 }) + (L.includes(i) ? `<rect x="${x - 8}" y="${y - 11}" width="17" height="30" fill="none" stroke="${VD}" stroke-width="3.4" rx="3"/>` : ''); }).join('') + [0, 1, 2].map(k => R(20 + k * 112, 184, 10, 10, K[k]) + T(35 + k * 112, 193, N[k], { a: 'start', fs: 11 })).join(''));
    $('nt').innerHTML = L.length ? `${modo}: <b>${ct[0]}</b> pobres, <b>${ct[1]}</b> de renda média e <b>${ct[2]}</b> ricos. ` + (modo == 'Sorteio' ? 'Sorteie várias vezes: em média, parece com a cidade.' : 'No nosso modelo, o rico é dez vezes mais conhecido que o pobre. Repita e compare.') : 'São cem cidadãos: 60 pobres, 30 de renda média, 10 ricos. Escolha dez deles.'; };
  $('so').onclick = () => { modo = 'Sorteio'; L = shuffle(P.map((_, i) => i)).slice(0, 10); go(); };
  $('el').onclick = () => { modo = 'Eleição'; const w = P.map(k => [1, 3, 10][k]); L = []; while (L.length < 10) { let r = Math.random() * w.reduce((a, b, i) => a + (L.includes(i) ? 0 : b), 0), i = 0; for (; i < 100; i++) { if (L.includes(i)) continue; r -= w[i]; if (r <= 0) break; } L.push(Math.min(i, 99)); } go(); }; go();
};
const MARMORE = '#F4EFE4';
HW.cem = function (el) {
  const G = [['cidadãos homens', 15, '#2457D6'], ['mulheres e crianças de famílias cidadãs', 40, '#7FA3E8'], ['metecos e famílias', 12, '#D9A441'], ['escravizados', 33, '#8A5A3C']], R0 = [['Atenas, 430 a.C.', [1, 0, 0, 0]], ['e as mulheres?', [1, 1, 0, 0]], ['e os metecos?', [1, 1, 1, 0]], ['todos os adultos', [1, 1, 1, 1]]];
  cena(el, [{ id: 'q', r: 'Quem pode votar', op: R0.map(r => r[0]), v: 0 }], s => {
    const A = [1, .45, .6, .8], v = R0[s.q][1], Q = []; G.forEach((g, k) => { const ad = Math.round(g[1] * A[k]); for (let i = 0; i < g[1]; i++) Q.push([k, v[k] && i < ad]); }); const n = Q.filter(q => q[1]).length;
    return { f: [360, 232, R(0, 0, 360, 232, '#FBFAF6') + Q.map((q, i) => { const x = 18 + i % 20 * 17, y = 18 + Math.floor(i / 20) * 32; return `<g opacity="${q[1] ? 1 : .28}">${C(x, y - 6, 4.4, G[q[0]][2])}${R(x - 4.6, y - 1, 9.2, 16, G[q[0]][2], { r: 3 })}</g>`; }).join('') + G.map((g, i) => R(12, 174 + i * 14, 9, 9, g[2]) + T(26, 182 + i * 14, g[0], { a: 'start', fs: 10.5 })).join('')], n: `Votam <b>${n}</b> em cada 100. ` + ['A democracia de Atenas era isto.', 'Só na França de 1944, no Brasil de 1932 e em datas assim as mulheres entraram.', 'Quem trabalha e luta pela cidade agora decide.', 'Faltam só as crianças. Nenhum grego votou assim.'][s.q] + ' <span class="muted">Divisão aproximada: as estimativas variam bastante.</span>' };
  });
};
HW.esparta = function (el) {
  const A = [[-480, 8000], [-418, 3500], [-394, 2500], [-371, 1500]];
  cena(el, [{ id: 'y', r: 'Ano (a.C.)', a: -480, b: -371, v: -480 }], s => {
    let i = 0; while (i < 2 && s.y > A[i + 1][0]) i++; const [a, b] = [A[i], A[i + 1]], n = Math.round((a[1] + (b[1] - a[1]) * (s.y - a[0]) / (b[0] - a[0])) / 100) * 100, q = Math.round(n / 100); let g = R(0, 0, 360, 150, '#F6E7CF'); for (let k = 0; k < 80; k++) { const x = 18 + k % 20 * 17, y = 28 + Math.floor(k / 20) * 32; g += k < q ? C(x, y, 7.4, VM, NV, 1.2) + T(x, y + 4, 'Λ', { fs: 10, c: '#fff' }) : C(x, y, 7.4, 'none', '#D8C7A6', 1.2); }
    return { f: [360, 150, g], n: `Em ${-s.y} a.C., uns <b>${fmt(n)}</b> esparciatas. Cada escudo vale 100. ` + (s.y < -430 ? 'Um terremoto, em 464 a.C., e as guerras já pesam.' : s.y < -380 ? 'Quem não paga a refeição comum sai da lista de cidadãos. A terra fica com poucos.' : 'Em Leuctra, 371 a.C., Tebas vence. Em seguida, os hilotas da Messênia ficam livres.') + ' <span class="muted">Estimativas; valores intermediários calculados por nós.</span>' };
  });
};
HW.prata = function (el) {
  cena(el, [{ id: 'p', r: 'Prata para navios', a: 0, b: 100, v: 0, st: 5, u: '%' }], s => {
    const nav = Math.round(s.p * 2), dr = 10 * (100 - s.p) / 100; let g = R(0, 0, 360, 170, '#DCEBF7') + R(0, 60, 360, 70, '#5FA3CF');
    for (let i = 0; i < nav / 10; i++) { const x = 20 + i % 10 * 33, y = 76 + Math.floor(i / 10) * 30; g += `<path d="M${x - 11} ${y} h24 l-4 7 h-15z" fill="#8A5A3C" stroke="${NV}"/><path d="M${x} ${y} v-12 l9 9z" fill="#fff" stroke="${NV}"/>`; } for (let i = 0; i < Math.ceil(dr); i++) g += C(30 + i * 24, 150, 9, '#C9CED6', NV, 1.4) + T(30 + i * 24, 154, 'δ', { fs: 10 });
    return { f: [360, 170, g + T(12, 24, 'cada barco = 10 navios', { a: 'start', fs: 12 })], n: `<b>${nav}</b> navios e <b>${String(dr).replace('.', ',')}</b> dracmas para cada cidadão. ` + (nav < 80 ? 'Três anos depois, vêm centenas de navios persas. Com o que você os espera?' : nav < 160 ? 'Dá para resistir com muitos aliados.' : 'Foi mais ou menos o que Atenas escolheu, e a frota decidiu a guerra.') + ' E a gente escravizada na mina? Não entrou na votação.' };
  });
};
HW.pinte = function (el) {
  const Q = [['túnica', ['#EFE9DC', '#D94F4F', '#2457D6', '#D9A441', '#2F7D64']], ['cabelo', ['#EFE9DC', '#7A3E1E', '#D9A441', '#2B2118', '#B4532A']], ['faixa', ['#EFE9DC', '#2457D6', '#D94F4F', '#F2C14E', '#2F7D64']]], v = [0, 0, 0];
  el.innerHTML = '<div class="fig" id="fg"></div>' + Q.map((q, i) => `<div style="display:flex;align-items:center;gap:8px;margin:8px 0"><b style="width:62px">${q[0]}</b>${q[1].map((c, j) => `<button type="button" data-q="${i}" data-j="${j}" aria-label="${q[0]}, cor ${j + 1}" style="width:36px;height:36px;padding:0;min-width:0;border-radius:50%;background:${c};border:3px solid #ccd"></button>`).join('')}</div>`).join('') + '<div class="nota" id="nt"></div>';
  const go = () => { const [t, h, f] = v.map((x, i) => Q[i][1][x]), pele = v.some(x => x) ? '#D9A277' : '#EFE9DC';
    $('fg').innerHTML = SVG(260, 200, R(0, 0, 260, 200, '#EAF3FC') + `<path d="M92 176 L100 92 Q104 74 122 70 H138 Q156 74 160 92 L168 176Z" fill="${t}" stroke="${NV}" stroke-width="2"/>` + C(130, 46, 20, pele, NV, 2) + `<path d="M108 46 Q106 18 130 20 Q156 18 152 48 L158 72 Q150 62 147 44 Q130 30 113 44 Q112 62 102 72Z" fill="${h}" stroke="${NV}" stroke-width="1.6"/><path d="M122 44 h5 M134 44 h5 M125 55 q5 4 10 0" stroke="${NV}" stroke-width="2" fill="none"/><path d="M96 126 H164 M94 150 H166" stroke="${f}" stroke-width="8"/>` + R(80, 176, 100, 14, '#EFE9DC', { s: NV }));
    document.querySelectorAll('[data-q]').forEach(b => { b.style.borderColor = v[+b.dataset.q] == +b.dataset.j ? LR : '#ccd'; });
    $('nt').innerHTML = v.every(x => !x) ? 'Assim ela chegou a nós: a chuva e o tempo tiraram a tinta.' : v.every(x => x) ? 'Mais perto do que um grego via na rua. Os tons exatos são estudados com luz ultravioleta e microscópio.' : 'Continue: falta cor em algum lugar.'; };
  document.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { v[+b.dataset.q] = +b.dataset.j; go(); }); go();
};
HW.palavras = function (el) {
  const W = [['democracia', 'demos', 'povo', 'krátos', 'poder'], ['biblioteca', 'biblíon', 'livro', 'théke', 'caixa, depósito'], ['filosofia', 'phílos', 'amigo', 'sophía', 'sabedoria'], ['telefone', 'têle', 'longe', 'phoné', 'voz'], ['hipopótamo', 'híppos', 'cavalo', 'potamós', 'rio'], ['geografia', 'gê', 'terra', 'grápho', 'escrever'], ['pediatra', 'paîs', 'criança', 'iatrós', 'médico'], ['microscópio', 'mikrós', 'pequeno', 'skopéo', 'olhar']]; let k = 0;
  el.innerHTML = chipsQ('pw', W.map(w => w[0]), 0) + '<div class="fig" id="fg" style="margin-top:10px"></div><div class="nota" id="nt"></div>';
  const go = () => { const w = W[k]; $('fg').innerHTML = SVG(360, 130, R(0, 0, 360, 130, '#EAF3FC') + [0, 1].map(i => R(14 + i * 172, 24, 160, 80, i ? '#2F7D64' : AZ, { r: 10 }) + T(94 + i * 172, 60, w[1 + i * 2], { c: '#fff', fs: 21 }) + T(94 + i * 172, 88, w[2 + i * 2], { c: '#fff', fs: 14 })).join('')); $('nt').innerHTML = `<b>${w[0]}</b>: ${w[2]} + ${w[4]}.` + (k == 4 ? ' Os gregos viram o bicho no Nilo e acharam que era um cavalo do rio.' : k == 3 ? ' Palavra nova, feita no século XIX com peças antigas.' : ''); };
  chipsOn('pw', v => { k = v; go(); }); go();
};
