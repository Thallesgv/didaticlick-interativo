// DidatiClick · Xadrez na Escola: regras do xadrez (lances legais, SAN em português) e tabuleiro desenhado em SVG.
// Código próprio, sem bibliotecas externas. Casas numeradas 0..63: a1 = 0, h1 = 7, a8 = 56.
const NAVY = '#0E2354', ORANGE = '#F7821F', PEACH = '#FDE9D8', GRAY = '#6B7280';
const $ = id => document.getElementById(id);
const ARQ = 'abcdefgh';
const nome = s => ARQ[s & 7] + ((s >> 3) + 1);
const casa = n => ARQ.indexOf(n[0]) + 8 * (+n[1] - 1);
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const PT = { K: 'R', Q: 'D', R: 'T', B: 'B', N: 'C' };
const ptSAN = s => s.replace(/[KQRBN]/g, c => PT[c]);
const DIRS = { n: [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], b: [[1, 1], [1, -1], [-1, 1], [-1, -1]],
  r: [[1, 0], [-1, 0], [0, 1], [0, -1]], k: [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]] };
DIRS.q = DIRS.k;

class Posicao {
  constructor(fen) { this.set(fen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'); }
  set(fen) {
    const [pc, vez, roq, ep, h, f] = fen.trim().split(/\s+/);
    this.b = Array(64).fill(null);
    pc.split('/').forEach((lin, i) => { let c = 0; for (const ch of lin) { if (/\d/.test(ch)) c += +ch; else { this.b[(7 - i) * 8 + c] = ch; c++; } } });
    this.vez = vez || 'w'; this.roq = roq && roq !== '-' ? roq : ''; this.ep = ep && ep !== '-' ? casa(ep) : -1;
    this.h = +(h || 0); this.f = +(f || 1);
  }
  fen() {
    let s = '';
    for (let r = 7; r >= 0; r--) { let v = 0; for (let c = 0; c < 8; c++) { const p = this.b[r * 8 + c]; if (!p) v++; else { if (v) s += v; v = 0; s += p; } } if (v) s += v; if (r) s += '/'; }
    return `${s} ${this.vez} ${this.roq || '-'} ${this.ep >= 0 ? nome(this.ep) : '-'} ${this.h} ${this.f}`;
  }
  copia() { const p = Object.create(Posicao.prototype); Object.assign(p, this); p.b = this.b.slice(); return p; }
  static cor(p) { return p ? (p === p.toUpperCase() ? 'w' : 'b') : null; }
  // casas atacadas pela peça em s (para peões: só as diagonais)
  ataques(s) {
    const p = this.b[s]; if (!p) return [];
    const t = p.toLowerCase(), f = s & 7, r = s >> 3, out = [];
    if (t === 'p') { const d = p === 'P' ? 1 : -1; [-1, 1].forEach(df => { const ff = f + df, rr = r + d; if (ff >= 0 && ff < 8 && rr >= 0 && rr < 8) out.push(rr * 8 + ff); }); return out; }
    const desl = t === 'n' || t === 'k';
    for (const [df, dr] of DIRS[t]) {
      let ff = f + df, rr = r + dr;
      while (ff >= 0 && ff < 8 && rr >= 0 && rr < 8) { out.push(rr * 8 + ff); if (desl || this.b[rr * 8 + ff]) break; ff += df; rr += dr; }
    }
    return out;
  }
  atacantes(s, cor) { const out = []; for (let i = 0; i < 64; i++) if (this.b[i] && Posicao.cor(this.b[i]) === cor && this.ataques(i).includes(s)) out.push(i); return out; }
  rei(cor) { return this.b.indexOf(cor === 'w' ? 'K' : 'k'); }
  emXeque(cor) { const k = this.rei(cor || this.vez); return k >= 0 && this.atacantes(k, cor === 'b' || (!cor && this.vez === 'b') ? 'w' : 'b').length > 0; }
  pseudo() {
    const M = [], eu = this.vez, el = eu === 'w' ? 'b' : 'w';
    for (let s = 0; s < 64; s++) {
      const p = this.b[s]; if (!p || Posicao.cor(p) !== eu) continue;
      const t = p.toLowerCase(), f = s & 7, r = s >> 3;
      if (t === 'p') {
        const d = eu === 'w' ? 1 : -1, ini = eu === 'w' ? 1 : 6, ult = eu === 'w' ? 7 : 0, a = s + 8 * d;
        const add = (de, para, x) => { if ((para >> 3) === ult) M.push({ de, para, promo: 'q', x }); else M.push({ de, para, x }); };
        if (a >= 0 && a < 64 && !this.b[a]) { add(s, a); if (r === ini && !this.b[a + 8 * d]) M.push({ de: s, para: a + 8 * d, duplo: true }); }
        for (const t2 of this.ataques(s)) { if (this.b[t2] && Posicao.cor(this.b[t2]) === el) add(s, t2, true); else if (t2 === this.ep) M.push({ de: s, para: t2, x: true, ep: true }); }
      } else {
        for (const t2 of this.ataques(s)) { if (!this.b[t2]) M.push({ de: s, para: t2 }); else if (Posicao.cor(this.b[t2]) === el) M.push({ de: s, para: t2, x: true }); }
        if (t === 'k') {
          const base = eu === 'w' ? 0 : 56, K = eu === 'w' ? 'K' : 'k', Q = eu === 'w' ? 'Q' : 'q';
          if (s === base + 4 && !this.emXeque(eu)) {
            if (this.roq.includes(K) && !this.b[base + 5] && !this.b[base + 6] && !this.atacantes(base + 5, el).length && !this.atacantes(base + 6, el).length) M.push({ de: s, para: base + 6, roque: 'k' });
            if (this.roq.includes(Q) && !this.b[base + 3] && !this.b[base + 2] && !this.b[base + 1] && !this.atacantes(base + 3, el).length && !this.atacantes(base + 2, el).length) M.push({ de: s, para: base + 2, roque: 'q' });
          }
        }
      }
    }
    return M;
  }
  joga(m) {
    const p = this.b[m.de], eu = this.vez, t = p.toLowerCase();
    this.h = t === 'p' || this.b[m.para] ? 0 : this.h + 1;
    this.b[m.para] = m.promo ? (eu === 'w' ? m.promo.toUpperCase() : m.promo) : p; this.b[m.de] = null;
    if (m.ep) this.b[m.para + (eu === 'w' ? -8 : 8)] = null;
    if (m.roque) { const base = eu === 'w' ? 0 : 56; if (m.roque === 'k') { this.b[base + 5] = this.b[base + 7]; this.b[base + 7] = null; } else { this.b[base + 3] = this.b[base]; this.b[base] = null; } }
    this.ep = m.duplo ? (m.de + m.para) / 2 : -1;
    const tira = sq => ({ 0: 'Q', 7: 'K', 4: 'KQ', 56: 'q', 63: 'k', 60: 'kq' })[sq] || '';
    for (const c of tira(m.de) + tira(m.para)) this.roq = this.roq.replace(c, '');
    if (eu === 'b') this.f++;
    this.vez = eu === 'w' ? 'b' : 'w';
  }
  lances() { return this.pseudo().filter(m => { const q = this.copia(); q.joga(m); return !q.emXeque(this.vez); }); }
  san(m) {
    const p = this.b[m.de], t = p.toUpperCase();
    let s;
    if (m.roque) s = m.roque === 'k' ? 'O-O' : 'O-O-O';
    else if (t === 'P') s = (m.x ? ARQ[m.de & 7] + 'x' : '') + nome(m.para) + (m.promo ? '=' + m.promo.toUpperCase() : '');
    else {
      const outros = this.lances().filter(o => o.para === m.para && o.de !== m.de && this.b[o.de] === p);
      let dis = '';
      if (outros.length) { if (!outros.some(o => (o.de & 7) === (m.de & 7))) dis = ARQ[m.de & 7]; else if (!outros.some(o => (o.de >> 3) === (m.de >> 3))) dis = String((m.de >> 3) + 1); else dis = nome(m.de); }
      s = t + dis + (m.x ? 'x' : '') + nome(m.para);
    }
    const q = this.copia(); q.joga(m);
    if (q.emXeque()) s += q.lances().length ? '+' : '#';
    return s;
  }
  porSAN(san) { const lim = x => x.replace(/[+#!?]/g, ''); return this.lances().find(m => lim(this.san(m)) === lim(san)); }
  jogaSAN(san) { const m = this.porSAN(san); if (!m) throw new Error('lance ilegal: ' + san + ' em ' + this.fen()); const s = this.san(m); this.joga(m); return s; }
}
function aposLances(lista, fen) { const p = new Posicao(fen); for (const s of lista.split(/\s+/).filter(Boolean)) p.jogaSAN(s); return p; }

// --------------------------------------------------------------- tabuleiro em SVG
// Peças desenhadas com os símbolos do xadrez (com o seletor de texto, para não virarem emoji no celular).
const GLIFO = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
class Tabuleiro {
  constructor(el, op = {}) {
    this.el = typeof el === 'string' ? $(el) : el; this.op = op; this.flip = false;
    this.cores = {}; this.setas = []; this.selos = {}; this.sel = -1; this.alvos = [];
    this.el.style.touchAction = 'manipulation';
    this.el.addEventListener('click', e => {
      const svg = this.el.querySelector('svg'); if (!svg) return;
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 8, y = (e.clientY - r.top) / r.height * 8;
      if (x < 0 || x >= 8 || y < 0 || y >= 8) return;
      let f = Math.floor(x), rk = 7 - Math.floor(y); if (this.flip) { f = 7 - f; rk = 7 - rk; }
      this.op.toque && this.op.toque(rk * 8 + f);
    });
  }
  desenha(pos) {
    if (pos) this.pos = pos;
    const b = this.pos.b, L = 50, xy = s => { let f = s & 7, r = s >> 3; if (this.flip) { f = 7 - f; r = 7 - r; } return [f * L, (7 - r) * L]; };
    let g = '';
    for (let s = 0; s < 64; s++) {
      const [x, y] = xy(s), claro = ((s & 7) + (s >> 3)) % 2 === 1;
      g += `<rect x="${x}" y="${y}" width="${L}" height="${L}" fill="${claro ? '#F0D9B5' : '#B58863'}"/>`;
      if (this.cores[s]) g += `<rect x="${x}" y="${y}" width="${L}" height="${L}" fill="${this.cores[s]}" opacity=".62"/>`;
      if (s === this.sel) g += `<rect x="${x + 2}" y="${y + 2}" width="${L - 4}" height="${L - 4}" fill="none" stroke="${ORANGE}" stroke-width="4"/>`;
    }
    for (let i = 0; i < 8; i++) {
      const f = this.flip ? 7 - i : i, r = this.flip ? i : 7 - i;
      g += `<text x="${i * L + L - 4}" y="${8 * L - 3}" font-size="9" text-anchor="end" fill="#5a3d24">${ARQ[f]}</text><text x="3" y="${i * L + 11}" font-size="9" fill="#5a3d24">${r + 1}</text>`;
    }
    for (let s = 0; s < 64; s++) {
      const p = b[s]; if (!p) continue; const [x, y] = xy(s), w = p === p.toUpperCase();
      g += `<text x="${x + L / 2}" y="${y + L * 0.8}" font-size="${L * 0.82}" text-anchor="middle" fill="${w ? '#fff' : '#111'}" stroke="${w ? '#111' : '#111'}" stroke-width="${w ? 1.6 : 0.6}" paint-order="stroke" style="font-family:'Segoe UI Symbol','Noto Sans Symbols 2','DejaVu Sans',serif">${GLIFO[p.toLowerCase()]}&#xFE0E;</text>`;
    }
    for (const s of this.alvos) { const [x, y] = xy(s); g += `<circle cx="${x + L / 2}" cy="${y + L / 2}" r="${b[s] ? 22 : 8}" fill="${b[s] ? 'none' : 'rgba(14,35,84,.45)'}" stroke="${b[s] ? 'rgba(14,35,84,.5)' : 'none'}" stroke-width="4"/>`; }
    for (const [a, c, cor] of this.setas) {
      let [x1, y1] = xy(a), [x2, y2] = xy(c); x1 += L / 2; y1 += L / 2; x2 += L / 2; y2 += L / 2;
      const an = Math.atan2(y2 - y1, x2 - x1), ex = x2 - 13 * Math.cos(an), ey = y2 - 13 * Math.sin(an);
      g += `<line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="${cor}" stroke-width="7" stroke-linecap="round" opacity=".85"/>` +
        `<polygon points="${x2},${y2} ${x2 - 20 * Math.cos(an - .45)},${y2 - 20 * Math.sin(an - .45)} ${x2 - 20 * Math.cos(an + .45)},${y2 - 20 * Math.sin(an + .45)}" fill="${cor}" opacity=".9"/>`;
    }
    for (const s in this.selos) {
      const [x, y] = xy(+s), t = this.selos[s];
      g += `<rect x="${x + L - 21}" y="${y + 1}" width="20" height="15" rx="4" fill="${t.cor || NAVY}"/><text x="${x + L - 11}" y="${y + 12.5}" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">${t.txt}</text>`;
    }
    this.el.innerHTML = `<svg viewBox="0 0 400 400" style="width:100%;max-width:440px;display:block;margin:0 auto;border:3px solid ${NAVY};border-radius:6px;cursor:pointer">${g}</svg>`;
  }
}
// clique para mover: devolve um manipulador de toque que seleciona a peça e joga o lance legal
function moverComToque(tab, aoJogar, pode = () => true) {
  return s => {
    const pos = tab.pos;
    if (tab.sel >= 0) {
      const m = pos.lances().find(m => m.de === tab.sel && m.para === s);
      tab.sel = -1; tab.alvos = [];
      if (m && pode(m)) { aoJogar(m); return; }
    }
    const p = pos.b[s];
    if (p && Posicao.cor(p) === pos.vez) { tab.sel = s; tab.alvos = pos.lances().filter(m => m.de === s).map(m => m.para); }
    tab.desenha();
  };
}
function chips(id, itens, ini, cb) {
  const el = $(id); el.innerHTML = '';
  itens.forEach((t, i) => { const b = document.createElement('button'); b.textContent = t; b.className = i === ini ? '' : 'alt'; b.style.margin = '0 6px 6px 0';
    b.onclick = () => { [...el.children].forEach(x => x.className = 'alt'); b.className = ''; cb(i); }; el.appendChild(b); });
}
function numerarSAN(lista, f0 = 1, preto = false) {
  return lista.map((s, i) => { const j = i + (preto ? 1 : 0); return (j % 2 === 0 ? (f0 + j / 2) + '.' : (i === 0 ? f0 + '...' : '')) + ptSAN(s); }).join(' ');
}

// --------------------------------------------------------------- editor livre de posição (ataque.html, controle.html)
// Paleta: escolha uma peça e toque nas casas para pôr; "Mover" pega uma peça e leva para outra casa; "Apagar" tira.
function editorLivre(idPaleta, tab, aoMudar) {
  const OP = [['Mover', 'm'], ['♔', 'K'], ['♕', 'Q'], ['♖', 'R'], ['♗', 'B'], ['♘', 'N'], ['♙', 'P'], ['♚', 'k'], ['♛', 'q'], ['♜', 'r'], ['♝', 'b'], ['♞', 'n'], ['♟', 'p'], ['Apagar', 'x']];
  let modo = 'm';
  chips(idPaleta, OP.map(o => o[0].length === 1 ? o[0] + '︎' : o[0]), 0, i => { modo = OP[i][1]; tab.sel = -1; tab.desenha(); });
  return s => {
    const b = tab.pos.b;
    if (modo === 'm') {
      if (tab.sel >= 0) { if (tab.sel !== s) { b[s] = b[tab.sel]; b[tab.sel] = null; } tab.sel = -1; aoMudar(); return; }
      if (b[s]) { tab.sel = s; tab.desenha(); } return;
    }
    if (modo === 'x') b[s] = null;
    else { if (modo.toLowerCase() === 'k') { const o = b.indexOf(modo); if (o >= 0) b[o] = null; } if (modo.toLowerCase() === 'p' && ((s >> 3) === 0 || (s >> 3) === 7)) return; b[s] = modo; }
    aoMudar();
  };
}
