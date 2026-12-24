// DidatiClick · História H08: simulações próprias (decifra, numaia, chinampa, feira, andes, quipu, chasqui, muro)
HW.decifra = function (el) {
  const S = { cu: (x, y) => R(x, y, 56, 56, '#F7F0DC', { s: '#6B5A36', r: 12, w: 2 }) + `<path d="M${x + 14} ${y + 14} h28 v28 h-28z M${x + 14} ${y + 28} h28" fill="none" stroke="#6B5A36" stroke-width="3"/>`, tzu: (x, y) => R(x, y, 56, 56, '#F7F0DC', { s: '#6B5A36', r: 12, w: 2 }) + `<path d="M${x + 12} ${y + 40} Q${x + 28} ${y + 4} ${x + 44} ${y + 40}" fill="none" stroke="#6B5A36" stroke-width="3"/>` + C(x + 28, y + 34, 5, '#6B5A36'), lu: (x, y) => R(x, y, 56, 56, '#F7F0DC', { s: '#6B5A36', r: 12, w: 2 }) + [18, 28, 38].map(d => C(x + d, y + 28, 4, '#6B5A36')).join('') + Ln(x + 12, y + 42, x + 44, y + 42, '#6B5A36', 3) };
  const E = [['Em cima do desenho de um <b>peru</b> há dois sinais. O quadro de Landa diz que o primeiro soa <b>cu</b>. Em maia, peru é <b>cutz</b>. Como soa o segundo?', ['cu', 'tzu'], ['tz(u)', 'lu', 'be'], 0, 'O fim da palavra pede “tz”. Os escribas usavam uma sílaba inteira e calavam a última vogal: cu-tz(u).', 'peru'],
    ['Em cima de um <b>cachorro</b> aparece aquele mesmo sinal, agora <b>primeiro</b>. Cachorro, em maia antigo, é <b>tzul</b>. Como soa o novo sinal?', ['tzu', 'lu'], ['ma', 'l(u)', 'cu'], 1, 'Tzu-l(u) = tzul. O sinal do peru funcionou no cachorro! Esse encaixe é a prova.', 'cachorro']]; let k = 0;
  const go = () => {
    if (k >= E.length) { el.innerHTML = '<div class="msg ok"><b>Você decifrou dois sinais.</b> Foi o raciocínio de Knorozov: um som lido numa palavra tem de servir em outra. Desenhos dos sinais simplificados por nós.</div><div class="row" style="margin-top:10px"><button type="button" class="or" id="rn">De novo</button></div>'; $('rn').onclick = () => { k = 0; go(); }; return; }
    const e = E[k]; let sel = -1; const an = k ? `<path d="M228 96 q4 -26 34 -24 l26 -4 l8 -16 l12 14 l12 4 l-10 10 l-10 4 l-4 34 h-8 l-2 -22 h-30 l-4 22 h-8 z" fill="#C98F5E" stroke="${NV}" stroke-width="2"/>` : `<path d="M236 100 Q226 60 262 62 Q276 34 292 40 Q300 44 292 52 Q292 92 268 104 Q250 110 236 100Z M250 108 v14 M264 108 v14" fill="#8A5A3C" stroke="${NV}" stroke-width="2"/><path d="M236 70 l-16 -20 M232 80 l-22 -10 M232 90 l-22 2" stroke="${NV}" stroke-width="4"/>`;
    el.innerHTML = '<div class="fig" id="fg"></div><p>' + e[0] + '</p>' + chipsQ('dc', e[2], -1) + '<div class="row" style="margin-top:10px"><button type="button" class="or" id="ok2">OK</button><button type="button" class="alt hide" id="px">Continuar</button></div><div id="dm"></div>';
    $('fg').innerHTML = SVG(360, 140, R(0, 0, 360, 140, '#EAF3E6') + S[e[1][0]](50, 40) + S[e[1][1]](112, 40) + T(78, 116, k ? 'tzu' : 'cu') + T(140, 116, '?', { c: LR, fs: 18 }) + an); chipsOn('dc', v => sel = v);
    $('ok2').onclick = () => { if (sel < 0) return msg('dm', 'Escolha um som antes do OK.', 'info'); if (sel == e[3]) { msg('dm', 'Certo! ' + e[4], 'ok'); $('px').classList.remove('hide'); } else msg('dm', 'Junte os sons e leia em voz alta. Dá o nome do bicho?', 'bad'); };
    $('px').onclick = () => { k++; go(); };
  }; go();
};
HW.numaia = function (el) {
  const D = (n, x, y) => { if (!n) return `<path d="M${x - 24} ${y} Q${x} ${y - 24} ${x + 24} ${y} Q${x} ${y + 20} ${x - 24} ${y}Z M${x - 12} ${y} H${x + 12}" fill="#F4E4C4" stroke="${NV}" stroke-width="2.4"/>`; const b = Math.floor(n / 5), p = n % 5; let g = ''; for (let i = 0; i < b; i++) g += R(x - 28, y + 12 - i * 11, 56, 7, NV, { r: 3 }); for (let i = 0; i < p; i++) g += C(x + (i - (p - 1) / 2) * 15, y + 14 - b * 11, 5.4, NV); return g; };
  el.innerHTML = '<p style="margin:6px 0"><b>Que número?</b> <input id="nm" type="number" min="0" max="7999" value="2026" style="font-size:20px;padding:6px;width:110px" aria-label="Número"></p><div class="chips" id="nx"><button type="button" data-v="0">0</button><button type="button" data-v="13">13</button><button type="button" data-v="20">20</button><button type="button" data-v="400">400</button></div><div class="fig" id="fg"></div><div class="nota" id="nt"></div>';
  const go = () => { let n = Math.max(0, Math.min(7999, Math.floor(+$('nm').value || 0))), d = [], q = n; do { d.unshift(q % 20); q = Math.floor(q / 20); } while (q); const L = d.length, h = 20 + L * 62, V = d.map((_, i) => 20 ** (L - 1 - i));
    $('fg').innerHTML = SVG(360, h, R(0, 0, 360, h, '#FBF3DF', { r: 8 }) + d.map((x, i) => D(x, 90, 40 + i * 62) + T(160, 46 + i * 62, `${x} × ${fmt(V[i])} = ${fmt(x * V[i])}`, { a: 'start', fs: 15 }) + (i ? Ln(30, 8 + i * 62, 330, 8 + i * 62, '#C9A86A', 1, '4 4') : '')).join(''));
    $('nt').innerHTML = `<b>${fmt(n)}</b> usa ${L} ${L > 1 ? 'casas' : 'casa'}, lidas de cima para baixo.` + (d.includes(0) && n ? ' A concha guarda a casa vazia.' : '') + ' Nas datas, a terceira casa valia 360, e não 400.'; };
  $('nm').oninput = go; document.querySelectorAll('#nx button').forEach(b => b.onclick = () => { $('nm').value = b.dataset.v; go(); }); go();
};
HW.chinampa = function (el) {
  cena(el, [{ id: 'l', r: 'Largura do canteiro', a: 2, b: 20, v: 6, u: 'm' }, { id: 'k', r: 'Colheitas por ano', a: 1, b: 5, v: 3 }], s => {
    const canal = 3, passo = s.l + canal, n = Math.floor(100 / passo), alc = Math.min(1, 7 / s.l), kg = Math.round(n * s.l * 100 * (.25 + .75 * alc) * s.k * .3), e = 3.4; let g = R(0, 0, 360, 150, '#8CC4E2');
    for (let i = 0; i < n; i++) { const x = 10 + i * passo * e, w = s.l * e, u = Math.min(w / 2, 3.5 * e); g += R(x, 10, w, 130, '#C9A86A', { s: '#6B4A2A' }) + R(x, 10, u, 130, '#4E9A5B') + R(x + w - u, 10, u, 130, '#4E9A5B'); }
    return { f: [360, 150, g], n: `Em 1 hectare cabem <b>${n}</b> canteiros. ` + (s.l > 9 ? 'Largos demais: o meio, marrom, fica longe da água e seca.' : s.l < 4 ? 'Úmidos, mas há canal demais e terra de menos.' : 'Bom equilíbrio: a água do canal alcança todas as raízes.') + ` Colheita estimada: <b>${fmt(kg)} kg</b> por ano. <span class="muted">Cálculo simplificado; a largura real ia de uns 3 a 10 metros.</span>` };
  });
};
HW.feira = function (el) {
  const P = [['tomate grande', 1], ['cinco pimentas verdes', 1], ['abacate maduro', 1], ['ovo de perua', 3], ['coelho pequeno', 30], ['abóbora', 4], ['perua', 100]]; let q = P.map(() => 0);
  el.innerHTML = '<div id="fl"></div><div class="nota" id="nt"></div><div class="row" style="margin-top:8px"><button type="button" class="alt" id="rz">Esvaziar o cesto</button></div><p class="muted">Preços de uma lista de Tlaxcala, de 1545, já no tempo dos espanhóis.</p>';
  const go = () => { const t = q.reduce((a, n, i) => a + n * P[i][1], 0);
    $('fl').innerHTML = P.map((p, i) => `<div style="display:flex;align-items:center;gap:8px;margin:5px 0"><span style="flex:1"><b>${p[0]}</b>: ${p[1]} ${p[1] > 1 ? 'grãos' : 'grão'}</span><button type="button" class="alt" data-m="${i}" aria-label="tirar ${p[0]}">−</button><b style="width:22px;text-align:center">${q[i]}</b><button type="button" class="or" data-p="${i}" aria-label="pôr ${p[0]}"${t + p[1] > 100 ? ' disabled' : ''}>+</button></div>`).join('');
    document.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { q[+b.dataset.p]++; go(); }); document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const i = +b.dataset.m; q[i] = Math.max(0, q[i] - 1); go(); });
    $('nt').innerHTML = `Gastou <b>${t}</b> de 100 grãos. ` + (t == 0 ? 'Uma perua leva tudo de uma vez!' : t == 100 ? 'Troco: nenhum. Cuidado com grão falso, recheado de terra.' : `Restam ${100 - t}.`); };
  $('rz').onclick = () => { q = P.map(() => 0); go(); }; go();
};
HW.andes = function (el) {
  const F = [[0, 500, 'Costa', '#E9D3A8', 'algodão, pimenta, peixe', 'Deserto com rios curtos. Só se planta com canal.'], [500, 2300, 'Vales quentes', '#B9D08B', 'coca, frutas, pimenta', 'Quente e protegido.'], [2300, 3500, 'Vales altos', '#7FB06A', 'milho, feijão, abóbora', 'O milho rende até perto daqui. Cusco fica a 3 400 m.'], [3500, 4000, 'Encostas frias', '#A9A06A', 'batata, quinoa, oca', 'Geada à noite. Só plantas fortes.'], [4000, 4800, 'Puna', '#C9C2A0', 'pasto de lhamas e alpacas', 'Sem roça. Lã, carne e carga.'], [4800, 6000, 'Neve', '#F4F7FB', 'nada', 'Morada dos espíritos das montanhas, os apus.']];
  cena(el, [{ id: 'h', r: 'Altitude', a: 0, b: 5600, v: 3400, st: 100, u: 'm' }], s => {
    const f = F.find(x => s.h < x[1]) || F[5], Y = h => 176 - h / 6000 * 160, X = h => 20 + h / 6000 * 250, t = Math.round(25 - s.h / 1000 * 5.5);
    const g = R(0, 0, 360, 190, '#DCEBF7') + F.map(x => Pg([[X(x[0]), Y(x[0])], [X(x[1]), Y(x[1])], [350, Y(x[1])], [350, Y(x[0])]], x[3], '#fff', 1)).join('') + F.map(x => T(344, (Y(x[0]) + Y(x[1])) / 2 + 4, x[2], { a: 'end', fs: 10.5 })).join('') + R(0, 176, 360, 14, '#8CC4E2') + C(X(s.h), Y(s.h) - 8, 8, LR, '#fff', 2);
    return { f: [360, 190, g], n: `<b>${f[2]}</b>, uns ${t} °C de média: <b>${f[4]}</b>. ${f[5]} Uma comunidade com parentes em várias alturas trocava tudo sem precisar de feira. <span class="muted">Limites e temperaturas aproximados.</span>` };
  });
};
HW.quipu = function (el) {
  cena(el, [{ id: 'c', r: 'Centenas', a: 0, b: 9, v: 2 }, { id: 'd', r: 'Dezenas', a: 0, b: 9, v: 0 }, { id: 'u', r: 'Unidades', a: 0, b: 9, v: 6 }], s => {
    const n = s.c * 100 + s.d * 10 + s.u, no = (k, y) => Array.from({ length: k }, (_, i) => `<ellipse cx="120" cy="${y + (i - (k - 1) / 2) * 8}" rx="11" ry="5" fill="#B4693C" stroke="${NV}"/>`).join(''); let g = R(0, 0, 360, 280, '#FBF6EA') + Ln(20, 18, 340, 18, '#6B4A2A', 8) + Ln(120, 18, 120, 268, '#B4693C', 5) + no(s.c, 64) + no(s.d, 146);
    if (s.u == 1) g += `<path d="M120 222 q-16 -12 0 -16 q16 4 0 16 q-16 12 0 16 q16 -4 0 -16" fill="none" stroke="#8A4B1E" stroke-width="5"/>`; else if (s.u) g += R(108, 226 - s.u * 4, 24, s.u * 8 + 2, '#B4693C', { s: NV, r: 8 }) + Array.from({ length: s.u - 1 }, (_, i) => Ln(110, 236 - s.u * 4 + i * 8, 130, 232 - s.u * 4 + i * 8, NV, 1.6)).join('');
    [['centenas', 64, s.c], ['dezenas', 146, s.d], ['unidades', 226, s.u]].forEach(([t, y, k], i) => g += T(170, y + 5, `${k} ${k == 1 ? t.slice(0, -1) : t}` + (k ? '' : ': sem nó'), { a: 'start', fs: 14 }));
    return { f: [360, 280, g], n: `O cordão diz <b>${n}</b>. ` + (s.u > 1 ? `Nas unidades, um só nó comprido, de ${s.u} voltas: assim se sabe onde o número acaba.` : s.u == 1 ? 'O 1 das unidades é um nó em forma de oito.' : n ? 'Unidades vazias: o espaço vale zero.' : 'Cordão liso: zero.') };
  });
};
HW.chasqui = function (el) {
  cena(el, [{ id: 'k', r: 'Trecho de cada corredor', a: 1, b: 40, v: 3, u: 'km' }, { id: 'd', r: 'Distância do recado', a: 100, b: 2000, v: 500, st: 100, u: 'km' }], s => {
    const v = s.k <= 3 ? 12 : Math.max(4.5, 12 - (s.k - 3) * .28), troca = .02, h = s.d / v + s.d / s.k * troca, kd = Math.round(24 * s.d / h), n = Math.ceil(s.d / s.k), m = Math.min(n, 24);
    const g = R(0, 0, 360, 130, '#DCEBF7') + `<path d="M0 100 Q60 50 120 84 T240 76 T360 90 V130 H0Z" fill="#A9BF8E"/>` + Array.from({ length: m }, (_, i) => { const x = 14 + i * 332 / Math.max(1, m - 1), y = 84 - 12 * Math.sin(i * .8); return C(x, y - 13, 3.6, '#8A4B1E') + Ln(x, y - 9, x, y, LR, 3) + Ln(x, y, x - 4, y + 8, NV, 2) + Ln(x, y, x + 4, y + 8, NV, 2); }).join('') + T(180, 24, `${fmt(kd)} km por dia`, { fs: 17 });
    return { f: [360, 130, g], n: `São <b>${fmt(n)}</b> corredores, e o recado chega em <b>${(h / 24).toFixed(1).replace('.', ',')} dias</b>. ` + (s.k <= 8 ? 'Trecho curto, corrida forte, troca rápida.' : s.k < 20 ? 'Eles começam a cansar.' : 'Trecho longo: no fim, quase andam.') + (n > m ? ' (O desenho mostra só alguns.)' : '') + ' <span class="muted">Modelo nosso. Os cronistas falam em cerca de 240 km por dia.</span>' };
  });
};
HW.muro = function (el) {
  cena(el, [{ id: 't', r: 'Como é o muro', op: ['tijolo de barro, reto', 'pedra encaixada, inclinado'], v: 0 }, { id: 'f', r: 'Força do tremor', a: 0, b: 10, v: 0 }], s => {
    const L = s.t ? 13 : 4, d = Math.max(0, s.f - L * .55), cai = d > 3; let g = R(0, 0, 360, 190, '#EAF3FC') + R(0, 168, 360, 22, '#B98F5E');
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const inc = s.t ? r * 5 : 0, w = (180 - 2 * inc) / 6, k = Math.sin(r * 7.3 + c * 3.1), x = 90 + inc + c * w + d * r * k * 2.2, y = 146 - r * 22 + (cai && r > 2 ? Math.min(100, d * 12 * (r - 2) * Math.abs(k)) : 0); g += `<rect x="${x}" y="${Math.min(150, y)}" width="${w - 1.5}" height="20.5" rx="${s.t ? 5 : 1}" fill="${s.t ? '#B9B0A0' : '#D9A277'}" stroke="${NV}" transform="rotate(${d * k * r * .9} ${x + w / 2} ${y + 10})"/>`; }
    for (let i = 0; i < s.f; i++) g += Ln(20 + i * 5, 176 + i % 2 * 6, 25 + i * 5, 182 - i % 2 * 6, VM, 2);
    return { f: [360, 190, g], n: s.f == 0 ? 'Aumente a força do tremor.' : s.t ? (d ? 'As pedras se mexem um pouco e assentam de novo. Ainda assim, um tremor muito forte deixa marcas.' : 'Base larga, peso para dentro, pedras travadas: quase nada muda.') : cai ? '<b>Caiu.</b> Peso no alto e emendas fracas não aguentam o vaivém.' : d ? 'Já há rachaduras.' : 'Por enquanto, resiste.' };
  });
};
