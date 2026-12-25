// DidatiClick · História H32: simulações próprias (imposto32, proibe32, voto32, juizes32, assina32, cabeca32, boato32, poder32, lordes32, dilema32)
HW.imposto32 = function (el) {
  cena(el, [{ id: 'p', r: 'Parlamento', op: ['fechado', 'convocado'], v: 0 }, { id: 't', r: 'Imposto', a: 0, b: 100, v: 40, st: 10 }, { id: 'g', r: 'Gasto com guerra', a: 0, b: 100, v: 60, st: 10 }], s => {
    const ar = Math.round(20 + s.t * (s.p ? .9 : .55)), ga = 40 + s.g, d = ar - ga, ra = Math.min(100, Math.round(s.t * (s.p ? .35 : 1) + s.g * .2)), pd = s.p ? Math.min(100, 30 + Math.round(s.t * .5 + s.g * .2)) : 0; let g = R(0, 0, 360, 156, '#F4F1E8'); [['arrecada', ar, VD, 140], ['gasta', ga, VM, 140], ['raiva do povo', ra, '#B4570A', 100], ['exigências', pd, AZ, 100]].forEach((e, i) => { g += T(116, 28 + i * 36, e[0], { a: 'end', fs: 13 }) + R(124, 12 + i * 36, 190, 23, '#fff', { r: 4, s: '#CBD3DE' }) + R(124, 12 + i * 36, 190 * e[1] / e[3], 23, e[2], { r: 4 }) + T(338, 29 + i * 36, e[1], { fs: 13 }); });
    return { f: [360, 156, g], n: `Saldo: <b>${d > 0 ? '+' : d < 0 ? '−' : ''}${Math.abs(d)}</b>. ` + (d < 0 ? (s.p ? 'Falta dinheiro. Os deputados dão, em troca de uma lista de exigências.' : 'Falta dinheiro, e ninguém quer emprestar a um rei que não ouve.') : s.g == 0 ? 'Sem guerra, dá para viver.' : 'Fecha a conta.') + (ra > 70 ? ' <b>Há tumulto nas ruas.</b>' : '') + (pd > 70 ? ' Eles querem até escolher os seus ministros.' : '') + ' <span class="muted">Modelo com números inventados.</span>' };
  });
};
HW.proibe32 = function (el) {
  cena(el, [{ id: 'l', r: 'Dureza da lei', a: 0, b: 10, v: 3 }, { id: 'g', r: 'Guardas', a: 0, b: 10, v: 2 }], s => {
    const es = Math.min(20, Math.round(s.l * (1.2 + s.g * .08))), rv = Math.max(0, Math.min(20 - es, Math.round((s.l * s.l) / 9 - s.g * .5 + (s.l > 7 && s.g > 7 ? 4 : 0)))), ab = 20 - es - rv; let g = R(0, 0, 360, 150, '#C7D6E6'); for (let i = 0; i < 20; i++) { const x = 12 + (i % 10) * 34, y = 12 + Math.floor(i / 10) * 54, k = i < ab ? 0 : i < ab + es ? 1 : 2; g += `<path d="M${x} ${y + 44} V${y + 18} L${x + 14} ${y + 4} L${x + 28} ${y + 18} V${y + 44}Z" fill="${['#F3EBDA', '#8E9AA8', '#E08A7A'][k]}" stroke="${NV}" stroke-width="1.4"/>` + (k == 0 ? C(x + 14, y + 28, 6, '#2E6B4A', NV, 1) + C(x + 14, y + 27, 2, VM) : k == 1 ? R(x + 9, y + 24, 10, 9, '#F6C445', { s: NV, w: .8 }) : T(x + 14, y + 36, '!', { fs: 20, c: VM })); }
    g += [['#2E6B4A', 'festa à vista'], ['#F6C445', 'festa escondida'], [VM, 'revolta']].map((e, i) => C(18 + [0, 120, 252][i], 138, 5, e[0], NV, 1) + T(28 + [0, 120, 252][i], 143, e[1], { a: 'start', fs: 12.5 })).join('');
    return { f: [360, 150, g], n: `De 20 casas: <b>${ab}</b> festejam à vista, <b>${es}</b> escondidas, <b>${rv}</b> em revolta. ` + (s.l == 0 ? 'Sem proibição, só há pudim.' : rv > 5 ? 'Proibir tudo juntou quem nem se falava.' : es > 8 ? 'A rua ficou quieta. O governo acha que venceu.' : 'Lei fraca, festa normal.') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.voto32 = function (el) {
  const O = [['só quem tem terra', 12, 'A regra de Ireton. Os outros 88 obedecem a leis de 12.'], ['homens, menos criados e mendigos', 32, 'Muitos niveladores aceitavam esse limite: quem vive de favor votaria com o patrão.'], ['todos os homens', 50, 'O sentido mais largo das palavras de Rainsborough. No Reino Unido, só em 1918.'], ['todos os adultos', 100, 'Ninguém propôs isso em Putney. Chegou em 1928.']];
  cena(el, [{ id: 'k', r: 'Regra', op: O.map(x => x[0]), v: 0 }], s => {
    const n = O[s.k][1]; let g = R(0, 0, 360, 156, '#F4F1E8'); for (let i = 0; i < 100; i++) { const h = i < 50, x = (h ? 14 : 192) + (i % 10) * 16.4, y = 32 + Math.floor((i % 50) / 10) * 23, on = i < n; g += C(x + 4, y, 4.6, on ? '#E9C9A6' : '#DDD8CC', on ? NV : '#B9B2A2', 1) + R(x - 1, y + 5, 10, 11, on ? LR : '#DDD8CC', { r: 2, s: on ? NV : '#B9B2A2', w: 1 }); } g += T(92, 18, '50 homens', { fs: 13 }) + T(270, 18, '50 mulheres', { fs: 13 });
    return { f: [360, 156, g], n: `<b>${n} de 100</b> votam. ${O[s.k][2]} <span class="muted">Proporções inventadas, só para comparar as regras.</span>` };
  });
};
HW.juizes32 = function (el) {
  const O = [['nomeados', 135, 'Deputados, oficiais, advogados. Alguns souberam pelo jornal.'], ['julgaram', 68, 'Metade nunca se sentou. Uns por medo, outros por não concordar.'], ['na sentença', 57, 'Ficaram de pé para mostrar que concordavam.'], ['assinaram', 59, 'Dois que não estavam na sentença assinaram depois. O papel existe até hoje.']];
  cena(el, [{ id: 'k', r: 'Etapa', op: O.map(x => x[0]), v: 0 }], s => {
    const n = O[s.k][1]; let g = R(0, 0, 360, 140, '#CDBB95'); for (let i = 0; i < 135; i++) { const x = 18 + (i % 23) * 14.7, y = 18 + Math.floor(i / 23) * 21; g += C(x, y, 5.6, i < n ? (s.k == 3 ? VM : NV) : '#E6DAC0', i < n ? NV : '#A8976F', 1); }
    return { f: [360, 140, g], n: `<b>${O[s.k][0][0].toUpperCase() + O[s.k][0].slice(1)}: ${n} de 135</b>, uns ${Math.round(n / 1.35)}%. ${O[s.k][2]}` };
  });
};
HW.assina32 = function (el) {
  cena(el, [{ id: 'm', r: 'Mulheres na rua', a: 5, b: 60, v: 20, st: 5 }, { id: 'd', r: 'Dias', a: 1, b: 14, v: 3 }, { id: 'p', r: 'Portas que se fecham', a: 0, b: 90, v: 50, st: 10, u: '%' }], s => {
    const n = Math.round(s.m * 40 * (100 - s.p) / 100) * s.d, r = Math.min(1, n / 10000); let g = R(0, 0, 360, 130, '#E6D8BC') + R(20, 46, 320, 26, '#fff', { r: 5, s: NV }) + R(20, 46, Math.max(3, 320 * r), 26, '#3FA796', { r: 5 }) + T(180, 34, fmt(n) + ' assinaturas', { fs: 18 }); [[500, 'abril de 1649', 96], [6000, '1653', 96]].forEach(e => { const x = 20 + 320 * e[0] / 10000; g += Ln(x, 42, x, 82, VM, 2.4) + T(Math.max(56, x), e[2], fmt(e[0]), { fs: 13, c: VM }) + T(Math.max(56, x), e[2] + 16, e[1], { fs: 12 }); });
    return { f: [360, 130, g], n: `Cada uma bate em 40 portas por dia; de cada 100, <b>${s.p}</b> se fecham. ` + (n >= 6000 ? '<b>Passou de 6 mil.</b> Agora mandam alguém importante para tentar convencê-las a desistir.' : n >= 500 ? 'Já dá para encher a entrada do Parlamento.' : 'Ainda é pouco. Mais um dia?') + ' <span class="muted">Ritmo inventado; as marcas vermelhas são números citados na época.</span>' };
  });
};
HW.cabeca32 = function (el) {
  const D = [['1658', 'Abadia de Westminster', 'Enterro de rei, com boneco de cera e coroa.'], ['1661', 'poste no telhado', 'Desenterrado, pendurado, decapitado. Quem voltou ao poder quis dar aula.'], ['1685', 'capa de um guarda', 'A tempestade derruba o poste. A data varia conforme quem conta.'], ['1710', 'museu em Londres', 'Um colecionador a mostra ao lado de moedas e ervas raras.'], ['1799', 'exposição paga', 'Comprada por 230 libras para dar lucro. Deu prejuízo.'], ['1815', 'caixa da família Wilkinson', 'Passa de pai para filho por quase 150 anos.'], ['1934', 'mesa dos cientistas', 'Cento e nove páginas de medidas: é ele, com “certeza moral”.'], ['1960', 'capela em Cambridge', 'Enterrada em segredo. Só avisaram dois anos depois.']];
  cena(el, [{ id: 'k', r: 'Data', op: D.map(x => x[0]), v: 1 }], s => {
    let g = R(0, 0, 360, 120, '#4A5578') + Ln(24, 66, 336, 66, '#C9D2E6', 3); D.forEach((d, i) => { const x = 24 + i * 44.500; g += C(x, 66, i == s.k ? 14 : 6, i == s.k ? '#D9C7A6' : '#7E89AC', NV, 1.6) + (i == s.k ? C(x - 4.5, 64, 2.4, NV) + C(x + 4.5, 64, 2.4, NV) + Ln(x - 4, 73, x + 4, 73, NV, 1.6) : ''); }); g += T(180, 30, D[s.k][1], { fs: 17, c: '#fff' }) + T(180, 106, `${+D[s.k][0] - 1658} anos depois da morte`, { fs: 13, c: '#F6E8CB' });
    return { f: [360, 120, g], n: `<b>${D[s.k][0]}.</b> ${D[s.k][2]}` };
  });
};
HW.boato32 = function (el) {
  cena(el, [{ id: 'k', r: 'Cada um conta a', a: 1, b: 5, v: 3, u: ' pessoas' }, { id: 'q', r: 'Quantos não repassam', a: 0, b: 90, v: 30, st: 10, u: '%' }, { id: 'd', r: 'Dia', a: 0, b: 10, v: 4 }], s => {
    const N = 400; let nv = 1, t = 1; for (let i = 0; i < s.d; i++) { nv = nv * s.k * (100 - s.q) / 100 * Math.max(0, 1 - t / N); t = Math.min(N, t + nv); } t = Math.round(t); let g = R(0, 0, 360, 150, '#F4F1E8'); for (let i = 0; i < N; i++) { const p = (i * 157) % N; g += C(10 + (p % 40) * 8.7, 12 + Math.floor(p / 40) * 14, 3.4, i < t ? VM : '#CBD3DE'); }
    const rr = s.k * (100 - s.q) / 100; return { f: [360, 150, g], n: `Dia ${s.d}: <b>${t} de 400</b> já ouviram. Cada um passa, em média, a <b>${fmt(Math.round(rr * 10) / 10)}</b>. ` + (rr <= 1 ? 'Abaixo de 1, o boato morre sozinho.' : t > 350 ? 'Todo mundo sabe. Agora, chame as 42 testemunhas.' : 'Acima de 1, ele cresce. Mude quem não repassa e veja.') + ' <span class="muted">Modelo: um bairro de 400 pessoas.</span>' };
  });
};
HW.poder32 = function (el) {
  const D = [['1635', [85, 10, 5], 'O rei governa sem Parlamento.'], ['1650', [0, 45, 55], 'República. O Parlamento manda, com o exército olhando.'], ['1690', [45, 50, 5], 'O rei escolhe ministros e faz guerra, mas pede dinheiro todo ano.'], ['1740', [20, 50, 30], 'Walpole governa com a maioria dos Comuns.'], ['hoje', [1, 49, 50], 'O rei lê o discurso; o governo, que depende dos Comuns, escreve.']];
  cena(el, [{ id: 'k', r: 'Data', op: D.map(x => x[0]), v: 0 }], s => {
    const v = D[s.k][1], N = ['rei', 'Parlamento', s.k == 1 ? 'exército' : 'ministros'], K = ['#7A4BB5', '#1F7A5C', LR]; let g = R(0, 0, 360, 140, '#F4F1E8'); v.forEach((p, i) => { g += T(104, 34 + i * 40, N[i], { a: 'end', fs: 14 }) + R(114, 16 + i * 40, 230, 26, '#fff', { r: 5, s: '#CBD3DE' }) + (p ? R(114, 16 + i * 40, 2.3 * p, 26, K[i], { r: 5 }) : ''); });
    return { f: [360, 140, g], n: `<b>${D[s.k][0][0].toUpperCase() + D[s.k][0].slice(1)}.</b> ${D[s.k][2]} <span class="muted">Tamanho das barras: estimativa para comparar, não medida.</span>` };
  });
};
HW.lordes32 = function (el) {
  const D = [['1998', 750, 'Mais de setecentos nobres tinham lugar por herança. Muitos nunca apareciam.'], ['2000', 92, 'Um acordo deixou 92, até resolverem o resto. Levou 26 anos.'], ['maio de 2026', 0, 'Zero. Vinte e seis dos que saíram voltaram, nomeados só para a própria vida.']];
  cena(el, [{ id: 'k', r: 'Data', op: D.map(x => x[0]), v: 0 }], s => {
    const n = D[s.k][1]; let g = R(0, 0, 360, 140, '#7A2A2A'); for (let i = 0; i < 750; i++) g += R(10 + (i % 50) * 6.8, 8 + Math.floor(i / 50) * 8, 5, 6, i < n ? '#F6C445' : '#8E4440', { r: 1 }); g += T(180, 136, n ? fmt(n) + ' por herança' : 'nenhum por herança', { fs: 14, c: '#fff' });
    return { f: [360, 140, g], n: `<b>${D[s.k][0][0].toUpperCase() + D[s.k][0].slice(1)}.</b> ${D[s.k][2]} <span class="muted">O número de 1998 é arredondado. Os lordes nomeados, que também votam, não aparecem.</span>` };
  });
};
HW.dilema32 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
