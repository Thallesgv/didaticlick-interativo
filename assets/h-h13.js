// DidatiClick · História H13: simulações próprias (mapat, ilha, igreja, balafon, caravana, moncao, alcance)
HW.mapat = function (el, p) {
  const nm = y => y < 0 ? -y + ' a.C.' : y + ' d.C.';
  cena(el, [{ id: 'y', r: 'Ano', a: p.ini, b: p.fim, v: p.v, st: p.st }], s => {
    const on = p.pts.filter(c => c[3] <= s.y), u = on.length ? on.reduce((a, b) => b[3] >= a[3] ? b : a) : null;
    return { f: [p.svg[0], p.svg[1], p.svg[2] + on.map(c => C(c[1], c[2], c == u ? 9 : 6.5, c == u ? LR : VM, '#fff', 1.6)).join('') + (u ? T(Math.min(p.svg[0] - 60, Math.max(60, u[1])), u[2] - 13, u[0], { fs: 13 }) : '') + R(p.svg[0] - 96, 6, 90, 24, '#fff', { r: 6 }) + T(p.svg[0] - 51, 23, nm(s.y), { fs: 14 })], n: !u ? p.vazio : `Última marca: <b>${u[0]}</b>, por volta de ${nm(u[3])} Já são <b>${on.length}</b> ${p.u}. ` + (on.length == p.pts.length ? p.cheio : '') };
  });
};
HW.ilha = function (el) {
  cena(el, [{ id: 'a', r: 'Anos', a: 0, b: 60, v: 0, u: '' }, { id: 'f', r: 'Fogo', op: ['cedo, fraco', 'tarde, forte', 'proibido'], v: 0 }, { id: 'c', r: 'Aldeia cuida', op: ['sim', 'não'], v: 0 }], s => {
    const tx = (s.f == 0 ? 1.0 : s.f == 1 ? -.9 : -.25) + (s.c == 0 ? .75 : -.3), m = Math.max(0, Math.min(100, 12 + s.a * tx)); let g = R(0, 0, 360, 190, '#E8E3B8'); const n = Math.round(m * 1.1);
    for (let i = 0; i < n; i++) { const an = i * 2.39996, r = 44 + Math.sqrt(i) * 5.2; g += C(180 + r * 1.45 * Math.cos(an), 95 + r * .8 * Math.sin(an), 7, i % 3 ? '#4E8B4A' : '#3F7A3E'); }
    g += `<ellipse cx="180" cy="95" rx="52" ry="30" fill="#D9C08A"/>` + [[158, 90], [180, 82], [202, 92], [170, 106], [192, 108]].map(q => C(q[0], q[1], 8, '#C99B5A', NV, 1.2)).join('');
    return { f: [360, 190, g], n: `Depois de <b>${s.a}</b> anos: mata em nível <b>${Math.round(m)}</b> de 100. ` + (s.a == 0 ? 'Uma aldeia nova na savana, com poucas árvores.' : s.f == 2 ? 'Sem queima cedo, o capim seco se acumula. Um dia pega fogo de verdade.' : s.f == 1 ? 'O fogo do fim da seca é alto e mata as mudas.' : s.c ? 'O fogo fraco ajuda, mas falta adubo e plantio.' : 'Queima cedo, adubo, gado na borda: a floresta avança.') + ' <span class="muted">Modelo simplificado, só para comparar.</span>' };
  });
};
HW.igreja = function (el) {
  cena(el, [{ id: 'd', r: 'Profundidade', a: 0, b: 12, v: 0, u: ' m' }], s => {
    const y = 34 + s.d * 11, E = [[0, 'Rocha inteira. Risca-se o contorno.'], [1, 'Valas em volta. O <b>telhado</b> já tem de ficar pronto: depois ninguém alcança.'], [4, 'Surgem as <b>janelas altas</b>. Por elas entram os escavadores para esvaziar o interior.'], [8, 'Paredes e colunas. Quem errar uma coluna, fica sem coluna.'], [11, 'A <b>porta e o piso</b>, por último. Faltam os canais para a água da chuva.']].filter(q => s.d >= q[0]).pop();
    let g = R(0, 0, 360, 190, '#DCEBF7') + R(0, 34, 360, 156, '#B4693C') + (s.d ? R(92, 34, 176, y - 34, '#F2DDBE') + R(122, 34, 116, y - 34 + .5, '#C98055', { s: NV, w: 2 }) : `<rect x="122" y="30" width="116" height="5" fill="${LR}"/>`);
    if (s.d >= 1) g += R(170, 36, 20, 4, NV) + R(178, 34, 4, 9, NV); if (s.d >= 4) g += [138, 172, 206].map(x => R(x, 56, 16, 20, '#4A2A18')).join(''); if (s.d >= 8) g += [138, 206].map(x => R(x, 96, 16, 24, '#4A2A18')).join(''); if (s.d >= 11) g += R(168, 122, 24, y - 122, '#4A2A18');
    return { f: [360, 190, g], n: `<b>${s.d} m</b> abaixo do chão. ${E[1]} <span class="muted">Esquema; medidas aproximadas.</span>` };
  });
};
HW.balafon = function (el) {
  const N = 8, F = [262, 294, 330, 392, 440, 523, 587, 659]; let sq = [], tk = [], nv = 3, ax = null, oc = 0;
  const som = i => { try { ax = ax || new (window.AudioContext || window.webkitAudioContext)(); const o = ax.createOscillator(), g = ax.createGain(), t = ax.currentTime; o.type = 'triangle'; o.frequency.value = F[i]; g.gain.setValueAtTime(.35, t); g.gain.exponentialRampToValueAtTime(.001, t + .45); o.connect(g); g.connect(ax.destination); o.start(t); o.stop(t + .5); } catch (e) { } };
  el.innerHTML = '<p id="bi" class="muted"></p><div class="fig" id="fg"></div><div class="row" style="margin-top:10px"><button type="button" class="or" id="ou">Ouvir o griot</button><button type="button" class="alt" id="ap">Apagar</button><button type="button" class="or" id="ok2">OK</button></div><div id="bm"></div>';
  const des = on => { $('fg').innerHTML = SVG(360, 150, R(0, 0, 360, 150, '#F3E9D6') + F.map((_, i) => C(42 + i * 39, 122 - i * 2, 15 - i, '#D9A441', '#8A6414', 1.4) + `<g data-k="${i}" style="cursor:pointer">` + R(26 + i * 39, 16 + i * 4, 33, 104 - i * 8, i == on ? LR : '#8E4C28', { s: NV, w: 1.6, r: 4 }) + T(42 + i * 39, 72, i + 1, { fs: 15, c: '#fff', w: 700 }) + '</g>').join('')); document.querySelectorAll('#fg [data-k]').forEach(b => b.onclick = () => { if (oc) return; const i = +b.dataset.k; som(i); if (tk.length < sq.length) tk.push(i); des(i); inf(); setTimeout(() => { if (!oc) des(-1); }, 220); }); };
  const inf = () => $('bi').innerHTML = `Frase de <b>${sq.length}</b> notas. Você tocou: <b>${tk.map(x => x + 1).join(' ') || '…'}</b>`;
  const novo = () => { sq = Array.from({ length: nv }, () => rnd(0, N - 1)); tk = []; inf(); des(-1); };
  $('ou').onclick = () => { if (oc) return; oc = 1; tk = []; inf(); msg('bm', ''); sq.forEach((x, k) => { setTimeout(() => { som(x); des(x); }, k * 560); setTimeout(() => des(-1), k * 560 + 420); }); setTimeout(() => oc = 0, sq.length * 560); };
  $('ap').onclick = () => { if (oc) return; tk = []; inf(); };
  $('ok2').onclick = () => { if (oc) return; if (tk.length < sq.length) return msg('bm', 'Toque em “Ouvir o griot” e repita a frase inteira antes do OK.', 'info'); const c = tk.every((x, i) => x == sq[i]); msg('bm', c ? `Certo! A frase passou para você. Agora, uma com ${nv + 1} notas.` : `O griot tocou ${sq.map(x => x + 1).join(' ')}. Ele corrigiria na hora: é assim que a memória se mantém. Tente outra frase.`, c ? 'ok' : 'bad'); nv = c ? Math.min(8, nv + 1) : Math.max(3, nv - 1); novo(); };
  novo();
};
HW.caravana = function (el) {
  cena(el, [{ id: 'n', r: 'Camelos', a: 5, b: 60, v: 20, st: 5 }, { id: 'l', r: 'Vender em', op: ['Walata', 'capital do Mali'], v: 0 }, { id: 'p', r: 'Camelos perdidos', a: 0, b: 50, v: 10, st: 5, u: '%' }], s => {
    const ch = Math.floor(s.n * (1 - s.p / 100)), pr = s.l ? 30 : 10, cu = s.n * (s.l ? 6 : 4), lu = ch * pr - cu; let g = R(0, 0, 360, 150, '#F7E3B5') + `<path d="M0 118 Q90 96 180 114 T360 108 V150 H0Z" fill="#E3BF7C"/>`;
    [['Tagaza', 40, 0], ['Walata', 200, 10], ['Mali', 318, 30]].forEach((q, i) => { g += (i ? Ln(i == 1 ? 40 : 200, 64, q[1], 64, i == 1 || s.l ? LR : '#C9B27A', 3) : ''); }); [['Tagaza', 40, 0], ['Walata', 200, 10], ['Mali', 318, 30]].forEach((q, i) => { g += C(q[1], 64, 8, (i == 2 && !s.l) ? '#9AA8C7' : NV, '#fff', 2) + T(q[1], 48, q[0], { fs: 13 }) + T(q[1], 90, i ? q[2] + ' mitcais' : 'sal na parede', { fs: 11 }); });
    for (let i = 0; i < s.n / 5; i++) g += `<path d="M${14 + i * 29} 142 v-12 q2 -5 7 -4 q3 -8 7 0 q5 0 5 5 l5 -9 l4 1" fill="none" stroke="${i < ch / 5 ? '#8E5A2A' : '#D8C49A'}" stroke-width="3"/>`;
    return { f: [360, 150, g], n: `Chegam <b>${ch}</b> cargas. Venda: ${ch * pr}. Custo da viagem: ${cu}. ` + (lu >= 0 ? `Lucro: <b>${lu}</b> mitcais de ouro.` : `<b>Prejuízo</b> de ${-lu} mitcais.`) + (s.l ? ' Mais 24 dias de estrada, e o preço triplica.' : ' Na borda do deserto, vende-se logo e barato.') + ' <span class="muted">Preços contados por Ibn Battuta. Custos e perdas são exemplos.</span>' };
  });
};
HW.moncao = function (el) {
  const M = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  cena(el, [{ id: 'm', r: 'Mês', a: 1, b: 12, v: 1, fmt: v => M[v - 1] }, { id: 'r', r: 'Rumo', op: ['África → Índia', 'Índia → África'], v: 0 }], s => {
    const v = s.m >= 4 && s.m <= 9 ? 1 : s.m == 10 ? 0 : -1, forte = s.m >= 6 && s.m <= 7, bom = v == (s.r ? -1 : 1); let g = R(0, 0, 360, 180, '#D6E8F7') + `<path d="M0 0 H70 Q96 20 88 60 Q70 84 62 110 Q50 150 56 180 H0Z" fill="#F6E7C6" stroke="#B89B62"/><path d="M250 0 H360 V60 Q330 70 322 110 Q312 130 304 104 Q296 60 268 40Z" fill="#F6E7C6" stroke="#B89B62"/>` + T(34, 100, 'África', { fs: 13 }) + T(314, 40, 'Índia', { fs: 13 });
    if (v) for (let i = 0; i < 9; i++) { const x = 100 + i % 3 * 56, y = 150 - Math.floor(i / 3) * 44 - i % 3 * 8, a = v > 0 ? 1 : -1; g += Ln(x - 13 * a, y + 7 * a, x + 13 * a, y - 7 * a, '#5FA3CF', forte ? 4 : 2.6) + Pg([[x + 18 * a, y - 10 * a], [x + 9 * a, y - 11 * a], [x + 13 * a, y - 1 * a]], '#5FA3CF'); }
    g += `<g transform="translate(182,92)"><path d="M-22 6 H22 L14 18 H-14Z" fill="#8E5A2A" stroke="${NV}" stroke-width="1.6"/><path d="M-4 4 V-26 L${s.r ? -24 : 20} 0Z" fill="#fff" stroke="${NV}" stroke-width="1.6"/></g>`;
    return { f: [360, 180, g], n: `<b>${M[s.m - 1]}</b>: ` + (v > 0 ? 'o vento sopra da África para a Índia. ' : v < 0 ? 'o vento sopra da Índia para a África. ' : 'o vento está virando. ') + (!v ? 'Espere no porto.' : bom ? (forte ? 'A direção é boa, mas o mar está bravo. Muitos portos fecham.' : '<b>Boa viagem!</b> O vento empurra.') : 'Vento contra. Fique, venda, faça amigos e espere.') + ' <span class="muted">Meses aproximados.</span>' };
  });
};
HW.alcance = function (el) {
  cena(el, [{ id: 'f', r: 'Força da capital', a: 2, b: 10, v: 6 }, { id: 'd', r: 'Sua aldeia fica a', a: 4, b: 30, v: 12, u: ' dias' }, { id: 'j', r: 'Jeito', op: ['poder que se apaga', 'linha no mapa'], v: 0 }], s => {
    const p = s.j ? (s.d <= s.f * 2.5 ? 100 : 0) : Math.round(100 * Math.exp(-s.d / (s.f * 1.8))), x = 40 + s.d * 10; let g = R(0, 0, 360, 170, '#F6E7C6');
    if (s.j) g += C(40, 85, s.f * 25, '#F3B27A', NV, 3); else for (let i = 12; i > 0; i--) g += `<circle cx="40" cy="85" r="${i * s.f * 4.6}" fill="${LR}" opacity=".09"/>`;
    g = g + C(40, 85, 10, NV, '#fff', 2) + T(40, 66, 'capital', { fs: 12 }) + C(x, 85, 7, VM, '#fff', 2) + T(Math.min(326, x), 112, 'sua aldeia', { fs: 12 });
    return { f: [360, 170, g], n: `Força do rei aí: <b>${p}%</b>. ` + (s.j ? (p ? 'Dentro da linha: todos os impostos e todas as leis, em teoria.' : 'Um passo depois da linha: nada. A sua prima pode ter ficado do outro lado!') : p > 60 ? 'Você paga tributo e vê os soldados do rei.' : p > 20 ? 'Manda um presente por ano. O chefe local resolve o resto.' : 'O rei é um nome numa canção. Talvez outro rei também peça presente.') + ' <span class="muted">Modelo inventado para comparar ideias.</span>' };
  });
};
