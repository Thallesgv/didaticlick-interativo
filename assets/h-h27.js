// DidatiClick · História H27: simulações próprias (tres27, fluxo27, porao27, leis27, rota27, dia27, pistas27, dilema27)
HW.tres27 = function (el) {
  const Q = [['Quem podia ser?', 'Qualquer povo: prisioneiro de guerra, endividado, criança abandonada.', 'Camponês nascido naquela terra.', 'Africanos e seus descendentes. A cor virou marca.'], ['Podia ser vendido?', 'Sim, no mercado.', 'Sozinho, não: ia junto com a terra.', 'Sim. E separado da família.'], ['E os filhos?', 'Nasciam escravizados, se a mãe era.', 'Nasciam servos.', 'Nasciam escravizados, por gerações.'], ['E quem ficava livre?', 'Em Roma, podia virar cidadão.', 'Fugindo para a cidade ou pagando.', 'Livre no papel; a cor continuava cobrada.'], ['Para que servia?', 'De tudo: mina, casa, escola, contas.', 'Sustentar o senhor da terra.', 'Produzir em massa para o mercado mundial.']], N = ['Antiga (Roma)', 'Servidão medieval', 'Moderna (Américas)'], K = ['#7A4BB5', '#1F7A5C', '#B4232A'];
  cena(el, [{ id: 'q', r: 'Pergunta', op: Q.map(x => x[0]), v: 0 }], s => {
    const q = Q[s.q]; let g = R(0, 0, 360, 96, '#F4F1E8'); [0, 1, 2].forEach(i => { const x = 62 + i * 118; g += C(x, 34, 11, ['#E9C9A6', '#E9C9A6', '#6B4028'][i], NV, 1.4) + Pg([[x - 17, 86], [x - 10, 48], [x + 10, 48], [x + 17, 86]], K[i], NV, 1.4) + (i == 1 ? R(x - 46, 84, 92, 7, '#8FB574', { s: NV, w: 1 }) : `<path d="M${x - 9} 76 q9 9 18 0" fill="none" stroke="#C9CED6" stroke-width="3"/>`); });
    return { f: [360, 96, g], n: `<b>${q[0]}</b><br>` + N.map((n, i) => `<b style="color:${K[i]}">${n}:</b> ${q[i + 1]}`).join('<br>') + '<br><span class="muted">Resumo: houve exceções em todos os lugares e épocas.</span>' };
  });
};
HW.fluxo27 = function (el) {
  const D = [13363, 50762, 61007, 152373, 352842, 315050, 488064, 719675, 1088908, 1471726, 1925314, 2008670, 1876992, 1770980, 225609];
  cena(el, [{ id: 'k', r: 'Período', a: 0, b: 14, v: 0, fmt: v => (1501 + v * 25) + '–' + (1525 + v * 25) }], s => {
    let g = R(0, 0, 360, 170, '#F4F1E8') + Ln(14, 146, 346, 146, NV, 1.5), ac = 0; D.forEach((d, i) => { const h = d / 2008670 * 124, x = 17 + i * 22; if (i <= s.k) ac += d; g += R(x, 146 - h, 18, h, i == s.k ? '#F0781E' : i < s.k ? '#6B4028' : '#DCD6C6', { s: NV, w: .8 }); if (i % 4 == 0) g += T(x + 9, 162, 1501 + i * 25 + '', { fs: 11.5 }); });
    const m = Math.round(D[s.k] / 1000), dia = Math.round(D[s.k] / 25 / 365); return { f: [360, 170, g], n: `<b>${m >= 1000 ? fmt(Math.round(m / 100) / 10) + ' milhões' : m + ' mil'} de pessoas</b> embarcadas em 25 anos: ` + (dia < 2 ? 'umas duas por dia.' : `umas <b>${dia} por dia</b>, todos os dias.`) + ` Somando tudo até aqui: ${fmt(Math.round(ac / 1e5) / 10)} milhões. ` + (s.k < 4 ? 'Portugueses e espanhóis começam.' : s.k < 8 ? 'Açúcar no Brasil e no Caribe; entram holandeses e ingleses.' : s.k < 12 ? 'O auge. Quase todas as potências lucram.' : s.k < 14 ? 'Ingleses e outros proíbem; Brasil e Cuba compram ainda mais.' : 'O fim, no contrabando.') + ' <span class="muted">Estimativas do projeto SlaveVoyages.</span>' };
  });
};
HW.porao27 = function (el) {
  cena(el, [{ id: 'n', r: 'Pessoas a bordo', a: 90, b: 450, v: 190, st: 10 }, { id: 't', r: 'Tamanho do navio', a: 110, b: 260, v: 110, st: 10, u: ' t' }], s => {
    let g = R(0, 0, 360, 160, '#5EA0DA') + `<path d="M14 80 Q40 18 110 18 H290 Q344 40 350 80 Q344 120 290 142 H110 Q40 142 14 80Z" fill="#C9A15C" stroke="${NV}" stroke-width="2"/>`; const e = Math.sqrt(s.t / 260), W = 270 * e, H = 100 * e, x0 = 180 - W / 2, y0 = 80 - H / 2; g += R(x0, y0, W, H, '#5B3A1E', { s: NV, w: 1.6, r: 4 });
    const c = Math.ceil(Math.sqrt(s.n * W / H)), l = Math.ceil(s.n / c); for (let i = 0; i < s.n; i++) g += C(x0 + (i % c + .5) * W / c, y0 + (Math.floor(i / c) + .5) * H / l, Math.min(3, W / c / 2.300), '#F6C445');
    const r = Math.round(s.n / s.t * 100) / 100; return { f: [360, 160, g], n: `<b>${fmt(r)} pessoas por tonelada.</b> ` + (r > 3 ? 'Muito acima até do que os traficantes ingleses costumavam fazer. O <i>Zong</i> estava aqui: 442 pessoas em 110 toneladas.' : r > 1.9 ? 'Mais do que o comum da época.' : 'Perto do comum nos navios ingleses: 1,75. O comum já era insuportável.') + ' <span class="muted">Cada ponto amarelo é uma pessoa. O retângulo escuro é o porão, em esquema.</span>' };
  });
};
HW.leis27 = function (el) {
  const L = [['1788', 'limite por navio', 'porão superlotado'], ['1791', 'seguro não paga quem foi jogado ao mar', 'morte que dá lucro'], ['1807', 'tráfico inglês proibido', 'novos sequestros'], ['1833', 'escravidão abolida nas colônias inglesas', 'trabalho forçado']];
  cena(el, [{ id: 'k', r: 'Ano', op: ['1783', '1788', '1791', '1807', '1833'], v: 0 }], s => {
    let g = R(0, 0, 360, 158, '#F4F1E8'); L.forEach((x, i) => { const X = 12 + i * 86, ok = i < s.k; g += R(X, 14, 78, 98, ok ? '#2D8659' : '#5B3A1E', { s: NV, w: 1.6, r: 3 }) + (ok ? T(X + 39, 76, '✕', { fs: 34, c: '#fff' }) : `<path d="M${X + 12} 112 V26 L${X + 52} 34 V120Z" fill="#B4232A" stroke="${NV}" stroke-width="1.3"/>`); x[2].split(' ').reduce((a, w) => { const u = a[a.length - 1]; (u + ' ' + w).trim().length > 13 ? a.push(w) : a[a.length - 1] = (u + ' ' + w).trim(); return a; }, ['']).forEach((t, j) => { g += T(X + 39, 128 + j * 13, t, { fs: 11 }); }); });
    return { f: [360, 158, g], n: (s.k ? `<b>${L[s.k - 1][0]}: ${L[s.k - 1][1]}.</b> ` : '<b>1783: o julgamento.</b> Nenhuma porta fechada. ') + `Portas da violência ainda abertas: <b>${4 - s.k}</b>. ` + ['Os juízes discutem quem paga, não quem matou.', 'Ainda se morre, com menos gente no porão.', 'O lucro com a morte sai da conta.', 'O contrabando continua, e outros países também.', 'Meio século depois do Zong. No Brasil, faltam mais 55 anos.'][s.k] };
  });
};
HW.rota27 = function (el, p) {
  const D = [['Senegâmbia', .76, [2, 4], 'Caribe, América do Norte; no século XVIII, também Maranhão e Pará.', 'Ayuba Diallo saiu daqui.'], ['Costa do Ouro', 1.21, [2], 'principalmente Caribe inglês.', 'Os castelos de pedra ainda estão lá, em Gana.'], ['Golfo do Benim', 2, [1, 2], 'Bahia, trocados sobretudo por fumo; e Caribe.', 'Uidá fica aqui. Baquaqua saiu desta região.'], ['Golfo de Biafra', 1.6, [2], 'Caribe inglês, na maior parte.', 'Muitos eram do povo igbo.'], ['Congo e Angola', 5.7, [0, 3, 2], 'Rio de Janeiro, Pernambuco e quase toda a América.', 'Quase metade de todo o tráfico.'], ['Moçambique', .54, [0], 'Rio de Janeiro, sobretudo no século XIX.', 'A viagem mais longa. O Camargo veio daqui.']];
  cena(el, [{ id: 'k', r: 'Partida', op: D.map(x => x[0]), v: 4 }], s => {
    const d = D[s.k], a = p.de[s.k]; let g = p.base; p.de.forEach((q, i) => { g += C(q[0], q[1], Math.sqrt(D[i][1]) * 8, i == s.k ? '#F0781E' : '#6B4028', NV, 1.2, i == s.k ? .95 : .55); });
    d[2].forEach((j, i) => { const b = p.pa[j], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + (s.k == 5 ? 46 : j == 2 || j == 4 ? -14 : 10); g += `<path d="M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}" fill="none" stroke="#B4232A" stroke-width="${i ? 2.2 : 4}" stroke-dasharray="${i ? '5 4' : ''}"/>` + C(b[0], b[1], 5, '#B4232A', '#fff', 1.5); });
    return { f: [340, p.h, g], n: `<b>${d[0]}: cerca de ${fmt(d[1])} ${d[1] >= 2 ? 'milhões' : 'milhão'} de pessoas</b>, ${Math.round(d[1] / 12.52 * 100)}% do total. Destino: ${d[3]} ${d[4]} <span class="muted">Estimativas arredondadas. Linha cheia: destino principal. Outros 0,7 milhão saíram de Serra Leoa e da costa vizinha.</span>` };
  });
};
HW.dia27 = function (el) {
  const D = [['um dia', 2], ['uma semana', 16], ['um mês', 71], ['um ano', 857]];
  cena(el, [{ id: 'k', r: 'Conte', op: D.map(x => x[0]), v: 0 }], s => {
    const n = D[s.k][1], c = n < 20 ? 8 : n < 100 ? 18 : 43, l = Math.ceil(n / c), e = Math.min(330 / c, 130 / l, 36); let g = R(0, 0, 360, 150, '#E9DFC9'); for (let i = 0; i < n; i++) g += C(180 - Math.min(n, c) * e / 2 + (i % c + .5) * e, 75 - l * e / 2 + (Math.floor(i / c) + .5) * e, e * .34, '#6B4028', n > 100 ? 'none' : NV, .8);
    return { f: [360, 150, g], n: `Em <b>${D[s.k][0]}</b>, umas <b>${n} pessoas</b> enterradas. ` + ['Quase todas jovens, recém-chegadas, sem ninguém que soubesse seu nome.', 'Um corpo sobre o outro, num terreno pequeno.', 'E o padre anotava só: preto novo, tal navio.', 'De 1824 a 1830, foram mais de 6 mil.'][s.k] + ' <span class="muted">Média: 6 000 enterros registrados em sete anos. Cada ponto é uma pessoa.</span>' };
  });
};
HW.pistas27 = function (el) {
  const P = [['Memória do quilombo', 1, 'Netos contam aos netos: aqui afundou um navio.'], ['Papéis de 1852', 1, 'Jornais e processos contam o desembarque e o afundamento do navio.'], ['Madeiras e casco', 2, 'Mergulhadores acham peças no lugar que a memória apontava.'], ['Magnetômetro', 1, 'O aparelho sente metal debaixo da lama.']];
  cena(el, P.map((x, i) => ({ id: 'p' + i, r: x[0], op: ['não', 'sim'], v: i ? 0 : 1 })), s => {
    let g = R(0, 0, 360, 130, '#8CB8E0') + R(0, 84, 360, 46, '#8A6A3A'), t = 0, n = 0; P.forEach((x, i) => { if (s['p' + i]) { t += x[1]; n++; } });
    g += `<g opacity="${.08 + t * .18}"><path d="M70 84 Q90 122 180 122 Q270 122 292 84Z" fill="#5B3A1E" stroke="${NV}" stroke-width="2"/>` + [110, 150, 190, 230].map(x => Ln(x, 86, x + 6, 118, '#C9A15C', 3)).join('') + Ln(180, 84, 180, 30, '#5B3A1E', 5) + '</g>' + R(30, 10, 300, 12, '#fff', { r: 6, s: NV, w: 1.2 }) + R(30, 10, 60 * t, 12, t == 5 ? '#2D8659' : '#F0781E', { r: 6 });
    return { f: [360, 130, g], n: (t == 0 ? '<b>Só lama.</b> Sem pista, ninguém nem procura.' : t == 5 ? '<b>As quatro se encaixam.</b> Agora dá para dizer: é o Camargo, com muita segurança.' : `<b>${n} ${n > 1 ? 'pistas' : 'pista'}.</b> ` + P.filter((x, i) => s['p' + i]).map(x => x[2]).join(' ')) + (s.p0 && t < 5 ? ' Sem a memória do quilombo, não se saberia onde mergulhar.' : '') + ' <span class="muted">A barra mostra a confiança, num modelo simples.</span>' };
  });
};
HW.dilema27 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
