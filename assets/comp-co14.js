// Ferramentas comuns das simulações de Computação (CO14 em diante). Usa desafio.js e fisica-w.js (cena, G, certo, F).
const TAU = 2 * Math.PI, LJ = '#FFE3C7', CI = '#E8ECF5', VM = '#FBD9D9', LT = '#C2560C', RX = '#F3E3F7';
const md = (a, n) => ((a % n) + n) % n;
const PARA = T => ({ init(s) { }, step(s, dt) { if (s.t >= T) { s.t = T; s.run = false; } } });
const sorte = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const suave = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
const fim = (c, y, t, ok) => G.tx(c, 400, y, t, { fs: 17, c: ok ? CN : CR });
const ret = (c, x, y, w, h, cor = '#fff', bo = NV, r = 6, lw = 2) => { c.fillStyle = cor; c.strokeStyle = bo; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); if (lw) c.stroke(); };
const cel = (c, x, y, w, t, cor = '#fff', tc = NV, h = w, bo = NV) => { ret(c, x, y, w, h, cor, bo, 5); if (t !== '') G.tx(c, x + w / 2, y + h / 2 + Math.min(w, h) * .23, t, { fs: Math.min(Math.min(w, h) * .43, w / (String(t).length * .98)), c: tc }); };
const fila = (c, t, x, y, w, cor, tc, sep = 4) => [...String(t)].forEach((l, i) => cel(c, x + i * (w + sep), y, w, l, typeof cor === 'function' ? cor(i) : cor, tc));
// texto em letra de máquina (tamanho em px), para trechos de programa
const mono = (c, x, y, s, px = 24, cor = NV, a = 'left', w = 600) => { c.fillStyle = cor; c.font = `${w} ${px}px "DejaVu Sans Mono",Menlo,Consolas,monospace`; c.textAlign = a; c.fillText(s, x, y); };
// programa com a linha atual acesa
const codigo = (c, L, x, y, w, lin = -1, px = 22, alt = 34) => { ret(c, x, y, w, L.length * alt + 18, '#F7F9FE', '#C9D7F5', 8); L.forEach((l, i) => { if (i === lin) { c.fillStyle = LJ; c.fillRect(x + 3, y + 9 + i * alt, w - 6, alt); } mono(c, x + 14, y + 9 + i * alt + alt * .7, String(i + 1), px * .75, '#9AA8C7'); mono(c, x + 44, y + 9 + i * alt + alt * .7, l, px, NV); }); };
// caixa de variável com etiqueta
const vari = (c, x, y, nome, val, o = {}) => { const w = o.w || 150, h = o.h || 74; ret(c, x, y, w, h, o.cor || '#fff', NV, 8, 3); ret(c, x + 12, y - 16, w - 24, 32, NV, NV, 6); mono(c, x + w / 2, y + 7, nome, 19, '#fff', 'center'); G.tx(c, x + w / 2, y + h - 14, val, { fs: o.fs || 21, c: o.tc || LT }); };
// caixa para o aluno digitar
function campo(el, rot, val, max, cb, livre) { const d = document.createElement('div'); d.innerHTML = `<label class="cl"><span>${rot}</span><input type="text" maxlength="${max}" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:100%;height:44px;font:600 17px Poppins,sans-serif;border:2px solid #C9D2E6;border-radius:10px;padding:0 10px;color:#0E2354"></label>`; el.appendChild(d); const i = d.querySelector('input'); i.value = val; i.oninput = () => cb(i.value, i); return i; }
const ASP = t => '“' + t + '”';
// Simulações do volume CO14 · Dados, Tipos e Variáveis
// ================================================================ Módulo 1
const TP = ['Inteiro', 'Decimal', 'Texto', 'Lógico'];
F.separar = el => escolha(el, [
  ['Quantos irmãos você tem', 0, 'Conta de um em um: inteiro.'], ['Sua altura em metros', 1, 'É medida, com casas decimais.'], ['O telefone da sua casa', 2, 'Ninguém soma telefones, e o zero da frente importa.'], ['O ônibus já passou?', 3, 'Só há duas respostas: sim ou não.'],
  ['O nome da sua rua', 2, 'É uma fila de letras.'], ['A temperatura da sala', 1, 'Medida: 24,5 °C, por exemplo.'], ['O CEP da escola', 2, 'É etiqueta: 01310-100 não pode perder o zero.'], ['Gols numa partida', 0, 'Não existe meio gol.'], ['A luz está acesa?', 3, 'Verdadeiro ou falso.'],
  ['A massa de um cachorro, em kg', 1, 'Medida: 7,3 kg.'], ['A placa de um carro', 2, 'Letras e algarismos: etiqueta.'], ['Páginas de um livro', 0, 'Contagem.'], ['A senha é igual à guardada?', 3, 'Uma comparação dá verdadeiro ou falso.'], ['A média de três notas', 1, 'Pode ter casas decimais, mesmo saindo de inteiros.'], ['O número da camisa', 2, 'Serve para reconhecer o jogador, não para fazer conta.']], TP);
const PD = { i: ['12', '5', 'inteiro', CI], d: ['2,5', '0,4', 'decimal', LJ], x: ['“sol”', '“ar”', 'texto', VD], l: ['V', 'F', 'lógico', RX] };
const PO = { mais: { i: '17', d: '2,9', x: '“solar”', l: null, s: '+' }, metade: { i: '6', d: '1,25', x: null, l: null, s: 'metade' }, maiusc: { i: null, d: null, x: '“SOL”', l: null, s: 'maiúsculas' }, nao: { i: null, d: null, x: null, l: 'F', s: 'não' }, igual: { i: 'falso', d: 'falso', x: 'falso', l: 'falso', s: 'é igual?' } };
F.poderes = el => cena(el, {
  h: 330, sel: [['k', 'Tipo', [['i', 'Inteiro'], ['d', 'Decimal'], ['x', 'Texto'], ['l', 'Lógico']]], ['o', 'Operação', [['mais', '+'], ['metade', 'Metade'], ['maiusc', 'Maiúsculas'], ['nao', 'Não'], ['igual', 'É igual?']]]], muda() { },
  draw(c, s) { const [a, b, n, cor] = PD[s.k], o = PO[s.o], um = s.o === 'metade' || s.o === 'maiusc' || s.o === 'nao', r = o[s.k]; cel(c, um ? 80 : 40, 60, 150, a, cor, NV, 80); G.tx(c, um ? 340 : 220, 112, um ? '→ ' + o.s : s.o === 'igual' ? '=?' : o.s, { fs: 21, c: LT }); if (!um) cel(c, 255, 60, 150, b, cor, NV, 80); G.seta(c, um ? 450 : 425, 100, 80, 0, CF); if (r === null) { cel(c, 560, 60, 190, 'erro', VM, CR, 80, CR); G.tx(c, 400, 220, `Essa operação não faz sentido`, { fs: 18, c: CR }); G.tx(c, 400, 256, `para o tipo ${n}.`, { fs: 18, c: CR }); } else { cel(c, 560, 60, 190, r, s.o === 'igual' ? RX : cor, CN, 80); G.tx(c, 400, 220, s.o === 'igual' ? 'Entram dois valores, sai um lógico.' : 'Funciona: o resultado também é ' + n + '.', { fs: 18, c: CN }); if (s.o === 'mais' && s.k === 'x') G.tx(c, 400, 256, 'Nos textos, + junta.', { fs: 16, c: CZ }); } }
});
F.des.campos = {
  h: 400, ...PARA(2.6), draw(c, s) { const o = s.o, r = o.n - o.t * 1.5, d = (r - o.x) / 2, i = d + o.x, L = [...Array(o.t).fill(['texto', VD]), ...Array(o.t / 2).fill(['lógico', RX]), ...Array(i).fill(['inteiro', CI]), ...Array(d).fill(['decimal', LJ])], q = s.v ? Math.floor(L.length * suave(s.t / 2.3) + 1e-6) : 0; L.forEach((l, k) => { const x = 30 + k % 6 * 125, y = 16 + Math.floor(k / 6) * 52, a = k < q; ret(c, x, y, 115, 42, a ? l[1] : '#fff', a ? NV : '#C9D2E6'); G.tx(c, x + 57, y + 28, a ? l[0] : '?', { fs: 14, c: a ? NV : CZ }); }); if (s.v && !s.run) { const A = s.v[0] === i, B = s.v[1] === d; G.tx(c, 400, 352, `inteiros: ${i} · decimais: ${d}`, { fs: 17 }); fim(c, 388, A && B ? 'formulário completo!' : A ? 'inteiros certos; confira os decimais' : B ? 'decimais certos; confira os inteiros' : 'confira as duas contagens', A && B); } }
};
// ================================================================ Módulo 2
F.bolsa = el => cena(el, {
  h: 430, ctl: [['d', 'Casas decimais guardadas:', 1, 5, 1, 3, '', 0]], sel: [['m', 'O que fazer com as casas que sobram', [['c', 'Cortar'], ['a', 'Arredondar']]]], bt: [['go', '▶ Rodar 22 meses'], ZERA],
  init(s) { s.g = 7; s.x = s.y = 1000; s.A = [[0, 1000]]; s.B = [[0, 1000]]; s.di = 0; },
  step(s) { const k = 10 ** s.d, f = s.m === 'c' ? Math.floor : Math.round; for (let j = 0; j < 6000; j++) { s.g = (s.g * 16807) % 2147483647; const e = (s.g / 2147483647 - .5) * .2 + 7e-5; s.x += e; s.y = Math.max(0, f((s.y + e) * k) / k); } s.di += 2; const M = s.di / 21.8; s.A.push([M, s.x]); s.B.push([M, s.y]); if (s.di >= 480) s.run = false; },
  ler: s => [['Certo', nf(s.x, 1)], [s.m === 'c' ? 'Cortando' : 'Arredondando', nf(s.y, 1)], ['Sumiram', nf(s.x - s.y, 1)]],
  draw(c, s) { const b = { x: 80, y: 60, w: 690, h: 300, xm: 22, ym: 1300, xl: 'meses', yl: 'índice', cor: CN }; G.graf(c, b, s.A, (X, Y) => { c.strokeStyle = CR; c.lineWidth = 4; c.beginPath(); s.B.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](X(Math.min(22, p[0])), Y(p[1]))); c.stroke(); }); G.tx(c, 770, 34, 'verde: sem cortar · vermelho: programa', { fs: 13, a: 'right', c: CZ }); }
});
const bomb = (c, x, y, r, al = 1) => { G.bola(c, x, y, r, '#B45309', al); };
F.caixas = el => cena(el, {
  h: 440, ctl: [['n', 'Bombons:', 0, 90, 1, 50, '', 0], ['k', 'Cabem em cada caixa:', 2, 12, 1, 8, '', 0]], muda() { }, ler: s => [[`${s.n} // ${s.k}`, Math.floor(s.n / s.k)], [`${s.n} % ${s.k}`, s.n % s.k]],
  draw(c, s) { const q = Math.floor(s.n / s.k), r = s.n % s.k, tot = q + (r ? 1 : 0), C = tot > 18 ? 9 : 6, w = 760 / C - 8, L = Math.ceil(tot / C), h = Math.min(92, 330 / Math.max(1, L) - 8); for (let i = 0; i < tot; i++) { const x = 20 + i % C * (w + 8), y = 16 + Math.floor(i / C) * (h + 8), u = i < q ? s.k : r, m = i < q; ret(c, x, y, w, h, m ? LJ : '#fff', m ? NV : CR, 8, 3); const cc = 4, z = Math.min(w / 4.6, h / 3.5) * .42; for (let j = 0; j < u; j++) bomb(c, x + w / 2 + (j % cc - 1.5) * z * 2.5, y + h / 2 + (Math.floor(j / cc) - (Math.ceil(u / cc) - 1) / 2) * z * 2.5, z); } G.tx(c, 400, 386, `${s.k} · ${q} + ${r} = ${s.n}`, { fs: 21 }); G.tx(c, 400, 424, r ? `a caixa vermelha está incompleta: sobram ${r}` : 'não sobrou nada: resto zero', { fs: 15, c: r ? CR : CN }); }
});
F.des.dias = {
  h: 400, ...PARA(2.8), draw(c, s) { const n = s.o.n, q = Math.floor(n / 24), r = n % 24, u = s.v ? suave(s.t / 2.5) : 0, h = n * u; for (let i = 0; i < 14; i++) { const x = 20 + i % 7 * 110, y = 20 + Math.floor(i / 7) * 130, f = clamp(h / 24 - i, 0, 1); ret(c, x, y, 100, 116, '#fff', i < Math.ceil(n / 24) ? NV : '#D7DEEA', 8); if (f > 0) { c.fillStyle = f >= 1 - 1e-9 ? '#BFE3CA' : LJ; c.fillRect(x + 3, y + 113 - 110 * f, 94, 110 * f); } G.tx(c, x + 50, y + 66, f >= 1 - 1e-9 ? '24 h' : f > 0 ? Math.round(f * 24) + ' h' : '', { fs: 17 }); } if (s.v && !s.run) { const A = s.v[0] === q, B = s.v[1] === r; G.tx(c, 400, 322, `${n} = 24 · ${q} + ${r}`, { fs: 20 }); fim(c, 372, A && B ? 'conta exata!' : A ? 'dias certos; confira a sobra' : B ? 'sobra certa; confira os dias' : 'confira o quociente e o resto', A && B); } else G.tx(c, 400, 322, `${Math.round(h)} de ${n} horas`, { fs: 17, c: CZ }); }
};
// ================================================================ Módulo 3
const reg = (c, t, y, cor, tc, x0) => { const L = Math.max(1, t.length), w = Math.min(54, 768 / L - 4), x = x0 === undefined ? 400 - L * (w + 4) / 2 : x0;[...t].forEach((l, i) => { cel(c, x + i * (w + 4), y, w, l === ' ' ? '␣' : l, cor(i), NV); G.tx(c, x + i * (w + 4) + w / 2, y - 9, i, { fs: Math.min(14, w * .36), c: LT }); }); return [x, w]; };
F.regua = el => {
  let me; const st = { m: 'MARIA ANTÔNIA' }; me = cena(el, {
    h: 290, ctl: [['i', 'Começo do recorte:', 0, 20, 1, 6, '', 0], ['j', 'Fim do recorte (não entra):', 0, 20, 1, 13, '', 0]], muda() { }, ler: s => [['Tamanho', st.m.length], ['Recorte', ASP(st.m.slice(s.i, s.j))]],
    draw(c, s) { reg(c, st.m, 50, i => i >= s.i && i < s.j ? LJ : CI); mono(c, 400, 176, `texto[${s.i}:${s.j}]`, 28, NV, 'center'); const r = st.m.slice(s.i, s.j); if (r) { const w = Math.min(50, 768 / r.length - 4); fila(c, r, 400 - r.length * (w + 4) / 2, 206, w, LJ, LT); } else G.tx(c, 400, 240, 'recorte vazio: 0 caracteres', { fs: 17, c: CZ }); }
  }); campo(el, 'Escreva um texto (até 20 caracteres):', st.m, 20, v => { st.m = v || ' '; me.draw(); }); return me;
};
F.maisjunta = el => cena(el, {
  h: 290, ctl: [['p', 'Primeiro:', 0, 99, 1, 10, '', 0], ['q', 'Segundo:', 0, 99, 1, 5, '', 0]], sel: [['k', 'Guardados como', [['n', 'Números'], ['x', 'Textos']]]], muda() { },
  draw(c, s) { const x = s.k === 'x', a = x ? ASP(s.p) : s.p, b = x ? ASP(s.q) : s.q, r = (p, q) => x ? ASP(`${p}${q}`) : p + q, cor = x ? VD : CI;[[a, b, r(s.p, s.q), 40], [b, a, r(s.q, s.p), 140]].forEach(([p, q, v, y]) => { cel(c, 60, y, 150, p, cor, NV, 72); G.tx(c, 245, y + 48, '+', { fs: 24, c: LT }); cel(c, 280, y, 150, q, cor, NV, 72); G.tx(c, 470, y + 48, '=', { fs: 24, c: LT }); cel(c, 510, y, 230, v, LJ, LT, 72); }); const ig = r(s.p, s.q) === r(s.q, s.p); G.tx(c, 400, 262, ig ? 'inverter não mudou nada' : 'inverter mudou o resultado', { fs: 17, c: ig ? CN : CR }); }
});
F.des.junta = {
  h: 270, ...PARA(2.2), draw(c, s) { const o = s.o, t = o.a + ' ' + o.b, n = t.length, p = o.a.length + 1, q = s.v ? n * suave(s.t / 2) : 0; const L = n, w = Math.min(54, 768 / L - 4), x = 400 - L * (w + 4) / 2;[...t].forEach((l, i) => { const a = i < q; cel(c, x + i * (w + 4), 60, w, l === ' ' ? '␣' : l, a ? i === p ? '#BFE3CA' : i === p - 1 ? LJ : CI : '#fff', NV); if (a) G.tx(c, x + i * (w + 4) + w / 2, 50, i, { fs: Math.min(14, w * .36), c: LT }); }); if (s.v && !s.run) { const A = s.v[0] === n, B = s.v[1] === p; G.tx(c, 400, 176, `tamanho ${n} · sobrenome na posição ${p}`, { fs: 17 }); fim(c, 236, A && B ? 'certinho!' : A ? 'tamanho certo; confira a posição' : B ? 'posição certa; confira o tamanho' : 'conte de novo, com o espaço', A && B); } }
};
// ================================================================ Módulo 4
const ALT = [104, 131, 120, 142, 112, 126, 120, 98];
F.borda = el => cena(el, {
  h: 400, ctl: [['a', 'Limite, em cm:', 95, 145, 1, 120, '', 0]], sel: [['k', 'Regra', [['>', 'maior que'], ['>=', 'maior ou igual']]]], muda() { }, ler: s => { const f = v => s.k === '>' ? v > s.a : v >= s.a; return [['Entram', ALT.filter(f).length], ['Na borda', ALT.filter(v => v === s.a).length]]; },
  draw(c, s) { const f = v => s.k === '>' ? v > s.a : v >= s.a, Y = 320, k = 1.9; mono(c, 400, 32, `altura ${s.k} ${s.a}`, 26, NV, 'center'); G.ln(c, 10, Y, 790, Y, CH, 4); ALT.forEach((v, i) => { const x = 58 + i * 98, ok = f(v); G.gente(c, x, Y, v * k, ok ? CN : CR); G.tx(c, x, Y + 30, v, { fs: 16 }); G.tx(c, x, Y + 60, ok ? 'entra' : 'não', { fs: 14, c: ok ? CN : CR }); }); G.ln(c, 10, Y - s.a * k, 790, Y - s.a * k, CP, 3, [10, 8]); }
});
const retaN = (c, n, y, f, C = 10) => { const w = 760 / C - 6; for (let i = 0; i < n; i++) { const v = i + 1, ok = f(v); cel(c, 20 + i % C * (w + 6), y + Math.floor(i / C) * 48, w, v, ok ? '#BFE3CA' : '#fff', ok ? CN : CZ, 42, ok ? CN : '#C9D2E6'); } };
F.eou = el => cena(el, {
  h: 330, ctl: [['p', 'Primeiro limite:', 1, 30, 1, 8, '', 0], ['q', 'Segundo limite:', 1, 30, 1, 21, '', 0]], sel: [['m', 'Primeira', [['>=', 'x ≥'], ['<', 'x <']]], ['o', 'Ligação', [['and', 'e (and)'], ['or', 'ou (or)']]], ['r', 'Segunda', [['<', 'x <'], ['>=', 'x ≥']]]], muda() { },
  fn: s => v => { const A = s.m === '<' ? v < s.p : v >= s.p, B = s.r === '<' ? v < s.q : v >= s.q; return s.o === 'and' ? A && B : A || B; }, ler(s) { let n = 0; for (let v = 1; v <= 30; v++) if (this.fn(s)(v)) n++; return [['Verdadeiros', n], ['Falsos', 30 - n]]; },
  draw(c, s) { mono(c, 400, 40, `x ${s.m} ${s.p} ${s.o} x ${s.r} ${s.q}`, 26, NV, 'center'); retaN(c, 30, 76, this.fn(s)); G.tx(c, 400, 260, s.o === 'and' ? 'os dois lados precisam ser verdadeiros' : 'basta um lado ser verdadeiro', { fs: 16, c: CP }); }
});
F.des.conte = {
  h: 440, ...PARA(3), draw(c, s) { const { a, b } = s.o, v = s.v ? Math.floor(40 * suave(s.t / 2.6) + 1e-6) : 0; retaN(c, 40, 20, x => x <= v && x >= a && x < b); if (s.v) for (let i = 1; i <= v; i++) if (i < a || i >= b) cel(c, 20 + (i - 1) % 10 * 76, 20 + Math.floor((i - 1) / 10) * 48, 70, i, LJ, LT, 42); G.tx(c, 400, 250, 'verde: regra com “e” · laranja: regra com “ou”', { fs: 14, c: CZ }); if (s.v && !s.run) { const A = s.v[0] === b - a, B = s.v[1] === 40 - b + a; G.tx(c, 400, 312, `${b - a} verdes e ${40 - b + a} laranjas`, { fs: 20 }); fim(c, 372, A && B ? 'contagem perfeita!' : A ? 'o “e” está certo; confira o “ou”' : B ? 'o “ou” está certo; confira o “e”' : 'cuidado com as bordas', A && B); } }
};
// ================================================================ Módulo 5
const PG = [
  { L: ['pontos = 10', 'bonus = 3', 'pontos = pontos + bonus', 'bonus = bonus * 2', 'pontos = pontos + bonus'], e: [['pontos', 10], ['bonus', 3], ['pontos', 13], ['bonus', 6], ['pontos', 19]] },
  { L: ['n = 0', 'total = 0', 'n = n + 1', 'total = total + 12', 'n = n + 1', 'total = total + 20'], e: [['n', 0], ['total', 0], ['n', 1], ['total', 12], ['n', 2], ['total', 32]] },
  { L: ['preco = 10', 'total = preco * 3', 'preco = 50'], e: [['preco', 10], ['total', 30], ['preco', 50]] },
  { L: ['a = 7', 'b = a', 'c = 100', 'a = 2', 'b = b + a'], e: [['a', 7], ['b', 7], ['c', 100], ['a', 2], ['b', 9]] }];
const estado = (P, k) => { const r = {}; P.e.forEach(([n]) => r[n] = '?'); P.e.slice(0, k).forEach(([n, v]) => r[n] = v); return r; };
F.mesa = el => cena(el, {
  h: 440, sel: [['p', 'Programa', PG.map((_, i) => [i, String(i + 1)])]], bt: [['um', 'Avançar uma linha'], ZERA], on: { um(s) { if (s.k < PG[s.p].L.length) s.k++; } }, init(s) { s.k = 0; }, step(s) { s.run = false; },
  draw(c, s) { const P = PG[s.p], R = estado(P, s.k), N = Object.keys(R), ult = s.k ? P.e[s.k - 1][0] : ''; codigo(c, P.L, 20, 20, 430, s.k - 1, 23, 40); N.forEach((n, i) => vari(c, 540, 46 + i * 116, n, R[n], { w: 200, h: 84, cor: n === ult ? LJ : '#fff', tc: R[n] === '?' ? CZ : LT })); G.tx(c, 400, 420, s.k === 0 ? 'nenhuma linha rodou ainda' : s.k === P.L.length ? 'fim do programa' : `rodou a linha ${s.k}`, { fs: 16, c: CP }); }
});
F.troca = el => cena(el, {
  h: 400, ctl: [['x', 'Valor de a:', 0, 20, 1, 3, '', 0], ['y', 'Valor de b:', 0, 20, 1, 8, '', 0]], sel: [['m', 'Programa', [['2', 'Sem temporária'], ['3', 'Com temporária']]]], bt: [['um', 'Avançar uma linha'], ZERA], on: { um(s) { if (s.k < +s.m) s.k++; } }, init(s) { s.k = 0; }, step(s) { s.run = false; },
  draw(c, s) { const L = s.m === '2' ? ['a = b', 'b = a'] : ['temp = a', 'a = b', 'b = temp']; let a = s.x, b = s.y, t = '?'; for (let i = 0; i < s.k; i++) { if (L[i] === 'temp = a') t = a; if (L[i] === 'a = b') a = b; if (L[i] === 'b = a') b = a; if (L[i] === 'b = temp') b = t; } const q = s.k ? L[s.k - 1].split(' ')[0] : ''; codigo(c, L, 250, 14, 300, s.k - 1, 24, 40);[['a', a], ['b', b], ...(s.m === '3' ? [['temp', t]] : [])].forEach(([n, v], i, A) => vari(c, 400 - A.length * 105 + i * 210 + 20, 200, n, v, { w: 170, h: 88, cor: n === q ? LJ : '#fff', tc: v === '?' ? CZ : LT })); const f = s.k === L.length, ok = a === s.y && b === s.x; G.tx(c, 400, 350, f ? ok ? 'trocados!' : `o ${s.x} se perdeu` : 'avance e observe', { fs: 19, c: f ? ok ? CN : CR : CZ }); }
});
F.des.mesa = {
  h: 420, ...PARA(3), draw(c, s) { const o = s.o, L = [`a = ${o.a}`, `b = ${o.b}`, 'a = a + b', 'b = a - b', `a = a * ${o.k}`], S = [[o.a, '?'], [o.a, o.b], [o.a + o.b, o.b], [o.a + o.b, o.a], [(o.a + o.b) * o.k, o.a]], k = s.v ? Math.min(5, Math.floor(s.t / 3 * 5.001) + (s.run ? 0 : 1)) : 0; codigo(c, L, 30, 20, 360, Math.min(k, 5) - 1, 25, 44); const r = k ? S[Math.min(k, 5) - 1] : ['?', '?'];['a', 'b'].forEach((n, i) => vari(c, 480, 50 + i * 120, n, r[i], { w: 220, h: 90, tc: r[i] === '?' ? CZ : LT })); if (s.v && !s.run) { const A = s.v[0] === S[4][0], B = s.v[1] === S[4][1]; fim(c, 340, `a = ${S[4][0]} e b = ${S[4][1]}`, A && B); fim(c, 390, A && B ? 'teste de mesa perfeito!' : A ? 'a certo; confira b' : B ? 'b certo; confira a' : 'refaça linha por linha', A && B); } }
};
// ================================================================ Módulo 6
const MS = [['3 · x + 5', x => 3 * x + 5], ['10 − x', x => 10 - x], ['x · x + 1', x => x * x + 1], ['resto de x por 4', x => x % 4], ['20 + 2 · x', x => 20 + 2 * x]];
const desMaq = (c, y, e, s, rot, cor = NV) => { cel(c, 60, y, 150, e, CI, NV, 84); G.seta(c, 220, y + 42, 60, 0, CF); ret(c, 295, y - 14, 210, 112, cor, NV, 12); rot.forEach((t, i) => G.tx(c, 400, y + 50 + (i - (rot.length - 1) / 2) * 32, t, { fs: 17, c: '#fff' })); G.seta(c, 515, y + 42, 60, 0, CF); cel(c, 590, y, 150, s, LJ, LT, 84); };
F.misterio = el => {
  let limpa; const me = cena(el, { h: 300, ctl: [['x', 'Entrada:', 0, 10, 1, 0, '', 0]], sel: [['q', 'Máquina', MS.map((_, i) => [i, String(i + 1)])]], init(s) { s.V = {}; }, muda(s, id) { if (id === 'q') { s.V = {}; if (limpa) limpa(); } }, draw(c, s) { const y = MS[s.q][1](s.x); s.V[s.x] = y; desMaq(c, 40, s.x, y, ['regra', 'secreta']); G.tx(c, 400, 188, 'o que você já testou', { fs: 14, c: CZ }); Object.entries(s.V).forEach(([a, b], i) => { cel(c, 22 + i * 69, 202, 64, a, CI, NV, 38); cel(c, 22 + i * 69, 243, 64, b, LJ, LT, 38); }); } });
  limpa = perg(el, me, 'Entrada 50. Saída:', '', () => MS[me.s.q][1](50), () => `A regra é ${MS[me.s.q][0]}.`, .01); return me;
};
F.falta = el => escolha(el, [
  ['Ícaro comprou 4 cadernos de R$ 12 numa loja azul. Quanto pagou?', 1, 'A cor da loja não entra na conta: 4 · 12 = 48.'], ['Um carro andou 180 km. Quantos litros gastou?', 2, 'Falta saber quantos quilômetros ele anda por litro.'], ['Uma sala tem 6 m por 5 m. Qual é a área?', 0, 'As duas medidas bastam: 30 m².'], ['Priscila nasceu em 2011. Que idade ela faz neste ano?', 2, 'Falta dizer que ano é este.'],
  ['Às 9 h, 3 amigos dividiram 24 balas de uva. Quantas para cada um?', 1, 'A hora e o sabor sobram: 24 ÷ 3 = 8.'], ['Um filme começa às 19 h e dura 100 minutos. A que horas acaba?', 0, 'Dá para resolver: 20 h 40 min.'], ['Um pacote tem 30 figurinhas repetidas e novas. Quantas são novas?', 2, 'Falta saber quantas são repetidas.'], ['Um prédio de 1990 tem 12 andares com 4 apartamentos em cada. Quantos apartamentos há?', 1, 'O ano sobra: 12 · 4 = 48.'], ['O dobro de um número é 26. Qual é o número?', 0, 'Um dado só, e basta: 13.']], ['Dá para resolver, sem sobras', 'Dá para resolver, e sobra dado', 'Falta dado']);
F.des.maquina = {
  h: 430, ...PARA(2.6), draw(c, s) { const o = s.o, S = o.f + o.v * o.k, W = o.f + o.v * o.z, u = s.v ? s.t / 2.6 : 0, A = s.v && certo(s.v[0], S), B = s.v && s.v[1] === o.z, r = [`· ${o.v}`, `+ ${o.f}`]; G.tx(c, 400, 26, 'ida', { fs: 14, c: CZ }); desMaq(c, 56, o.k + ' km', u > .5 || (s.v && !s.run) ? 'R$ ' + S : '?', r); G.tx(c, 400, 212, 'volta: qual entrada dá esta saída?', { fs: 14, c: CZ }); desMaq(c, 244, s.v && !s.run ? o.z + ' km' : '?', 'R$ ' + W, r, CP); if (s.v && !s.run) fim(c, 402, A && B ? 'a máquina concorda com você!' : A ? 'ida certa; confira a volta' : B ? 'volta certa; confira a ida' : 'confira as duas contas', A && B); }
};
// ================================================================ Módulo 7
const terreno = (c, C, L, e, H, q = 1e9) => { const k = Math.min(640 / C, H / L), x = 400 - C * k / 2, y = 46 + (H - L * k) / 2; ret(c, x, y, C * k, L * k, VD, CN, 2, 3); const P = []; for (let a = 0; a < C; a += e) P.push([a, 0]); for (let a = 0; a < L; a += e) P.push([C, a]); for (let a = C; a > 0; a -= e) P.push([a, L]); for (let a = L; a > 0; a -= e) P.push([0, a]); P.slice(0, q).forEach(([a, b]) => G.bola(c, x + a * k, y + b * k, 9, CF)); G.tx(c, 400, y - 18, C + ' m', { fs: 16 }); G.tx(c, x + C * k + 16, y + L * k / 2 + 6, L + ' m', { fs: 16, a: 'left' }); return P.length; };
F.cerca = el => cena(el, {
  h: 420, ctl: [['p', 'Comprimento c, em espaços:', 1, 10, 1, 6, '', 0], ['q', 'Largura l, em espaços:', 1, 6, 1, 4, '', 0], ['e', 'Espaço e entre estacas:', 1, 5, 1, 2, 'm', 0]], muda() { }, ler: s => [['c', s.p * s.e + ' m'], ['l', s.q * s.e + ' m'], ['Estacas', 2 * (s.p + s.q)]],
  draw(c, s) { const C = s.p * s.e, L = s.q * s.e; terreno(c, C, L, s.e, 270); mono(c, 400, 376, `2 * (${C} + ${L}) // ${s.e} = ${2 * (C + L) / s.e}`, 25, NV, 'center'); G.tx(c, 400, 410, 'os números mudam, a regra não', { fs: 14, c: CZ }); }
});
F.cartao = el => {
  let me; const st = { n: 'Sophia', h: '15 h', l: 'na quadra' }; me = cena(el, {
    h: 330, draw(c) { ret(c, 60, 20, 680, 150, '#FFF8EF', CF, 14, 4); const T = [['Olá, ', 0], [st.n || '___', 1], ['! O ensaio é às ', 0], [st.h || '___', 1], [',', 0]], T2 = [[st.l || '___', 1], ['. Leve água e venha de tênis.', 0]]; const linha = (P, y) => { c.font = '600 26px Poppins,sans-serif'; const W = P.reduce((a, p) => a + c.measureText(p[0]).width, 0), k = Math.min(1, 650 / W); c.font = `600 ${26 * k}px Poppins,sans-serif`; let x = 400 - W * k / 2; c.textAlign = 'left'; P.forEach(p => { const w = c.measureText(p[0]).width; if (p[1]) { c.fillStyle = LJ; c.fillRect(x - 2, y - 26, w + 4, 36); } c.fillStyle = p[1] ? LT : NV; c.textAlign = 'left'; c.fillText(p[0], x, y); x += w; }); }; linha(T, 78); linha(T2, 128); G.tx(c, 400, 214, 'o modelo por trás', { fs: 14, c: CZ }); mono(c, 400, 254, 'Olá, {nome}! O ensaio é às {hora},', 22, NV, 'center'); mono(c, 400, 290, '{lugar}. Leve água e venha de tênis.', 22, NV, 'center'); }
  }); campo(el, 'nome:', st.n, 16, v => { st.n = v; me.draw(); }); campo(el, 'hora:', st.h, 8, v => { st.h = v; me.draw(); }); campo(el, 'lugar:', st.l, 20, v => { st.l = v; me.draw(); }); return me;
};
F.des.cercar = {
  h: 420, ...PARA(3), draw(c, s) { const o = s.o, V = 2 * (o.c + o.l), N = V / o.e, u = s.v ? suave(s.t / 2.6) : 0, q = Math.floor(N * u + 1e-6); terreno(c, o.c, o.l, o.e, 240, q); G.tx(c, 400, 336, s.v ? `${q} estacas · ${nf(V * o.v * u, 0)} m de arame` : `uma estaca a cada ${o.e} m`, { fs: 18 }); if (s.v && !s.run) { const A = s.v[0] === N, B = certo(s.v[1], V * o.v); fim(c, 390, A && B ? 'cerca pronta!' : A ? 'estacas certas; confira o arame' : B ? 'arame certo; confira as estacas' : 'comece pela volta do terreno', A && B); } }
};
// ================================================================ Módulo 8
F.converter = el => {
  let me; const st = { m: '007' }; me = cena(el, {
    h: 400, draw(c) { const t = st.m, L = t.trim(), I = /^[-+]?\d+$/.test(L), D = /^[-+]?(\d+\.?\d*|\.\d+)$/.test(L), i = I ? String(BigInt(L.replace('+', ''))) : null, d = D ? (Number.isInteger(+L) ? (+L).toFixed(1) : String(+L)) : null; G.tx(c, 400, 40, 'texto digitado: ' + ASP(t), { fs: 18 });[['int( )', i, i === null ? 'só aceita algarismos, sem vírgula nem ponto' : i === t ? 'tem volta: nada se perdeu' : 'não tem volta: vira ' + ASP(i)], ['float( )', d, d === null ? /,/.test(L) ? 'a vírgula atrapalha: use ponto' : 'não é um número' : 'aceito como decimal'], ['len( )', String(t.length), 'todo texto tem um tamanho']].forEach(([n, r, m], k) => { const y = 70 + k * 108; ret(c, 30, y, 740, 92, r === null ? VM : VD, r === null ? CR : CN, 10); mono(c, 60, y + 40, n, 25); G.tx(c, 740, y + 42, r === null ? 'erro' : r, { fs: 20, a: 'right', c: r === null ? CR : CN }); G.tx(c, 60, y + 74, m, { fs: 13, a: 'left', c: CZ, w: 500 }); }); }
  }); campo(el, 'Digite um dado (até 12 caracteres):', st.m, 12, v => { st.m = v; me.draw(); }); return me;
};
const doisP = (c, n, h, u = 1, X) => { const a = n % 100, b = h % 100, p = x => String(x).padStart(2, '0');[[30, 'programa antigo', `${p(b)} − ${p(a)}`, b - a, b - a === h - n], [410, 'programa novo', `${h} − ${n}`, h - n, true]].forEach(([x, t, k, r, ok]) => { ret(c, x, 30, 360, 210, u >= 1 ? ok ? VD : VM : '#fff', NV, 12, 3); G.tx(c, x + 180, 66, t, { fs: 16, c: CZ }); G.tx(c, x + 180, 124, k, { fs: 24 }); if (u >= 1) G.tx(c, x + 180, 200, nf(r, 0) + ' anos', { fs: 26, c: ok ? CN : CR }); }); };
F.anos = el => cena(el, {
  h: 340, ctl: [['n', 'Ano de nascimento:', 1930, 2020, 1, 1968, '', 0], ['h', 'Ano de hoje:', 1990, 2040, 1, 1999, '', 0]], muda() { },
  draw(c, s) { if (s.n > s.h) return G.tx(c, 400, 160, 'essa pessoa ainda não nasceu', { fs: 20, c: CZ }); doisP(c, s.n, s.h); const ok = s.h - s.n === s.h % 100 - s.n % 100; G.tx(c, 400, 292, ok ? 'os dois concordam' : 'o antigo errou por ' + (s.h - s.n - (s.h % 100 - s.n % 100)) + ' anos', { fs: 18, c: ok ? CN : CR }); }
}); 
// os controles de ano aparecem sem separador de milhar
F.anos = (f => el => { const me = f(el); ['n', 'h'].forEach(i => { const v = $(me.k + i + '_v'), r = $(me.k + i), g = r.oninput; const p = () => v.textContent = r.value; r.oninput = () => { g(); p(); }; p(); }); return me; })(F.anos);
F.des.doisalg = {
  h: 340, ...PARA(1.6), draw(c, s) { const { n, h } = s.o; doisP(c, n, h, s.v && !s.run ? 1 : 0); if (s.v && !s.run) { const A = s.v[0] === h % 100 - n % 100, B = s.v[1] === h - n; fim(c, 300, A && B ? 'as duas contas certas!' : A ? 'antigo certo; confira a idade certa' : B ? 'idade certa; confira o programa antigo' : 'confira as duas subtrações', A && B); } }
};
// ================================================================ Módulo 9
const bitsF = (c, v, n, y, cor) => { const w = Math.min(66, 760 / n - 5), x = 400 - n * (w + 5) / 2;[...v.toString(2).padStart(n, '0')].forEach((l, i) => cel(c, x + i * (w + 5), y, w, l, l === '1' ? cor || LJ : CI, l === '1' ? LT : CZ, Math.min(66, w * 1.2))); };
F.contador = el => cena(el, {
  h: 330, ctl: [['n', 'Bits:', 3, 12, 1, 8, '', 0]], bt: [['um', '+ 1'], ['dez', '+ 10'], ['cem', '+ 100'], ZERA], init(s) { s.v = 0; s.e = 0; s.p = null; }, step(s) { s.run = false; },
  on: { um: s => soma(s, 1), dez: s => soma(s, 10), cem: s => soma(s, 100) }, ler: s => [['Maior possível', nf(2 ** s.n - 1, 0)], ['Estouros', s.e]],
  draw(c, s) { bitsF(c, s.v, s.n, 24); G.tx(c, 400, 190, nf(s.v, 0), { fs: 44, c: s.p && s.p[2] ? CR : NV }); if (s.p) { const [a, b, z] = s.p; G.tx(c, 400, 252, `${nf(a, 0)} + ${b} = ${nf(a + b, 0)}`, { fs: 18, c: CZ }); G.tx(c, 400, 296, z ? `passou de ${nf(2 ** s.n - 1, 0)}: deu a volta` : 'coube', { fs: 18, c: z ? CR : CN }); } else G.tx(c, 400, 270, 'some e veja os bits mudarem', { fs: 16, c: CZ }); }
});
const soma = (s, k) => { const N = 2 ** s.n, t = s.v + k; s.p = [s.v, k, t >= N]; if (t >= N) s.e += Math.floor(t / N); s.v = t % N; };
F.ficha = el => {
  const V = [['Nome', 'texto, de 2 a 30 caracteres', v => v.trim().length < 2 ? 'Escreva pelo menos 2 caracteres.' : /\d/.test(v) ? 'Nome não leva algarismo.' : ''], ['Idade', 'inteiro, de 0 a 120', v => !/^\d+$/.test(v.trim()) ? 'Use só algarismos: a idade é um inteiro.' : +v > 120 ? 'Fora do intervalo: até 120.' : ''], ['Altura, em metros', 'decimal, de 0,40 a 2,60', v => { const x = num(v); return isNaN(x) ? 'Precisa ser um número, como 1,58.' : x < .4 || x > 2.6 ? 'Fora do intervalo. Você digitou em metros?' : ''; }], ['Data do evento', 'data, no formato 2026-04-03', v => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(v.trim()); if (!m) return 'Escreva ano-mês-dia, com zeros.'; const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])); return d.getUTCMonth() + 1 === +m[2] && d.getUTCDate() === +m[3] ? '' : 'Esse dia não existe no calendário.'; }]];
  el.innerHTML = V.map((x, i) => `<label class="cl"><span><b>${x[0]}</b> · ${x[1]}</span><input type="text" id="fi${i}" autocomplete="off" style="width:100%;height:44px;font:600 17px Poppins,sans-serif;border:2px solid #C9D2E6;border-radius:10px;padding:0 10px;color:#0E2354"></label><div id="fm${i}"></div>`).join('') + '<div class="row fb" style="margin-top:10px"><button class="or" id="fk">OK</button></div><div id="fr"></div>';
  $('fk').onclick = () => { let n = 0; V.forEach((x, i) => { const e = x[2]($('fi' + i).value); if (!e) n++; $('fi' + i).style.borderColor = e ? 'var(--bad)' : 'var(--ok)'; msg('fm' + i, e || 'Tipo aceito.', e ? 'bad' : 'ok'); }); msg('fr', n === 4 ? 'Ficha aceita. Agora pense: o programa sabe se você disse a verdade?' : `${n} de 4 campos aceitos.`, n === 4 ? 'ok' : 'info'); };
};
F.des.estouro = {
  h: 360, ...PARA(3), draw(c, s) { const o = s.o, N = 2 ** o.n, R = (o.a + o.b) % N, k = s.v ? Math.round(o.b * suave(s.t / 2.7)) : 0, v = (o.a + k) % N; bitsF(c, v, o.n, 24); G.tx(c, 400, 180, v, { fs: 40, c: o.a + k >= N ? CR : NV }); G.tx(c, 400, 226, s.v ? `somou ${k} de ${o.b}` : `${o.n} bits, marcando ${o.a}`, { fs: 16, c: CZ }); if (s.v && !s.run) { const A = s.v[0] === N - 1, B = s.v[1] === R; G.tx(c, 400, 276, `maior: ${N - 1} · mostra: ${R}`, { fs: 18 }); fim(c, 326, A && B ? 'você previu o estouro!' : A ? 'limite certo; confira o que sobra' : B ? 'sobra certa; confira o limite' : 'confira as duas respostas', A && B); } }
};
