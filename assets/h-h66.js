// DidatiClick · História H66: simulações próprias (mapa66, ronda66, sangue66, condor66, censor66, salario66, nao66, dilema66)
HW.mapa66 = function (el) {
  const P = [['Brasil', 196, 8, 120, 74, 1964, 1985], ['Bolívia', 124, 40, 66, 38, 1971, 1978], ['Paraguai', 150, 84, 60, 30, 1954, 1989], ['Chile', 62, 60, 40, 100, 1973, 1990], ['Argentina', 106, 118, 74, 42, 1976, 1983], ['Uruguai', 190, 120, 62, 28, 1973, 1985]];
  cena(el, [{ id: 'a', r: 'Ano', a: 1953, b: 1991, v: 1970, fmt: v => String(v) }], s => {
    let n = 0, g = R(0, 0, 360, 168, '#D6E6F0'); const L = []; P.forEach(([t, x, y, w, h, i, f]) => { const on = s.a >= i && s.a <= f; if (on) { n++; L.push(t); } g += R(x, y, w, h, on ? '#3E4654' : '#CFE0B8', { s: NV, w: 1.2, r: 5 }) + T(x + w / 2, y + h / 2 + 4, t, { fs: 10.5, c: on ? '#fff' : NV }); });
    g += T(30, 36, s.a, { fs: 17 }) + T(290, 122, n, { fs: 30, c: n ? VM : VD }) + T(290, 140, 'de seis', { fs: 11 });
    return { f: [360, 168, g], n: (!n ? '<b>Nenhum aceso.</b> Não quer dizer que todos votassem. Quer dizer que ainda não começou, ou que já dá para contar.' : n == 6 ? '<b>Os seis.</b> Quem foge de um cai em outro.' : n == 1 ? `<b>${L[0]}, só.</b> Os vizinhos olham de longe. Alguns tomam nota.` : `<b>${L.join(', ')}.</b> Os generais se visitam. Falam muito de futebol.`) + ' <span class="muted">Mapa em blocos. Contam-se os governos de Stroessner, Banzer e Pinochet e as ditaduras de 1964 (Brasil), 1973 (Uruguai) e 1976 (Argentina). Alguns desses países tiveram outras.</span>' };
  });
};

HW.ronda66 = function (el) {
  cena(el, [{ id: 'm', r: 'Mulheres na praça', a: 1, b: 40, v: 13 }, { id: 'j', r: 'Andam em grupos de', a: 1, b: 6, v: 2 }, { id: 'p', r: 'O passo', op: ['paradas', 'andando'], v: 1 }], s => {
    const proib = s.j > 3 || (!s.p && s.m > 3), gr = Math.ceil(s.m / s.j); let g = R(0, 0, 360, 164, '#CFC6B0') + `<ellipse cx="130" cy="84" rx="98" ry="58" fill="none" stroke="#fff" stroke-width="16" opacity=".6"/>` + Pg([[122, 92], [130, 46], [138, 92]], '#fff') ;
    for (let i = 0; i < s.m; i++) { let x, y; if (s.p) { const k = Math.floor(i / s.j), d = i % s.j, a = k / gr * 2 * Math.PI - 1.2 + (d % 2) * .07, e = 1 + (d - (s.j - 1) / 2) * .055; x = 130 + 98 * e * Math.cos(a); y = 84 + 58 * e * Math.sin(a); } else { x = 90 + (i % 8) * 11; y = 104 + Math.floor(i / 8) * 10; } g += C(x, y, 5.2, '#fff', NV, 1.1) + C(x, y + 1, 2.4, '#C98F62'); }
    g += T(296, 50, gr, { fs: 26, c: AZ }) + T(296, 67, gr == 1 ? 'grupo' : 'grupos', { fs: 11 }) + R(244, 92, 104, 30, proib ? VM : VD, { r: 5 }) + T(296, 112, proib ? 'PROIBIDO' : 'PODE PASSAR', { fs: 12, c: '#fff' });
    return { f: [360, 164, g], n: (proib ? (s.p ? '<b>Grupo de mais de três.</b> Isso é reunião, diz o guarda. Conta com o dedo.' : '<b>Paradas, são uma reunião.</b> Circulem, diz o guarda. Ele acaba de inventar a roda.') : s.m == 1 ? '<b>Uma só.</b> Parece uma senhora esperando o ônibus.' : s.m >= 20 && s.p ? '<b>A lei está cumprida.</b> A praça está cheia. O guarda relê a lei.' : '<b>São só passantes.</b> Passam outra vez. E outra.') + ' <span class="muted">Regra da época, simplificada: grupos de mais de três eram proibidos.</span>' };
  });
};

HW.sangue66 = function (el) {
  cena(el, [{ id: 'a', r: 'Avós que doaram', a: 0, b: 4, v: 2 }, { id: 'm', r: 'Marcas comparadas', a: 2, b: 24, v: 8, st: 2 }, { id: 'q', r: 'A criança', op: ['é neta', 'não é neta'], v: 0 }], s => {
    const n = Math.round(s.m * s.a / 4), bate = s.q ? Math.round(n * .4) : n, ac = Math.pow(.4, n) * 100, cert = n ? 100 - ac : 0; let g = R(0, 0, 360, 168, '#F1F5F6'); const CO = ['#D9A15C', '#8CC5EC', '#9BC49A', '#E7B9A8'];
    [36, 84, 156, 204].forEach((x, i) => g += C(x, 26, 13, i < s.a ? CO[i] : '#fff', NV, 1.4) + T(x, 30, i < s.a ? '✓' : '?', { fs: 12 })); [60, 180].forEach(x => g += Ln(x - 24, 39, x, 58, '#9AA3AD', 1.2) + Ln(x + 24, 39, x, 58, '#9AA3AD', 1.2) + C(x, 68, 12, '#fff', '#9AA3AD', 1.4) + T(x, 72, '—', { fs: 12, c: '#9AA3AD' }) + Ln(x, 80, 120, 100, '#9AA3AD', 1.2)); g += C(120, 111, 14, '#F6C445', NV, 1.6);
    for (let i = 0; i < s.m; i++) g += R(16 + i * 14, 140, 10, 18, i < bate ? VD : i < n ? VM : '#fff', { s: NV, w: .9, r: 2 }); const nao = s.q && bate < n;
    g += T(292, 40, nao ? 'NÃO' : n ? (cert >= 99.99 ? '99,99%' : cert.toFixed(cert > 99 ? 2 : 0).replace('.', ',') + '%') : '?', { fs: 24, c: nao ? VM : cert > 99 ? VD : LR }) + T(292, 58, nao ? 'não é neta deles' : 'de certeza', { fs: 11 }) + T(292, 86, bate + ' de ' + n, { fs: 15 }) + T(292, 102, 'marcas explicadas', { fs: 10.5 });
    return { f: [360, 168, g], n: (!n ? '<b>Ninguém doou.</b> Restam o retrato e o palpite dos vizinhos.' : nao ? '<b>Não é ela.</b> A avó agradece, veste o casaco e pergunta pela próxima.' : cert >= 99 ? '<b>É ela.</b> Faltam os pais no desenho. A linha chegou assim mesmo.' : '<b>Talvez.</b> Talvez não basta para um juiz. Nem para uma avó, embora ela já saiba.') + ' <span class="muted">Modelo muito simplificado: verde, marca que os avós explicam; vermelho, marca que não explicam.</span>' };
  });
};

HW.condor66 = function (el) {
  cena(el, [{ id: 'a', r: 'Ano da fuga', a: 1973, b: 1979, v: 1974, fmt: v => String(v) }, { id: 'd', r: 'Foge do Chile para', op: ['Argentina', 'Brasil', 'Estados Unidos', 'México'], v: 0 }, { id: 'n', r: 'Documento', op: ['o seu', 'falso'], v: 0 }], s => {
    const dit = s.d == 0 ? s.a >= 1976 : s.d == 1, con = s.d == 0 ? s.a >= 1976 : s.d == 1 ? s.a >= 1976 : false; let r = 1 + (dit ? 1 : 0) + (con ? 2 : 0) + (s.d == 2 && s.a >= 1976 ? 1 : 0) + (s.n ? -1 : 0); if (s.d == 0 && s.a >= 1974 && s.a < 1976) r++; r = Math.max(0, Math.min(5, r)); const X = [96, 170, 250, 318], x = X[s.d]; let g = R(0, 0, 360, 156, '#E4DAC6') + R(14, 60, 58, 42, '#3E4654', { s: NV, w: 1.3, r: 5 }) + T(43, 85, 'Chile', { fs: 12, c: '#fff' });
    g += Ln(76, 80, 190, 80, NV, 2) + Pg([[190, 73], [204, 80], [190, 87]], NV) + C(132, 80, 9, '#F6C445', NV, 1.4) + (s.n ? T(132, 62, 'outro nome', { fs: 10.5 }) : T(132, 62, 'o próprio nome', { fs: 10.5 })) + R(212, 56, 134, 48, con ? '#3E4654' : dit ? '#8E9AA8' : '#CFE0B8', { s: NV, w: 1.3, r: 5 }) + T(279, 85, ['Argentina', 'Brasil', 'Estados Unidos', 'México'][s.d], { fs: 13, c: con ? '#fff' : NV }) + T(180, 26, s.a, { fs: 20 }) + T(120, 137, 'perigo', { fs: 11 }); for (let i = 0; i < 5; i++) g += R(150 + i * 22, 126, 17, 13, i < r ? VM : '#fff', { s: NV, w: 1, r: 2 });
    return { f: [360, 156, g], n: (s.d == 2 ? (s.a >= 1976 ? '<b>Longe também alcançam.</b> Em setembro de 1976 uma bomba matou Orlando Letelier em Washington.' : '<b>Longe.</b> Aprende-se a pedir café em outra língua.') : s.d == 3 ? '<b>México.</b> Fora do acordo. Dorme-se, e acorda-se às quatro.' : con ? '<b>As polícias trocam fichas.</b> A sua chegou antes de você.' : s.d == 0 ? '<b>Ainda há governo eleito.</b> Mas em 1974 mataram ali um general chileno exilado. Mude-se de calçada.' : '<b>Também é ditadura.</b> Aqui o procurado é outro, por enquanto.') + ' <span class="muted">Escala de perigo inventada. O acordo é de novembro de 1975; o Brasil entrou em 1976.</span>' };
  });
};

HW.censor66 = function (el) {
  const B = [['Elefante em greve', ['Os bichos se organizam.', 'O dono do circo perde.', 'Dá ideia às crianças.', 'Elefante é grande demais.'], 3], ['Pintura cubista', ['Cubismo lembra Cuba.', 'Violão partido: protesto?', 'Ninguém entende. Suspeito.', 'O autor era estrangeiro.'], 4], ['Cuba eletrolítica', ['Tem Cuba no título.', 'Fala de correntes.', 'Fala de polos opostos.', 'O leitor pode aprender.'], 5], ['Receitas de bolo', ['Manda bater os ovos.', 'Pede fermento.', 'Reparte em partes iguais.', 'A massa cresce.'], 8]];
  cena(el, [{ id: 'l', r: 'O livro', op: B.map(b => b[0]), v: 0 }, { id: 'm', r: 'Medo do censor', a: 0, b: 10, v: 5 }], s => {
    const b = B[s.l], n = Math.max(0, Math.min(4, Math.round((s.m - b[2] + 4) / 2))), pr = s.m >= b[2]; let g = R(0, 0, 360, 160, '#E8E2D2') + R(18, 22, 86, 116, ['#8CC5EC', '#D9A15C', '#9BC49A', '#E7B9A8'][s.l], { s: NV, w: 1.6, r: 4 }); b[0].split(' ').forEach((w, i) => g += T(61, 62 + i * 17, w, { fs: 11.5 }));
    b[1].forEach((t, i) => g += R(124, 22 + i * 25, 222, 20, i < n ? '#fff' : '#DDD6C4', { s: i < n ? NV : '#C2BAA6', w: 1, r: 3 }) + (i < n ? T(132, 36 + i * 25, t, { fs: 11.5, a: 'start' }) : '')); g += `<g transform="rotate(-9 61 116)">` + R(22, 106, 78, 20, pr ? VM : VD, { r: 3 }) + T(61, 120, pr ? 'PROIBIDO' : 'LIBERADO', { fs: 11.5, c: '#fff' }) + '</g>' + T(235, 142, n + (n == 1 ? ' motivo anotado' : ' motivos anotados'), { fs: 11 });
    return { f: [360, 160, g], n: (s.l == 3 && pr ? '<b>Proibiram o bolo.</b> Com medo bastante, qualquer página serve.' : pr ? '<b>Proibido.</b> O livro não mudou uma vírgula. Quem mudou foi a mesa.' : n ? '<b>Liberado, com anotações.</b> Alguém as lerá em outro dia, com mais medo.' : '<b>Liberado.</b> Ele leu até o fim e riu. Não contou a ninguém.') + ' <span class="muted">Os três primeiros assuntos foram mesmo perseguidos, na Argentina ou no Chile. Os motivos anotados são inventados, menos os de Cuba.</span>' };
  });
};

HW.salario66 = function (el) {
  const G = [['Allende', 89.7], ['Pinochet', 81.9], ['Aylwin', 99.8], ['Frei', 123.4], ['Lagos', 134.4]];
  cena(el, [{ id: 'g', r: 'Governo', op: G.map(x => x[0]), v: 1 }, { id: 'f', r: 'Pessoas na família', a: 1, b: 8, v: 5 }], s => {
    const v = G[s.g][1], p = v / s.f; let g = R(0, 0, 360, 162, '#F6F2E8'); G.forEach(([t, x], i) => { const h = x * .72; g += R(16 + i * 40, 126 - h, 28, h, i == s.g ? (x < 100 ? VM : VD) : '#C9CED4', { s: NV, w: 1 }) + T(30 + i * 40, 140, t, { fs: 9 }); }); g += Ln(10, 54, 212, 54, NV, 1.3) + T(110, 156, 'linha: o salário de 1970 = 100', { fs: 10 });
    const n = Math.round(p / 5); for (let i = 0; i < n; i++) g += `<ellipse cx="${238 + (i % 6) * 20}" cy="${60 + Math.floor(i / 6) * 16}" rx="8.5" ry="5.5" fill="#D9A15C" stroke="${NV}" stroke-width="1"/>`; g += T(288, 22, Math.round(p) + ' pães', { fs: 17, c: AZ }) + T(288, 38, 'para cada pessoa', { fs: 10.5 });
    return { f: [360, 162, g], n: (s.g == 1 ? '<b>Abaixo de 1970, na média do governo.</b> A televisão mostra vitrines. São bonitas e acendem à noite.' : s.g == 0 ? '<b>Também abaixo.</b> Os aumentos do começo sumiram com os preços do fim.' : s.g == 2 ? '<b>Voltou quase ao ponto de partida.</b> Levou vinte anos.' : '<b>Acima.</b> Agora há sindicato e voto. Não explicam tudo, mas ajudam a pedir.') + ' <span class="muted">Média do salário real em cada governo. Os pães são uma suposição: cem por semana com o salário de 1970; cada desenho vale cinco.</span>' };
  });
};

HW.nao66 = function (el) {
  cena(el, [{ id: 'h', r: 'Horas de propaganda do sim', a: 0, b: 18, v: 12 }, { id: 'm', r: 'Têm medo', a: 0, b: 90, v: 40, st: 10, fmt: v => v + '%' }, { id: 'v', r: 'O voto', op: ['secreto', 'de mão erguida'], v: 0 }], s => {
    const q = 66 - s.h * .6, nao = Math.round(s.v ? q * (1 - s.m / 100 * .8) : q * (1 - s.m / 100 * .08)); let g = R(0, 0, 360, 164, '#EFEDE4'); for (let i = 0; i < 100; i++) { const x = 18 + (i % 20) * 11, y = 26 + Math.floor(i / 20) * 24, n = i < nao; g += C(x, y, 4.6, n ? AZ : LR, NV, .8) + (s.v && !n ? Ln(x + 3, y - 3, x + 5, y - 13, NV, 1.6) : ''); }
    g += T(296, 40, 'NÃO', { fs: 13, c: AZ }) + T(296, 66, nao + '%', { fs: 24, c: AZ }) + T(296, 96, 'SIM', { fs: 13, c: LR }) + T(296, 122, 100 - nao + '%', { fs: 24, c: LR }) + T(124, 152, s.v ? 'querem o não: ' + Math.round(q) + ' em cem' : 'atrás da cortina', { fs: 11 });
    return { f: [360, 164, g], n: (s.v && nao < 50 && q > 50 ? '<b>Ganha o sim.</b> Cada um olha a mão do vizinho antes de erguer a sua. Todos acham que são os únicos.' : nao > 50 ? '<b>Ganha o não.</b> O rádio lê o resultado com a mesma voz com que pedia o contrário.' : nao == 50 ? '<b>Empate.</b> Procuram uma urna que falta.' : '<b>Ganha o sim.</b> De tanto ouvir, acreditaram, ou se cansaram.') + ' <span class="muted">Cidade inventada. O segredo do voto protege quem tem medo.</span>' };
  });
};

HW.dilema66 = function (el, p) {
  cena(el, [{ id: 'q', r: 'Caso', op: p.casos.map(x => x[0]), v: 0 }, { id: 'v', r: 'Seu peso', a: 0, b: 10, v: 5, fmt: v => v < 5 ? 'lado A' : v > 5 ? 'lado B' : 'em dúvida' }], s => {
    const c = p.casos[s.q], a = (s.v - 5) * 3.2 * Math.PI / 180, L = 120, dx = L * Math.cos(a), dy = L * Math.sin(a), pr = (x, y, t, k) => Ln(x, y, x - 24, y + 42, NV, 1.4) + Ln(x, y, x + 24, y + 42, NV, 1.4) + `<path d="M${x - 32} ${y + 42} Q${x} ${y + 66} ${x + 32} ${y + 42}Z" fill="${k}" stroke="${NV}" stroke-width="1.6"/>` + T(x, y + 56, t, { fs: 13, c: '#fff' });
    return { f: [360, 150, R(0, 0, 360, 150, '#F4F1E8') + Ln(180, 40, 180, 136, '#7A5230', 6) + Ln(148, 138, 212, 138, '#7A5230', 6) + Ln(180 - dx, 40 - dy, 180 + dx, 40 + dy, '#7A5230', 5) + C(180, 40, 6, '#D9A441', NV, 1.5) + pr(180 - dx, 40 - dy, 'A', AZ) + pr(180 + dx, 40 + dy, 'B', LR)], n: `<b>${c[1]}</b><br><b style="color:${AZ}">A.</b> ${c[2]}<br><b style="color:#B4570A">B.</b> ${c[3]}<br><span class="muted">Não há gabarito. Diga o seu lado e o argumento do outro que mais incomoda você.</span>` };
  });
};
