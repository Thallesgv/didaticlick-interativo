// DidatiClick · História H03: simulações próprias (nível do mar, rotas, perito, DNA, jangada, gigantes, rebanho, sambaqui)
HW.mar = function (el) {
  cena(el, [{ id: 'n', r: 'Mar abaixo do atual', a: 0, b: 130, v: 0, u: 'm' }], s => {
    const y = 60 + s.n, seco = s.n >= 50;
    return { f: [360, 210, R(0, 0, 360, 210, '#EAF3FC') + R(0, y, 360, 210 - y, '#8FBCE6') + Pg([[0, 40], [70, 46], [110, 76], [150, 108], [210, 110], [250, 78], [290, 46], [360, 40], [360, 210], [0, 210]], '#D8BE90', '#8A6414', 2) + T(8, 32, 'Ásia', { a: 'start' }) + T(352, 32, 'América', { a: 'end' }) + (seco ? T(180, 98, '🚶 🚶 🦣', { fs: 20 }) : T(180, 54, '🌊', { fs: 16 })) + T(180, 196, seco ? 'Beríngia: terra seca' : `faltam ${50 - s.n} m para aparecer`, { fs: 13 })], n: s.n == 0 ? 'Hoje: o estreito tem uns 50 metros de fundo e cerca de 85 km de largura.' : !seco ? 'O gelo cresce em terra, e o mar baixa.' : s.n < 110 ? 'A passagem apareceu. Quanto mais o mar baixa, mais larga ela fica.' : 'Auge do gelo, há uns 20 mil anos: uma planície de mais de mil quilômetros de largura. <span class="muted">Corte sem escala.</span>' };
  });
};
HW.rotas = function (el, p) {
  cena(el, [{ id: 'r', r: 'Rota', op: ['pelo interior', 'pela costa'], v: 0 }, { id: 'k', r: 'Avanço por geração', a: 20, b: 300, v: 100, st: 10, u: 'km' }, { id: 'q', r: 'Partida, em mil anos atrás', a: 13, b: 20, v: 16 }], s => {
    const P = s.r ? p.r2 : p.r1, km = s.r ? 16000 : 6000, an = km / s.k * 25, fim = s.q * 1000 - an, bloq = !s.r && s.q > 13;
    const g = p.svg[2] + `<polyline points="${(bloq ? P.slice(0, 3) : P).map(z => z.join(',')).join(' ')}" fill="none" stroke="${bloq ? VM : LR}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + (bloq ? T(P[2][0] + 26, P[2][1] + 4, '✖ gelo', { fs: 14, c: VM, a: 'start' }) : C(...P[P.length - 1], 6, VD, '#fff', 2));
    return { f: [p.svg[0], p.svg[1], g], n: bloq ? 'O corredor entre as geleiras ainda está fechado, ou sem comida. Mude a rota ou parta há 13 mil anos.' : `${fmt(km)} km ÷ ${s.k} km = ${fmt(Math.round(km / s.k))} gerações, ou <b>${fmt(Math.round(an))} anos</b>. ` + (fim > 0 ? `Chegada há uns ${fmt(Math.round(fim / 100) * 100)} anos.` : 'Nesse ritmo, ainda não teriam chegado hoje!') + (s.r ? ' Destino: sul do Chile.' : ' Destino: sul dos Estados Unidos.') };
  });
};
HW.perito = function (el) {
  const S = [['Clóvis', 13, 1], ['Naia', 13, 1], ['Lagoa Santa', 12, 1], ['Folsom', 12, 1], ['Monte Verde', 14.5, 2], ['White Sands', 22, 2], ['Santa Elina', 27, 3], ['Pedra Furada', 40, 4]], N = ['Só o que quase todos aceitam', 'Aceito datas em debate sério', 'Aceito com poucas confirmações', 'Aceito quase tudo'];
  cena(el, [{ id: 'e', r: 'Exigência', op: ['muito alta', 'alta', 'média', 'baixa'], v: 0 }], s => {
    const on = S.filter(x => x[2] <= s.e + 1), m = Math.max(...on.map(x => x[1])); let g = ''; S.forEach((x, i) => { const v = on.includes(x); g += T(96, 20 + i * 22, x[0], { a: 'end', fs: 12, c: v ? NV : '#9AA8C7' }) + R(102, 9 + i * 22, x[1] * 5, 15, v ? LR : '#E5E9F2', { r: 3 }) + T(108 + x[1] * 5, 21 + i * 22, String(x[1]).replace('.', ',') + ' mil', { a: 'start', fs: 11, c: v ? NV : '#9AA8C7' }); });
    return { f: [360, 186, g], n: `<b>${N[s.e]}.</b> A história da América começa há <b>${String(m).replace('.', ',')} mil anos</b> ou mais. ` + ['Seguro, mas talvez deixe de fora gente que existiu.', 'Entram Monte Verde, contestado em 2026, e White Sands, defendido por três métodos.', 'Entram as placas furadas de preguiça-gigante, em Mato Grosso.', 'Aqui o risco é chamar de ferramenta uma pedra que quebrou sozinha.'][s.e] };
  });
};
HW.dna = function (el) {
  const B = 'ACGTTAGCATCGGATCCATG', mu = (s, ix) => s.split('').map((c, i) => ix.includes(i) ? { A: 'G', C: 'T', G: 'A', T: 'C' }[c] : c).join(''), L = [['Naia, 13 mil anos', mu(B, [3])], ['Povo de Luzia', mu(B, [3, 9])], ['Indígena de hoje', mu(B, [3, 14])], ['Siberiano antigo', mu(B, [7, 11])], ['Europeu', mu(B, [0, 5, 7, 12, 17])], ['Australiano', mu(B, [1, 6, 10, 13, 16, 19])]];
  cena(el, [{ id: 'a', r: 'Primeira pessoa', op: L.map(x => x[0]), v: 1 }, { id: 'z', r: 'Segunda pessoa', op: L.map(x => x[0]), v: 2 }], s => {
    const x = L[s.a][1], y = L[s.z][1]; let g = '', n = 0; for (let i = 0; i < 20; i++) { const e = x[i] == y[i]; if (e) n++; g += R(8 + i * 17.2, 14, 15, 24, e ? '#E3F4E6' : '#FBE3E3', { r: 3 }) + T(15.5 + i * 17.2, 31, x[i], { fs: 13 }) + R(8 + i * 17.2, 46, 15, 24, e ? '#E3F4E6' : '#FBE3E3', { r: 3 }) + T(15.5 + i * 17.2, 63, y[i], { fs: 13, c: e ? NV : VM }); }
    return { f: [360, 104, g + T(180, 95, `${n} de 20 letras iguais`, { fs: 16, c: LR, w: 700 })], n: s.a == s.z ? 'É a mesma pessoa. Escolha duas diferentes.' : n >= 17 ? 'Parentesco próximo: ancestral comum mais recente.' : n >= 15 ? 'Parentesco mais distante.' : 'Ancestral comum bem mais antigo. Mas ainda somos todos da mesma espécie.' };
  });
  el.insertAdjacentHTML('beforeend', '<p class="muted">Sequências inventadas, só para mostrar como se compara. O DNA real tem 3 bilhões de letras.</p>');
};
HW.jangada = function (el, p) {
  cena(el, [{ id: 'd', r: 'Dias', a: 0, b: 160, v: 40 }, { id: 'k', r: 'Por dia', a: 20, b: 120, v: 68, st: 2, u: 'km' }], s => {
    const t = s.d * s.k, f = Math.min(1, t / 6900), P = p.rota, L = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1])), tot = L.reduce((a, b) => a + b); let r = f * tot, i = 0; while (i < L.length - 1 && r > L[i]) r -= L[i++]; const k = Math.min(1, r / L[i]), x = P[i][0] + (P[i + 1][0] - P[i][0]) * k, y = P[i][1] + (P[i + 1][1] - P[i][1]) * k;
    return { f: [p.svg[0], p.svg[1], p.svg[2] + `<polyline points="${P.slice(0, i + 1).concat([[x, y]]).map(z => z.join(',')).join(' ')}" fill="none" stroke="${LR}" stroke-width="3" stroke-dasharray="6 4"/>` + C(...P[P.length - 1], 5, VD, '#fff', 2) + T(P[P.length - 1][0] + 4, P[P.length - 1][1] + 20, 'Raroia', { fs: 12 }) + T(x, y + 6, '⛵', { fs: 20 })], n: f >= 1 ? `Chegou com ${fmt(6900)} km. Nesse ritmo leva ${Math.ceil(6900 / s.k)} dias. A Kon-Tiki levou 101.` : `${s.d} × ${s.k} = <b>${fmt(t)} km</b>. Faltam ${fmt(6900 - t)} km. Peixe-voador no convés e água de chuva no barril.` };
  });
};
HW.gigante = function (el) {
  const A = [['Preguiça-gigante', 6, 3.6, 4000, 'Comia folhas do alto das árvores.', 'quatro toneladas'], ['Gliptodonte', 3.2, 1.5, 1200, 'Tatu com casca rígida, como um carro pequeno.', ''], ['Dentes-de-sabre', 2.2, 1.2, 300, 'O Smilodon de Lund: o maior de todos os felinos desse tipo.', ''], ['Mastodonte', 5, 2.7, 5000, 'Parente dos elefantes, andava por quase toda a América do Sul.', ''], ['Toxodonte', 2.7, 1.5, 1400, 'Lembrava um rinoceronte sem chifre. Não deixou nenhum parente próximo vivo.', '']];
  cena(el, [{ id: 'a', r: 'Animal', op: A.map(x => x[0]), v: 0 }], s => {
    const x = A[s.a], e = 38, w = x[1] * e, h = x[2] * e, X = 16, Y = 170;
    return { f: [360, 190, R(0, Y, 360, 20, '#CDBB8E') + `<path d="M${X} ${Y} C${X} ${Y - h * 1.15} ${X + w * .55} ${Y - h * 1.2} ${X + w * .8} ${Y - h * .8} L${X + w} ${Y - h * .7} L${X + w} ${Y - h * .4} L${X + w * .82} ${Y - h * .35} L${X + w * .8} ${Y} H${X + w * .64} L${X + w * .6} ${Y - h * .25} H${X + w * .3} L${X + w * .28} ${Y}Z" fill="#8A6A45" stroke="${NV}" stroke-width="2"/>` + C(X + w * .9, Y - h * .6, 3, NV) + C(300, Y - 1.7 * e + 7, 7, LR) + Ln(300, Y - 1.7 * e + 14, 300, Y - 26, LR, 6) + Ln(300, Y - 26, 293, Y, LR, 5) + Ln(300, Y - 26, 307, Y, LR, 5) + T(300, Y - 1.7 * e - 6, 'você', { fs: 12 })], n: `<b>${x[0]}</b>: uns ${String(x[1]).replace('.', ',')} m de comprimento e ${fmt(x[3])} kg, o peso de ${Math.round(x[3] / 70)} pessoas de 70 kg. ${x[4]} <span class="muted">Silhueta simples; medidas aproximadas.</span>` };
  });
};
HW.rebanho = function (el) {
  cena(el, [{ id: 'c', r: 'Caçados por ano', a: 0, b: 10, v: 0 }, { id: 'f', r: 'Clima', op: ['bom', 'piorando'], v: 0 }], s => {
    let n = 200, P = [], fim = 0; for (let t = 0; t <= 200; t++) { P.push([30 + t * 1.55, 150 - Math.min(n, 320) * .4]); const K = s.f ? 300 - t * 1 : 300; n += n * .05 * (1 - n / K) - s.c; if (n < 2 && !fim) { fim = t + 1; } n = n < 2 ? 0 : n; }
    return { f: [360, 176, Ln(30, 150, 344, 150) + Ln(30, 150, 30, 16) + T(8, 74, '200', { a: 'start', fs: 11 }) + T(30, 168, '0', { fs: 11 }) + T(185, 168, '100 anos', { fs: 11 }) + T(330, 168, '200', { fs: 11 }) + `<polyline points="${P.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${fim ? VM : VD}" stroke-width="4"/>`], n: fim ? `Extintos em <b>${fim} anos</b>. ${s.c <= 3 ? 'Tão pouca caça, e mesmo assim acabou: o clima já os enfraquecia.' : 'O grupo não percebeu: cada um viu só um pedacinho da curva.'}` : `Depois de 200 anos restam uns <b>${Math.round(n)}</b>. ${s.c == 0 ? 'Sem caça, o rebanho acompanha o clima.' : 'Dá para caçar sem acabar, se for pouco.'}` };
  });
};
HW.morro = function (el) {
  cena(el, [{ id: 'k', r: 'Cresce por ano', a: 1, b: 30, v: 10, u: 'mm' }, { id: 'a', r: 'Anos', a: 0, b: 4000, v: 500, st: 50, fmt: v => fmt(v) }], s => {
    const h = s.k * s.a / 1000, H = Math.min(h, 40) * 3.6, w = 30 + H * 1.5, Y = 170; return { f: [360, 186, R(0, 0, 360, 186, '#E3F0FB') + R(0, Y, 360, 16, '#D8BE90') + `<path d="M${180 - w} ${Y} Q${180 - w * .4} ${Y - H} 180 ${Y - H} T${180 + w} ${Y}Z" fill="#EFE6D0" stroke="#8A6414" stroke-width="2"/>` + R(326, Y - 10.8, 20, 10.8, VM) + T(336, Y - 15, 'casa', { fs: 11 }) + T(12, 24, `${h.toFixed(1).replace('.', ',')} m`, { a: 'start', fs: 20, c: LR, w: 700 })], n: `${s.k} mm × ${fmt(s.a)} anos. São <b>${Math.round(s.a / 25)} gerações</b>. ` + (h > 40 ? 'Passou do maior já medido.' : h > 25 ? 'Altura de um prédio de dez andares, só com conchas, terra e paciência.' : h > 5 ? 'Quem começou nunca viu o morro assim.' : 'Ainda parece só um montinho na praia.') };
  });
};
