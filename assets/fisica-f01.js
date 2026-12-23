// Simulações do volume F01 · Grandezas e Medidas. Usa fisica-w.js (cena, G, perg, F).
const EXP = n => String(n).replace('-', '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
// número por extenso a partir de a · 10^n, sem erro de ponto flutuante
F.ext = (a, n) => { const s = String(a), [i, d = ''] = s.split('.'); if (n >= 0) { const x = (d + '0'.repeat(60)).slice(0, n), r = d.slice(n); return (i + x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (r ? ',' + r : ''); } return '0,' + ('0'.repeat(-n - 1) + i + d).replace(/(\d{3})(?=\d)/g, '$1 '); };
F.MAT = { .6: 'madeira', .9: 'cera ou plástico', 2.7: 'alumínio', 7.9: 'ferro', 8.9: 'cobre', 11.3: 'chumbo', 19.3: 'ouro' };
const COR = { .6: '#D9A766', .9: '#F3E3A8', 2.7: '#CBD2DE', 7.9: '#8C95A6', 8.9: '#C97B45', 11.3: '#6B7280', 19.3: '#E8B923' };
const AG = '#CFE6FA';

// ---------- Módulo 1
F.palmos = el => cena(el, {
  h: 300, sel: [['u', 'Unidade', [[.18, 'Palmo pequeno'], [.24, 'Palmo grande'], [.305, 'Pé inglês'], [.52, 'Côvado'], [1, 'Metro']]]], ctl: [['L', 'Comprimento da mesa:', 1, 3, .1, 2, 'm']], bt: [['go', '▶ Medir'], ZERA], init(s) { s.n = 0; },
  step(s, dt, me) { s.n += dt * Math.max(3, s.L / s.u / 3); if (s.n >= s.L / s.u) { s.n = s.L / s.u; s.run = false; me.msg(`A mesa tem ${nf(s.n)} vezes essa unidade. Cada unidade vale ${nf(s.u, 3)} m: ${nf(s.n, 2)} · ${nf(s.u, 3)} ≈ ${nf(s.L)} m.`, 'ok'); } },
  ler(s) { return [['Quantas couberam', nf(s.n)], ['1 unidade vale', nf(s.u, 3) + ' m']]; },
  draw(c, s) { const E = 240, x0 = 40, W = s.L * E; c.fillStyle = '#D9B38C'; c.strokeStyle = NV; c.lineWidth = 3; c.beginPath(); c.roundRect(x0, 150, W, 18, 4); c.fill(); c.stroke(); G.ln(c, x0 + 24, 168, x0 + 24, 270, '#A0652B', 12); G.ln(c, x0 + W - 24, 168, x0 + W - 24, 270, '#A0652B', 12); G.chao(c, 272); for (let k = 0; k < s.n; k++) { const w = Math.min(1, s.n - k) * s.u * E; c.fillStyle = k % 2 ? AZ : '#fff'; c.strokeStyle = CP; c.lineWidth = 2.5; c.beginPath(); c.rect(x0 + k * s.u * E, 104, w, 40); c.fill(); c.stroke(); if (w > 34) G.tx(c, x0 + k * s.u * E + w / 2, 131, k + 1 <= s.n ? k + 1 : '…', { fs: 13, c: CP }); } G.tx(c, 40, 60, `mesa de ${nf(s.L)} m`, { a: 'left' }); }
});
// jogo de escolha com OK: itens [[pergunta, certa, explicação]], ops
function escolha(el, itens, ops) {
  let ord = [], i = 0, ac = 0, tt = 0, sel, feito, q;
  el.innerHTML = `<div class="placar" id="ep"></div><div class="dq" id="eq"></div><div id="eo"></div><div class="row" style="margin-top:8px"><button class="or" id="ek">OK</button><button class="alt" id="en">Próxima</button></div><div id="em"></div>`;
  const novo = () => { if (i >= ord.length) { ord = shuffle(itens); i = 0; } q = ord[i++]; feito = false; sel = -1; $('ep').textContent = `Acertos: ${ac} de ${tt}`; $('eq').innerHTML = q[0]; msg('em', ''); $('eo').innerHTML = ops.map(t => `<button class="opt">${t}</button>`).join(''); [...$('eo').children].forEach((b, k) => b.onclick = () => { if (feito) return; sel = k; [...$('eo').children].forEach((x, j) => x.classList.toggle('sel', j === k)); }); };
  $('ek').onclick = () => { if (feito) return; if (sel < 0) return msg('em', 'Escolha uma opção e toque em OK.', 'info'); feito = true; tt++; const ok = sel === q[1]; if (ok) ac++; $('eo').children[q[1]].classList.add('right'); if (!ok) $('eo').children[sel].classList.add('wrong'); $('ep').textContent = `Acertos: ${ac} de ${tt}`; msg('em', (ok ? 'Certo! ' : 'Ainda não. ') + q[2], ok ? 'ok' : 'bad'); };
  $('en').onclick = novo; novo();
}
F.unidades = el => escolha(el, [['metro (m)', 0, 'É a unidade de comprimento do SI.'], ['quilograma (kg)', 0, 'É a unidade de massa do SI. É a única de base que já tem prefixo.'], ['segundo (s)', 0, 'É a unidade de tempo do SI.'], ['kelvin (K)', 0, 'É a unidade de temperatura do SI.'], ['ampère (A)', 0, 'É a unidade de corrente elétrica.'], ['mol', 0, 'É a unidade de quantidade de matéria.'], ['candela (cd)', 0, 'É a unidade de intensidade luminosa.'], ['newton (N)', 1, '1 N = 1 kg · m/s².'], ['metro por segundo (m/s)', 1, 'É comprimento dividido por tempo.'], ['metro quadrado (m²)', 1, 'É comprimento vezes comprimento.'], ['hertz (Hz)', 1, '1 Hz = 1 ÷ s.'], ['quilograma por metro cúbico (kg/m³)', 1, 'É massa dividida por volume.'], ['joule (J)', 1, '1 J = 1 N · m.'], ['volt (V)', 1, 'É uma conta com quilograma, metro, segundo e ampère.']], ['Unidade de base', 'Unidade derivada']);

// ---------- Módulo 2
F.escala = el => {
  const O = { '-15': 'núcleo de um átomo', '-14': 'núcleo de urânio', '-12': 'comprimento de onda dos raios gama', '-10': 'átomo', '-9': 'fita de DNA (largura: 2 nm)', '-8': 'vírus pequeno', '-7': 'vírus da gripe', '-6': 'bactéria', '-5': 'glóbulo vermelho', '-4': 'fio de cabelo (espessura)', '-3': 'grão de sal', '-2': 'unha do dedo', '-1': 'palma da mão', 0: 'altura de uma criança', 1: 'ônibus', 2: 'campo de futebol', 3: 'dez quarteirões', 4: 'altura do Everest', 5: 'distância Rio–Cabo Frio', 6: 'raio da Lua', 7: 'diâmetro da Terra', 8: 'distância da Terra à Lua', 9: 'diâmetro do Sol', 11: 'distância da Terra ao Sol', 13: 'tamanho do Sistema Solar', 16: '1 ano-luz', 17: 'estrelas vizinhas', 21: 'a Via Láctea', 22: 'distância até Andrômeda', 26: 'Universo observável' };
  return cena(el, {
    h: 360, ctl: [['n', 'Expoente:', -15, 26, 1, 0, '', 0]], muda() { }, ler(s) { const c = 299792458; return [['Tamanho', `10${EXP(s.n)} m`], ['Comparado com você', s.n === 0 ? 'o mesmo tamanho' : `10${EXP(Math.abs(s.n))} vezes ${s.n > 0 ? 'maior' : 'menor'}`]]; },
    draw(c, s) { G.tx(c, 400, 60, `10${EXP(s.n)} m`, { fs: 34, c: CF, w: 700 }); const t = O[s.n] || 'entre ' + O[Math.max(...Object.keys(O).map(Number).filter(k => k < s.n))] + ' e'; G.tx(c, 400, 116, t, { fs: 19 }); if (!O[s.n]) G.tx(c, 400, 148, O[Math.min(...Object.keys(O).map(Number).filter(k => k > s.n))], { fs: 19 }); const X = n => 60 + (n + 15) * 680 / 41; G.ln(c, 50, 240, 750, 240, NV, 4); for (let k = -15; k <= 26; k++) G.ln(c, X(k), 232, X(k), k % 5 ? 248 : 256, NV, 2); [-15, -10, -5, 0, 5, 10, 15, 20, 25].forEach(k => G.tx(c, X(k), 292, '10' + EXP(k), { fs: 14, c: CZ, w: 500 })); G.bola(c, X(s.n), 240, 14); G.tx(c, 60, 340, 'cada passo: 10 vezes', { fs: 14, a: 'left', c: CZ, w: 500 }); }
  });
};
F.fermi = el => {
  const P = [['Batidas do coração', [['batidas por minuto', 50, 110, 5, 70], ['anos de vida', 10, 100, 5, 80]], v => v[0] * 525600 * v[1], 'batidas'], ['Fios de cabelo', [['fios por cm²', 50, 300, 10, 200], ['área da cabeça (cm²)', 300, 900, 50, 600]], v => v[0] * v[1], 'fios'], ['Pizzas por ano no Brasil', [['milhões de habitantes', 180, 230, 1, 213], ['pessoas por pizza', 1, 5, 1, 3], ['pizzas por pessoa e mês', 1, 8, 1, 2]], v => v[0] * 1e6 / v[1] * v[2] * 12, 'pizzas'], ['Passos numa vida', [['passos por dia', 1000, 15000, 500, 5000], ['anos andando', 10, 90, 5, 70]], v => v[0] * 365 * v[1], 'passos']];
  let k = 0, v; el.innerHTML = `<div class="chips" id="fc">${P.map((p, i) => `<button>${p[0]}</button>`).join('')}</div><div id="fs"></div><div class="ler" id="fr"></div>`;
  const ver = () => { const r = P[k][2](v), n = Math.floor(Math.log10(r)), a = r / 10 ** n; $('fr').innerHTML = `<div>Resultado<b>${nf(a, 1)} · 10<sup>${n}</sup> ${P[k][3]}</b></div><div>Ordem de grandeza<b>10<sup>${a > 3.16 ? n + 1 : n}</sup></b></div>`; };
  const ir = i => { k = i; v = P[k][1].map(x => x[4]); [...$('fc').children].forEach((b, j) => b.classList.toggle('on', j === i)); $('fs').innerHTML = P[k][1].map((x, j) => `<label class="cl"><span>${x[0]}: <b id="fv${j}">${nf(x[4])}</b></span><input type="range" id="fi${j}" min="${x[1]}" max="${x[2]}" step="${x[3]}" value="${x[4]}" aria-label="${x[0]}"></label>`).join(''); P[k][1].forEach((x, j) => $('fi' + j).oninput = () => { v[j] = +$('fi' + j).value; $('fv' + j).textContent = nf(v[j]); ver(); }); ver(); };
  [...$('fc').children].forEach((b, i) => b.onclick = () => ir(i)); ir(0);
};

// ---------- Módulo 3
function cubo(c, x, y, k, s) { const w = s * k, d = .42; c.fillStyle = AZ; c.fillRect(x, y - w, w, w); c.beginPath(); c.moveTo(x, y - w); c.lineTo(x + w * d, y - w - w * d); c.lineTo(x + w + w * d, y - w - w * d); c.lineTo(x + w, y - w); c.fillStyle = '#EEF3FF'; c.fill(); c.beginPath(); c.moveTo(x + w, y); c.lineTo(x + w + w * d, y - w * d); c.lineTo(x + w + w * d, y - w - w * d); c.lineTo(x + w, y - w); c.fillStyle = '#C5D3F5'; c.fill(); for (let i = 0; i <= k; i++) { const a = i * s; G.ln(c, x + a, y, x + a, y - w, NV, 2); G.ln(c, x, y - a, x + w, y - a, NV, 2); G.ln(c, x + a, y - w, x + a + w * d, y - w - w * d, NV, 2); G.ln(c, x + a * d, y - w - a * d, x + w + a * d, y - w - a * d, NV, 2); G.ln(c, x + w + a * d, y - a * d, x + w + a * d, y - w - a * d, NV, 2); G.ln(c, x + w, y - a, x + w + w * d, y - a - w * d, NV, 2); } }
F.cubo = el => cena(el, { h: 400, ctl: [['k', 'Aresta (vezes a original):', 1, 6, 1, 1, '×', 0]], muda() { }, ler(s) { return [['Comprimento', '× ' + s.k], ['Área das faces', '× ' + s.k * s.k], ['Volume', '× ' + s.k ** 3]]; }, draw(c, s) { cubo(c, 60, 370, 1, 42); G.tx(c, 90, 300, 'original', { fs: 14, c: CZ, w: 500 }); cubo(c, 330, 370, s.k, 42); } });
function proveta(c, x, y0, a, lab) { // y0 = fundo; 1,25 px por mL; a = nível em mL
  c.fillStyle = AG; c.fillRect(x, y0 - a * 1.25, 130, a * 1.25); c.strokeStyle = NV; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y0 - 330); c.lineTo(x, y0); c.lineTo(x + 130, y0); c.lineTo(x + 130, y0 - 330); c.stroke(); for (let v = 0; v <= 260; v += 10) { const y = y0 - v * 1.25; G.ln(c, x + 130, y, x + 130 - (v % 50 ? 14 : 28), y, NV, 2); if (v % 50 === 0) G.tx(c, x + 142, y + 7, v, { fs: 14, a: 'left', c: CZ, w: 500 }); } G.tx(c, x + 142, y0 - 330, 'mL', { fs: 14, a: 'left' }); G.ln(c, x, y0 - a * 1.25, x + 130, y0 - a * 1.25, CP, 3); }
F.pedra = el => {
  let limpa; const me = cena(el, {
    h: 400, bt: [['go', '▶ Mergulhar'], ['nova', 'Outra pedra', 'alt']], on: { go(s, me) { if (s.y > 0) return; me.go(); }, nova(s, me) { s.vol = 0; limpa(); me.zera(); } },
    init(s) { s.y = 0; if (!s.vol) { s.vol = 5 * rnd(4, 16); s.a = 10 * rnd(6, 11); } }, step(s, dt) { s.y = Math.min(1, s.y + dt * .7); if (s.y >= 1) s.run = false; },
    ler(s) { return [['Pedra', s.y >= 1 ? 'mergulhada' : 'fora da água']]; },
    draw(c, s) { const r = Math.cbrt(s.vol) * 9, y0 = 380, py = 60 + s.y * (y0 - r - 64), niv = s.a, topo = y0 - niv * 1.25, f = clamp((py + r - topo) / (2 * r), 0, 1); proveta(c, 330, y0, s.a + s.vol * f * f * (3 - 2 * f)); G.ln(c, 395, 0, 395, py - r, CT, 3); c.fillStyle = '#9AA3B2'; c.strokeStyle = NV; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9, q = r * (.86 + .14 * Math.sin(i * 5)); c[i ? 'lineTo' : 'moveTo'](395 + q * Math.cos(a), py + q * Math.sin(a)); } c.closePath(); c.fill(); c.stroke(); }
  });
  limpa = perg(el, me, 'Volume da pedra:', 'cm³', () => me.s.vol, q => `A água subiu ${nf(q)} mL, e 1 mL = 1 cm³.`, 2.6); return me;
};

// ---------- Módulo 4
F.regua = el => {
  let limpa, ac = 0; const me = cena(el, {
    h: 250, sel: [['r', 'Régua', [[1, 'só centímetros'], [10, 'com milímetros']]]], bt: [['nova', 'Outra barra']], on: { nova(s, me) { s.L = 0; limpa(); me.zera(); } }, muda(s) { s.L = 0; limpa && limpa(); if (!s.L) s.L = rnd(105, 705) / 100; }, init(s) { if (!s.L) s.L = rnd(105, 705) / 100; }, step(s) { s.run = false; }, ler() { return [['Acertos', ac]]; }, resp(ok) { if (ok) ac++; me.draw(); },
    draw(c, s) { const E = 96, X = v => 26 + v * E; c.fillStyle = CF; c.strokeStyle = NV; c.lineWidth = 3; c.beginPath(); c.rect(X(0), 40, s.L * E, 60); c.fill(); c.stroke(); c.fillStyle = '#FFF6DC'; c.beginPath(); c.roundRect(8, 104, 784, 110, 8); c.fill(); c.stroke(); for (let i = 0; i <= 79 * (s.r / 10); i++) { const v = i / s.r; G.ln(c, X(v), 104, X(v), 104 + (i % s.r === 0 ? 38 : i % 5 === 0 ? 28 : 18), NV, 2.5); } for (let i = 0; i <= 7; i++) G.tx(c, X(i), 172, i, { fs: 17 }); G.tx(c, 784, 204, 'cm', { fs: 14, a: 'right', c: CZ }); G.ln(c, X(s.L), 24, X(s.L), 140, CR, 2.5, [8, 5]); }
  });
  limpa = perg(el, me, 'Comprimento:', 'cm', () => me.s.L, q => `A barra tem ${nf(q, 2)} cm. ${me.s.r === 1 ? 'Com esta régua, a primeira casa já é estimada.' : 'A segunda casa é a duvidosa.'}`, s => s.r === 1 ? .13 : .031);
  return me;
};
F.reacao = el => {
  let st = 0, t0, tm, L = []; el.innerHTML = '<button id="rb" style="width:100%;height:190px;font-size:20px;background:#0E2354;color:#fff;border-radius:14px;touch-action:manipulation">Toque para começar</button><div class="ler" id="rl"></div><div id="rm"></div><div class="row fb"><button class="alt" id="rz">↺ Limpar</button></div>';
  const b = $('rb'), cor = (c, t) => { b.style.background = c; b.textContent = t; }, ver = () => { const n = L.length, m = n ? L.reduce((x, y) => x + y) / n : 0, d = n ? L.reduce((x, y) => x + Math.abs(y - m), 0) / n : 0; $('rl').innerHTML = `<div>Medidas<b>${n}</b></div><div>Última<b>${n ? nf(L[n - 1], 3) + ' s' : '—'}</b></div><div>Média<b>${n ? nf(m, 3) + ' s' : '—'}</b></div><div>Desvio médio<b>${n > 1 ? nf(d, 3) + ' s' : '—'}</b></div>`; if (n === 5) msg('rm', `Resultado: (${nf(m, 2)} ± ${nf(Math.max(d, .01), 2)}) s. É mais ou menos esse o atraso do seu dedo num cronômetro.`, 'ok'); };
  b.onpointerdown = () => { if (st === 0) { st = 1; msg('rm', ''); cor('#0E2354', 'Espere o laranja…'); tm = setTimeout(() => { st = 2; t0 = performance.now(); cor(CF, 'Agora!'); }, 1200 + Math.random() * 2500); } else if (st === 1) { clearTimeout(tm); st = 0; cor('#0E2354', 'Cedo demais! Toque para tentar de novo'); } else { L.push((performance.now() - t0) / 1000); st = 0; cor('#0E2354', 'Toque para medir de novo'); ver(); } };
  $('rz').onclick = () => { clearTimeout(tm); st = 0; L = []; msg('rm', ''); cor('#0E2354', 'Toque para começar'); ver(); }; ver();
};

// ---------- Módulo 5
F.pendulo = el => cena(el, {
  h: 430, ctl: [['L', 'Comprimento do fio:', 10, 200, 5, 50, 'cm'], ['m', 'Massa:', 50, 500, 50, 100, 'g'], ['q', 'Abertura:', 2, 15, 1, 8, '°']], bt: [['go', '▶ Soltar e contar 10'], ZERA], init(s) { s.T = 2 * Math.PI * Math.sqrt(s.L / 980); s.k = 0; },
  step(s, dt, me) { s.k = s.t / s.T; if (s.k >= 10) { s.run = false; s.k = 10; me.msg(`Dez oscilações em ${nf(10 * s.T, 1)} s. Período: ${nf(s.T, 2)} s.`, 'ok'); } },
  ler(s) { return [['Oscilações', Math.floor(s.k)], ['Cronômetro', nf(Math.min(s.t, 10 * s.T), 1) + ' s'], ['Período', s.k >= 10 ? nf(s.T, 2) + ' s' : '?']]; },
  draw(c, s) { const a = s.q * Math.PI / 180 * Math.cos(2 * Math.PI * s.k), E = 1.8, x = 400 + s.L * E * Math.sin(a), y = 20 + s.L * E * Math.cos(a); G.ln(c, 280, 20, 520, 20, CH, 7); G.ln(c, 400, 20, 400, 20 + s.L * E, '#C9D2E6', 2, [8, 6]); G.ln(c, 400, 20, x, y, NV, 3); G.bola(c, x, y, 12 + s.m / 40); G.tx(c, 560, 60, `fio de ${s.L} cm`, { a: 'left', fs: 16 }); }
});
F.densidade = el => {
  const M = [[2.7, 'alumínio'], [7.9, 'ferro'], [8.9, 'cobre'], [.6, 'madeira'], [11.3, 'chumbo'], [.92, 'gelo']]; let limpa;
  const me = cena(el, {
    h: 400, sel: [['q', 'Bloco', [[0, 'Eu escolho'], [1, 'Misterioso']]]], ctl: [['m', 'Massa:', 20, 800, 10, 200, 'g', 0], ['v', 'Volume:', 20, 400, 10, 250, 'cm³', 0]], bt: [['go', '▶ Soltar na água'], ZERA],
    muda(s, id, me) { if (id === 'q') { if (s.q) { const x = pick(M.filter(z => z[1] !== s.nome)); s.nome = x[1]; s.vv = pick([20, 40, 50, 60]); s.mm = +(x[0] * s.vv).toFixed(1); } limpa && limpa(); } me.zera(); },
    init(s) { s.y = 60; s.u = 0; }, vm: s => s.q ? [s.vv, s.mm] : [s.v, s.m],
    step(s, dt, me) { const [v, m] = me.o.vm(s), d = m / v, w = Math.cbrt(v) * 15, f = clamp((s.y - 150) / w, 0, 1); s.u += (900 * (1 - f / d) - s.u * (f ? 4 : 0)) * dt; s.y += s.u * dt; if (s.y >= 372) { s.y = 372; s.run = false; me.msg(s.q ? 'Afundou: é mais denso que a água.' : `Afundou: ${nf(d, 2)} g/cm³ é mais que 1 g/cm³.`, 'info'); } else if (s.t > 5) { s.run = false; me.msg(s.q ? 'Flutuou: é menos denso que a água.' : `Flutuou, com ${nf(Math.min(1, d) * 100, 0)}% do volume dentro da água.`, 'ok'); } },
    ler(s) { const [v, m] = this.vm(s); return [['Massa', nf(m) + ' g'], ['Volume', nf(v) + ' cm³'], ['Densidade', s.q ? '?' : nf(m / v, 2) + ' g/cm³']]; },
    draw(c, s) { const [v] = this.vm(s), w = Math.cbrt(v) * 15; c.fillStyle = AG; c.fillRect(200, 150, 400, 222); c.strokeStyle = NV; c.lineWidth = 5; c.beginPath(); c.moveTo(200, 100); c.lineTo(200, 374); c.lineTo(600, 374); c.lineTo(600, 100); c.stroke(); G.bloco(c, 400, s.y, w, w, s.q ? '?' : '', s.q ? CF : '#E8C79A'); c.globalAlpha = .25; c.fillStyle = CP; if (s.y > 150) c.fillRect(400 - w / 2, Math.max(150, s.y - w), w, s.y - Math.max(150, s.y - w)); c.globalAlpha = 1; G.ln(c, 200, 150, 600, 150, CP, 3); }
  });
  limpa = perg(el, me, 'Densidade do misterioso:', 'g/cm³', () => me.s.q ? me.s.mm / me.s.vv : -1, q => q < 0 ? '' : `d = ${nf(me.s.mm)} ÷ ${me.s.vv} = ${nf(q, 2)} g/cm³. É ${me.s.nome}.`); return me;
};

// ---------- Módulo 6
F.proporcao = el => {
  const R = [['direta', (k, x) => k * x, 'y ÷ x'], ['inversa', (k, x) => k / x, 'x · y'], ['com o quadrado', (k, x) => k * x * x, 'y ÷ x²']]; let r, k, T, sel = -1, ac = 0, tt = 0, feito;
  el.innerHTML = '<div class="placar" id="qp"></div><label class="cl"><span>x = <b id="qx">1</b></span><input type="range" id="qi" min="1" max="6" step="1" value="1" aria-label="valor de x"></label><div class="row fb"><button class="or" id="qm">Medir y</button><button class="alt" id="qn">Outra tabela</button></div><div style="overflow-x:auto"><table id="qt" style="border-collapse:collapse;width:100%;text-align:center;font-variant-numeric:tabular-nums"></table></div><p style="margin:10px 0 4px">Que relação é essa?</p><div class="chips" id="qo">' + R.map(x => `<button>${x[0]}</button>`).join('') + '</div><div class="row fb"><button class="or" id="qk">OK</button></div><div id="qr"></div>';
  const ver = () => { $('qp').textContent = `Acertos: ${ac} de ${tt}`; const td = (a, t) => `<${t} style="border:1px solid #D7DEEA;padding:6px">${a}</${t}>`; $('qt').innerHTML = '<tr>' + ['x', 'y', 'y ÷ x', 'x · y', 'y ÷ x²'].map(a => td(a, 'th')).join('') + '</tr>' + T.map(([x, y]) => '<tr>' + [x, y, y / x, x * y, y / x / x].map(a => td(nf(a, 2), 'td')).join('') + '</tr>').join(''); };
  const novo = () => { r = rnd(0, 2); k = r === 1 ? pick([60, 120, 180]) : pick([.5, 1.5, 2, 2.5, 3]); T = []; sel = -1; feito = false; [...$('qo').children].forEach(b => b.classList.remove('on')); msg('qr', ''); ver(); };
  $('qi').oninput = () => $('qx').textContent = $('qi').value; $('qm').onclick = () => { const x = +$('qi').value; if (!T.some(p => p[0] === x)) T.push([x, R[r][1](k, x)]); T.sort((a, b) => a[0] - b[0]); ver(); }; $('qn').onclick = novo;
  [...$('qo').children].forEach((b, i) => b.onclick = () => { sel = i;[...$('qo').children].forEach((x, j) => x.classList.toggle('on', j === i)); });
  $('qk').onclick = () => { if (feito) return; if (T.length < 3) return msg('qr', 'Meça y para pelo menos três valores de x.', 'info'); if (sel < 0) return msg('qr', 'Escolha uma relação.', 'info'); feito = true; tt++; if (sel === r) ac++; ver(); msg('qr', `${sel === r ? 'Certo!' : 'Ainda não.'} A coluna ${R[r][2]} dá sempre ${nf(k, 2)}: a relação é ${R[r][0]}.`, sel === r ? 'ok' : 'bad'); }; novo();
};
F.ajuste = el => cena(el, {
  h: 450, ctl: [['k', 'Inclinação da reta:', .2, 3, .02, 1, '', 2]], muda(s, i, me) { s.ok = false; me.msg(''); }, bt: [['go', 'OK'], ['nova', 'Novos dados', 'alt']],
  on: { go(s, me) { s.ok = true; const e = Math.abs(s.k - s.kb) / s.kb * 100; me.msg(`A melhor reta calculada tem inclinação ${nf(s.kb, 2)}. A sua diferença foi de ${nf(e, 1)}%.`, e < 3 ? 'ok' : e < 8 ? 'info' : 'bad'); }, nova(s, me) { s.P = null; me.zera(); } },
  init(s) { s.ok = false; if (!s.P) { const k = rnd(6, 24) / 10; s.P = [1, 2, 3, 4, 5, 6, 7, 8].map(x => [x, Math.max(.1, k * x + (Math.random() - .5) * k * 1.4)]); s.kb = s.P.reduce((t, p) => t + p[0] * p[1], 0) / 204; } }, step(s) { s.run = false; }, ler(s) { return [['Sua reta', `y = ${nf(s.k, 2)} · x`]]; },
  draw(c, s) { const ym = Math.ceil(s.kb * 10 / 5) * 5; G.graf(c, { x: 70, y: 45, w: 690, h: 350, xm: 9, ym, xl: 'x', yl: 'y' }, null, (X, Y) => { const li = (k, cor, d) => { const x = Math.min(9, ym / k); G.ln(c, X(0), Y(0), X(x), Y(k * x), cor, 4, d); }; if (s.ok) li(s.kb, CN, [10, 7]); li(s.k, CR); s.P.forEach(p => G.bola(c, X(p[0]), Y(Math.min(ym, p[1])), 9, CP)); }); }
});

// ---------- Módulo 7
F.gps = el => cena(el, {
  h: 470, ctl: [['e', 'Erro do relógio:', 0, 300, 5, 0, 'ns', 0]], muda() { }, ler(s) { return [['Erro em cada distância', nf(s.e * .299792) + ' m']]; },
  draw(c, s) { const S = [[150, 110, CP], [660, 130, CN], [420, 440, CT]], U = [400, 240], d = s.e * .299792 * .9; for (let i = 0; i < 9; i++) { G.ln(c, i * 100, 0, i * 100, 470, '#EDF1F8', 8); G.ln(c, 0, i * 60, 800, i * 60, '#EDF1F8', 8); } S.forEach(([x, y, k]) => { const r = Math.hypot(x - U[0], y - U[1]) + d; c.strokeStyle = k; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.fillStyle = k; c.fillRect(x - 10, y - 10, 20, 20); G.ln(c, x - 28, y, x + 28, y, k, 6); }); G.bola(c, U[0], U[1], 9, CR); G.tx(c, 416, 236, 'você', { a: 'left', fs: 15, c: CR }); G.tx(c, 790, 462, s.e ? 'os círculos não se cruzam num ponto só' : 'os três círculos se cruzam em você', { a: 'right', fs: 15, c: s.e ? CR : CN }); }
});
F.pulso = el => {
  let L = []; el.innerHTML = '<button id="ub" style="width:100%;height:150px;font-size:20px;background:#DC2626;color:#fff;border-radius:14px;touch-action:manipulation">Toque a cada batida</button><div class="ler" id="ul"></div><div id="um"></div><div class="row fb"><button class="alt" id="uz">↺ Recomeçar</button></div>';
  const ver = () => { const n = L.length - 1, T = n > 0 ? (L[n] - L[0]) / 1000 / n : 0; $('ul').innerHTML = `<div>Batidas<b>${L.length}</b></div><div>Período<b>${T ? nf(T, 2) + ' s' : '—'}</b></div><div>Frequência<b>${T ? nf(1 / T, 2) + ' Hz' : '—'}</b></div><div>Por minuto<b>${T ? nf(60 / T, 0) : '—'}</b></div>`; if (n >= 15) msg('um', 'Quinze intervalos já dão uma boa média. Continue para melhorar.', 'ok'); };
  $('ub').onpointerdown = () => { const t = performance.now(); if (L.length && t - L[L.length - 1] > 4000) L = []; L.push(t); ver(); }; $('uz').onclick = () => { L = []; msg('um', ''); ver(); }; ver();
};

// ---------- Desafios
F.des.converte = {
  h: 300, init(s) { s.x = s.z = 0; }, step(s, dt) { s.x += s.o.k / 3.6 * dt; s.z += clamp(s.v[0], 0, 200) * dt; if (s.t > 3) s.run = false; },
  draw(c, s) { const E = 550 / (s.o.k / 3.6 * 3), car = (x, y, cor) => { c.fillStyle = cor; c.strokeStyle = NV; c.lineWidth = 3; c.beginPath(); c.roundRect(x, y - 38, 96, 26, 8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x + 22, y - 60, 48, 24, 8); c.fill(); c.stroke(); c.fillStyle = NV;[22, 74].forEach(d => { c.beginPath(); c.arc(x + d, y - 11, 11, 0, 7); c.fill(); }); }; [120, 240].forEach(y => G.chao(c, y)); car(20 + s.x * E, 120, CP); car(20 + Math.min(1300, s.z * E), 240, CF); G.tx(c, 790, 36, `${s.o.k} km/h`, { a: 'right', c: CP }); G.tx(c, 790, 170, s.v ? nf(s.v[0], 2) + ' m/s' : '? m/s', { a: 'right', c: CF }); if (s.v && !s.run) { const ok = Math.abs(s.z - s.x) < .012 * s.x; G.tx(c, 400, 290, ok ? 'andaram juntos: é a mesma velocidade' : s.z > s.x ? 'o laranja foi rápido demais' : 'o laranja ficou para trás', { c: ok ? CN : CR }); } }
};
F.des.notacao = {
  h: 230, init(s) { s.p = 0; }, step(s, dt) { s.p = Math.min(1, s.p + dt); if (s.p >= 1) s.run = false; },
  draw(c, s) { const X = l => 50 + clamp(l + 8, 0, 18.5) * 700 / 18.5; G.ln(c, 40, 130, 760, 130, NV, 4); for (let k = -8; k <= 10; k++) { G.ln(c, X(k), 122, X(k), 138, NV, 2); if (k % 2 === 0) G.tx(c, X(k), 172, '10' + EXP(k), { fs: 14, c: CZ, w: 500 }); } if (s.v) { const a = s.v[0], n = s.v[1], q = Math.log10(s.o.a) + s.o.n; if (a > 0) { const l = (Math.log10(a) + n) * s.p, ok = Math.abs(l - q) < .01; G.bola(c, X(l), 130, 13); G.tx(c, X(l), 210, 'o seu', { fs: 15, c: CF }); if (!s.run) { G.ln(c, X(q), 60, X(q), 130, CN, 4); G.tx(c, clamp(X(q), 120, 680), 46, 'valor certo', { fs: 15, c: CN }); if (ok && (a < 1 || a >= 10)) G.tx(c, 400, 90, 'o valor é igual, mas a deve ficar entre 1 e 10', { fs: 15, c: CR }); } } else G.tx(c, 400, 90, 'a precisa ser positivo', { c: CR }); } }
};
F.des.tanque = {
  h: 360, init(s) { s.q = 0; }, step(s, dt) { const V = s.o.a * s.o.b * s.o.c / 1000, m = clamp(s.v[0], 0, V * 1.6); s.q = Math.min(m, s.q + V * .45 * dt); if (s.q >= m) s.run = false; },
  draw(c, s) { const o = s.o, V = o.a * o.b * o.c / 1000, E = Math.min(480 / o.a, 230 / o.c), w = o.a * E, h = o.c * E, x = 400 - w / 2, y = 320, f = Math.min(1, s.q / V); c.fillStyle = AG; c.fillRect(x, y - h * f, w, h * f); if (s.q > V) { c.fillRect(x - 60, y - 6, w + 120, 8); c.fillRect(x - 9, y - h, 9, h); c.fillRect(x + w, y - h, 9, h); } if (s.run) G.ln(c, 400, 20, 400, y - h * f, CP, 8); c.strokeStyle = NV; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x, y); c.lineTo(x + w, y); c.lineTo(x + w, y - h); c.stroke(); G.tx(c, 400, 352, o.a + ' cm', { fs: 15, c: CZ }); G.tx(c, x + w + 16, y - h / 2, o.c + ' cm', { fs: 15, a: 'left', c: CZ }); G.tx(c, 20, 40, `fundo: ${o.b} cm`, { fs: 15, a: 'left', c: CZ }); if (s.v) { G.tx(c, x + w * .25, y - h / 2 + 8, nf(s.q) + ' L', { fs: 20 }); if (!s.run) { const e = s.v[0] / V; G.tx(c, 780, 40, Math.abs(e - 1) < .011 ? 'encheu certinho!' : e > 1 ? 'transbordou' : 'faltou água', { a: 'right', c: Math.abs(e - 1) < .011 ? CN : CR }); } } }
};
F.des.media = {
  h: 250, init(s) { s.p = 0; }, step(s, dt) { s.p = Math.min(1, s.p + dt); if (s.p >= 1) s.run = false; },
  draw(c, s) { const L = s.o.l, a = Math.min(...L) - .3, b = Math.max(...L) + .3, X = v => 60 + clamp((v - a) / (b - a), -.05, 1.05) * 680; if (s.v) { const [m, d] = s.v; c.fillStyle = '#FDE3C8'; c.fillRect(X(m - d * s.p), 40, X(m + d * s.p) - X(m - d * s.p), 130); G.ln(c, X(m), 34, X(m), 170, CF, 4); G.tx(c, clamp(X(m), 100, 700), 26, 'sua média', { fs: 14, c: CF }); } G.ln(c, 50, 170, 750, 170, NV, 4); for (let k = Math.ceil(a * 10 - 1e-6); k <= b * 10 + 1e-6; k++) { G.ln(c, X(k / 10), 164, X(k / 10), 178, NV, 2); if (k % 2 === 0) G.tx(c, X(k / 10), 212, nf(k / 10), { fs: 14, c: CZ, w: 500 }); } const n = {}; L.forEach(v => { n[v] = (n[v] || 0) + 1; G.bola(c, X(v), 176 - n[v] * 26, 11, CP); }); }
};
F.des.material = {
  h: 400, init(s) { s.y = 0; }, step(s, dt) { s.y = Math.min(1, s.y + dt * .8); if (s.y >= 1) s.run = false; },
  draw(c, s) { const o = s.o, v = o.b - o.a, r = Math.cbrt(v) * 13, y0 = 380, p = s.v ? s.y : 0, py = 50 + p * (y0 - r / 2 - 54), f = clamp((py + r / 2 - (y0 - o.a * 1.25)) / r, 0, 1); proveta(c, 200, y0, o.a + v * f); G.ln(c, 265, 0, 265, py - r / 2, CT, 3); G.bloco(c, 265, py + r / 2, r, r, '', s.v && !s.run ? COR[o.r] : '#E8EBF1'); G.tx(c, 440, 80, `massa: ${nf(o.m)} g`, { a: 'left' }); G.tx(c, 440, 116, `água: ${o.a} → ${o.b} mL`, { a: 'left' }); if (s.v && !s.run) { const ok = Math.abs(s.v[0] - o.r) < .011 * o.r; G.tx(c, 440, 180, `sua densidade: ${nf(s.v[0], 2)}`, { a: 'left', c: ok ? CN : CR }); G.tx(c, 440, 220, `material: ${F.MAT[o.r]}`, { a: 'left', fs: 16 }); } }
};
F.des.reta = {
  h: 420, init(s) { s.p = 0; }, step(s, dt) { s.p = Math.min(1, s.p + dt); if (s.p >= 1) s.run = false; },
  draw(c, s) { const o = s.o, xm = 100, ym = Math.ceil(o.k * 100 / 20) * 20; G.graf(c, { x: 80, y: 45, w: 680, h: 320, xm, ym, xl: 'volume (cm³)', yl: 'massa (g)' }, null, (X, Y) => { if (s.v) { const k = Math.max(0, s.v[0]), x = Math.min(xm, ym / Math.max(k, 1e-9)) * s.p; G.ln(c, X(0), Y(0), X(x), Y(k * x), CR, 4); if (!s.run) { G.ln(c, X(o.z), Y(0), X(o.z), Y(clamp(s.v[1], 0, ym)), CF, 2.5, [8, 6]); G.bola(c, X(o.z), Y(clamp(s.v[1], 0, ym)), 10, CF); } } G.bola(c, X(o.x), Y(o.x * o.k), 10, CP); G.tx(c, X(o.x) + 14, Y(o.x * o.k) + 28, `${o.x} cm³, ${nf(o.x * o.k)} g`, { a: 'left', fs: 14, c: CP }); }); }
};
F.des.sonar = {
  h: 430, init(s) { s.y = 0; }, step(s, dt) { const D = s.o.v * s.o.t / 2, m = clamp(s.v[0], 0, D * 1.15); s.y = Math.min(m, s.y + D * .5 * dt); if (s.y >= m) s.run = false; },
  draw(c, s) { const D = s.o.v * s.o.t / 2, E = 290 / D; c.fillStyle = '#DCEEFB'; c.fillRect(0, 70, 800, 292); c.fillStyle = '#C8A77A'; c.fillRect(0, 360, 800, 70); G.ln(c, 0, 70, 800, 70, CP, 4); c.fillStyle = NV; c.beginPath(); c.moveTo(300, 46); c.lineTo(500, 46); c.lineTo(470, 84); c.lineTo(330, 84); c.fill(); c.fillStyle = CF; c.fillRect(360, 20, 60, 26); for (let i = 1; i < 5; i++) { c.strokeStyle = '#7FB2DE'; c.lineWidth = 3; c.beginPath(); c.arc(340, 84, i * 55, .9, 2.2); c.stroke(); } G.ln(c, 440, 84, 440, 70 + s.y * E, CT, 3); G.bola(c, 440, 70 + s.y * E, 11); if (s.y) G.tx(c, 470, 74 + s.y * E, nf(s.y, 0) + ' m', { a: 'left' }); if (s.v && !s.run) { const e = s.v[0] / D; G.tx(c, 400, 404, Math.abs(e - 1) < .011 ? 'tocou o fundo: conta certa!' : e > 1 ? (Math.abs(e - 2) < .03 ? 'fundo demais: faltou dividir por 2' : 'a sonda passou do fundo') : 'a sonda parou antes do fundo', { c: Math.abs(e - 1) < .011 ? '#14532D' : '#991B1B' }); } }
};
