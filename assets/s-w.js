// DidatiClick · Sociologia: base das simulações. Usa $, pick, rnd, shuffle, msg, fmt de assets/desafio.js.
const dec = (x, n = 1) => x.toFixed(n).replace('.', ',').replace('-', '−');
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="Poppins,sans-serif" font-size="${o.fs || 13}" font-weight="${o.w || 600}" fill="${o.c || '#0E2354'}" text-anchor="${o.a || 'middle'}">${s}</text>`;
const C = (x, y, r, f, s = 'none', w = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const SVG = (w, h, b) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const chipsQ = (id, l, v) => `<div class="chips" id="${id}">` + l.map((t, k) => `<button type="button" data-v="${k}"${k == v ? ' class="on"' : ''}>${t}</button>`).join('') + '</div>';
function chipsOn(id, cb) { document.querySelectorAll(`#${id} button`).forEach(b => b.onclick = () => { document.querySelectorAll(`#${id} button`).forEach(x => x.classList.toggle('on', x == b)); cb(+b.dataset.v); }); }
const slQ = (id, r, a, b, v, st = 1) => `<div class="sl"><b>${r}</b><input type="range" id="${id}" min="${a}" max="${b}" step="${st}" value="${v}" aria-label="${r}"><span id="${id}v"></span></div>`;
const SW = {};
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
SW.classifica = function (el, p) {
  const L = shuffle(p.itens); let i = 0, s = -1, fim = false, ac = 0, tt = 0;
  el.innerHTML = '<div class="placar" id="pl">Acertos: 0 de 0</div><div class="fig" style="padding:18px 10px;text-align:center"><div class="dq" id="dq" style="margin:0"></div></div>' + chipsQ('op', p.cats, -1) + '<div class="row" style="margin-top:10px"><button class="or" id="ok" type="button">OK</button><button class="alt" id="nv" type="button">Próximo</button></div><div id="dm"></div>';
  const nova = () => { s = -1; fim = false; $('dq').innerHTML = L[i % L.length][0]; msg('dm', ''); document.querySelectorAll('#op button').forEach(b => b.className = ''); };
  chipsOn('op', k => { if (!fim) s = k; }); $('nv').onclick = () => { i++; nova(); };
  $('ok').onclick = () => { if (fim) return; if (s < 0) return msg('dm', 'Escolha uma opção e toque em OK.', 'info'); const a = L[i % L.length]; fim = true; tt++; if (s == a[1]) ac++; $('pl').textContent = `Acertos: ${ac} de ${tt}`; msg('dm', `${s == a[1] ? 'Certo!' : 'Ainda não.'} <b>${p.cats[a[1]]}</b>: ${a[2]}`, s == a[1] ? 'ok' : 'bad'); }; nova();
};
// pessoa em pé: (x, y) é o chão; e = escala; v: 1 olha à direita, -1 à esquerda, 0 de frente
const gente = (x, y, c = '#2457D6', e = 1, v = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${e})"><path d="M-9 0 V-20 Q-9 -31 0 -31 Q9 -31 9 -20 V0 Z" fill="${c}"/><circle cy="-40" r="8.5" fill="#F2C9A5" stroke="#0E2354" stroke-width="1"/>${v ? `<circle cx="${v * 5}" cy="-41" r="1.6" fill="#0E2354"/>` : '<circle cx="-3" cy="-41" r="1.5" fill="#0E2354"/><circle cx="3" cy="-41" r="1.5" fill="#0E2354"/>'}</g>`;
// sorteio com semente (mesma população a cada abertura)
const sem = s => () => (s = Math.imul(s ^ s >>> 15, 1 | s), s = s + Math.imul(s ^ s >>> 7, 61 | s) ^ s, ((s ^ s >>> 14) >>> 0) / 4294967296);
// ---------- opine antes, descubra depois: itens [frase, explicação que convence, o que a pesquisa achou] ----------
SW.opina = function (el, p) {
  let i = 0, v = []; el.innerHTML = '<div id="cx"></div>';
  const go = () => {
    if (i >= p.itens.length) { const s = v.filter(x => x).length; el.innerHTML = `<div class="dq">Você achou normal ${s} de ${v.length} frases.</div><div class="nota" style="min-height:0">${p.fim}</div><div class="row" style="margin-top:10px"><button class="or" id="de" type="button">Recomeçar</button></div>`; $('de').onclick = () => SW.opina(el, p); return; }
    const a = p.itens[i]; $('cx').innerHTML = `<div class="placar">Frase ${i + 1} de ${p.itens.length}</div><div class="dq">${a[0]}</div><p class="muted">${a[1]}</p><div class="row"><button class="or" id="sm" type="button">Faz sentido</button><button class="alt" id="nm" type="button">Não me convence</button></div><div id="rv"></div>`;
    const r = k => { v.push(k); $('sm').disabled = $('nm').disabled = true; $('rv').innerHTML = `<div class="nota"><b>O que a pesquisa achou:</b> ${a[2]}</div><div class="row" style="margin-top:10px"><button class="or" id="px" type="button">${i + 1 < p.itens.length ? 'Próxima frase' : 'Ver o resultado'}</button></div>`; $('px').onclick = () => { i++; go(); }; }; $('sm').onclick = () => r(1); $('nm').onclick = () => r(0);
  }; go();
};
// ---------- chute e confira: itens {q, a, b, v, u, st, e, ano} ----------
SW.chute = function (el, p) {
  let i = 0, dif = [];
  const go = () => {
    const t = p.itens[i], f = x => (t.ano ? x : fmt(x)) + (t.u || ''), m = Math.round((t.a + t.b) / 2 / (t.st || 1)) * (t.st || 1);
    el.innerHTML = `<div class="placar">Pergunta ${i + 1} de ${p.itens.length}</div><div class="dq">${t.q}</div>` + slQ('ch', 'seu palpite', t.a, t.b, m, t.st || 1) + '<div class="row"><button class="or" id="ok" type="button">Conferir</button></div><div class="fig" id="fg" style="display:none"></div><div class="nota" id="nt" style="display:none"></div><div class="row" style="margin-top:10px"><button class="alt" id="px" type="button" style="display:none">Próxima</button></div>';
    const s = $('ch'), g = () => $('chv').textContent = f(+s.value); g(); s.oninput = g;
    $('ok').onclick = () => {
      const c = +s.value, X = v => 24 + (v - t.a) / (t.b - t.a) * 312, d = Math.abs(c - t.v); s.disabled = $('ok').disabled = true; dif.push(d <= (t.b - t.a) * .08);
      const aa = v => X(v) > 270 ? 'end' : X(v) < 90 ? 'start' : 'middle';
      $('fg').style.display = ''; $('fg').innerHTML = SVG(360, 92, Ln(24, 46, 336, 46, '#C9D2E6', 6) + Ln(X(c), 46, X(t.v), 46, '#F4B183', 6) + C(X(c), 46, 9, '#2457D6') + C(X(t.v), 46, 9, '#F7821F') + T(X(c), 26, 'você: ' + f(c), { c: '#2457D6', a: aa(c) }) + T(X(t.v), 76, 'real: ' + f(t.v), { c: '#C2560C', a: aa(t.v) }));
      $('nt').style.display = $('px').style.display = ''; $('nt').innerHTML = (d == 0 ? '<b>Na mosca!</b> ' : d <= (t.b - t.a) * .08 ? '<b>Muito perto!</b> ' : '') + t.e; $('px').textContent = i + 1 < p.itens.length ? 'Próxima' : 'Ver o resultado';
      $('px').onclick = () => { if (++i < p.itens.length) return go(); el.innerHTML = `<div class="dq">Você chegou perto em ${dif.filter(x => x).length} de ${dif.length}.</div><div class="nota" style="min-height:0">${p.fim}</div><div class="row" style="margin-top:10px"><button class="or" id="de" type="button">Recomeçar</button></div>`; $('de').onclick = () => SW.chute(el, p); };
    };
  }; go();
};
// ---------- texto com palavras que se revelam ao toque: "[[estranho|familiar]]" ----------
SW.traduz = function (el, p) {
  let k = 0; el.innerHTML = (p.textos.length > 1 ? chipsQ('tx', p.textos.map(t => t[0]), 0) : '') + '<div class="fig" style="display:block;padding:14px;line-height:2;font-size:16px;border-style:solid" id="cx"></div><div class="nota" id="nt"></div><div class="row" style="margin-top:8px"><button class="or" id="td" type="button">Revelar tudo</button></div>';
  const go = () => {
    const t = p.textos[k]; let n = 0; $('cx').innerHTML = t[1].replace(/\[\[(.+?)\|(.+?)\]\]/g, (_, a, b) => `<span class="tz" data-b="${b}" style="background:#FFF1E4;border-bottom:2px solid #F7821F;padding:1px 4px;border-radius:4px;cursor:pointer">${a}</span>`);
    const L = [...document.querySelectorAll('.tz')], nota = () => $('nt').innerHTML = n < L.length ? `Toque nas palavras marcadas. Reveladas: <b>${n} de ${L.length}</b>.` : t[2], ab = s => { if (s.dataset.f) return; s.dataset.f = 1; n++; s.textContent = s.dataset.b; s.style.background = '#DCFCE7'; s.style.borderColor = '#15803D'; nota(); };
    L.forEach(s => s.onclick = () => ab(s)); $('td').onclick = () => L.forEach(ab); nota();
  }; if (p.textos.length > 1) chipsOn('tx', v => { k = v; go(); }); go();
};
// ---------- a mesma cena por lentes: cenas [nome, texto com {0:...}{1:...}{2:...}, [pergunta e leitura por lente]] ----------
SW.lentes = function (el, p) {
  let c = 0, l = 0; const COR = ['#2457D6', '#D7263D', '#15803D', '#7A4BB5'];
  el.innerHTML = '<p style="margin:6px 0 4px"><b>Cena</b></p>' + chipsQ('ce', p.cenas.map(x => x[0]), 0) + '<p style="margin:10px 0 4px"><b>Lente</b></p>' + chipsQ('le', p.lentes, 0) + '<div class="fig" style="display:block;padding:14px;line-height:1.9;font-size:16px" id="cx"></div><div class="nota" id="nt"></div>';
  const go = () => { $('cx').style.borderColor = COR[l]; $('cx').innerHTML = p.cenas[c][1].replace(/\{(\d):(.+?)\}/g, (_, i, t) => i == l ? `<b style="background:${COR[l]}22;color:${COR[l]};padding:1px 3px;border-radius:4px">${t}</b>` : t); $('nt').style.borderColor = COR[l]; $('nt').innerHTML = p.cenas[c][2][l]; };
  chipsOn('ce', v => { c = v; go(); }); chipsOn('le', v => { l = v; go(); }); go();
};
// ---------- linha da vida: nascimento móvel sobre fatos com data ----------
SW.vida = function (el, p) {
  cena(el, [{ id: 'n', r: 'nasceu em', a: p.a, b: p.b, v: p.v, fmt: v => v }, { id: 'i', r: 'idade', a: 0, b: p.max || 80, v: 18 }], s => {
    const ano = s.n + s.i, X = a => 20 + (a - p.a) / (p.fim - p.a) * 320, pas = p.fatos.filter(f => f[0] <= ano), fut = ano > p.fim, ul = pas.filter(f => f[0] >= s.n).slice(-3).reverse(); let g = Ln(20, 70, 340, 70, '#C9D2E6', 5) + Ln(X(s.n), 70, X(Math.min(ano, p.fim)), 70, '#F7821F', 7);
    p.fatos.forEach(f => g += Ln(X(f[0]), 62, X(f[0]), 78, f[0] <= ano && f[0] >= s.n ? '#0E2354' : '#AEBAD2', 2.4)); for (let a = Math.ceil(p.a / 20) * 20; a <= p.fim; a += 20) g += T(X(a), 96, a, { fs: 11, c: '#6B7280' });
    g += gente(X(Math.min(ano, p.fim)), 60, '#F7821F', .75 + Math.min(s.i, 18) / 70) + T(X(Math.min(ano, p.fim)) > 180 ? 20 : 340, 22, fut ? 'no futuro' : ano, { fs: 20, a: X(Math.min(ano, p.fim)) > 180 ? 'start' : 'end' });
    return { f: [360, 104, g], n: fut ? `Aos ${s.i} anos, essa pessoa estará em <b>${ano}</b>. O que o Brasil terá mudado até lá?` : `Aos <b>${s.i}</b> anos, em <b>${ano}</b>. ` + (ul.length ? 'Já tinha vivido: ' + ul.map(f => `${f[1]} (${f[0]})`).join('; ') + '.' : 'Nenhum destes fatos aconteceu ainda na vida dela.') + ' ' + (p.regra ? p.regra(s.i, ano) : '') }; });
};
