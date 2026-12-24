// DidatiClick · História H11: simulações próprias (loba, dreno, centurias, sonar, terra, latim)
HW.loba = function (el) {
  const P = [['Livros antigos: “é etrusca, do século V a.C.”', -480, -480, 'Repetiam uns aos outros desde o século XVIII. Autoridade não é medida.'], ['Fundição em peça única', 700, 1500, 'Bronzes grandes da Antiguidade eram soldados por partes. Peça única lembra sinos medievais.'], ['Carbono 14 nos restos da argila', 1021, 1153, 'Faixa com 95% de confiança.'], ['Luz da argila aquecida (2021)', 700, 1400, 'Outro método, faixa mais larga: séculos VIII a XIV.'], ['Estilo dos gêmeos', 1471, 1500, 'São do Renascimento, postos depois.']], on = P.map(() => false); let v = -480;
  el.innerHTML = '<div class="fig" id="fg"></div><div id="ps"></div><label>Seu palpite <input type="range" id="an" min="-600" max="1600" step="20" value="-480" style="width:100%"></label><div class="row" style="margin-top:8px"><button type="button" class="or" id="ok2">OK</button></div><div id="dm"></div>';
  $('ps').innerHTML = P.map((p, i) => `<button type="button" class="alt" data-p="${i}" style="display:block;width:100%;text-align:left;margin:6px 0">${p[0]}</button>`).join('');
  const X = a => 20 + (a + 600) / 2200 * 320, dt = a => a < 0 ? -a + ' a.C.' : a + ' d.C.';
  const go = () => { $('fg').innerHTML = SVG(360, 158, R(0, 0, 360, 158, '#F4F1E8') + P.map((p, i) => on[i] ? R(X(p[1]) - 2, 14 + i * 20, Math.max(5, X(p[2]) - X(p[1])), 13, [VM, '#8A6414', VD, AZ, '#7A4BB5'][i], { r: 3 }) : '').join('') + Ln(20, 122, 340, 122, NV, 2) + [-500, 0, 500, 1000, 1500].map(a => T(X(a), 138, a < 0 ? '500 a.C.' : a, { fs: 10.5 })).join('') + Ln(X(v), 8, X(v), 122, LR, 2.4, '5 3') + T(X(v) < 60 ? 24 : X(v), 154, dt(v), { fs: 12, c: LR, a: X(v) < 60 ? 'start' : 'middle' })); };
  document.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const i = +b.dataset.p; on[i] = true; b.innerHTML = `<b>${P[i][0]}</b><br>${P[i][3]}`; go(); });
  $('an').oninput = e => { v = +e.target.value; go(); };
  $('ok2').onclick = () => { if (on.filter(x => x).length < 3) return msg('dm', 'Abra pelo menos três provas antes de decidir.', 'info'); v >= 1000 && v <= 1180 ? msg('dm', 'Certo! As provas medidas se encontram por volta do século XI ou XII. Ainda há quem discuta, e é assim que a ciência anda.', 'ok') : msg('dm', 'Olhe onde as faixas medidas se cruzam. E lembre: os gêmeos vieram depois.', 'bad'); }; go();
};
HW.dreno = function (el) {
  cena(el, [{ id: 'n', r: 'Trabalhadores', a: 20, b: 400, v: 100, st: 20 }, { id: 'd', r: 'Dias', a: 0, b: 300, v: 30, st: 5 }], s => {
    const V = 20000, f = Math.min(1, s.n * s.d * 2 / V), y = 128 - f * 34; let g = R(0, 0, 360, 170, '#DCEBF7') + '<path d="M0 50 Q60 40 100 94 Q180 150 260 94 Q300 40 360 50 V170 H0Z" fill="#A9BF7C"/>' + `<clipPath id="vl"><path d="M100 94 Q180 150 260 94Z"/></clipPath><g clip-path="url(#vl)">${R(90, 80, 180, 70, '#6FA8C7')}${R(90, y, 180, 70, '#C9A86A')}</g>`;
    if (f >= 1) g += R(110, 80, 140, 16, '#E6D8B4', { s: NV }) + [122, 146, 170, 194, 218].map(x => R(x, 56, 7, 24, '#EFE9DC', { s: NV })).join('') + R(114, 50, 120, 7, VM, { s: NV }); for (let i = 0; i < s.n / 20; i++) g += C(14 + i * 17, 152, 5, '#B4693C') + R(10 + i * 17, 157, 9, 10, NV, { r: 2 });
    return { f: [360, 170, g], n: f >= 1 ? `Vale aterrado! Foram pelo menos <b>${Math.ceil(V / 2 / s.n)}</b> dias com ${s.n} pessoas. Agora há onde pôr feira, tribunal e discurso.` : `Aterrado: <b>${Math.round(f * 100)}%</b>. Faltam ${Math.ceil(V / 2 / s.n) - s.d} dias neste ritmo.` + ' <span class="muted">O volume (20 mil m³) e o ritmo (2 m³ por pessoa ao dia) são suposições nossas.</span>' };
  });
};
HW.centurias = function (el) {
  const G = [['cavaleiros', 18], ['1ª classe', 80], ['2ª a 5ª', 90], ['artífices', 4], ['proletários', 1]], K = ['#7A4BB5', '#D9A441', '#2457D6', '#8A6414', '#B4232A'], O = [['só os ricos', [1, 1, 0, 0, 0]], ['classes médias', [0, 0, 1, 1, 0]], ['todos menos os ricos', [0, 0, 1, 1, 1]], ['só os proletários', [0, 0, 0, 0, 1]]];
  cena(el, [{ id: 'q', r: 'Quem vota no seu candidato', op: O.map(o => o[0]), v: 0 }], s => {
    const v = O[s.q][1], t = G.reduce((a, g, i) => a + g[1] * v[i], 0); let k = 0, g = R(0, 0, 360, 206, '#FBFAF6'); G.forEach((c, i) => { for (let j = 0; j < c[1]; j++, k++) g += `<g opacity="${v[i] ? 1 : .25}">${R(12 + k % 21 * 16, 10 + Math.floor(k / 21) * 15, 13, 12, K[i], { r: 2 })}</g>`; });
    return { f: [360, 206, g + G.map((c, i) => R(14 + i % 3 * 116, 168 + Math.floor(i / 3) * 18, 10, 10, K[i]) + T(28 + i % 3 * 116, 177 + Math.floor(i / 3) * 18, `${c[0]}: ${c[1]}`, { a: 'start', fs: 10.5 })).join('')], n: `<b>${t}</b> ${t == 1 ? 'centúria' : 'centúrias'}. A maioria é 97. ` + (t >= 97 ? '<b>Venceu</b>, e a votação para aqui. Os pobres nem foram chamados.' : s.q == 3 ? 'Milhares de pessoas, um voto só.' : `Faltam ${97 - t}. Mesmo juntando todos os outros, os mais ricos ganham se ficarem unidos.`) };
  });
};
HW.sonar = function (el) {
  const W = 8, H = 6; let A, ab, q;
  const novo = () => { A = Array(W * H).fill(0); ab = {}; q = 0; const cx = rnd(2, 5), cy = rnd(1, 3); let k = 0; while (k < 6) { const x = cx + rnd(-1, 2), y = cy + rnd(-1, 2); if (x >= 0 && y >= 0 && x < W && y < H && !A[y * W + x]) { A[y * W + x] = 1; k++; } } };
  el.innerHTML = '<div class="fig" id="fg"></div><div class="nota" id="nt"></div><div class="row" style="margin-top:8px"><button type="button" class="alt" id="rn">Outra área</button></div>';
  const viz = i => { let n = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const x = i % W + a, y = Math.floor(i / W) + b; if ((a || b) && x >= 0 && y >= 0 && x < W && y < H) n += A[y * W + x]; } return n; };
  const go = () => { const f = Object.keys(ab).filter(i => A[i]).length; $('fg').innerHTML = SVG(360, 270, R(0, 0, 360, 270, '#12395A') + A.map((a, i) => { const x = 4 + i % W * 44, y = 4 + Math.floor(i / W) * 44; return `<g data-c="${i}" style="cursor:pointer">${R(x, y, 42, 42, ab[i] ? (a ? '#D9A441' : '#2F6E9B') : '#1D4F7A', { r: 4 })}${ab[i] ? (a ? `<path d="M${x + 8} ${y + 14} h24 l4 6 h-10 l10 6 h-28z" fill="#8A5A1C" stroke="#fff"/>` : T(x + 21, y + 27, viz(i) || '·', { c: '#fff', fs: 17 })) : ''}</g>`; }).join(''));
    $('nt').innerHTML = f == 6 ? `Seis esporões em <b>${q}</b> mergulhos! ${q <= 14 ? 'Ótima leitura das pistas.' : 'Tente usar mais os números.'} Eles estão juntos: aqui houve batalha.` : `Achados: <b>${f}</b> de 6. Mergulhos: ${q}. O número mostra quantos esporões há nos quadrados vizinhos.`;
    document.querySelectorAll('[data-c]').forEach(g => g.onclick = () => { const i = +g.dataset.c; if (ab[i]) return; ab[i] = 1; q++; go(); }); };
  $('rn').onclick = () => { novo(); go(); }; novo(); go();
};
HW.terra = function (el) {
  const D = [2300, 1700, 900, 650, 400, 120];
  cena(el, [{ id: 'l', r: 'Limite por pessoa', a: 200, b: 2400, v: 2400, st: 100, u: ' jeiras' }, { id: 't', r: 'Tamanho do lote', a: 10, b: 60, v: 30, st: 5, u: ' jeiras' }], s => {
    const ex = D.reduce((a, d) => a + Math.max(0, d - s.l), 0), f = Math.floor(ex / s.t); return { f: [360, 190, R(0, 0, 360, 190, '#F2F0DC') + D.map((d, i) => { const h = d / 2400 * 140, c = Math.min(d, s.l) / 2400 * 140; return R(22 + i * 54, 160 - h, 40, h, '#E3A07A') + R(22 + i * 54, 160 - c, 40, c, '#5DA36B') + T(42 + i * 54, 176, fmt(d), { fs: 11 }); }).join('') + Ln(12, 160 - s.l / 2400 * 140, 350, 160 - s.l / 2400 * 140, VM, 2.4, '6 4')], n: `Terra devolvida: <b>${fmt(ex)}</b> jeiras, para <b>${f}</b> famílias. ` + (s.l > 2300 ? 'Sem limite que valha, nada muda.' : s.l == 500 ? 'Este era o limite da lei. Os donos dos quatro lotes maiores sentavam no Senado…' : s.l < 500 ? 'Mais duro que a lei de Tibério.' : 'Mais brando que a lei, que falava em 500.') + ' <span class="muted">Seis ocupantes inventados.</span>' };
  });
};
HW.latim = function (el) {
  const W = [['república', 'res publica', 'coisa pública', 'O que é de todos não tem dono.'], ['veto', 'veto', 'eu proíbo', 'Grito do tribuno da plebe. Hoje, o presidente veta leis.'], ['senado', 'senex', 'velho', 'Conselho dos mais velhos. Senhor tem a mesma raiz.'], ['plebiscito', 'plebis scitum', 'decisão da plebe', 'Hoje, consulta a todo o eleitorado.'], ['candidato', 'candidus', 'branco brilhante', 'Pela toga branqueada.'], ['proletário', 'proles', 'filhos', 'Quem só tinha a prole para dar ao Estado.'], ['fórum', 'forum', 'praça pública', 'Hoje, prédio da justiça ou roda de debate.'], ['cliente', 'cliens', 'dependente de um patrono', 'Virou freguês, mas “clientelismo” guarda o sentido antigo.']]; let k = 0;
  el.innerHTML = chipsQ('lw', W.map(w => w[0]), 0) + '<div class="fig" id="fg" style="margin-top:10px"></div><div class="nota" id="nt"></div>';
  const go = () => { const w = W[k]; $('fg').innerHTML = SVG(360, 130, R(0, 0, 360, 130, '#F4F1E8') + R(20, 14, 320, 102, '#EFE9DC', { s: '#8A6414', r: 4 }) + T(180, 62, w[1].toUpperCase(), { fs: 26, c: '#6B2A1A' }) + T(180, 94, w[2], { fs: 16 })); $('nt').innerHTML = `<b>${w[0]}</b>: ${w[3]}`; };
  chipsOn('lw', v => { k = v; go(); }); go();
};
