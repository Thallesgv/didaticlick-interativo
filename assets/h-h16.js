// DidatiClick · História H16: simulações próprias (calendario, livro16, catedral, guido, horas, filtro)
HW.calendario = function (el) {
  const M = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'], F = ['Dia de Reis', 'Nossa Senhora das Candeias', 'Quaresma, tempo de jejum', 'Páscoa, em data móvel', 'Pentecostes, perto daqui', 'São João, com fogueira', 'São Tiago', 'Assunção de Maria', 'São Miguel, dia de pagar contas', 'São Lucas', 'Todos os Santos e Finados', 'Natal'], W = ['Podar e ficar perto do fogo', 'Consertar ferramentas', 'Arar', 'Semear', 'Cuidar da horta', 'Cortar o feno', 'Ceifar o trigo', 'Bater os grãos', 'Colher uva', 'Semear o trigo de inverno', 'Engordar porcos no bosque', 'Matar o porco e salgar'];
  cena(el, [{ id: 'm', r: 'Mês', a: 1, b: 12, v: 6 }], s => {
    const k = s.m - 1, P = (a, r) => [120 + r * Math.cos(a), 110 + r * Math.sin(a)]; let g = R(0, 0, 360, 220, '#F4F1E8');
    for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + i * Math.PI / 6 - Math.PI / 12, b = a + Math.PI / 6, p = P(a, 94), q = P(b, 94), c = P((a + b) / 2, 72); g += `<path d="M120 110 L${p.map(v => v.toFixed(1)).join(' ')} A94 94 0 0 1 ${q.map(v => v.toFixed(1)).join(' ')}Z" fill="${i == k ? LR : ['#DCE8F5', '#DDEBD0', '#F6E6B4', '#EBD3B8'][Math.floor(((i + 1) % 12) / 3)]}" stroke="#fff" stroke-width="2"/>` + T(c[0], c[1] + 4, M[i].slice(0, 3), { fs: 12, c: i == k ? '#fff' : NV }); }
    g += C(120, 110, 26, NV) + T(120, 115, 'ano', { fs: 13, c: '#fff' }) + ['inverno', 'primavera', 'verão', 'outono'].map((t, i) => R(236, 62 + i * 28, 16, 16, ['#DCE8F5', '#DDEBD0', '#F6E6B4', '#EBD3B8'][i], { s: '#9AA4B2', r: 3 }) + T(260, 75 + i * 28, t, { a: 'start', fs: 12 })).join('');
    return { f: [360, 220, g], n: `<b>${M[k]}</b>. Festa: <b>${F[k]}</b>. No campo: ${W[k].toLowerCase()}. <span class="muted">Norte da Europa; lá as estações são trocadas em relação às nossas.</span>` };
  });
};
HW.livro16 = function (el) {
  cena(el, [{ id: 'p', r: 'Páginas', a: 40, b: 800, v: 300, st: 20 }, { id: 't', r: 'Tamanho', op: ['de bolso', 'médio', 'gigante'], v: 1 }, { id: 'c', r: 'Copistas', a: 1, b: 6, v: 1 }], s => {
    const f = [8, 4, 2][s.t], pl = Math.ceil(s.p / (f * 2)), d = Math.ceil(s.p / [6, 4, 2][s.t] / s.c), n = Math.min(pl, 60); let g = R(0, 0, 360, 170, '#DDEBD0');
    for (let i = 0; i < n; i++) { const x = 24 + i % 15 * 22.5, y = 24 + Math.floor(i / 15) * 26; g += `<ellipse cx="${x}" cy="${y}" rx="8" ry="6" fill="#fff" stroke="${NV}"/>` + C(x + 8, y - 2, 3, NV); }
    g += Array.from({ length: s.c }, (_, i) => `<path d="M${30 + i * 34} 160 l4 -22 h12 l4 22z" fill="#4A2E63" stroke="${NV}"/>` + C(40 + i * 34, 131, 6, '#E9C9A6', NV, 1.2)).join('') + (pl > 60 ? T(330, 128, '+' + (pl - 60), { fs: 14 }) : '');
    return { f: [360, 170, g], n: `<b>${pl}</b> ${pl > 1 ? 'peles' : 'pele'} de carneiro e uns <b>${d}</b> dias de cópia${s.c > 1 ? `, com ${s.c} copistas dividindo as folhas` : ''}. ` + (pl > 150 ? 'Um rebanho inteiro numa estante!' : 'Fora a pintura, a costura e a capa.') + ' <span class="muted">Ritmo aproximado: de 2 a 6 páginas por dia.</span>' };
  });
};
HW.catedral = function (el) {
  cena(el, [{ id: 'h', r: 'Altura do teto', a: 10, b: 60, v: 24, st: 2, u: 'm' }, { id: 'e', r: 'Parede', op: ['grossa', 'fina com vidro'], v: 1 }, { id: 'a', r: 'Arcobotantes', op: ['nenhum', 'um andar', 'dois andares'], v: 1 }, { id: 'v', r: 'Vento', a: 0, b: 10, v: 2 }], s => {
    const lim = (s.e ? 14 : 24) + s.a * (s.e ? 18 : 8) - s.v * .6, cai = s.h > lim, q = s.h > lim - 4, H = s.h * 2.7, y = 186 - H, w = s.e ? 8 : 20, k = cai ? 9 : q ? 3 : 0; let g = R(0, 0, 360, 200, '#DCEBF7') + R(0, 186, 360, 14, '#C9BFA8');
    [-1, 1].forEach(d => { const X = 180 + d * 44, x2 = X + d * k; g += Pg([[X, 186], [X + d * w, 186], [x2 + d * w, y + 14], [x2, y + 14]], '#D9CDB2', NV, 1.6); if (s.e) g += Ln(X + d * 3, 176, x2 + d * 3, y + 30, AZ, 3, '10 6'); for (let i = 0; i < s.a; i++) { const b = y + 26 + i * H * .32, z = X + d * 58; g += R(Math.min(z, z + d * 14), Math.min(150, b + 8), 14, 186 - Math.min(150, b + 8), '#D9CDB2', { s: NV, w: 1.5 }) + `<path d="M${z} ${b + 26} Q${X + d * 34} ${b} ${x2 + d * w} ${b}" fill="none" stroke="#B9AB8A" stroke-width="7"/>`; } });
    g += cai ? `<path d="M${136 - k} ${y + 16} L162 ${y - 2} L170 ${y + 22} M${224 + k} ${y + 16} L200 ${y} L192 ${y + 26}" fill="none" stroke="${VM}" stroke-width="5"/>` + [150, 172, 196, 208].map((x, i) => R(x, 172 - i % 2 * 9, 13, 11, '#A9A295', { s: NV })).join('') : `<path d="M${136 - k} ${y + 16} Q150 ${y - 8} 180 ${y - 14} Q210 ${y - 8} ${224 + k} ${y + 16}" fill="none" stroke="${NV}" stroke-width="5"/>`;
    g += `<path d="M176 186 l1.6 -4.6 h4.8 l1.6 4.6z" fill="${LR}"/>` + C(180, 179, 1.9, NV);
    return { f: [360, 200, g], n: (cai ? '<b>Desabou!</b> O teto empurrou as paredes para fora. ' : q ? '<b>Rachaduras.</b> Está no limite. ' : '<b>De pé.</b> ') + (cai && s.a < 2 ? 'Tente mais apoio por fora.' : cai ? 'Nem os mestres de Beauvais conseguiram sem susto.' : s.e ? 'Parede fina, muita luz: isso é gótico.' : 'Paredes grossas, janelas pequenas: isso é românico.') + ' <span class="muted">Modelo simplificado.</span>' };
  });
};
HW.guido = function (el) {
  const N = ['ut', 'ré', 'mi', 'fá', 'sol', 'lá'], F = [262, 294, 330, 349, 392, 440], Y = i => 112 - i * 9; let sq = [], tk = [], n = 3, ax = null;
  const som = i => { try { ax = ax || new (window.AudioContext || window.webkitAudioContext)(); const o = ax.createOscillator(), g = ax.createGain(), t = ax.currentTime; o.type = 'triangle'; o.frequency.value = F[i]; g.gain.setValueAtTime(.3, t); g.gain.exponentialRampToValueAtTime(.001, t + .7); o.connect(g); g.connect(ax.destination); o.start(t); o.stop(t + .75); } catch (e) { } };
  el.innerHTML = '<div class="fig" id="fg"></div><p id="gi" class="muted"></p><div class="chips" id="gn"></div><div class="row" style="margin-top:10px"><button type="button" class="or" id="ok2">OK</button><button type="button" class="alt" id="ap">Apagar</button><button type="button" class="alt" id="ou">Ouvir</button></div><div id="gm"></div>';
  $('gn').innerHTML = N.map((t, i) => `<button type="button" data-i="${i}">${t}</button>`).join('');
  const go = () => { $('fg').innerHTML = SVG(360, 140, R(0, 0, 360, 140, '#F7EFD9') + [0, 1, 2, 3].map(i => Ln(16, 94 - i * 18, 344, 94 - i * 18, i == 2 ? VM : '#4A2E18', 1.6)).join('') + T(24, 134, 'ut fica abaixo da primeira linha', { a: 'start', fs: 11, w: 500 }) + sq.map((v, k) => { const x = 60 + k * 260 / Math.max(1, sq.length - 1); return (v == 0 ? Ln(x - 13, 112, x + 13, 112, '#4A2E18', 1.4) : '') + R(x - 7, Y(v) - 7, 14, 14, k < tk.length ? LR : NV); }).join('')); $('gi').innerHTML = `Você cantou: <b>${tk.map(i => N[i]).join(' ') || '…'}</b>`; };
  const novo = () => { sq = Array.from({ length: n }, (_, k) => rnd(0, 5)); tk = []; go(); };
  document.querySelectorAll('#gn button').forEach(b => b.onclick = () => { const i = +b.dataset.i; som(i); if (tk.length < sq.length) tk.push(i); go(); });
  $('ap').onclick = () => { tk = []; msg('gm', ''); go(); }; $('ou').onclick = () => sq.forEach((v, k) => setTimeout(() => som(v), k * 480));
  $('ok2').onclick = () => { if (tk.length < sq.length) return msg('gm', 'Toque uma sílaba para cada nota antes do OK. Cada degrau, linha ou espaço, é uma nota.', 'info'); const c = tk.every((x, i) => x == sq[i]); msg('gm', c ? `Certo: ${sq.map(i => N[i]).join(' ')}! Você cantou algo que nunca tinha ouvido. Guido ficaria feliz.` : `Era ${sq.map(i => N[i]).join(' ')}. Conte os degraus a partir de ut e tente a próxima.`, c ? 'ok' : 'bad'); n = c ? Math.min(7, n + 1) : Math.max(3, n - 1); novo(); };
  novo();
};
HW.horas = function (el) {
  const H = [[2, 'Matinas', 'No escuro, com sono e frio. Canta-se por uma hora ou mais.'], [5, 'Laudes', 'Canto do nascer do dia.'], [6, 'Prima', 'Depois, divide-se o trabalho.'], [9, 'Terça', 'Pausa curta. Em geral há missa.'], [12, 'Sexta', 'Perto dela, o almoço, em silêncio, ouvindo leitura. Daí veio a “sesta”!'], [15, 'Noa', 'Volta-se ao campo, à cozinha ou ao scriptorium.'], [18, 'Vésperas', 'Acendem-se as velas.'], [20, 'Completas', 'A última. Depois, silêncio até a madrugada.']];
  const A = h => h < 2 ? 'dormindo' : h < 3 ? 'rezando' : h < 5 ? 'dormindo ou lendo' : h < 6 ? 'rezando' : h < 12 ? 'trabalhando' : h < 14 ? 'comendo e descansando' : h < 18 ? 'trabalhando ou copiando livros' : h < 20 ? 'jantando e lendo' : h < 21 ? 'rezando' : 'dormindo';
  cena(el, [{ id: 'h', r: 'Hora', a: 0, b: 23, v: 9, fmt: h => h + ' h' }], s => {
    const n = s.h < 6 || s.h > 18, u = H.filter(q => q[0] <= s.h).pop() || H[7], X = h => 20 + h / 23 * 320, sy = 74 - Math.sin(Math.max(0, Math.min(12, s.h - 6)) / 12 * Math.PI) * 48; let g = R(0, 0, 360, 170, n ? '#1B2A55' : '#CFE3F4') + (n ? C(300, 34, 13, '#F4EFE0') + [30, 80, 140, 210, 260].map((x, i) => C(x, 18 + i * 13 % 40, 1.6, '#fff')).join('') : C(60 + (s.h - 6) * 20, sy, 13, '#F7C948'));
    g += R(0, 116, 360, 54, n ? '#3B4A3A' : '#B9CFA0') + R(140, 66, 80, 52, '#D9CDB2', { s: NV, w: 1.6 }) + Pg([[134, 66], [180, 40], [226, 66]], '#B4693C', NV, 1.6) + R(226, 46, 22, 72, '#D9CDB2', { s: NV, w: 1.6 }) + Pg([[222, 46], [237, 28], [252, 46]], '#B4693C', NV, 1.6) + C(237, 60, 5, '#D9A441', NV, 1.2) + R(172, 94, 16, 24, '#5B3A1E') + [150, 200].map(x => R(x, 78, 9, 13, n && s.h < 21 && s.h > 1 ? '#F7D98A' : '#7FA3C5', { s: NV })).join('');
    g += Ln(20, 140, 340, 140, '#fff', 3) + H.map(q => C(X(q[0]), 140, q == u ? 8 : 5, q == u ? LR : '#fff', NV, 1.6)).join('') + Ln(X(s.h), 128, X(s.h), 152, VM, 3);
    return { f: [360, 170, g], n: `<b>${s.h} horas</b>: ${A(s.h)}. Última oração: <b>${u[1]}</b>. ${u[2]} <span class="muted">Horários aproximados; mudavam com a estação.</span>` };
  });
};
HW.filtro = function (el) {
  const P = [['Guillemette fala', 'Em occitano, diante do bispo, com medo.', 'Cada palavra é pensada.'], ['O escrivão anota', 'Rápido, em rascunho, já resumindo.', 'Some o tom de voz, a pausa, o choro.'], ['Passa para o latim', 'Língua que ela não entende.', 'Jeitos de falar da aldeia viram frases de tribunal.'], ['Alguém copia a limpo', 'Num livro grande.', 'O rascunho se perde.'], ['O livro vai para Roma', 'Fournier vira papa. Parte se extravia.', 'Vários volumes não chegaram até nós.'], ['Um historiador traduz', 'Do latim para o francês, 650 anos depois.', 'Escolhe trechos. Escolher é interpretar.'], ['Você lê em português', 'Mais uma tradução, e um resumo deste livro.', 'Ainda assim, uma camponesa falou com você. Não é pouco!']];
  cena(el, [{ id: 'k', r: 'Passo', a: 1, b: 7, v: 1 }], s => {
    let g = R(0, 0, 360, 150, '#F4F1E8'); P.forEach((q, i) => { const x = 32 + i * 49, on = i < s.k; if (i) g += Ln(x - 33, 58, x - 16, 58, on ? LR : '#C9D0DA', 3); g += C(x, 58, 16, i == s.k - 1 ? LR : on ? NV : '#D5DAE5', '#fff', 2) + T(x, 63, i + 1, { fs: 14, c: on ? '#fff' : '#6B7686' }); });
    g += T(180, 26, P[s.k - 1][0], { fs: 15 }); for (let i = 0; i < 7; i++) g += R(32 + i * 43, 104, 38, 12, i < 8 - s.k ? VD : '#D5DAE5', { r: 4 }); g += T(180, 138, 'o que resta da fala original (só uma imagem, não uma medida)', { fs: 10.5, w: 500 });
    return { f: [360, 150, g], n: `<b>${s.k}. ${P[s.k - 1][0]}.</b> ${P[s.k - 1][1]} ${P[s.k - 1][2]}` };
  });
};
