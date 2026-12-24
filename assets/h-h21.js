// DidatiClick · História H21: simulações próprias (cofre21, folheto21, igrejas21, mundo21, censo21, dilema21)
HW.cofre21 = function (el) {
  cena(el, [{ id: 'n', r: 'Compradores', a: 20, b: 600, v: 200, st: 20 }, { id: 'p', r: 'Preço', a: 1, b: 10, v: 3 }], s => {
    const t = s.n * s.p, m = t / 2, h = 12 + 74 * Math.sqrt(m / 3000); let g = R(0, 0, 360, 176, '#F4F1E8') + R(140, 18, 80, 48, '#8E5A2A', { s: NV, w: 1.8, r: 4 }) + R(162, 24, 36, 5, NV) + T(180, 52, fmt(t), { fs: 15, c: '#fff' }) + Pg([[140, 44], [92, 66], [92, 60], [140, 34]], '#D9A441', NV, 1) + Pg([[220, 44], [268, 66], [268, 60], [220, 34]], '#D9A441', NV, 1);
    [[86, 'arcebispo e banqueiros', VM], [274, 'basílica em Roma', AZ]].forEach(q => { g += R(q[0] - 34, 154 - h, 68, h, '#D9A441', { s: NV, w: 1.6, r: 3 }); for (let y = 154 - h + 8; y < 152; y += 8) g += Ln(q[0] - 34, y, q[0] + 34, y, '#A97A22', 1); g += T(q[0], 146 - h, fmt(m), { fs: 14, c: q[2] }) + T(q[0], 170, q[1], { fs: 12, c: q[2] }); });
    return { f: [360, 176, g], n: `${fmt(s.n)} pessoas × ${s.p} = <b>${fmt(t)} moedas</b>. Metade, ${fmt(m)}, paga a dívida que Alberto fez para virar arcebispo. ` + (s.p > 6 ? 'Com preço alto, só rico salva a alma?' : 'Os compradores acham que tudo vai para a basílica.') + ' <span class="muted">Números inventados; a divisão ao meio é real.</span>' };
  });
};
HW.folheto21 = function (el) {
  cena(el, [{ id: 'p', r: 'Prensas', a: 1, b: 8, v: 3 }, { id: 'd', r: 'Dias', a: 1, b: 14, v: 5 }, { id: 'o', r: 'Ouvintes por folheto', a: 1, b: 20, v: 8 }], s => {
    const f = s.p * 200 * s.d, o = f * s.o, k = Math.min(200, Math.round(o / 2500)); let g = R(0, 0, 360, 164, '#F4F1E8'); for (let i = 0; i < 200; i++) { const x = 14 + i % 25 * 13.8, y = 16 + Math.floor(i / 25) * 17; g += C(x, y, 5, i < k ? LR : '#E1DACA') + Pg([[x - 5, y + 12], [x + 5, y + 12], [x, y + 4]], i < k ? LR : '#E1DACA'); }
    return { f: [360, 164, g], n: `<b>${fmt(f)} folhetos</b> e até <b>${fmt(o)} ouvintes</b>. Cada bonequinho vale 2 500 pessoas. ` + (s.o < 3 ? 'Se cada um lê só para si, a ideia anda devagar: pouca gente sabia ler.' : 'Lido em voz alta na taverna, um papel vale por muitos.') + ' <span class="muted">Supõe 200 folhetos por prensa, por dia.</span>' };
  });
};
HW.igrejas21 = function (el) {
  const L = [['Católica', 'O papa', 'Fé e obras, com os sacramentos', 'Latim', 'Não', 1, 1, '#B4232A'], ['Luterana', 'O príncipe da região', 'Só a fé', 'Alemão', 'Sim', 1, 0, AZ], ['Calvinista', 'Conselho de pastores e anciãos', 'Deus já escolheu', 'Língua do povo', 'Sim', 0, 0, VD], ['Anglicana', 'O rei ou a rainha', 'A fé, com bispos e ritos', 'Inglês', 'Sim', 1, 0, '#7A4BB5']];
  cena(el, [{ id: 'i', r: 'Igreja', op: L.map(x => x[0]), v: 0 }], s => {
    const d = L[s.i]; let g = R(0, 0, 360, 170, '#EFE6D2') + R(0, 142, 360, 28, '#C9B48C') + [30, 300].map(x => `<path d="M${x} 96 V52 Q${x} 26 ${x + 15} 26 Q${x + 30} 26 ${x + 30} 52 V96Z" fill="${d[6] ? '#E9A23B' : '#CFE3F4'}" stroke="${NV}" stroke-width="1.6"/>`).join('');
    if (d[5]) g += R(140, 108, 80, 36, '#fff', { s: NV, w: 1.6 }) + R(140, 108, 80, 7, d[7]) + Ln(180, 106, 180, 72, '#7A5230', 5) + Ln(167, 84, 193, 84, '#7A5230', 5) + [150, 210].map(x => R(x - 2.5, 90, 5, 18, '#fff', { s: NV, w: 1 }) + C(x, 87, 3, LR)).join(''); else g += R(156, 92, 48, 52, '#7A5230', { s: NV, w: 1.6 }) + R(150, 86, 60, 8, '#8E6338', { s: NV, w: 1.4 }) + Pg([[162, 86], [198, 86], [204, 74], [180, 79], [156, 74]], '#fff', NV, 1.3);
    if (d[6]) g += [92, 268].map((x, i) => R(x - 15, 118, 30, 26, '#D9CDB2', { s: NV, w: 1.3 }) + C(x, 78, 14, '#F6D27A') + Pg([[x - 13, 118], [x - 7, 88], [x + 7, 88], [x + 13, 118]], i ? '#2457D6' : '#8E5A2A', NV, 1.4) + C(x, 79, 8, '#E9C9A6', NV, 1.3)).join('');
    if (!d[5]) g += [[70, 144], [104, 144], [256, 144], [290, 144]].map(q => R(q[0] - 14, 132, 28, 7, '#8E6338', { s: NV, w: 1 })).join('');
    return { f: [360, 170, g], n: `<b>${d[0]}.</b> Quem manda: ${d[1].toLowerCase()}. Salvação: ${d[2][0].toLowerCase() + d[2].slice(1)}. Culto em: ${d[3][0].toLowerCase() + d[3].slice(1)}. Padre ou pastor casa? ${d[4]}. ` + ['Imagens, cores e altar: a igreja ensina pelos olhos.', 'O altar fica; o sermão e o canto crescem.', 'Paredes nuas: nada deve distrair da Palavra.', 'Um caminho do meio, que mudou de rei para rei.'][s.i] + ' <span class="muted">Resumo simplificado do século XVI.</span>' };
  });
};
HW.mundo21 = function (el, p) {
  const E = [[1531, 62, 66, 'México', 'Conta-se que a Virgem aparece a Juan Diego no Tepeyac.', VM], [1549, 152, 116, 'Bahia', 'Chegam os primeiros jesuítas, com Tomé de Sousa.', VM], [1557, 140, 140, 'Rio', 'Calvinistas de Genebra na ilha dos franceses.', AZ], [1585, 152, 116, 'Jaguaripe', 'Santidade: indígenas criam a própria igreja.', VD], [1620, 100, 42, 'Plymouth', 'Puritanos ingleses fundam uma colônia na América do Norte.', AZ], [1637, 170, 100, 'Recife', 'Sob os holandeses, calvinistas, católicos e judeus convivem por alguns anos.', AZ]];
  E.forEach((e, i) => { e[1] = p.pt[i][0]; e[2] = p.pt[i][1]; });
  cena(el, [{ id: 'a', r: 'Ano', a: 1530, b: 1640, v: 1557, fmt: v => v }], s => {
    const V = E.filter(e => e[0] <= s.a), u = V[V.length - 1]; let g = p.base; V.forEach(e => { g += Ln(p.o[0], p.o[1], e[1], e[2], e[5], 1.6, '5 4'); }); V.forEach(e => { g += C(e[1], e[2], e == u ? 7 : 4.5, e[5], '#fff', 1.6); }); if (u) g += R(u[1] + 10, u[2] - 11, u[3].length * 7.6 + 10, 19, '#fff', { s: u[5], w: 1.4, r: 9 }) + T(u[1] + 15 + u[3].length * 3.8, u[2] + 3, u[3], { fs: 12 });
    return { f: [360, p.h, g], n: u ? `<b>${u[0]}, ${u[3]}.</b> ${u[4]} <span class="muted">Vermelho: católicos. Azul: protestantes. Verde: criação indígena.</span>` : '1530: a Reforma ainda não atravessou o mar.' };
  });
};
HW.censo21 = function (el) {
  const G = ['católicos', 'evangélicos', 'sem religião', 'espíritas', 'umbanda e candomblé', 'outras religiosidades'], D = [[65.1, 21.6, 7.9, 2.2, .3, 2.7], [56.7, 26.9, 9.3, 1.8, 1, 4]], Q = [[65, 22, 8, 2, 0, 3], [57, 27, 9, 2, 1, 4]], K = [VM, AZ, '#6B7280', '#0E9AA7', VD, '#7A4BB5'];
  cena(el, [{ id: 'a', r: 'Censo', op: ['2010', '2022'], v: 1 }, { id: 'g', r: 'Grupo', op: G, v: 0 }], s => {
    let g = R(0, 0, 360, 170, '#F4F1E8'), i = 0; Q[s.a].forEach((n, k) => { for (let j = 0; j < n; j++, i++) { const x = 18 + i % 20 * 17, y = 16 + Math.floor(i / 20) * 31, c = k == s.g ? K[k] : K[k] + '44'; g += C(x, y, 5.4, c) + Pg([[x - 6.5, y + 19], [x + 6.5, y + 19], [x + 3, y + 6], [x - 3, y + 6]], c); } });
    const d = D[1][s.g] - D[0][s.g], z = v => v.toFixed(1).replace('.', ',');
    return { f: [360, 170, g], n: `<b style="color:${K[s.g]}">${G[s.g][0].toUpperCase() + G[s.g].slice(1)}: ${z(D[s.a][s.g])}%</b> em ${s.a ? 2022 : 2010}. De 2010 a 2022: ${d > 0 ? '+' : '−'}${z(Math.abs(d))} ${Math.abs(d) < 2 ? 'ponto' : 'pontos'}. ` + (Q[s.a][s.g] ? '' : 'Menos de meia pessoa em cem: some no desenho, mas são centenas de milhares. ') + '<span class="muted">IBGE, pessoas de 10 anos ou mais, arredondado para cem bonecos.</span>' };
  });
};
HW.dilema21 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
