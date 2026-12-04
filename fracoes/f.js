// DidatiClick · Frações: figuras e controles das páginas interativas (pizza, barra, reta, parede, frações empilhadas).
const F = {};
F.gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
F.lcm = (a, b) => a / F.gcd(a, b) * b;
F.simp = (n, d) => { const g = F.gcd(n, d) || 1; return [n / g, d / g]; };
F.NAVY = '#0E2354'; F.OR = '#F7821F'; F.BLUE = '#2457D6'; F.GREEN = '#15803D'; F.PUR = '#7A4BB5'; F.CREAM = '#FFF3DC';
F.CORES = ['#2457D6', '#F7821F', '#15803D', '#7A4BB5', '#B91C1C', '#0E9AA7', '#D6457A', '#8A5A12', '#475569', '#65A30D', '#0369A1', '#C2410C'];
// fração empilhada em HTML
F.h = (n, d) => `<span class="fq"><span>${n}</span><span>${d}</span></span>`;
// fração como texto, com número misto quando passa de 1
F.misto = (n, d) => { if (d === 1) return String(n); const i = Math.floor(n / d), r = n % d; if (!i) return F.h(n, d); if (!r) return String(i); return `${i}${F.h(r, d)}`; };
F.txt = (n, d) => d === 1 ? String(n) : `${n}/${d}`;
F.st = (x, y, s, fs = 13, c = '#0E2354', w = 700, a = 'middle') => `<text x="${x}" y="${y}" font-size="${fs}" font-weight="${w}" fill="${c}" text-anchor="${a}" font-family="Poppins,sans-serif">${s}</text>`;
F.sf = (x, y, n, d, fs = 12, c = '#0E2354') => { const L = Math.max(String(n).length, String(d).length) * fs * .62 + 4; return F.st(x, y - 3, n, fs, c) + `<line x1="${x - L / 2}" y1="${y}" x2="${x + L / 2}" y2="${y}" stroke="${c}" stroke-width="1.4"/>` + F.st(x, y + fs + 1, d, fs, c); };
F.svg = (W, H, g, w) => `<svg viewBox="0 0 ${W} ${H}" width="${w || W}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
// pizza(s): n fatias pintadas de pizzas com d fatias; cores: função i -> cor (opcional)
F.pizza = (n, d, o = {}) => {
  const k = Math.max(o.min || 1, Math.ceil(n / d)), r = 44, W = 100 * k; let g = '';
  for (let p = 0; p < k; p++) {
    const cx = 50 + 100 * p, cy = 52;
    g += `<circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="#E9C38B" stroke="#B4610E" stroke-width="1.5"/>`;
    for (let i = 0; i < d; i++) {
      const idx = p * d + i, on = idx < n, c = on ? (o.cor ? o.cor(idx, p, i) : F.OR) : F.CREAM;
      if (d === 1) { g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" stroke="${F.NAVY}" stroke-width="1.5"/>`; continue; }
      const a0 = 2 * Math.PI * i / d - Math.PI / 2, a1 = 2 * Math.PI * (i + 1) / d - Math.PI / 2;
      g += `<path d="M${cx},${cy} L${(cx + r * Math.cos(a0)).toFixed(1)},${(cy + r * Math.sin(a0)).toFixed(1)} A${r},${r} 0 0,1 ${(cx + r * Math.cos(a1)).toFixed(1)},${(cy + r * Math.sin(a1)).toFixed(1)} Z" fill="${c}" stroke="${F.NAVY}" stroke-width="1.5"/>`;
    }
  }
  return F.svg(W, 104, g, Math.min(340, 110 * k));
};
// barra(s): d partes, n pintadas (várias barras se n > d). o.k corta cada parte em k (linhas finas). o.cor(i)
F.barra = (n, d, o = {}) => {
  const W = o.W || 320, h = o.h || 34, nb = Math.max(o.min || 1, Math.ceil(n / d)), part = (W - 4) / d; let g = '', y = 4;
  for (let b = 0; b < nb; b++) {
    for (let i = 0; i < d; i++) {
      const idx = b * d + i, on = idx < n;
      g += `<rect x="${2 + i * part}" y="${y}" width="${part}" height="${h}" fill="${on ? (o.cor ? o.cor(idx) : F.BLUE) : '#fff'}" stroke="${F.NAVY}" stroke-width="1.6"/>`;
      if (o.k > 1) for (let j = 1; j < o.k; j++) g += `<line x1="${2 + i * part + j * part / o.k}" y1="${y}" x2="${2 + i * part + j * part / o.k}" y2="${y + h}" stroke="${on ? '#fff' : '#94A3B8'}" stroke-width="1" stroke-dasharray="3 2"/>`;
    }
    y += h + 6;
  }
  return F.svg(W, y, g, o.w);
};
// reta de 0 a max, marcas em 1/d; pts: [{v, rot, cor}]
F.reta = (max, d, pts = [], o = {}) => {
  const W = o.W || 340, ox = 18, L = W - 2 * ox, X = v => ox + v / max * L, y = 46; let g = `<line x1="6" y1="${y}" x2="${W - 6}" y2="${y}" stroke="${F.NAVY}" stroke-width="2"/>`;
  for (let k = 0; k <= max * d; k++) { const v = k / d, int = k % d === 0; g += `<line x1="${X(v)}" y1="${y - (int ? 8 : 5)}" x2="${X(v)}" y2="${y + (int ? 8 : 5)}" stroke="${F.NAVY}" stroke-width="${int ? 2 : 1.2}"/>`; if (int) g += F.st(X(v), y + 26, k / d, 13); else if (o.todas) g += F.sf(X(v), y + 20, k, d, 9, '#6B7280'); }
  pts.forEach(p => { g += `<circle cx="${X(p.v)}" cy="${y}" r="6.5" fill="${p.cor || F.OR}" stroke="#fff" stroke-width="2"/>`; if (p.rot) g += F.st(X(p.v), y - 14, p.rot, 13, p.cor || F.OR); });
  return F.svg(W, y + (o.todas ? 44 : 34), g, o.w);
};
// controle deslizante: devolve HTML; F.liga(id, cb) conecta
F.sl = (id, rot, min, max, val, passo = 1) => `<div class="sl"><b>${rot}</b><input type="range" id="${id}" min="${min}" max="${max}" step="${passo}" value="${val}"><span id="${id}v">${val}</span></div>`;
F.v = id => +document.getElementById(id).value;
F.liga = (ids, cb) => ids.forEach(i => { const e = document.getElementById(i); e.oninput = () => { document.getElementById(i + 'v').textContent = e.value; cb(); }; });
// lê uma fração de duas caixas (n / d); devolve [n, d] ou null
F.ler = (a, b) => { const v = D.ler([a, b]); if (!v) return null; if (v[1] === 0) { msg('dm', 'O denominador não pode ser zero.', 'info'); return null; } return v; };
F.igual = (n, d, N, Dd) => n * Dd === N * d;
F.caixa = (a, b) => `<span class="fbox">${box(a, 64)}<span class="fbar"></span>${box(b, 64)}</span>`;
F.CSS = `.fq{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.1;margin:0 2px;font-size:.92em}.fq>span:first-child{border-bottom:1.6px solid currentColor;padding:0 3px}
.fbox{display:inline-flex;flex-direction:column;align-items:center;gap:3px;vertical-align:middle}.fbox .fbar{width:70px;height:2px;background:var(--navy)}.fbox input{width:64px!important}
.big{font-size:22px;font-weight:700;color:var(--navy);text-align:center;margin:6px 0}`;
document.head.insertAdjacentHTML('beforeend', `<style>${F.CSS}</style>`);
