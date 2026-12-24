// DidatiClick · Filosofia: base das experiências interativas. Usa $, pick, rnd, shuffle, msg de assets/desafio.js.
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="Poppins,sans-serif" font-size="${o.fs || 13}" font-weight="${o.w || 600}" fill="${o.c || '#0E2354'}" text-anchor="${o.a || 'middle'}">${s}</text>`;
const C = (x, y, r, f, s = 'none', w = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const SVG = (w, h, b) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const chipsQ = (id, l, v) => `<div class="chips" id="${id}">` + l.map((t, k) => `<button type="button" data-v="${k}"${k == v ? ' class="on"' : ''}>${t}</button>`).join('') + '</div>';
function chipsOn(id, cb) { document.querySelectorAll(`#${id} button`).forEach(b => b.onclick = () => { document.querySelectorAll(`#${id} button`).forEach(x => x.classList.toggle('on', x == b)); cb(+b.dataset.v); }); }
const slQ = (id, r, a, b, v, st = 1) => `<div class="sl"><b>${r}</b><input type="range" id="${id}" min="${a}" max="${b}" step="${st}" value="${v}" aria-label="${r}"><span id="${id}v"></span></div>`;
const FW = {};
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
const R = (x, y, w, h, f, o = {}) => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${o.r || 0}" fill="${f}" stroke="${o.s || 'none'}" stroke-width="${o.w || 1}"${o.op ? ` opacity="${o.op}"` : ''}/>`;
const Ln = (x1, y1, x2, y2, c = '#0E2354', w = 2, d = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const Pt = (pts, c = '#2457D6', w = 3, f = 'none') => `<polyline points="${pts.map(p => p.map(z => z.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
// ---------- classifique (cartões) ----------
FW.classifica = function (el, p) {
  const L = shuffle(p.itens); let i = 0, s = -1, fim = false, ac = 0, tt = 0;
  el.innerHTML = '<div class="placar" id="pl">Acertos: 0 de 0</div><div class="fig" style="padding:18px 10px;text-align:center"><div class="dq" id="dq" style="margin:0"></div></div>' + chipsQ('op', p.cats, -1) + '<div class="row" style="margin-top:10px"><button class="or" id="ok" type="button">OK</button><button class="alt" id="nv" type="button">Próximo</button></div><div id="dm"></div>';
  const nova = () => { s = -1; fim = false; $('dq').innerHTML = L[i % L.length][0]; msg('dm', ''); document.querySelectorAll('#op button').forEach(b => b.className = ''); };
  chipsOn('op', k => { if (!fim) s = k; }); $('nv').onclick = () => { i++; nova(); };
  $('ok').onclick = () => { if (fim) return; if (s < 0) return msg('dm', 'Escolha uma opção e toque em OK.', 'info'); const a = L[i % L.length]; fim = true; tt++; if (s == a[1]) ac++; $('pl').textContent = `Acertos: ${ac} de ${tt}`; msg('dm', `${s == a[1] ? 'Certo!' : 'Ainda não.'} <b>${p.cats[a[1]]}</b>: ${a[2]}`, s == a[1] ? 'ok' : 'bad'); }; nova();
};


// ---------- textos com escolhas: grupos de botões e um quadro de resposta em HTML ----------
function folha(el, grupos, f) {
  const s = {}; grupos.forEach(g => s[g.id] = g.v || 0);
  el.innerHTML = grupos.map(g => `<p style="margin:8px 0 4px"><b>${g.r}</b></p>` + chipsQ('c_' + g.id, g.op, s[g.id])).join('') + '<div id="fo" style="margin-top:10px"></div>';
  const go = () => $('fo').innerHTML = f(s); grupos.forEach(g => chipsOn('c_' + g.id, v => { s[g.id] = v; go(); })); go();
}
const quadro = (t, b, cor = '#2457D6') => `<div class="nota" style="border-left-color:${cor};min-height:0"><b style="color:${cor}">${t}</b><br>${b}</div>`;
// boneco com braços; x é o centro e y é o chão
const gente = (x, y, c = '#0E2354', h = 1) => C(x, y - 30 * h, 5.5 * h, c) + Ln(x, y - 24 * h, x, y - 11 * h, c, 3 * h) + Ln(x - 7 * h, y - 19 * h, x + 7 * h, y - 19 * h, c, 2.6 * h) + Ln(x, y - 11 * h, x - 5 * h, y, c, 2.6 * h) + Ln(x, y - 11 * h, x + 5 * h, y, c, 2.6 * h);
