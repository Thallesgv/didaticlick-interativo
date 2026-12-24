// DidatiClick · História: ferramentas das páginas interativas (H01–H77, HI01–HI12). Usa $, pick, rnd, shuffle, msg, fmt de assets/desafio.js.
const HW = window.HW = {};
const NV = '#0E2354', LR = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#B91C1C';
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="Poppins,sans-serif" font-size="${o.fs || 13}" font-weight="${o.w || 600}" fill="${o.c || NV}" text-anchor="${o.a || 'middle'}">${s}</text>`;
const C = (x, y, r, f, s = 'none', w = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const R = (x, y, w, h, f, o = {}) => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${o.r || 0}" fill="${f}" stroke="${o.s || 'none'}" stroke-width="${o.w || 1}"${o.op ? ` opacity="${o.op}"` : ''}/>`;
const Ln = (a, b, c, d, cor = NV, w = 2, t = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${cor}" stroke-width="${w}" stroke-linecap="round"${t ? ` stroke-dasharray="${t}"` : ''}/>`;
const Pg = (p, f, s = 'none', w = 1) => `<polygon points="${p.map(q => q.join(',')).join(' ')}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
const SVG = (w, h, b) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const ano = a => a < 0 ? `${-a} a.C.` : `${a}`;
const chipsQ = (id, l, v) => `<div class="chips" id="${id}">` + l.map((t, k) => `<button type="button" data-v="${k}"${k == v ? ' class="on"' : ''}>${t}</button>`).join('') + '</div>';
function chipsOn(id, cb) { document.querySelectorAll(`#${id} button`).forEach(b => b.onclick = () => { document.querySelectorAll(`#${id} button`).forEach(x => x.classList.toggle('on', x == b)); cb(+b.dataset.v); }); }
const slQ = (id, r, a, b, v, st = 1) => `<div class="sl"><b>${r}</b><input type="range" id="${id}" min="${a}" max="${b}" step="${st}" value="${v}" aria-label="${r}"><span id="${id}v"></span></div>`;
// cena: controles (op = botões, a/b = deslizante, bt = botão) + desenho f(s) -> {f:[w,h,svg], n:'nota'}
function cena(el, c, f) {
  const s = {}, ch = c.filter(x => x.op), sl = c.filter(x => !x.op && !x.bt), bt = c.filter(x => x.bt); ch.concat(sl).forEach(x => s[x.id] = x.v || 0);
  el.innerHTML = ch.map(x => (x.r ? `<p style="margin:6px 0 4px"><b>${x.r}</b></p>` : '') + chipsQ('c_' + x.id, x.op, x.v || 0)).join('') + '<div class="fig" id="fg"></div>' + sl.map(x => slQ('c_' + x.id, x.r, x.a, x.b, x.v || 0, x.st || 1)).join('') +
    (bt.length ? '<div class="row" style="margin-top:8px">' + bt.map(x => `<button type="button" class="${x.c || 'or'}" id="b_${x.id}">${x.bt}</button>`).join('') + '</div>' : '') + '<div class="nota" id="nt"></div>';
  const go = () => { const r = f(s); $('fg').innerHTML = SVG(...r.f); $('nt').innerHTML = r.n; };
  const rot = x => $('c_' + x.id + 'v').textContent = x.fmt ? x.fmt(s[x.id]) : fmt(s[x.id]) + (x.u ? ' ' + x.u : '');
  ch.forEach(x => chipsOn('c_' + x.id, v => { s[x.id] = v; go(); }));
  sl.forEach(x => { rot(x); $('c_' + x.id).oninput = e => { s[x.id] = +e.target.value; rot(x); go(); }; });
  bt.forEach(x => $('b_' + x.id).onclick = () => { x.on(s); go(); }); go();
}
// pontos: figura ou mapa com pistas numeradas; tocar em cada uma abre a explicação
HW.pontos = function (el, p) {
  const vis = new Set(); let at = -1;
  el.innerHTML = '<div class="fig" id="fg"></div><div class="chips" id="pt"></div><div class="nota" id="nt">Toque nos números da figura.</div><p class="muted" id="ct"></p>';
  const go = () => {
    $('fg').innerHTML = SVG(p.svg[0], p.svg[1], p.svg[2] + p.pts.map((q, i) => `<g data-i="${i}" style="cursor:pointer">${C(q[0], q[1], 17, 'transparent')}${C(q[0], q[1], 11, i == at ? LR : vis.has(i) ? VD : NV, '#fff', 2)}${T(q[0], q[1] + 4.4, i + 1, { fs: 12, c: '#fff', w: 700 })}</g>`).join(''));
    $('pt').innerHTML = p.pts.map((q, i) => `<button type="button" data-i="${i}" class="${i == at ? 'on' : ''}">${i + 1}</button>`).join('');
    document.querySelectorAll('#fg [data-i],#pt [data-i]').forEach(b => b.onclick = () => { at = +b.dataset.i; vis.add(at); go(); });
    if (at >= 0) $('nt').innerHTML = `<b>${p.pts[at][2]}${/[?!]$/.test(p.pts[at][2])?'':'.'}</b> ${p.pts[at][3]}`;
    $('ct').textContent = vis.size == p.pts.length ? (p.fim || 'Você viu todas as pistas.') : `${vis.size} de ${p.pts.length} pistas vistas.`;
  }; go();
};
// ordem: pôr acontecimentos em sequência; confere só no OK
HW.ordem = function (el, p) {
  let mix, sel;
  const novo = () => { do mix = shuffle(p.itens.map((_, i) => i)); while (mix.every((x, i) => x == i)); sel = []; go(); msg('om', ''); };
  el.innerHTML = '<ol id="os" style="padding-left:22px;margin:6px 0;min-height:30px"></ol><div class="chips" id="oc" style="flex-direction:column"></div><div class="row" style="margin-top:10px"><button type="button" class="or" id="ok2">OK</button><button type="button" class="alt" id="vo">Desfazer</button><button type="button" class="alt" id="nv">Recomeçar</button></div><div id="om"></div>';
  const go = () => {
    $('os').innerHTML = sel.map(i => `<li><b>${p.itens[i][0]}</b></li>`).join('');
    $('oc').innerHTML = mix.filter(i => !sel.includes(i)).map(i => `<button type="button" data-i="${i}" style="text-align:left">${p.itens[i][0]}</button>`).join('');
    document.querySelectorAll('#oc button').forEach(b => b.onclick = () => { sel.push(+b.dataset.i); go(); });
  };
  $('vo').onclick = () => { sel.pop(); msg('om', ''); go(); }; $('nv').onclick = novo;
  $('ok2').onclick = () => {
    if (sel.length < p.itens.length) return msg('om', 'Toque em todos, na ordem, antes do OK.', 'info');
    const er = sel.findIndex((x, i) => x != i);
    msg('om', er < 0 ? 'Certo! ' + p.itens.map(x => x[1]).join(' ') : `Ainda não. Está certo até o ${er}º lugar. Desfaça e pense: ${p.dica}`, er < 0 ? 'ok' : 'bad');
  }; novo();
};
// separa: um cartão por vez, escolher a categoria, OK
HW.separa = function (el, p) {
  let L = shuffle(p.itens), k = 0, ac = 0, sel = -1, feito = false;
  const go = () => {
    if (k >= L.length) { el.innerHTML = `<div class="msg ok">Você acertou ${ac} de ${L.length}. ${p.fim || ''}</div><div class="row" style="margin-top:10px"><button type="button" class="or" id="rn">Jogar de novo</button></div>`; $('rn').onclick = () => { L = shuffle(p.itens); k = ac = 0; go(); }; return; }
    sel = -1; feito = false;
    el.innerHTML = `<div class="placar">Cartão ${k + 1} de ${L.length} · Acertos: ${ac}</div><div class="fig" style="padding:18px 14px;font-weight:600;color:${NV};font-size:17px;text-align:center">${L[k][0]}</div>${chipsQ('ct', p.cats, -1)}<div class="row" style="margin-top:10px"><button type="button" class="or" id="ok2">OK</button><button type="button" class="alt hide" id="px">Próximo</button></div><div id="sm"></div>`;
    chipsOn('ct', v => { if (!feito) sel = v; });
    $('ok2').onclick = () => { if (feito) return; if (sel < 0) return msg('sm', 'Escolha uma opção antes do OK.', 'info'); feito = true; const c = L[k][1] == sel; if (c) ac++; $('ok2').disabled = true; $('px').classList.remove('hide'); msg('sm', (c ? 'Certo! ' : `Aqui é “${p.cats[L[k][1]]}”. `) + L[k][2], c ? 'ok' : 'bad'); };
    $('px').onclick = () => { k++; go(); };
  }; go();
};
// caminho: história com decisões; cada escolha mexe em medidas de 0 a 10
HW.caminho = function (el, p) {
  let k, m, log;
  const bar = () => p.med.map((x, i) => `<div style="display:flex;align-items:center;gap:8px;margin:3px 0;font-size:14px"><b style="width:120px;color:${NV}">${x[0]}</b><div style="flex:1;background:#E5E9F2;border-radius:6px;height:12px"><div style="width:${m[i] * 10}%;background:${m[i] < 4 ? VM : m[i] < 7 ? LR : VD};height:12px;border-radius:6px"></div></div></div>`).join('');
  const go = () => {
    if (k >= p.cenas.length) { el.innerHTML = bar() + `<div class="nota">${log}</div><div class="msg info"><b>O que aconteceu de verdade.</b> ${p.fim}</div><div class="row" style="margin-top:10px"><button type="button" class="or" id="rn">Tentar outro caminho</button></div>`; $('rn').onclick = ini; return; }
    const c = p.cenas[k]; el.innerHTML = bar() + (log ? `<div class="nota">${log}</div>` : '') + `<p class="dq">${c.t}</p>` + c.op.map((o, i) => `<button type="button" class="opt" data-i="${i}">${o[0]}</button>`).join('');
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => { const o = c.op[+b.dataset.i]; m = m.map((v, i) => Math.max(0, Math.min(10, v + o[1][i]))); log = o[2]; k++; go(); });
  }; const ini = () => { k = 0; m = p.med.map(x => x[1]); log = ''; go(); }; ini();
};
// tempo: linha do tempo com cursor
HW.tempo = function (el, p) {
  const X = a => 14 + (a - p.ini) / (p.fim - p.ini) * 332;
  cena(el, [{ id: 'a', r: 'Ano', a: p.ini, b: p.fim, v: p.v || p.ini, st: p.st || 10, fmt: ano }], s => {
    const b = p.blocos.find(q => s.a >= q[0] && s.a < q[1]) || p.blocos[p.blocos.length - 1]; let m = null; p.marcos.forEach(q => { if (q[0] <= s.a) m = q; });
    let g = p.blocos.map(q => R(X(q[0]), 40, X(q[1]) - X(q[0]), 34, q[3], { s: q == b ? NV : '#fff', w: q == b ? 3 : 1 })).join('') + p.marcos.map(q => C(X(q[0]), 86, 3.5, q == m ? LR : '#9AA8C7')).join('') + Pg([[X(s.a), 38], [X(s.a) - 7, 26], [X(s.a) + 7, 26]], LR) + Ln(X(s.a), 38, X(s.a), 80, LR, 2) + T(180, 18, ano(s.a), { fs: 16 }) + T(14, 106, ano(p.ini), { fs: 11, a: 'start' }) + T(346, 106, ano(p.fim), { fs: 11, a: 'end' });
    return { f: [360, 112, g], n: `<b>${b[2]}</b> (${ano(b[0])} a ${ano(b[1])}). ${b[4]}` + (m ? `<br><b>Último acontecimento, ${ano(m[0])}:</b> ${m[1]}` : '') };
  });
};
