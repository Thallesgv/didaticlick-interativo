// Matrizes desenhadas como matrizes (04/12/2026). Nos dados, as matrizes estão escritas em linha, com ";" separando
// as linhas: [1 2; 3 4] (colchetes), |1 2; 3 4| (determinante) e (+ − +; − + −) (parênteses). Nas páginas de quiz
// e de resolução das apostilas Matrizes, Determinantes e Sistemas Lineares, este script troca essas escritas por
// uma tabela com os elementos alinhados em linhas e colunas, entre colchetes, barras ou parênteses.
(function () {
  var id = new URLSearchParams(location.search).get('id') || '';
  if (!/^(matrizes|determinantes|lineares)-/.test(id)) return;
  var css = '.mx{display:inline-block;vertical-align:middle;position:relative;padding:0 .42em;margin:.12em .12em;line-height:1.25}' +
    '.mx table{border-collapse:collapse;margin:0}.mx td{padding:.02em .38em;text-align:center;white-space:nowrap;border:0}' +
    '.mx td.sep{padding:0;width:0;border-left:1.5px solid currentColor}' +
    '.mx::before,.mx::after{content:"";position:absolute;top:0;bottom:0;width:.32em;border:2px solid currentColor;box-sizing:border-box}' +
    '.mx::before{left:0;border-right:0}.mx::after{right:0;border-left:0}' +
    '.mx.v::before,.mx.v::after{border-top:0;border-bottom:0}' +
    '.mx.p::before{border-radius:.5em 0 0 .5em/50% 0 0 50%;border-top:0;border-bottom:0}.mx.p::after{border-radius:0 .5em .5em 0/0 50% 50% 0;border-top:0;border-bottom:0}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var RX = /(\[[^\[\]<>]+\]|\((?:[^()<>|;]*;)+[^()<>|;]*\)|\|[^|<>\[\]]*;[^|<>\[\]]*\|)/g;
  var OPS = ['+', '−', '-', '·', '×', '=', ':', '/'];
  var NUM = /^[−\-+]?(\d+([.,\/]\d+)?|[a-zA-Zα-ωπ][₀-₉ᵢⱼ]*|\d+[a-zA-Z][₀-₉]*|[a-zA-Z]²?|[−\-]?[a-z]\d?)$/;
  function cells(inner) {
    var rows = inner.split(';').map(function (r) { return r.trim(); });
    if (rows.some(function (r) { return !r; })) return null;
    var toks = rows.map(function (r) { return r.split(/\s+/); });
    var isop = function (x) { return OPS.indexOf(x) >= 0; };
    var lens = {}; toks.forEach(function (r) { lens[r.length] = 1; });
    var same = Object.keys(lens).length === 1;
    if (rows.length === 1) return toks[0].every(function (x) { return NUM.test(x) || x === '|'; }) ? toks : null;
    var all = toks.every(function (r) { return r.every(isop); });
    if (all) return same ? toks : null;
    if (inner.indexOf('|') >= 0 && same && toks.every(function (r) { return r.filter(function (x) { return x === '|'; }).length === 1; })) return toks;
    if (toks.some(function (r) { return r.some(isop); }) || !same) return rows.map(function (r) { return [r]; });
    return toks;
  }
  function html(M, kind) {
    var n = M[0].length, sep = [];
    for (var j = 0; j < n; j++) sep[j] = M.every(function (r) { return r[j] === '|'; });
    var t = M.map(function (r) {
      return '<tr>' + r.map(function (c, j) { return sep[j] ? '<td class="sep"></td>' : '<td>' + c.replace(/-/g, '−') + '</td>'; }).join('') + '</tr>';
    }).join('');
    return '<span class="mx' + (kind === '|' ? ' v' : kind === '(' ? ' p' : '') + '"><table>' + t + '</table></span>';
  }
  function conv(text) {
    var did = false;
    var out = text.replace(RX, function (s) {
      var k = s[0], M = cells(s.slice(1, -1));
      if (!M) return s;
      if (k === '(' && !M.every(function (r) { return r.every(function (x) { return OPS.indexOf(x) >= 0; }); })) return s;
      did = true; return html(M, k);
    });
    return did ? out : null;
  }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function walk(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], nd;
    while ((nd = w.nextNode())) if (/[\[|(]/.test(nd.nodeValue) && !(nd.parentNode && nd.parentNode.closest && nd.parentNode.closest('.mx,script,style,title'))) list.push(nd);
    list.forEach(function (t) {
      var h = conv(esc(t.nodeValue));
      if (!h) return;
      var sp = document.createElement('span'); sp.innerHTML = h;
      t.parentNode.replaceChild(sp, t);
    });
  }
  function start() {
    walk(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) walk(n); else if (n.nodeType === 3 && n.parentNode) walk(n.parentNode); }); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
