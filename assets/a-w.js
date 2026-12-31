// DidatiClick · Arte: funções comuns dos interativos. Usa $, pick, rnd, shuffle, msg, fmt de assets/desafio.js.
const dec = (x, n = 1) => x.toFixed(n).replace('.', ',').replace('-', '−');
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="Poppins,sans-serif" font-size="${o.fs || 13}" font-weight="${o.w || 600}" fill="${o.c || '#0E2354'}" text-anchor="${o.a || 'middle'}">${s}</text>`;
const C = (x, y, r, f, s = 'none', w = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const SVG = (w, h, b) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const chipsQ = (id, l, v) => `<div class="chips" id="${id}">` + l.map((t, k) => `<button type="button" data-v="${k}"${k == v ? ' class="on"' : ''}>${t}</button>`).join('') + '</div>';
const slQ = (id, r, a, b, v, st = 1) => `<div class="sl"><b>${r}</b><input type="range" id="${id}" min="${a}" max="${b}" step="${st}" value="${v}" aria-label="${r}"><span id="${id}v"></span></div>`;
const R = (x, y, w, h, f, o = {}) => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${o.r || 0}" fill="${f}" stroke="${o.s || 'none'}" stroke-width="${o.w || 1}"${o.op ? ` opacity="${o.op}"` : ''}/>`;
const Ln = (x1, y1, x2, y2, c = '#0E2354', w = 2, d = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const Pt = (pts, c = '#2457D6', w = 3, f = 'none') => `<polyline points="${pts.map(p => p.map(z => z.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
function chipsOn(id, cb) { document.querySelectorAll(`#${id} button`).forEach(b => b.onclick = () => { document.querySelectorAll(`#${id} button`).forEach(x => x.classList.toggle('on', x == b)); cb(+b.dataset.v); }); }
const AW = {};
function cena(el, c, f, anim) {
  const s = { t: 0 }, ch = c.filter(x => x.op), sl = c.filter(x => !x.op && !x.bt), bt = c.filter(x => x.bt); ch.concat(sl).forEach(x => s[x.id] = x.v || 0);
  el.innerHTML = ch.map(x => (x.r ? `<p style="margin:6px 0 4px"><b>${x.r}</b></p>` : '') + chipsQ('c_' + x.id, x.op, x.v || 0)).join('') + '<div class="fig" id="fg"></div>' + sl.map(x => slQ('c_' + x.id, x.r, x.a, x.b, x.v || 0, x.st || 1)).join('') +
    (bt.length ? '<div class="row" style="margin-top:8px">' + bt.map(x => `<button type="button" class="${x.c || 'or'}" id="b_${x.id}">${x.bt}</button>`).join('') + '</div>' : '') + '<div class="nota" id="nt"></div>';
  const go = () => { const r = f(s); $('fg').innerHTML = SVG(...r.f); if (r.n !== s._n) { $('nt').innerHTML = r.n; s._n = r.n; } };
  s._go = go;
  const rot = x => $('c_' + x.id + 'v').textContent = x.fmt ? x.fmt(s[x.id]) : fmt(s[x.id]) + (x.u ? ' ' + x.u : '');
  s.poe = (id, v) => { s[id] = v; const x = sl.find(q => q.id == id); if (x) { $('c_' + id).value = v; rot(x); } };
  ch.forEach(x => chipsOn('c_' + x.id, v => { s[x.id] = v; if (x.on) x.on(s); go(); }));
  sl.forEach(x => { rot(x); $('c_' + x.id).oninput = e => { s[x.id] = +e.target.value; rot(x); if (x.on) x.on(s); go(); }; });
  bt.forEach(x => $('b_' + x.id).onclick = () => { x.on(s); go(); }); go();
  if (anim) (function q() { s.t++; go(); requestAnimationFrame(q); })();
}
AW.classifica = function (el, p) {
  const L = shuffle(p.itens); let i = 0, s = -1, fim = false, ac = 0, tt = 0;
  el.innerHTML = '<div class="placar" id="pl">Acertos: 0 de 0</div><div class="fig" style="padding:18px 10px;text-align:center"><div class="dq" id="dq" style="margin:0"></div></div>' + chipsQ('op', p.cats, -1) + '<div class="row" style="margin-top:10px"><button class="or" id="ok" type="button">OK</button><button class="alt" id="nv" type="button">Próximo</button></div><div id="dm"></div>';
  const nova = () => { s = -1; fim = false; $('dq').innerHTML = L[i % L.length][0]; msg('dm', ''); document.querySelectorAll('#op button').forEach(b => b.className = ''); };
  chipsOn('op', k => { if (!fim) s = k; }); $('nv').onclick = () => { i++; nova(); };
  $('ok').onclick = () => { if (fim) return; if (s < 0) return msg('dm', 'Escolha uma opção e toque em OK.', 'info'); const a = L[i % L.length]; fim = true; tt++; if (s == a[1]) ac++; $('pl').textContent = `Acertos: ${ac} de ${tt}`; msg('dm', `${s == a[1] ? 'Certo!' : 'Ainda não.'} <b>${p.cats[a[1]]}</b>: ${a[2]}`, s == a[1] ? 'ok' : 'bad'); }; nova();
};
// ---------- cor (comum aos volumes de artes visuais) ----------
const am = (c, w = 22) => `<span style="display:inline-block;width:${w}px;height:22px;border-radius:5px;background:${c};border:1px solid #9AA8C7;vertical-align:-5px"></span>`;
const RODA = [['amarelo', '#FFE100'], ['amarelo-alaranjado', '#FDB515'], ['laranja', '#F5821F'], ['vermelho-alaranjado', '#EF4B25'], ['vermelho', '#DA1F26'], ['vermelho-arroxeado', '#A6215F'], ['roxo', '#6B2C91'], ['azul-arroxeado', '#41409A'], ['azul', '#1E5BB0'], ['azul-esverdeado', '#0A8C94'], ['verde', '#2C9F45'], ['verde-amarelado', '#9ACA3C']];
const RGBde = c => c[0] == '#' ? [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)) : c.match(/[\d.]+/g).slice(0, 3).map(Number);
const cRGB = v => '#' + v.map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('').toUpperCase();
const mixc = (a, b, t) => { const p = RGBde(a), q = RGBde(b); return cRGB(p.map((x, i) => x + (q[i] - x) * t)); };
const linz = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, deslin = y => 255 * (y <= .0031308 ? 12.92 * y : 1.055 * y ** (1 / 2.4) - .055);
const lumi = c => { const [r, g, b] = RGBde(c).map(linz); return .2126 * r + .7152 * g + .0722 * b; };
const gris = c => deslin(lumi(c)), gr = v => cRGB([v, v, v]);   // claridade de 0 a 255 e o cinza correspondente
function hsl(h, s, l) { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)); return cRGB([f(0) * 255, f(8) * 255, f(4) * 255]); }
const hora = i => `${i || 12} h`;
const meio = (a, b) => { const d = ((b - a) % 12 + 12) % 12; return d <= 6 ? (a + d / 2) % 12 : (b + (12 - d) / 2) % 12; };
function fatia(cx, cy, r0, r1, i, f, x = '') { const a = (i - .5) * Math.PI / 6, b = (i + .5) * Math.PI / 6, p = (r, t) => `${(cx + r * Math.sin(t)).toFixed(1)} ${(cy - r * Math.cos(t)).toFixed(1)}`; return `<path d="M${p(r1, a)} A${r1} ${r1} 0 0 1 ${p(r1, b)} L${p(r0, b)} A${r0} ${r0} 0 0 0 ${p(r0, a)}Z" fill="${f}" stroke="#fff" stroke-width="2" ${x}/>`; }
function rodaG(marca, cx = 100, cy = 100, R1 = 78) { let g = ''; RODA.forEach(([, c], i) => { const a = i * Math.PI / 6; g += fatia(cx, cy, R1 * .56, R1, i, !marca || marca.includes(i) ? c : mixc(c, '#FFFFFF', .78), `data-t="${i}" style="cursor:pointer"`) + T((cx + (R1 + 12) * Math.sin(a)).toFixed(1), (cy - (R1 + 12) * Math.cos(a) + 4).toFixed(1), i || 12, { fs: 12 }); });
  if (marca && marca.length > 1) { const P = marca.map(i => [cx + R1 * .5 * Math.sin(i * Math.PI / 6), cy - R1 * .5 * Math.cos(i * Math.PI / 6)]); g += Pt(P.length > 2 ? P.concat([P[0]]) : P, '#0E2354', 2) + P.map(p => C(p[0].toFixed(1), p[1].toFixed(1), 3.5, '#0E2354')).join(''); } return g; }
const rodaSVG = (m, w) => `<svg viewBox="0 0 200 200" width="${w}" xmlns="http://www.w3.org/2000/svg">${rodaG(m)}</svg>`;
// tintas: mistura no cubo azul-amarelo-vermelho; devolve a cor de partes [amarelo, vermelho, azul, branco, preto]
const RYB = { '000': [255, 255, 255], '100': [218, 31, 38], '010': [255, 225, 0], '001': [30, 91, 176], '110': [245, 130, 31], '101': [107, 44, 145], '011': [44, 159, 69], '111': [70, 46, 36] };
function tinta(y, r, b, w = 0, k = 0) { const M = Math.max(y, r, b); if (!M && !w && !k) return '#FFFFFF'; const u = M ? [r / M, y / M, b / M] : [0, 0, 0]; let c = [0, 0, 0];
  for (const n in RYB) { const p = [...n].reduce((s, d, i) => s * (d == '1' ? u[i] : 1 - u[i]), 1); RYB[n].forEach((v, i) => c[i] += p * v); }
  const n = y + r + b, t = n + w + k; return cRGB(c.map(v => (n * v + w * 252 + k * 28) / t)); }
function paisagem(p, x = 0, y = 0, e = 1) { return `<g transform="translate(${x},${y}) scale(${e})">` + R(0, 0, 200, 130, p[0], { r: 4 }) + C(150, 36, 16, p[1]) + `<path d="M0 84Q45 28 95 84Z" fill="${p[2]}"/><path d="M60 90Q125 40 200 82V96H60Z" fill="${p[3]}"/><path d="M0 82Q100 66 200 84V126Q200 130 196 130H4Q0 130 0 126Z" fill="${p[4]}"/>` + R(42, 72, 40, 30, p[5]) + `<path d="M36 73L62 52L88 73Z" fill="${p[6]}"/>` + R(56, 84, 11, 18, p[6]) + R(70, 80, 8, 8, p[7]) + '</g>'; }
// ---------- interativos gerais ----------
// obra com pontos numerados
AW.lupa = function (el, p) {
  let k = -1; el.innerHTML = `<div style="position:relative;overflow:hidden;border-radius:8px;line-height:0" id="lb"><img src="../assets/obras/${p.img}" alt="" id="li" style="width:100%;transition:transform .5s">` + p.pts.map((q, i) => `<button type="button" class="lp" data-i="${i}" style="position:absolute;left:${q[0]}%;top:${q[1]}%;transform:translate(-50%,-50%);width:32px;height:32px;min-width:0;padding:0;margin:0;border-radius:50%;background:#F7821F;color:#fff;border:2px solid #fff;font-weight:700;line-height:1;box-shadow:0 1px 5px rgba(0,0,0,.5)">${i + 1}</button>`).join('') + `</div><p class="muted" style="font-size:13px;margin:6px 0">${p.cred}</p><div class="nota" id="nt">Olhe a obra inteira por alguns segundos antes de tocar no primeiro número.</div><div class="row" style="margin-top:8px"><button type="button" class="alt" id="tudo">Ver inteira</button><button type="button" class="or" id="px">Próximo</button></div>`;
  const im = $('li'), aj = () => { if (im.naturalHeight) { $('lb').style.maxWidth = Math.round(430 * im.naturalWidth / im.naturalHeight) + 'px'; $('lb').style.margin = '0 auto'; } }; im.onload = aj; aj();
  const vai = i => { k = i; const q = p.pts[i]; $('li').style.transformOrigin = i < 0 ? '50% 50%' : `${q[0]}% ${q[1]}%`; $('li').style.transform = i < 0 ? 'none' : 'scale(2.4)'; document.querySelectorAll('.lp').forEach((b, j) => b.style.display = i < 0 ? '' : 'none'); $('nt').innerHTML = i < 0 ? 'Toque num número ou em Próximo.' : `<b>${i + 1}. ${q[2]}</b><br>${q[3]}`; };
  document.querySelectorAll('.lp').forEach(b => b.onclick = () => vai(+b.dataset.i)); $('tudo').onclick = () => vai(-1); $('px').onclick = () => vai((k + 1) % p.pts.length);
};
// pôr em ordem: itens já na ordem certa [[rótulo, detalhe]]
AW.ordena = function (el, p) {
  let o, s; el.innerHTML = '<div id="ls"></div><div class="row" style="margin-top:10px"><button class="or" id="ok" type="button">OK</button><button class="alt" id="nv" type="button">Recomeçar</button></div><div id="dm"></div>';
  const des = (fim) => { $('ls').innerHTML = o.map((i, j) => { const n = s.indexOf(i); return `<button type="button" data-i="${i}" style="display:flex;gap:10px;align-items:center;width:100%;text-align:left;margin:6px 0;background:#fff;color:#0E2354;border:2px solid ${fim ? (n == i ? '#15803D' : '#DC2626') : n < 0 ? '#D7DEEA' : '#F7821F'};font-weight:500;white-space:normal"><span style="flex:0 0 28px;height:28px;border-radius:50%;background:${n < 0 ? '#EEF3FF' : '#F7821F'};color:${n < 0 ? '#9AA8C7' : '#fff'};display:flex;align-items:center;justify-content:center;font-weight:700">${n < 0 ? '?' : n + 1}</span><span>${p.itens[i][0]}${fim ? `<br><small style="color:#4B5563">${i + 1}º: ${p.itens[i][1]}</small>` : ''}</span></button>`; }).join(''); if (!fim) document.querySelectorAll('#ls button').forEach(b => b.onclick = () => { const i = +b.dataset.i, n = s.indexOf(i); if (n < 0) s.push(i); else s.splice(n, 1); des(); }); };
  const nova = () => { o = shuffle([...p.itens.keys()]); s = []; msg('dm', ''); des(); }; $('nv').onclick = nova;
  $('ok').onclick = () => { if (s.length < o.length) return msg('dm', 'Toque nos cartões na ordem, até numerar todos.', 'info'); const c = s.filter((x, j) => x == j).length; des(true); msg('dm', c == o.length ? 'Certo! Tudo na ordem.' : `${c} de ${o.length} no lugar. Leia os detalhes e tente outra vez.`, c == o.length ? 'ok' : 'bad'); }; nova();
};
// sorteio de propostas de criação: listas = [[rótulo, [opções]]]
AW.sorteia = function (el, p) {
  let tm = 0, id = 0; el.innerHTML = '<div id="ls"></div><div class="row" style="margin-top:10px"><button class="or" id="ok" type="button">Sortear</button>' + (p.seg ? '<button class="alt" id="cr" type="button">Marcar tempo</button>' : '') + '</div><div class="nota" id="nt"></div>';
  const go = () => { $('ls').innerHTML = p.listas.map(([r, l]) => `<div style="display:flex;gap:10px;align-items:baseline;border-bottom:1px solid #E5E7EB;padding:9px 0"><span style="flex:0 0 32%;color:#6B7280;font-size:14px">${r}</span><b style="color:#0E2354">${pick(l)}</b></div>`).join(''); $('nt').innerHTML = p.nota; }; $('ok').onclick = go; go();
  if (p.seg) $('cr').onclick = () => { clearInterval(id); tm = p.seg; const f = () => { $('nt').innerHTML = tm > 0 ? `<b style="font-size:22px">${Math.floor(tm / 60)}:${String(tm % 60).padStart(2, '0')}</b>` : '<b>Tempo!</b> ' + (p.fim || 'Mostre o que você fez.'); if (tm-- <= 0) clearInterval(id); }; f(); id = setInterval(f, 1000); };
};
// passo a passo: passos = [[título, html, texto]]
AW.passo = function (el, p) {
  let k = 0; el.innerHTML = '<div class="fig" id="fg"></div><div class="nota" id="nt"></div><div class="row" style="margin-top:8px"><button type="button" class="alt" id="an">Voltar</button><button type="button" class="or" id="px">Avançar</button></div>';
  const go = () => { const [t, h, x] = p.passos[k]; $('fg').innerHTML = h || `<div style="font-size:19px;font-weight:700;color:#0E2354;padding:22px 8px;text-align:center">${t}</div>`; $('nt').innerHTML = `<b>${k + 1} de ${p.passos.length} · ${t}</b><br>${x}`; }; $('an').onclick = () => { k = (k + p.passos.length - 1) % p.passos.length; go(); }; $('px').onclick = () => { k = (k + 1) % p.passos.length; go(); }; go();
};
// quem fez, de onde veio: cartões que viram. pares = [[frente, verso]]
AW.cartas = function (el, p) {
  const L = shuffle([...p.pares]); el.innerHTML = '<div id="ls" style="display:grid;grid-template-columns:1fr 1fr;gap:8px"></div><div class="nota">Diga a resposta em voz alta antes de virar.</div>'; const v = L.map(() => 0);
  const go = () => { $('ls').innerHTML = L.map(([a, b], i) => `<button type="button" data-i="${i}" style="min-height:96px;margin:0;white-space:normal;font-size:14px;line-height:1.35;font-weight:${v[i] ? 500 : 700};background:${v[i] ? '#FFF7EF' : '#0E2354'};color:${v[i] ? '#0E2354' : '#fff'};border:2px solid ${v[i] ? '#F7821F' : '#0E2354'}">${v[i] ? b : a}</button>`).join(''); document.querySelectorAll('#ls button').forEach(b => b.onclick = () => { v[+b.dataset.i] ^= 1; go(); }); }; go();
};
// obra com desenhos por cima: p.img, p.r (altura/largura), p.ops = [[rótulo, svg em viewBox 100 x 100r, nota]]
AW.camadas = function (el, p) {
  const H = 100 * p.r; el.innerHTML = chipsQ('cm', p.ops.map(o => o[0]), 0) + `<div style="position:relative;line-height:0;border-radius:8px;overflow:hidden;margin-top:8px"><img src="../assets/obras/${p.img}" alt="" style="width:100%"><svg id="cs" viewBox="0 0 100 ${H.toFixed(1)}" preserveAspectRatio="none" style="position:absolute;left:0;top:0;width:100%;height:100%"></svg></div><p class="cred" style="font-size:12px;color:#6B7280;margin:6px 0 0">${p.cred || ''}</p><div class="nota" id="nt"></div>`;
  const vai = k => { $('cs').innerHTML = p.ops[k][1]; $('nt').innerHTML = p.ops[k][2]; }; chipsOn('cm', vai); vai(0);
};
// recorte móvel de uma obra: p.img, p.r (altura/largura), p.casos = [[x, y, tamanho, nota]] (porcentagens do centro) para comentar recortes conhecidos
AW.enquadra = function (el, p) {
  const F = [['quadrado', 1], ['em pé', .7], ['deitado', 1.5]], s = { f: 0, x: 50, y: 50, z: 45 };
  el.innerHTML = '<p style="margin:6px 0 4px"><b>Formato</b></p>' + chipsQ('fm', F.map(f => f[0]), 0) + `<div id="qa" style="position:relative;line-height:0;border-radius:8px;overflow:hidden;margin-top:8px;touch-action:none"><img src="../assets/obras/${p.img}" alt="" style="width:100%;opacity:.35"><svg id="qs" viewBox="0 0 100 ${100 * p.r}" style="position:absolute;left:0;top:0;width:100%;height:100%"></svg></div>` + slQ('qx', 'para os lados', 0, 100, 50) + slQ('qy', 'para cima e para baixo', 0, 100, 50) + slQ('qz', 'tamanho', 15, 100, 45) + '<div class="nota" id="nt"></div>';
  const H = 100 * p.r, go = () => { const q = F[s.f][1]; let w = s.z, h = w / q; if (h > H) { h = H; w = h * q; } if (w > 100) { w = 100; h = w / q; } const x = (100 - w) * s.x / 100, y = (H - h) * s.y / 100; $('qs').innerHTML = `<defs><clipPath id="qc"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><image href="../assets/obras/${p.img}" width="100" height="${H}" preserveAspectRatio="none" clip-path="url(#qc)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#F7821F" stroke-width="1"/>`;
    const cx = x + w / 2, cy = (y + h / 2) / p.r, c = (p.casos || []).map(c => [Math.hypot(c[0] - cx, c[1] - cy) + Math.abs(c[2] - w) * .5, c]).sort((a, b) => a[0] - b[0])[0]; $('nt').innerHTML = w > 92 || h > H * .97 && w > 80 ? 'O quadro quase inteiro. Diminua o tamanho e escolha um pedaço.' : c && c[0] < 22 ? c[1][3] : 'O que ficou de fora? Que história este pedaço conta sozinho?'; ['x', 'y', 'z'].forEach(k => { $('q' + k + 'v').textContent = s[k]; }); };
  chipsOn('fm', k => { s.f = k; go(); }); ['x', 'y', 'z'].forEach(k => $('q' + k).oninput = e => { s[k] = +e.target.value; go(); });
  const a = $('qa'); let on = false; const mv = e => { if (!on) return; const r = a.getBoundingClientRect(); s.x = Math.max(0, Math.min(100, Math.round((e.clientX - r.left) / r.width * 100))); s.y = Math.max(0, Math.min(100, Math.round((e.clientY - r.top) / r.height * 100))); $('qx').value = s.x; $('qy').value = s.y; go(); }; a.onpointerdown = e => { on = true; mv(e); }; a.onpointermove = mv; a.onpointerup = a.onpointerleave = () => on = false; go();
};
// ---- perspectiva de verdade (mesmas contas de proj3d.py): câmera P3({ex,ey,ez,g,i,f,cx,cy}), giro e inclinação em graus
function P3(o) { const s = Object.assign({ ex: 0, ey: 1.6, ez: -6, g: 0, i: 0, f: 160, cx: 170, cy: 110 }, o), g = s.g * Math.PI / 180, i = s.i * Math.PI / 180;
  const r = (x, y, z) => { x -= s.ex; y -= s.ey; z -= s.ez; const a = x * Math.cos(g) - z * Math.sin(g), c = x * Math.sin(g) + z * Math.cos(g); return [a, y * Math.cos(i) - c * Math.sin(i), y * Math.sin(i) + c * Math.cos(i)]; };
  s.p = (x, y, z) => { let [a, b, c] = r(x, y, z); c = Math.max(c, .05); return [s.cx + s.f * a / c, s.cy - s.f * b / c]; }; s.fuga = (x, y, z) => { const [a, b, c] = r(x + s.ex, y + s.ey, z + s.ez); return Math.abs(c) < 1e-6 ? null : [s.cx + s.f * a / c, s.cy - s.f * b / c]; };
  // polígono cortado no plano próximo: pode haver pontos atrás da câmera
  s.pol = (P, f, st = '#0E2354', w = 1, op = 1) => { const N = .1, V = P.map(v => r(...v)), Q = []; V.forEach((v, k) => { const u = V[(k + 1) % V.length]; if (v[2] >= N) Q.push(v); if ((v[2] >= N) != (u[2] >= N)) { const t = (N - v[2]) / (u[2] - v[2]); Q.push(v.map((n, j) => n + (u[j] - n) * t)); } }); return Q.length < 3 ? '' : `<polygon points="${Q.map(([a, b, c]) => (s.cx + s.f * a / c).toFixed(1) + ',' + (s.cy - s.f * b / c).toFixed(1)).join(' ')}" fill="${f}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round" opacity="${op}"/>`; };
  s.lin = (a, b, c = '#0E2354', w = 1, d = '') => { const p = s.p(...a), q = s.p(...b); return Ln(p[0].toFixed(1), p[1].toFixed(1), q[0].toFixed(1), q[1].toFixed(1), c, w, d); };
  s.caixa = (x, y, z, w, h, d, K = ['#F7821F', '#C35F0C', '#FFC58F'], st = '#0E2354', e = 1) => [[[[x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z]], [0, 0, -1], 0], [[[x, y, z + d], [x + w, y, z + d], [x + w, y + h, z + d], [x, y + h, z + d]], [0, 0, 1], 0], [[[x, y, z], [x, y, z + d], [x, y + h, z + d], [x, y + h, z]], [-1, 0, 0], 1], [[[x + w, y, z], [x + w, y, z + d], [x + w, y + h, z + d], [x + w, y + h, z]], [1, 0, 0], 1], [[[x, y + h, z], [x + w, y + h, z], [x + w, y + h, z + d], [x, y + h, z + d]], [0, 1, 0], 2], [[[x, y, z], [x + w, y, z], [x + w, y, z + d], [x, y, z + d]], [0, -1, 0], 2]].map(([P, n, c]) => (P[0][0] - s.ex) * n[0] + (P[0][1] - s.ey) * n[1] + (P[0][2] - s.ez) * n[2] < 0 ? s.pol(P, K[c], st, e) : '').join('');
  return s; }
