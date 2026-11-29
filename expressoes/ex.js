// Biblioteca da apostila Expressões Numéricas (DidatiClick): lê, desenha e resolve expressões passo a passo.
(function (root) {
  const SUP = {'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9'};
  const SUPR = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = n => String(n).split('').map(c => SUPR[+c] ?? c).join('');
  const fmt = v => {
    if (!isFinite(v)) return '?';
    if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v)).replace('-', '−').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (Math.round(v * 1000) / 1000).toString().replace('.', ',').replace('-', '−');
  };
  const OPS = {'+': '+', '-': '−', '−': '−', '*': '×', 'x': '×', '×': '×', '·': '×', '/': '÷', ':': '÷', '÷': '÷', '^': '^'};
  const ABRE = {'(': ')', '[': ']', '{': '}'};
  function tokens(s) {
    s = s.replace(/\s+/g, '').replace(/,/g, '.').replace(/raiz/gi, '√');
    const t = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/[0-9.]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; t.push({k: 'n', v: parseFloat(s.slice(i, j))}); i = j; continue; }
      if (SUP[c]) { let e = ''; while (i < s.length && SUP[s[i]]) e += SUP[s[i++]]; t.push({k: 'o', v: '^'}); t.push({k: 'n', v: +e}); continue; }
      if (OPS[c]) { t.push({k: 'o', v: OPS[c]}); i++; continue; }
      if (c === '√') { t.push({k: 'r'}); i++; continue; }
      if (ABRE[c]) { t.push({k: 'a', v: c}); i++; continue; }
      if (')]}'.includes(c)) { t.push({k: 'f', v: c}); i++; continue; }
      throw new Error('Não entendi o símbolo "' + c + '"');
    }
    return t;
  }
  function parse(s) {
    const t = tokens(s); let p = 0;
    const peek = () => t[p], eat = () => t[p++];
    function expr() {
      let a = term();
      while (peek() && peek().k === 'o' && (peek().v === '+' || peek().v === '−')) { const op = eat().v; a = {t: 'op', op, a, b: term()}; }
      return a;
    }
    function term() {
      let a = pot();
      while (peek() && ((peek().k === 'o' && (peek().v === '×' || peek().v === '÷')) || peek().k === 'a' || peek().k === 'r')) {
        if (peek().k === 'o') { const op = eat().v; a = {t: 'op', op, a, b: pot()}; }
        else a = {t: 'op', op: '×', a, b: pot(), esc: true};   // multiplicação escondida: 2(3 + 4)
      }
      return a;
    }
    function pot() {
      let a = un();
      if (peek() && peek().k === 'o' && peek().v === '^') { eat(); a = {t: 'op', op: '^', a, b: pot()}; }
      return a;
    }
    function un() {
      const k = peek();
      if (!k) throw new Error('A expressão terminou antes da hora');
      if (k.k === 'r') { eat(); return {t: 'raiz', a: un()}; }
      if (k.k === 'o' && k.v === '−') { eat(); return {t: 'op', op: '−', a: {t: 'n', v: 0, oculto: true}, b: un()}; }
      if (k.k === 'n') { eat(); return {t: 'n', v: k.v}; }
      if (k.k === 'a') {
        eat(); const e = expr(); const f = eat();
        if (!f || f.k !== 'f') throw new Error('Falta fechar um ' + k.v);
        if (f.v !== ABRE[k.v]) throw new Error('Um ' + k.v + ' foi fechado com ' + f.v);
        e.g = (e.g || []).concat([k.v]); return e;
      }
      throw new Error('Esperava um número e veio "' + (k.v || '?') + '"');
    }
    const r = expr();
    if (p < t.length) throw new Error('Sobrou "' + (t[p].v || '') + '" no fim');
    return r;
  }
  function val(n) {
    if (n.t === 'n') return n.v;
    if (n.t === 'raiz') return Math.sqrt(val(n.a));
    const a = val(n.a), b = val(n.b);
    return {'+': a + b, '−': a - b, '×': a * b, '÷': a / b, '^': Math.pow(a, b)}[n.op];
  }
  const nivel = n => n.t === 'raiz' || n.op === '^' ? 3 : (n.op === '×' || n.op === '÷') ? 2 : 1;
  // devolve o nó que deve ser calculado agora (prioridade: mais dentro dos parênteses, depois o andar mais alto, depois o mais à esquerda)
  function proximo(n) {
    let melhor = null, bp = -1, ordem = 0;
    (function vis(x, prof) {
      if (x.t === 'n') return;
      const d = prof + (x.g ? x.g.length : 0);
      if (x.a) vis(x.a, d); if (x.b) vis(x.b, d);
      const pronto = x.a.t === 'n' && (!x.b || x.b.t === 'n');
      if (pronto) { const pr = d * 10 + nivel(x); if (pr > bp) { bp = pr; melhor = x; } }
    })(n, 0);
    return melhor;
  }
  function reduz(raiz, alvo) {
    function r(x) {
      if (x === alvo) { const nv = {t: 'n', v: val(x)}; if (x.g) nv.g2 = x.g; return nv; }
      if (x.t === 'n') return x;
      const c = Object.assign({}, x); c.a = r(x.a); if (x.b) c.b = r(x.b); return c;
    }
    return r(raiz);
  }
  // texto da expressão; marca = nó destacado
  function texto(n, marca, html) {
    const F = (s, cls) => html && cls ? `<span class="${cls}">${s}</span>` : s;
    function w(x, s) {
      if (x.g) x.g.slice().reverse().forEach(a => { s = a + (a === '(' ? '' : ' ') + s + (a === '(' ? '' : ' ') + ABRE[a]; });
      return s;
    }
    function t(x) {
      let s;
      if (x.t === 'n') s = x.oculto ? '' : fmt(x.v);
      else if (x.t === 'raiz') s = '√' + t(x.a);
      else if (x.op === '^' && x.b.t === 'n' && !x.b.g && Number.isInteger(x.b.v) && x.b.v >= 0) s = t(x.a) + sup(x.b.v);
      else if (x.op === '^') s = t(x.a) + '^' + t(x.b);
      else if (x.esc && x.b.g) s = t(x.a) + t(x.b);
      else if (x.a.oculto) s = '−' + t(x.b);
      else s = t(x.a) + ' ' + x.op + ' ' + t(x.b);
      s = w(x, s);
      return x === marca ? F(s, 'hl') : s;
    }
    return t(n);
  }
  function passos(src) {
    let n = parse(src); const out = [{txt: texto(n, null, true), plano: texto(n), nivel: 0}];
    let g = 0;
    while (n.t !== 'n' && g++ < 60) {
      const alvo = proximo(n);
      out[out.length - 1].txt = texto(n, alvo, true);
      out[out.length - 1].op = alvo; out[out.length - 1].nivel = alvo.g ? 0 : nivel(alvo); out[out.length - 1].par = !!(alvo.g);
      n = reduz(n, alvo);
      out.push({txt: texto(n, null, true), plano: texto(n)});
    }
    return out;
  }
  // desenha a árvore (SVG); prontos: nós que já podem ser calculados ganham contorno laranja
  function arvore(n, opt) {
    opt = opt || {};
    const W = opt.W || 560, R = 19, dy = 70;
    let folhas = 0;
    (function cnt(x) { if (x.t === 'n') { folhas++; return; } cnt(x.a); if (x.b && !(x.a.oculto)) cnt(x.b); else if (x.b) cnt(x.b); })(n);
    const lw = Math.max(46, Math.min(80, (W - 20) / Math.max(1, folhas)));
    let px = 10 + lw / 2, prof = 0, nos = [], arestas = [];
    function pos(x, d) {
      prof = Math.max(prof, d);
      if (x.t === 'n') { const p = {x: px, y: 30 + d * dy, n: x}; px += lw; nos.push(p); return p; }
      const kids = [];
      if (!(x.a.oculto)) kids.push(pos(x.a, d + 1));
      if (x.b) kids.push(pos(x.b, d + 1));
      const p = {x: kids.reduce((s, k) => s + k.x, 0) / kids.length, y: 30 + d * dy, n: x};
      kids.forEach(k => arestas.push([p, k])); nos.push(p); return p;
    }
    pos(n, 0);
    const H = 60 + prof * dy, larg = Math.max(W, px);
    const pr = proximo(n);
    const pronto = x => x.t !== 'n' && x.a.t === 'n' && (!x.b || x.b.t === 'n');
    let s = `<svg viewBox="0 0 ${larg} ${H}" width="${larg}" height="${H}" font-family="Poppins,system-ui,sans-serif">`;
    arestas.forEach(([a, b]) => s += `<line x1="${a.x}" y1="${a.y + R}" x2="${b.x}" y2="${b.y - R}" stroke="#D7DEEA" stroke-width="2.5"/>`);
    nos.forEach((p, i) => {
      const x = p.n, op = x.t !== 'n';
      const rot = x.t === 'n' ? fmt(x.v) : x.t === 'raiz' ? '√' : x.op === '^' ? 'pot' : x.op;
      const cor = op ? '#0E2354' : '#fff', tc = op ? '#fff' : '#0E2354';
      const borda = op && pronto(x) && opt.prontos ? '#F7821F' : '#0E2354';
      const rr = x.t === 'n' && rot.length > 3 ? R + 6 : R;
      s += `<g data-i="${i}" style="cursor:${op && opt.prontos ? 'pointer' : 'default'}"><circle cx="${p.x}" cy="${p.y}" r="${rr}" fill="${cor}" stroke="${borda}" stroke-width="${borda === '#F7821F' ? 4 : 2}"/>` +
        `<text x="${p.x}" y="${p.y + 5}" text-anchor="middle" font-size="${rot.length > 3 ? 12 : 15}" font-weight="700" fill="${tc}">${rot}</text>` +
        (x.g ? `<text x="${p.x + rr + 2}" y="${p.y - rr + 6}" font-size="12" fill="#F7821F" font-weight="700">${x.g.join('')}</text>` : '') + `</g>`;
    });
    s += '</svg>';
    return {svg: s, nos, proximo: pr};
  }
  // calculadora comum: faz na ordem em que se digita (sem prioridade, sem parênteses)
  function comum(src) {
    const t = tokens(src).filter(k => k.k === 'n' || k.k === 'o');
    let v = t[0] ? t[0].v : 0; const visor = [fmt(v)];
    for (let i = 1; i + 1 < t.length; i += 2) {
      const op = t[i].v, b = t[i + 1].v;
      v = {'+': v + b, '−': v - b, '×': v * b, '÷': v / b, '^': Math.pow(v, b)}[op];
      visor.push(`${op} ${fmt(b)} → ${fmt(v)}`);
    }
    return {v, visor};
  }
  const bonito = src => { try { return texto(parse(src)); } catch (e) { return src; } };
  root.EX = {bonito, parse, val, passos, arvore, proximo, reduz, texto, fmt, sup, comum, tokens, nivel};
})(typeof window !== 'undefined' ? window : globalThis);
