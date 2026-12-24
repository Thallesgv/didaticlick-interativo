// DidatiClick · Inglês: interativos das apostilas EN01 em diante. EN.<nome>(el, parâmetros). Usa $, pick, rnd, shuffle, msg e D de assets/desafio.js.
const EN = {};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// ---------- voz: usa a voz em inglês do próprio aparelho
let VOZES = [];
const lerVozes = () => { if ('speechSynthesis' in window) VOZES = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => /US|GB/.test(b.lang) - /US|GB/.test(a.lang)); };
lerVozes(); if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = lerVozes;
// falar(texto, {r: velocidade, v: 0 ou 1 (duas vozes do diálogo), fim: função})
let _fala = 0;
function calar() { _fala++; if ('speechSynthesis' in window) speechSynthesis.cancel(); }
function falar(t, o = {}) {
  calar(); const eu = _fala; const fim = () => { if (eu == _fala && o.fim) { const f = o.fim; o.fim = null; f(); } };
  if (!('speechSynthesis' in window)) { avisaVoz(); setTimeout(fim, 700); return; }
  const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = o.r || .9; const us = VOZES.filter(v => v.lang == (VOZES[0] || {}).lang), l = us.length > 1 ? us : VOZES;
  if (l.length) { u.voice = l[(o.v || 0) % l.length]; u.lang = u.voice.lang; } u.pitch = o.v ? (l.length > 1 ? .95 : .7) : 1.05;
  u.onend = fim; u.onerror = fim; window._u = u; speechSynthesis.speak(u);
  setTimeout(() => { if (eu == _fala && !speechSynthesis.speaking && !speechSynthesis.pending) { if (!VOZES.length) avisaVoz(); fim(); } }, 900 + t.length * 90);
}
function avisaVoz() { const a = $('avv'); if (a) a.innerHTML = '<div class="msg info">Este aparelho não tem voz em inglês. Abra a página em outro celular ou instale a voz “Inglês” nas configurações de texto falado.</div>'; }
const AV = '<div id="avv"></div>';
const bt = (id, t, c = 'alt') => `<button type="button" class="${c}" id="${id}">${t}</button>`;
const SOM = '<svg viewBox="0 0 24 24" width="18" height="18" style="vertical-align:-4px"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q3 3 0 6M18.500 6.500q5.500 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
// comparação de respostas: ignora maiúsculas, pontuação e espaços; 'abre' trata I'm = I am
const limpa = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,!?;:"“”]/g, ' ').replace(/\s+/g, ' ').trim();
const abre = s => limpa(s).replace(/\bcan't\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/\bi'm\b/g, 'i am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have').replace(/\b(he|she|it|that|there|here|what|who|where|when|how|name|this)'s\b/g, '$1 is');
const igual = (x, l, estrito) => l.some(a => (estrito ? limpa : abre)(x) == (estrito ? limpa : abre)(a));

// ---------- 1. lista para ouvir: itens [[inglês, tradução, como soa]]
EN.lista = function (el, p) {
  el.innerHTML = AV + `<div class="row">${bt('tudo', SOM + ' Ouvir tudo', 'or')}${bt('len', 'Devagar')}${bt('trad', 'Esconder traduções')}</div><div class="lst">` + p.itens.map(([e, t, s], i) => `<button type="button" class="lin" data-i="${i}"><span class="ic">${SOM}</span><span><b>${esc(e)}</b>${s ? `<i>${esc(s)}</i>` : ''}<em>${esc(t || '')}</em></span></button>`).join('') + '</div>';
  let r = .9; const L = [...el.querySelectorAll('.lin')], liga = i => L.forEach((b, k) => b.classList.toggle('on', k == i));
  const toca = (i, segue) => { liga(i); falar(p.itens[i][0], { r, fim: () => { if (segue && i + 1 < L.length) setTimeout(() => toca(i + 1, true), 500); else liga(-1); } }); };
  L.forEach((b, i) => b.onclick = () => toca(i)); $('tudo').onclick = () => toca(0, true);
  $('len').onclick = () => { r = r == .9 ? .55 : .9; $('len').textContent = r == .9 ? 'Devagar' : 'Velocidade normal'; };
  $('trad').onclick = () => { const h = el.classList.toggle('st'); $('trad').textContent = h ? 'Mostrar traduções' : 'Esconder traduções'; };
};
// ---------- 2. diálogo: falas [[nome, lado 0/1, inglês, tradução]]
EN.dialogo = function (el, p) {
  const N = [0, 1].map(l => (p.falas.find(f => f[1] == l) || [''])[0]); let papel = -1;
  el.innerHTML = AV + `<div class="chips" id="pp"><button data-p="-1" class="on">Só ouvir</button><button data-p="0">Eu sou ${N[0]}</button><button data-p="1">Eu sou ${N[1]}</button></div><div class="chat">` + p.falas.map(([n, l, e, t], i) => `<div class="bal${l ? ' r' : ''}" data-i="${i}"><div><small>${n}</small><b>${esc(e)}</b><em>${esc(t)}</em></div></div>`).join('') + `</div><div class="row">${bt('toca', 'Começar', 'or')}${bt('trad', 'Esconder traduções')}</div><div id="av2"></div>`;
  const B = [...el.querySelectorAll('.bal')], liga = i => { B.forEach((b, k) => b.classList.toggle('on', k == i)); if (B[i]) B[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  const fim = () => { liga(-1); $('toca').textContent = 'De novo'; $('toca').onclick = () => vai(0); msg('av2', papel < 0 ? 'Agora escolha um papel e fale a sua parte em voz alta.' : 'Cena completa! Troque de papel e faça de novo.', 'ok'); };
  const vai = i => { if (i >= B.length) return fim(); liga(i); const f = p.falas[i]; msg('av2', '');
    if (f[1] == papel) { calar(); $('toca').textContent = 'Já falei'; $('toca').onclick = () => vai(i + 1); msg('av2', 'Sua vez! Leia a fala marcada em voz alta e toque em “Já falei”.', 'info'); }
    else { $('toca').textContent = 'Parar'; $('toca').onclick = () => { calar(); liga(-1); $('toca').textContent = 'Começar'; $('toca').onclick = () => vai(0); }; falar(f[2], { v: f[1], fim: () => setTimeout(() => vai(i + 1), 350) }); } };
  $('toca').onclick = () => vai(0); B.forEach((b, i) => b.onclick = () => falar(p.falas[i][2], { v: p.falas[i][1] }));
  $('pp').querySelectorAll('button').forEach(b => b.onclick = () => { calar(); papel = +b.dataset.p; $('pp').querySelectorAll('button').forEach(x => x.classList.toggle('on', x == b)); liga(-1); $('toca').textContent = 'Começar'; $('toca').onclick = () => vai(0); msg('av2', ''); });
  $('trad').onclick = () => { const h = el.classList.toggle('st'); $('trad').textContent = h ? 'Mostrar traduções' : 'Esconder traduções'; };
};
// ---------- 3. máquina do verbo to be: sujeito × forma × complemento
const SUJ = [['I', 'eu'], ['You', 'você'], ['He', 'ele'], ['She', 'ela'], ['It', 'ele/ela (coisa, bicho)'], ['We', 'nós'], ['You', 'vocês'], ['They', 'eles/elas']];
const VB = ['am', 'are', 'is', 'is', 'is', 'are', 'are', 'are'], CT = ["I'm", "You're", "He's", "She's", "It's", "We're", "You're", "They're"];
const plural = i => i > 4;
EN.maquina = function (el, p) {
  // comps: [singular, plural (ou null se igual), tradução, só: índices de sujeitos permitidos (opcional)]
  let s = 0, c = 0, f = 0, k = 0; const F = p.formas || [0, 1, 2], FN = ['afirmar', 'negar', 'perguntar'];
  el.innerHTML = AV + '<div class="rot">1. Quem?</div><div class="chips" id="cs"></div><div class="rot">2. O quê?</div><div class="chips" id="cc"></div>' + (F.length > 1 ? '<div class="rot">3. Afirmar, negar ou perguntar?</div><div class="chips" id="cf"></div>' : '') + '<div class="fr" id="fr"></div><div class="row">' + bt('ov', SOM + ' Ouvir', 'or') + (p.curta ? bt('ct', 'Forma curta') : '') + '</div><div id="nt"></div>';
  const chips = (id, l, v, cb) => { if (!$(id)) return; $(id).innerHTML = l.map(([t, x]) => `<button type="button" data-v="${x}"${x == v ? ' class="on"' : ''}>${t}</button>`).join(''); $(id).querySelectorAll('button').forEach(b => b.onclick = () => { cb(+b.dataset.v); des(); }); };
  let txt = '';
  function des() {
    const C = p.comps.map((x, i) => [x, i]).filter(([x]) => !x[3] || x[3].includes(s)); if (!C.some(([x, i]) => i == c)) c = C[0][1];
    chips('cs', SUJ.map((x, i) => [`${x[0]}${i == 1 ? ' <small>(1)</small>' : i == 6 ? ' <small>(+)</small>' : ''}`, i]), s, v => s = v); chips('cc', C.map(([x, i]) => [plural(s) && x[1] ? x[1] : x[0], i]), c, v => c = v); chips('cf', F.map(i => [FN[i], i]), f, v => f = v);
    const S = SUJ[s][0], v = VB[s], o = plural(s) && p.comps[c][1] ? p.comps[c][1] : p.comps[c][0], sp = (t, k) => `<span class="${k}">${t}</span>`; let h, nota;
    if (f == 2) { h = sp(v[0].toUpperCase() + v.slice(1), 'v') + ' ' + sp(s ? S.toLowerCase() : 'I', 's') + ' ' + sp(o, 'o') + '?'; nota = 'Na pergunta, o verbo pula para a frente do sujeito.' + (k ? ' Não existe forma curta aqui.' : ''); }
    else if (f == 1) { h = k ? (s == 0 ? sp("I'm", 's') + ' ' + sp('not', 'n') : sp(S, 's') + ' ' + sp(v + "n't", 'n')) : sp(S, 's') + ' ' + sp(v, 'v') + ' ' + sp('not', 'n'); h += ' ' + sp(o, 'o') + '.'; nota = 'A negação é só pôr <b>not</b> depois do verbo.' + (k && s == 0 ? ' Com I, a forma curta é <b>I\'m not</b>: “amn\'t” não se usa no inglês padrão.' : ''); }
    else { h = k ? sp(CT[s], 'v') : sp(S, 's') + ' ' + sp(v, 'v'); h += ' ' + sp(o, 'o') + '.'; nota = `Com <b>${S}</b>${s == 1 || s == 6 ? ' (um ou vários)' : ''}, o verbo é <b>${v}</b>.`; }
    $('fr').innerHTML = h + `<em>${SUJ[s][1]} · ${p.comps[c][2]}</em>`; txt = $('fr').textContent.replace($('fr').querySelector('em').textContent, ''); $('nt').innerHTML = `<div class="nota">${nota}</div>`;
    if ($('ct')) $('ct').textContent = k ? 'Forma inteira' : 'Forma curta';
  }
  $('ov').onclick = () => falar(txt); if ($('ct')) $('ct').onclick = () => { k = 1 - k; des(); }; des();
};
// ---------- série de perguntas com OK: base de lacuna, monta, ditado, classifica
function serie(el, n, montar, conferir, cab = '') {
  let i = 0, ac = 0, feito = false, ord = [...Array(n).keys()];
  el.innerHTML = AV + cab + `<div class="placar" id="plc"></div><div id="cp"></div><div class="row" style="margin-top:10px">${bt('okk', 'OK', 'or')}${bt('prx', 'Próxima')}</div><div id="rm"></div>`;
  const mostra = () => { feito = false; msg('rm', ''); $('plc').textContent = `Frase ${i + 1} de ${n} · acertos: ${ac}`; $('okk').disabled = false; $('prx').disabled = true; montar(ord[i], $('cp')); };
  $('okk').onclick = () => { if (feito) return; const r = conferir(ord[i]); if (!r) return; feito = true; if (r.ok) ac++; $('okk').disabled = true; $('prx').disabled = false; $('plc').textContent = `Frase ${i + 1} de ${n} · acertos: ${ac}`; $('prx').textContent = i + 1 < n ? 'Próxima' : 'Recomeçar'; msg('rm', (r.ok ? 'Certo! ' : 'Ainda não. ') + r.exp, r.ok ? 'ok' : 'bad'); };
  $('prx').onclick = () => { if (++i >= n) { i = 0; ac = 0; $('prx').textContent = 'Próxima'; ord = shuffle(ord); } mostra(); };
  mostra(); return { feito: () => feito };
}
const opcoes = (id, l, livre) => { document.querySelectorAll(`#${id} button`).forEach(b => b.onclick = () => { if (livre()) return; document.querySelectorAll(`#${id} button`).forEach(x => x.classList.toggle('on', x == b)); }); };
const escolhido = id => { const b = document.querySelector(`#${id} button.on`); return b ? +b.dataset.k : -1; };
const pinta = (id, r, sel) => document.querySelectorAll(`#${id} button`).forEach((b, k) => { if (k == r) b.classList.add('okk'); else if (k == sel) b.classList.add('bad'); });
// ---------- 4. lacuna: qs [[frase com ___, opções, certa, explicação]]
EN.lacuna = function (el, p) {
  let S; S = serie(el, p.qs.length, (i, c) => { const q = p.qs[i]; c.innerHTML = `<div class="dq">${q[0].replace('___', '<span class="k">____</span>')}</div><div class="chips" id="ol">${q[1].map((t, k) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`; opcoes('ol', q[1], () => S && S.feito()); },
    i => { const q = p.qs[i], s = escolhido('ol'); if (s < 0) { msg('rm', 'Escolha uma opção e toque em OK.', 'info'); return null; } pinta('ol', q[2], s); if (/___/.test(q[0]) && !p.mudo) falar(q[0].replace(/<[^>]+>/g, '').replace('___', q[1][q[2]])); return { ok: s == q[2], exp: q[3] }; });
};
// ---------- 5. montar a frase tocando nas palavras: frases [[inglês, tradução, palavras a mais?]]
const fichas = (area, en, extra, trava) => {
  const P = shuffle(en.replace(/[.?!]$/, '').split(' ').concat(extra || [])), pf = (en.match(/[.?!]$/) || [''])[0], U = [];
  area.innerHTML = `<div class="trilho" id="tr"></div><div class="chips" id="fx">${P.map((w, k) => `<button type="button" data-k="${k}">${esc(w)}</button>`).join('')}</div>`;
  const des = () => { $('tr').innerHTML = (U.length ? U.map(k => `<button type="button" class="fc" data-u="${k}">${esc(P[k])}</button>`).join('') : '<span class="muted">Toque nas palavras, em ordem</span>') + (pf ? `<b>${pf}</b>` : ''); document.querySelectorAll('#fx button').forEach((b, k) => b.style.visibility = U.includes(k) ? 'hidden' : ''); document.querySelectorAll('#tr [data-u]').forEach(b => b.onclick = () => { if (trava()) return; U.splice(U.indexOf(+b.dataset.u), 1); des(); }); };
  document.querySelectorAll('#fx button').forEach(b => b.onclick = () => { if (trava()) return; U.push(+b.dataset.k); des(); }); des();
  return () => U.map(k => P[k]).join(' ');
};
EN.monta = function (el, p) {
  let S, ler; S = serie(el, p.frases.length, (i, c) => { const f = p.frases[i]; c.innerHTML = `<div class="dq">${f[1]}</div><div id="ar"></div>`; ler = fichas($('ar'), f[0], f[2], () => S && S.feito()); },
    i => { const f = p.frases[i], x = ler(); if (!x) { msg('rm', 'Monte a frase e toque em OK.', 'info'); return null; } falar(f[0]); return { ok: limpa(x) == limpa(f[0]) || (f[3] || []).some(a => limpa(a) == limpa(x)), exp: `<b>${esc(f[0])}</b>` }; });
};
// ---------- 6. ditado: frases [[inglês, tradução]]
EN.ditado = function (el, p) {
  serie(el, p.frases.length, (i, c) => { c.innerHTML = `<div class="row">${bt('o1', SOM + ' Ouvir', 'or')}${bt('o2', 'Devagar')}</div><input class="n tx" id="dt" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escreva o que ouviu">`; $('o1').onclick = () => falar(p.frases[i][0]); $('o2').onclick = () => falar(p.frases[i][0], { r: .5 }); $('dt').onkeydown = e => { if (e.key == 'Enter') $('okk').click(); }; },
    i => { const f = p.frases[i], x = $('dt').value; if (!x.trim()) { msg('rm', 'Ouça, escreva e toque em OK.', 'info'); return null; } const ok = igual(x, [f[0]]); $('dt').disabled = true; const A = abre(x).split(' '); return { ok, exp: `<b>${f[0].split(' ').map(w => abre(w).split(' ').every(z => A.includes(z)) ? esc(w) : `<u>${esc(w)}</u>`).join(' ')}</b> (${esc(f[1])})` + (ok ? '' : ' Sublinhado: o que faltou ou saiu diferente.') }; });
};
// ---------- 7. pares: pares [[a, b]] (toca em um de cada lado)
EN.pares = function (el, p) {
  let A, B, a, er, ok;
  const novo = () => { const P = shuffle(p.pares).slice(0, p.n || 6); A = shuffle(P.map((x, i) => [x[0], i])); B = shuffle(P.map((x, i) => [x[1], i])); a = null; er = 0; ok = 0; el.innerHTML = AV + `<div class="par"><div id="pa">${A.map(([t, i]) => `<button type="button" class="alt" data-i="${i}">${t}</button>`).join('')}</div><div id="pb">${B.map(([t, i]) => `<button type="button" class="alt" data-i="${i}">${t}</button>`).join('')}</div></div><div id="pm"></div><div class="row">${bt('nv', 'Novas cartas')}</div>`;
    $('nv').onclick = novo; msg('pm', 'Toque numa carta da esquerda e no par dela à direita.', 'info');
    $('pa').querySelectorAll('button').forEach(b => b.onclick = () => { if (b.disabled) return; a = b; $('pa').querySelectorAll('button').forEach(x => x.classList.toggle('sel', x == b)); if (p.fala != 0) falar(b.textContent); });
    $('pb').querySelectorAll('button').forEach(b => b.onclick = () => { if (!a) { msg('pm', 'Comece pela coluna da esquerda.', 'info'); return; } if (a.dataset.i == b.dataset.i) { [a, b].forEach(x => { x.disabled = true; x.classList.remove('sel'); x.classList.add('certo'); }); ok++; msg('pm', ok == A.length ? `Todos os pares! Tentativas erradas: ${er}.` : 'Certo!', 'ok'); a = null; } else { er++; msg('pm', 'Esse não é o par. Tente outro.', 'bad'); } }); };
  novo();
};
// ---------- 8. gavetas: cats [nomes], itens [[texto, gaveta, explicação]]
EN.gavetas = function (el, p) {
  let S; S = serie(el, p.itens.length, (i, c) => { c.innerHTML = `<div class="ficha">${p.itens[i][0]}</div><div class="muted">${p.perg || 'Em qual gaveta vai?'}</div><div class="chips" id="ol">${p.cats.map((t, k) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`; opcoes('ol', p.cats, () => S && S.feito()); },
    i => { const q = p.itens[i], s = escolhido('ol'); if (s < 0) { msg('rm', 'Escolha e toque em OK.', 'info'); return null; } pinta('ol', q[1], s); return { ok: s == q[1], exp: q[2] }; });
};
// ---------- 9. cartas: itens [[emoji, inglês, tradução]]
EN.cartas = function (el, p) {
  el.innerHTML = AV + '<div class="muted">Toque para ouvir. Toque de novo para ver a tradução.</div><div class="cts">' + p.itens.map(([e, t, r], i) => `<button type="button" class="ct" data-i="${i}"><span class="em">${e}</span><b>${esc(t)}</b><em style="visibility:hidden">${esc(r)}</em></button>`).join('') + '</div>';
  el.querySelectorAll('.ct').forEach((b, i) => b.onclick = () => { const on = b.classList.contains('on'); b.classList.add('on'); if (on) { const m = b.querySelector('em'); m.style.visibility = m.style.visibility ? '' : 'hidden'; } falar(p.itens[i][1]); });
};
// ---------- 10. falar no microfone: frases [[inglês, tradução]]
EN.fala = function (el, p) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let i = 0, rec = null;
  el.innerHTML = AV + `<div class="ficha" id="ff"></div><div class="row">${bt('ov', SOM + ' Ouvir')}${bt('mic', 'Falar agora', 'or')}${bt('px', 'Próxima')}</div><div id="fm"></div><p class="muted">${SR ? 'O navegador pede licença para usar o microfone e transforma a sua fala em texto. A DidatiClick não grava nem guarda nada.' : 'Este navegador não reconhece fala. Ouça, repita em voz alta e compare de ouvido (no Chrome do Android, o celular confere por você).'}</p>`;
  const des = () => { $('ff').innerHTML = `${esc(p.frases[i][0])}<em>${esc(p.frases[i][1])}</em>`; msg('fm', ''); };
  $('ov').onclick = () => falar(p.frases[i][0]); $('px').onclick = () => { if (rec) try { rec.abort(); } catch (e) { } i = (i + 1) % p.frases.length; des(); };
  if (!SR) $('mic').disabled = true;
  $('mic').onclick = () => { calar(); const f = p.frases[i]; rec = new SR(); rec.lang = 'en-US'; rec.maxAlternatives = 5; rec.onresult = e => { const l = [...e.results[0]].map(x => x.transcript), ok = igual(f[0], l); const A = abre(l[0]).split(' '), W = f[0].split(' '); msg('fm', ok ? 'Entendi tudo! Pronúncia clara.' : `Entendi: “${esc(l[0])}”. Capriche em: <b>${W.filter(w => !abre(w).split(' ').every(z => A.includes(z))).map(esc).join(', ') || 'ritmo da frase'}</b>.`, ok ? 'ok' : 'bad'); }; rec.onerror = e => msg('fm', e.error == 'not-allowed' ? 'Sem licença para o microfone. Libere nas configurações do navegador.' : 'Não ouvi nada. Chegue mais perto e tente de novo.', 'info'); msg('fm', 'Ouvindo… fale a frase.', 'info'); try { rec.start(); } catch (e) { } };
  des();
};
// ---------- 11. forma curta: a letra cai e vira apóstrofo. itens [[palavra 1, palavra 2, letras que caem, curta, como soa]]
EN.junta = function (el, p) {
  let i = 0, k = 0, tm; el.innerHTML = AV + `<div class="chips" id="ji">${p.itens.map((x, n) => `<button type="button" data-n="${n}">${x[0]} ${x[1]}</button>`).join('')}</div><div class="fig" style="min-height:120px" id="jf"></div><div class="row">${bt('jj', 'Juntar', 'or')}${bt('ov', SOM + ' Ouvir')}</div><div id="jm"></div>`;
  const des = () => { const [a, b, c, d] = p.itens[i], W = 33, ini = b.indexOf(c), L = [...a].map((x, n) => [x, n, 0]); let g = ''; const n = a.length + b.length + 1, x0 = 180 - n * W / 2; const junto = p.itens[i][5] ? 0 : 1; [...a].forEach((x, q) => g += TT(x0 + W * (q + .5) + k * W * .5, 74, x, '#2457D6')); [...b].forEach((x, q) => { const cai = q >= ini && q < ini + c.length, des = k * W * .5 + (q > ini ? 0 : 0); const X = x0 + W * (a.length + 1 + q + .5) - k * W * (.5 + (q >= ini + c.length ? c.length - .55 : 0)); g += cai ? TT(X, 74 + k * 60, x, '#DC2626', 1 - k) : TT(X - (0), 74, x, '#0E2354'); }); if (k > .6) g += TT(x0 + W * (a.length + 1 + ini + .28) - W * .5, 74, '’', '#F7821F', (k - .6) / .4); $('jf').innerHTML = `<svg viewBox="0 0 360 120" width="360">${g}</svg>`; $('ji').querySelectorAll('button').forEach((x, n) => x.classList.toggle('on', n == i)); };
  const TT = (x, y, s, c, o = 1) => `<text x="${x}" y="${y}" font-size="38" font-weight="700" font-family="Poppins,sans-serif" text-anchor="middle" fill="${c}" opacity="${o}">${s}</text>`;
  const anima = () => { clearInterval(tm); tm = setInterval(() => { k = Math.min(1, k + .05); des(); if (k >= 1) { clearInterval(tm); msg('jm', `<b>${p.itens[i][3]}</b> soa como “${p.itens[i][4]}”.`, 'info'); falar(p.itens[i][3]); } }, 30); };
  $('jj').onclick = () => { if (k >= 1) { k = 0; msg('jm', ''); $('jj').textContent = 'Juntar'; des(); } else { $('jj').textContent = 'Separar'; anima(); } };
  $('ov').onclick = () => falar(k >= 1 ? p.itens[i][3] : p.itens[i][0] + ' ' + p.itens[i][1]);
  $('ji').querySelectorAll('button').forEach(b => b.onclick = () => { clearInterval(tm); i = +b.dataset.n; k = 0; $('jj').textContent = 'Juntar'; msg('jm', ''); des(); }); des();
};
// ---------- 12. inversão: a frase vira pergunta. frases [[sujeito, verbo, resto, tradução, resposta curta sim, resposta curta não]]
EN.vira = function (el, p) {
  let i = 0, k = 0, alvo = 0, tm; el.innerHTML = AV + `<div class="fig" id="vf"></div><div class="row">${bt('vv', 'Virar pergunta', 'or')}${bt('ov', SOM + ' Ouvir')}${bt('px', 'Outra frase')}</div><div id="vm"></div>`;
  const cap = s => s[0].toUpperCase() + s.slice(1), min = s => /^(I|[A-Z][a-z]+)$/.test(s) && !/^(He|She|It|We|They|You|The|My|Your)$/.test(s.split(' ')[0]) ? s : s[0].toLowerCase() + s.slice(1);
  const des = () => { const [s, v, r] = p.frases[i], w = t => t.length * 9.6 + 22, ws = w(s), wv = w(v), wr = w(r) + 6, tot = ws + wv + wr + 12, e = Math.min(1, 350 / tot), x0 = (360 / e - tot) / 2, h = Math.sin(k * Math.PI) * 26; const cx = (x, y, W, t, c) => `<rect x="${x}" y="${y}" width="${W}" height="36" rx="9" fill="${c}"/><text x="${x + W / 2}" y="${y + 24}" text-anchor="middle" font-size="16" font-weight="700" font-family="Poppins,sans-serif" fill="#fff">${t}</text>`; const q = k > .5; $('vf').innerHTML = `<svg viewBox="0 0 360 120" width="360"><g transform="translate(0 ${60 - 60 * e}) scale(${e})">` + cx(x0 + k * (wv + 6), 42 + h, ws, q ? min(s) : s, '#2457D6') + cx(x0 + (1 - k) * (ws + 6), 42 - h, wv, q ? cap(v) : v, '#F7821F') + cx(x0 + ws + wv + 12, 42, wr, r + (q ? '?' : '.'), '#0E2354') + '</g></svg>'; };
  const txt = () => { const [s, v, r] = p.frases[i]; return k > .5 ? `${cap(v)} ${min(s)} ${r}?` : `${s} ${v} ${r}.`; };
  const fim = () => { const f = p.frases[i]; msg('vm', k > .5 ? `Respostas curtas: <b>${f[4]}</b> ou <b>${f[5]}</b>` : f[3], 'info'); $('vv').textContent = k > .5 ? 'Voltar à afirmação' : 'Virar pergunta'; };
  $('vv').onclick = () => { alvo = 1 - alvo; clearInterval(tm); tm = setInterval(() => { k += alvo > k ? .06 : -.06; if (Math.abs(alvo - k) < .07) { k = alvo; clearInterval(tm); des(); fim(); falar(txt()); } else des(); }, 25); };
  $('ov').onclick = () => falar(txt()); $('px').onclick = () => { clearInterval(tm); i = (i + 1) % p.frases.length; k = alvo = 0; des(); fim(); }; des(); fim();
};
// ---------- 13. linha do tempo: pts [[ano, título, texto]]
EN.tempo = function (el, p) {
  let i = 0; el.innerHTML = AV + '<div class="fig" id="lt"></div><div id="lx"></div><div class="row">' + bt('an', 'Antes') + bt('dp', 'Depois', 'or') + '</div>'; const n = p.pts.length, X = k => 24 + k * 312 / (n - 1);
  const des = () => { $('lt').innerHTML = `<svg viewBox="0 0 360 74" width="360"><line x1="16" y1="34" x2="344" y2="34" stroke="#0E2354" stroke-width="3"/>${p.pts.map((q, k) => `<g data-k="${k}" style="cursor:pointer"><rect x="${X(k) - 18}" y="6" width="36" height="66" fill="transparent"/><circle cx="${X(k)}" cy="34" r="${k == i ? 11 : 7}" fill="${k == i ? '#F7821F' : '#fff'}" stroke="#0E2354" stroke-width="2"/><text x="${X(k)}" y="66" text-anchor="middle" font-size="11" font-weight="${k == i ? 700 : 500}" font-family="Poppins,sans-serif" fill="#0E2354">${q[0]}</text></g>`).join('')}</svg>`; $('lt').querySelectorAll('g').forEach(g => g.onclick = () => { i = +g.dataset.k; des(); }); $('lx').innerHTML = `<div class="nota"><b>${p.pts[i][1]}</b><br>${p.pts[i][2]}</div>`; $('an').disabled = !i; $('dp').disabled = i == n - 1; };
  $('an').onclick = () => { i--; des(); }; $('dp').onclick = () => { i++; des(); }; des();
};
// ---------- 14. quem é? (jogo de perguntas com to be)
const GENTE = [['Emma', 1, 'student', 'Brazil', 'happy', 'tall'], ['Olivia', 1, 'doctor', 'Japan', 'tired', 'short'], ['Zoe', 1, 'singer', 'Brazil', 'tired', 'tall'], ['Mia', 1, 'student', 'Japan', 'happy', 'short'], ['Ruby', 1, 'doctor', 'Brazil', 'happy', 'short'], ['Ivy', 1, 'singer', 'Japan', 'tired', 'tall'],
  ['Jack', 0, 'student', 'Canada', 'happy', 'short'], ['Noah', 0, 'doctor', 'Brazil', 'tired', 'tall'], ['Leo', 0, 'singer', 'Canada', 'tired', 'short'], ['Ben', 0, 'student', 'Brazil', 'happy', 'tall'], ['Max', 0, 'doctor', 'Canada', 'happy', 'tall'], ['Tom', 0, 'singer', 'Brazil', 'tired', 'short']];
EN.quem = function (el) {
  let G, alvo, fora, n;
  const novo = () => { const f = rnd(0, 1); G = GENTE.filter(g => g[1] == f); alvo = pick(G); fora = new Set(); n = 0; const pr = f ? 'she' : 'he', PG = [...new Set(G.map(g => g[2]))].map(x => [`Is ${pr} a ${x}?`, 2, x]).concat([...new Set(G.map(g => g[3]))].map(x => [`Is ${pr} from ${x}?`, 3, x]), [['happy', 4], ['tired', 4], ['tall', 5], ['short', 5]].map(([x, c]) => [`Is ${pr} ${x}?`, c, x]));
    el.innerHTML = AV + `<div class="nota">Pensei em alguém. ${f ? '<b>She</b> is a mystery!' : '<b>He</b> is a mystery!'} Pergunte até sobrar uma pessoa.</div><div class="gt" id="gt"></div><div class="rot">Pergunte:</div><div class="chips" id="pg">${PG.map((x, k) => `<button type="button" data-k="${k}">${x[0]}</button>`).join('')}</div><div id="qm"></div><div class="row">${bt('nv', 'Outra pessoa')}</div>`;
    const des = () => { $('gt').innerHTML = G.map((g, k) => `<button type="button" class="ct${fora.has(k) ? ' foi' : ''}" data-k="${k}"><b>${g[0]}</b><span>a ${g[2]}</span><span>from ${g[3]}</span><span>${g[4]}, ${g[5]}</span></button>`).join(''); $('gt').querySelectorAll('button').forEach(b => b.onclick = () => { const g = G[+b.dataset.k]; const ok = g == alvo; msg('qm', ok ? `<b>Yes, ${pr} is ${g[0]}!</b> Você usou ${n} pergunta${n == 1 ? '' : 's'}.` : `<b>No, ${pr} isn't ${g[0]}.</b> Pergunte mais.`, ok ? 'ok' : 'bad'); falar(ok ? `Yes! It's ${g[0]}!` : `No, ${pr} isn't ${g[0]}.`); if (!ok) { fora.add(+b.dataset.k); des(); } }); };
    $('pg').querySelectorAll('button').forEach(b => b.onclick = () => { const q = PG[+b.dataset.k], s = alvo[q[1]] == q[2]; if (!b.disabled) n++; b.disabled = true; G.forEach((g, k) => { if ((g[q[1]] == q[2]) != s) fora.add(k); }); const r = s ? `Yes, ${pr} is.` : `No, ${pr} isn't.`; des(); msg('qm', `${q[0]} <b>${r}</b> Quem não combina saiu do jogo.`, 'info'); falar(q[0], { fim: () => falar(r, { v: 1 }) }); });
    $('nv').onclick = novo; des(); };
  novo();
};
// ---------- 15. apresente-se: monta o texto e lê em voz alta
EN.ficha = function (el, p) {
  const C = [['nm', 'Seu primeiro nome', 'Duda'], ['id', 'Sua idade', '13'], ['ci', 'Sua cidade', 'Rio'], ['am', 'Nome de um amigo ou amiga', 'Samuel']];
  el.innerHTML = AV + C.map(([i, r, v]) => `<label class="cx">${r}<input class="n tx" id="${i}" maxlength="24" autocomplete="off" value="${v}"></label>`).join('') + '<div class="rot">Hoje você está:</div><div class="chips" id="hu"></div><div class="rot">Quem é seu amigo ou amiga?</div><div class="chips" id="ge"></div><div class="txto" id="tx"></div><div class="row">' + bt('ov', SOM + ' Ouvir a minha apresentação', 'or') + '</div><p class="muted">O que você escreve fica só neste aparelho e some ao fechar a página.</p>';
  let h = 0, g = 0, t = ''; const HU = ['happy', 'tired', 'hungry', 'excited'];
  const an = n => /^(8|11|18|8\d)$/.test(n) ? 'an' : 'a';
  const des = () => { $('hu').innerHTML = HU.map((x, k) => `<button type="button" data-k="${k}"${k == h ? ' class="on"' : ''}>${x}</button>`).join(''); $('ge').innerHTML = ['he', 'she'].map((x, k) => `<button type="button" data-k="${k}"${k == g ? ' class="on"' : ''}>${x}</button>`).join(''); $('hu').querySelectorAll('button').forEach(b => b.onclick = () => { h = +b.dataset.k; des(); }); $('ge').querySelectorAll('button').forEach(b => b.onclick = () => { g = +b.dataset.k; des(); });
    const v = i => $(i).value.trim() || '…', P = g ? ['She', 'her'] : ['He', 'his']; const F = [`Hi! I'm ${v('nm')}.`, `I'm ${v('id')} years old.`, `I'm from ${v('ci')}, in Brazil.`, `I'm a student.`, `Today I'm ${HU[h]}.`, `This is my friend. ${P[0]}'s ${v('am')}.`, `We're good friends. Nice to meet you!`]; t = F.join(' '); $('tx').innerHTML = F.map(x => esc(x).replace(/\b(I'm|He's|She's|We're|is)\b/g, '<b>$1</b>')).join(' '); };
  C.forEach(([i]) => $(i).oninput = des); $('ov').onclick = () => falar(t); des();
};
// ---------- 16. leitura: toque na palavra para ver a tradução. pars [texto], glos {palavra: tradução}, qs como em lacuna
EN.leitura = function (el, p) {
  el.innerHTML = AV + `<div class="txto" id="lp">${p.pars.map(t => '<p>' + t.split(' ').map(w => { const k = limpa(w); return p.glos[k] ? `<span class="gl" data-g="${esc(k)}">${w}</span>` : w; }).join(' ') + '</p>').join('')}</div><div id="gm"></div><div class="row">${bt('ov', SOM + ' Ouvir o texto', 'or')}${bt('pr', 'Parar')}</div><div class="rot">Entendeu? Responda:</div><div id="lq"></div>`;
  $('lp').querySelectorAll('.gl').forEach(s => s.onclick = () => { msg('gm', `<b>${s.dataset.g}</b>: ${p.glos[s.dataset.g]}`, 'info'); falar(s.dataset.g); });
  $('ov').onclick = () => { const L = p.pars.join(' ').replace(/<[^>]+>/g, '').match(/[^.!?]+[.!?]+/g); const v = i => { if (i < L.length) falar(L[i].trim(), { fim: () => v(i + 1) }); }; v(0); }; $('pr').onclick = calar; const av = $('avv'); EN.lacuna($('lq'), { qs: p.qs, mudo: 1 }); $('lq').querySelector('#avv').remove();
};
// ---------- 17. soletrar: nomes [[palavra, tradução]]; o aluno ouve as letras e escreve a palavra. Também soletra o que ele digitar
EN.soletra = function (el, p) {
  const letras = s => limpa(s).replace(/[^a-z]/g, '').toUpperCase().split('').join(', ');
  const cx = document.createElement('div'), cy = document.createElement('div'); el.innerHTML = '<div class="rot">1. Ouça as letras e descubra a palavra</div>'; el.append(cx); const h = document.createElement('div'); h.className = 'rot'; h.textContent = '2. Agora soletre o seu nome'; el.append(h, cy);
  serie(cx, p.nomes.length, (i, c) => { c.innerHTML = `<div class="row">${bt('o1', SOM + ' Ouvir as letras', 'or')}${bt('o2', 'Devagar')}</div><input class="n tx" id="dt" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Que palavra é?">`; $('o1').onclick = () => falar(letras(p.nomes[i][0]), { r: .8 }); $('o2').onclick = () => falar(letras(p.nomes[i][0]), { r: .45 }); $('dt').onkeydown = e => { if (e.key == 'Enter') $('okk').click(); }; },
    i => { const f = p.nomes[i], x = $('dt').value; if (!x.trim()) { msg('rm', 'Ouça, escreva e toque em OK.', 'info'); return null; } $('dt').disabled = true; return { ok: limpa(x).replace(/ /g, '') == limpa(f[0]).replace(/ /g, ''), exp: `<b>${esc(f[0])}</b> (${esc(f[1])}): ${letras(f[0]).replace(/, /g, '-')}` }; });
  cy.innerHTML = `<input class="n tx" id="sn" maxlength="24" autocomplete="off" placeholder="Seu nome, sem acentos"><div class="row">${bt('so', SOM + ' Soletrar', 'or')}</div><div id="sm"></div>`;
  $('so').onclick = () => { const l = letras($('sn').value.normalize('NFD').replace(/[\u0300-\u036f]/g, '')); if (!l) { msg('sm', 'Escreva o seu nome.', 'info'); return; } msg('sm', `<b>${l.replace(/, /g, '-')}</b>`, 'info'); falar(l, { r: .7 }); };
};
// ---------- 18. treino de ouvido: pares [[palavra a, palavra b, tradução a, tradução b]]; toca uma das duas e o aluno diz qual foi
EN.ouvido = function (el, p) {
  let S; const R = p.pares.map(() => rnd(0, 1));
  S = serie(el, p.pares.length, (i, c) => { const q = p.pares[i]; c.innerHTML = `<div class="row">${bt('o1', SOM + ' Ouvir', 'or')}${bt('o2', 'Devagar')}</div><div class="muted">Qual das duas você ouviu?</div><div class="chips" id="ol">${[0, 1].map(k => `<button type="button" data-k="${k}">${q[k]}</button>`).join('')}</div>`; opcoes('ol', q, () => S && S.feito()); $('o1').onclick = () => falar(q[R[i]]); $('o2').onclick = () => falar(q[R[i]], { r: .5 }); },
    i => { const q = p.pares[i], s = escolhido('ol'); if (s < 0) { msg('rm', 'Ouça, escolha e toque em OK.', 'info'); return null; } const r = R[i]; pinta('ol', r, s); R[i] = rnd(0, 1); falar(q[0] + ', ' + q[1], { r: .75 }); return { ok: s == r, exp: `Era <b>${q[r]}</b> (${q[r + 2]}). Compare: ${q[0]}, ${q[2]}; ${q[1]}, ${q[3]}.` }; });
};
// ---------- 19. escrever a resposta: itens [[pergunta, resposta ou [respostas], explicação]]
EN.escreve = function (el, p) {
  serie(el, p.itens.length, (i, c) => { c.innerHTML = `<div class="ficha">${p.itens[i][0]}</div><input class="n tx" id="dt" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${p.ph || 'Escreva em inglês'}">`; $('dt').onkeydown = e => { if (e.key == 'Enter') $('okk').click(); }; },
    i => { const f = p.itens[i], x = $('dt').value, a = [].concat(f[1]); if (!x.trim()) { msg('rm', 'Escreva a resposta e toque em OK.', 'info'); return null; } $('dt').disabled = true; if (!p.mudo) falar(a[0]); return { ok: igual(x, a, p.estrito), exp: `<b>${esc(a[0])}</b>. ${f[2]}` }; });
};
// ---------- 20. números por extenso, em inglês
const UN = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), DZ = ',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
const ext = n => n < 20 ? UN[n] : n < 100 ? DZ[Math.floor(n / 10)] + (n % 10 ? '-' + UN[n % 10] : '') : n < 1000 ? UN[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + ext(n % 100) : '') : n < 1e6 ? ext(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? (n % 1000 < 100 ? ' and ' : ' ') + ext(n % 1000) : '') : ext(Math.floor(n / 1e6)) + ' million' + (n % 1e6 ? ' ' + ext(n % 1e6) : '');
const extAno = a => a >= 2000 && a < 2010 ? ext(a).replace('-', ' ') : ext(Math.floor(a / 100)) + ' ' + (a % 100 == 0 ? 'hundred' : a % 100 < 10 ? 'oh ' + ext(a % 100) : ext(a % 100));
// numero: ouve e digita em algarismos. modo: 'n' (min a max), 'preco' (dólares), 'fone' (7 dígitos), 'ano'. lista: valores fixos (opcional)
EN.numero = function (el, p) {
  const N = p.n || 10, sorte = k => p.modo == 'preco' ? rnd(1, p.max || 60) + pick([.25, .5, .75, .99, .95, .1]) : p.modo == 'fone' ? '555-01' + rnd(10, 99) : p.modo == 'ano' ? rnd(p.min || 1500, p.max || 2030) : p.lista ? p.lista[k % p.lista.length] : rnd(p.min || 0, p.max || 100);
  const diz = v => p.modo == 'preco' ? ext(Math.floor(v)) + ' ' + ext(Math.round(v * 100) % 100) : p.modo == 'fone' ? [...v.replace('-', ' ')].map(c => c == ' ' ? ',' : UN[+c]).join(' ').replace(/ ,/g, ',') : p.modo == 'ano' ? extAno(v) : ext(v);
  const mostra = v => p.modo == 'preco' ? '$' + v.toFixed(2) : p.modo == 'n' && v >= 1000 ? v.toLocaleString('en-US') : String(v); let V = [...Array(N).keys()].map(sorte);
  serie(el, N, (i, c) => { c.innerHTML = `<div class="row">${bt('o1', SOM + ' Ouvir', 'or')}${bt('o2', 'Devagar')}</div><input class="n tx" id="dt" inputmode="decimal" autocomplete="off" placeholder="${p.modo == 'preco' ? 'Preço, como 12.50' : p.modo == 'fone' ? 'Telefone: 7 algarismos' : 'Em algarismos'}">`; $('o1').onclick = () => falar(diz(V[i])); $('o2').onclick = () => falar(diz(V[i]), { r: .5 }); $('dt').onkeydown = e => { if (e.key == 'Enter') $('okk').click(); }; },
    i => { const x = $('dt').value.trim(), v = V[i]; if (!x) { msg('rm', 'Ouça, escreva e toque em OK.', 'info'); return null; } $('dt').disabled = true; const so = s => String(s).replace(/\D/g, ''); const ok = p.modo == 'preco' ? Math.abs(parseFloat(x.replace(/[^\d.,]/g, '').replace(',', '.')) - v) < .001 : so(x) == so(v); const r = { ok, exp: `<b>${mostra(v)}</b>: ${diz(v)}.` }; V[i] = p.lista ? V[i] : sorte(i); return r; });
};
// ---------- 21. relógio: parte 1, gire e ouça a hora; parte 2, leia a hora e acerte os ponteiros
const horaTxt = t => { const h = Math.floor(t / 60) % 12, m = t % 60, H = k => UN[((k + 11) % 12) + 1]; return m == 0 ? H(h) + " o'clock" : m == 15 ? 'quarter past ' + H(h) : m == 30 ? 'half past ' + H(h) : m == 45 ? 'quarter to ' + H(h + 1) : m < 30 ? ext(m) + ' past ' + H(h) : ext(60 - m) + ' to ' + H(h + 1); };
EN.relogio = function (el) {
  let t = 195, alvo = null, feito = false; const dig = t => `${(Math.floor(t / 60) + 11) % 12 + 1}:${String(t % 60).padStart(2, '0')}`;
  el.innerHTML = AV + `<div class="fr" id="rf" style="min-height:0"></div><div class="fig" id="rl"></div><input type="range" id="rg" style="width:100%" min="0" max="715" step="5" value="195" aria-label="Hora"><div class="row">${bt('ov', SOM + ' Ouvir', 'or')}${bt('ts', 'Me dê uma hora')}</div><div class="row">${bt('okk', 'OK', 'or')}</div><div id="rm"></div>`;
  const pont = (a, r, w, c) => { const g = a * Math.PI / 180; return `<line x1="100" y1="100" x2="${100 + r * Math.sin(g)}" y2="${100 - r * Math.cos(g)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
  const des = () => { $('rl').innerHTML = `<svg viewBox="0 0 200 200" width="230"><path d="M100 100 V12 A88 88 0 0 1 100 188 z" fill="#EEF3FF"/><path d="M100 100 V188 A88 88 0 0 1 100 12 z" fill="#FFF1E4"/><circle cx="100" cy="100" r="88" fill="none" stroke="#0E2354" stroke-width="5"/>${[...Array(12).keys()].map(k => `<text x="${100 + 72 * Math.sin((k + 1) * Math.PI / 6)}" y="${106 - 72 * Math.cos((k + 1) * Math.PI / 6)}" text-anchor="middle" font-size="16" font-weight="700" font-family="Poppins,sans-serif" fill="#0E2354">${k + 1}</text>`).join('')}<text x="140" y="104" text-anchor="middle" font-size="12" font-family="Poppins,sans-serif" font-weight="600" fill="#2457D6">past</text><text x="60" y="104" text-anchor="middle" font-size="12" font-family="Poppins,sans-serif" font-weight="600" fill="#F7821F">to</text>${pont(t / 2, 44, 8, '#0E2354')}${pont(t % 60 * 6, 64, 5, '#F7821F')}<circle cx="100" cy="100" r="6" fill="#0E2354"/></svg>`;
    $('rf').innerHTML = alvo == null ? `It's ${horaTxt(t)}.<em>${dig(t)}</em>` : `Ponha o relógio em:<br><span class="s">${horaTxt(alvo)}</span>`; $('okk').style.display = alvo == null ? 'none' : ''; $('ov').style.display = ''; };
  $('rg').oninput = () => { if (feito) return; t = +$('rg').value; des(); }; $('ov').onclick = () => falar("It's " + horaTxt(alvo == null ? t : alvo) + '.');
  $('ts').onclick = () => { feito = false; alvo = rnd(0, 143) * 5; msg('rm', ''); $('ts').textContent = 'Outra hora'; des(); };
  $('okk').onclick = () => { const ok = t == alvo; msg('rm', ok ? `Certo! <b>${horaTxt(alvo)}</b> é ${dig(alvo)}.` : `Você marcou ${dig(t)}, que é ${horaTxt(t)}. Tente de novo.`, ok ? 'ok' : 'bad'); if (ok) { feito = true; falar("It's " + horaTxt(alvo) + '.'); } };
  des();
};
// ---------- desafios laranjas: spec {tipo: 'opc'|'texto'|'monta', banco: [...], estrito}; o 1º item é a questão da apostila
EN.des = function (spec, res) {
  let ler, bolsa = []; window._resp = o => spec.tipo == 'opc' ? o.r : spec.tipo == 'texto' ? o.a[0] : o.en;
  D.ciclo({
    res, livros: [spec.banco[0]], sortear: () => { if (!bolsa.length) bolsa = shuffle(spec.banco.slice(1)); return bolsa.pop(); },
    montar(o) {
      window._cur = o; $('dq').innerHTML = o.q;
      if (spec.tipo == 'opc') { $('ar').innerHTML = `<div class="chips" id="op">${o.o.map((t, k) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`; opcoes('op', o.o, () => D.feito); }
      else if (spec.tipo == 'texto') $('ar').innerHTML = '<input class="n tx" id="rt" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escreva em inglês">';
      else ler = fichas($('ar'), o.en, o.x, () => D.feito);
      const e = $('rt'); if (e) e.onkeydown = k => { if (k.key == 'Enter') $('ok').click(); };
    },
    conferir(o) {
      let ok; if (spec.tipo == 'opc') { const s = escolhido('op'); if (s < 0) { msg('dm', 'Escolha uma resposta e toque em OK.', 'info'); return null; } pinta('op', o.r, s); ok = s == o.r; }
      else if (spec.tipo == 'texto') { const x = $('rt').value; if (!x.trim()) { msg('dm', 'Escreva a resposta e toque em OK.', 'info'); return null; } ok = igual(x, o.a, spec.estrito); $('rt').disabled = true; }
      else { const x = ler(); if (!x) { msg('dm', 'Monte a frase e toque em OK.', 'info'); return null; } ok = limpa(x) == limpa(o.en); }
      const c = spec.tipo == 'opc' ? '' : `<b>${esc(spec.tipo == 'texto' ? o.a[0] : o.en)}</b> `; if (spec.tipo != 'opc') falar(spec.tipo == 'texto' ? o.a[0] : o.en); return { ok, exp: c + o.e };
    }
  });
};
