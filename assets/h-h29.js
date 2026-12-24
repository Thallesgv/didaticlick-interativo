// DidatiClick · História H29: simulações próprias (holanda29, pedagio29, divida29, bandeira29, defesa29, moncao29, fronteira29, pop29, dilema29)
HW.holanda29 = function (el, p) {
  cena(el, [{ id: 'a', r: 'Ano', a: 1621, b: 1656, v: 1630, fmt: v => '' + v }], s => {
    let g = p.base; const on = []; p.pt.forEach(q => { const h = s.a >= q[3] && s.a < q[4]; if (h) on.push(q[0]); g += C(q[1], q[2], h ? 9 : 5, h ? '#F0781E' : '#1F7A5C', '#fff', 1.6); if (h) g += T(q[1] + (q[1] < 120 ? 13 : -13), q[2] + 4, q[0], { a: q[1] < 120 ? 'start' : 'end', fs: 11.5 }); });
    const m = s.a < 1624 ? 'A Companhia prepara o ataque.' : s.a < 1625 ? 'Salvador cai. A resistência se organiza no interior.' : s.a < 1630 ? 'Salvador foi retomada por uma frota de Espanha e Portugal. A Companhia procura outro alvo.' : s.a < 1637 ? 'Conquista lenta, vila por vila.' : s.a < 1641 ? 'Tempo de Nassau: guerra, crédito, obras.' : s.a < 1644 ? 'O ponto mais largo: do Maranhão a Sergipe.' : s.a < 1645 ? 'Nassau volta para casa.' : s.a < 1654 ? 'Os senhores se revoltam. Sobram poucos portos aos holandeses.' : 'Fim: o Recife se rendeu.';
    return { f: [340, p.h, g], n: `<b>${s.a}.</b> ${m} ` + (on.length ? `Nas mãos da Companhia: ${on.join(', ')}.` : 'Nenhuma vila da costa nas mãos da Companhia.') + ' <span class="muted">Laranja: holandeses. Datas simplificadas.</span>' };
  });
};
HW.pedagio29 = function (el) {
  cena(el, [{ id: 'b', r: 'Propaganda', op: ['nenhuma', 'boca a boca', 'um boi vai voar!'], v: 0 }, { id: 'p', r: 'Pedágio por travessia', a: 1, b: 10, v: 2, u: ' moedas' }], s => {
    const base = [600, 1200, 3000][s.b], n = Math.max(0, Math.round(base * (1 - (s.p - 1) / 10) / 10) * 10), r = n * s.p * 2, k = 12000, f = Math.min(1, r / k); let g = R(0, 0, 360, 150, '#CFE3F4') + R(0, 96, 360, 54, '#5EA0DA') + R(0, 84, 360, 12, '#7A5230', { s: NV, w: 1 });
    for (let i = 0; i < Math.round(n / 100); i++) g += C(12 + i * 11.6, 72, 4.500, i % 3 ? '#B4693C' : '#6B4028', NV, .8) + R(9 + i * 11.6, 76, 6, 9, ['#B4232A', '#1F7A5C', '#D9A441'][i % 3]); if (s.b == 2) g += Ln(10, 14, 350, 20, '#fff', 1.500) + `<ellipse cx="180" cy="34" rx="22" ry="10" fill="#A9713C" stroke="${NV}"/>` + C(207, 30, 7, '#A9713C', NV) + Ln(168, 42, 165, 51, '#A9713C', 4) + Ln(192, 42, 195, 51, '#A9713C', 4);
    g += R(20, 112, 320, 24, '#fff', { r: 5, s: NV, w: 1 }) + R(20, 112, 320 * f, 24, f >= 1 ? VD : LR, { r: 5 }) + T(180, 129, `${Math.round(f * 100)}% da obra paga`, { fs: 12.5 });
    return { f: [360, 150, g], n: `Vieram <b>${fmt(n)}</b> pessoas. Cada uma pagou ida e volta: <b>${fmt(r)} moedas</b>. ` + (r >= k ? '<b>A ponte está paga.</b> Nassau dá risada.' : s.b == 2 ? 'Quase! Ajuste o preço: caro demais espanta, barato demais não rende.' : 'Uma ponte é útil todo dia, mas ninguém corre para ver. Falta um motivo.') + ' <span class="muted">Números inventados. A obra custa 12 000 moedas.</span>' };
  });
};
HW.divida29 = function (el) {
  cena(el, [{ id: 'y', r: 'Anos passados', a: 0, b: 16, v: 4 }, { id: 'c', r: 'Parte da colônia', a: 0, b: 100, v: 40, st: 10, u: '%' }], s => {
    const pg = s.y * 250, co = pg * s.c / 100; let g = R(0, 0, 360, 140, '#F4F1E8'); for (let i = 0; i < 16; i++) { const x = 18 + (i % 8) * 41, y = 12 + Math.floor(i / 8) * 60, ok = i < s.y; g += R(x, y, 36, 50, '#fff', { r: 4, s: NV, w: 1 }) + (ok ? R(x, y + 50 - 50 * s.c / 100, 36, 50 * s.c / 100, '#D9A441', { r: 3 }) + R(x, y, 36, 50 - 50 * s.c / 100, '#8CB8E0', { r: 3 }) : '') + T(x + 18, y + 30, 1662 + i, { fs: 12 }); }
    return { f: [360, 140, g], n: `Pagos: <b>${fmt(pg)} mil</b> cruzados de 4 milhões. A colônia pôs <b>${fmt(co)} mil</b>; o reino, ${fmt(pg - co)} mil. ` + (s.y == 16 ? '<b>Quitado, no papel.</b> Na história real, houve atraso e nova negociação.' : `Faltam ${16 - s.y} parcelas.`) + (s.c >= 60 ? ' Quem expulsou os holandeses paga por tê-los expulsado.' : '') + ' <span class="muted">Parcelas iguais e divisão são suposições do modelo. Amarelo: colônia. Azul: reino.</span>' };
  });
};
HW.bandeira29 = function (el) {
  cena(el, [{ id: 'k', r: 'Ver como', op: ['quadro do museu', 'registro de 1628'], v: 0 }], s => {
    let g = R(0, 0, 360, 160, '#C9D9A8'); for (let i = 0; i < 100; i++) { const x = 22 + (i % 20) * 16.6, y = 20 + Math.floor(i / 20) * 26, b = s.k ? i < 2 : i < 60, m = s.k ? i < 32 : i < 80, c = b ? '#E9C9A6' : m ? '#C98A5A' : '#8E5A32'; g += `<path d="M${x - 5} ${y + 15} L${x - 3} ${y + 4} H${x + 3} L${x + 5} ${y + 15}Z" fill="${b ? '#7A2A2A' : m ? '#D9A441' : '#1F7A5C'}" stroke="${NV}" stroke-width=".8"/>` + C(x, y, 4.4, c, NV, .9); }
    g += [['#7A2A2A', 'brancos'], ['#D9A441', 'mamelucos'], ['#1F7A5C', 'indígenas']].map((e, i) => C(40 + i * 108, 150, 6, e[0], NV, 1) + T(51 + i * 108, 155, e[1], { a: 'start', fs: 12.5 })).join('');
    return { f: [360, 160, g], n: s.k ? '<b>69 brancos, 900 mamelucos, 2 000 indígenas.</b> De cada 100 pessoas, uns 2 brancos, 30 mamelucos e 68 indígenas. Muitos dos indígenas tinham sido, eles mesmos, capturados.' : '<b>Muitos brancos na frente, de bota e chapéu.</b> Os indígenas aparecem no fundo, ou amarrados. É assim que os quadros do começo do século XX costumam mostrar. <span class="muted">Proporção de exemplo, para comparar.</span>' };
  });
};
HW.defesa29 = function (el) {
  cena(el, [{ id: 'c', r: 'Nas canoas', a: 0, b: 40, v: 10, u: ' grupos' }, { id: 'm', r: 'Escondidos na mata', a: 0, b: 40, v: 10, u: ' grupos' }, { id: 'b', r: 'Canhões de bambu', op: ['sem', 'com'], v: 0 }], s => {
    const u = s.c + s.m, o = 40 - u, ch = Math.min(s.c, 24) * 2 + (s.b ? 24 : 0), te = Math.min(s.m, 22) * 2, t = Math.min(100, Math.round(ch * .7 + te + Math.max(0, Math.min(o, 8)) * 1.5)); let g = R(0, 0, 360, 146, '#6E9E63') + `<path d="M0 60 Q90 30 180 62 T360 56 V104 Q270 116 180 104 T0 104Z" fill="#5EA0DA"/>`;
    for (let i = 0; i < 12; i++) g += `<path d="M${206 + (i % 6) * 25} ${66 + Math.floor(i / 6) * 18} q9 8 18 0z" fill="#5B3A1E" stroke="${NV}"/>`; for (let i = 0; i < Math.min(s.c, 40); i++) g += C(20 + (i % 10) * 15, 66 + Math.floor(i / 10) * 9, 3.6, '#F6C445', NV, .8); for (let i = 0; i < Math.min(s.m, 40); i++) g += C(14 + (i % 20) * 17.4, 122 + Math.floor(i / 20) * 13, 4, '#B4232A', NV, .8); if (s.b) g += R(160, 40, 40, 9, '#A9B84E', { s: NV, r: 3 }) + C(208, 44, 6, '#F6C445', LR, 2);
    return { f: [360, 146, g], n: u > 40 ? `<b>Faltam ${u - 40} grupos.</b> São 40, de cem guerreiros cada um.` : `Reserva na aldeia: ${o} grupos. Força do plano: <b>${t} de 100</b>. ` + (t >= 80 ? '<b>A frota se desfaz, e a margem fecha a saída.</b> Foi parecido com isso.' : s.c < 8 ? 'Sem canoas, eles desembarcam onde querem.' : s.m < 8 ? 'Vencidos no rio, eles fogem por terra e voltam no ano que vem.' : s.b ? 'Quase. Reforce onde está fraco.' : 'Falta susto. E se houvesse canhões?') + ' <span class="muted">Modelo inventado. Amarelo: canoas. Vermelho: mata.</span>' };
  });
};
HW.moncao29 = function (el, p) {
  const N = ['Porto Feliz: missa e partida', 'Rio Tietê: uma corredeira depois da outra', 'Rio Paraná: largo, com ondas de assustar', 'Rio Pardo: correnteza forte, vara e corda', 'Ainda o Pardo: o trecho mais demorado da ida', 'Camapuã: não há rio; canoas em carros de boi', 'Rio Taquari: entrada do Pantanal', 'Rio Paraguai: terra dos Paiaguá', 'Rio Cuiabá: as roças da vila à vista', 'Cuiabá: aqui, sal e feijão se pagam com ouro'];
  cena(el, [{ id: 't', r: 'Trecho', a: 1, b: 10, v: 1 }, { id: 'd', r: 'Direção', op: ['ida', 'volta'], v: 0 }], s => {
    const i = s.d ? 10 - s.t : s.t - 1, q = p.rt[i]; let g = p.base + `<polyline points="${p.rt.map(x => x.join(',')).join(' ')}" fill="none" stroke="#2457D6" stroke-width="2.5"/>` + p.rt.map((x, j) => C(x[0], x[1], 3, j == 5 ? '#B4232A' : '#2457D6')).join('') + C(q[0], q[1], 10, LR, '#fff', 2); g += R(8, p.h - 66, 122, 56, '#fff', { r: 6, s: NV, w: 1 }) + T(69, p.h - 44, s.d ? 'cerca de' : 'uns', { fs: 12 }) + T(69, p.h - 22, s.d ? `${Math.max(1, Math.round(s.t * 6))} dias` : `${Math.max(1, Math.round((s.t - 1) * 18))} dias`, { fs: 17 });
    return { f: [340, p.h, g], n: `<b>${N[i]}.</b> ` + (s.d ? 'Na volta, a favor da maior parte dos rios, com ouro escondido e medo dobrado.' : i == 7 ? 'Silêncio. Fogueira apagada.' : i == 5 ? 'Aqui se paga por boi, comida e pouso.' : 'Carga nas costas, corda na canoa.') + ' <span class="muted">Rota e dias aproximados: cinco a sete meses na ida, uns dois na volta.</span>' };
  });
};
HW.fronteira29 = function (el, p) {
  const D = [['1494', 'Tordesilhas', 'Uma linha reta no papel. A oeste, tudo seria da Espanha. Ninguém sabia dizer onde ela passava no chão.'], ['1750', 'Madri', 'Rios e serras no lugar da reta. O oeste e o Amazonas entram; os Sete Povos também.'], ['1777', 'Santo Ildefonso', 'Os Sete Povos ficam com a Espanha. O sul encolhe.'], ['hoje', 'depois de outros acordos', 'Os Sete Povos vieram em 1801; o Acre, em 1903. O resto lembra muito 1750.']];
  cena(el, [{ id: 'k', r: 'Acordo', op: D.map(x => x[0]), v: 0 }], s => {
    const L = (l, c, w, t) => `<polyline points="${l.map(x => x.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"${t ? ` stroke-dasharray="${t}"` : ''}/>`; let g = p.base; p.ln.forEach((l, i) => { if (i != s.k) g += L(l, '#8E9AA8', 1.3, '4 4'); }); g += L(p.ln[s.k], VM, 3.4);
    return { f: [340, p.h, g], n: `<b>${D[s.k][0]}: ${D[s.k][1]}.</b> ${D[s.k][2]} <span class="muted">Traços simplificados. Em todos eles, a linha corta terras de povos que não foram consultados.</span>` };
  });
};
HW.pop29 = function (el, p) {
  const RG = [['1872', [3, 47, 41, 7, 2]], ['2022', [8, 27, 42, 15, 8]]], NM = ['Norte', 'Nordeste', 'Sudeste', 'Sul', 'Centro-Oeste'], CR = [['brancos', '#E9C9A6', 38, 44], ['pardos', '#C98A5A', 38, 45], ['pretos', '#5B3A1E', 20, 10], ['indígenas', '#B4232A', 4, 1], ['amarelos', '#F6C445', 0, 0]];
  cena(el, [{ id: 'e', r: 'Censo', op: ['1872', '2022'], v: 0 }, { id: 'k', r: 'Pergunta', op: ['onde moravam?', 'como se declaravam?'], v: 0 }], s => {
    if (s.k) { let g = R(0, 0, 360, 176, '#F4F1E8'), i = 0; CR.forEach(c => { for (let j = 0; j < c[2 + s.e]; j++) { g += C(22 + (i % 20) * 16.6, 18 + Math.floor(i / 20) * 23, 6.600, c[1], NV, .8); i++; } }); CR.slice(0, 4).forEach((c, j) => { g += C(20 + j * 86, 150, 7, c[1], NV, 1) + T(31 + j * 86, 155, c[0], { a: 'start', fs: 12 }); }); return { f: [360, 176, g], n: (s.e ? '<b>2022:</b> pela primeira vez, os pardos são o maior grupo. Amarelos, de origem asiática, são menos de 1 em cada 100: não chegam a uma bolinha.' : '<b>1872:</b> quase 6 em cada 10 eram pretos ou pardos. Indígenas foram contados como caboclos. Ainda não havia imigração japonesa: ela começa em 1908.') + ' <span class="muted">Cada bolinha: 1 em cada 100 pessoas, com arredondamento.</span>' }; }
    let g = p.base; RG[s.e][1].forEach((n, r) => { const c = p.rg[r]; for (let i = 0; i < n; i++) { const a = i * 2.4, d = 4.600 * Math.sqrt(i); g += C(c[0] + d * Math.cos(a), c[1] + d * Math.sin(a), 3.300, ['#1F7A5C', '#F0781E', '#2457D6', '#7A4BB5', '#B4232A'][r], '#fff', .6); } });
    return { f: [340, p.h, g], n: `<b>${RG[s.e][0]}.</b> De cada 100 pessoas: ` + NM.map((x, i) => `${x} ${RG[s.e][1][i]}`).join(', ') + '. ' + (s.e ? 'O interior e o norte cresceram, mas a costa ainda pesa.' : 'Três séculos de açúcar, ouro e café explicam o desenho.') + ' <span class="muted">Em 1872, quase 10 milhões de pessoas; muitos povos indígenas ficaram fora da conta. Em 2022, 203 milhões.</span>' };
  });
};
HW.dilema29 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
