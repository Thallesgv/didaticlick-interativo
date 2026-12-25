// DidatiClick · História H41: simulações próprias (voto41, federa41, idade41, cabana41, segredo41, balaio41, carta41, tomba41, dilema41)
HW.voto41 = function (el) {
  cena(el, [{ id: 'r', r: 'Renda exigida', op: ['nenhuma', '100 mil-réis', '200 mil-réis'], v: 1 }, { id: 'm', r: 'Mulheres votam', op: ['não', 'sim'], v: 0 }, { id: 'e', r: 'Escravizados votam', op: ['não', 'sim'], v: 0 }], s => {
    let n = 0, g = R(0, 0, 360, 146, '#F4F1E8'); for (let i = 0; i < 100; i++) { const k = i * 37 % 100, cr = k < 38, es = k >= 38 && k < 62, mu = i % 2 == 0, rica = (k * 7) % 10, rend = es ? 0 : rica; let v = !cr && (!mu || s.m) && (!es || s.e) && (s.r == 0 || (es ? 0 : s.r == 1 ? rend >= 4 : rend >= 7)); if (v) n++; const x = 18 + (i % 20) * 17, y = 18 + Math.floor(i / 20) * 21; g += C(x, y, cr ? 4.6 : 6.6, v ? VD : es ? '#8C6A3A' : cr ? '#D9D3C4' : '#fff', NV, 1); } g += T(180, 134, 'verde: vota · marrom: escravizado · pequeno: criança', { fs: 11.5 });
    return { f: [360, 146, g], n: `<b>${n}</b> de 100 votam. ` + (n < 16 ? 'E chamavam isso de vontade da nação.' : n < 40 ? 'Melhorou. Quem ficou de fora percebeu?' : 'Perto do que temos hoje, quase dois séculos depois.') + ' <span class="muted">Vila inventada.</span>' };
  });
};
HW.federa41 = function (el) {
  cena(el, [{ id: 'i', r: 'Imposto que vai ao Rio', a: 0, b: 100, v: 60, st: 5, u: '%' }, { id: 'g', r: 'Quem escolhe o presidente da província', op: ['o Rio', 'a província'], v: 0 }, { id: 'd', r: 'Distância do Rio', a: 1, b: 30, v: 12, u: ' dias' }], s => {
    const raiva = Math.min(100, Math.round(s.i * .7 + (s.g ? 0 : 22) + s.d * .6)), uni = Math.min(100, Math.round(20 + s.i * .6 + (s.g ? 0 : 25))), B = (y, v, t, c) => T(20, y - 6, t, { a: 'start', fs: 13 }) + R(20, y, 320, 18, '#fff', { s: NV, w: 1.3 }) + R(20, y, 3.2 * v, 18, c);
    return { f: [360, 124, R(0, 0, 360, 124, '#F6DDB0') + B(28, raiva, 'raiva na província', VM) + B(82, uni, 'força do governo central', AZ)], n: (raiva > 65 ? '<b>Revolta provável.</b> ' : raiva > 40 ? 'Reclamações, jornais, reuniões à noite. ' : 'Província calma. ') + (uni < 40 ? 'O Rio não tem dinheiro nem para mandar navios.' : 'O Rio tem força para impor.') + (s.d > 20 ? ' A ordem chega quando o problema já mudou.' : '') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.idade41 = function (el) {
  cena(el, [{ id: 'm', r: 'Idade mínima', a: 10, b: 25, v: 18, u: ' anos' }], s => {
    const f = 1826 + s.m - .1, X = a => 24 + (a - 1830) * 14.4, RV = [[1835, 'Cabanagem, Malês, Farrapos'], [1838, 'Balaiada'], [1842, 'liberais de SP e MG'], [1848, 'Praieira']], fim = Math.min(1852, f); let g = R(0, 0, 360, 150, '#F4F1E8') + R(X(1831.3), 26, X(fim) - X(1831.3), 24, '#D9A441', { s: NV, w: 1.4 }) + (fim < 1852 ? R(X(fim), 26, X(1853) - X(fim), 24, VD, { s: NV, w: 1.4 }) : '') + T(X(1831.3), 19, 'regentes', { a: 'start', fs: 12.5 }) + T(X(1853), 19, 'Pedro II', { a: 'end', fs: 12.5 }); RV.forEach((r, i) => { const y = 72 + (3 - i) * 19; g += Ln(X(r[0]), 50, X(r[0]), y - 4, VM, 1.4) + C(X(r[0]), y - 4, 4, VM) + T(X(r[0]) + (i > 2 ? -8 : 8), y, r[0] + ': ' + r[1], { a: i > 2 ? 'end' : 'start', fs: 11 }); });
    const n = RV.filter(r => r[0] < f).length; return { f: [360, 150, g], n: `Ele assume em <b>${Math.floor(f)}</b>, com ${s.m} anos. ` + (s.m == 18 ? 'Era o que a lei dizia.' : s.m == 14 ? '<b>Foi o que fizeram</b>, em julho de 1840, passando por cima da lei.' : s.m < 14 ? 'Você entregaria um exército a essa pessoa?' : 'Os regentes agradecem.') + ` Revoltas durante a regência: ${n} de 4 datas.` };
  });
};
HW.cabana41 = function (el) {
  cena(el, [{ id: 'a', r: 'Anos de guerra', a: 0, b: 8, v: 5 }, { id: 'f', r: 'Roças queimadas', a: 0, b: 100, v: 50, st: 10, u: '%' }, { id: 'p', r: 'Perdão', op: ['só no fim', 'desde o início'], v: 0 }], s => {
    const anos = s.p ? Math.min(s.a, 2) : s.a, m = Math.min(90, Math.round(anos * (3 + s.f * .08))), fo = Math.min(100 - m, Math.round(anos * 4)); let g = R(0, 0, 360, 146, '#DCE8D0'); for (let i = 0; i < 100; i++) { const k = i * 37 % 100; g += C(18 + (i % 20) * 17, 18 + Math.floor(i / 20) * 21, 6.6, k < m ? '#3A3A44' : k < m + fo ? '#D9A441' : VD, NV, 1); } g += T(180, 134, 'preto: mortos · amarelo: fugidos no mato', { fs: 12.5 });
    return { f: [360, 146, g], n: `De cada 100, <b>${m}</b> morrem e ${fo} se escondem. ` + (m >= 30 && m <= 40 ? '<b>Perto do que se calcula para o Pará.</b>' : m > 40 ? 'Quem vai plantar depois?' : m ? 'Menos do que houve de fato.' : 'Sem guerra. E as queixas?') + (s.p && s.a > 2 ? ' O perdão cedo encurtou tudo.' : '') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.segredo41 = function (el) {
  cena(el, [{ id: 'n', r: 'Quantos sabem', a: 5, b: 600, v: 300, st: 5 }, { id: 'd', r: 'Dias até a data', a: 1, b: 60, v: 10 }, { id: 'c', r: 'Regra', op: ['cada um sabe tudo', 'cada grupo sabe a sua parte'], v: 1 }], s => {
    const p = s.c ? .000025 : .00015, q = Math.pow(1 - p, s.n * s.d), v = Math.round(q * 100), f = Math.round(s.n / 6); let g = R(0, 0, 360, 128, '#26305A') + T(20, 24, 'chance de ninguém contar', { a: 'start', c: '#fff', fs: 13 }) + R(20, 32, 320, 20, '#3A4570', { s: '#fff', w: 1.2 }) + R(20, 32, 3.2 * v, 20, v > 50 ? '#7FD0A0' : LR) + T(20, 80, 'força na rua', { a: 'start', c: '#fff', fs: 13 }) + R(20, 88, 320, 20, '#3A4570', { s: '#fff', w: 1.2 }) + R(20, 88, 3.2 * f, 20, '#F6C445');
    return { f: [360, 128, g], n: `Segredo intacto: <b>${v}%</b>. ` + (v > 70 && f < 30 ? 'Seguro. E fraco demais para vencer.' : v < 30 ? 'Alguém ama alguém, tem medo, comenta. Não é preciso traidor.' : 'É aqui que todo plano vive: entre a força e a boca.') + ' <span class="muted">Modelo inventado: cada pessoa tem, por dia, uma chance minúscula de contar.</span>' };
  });
};
HW.balaio41 = function (el) {
  cena(el, [{ id: 'p', r: 'Perdão para', op: ['ninguém', 'só os livres', 'todos'], v: 1 }, { id: 'c', r: 'Ajudar a caçar quilombolas', op: ['não pedir', 'exigir'], v: 1 }, { id: 't', r: 'Tropa do governo', a: 1, b: 10, v: 6, u: ' mil' }], s => {
    const G0 = [['vaqueiros', 30, '#8C6A3A'], ['artesãos e roceiros', 40, '#1F7A5C'], ['quilombolas', 30, '#7A4BB5']], medo = 1 - s.t * .03, K = G0.map((e, i) => { let v = e[1] * medo; if (s.p == 2) v *= .25; else if (s.p == 1 && i < 2) v *= s.c ? .35 : .25; if (s.c && s.p == 1 && i == 2) v *= .75; return Math.round(v); }), tot = K.reduce((a, b) => a + b, 0); let g = R(0, 0, 360, 132, '#F6DDB0'); G0.forEach((e, i) => { const y = 14 + i * 38; g += T(20, y + 9, e[0], { a: 'start', fs: 13 }) + R(20, y + 14, e[1] * 7.6, 15, '#fff', { s: NV, w: 1 }) + R(20, y + 14, K[i] * 7.6, 15, e[2]); });
    return { f: [360, 132, g], n: `Seguem lutando <b>${tot} de 100</b>. ` + (s.p == 0 ? 'Sem saída, todos lutam até o fim.' : s.p == 1 ? (s.c ? '<b>Foi o plano usado.</b> A união se quebrou, e sobrou o quilombo.' : 'Os livres vão para casa. Os quilombolas ficam sós.') : 'A guerra murcha. Os senhores protestam: perdão a fugitivos?') + ' <span class="muted">Modelo inventado.</span>' };
  });
};
HW.carta41 = function (el) {
  const D = [['m', 'Munição recolhida na véspera', 1.6], ['o', 'A carta com ordem de atacar os negros', 2.2], ['f', 'A carta apareceu pelas mãos de inimigos de Canabarro', -2], ['l', 'A liberdade dos lanceiros travava a paz', 1.3], ['s', 'O próprio Canabarro foi surpreendido', -1.2]];
  cena(el, D.map(d => ({ id: d[0], r: d[1], op: ['deixar fora', 'pesar'], v: d[0] == 'm' ? 1 : 0 })), s => {
    const v = D.reduce((a, d) => a + (s[d[0]] ? d[2] : 0), 0), a = Math.max(-.32, Math.min(.32, -v * .07)), dx = 110 * Math.cos(a), dy = 110 * Math.sin(a), n = D.filter(d => s[d[0]]).length; let g = R(0, 0, 360, 140, '#F4F1E8') + Ln(180, 40, 180, 122, '#7A5230', 6) + Ln(148, 124, 212, 124, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + [[-1, 'combinado', VM], [1, 'descuido', AZ]].map(e => { const x = 180 + e[0] * dx, y = 40 + e[0] * dy; return Ln(x, y, x - 40, y + 34, NV, 1.3) + Ln(x, y, x + 40, y + 34, NV, 1.3) + `<path d="M${x - 50} ${y + 34} Q${x} ${y + 78} ${x + 50} ${y + 34}Z" fill="${e[2]}" stroke="${NV}" stroke-width="1.5"/>` + T(x, y + 46, e[1], { fs: 11.5, c: '#fff' }); }).join('');
    return { f: [360, 140, g], n: (n == 0 ? 'Sem pistas, sem julgamento.' : n < 3 ? '<b>Cedo demais.</b> Quem escolhe só as pistas de que gosta já decidiu antes.' : v > 1.5 ? '<b>Pende para o acordo.</b> Muitos historiadores pensam assim.' : v < -.5 ? '<b>Pende para a surpresa.</b> É a versão dos defensores de Canabarro.' : '<b>Em dúvida.</b>') + ' <span class="muted">Os pesos são inventados. Os mortos, não.</span>' };
  });
};
HW.tomba41 = function (el) {
  cena(el, [{ id: 'd', r: 'Documentos', a: 0, b: 10, v: 3 }, { id: 'e', r: 'Entrevistas com moradores', a: 0, b: 40, v: 5, st: 5 }, { id: 'u', r: 'Uso depois', op: ['cerca e placa', 'visita e oficinas'], v: 0 }, { id: 'a', r: 'Anos esperando', a: 1, b: 20, v: 5 }], s => {
    const f = Math.min(100, Math.round(s.d * 6 + s.e * 1)), c = Math.max(5, 100 - s.a * 4), viva = Math.min(100, Math.round((s.u ? 60 : 15) + s.e * 1)), B = (x, v, t, k) => R(x, 14, 60, 90, '#fff', { s: NV, w: 1.4 }) + R(x, 104 - v * .9, 60, v * .9, k) + T(x + 30, 122, t, { fs: 12 });
    return { f: [360, 132, R(0, 0, 360, 132, '#E3EEDC') + B(40, f, 'provas', AZ) + B(150, c, 'conservação', VD) + B(260, viva, 'memória viva', LR)], n: (f < 40 ? '<b>Voltem com mais provas.</b> ' : c < 40 ? '<b>Aprovado, mas pouco restou.</b> ' : '<b>Aprovado.</b> ') + (viva < 40 ? 'Lugar protegido e mudo: ninguém sabe por quê.' : 'As pessoas sabem contar o que houve ali.') + (s.d > 6 && s.e < 10 ? ' Muito papel, pouca gente: quem ficou fora do arquivo?' : '') + ' <span class="muted">Modelo inventado.</span>' };
  });
};

HW.dilema41 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
