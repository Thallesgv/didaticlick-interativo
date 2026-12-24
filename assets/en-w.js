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
const pinta = (id, r, sel) => document.querySelectorAll(`#${id} button`).forEach(b => { const k = +b.dataset.k; if (k == r) b.classList.add('okk'); else if (k == sel) b.classList.add('bad'); });
// ---------- 4. lacuna: qs [[frase com ___, opções, certa, explicação]]
EN.lacuna = function (el, p) {
  let S; S = serie(el, p.qs.length, (i, c) => { const q = p.qs[i]; c.innerHTML = `<div class="dq">${q[0].replace('___', '<span class="k">____</span>')}</div><div class="chips" id="ol">${(q[1].length > 2 ? shuffle(q[1].map((t, k) => [t, k])) : q[1].map((t, k) => [t, k])).map(([t, k]) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`; opcoes('ol', q[1], () => S && S.feito()); },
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
  let S; S = serie(el, p.itens.length, (i, c) => { c.innerHTML = `<div class="ficha">${p.itens[i][0]}</div>${p.ouvir ? `<div class="row">${bt('gv', SOM + ' Ouvir', 'or')}</div>` : ''}<div class="muted">${p.perg || 'Em qual gaveta vai?'}</div><div class="chips" id="ol">${p.cats.map((t, k) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`; if (p.ouvir) $('gv').onclick = () => falar(p.itens[i][0]); opcoes('ol', p.cats, () => S && S.feito()); },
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
// ---------- rosto desenhado: {pele, cor, tipo: straight|curly|bald, comp: short|long, oculos, barba, chapeu, roupa}
const PELES = { light: '#F3CFAE', 'light brown': '#D9A273', brown: '#A9703F', 'dark brown': '#6B4226' }, CABS = { black: '#1B1B1B', brown: '#5A3A22', blond: '#E3B95B', red: '#C8622A', gray: '#A9AEB8' }, ROUPAS = { red: '#D7263D', blue: '#2457D6', green: '#2E9E4F', yellow: '#F7D038', purple: '#7A3EB1', black: '#1B1B1B', white: '#FFFFFF' };
const rosto = (g, w) => {
  const S = '#0E2354', c = CABS[g.cor], p = PELES[g.pele]; let b = `<path d="M18 118 Q18 84 50 84 Q82 84 82 118 z" fill="${ROUPAS[g.roupa]}" stroke="${S}" stroke-width="2"/>`;
  if (g.tipo != 'bald' && g.comp == 'long') b += g.tipo == 'curly' ? [[22, 48], [20, 60], [22, 72], [27, 82], [78, 48], [80, 60], [78, 72], [73, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`).join('') : `<path d="M22 88 Q16 20 50 20 Q84 20 78 88 z" fill="${c}"/>`;
  b += `<rect x="43" y="70" width="14" height="18" fill="${p}"/><circle cx="50" cy="50" r="25" fill="${p}" stroke="${S}" stroke-width="2"/>`;
  if (g.barba) b += `<path d="M26 54 Q28 78 50 78 Q72 78 74 54 Q66 62 50 61 Q34 62 26 54 z" fill="${c || '#5A3A22'}"/>`;
  if (g.tipo == 'curly') b += [[28, 38], [33, 30], [41, 25], [50, 23], [59, 25], [67, 30], [72, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`).join(''); else if (g.tipo != 'bald') b += `<path d="M25 46 Q26 20 50 20 Q74 20 75 46 Q62 30 25 46 z" fill="${c}"/>`;
  b += `<circle cx="41" cy="50" r="2.500" fill="${S}"/><circle cx="59" cy="50" r="2.500" fill="${S}"/><path d="M42 ${g.barba ? 66 : 62} Q50 ${g.barba ? 71 : 69} 58 ${g.barba ? 66 : 62}" fill="none" stroke="${g.barba ? '#fff' : S}" stroke-width="2.500" stroke-linecap="round"/>`;
  if (g.oculos) b += `<g fill="none" stroke="${S}" stroke-width="2.500"><circle cx="40" cy="50" r="8"/><circle cx="60" cy="50" r="8"/><path d="M48 50 h4"/></g>`;
  if (g.chapeu) b += `<path d="M20 32 H80 M31 32 V14 Q50 8 69 14 V32 z" fill="#F78D33" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 0 100 120" width="${w}" aria-hidden="true">${b}</svg>`;
};
// ---------- quem é? pela aparência
const CARAS = [['Emma', 1, 'light', 'red', 'curly', 'long', 1, 0, 0, 'green'], ['Olivia', 1, 'dark brown', 'black', 'curly', 'short', 0, 0, 0, 'yellow'], ['Zoe', 1, 'brown', 'black', 'straight', 'long', 0, 0, 1, 'red'], ['Mia', 1, 'light brown', 'gray', 'straight', 'short', 1, 0, 0, 'blue'], ['Ruby', 1, 'light', 'brown', 'straight', 'long', 1, 0, 0, 'purple'], ['Ivy', 1, 'dark brown', 'black', 'curly', 'long', 0, 0, 1, 'blue'],
  ['Jack', 0, 'light', 'red', 'straight', 'short', 0, 1, 0, 'blue'], ['Noah', 0, 'dark brown', 'black', 'curly', 'short', 1, 0, 0, 'green'], ['Leo', 0, 'light brown', 'black', 'bald', '', 0, 1, 0, 'red'], ['Ben', 0, 'brown', 'gray', 'straight', 'short', 1, 1, 0, 'yellow'], ['Max', 0, 'light', 'brown', 'curly', 'long', 0, 0, 1, 'purple'], ['Tom', 0, 'dark brown', 'black', 'bald', '', 1, 0, 0, 'white']].map(([nome, f, pele, cor, tipo, comp, oculos, barba, chapeu, roupa]) => ({ nome, f, pele, cor, tipo, comp, oculos, barba, chapeu, roupa }));
EN.quem2 = function (el) {
  const novo = () => {
    const f = rnd(0, 1), G = CARAS.filter(g => g.f == f), alvo = pick(G), fora = new Set(), pr = f ? 'she' : 'he'; let n = 0;
    const PG = [[`Does ${pr} have long hair?`, g => g.comp == 'long', 'd'], [`Does ${pr} have curly hair?`, g => g.tipo == 'curly', 'd'], [`Does ${pr} wear glasses?`, g => g.oculos, 'd'], [`Is ${pr} wearing a hat?`, g => g.chapeu, 'b'], [`Does ${pr} have black hair?`, g => g.cor == 'black' && g.tipo != 'bald', 'd'], [`Does ${pr} have gray hair?`, g => g.cor == 'gray', 'd']].concat(f ? [[`Is ${pr} wearing blue?`, g => g.roupa == 'blue', 'b'], [`Does ${pr} have red hair?`, g => g.cor == 'red', 'd']] : [[`Is ${pr} bald?`, g => g.tipo == 'bald', 'b'], [`Does ${pr} have a beard?`, g => g.barba, 'd']]);
    el.innerHTML = AV + `<div class="nota">Pensei em alguém. ${f ? '<b>She</b>' : '<b>He</b>'} is a mystery! Pergunte até sobrar uma pessoa e toque nela.</div><div class="gt" id="gt"></div><div class="rot">Pergunte:</div><div class="chips" id="pg">${PG.map((x, k) => `<button type="button" data-k="${k}">${x[0]}</button>`).join('')}</div><div id="qm"></div><div class="row">${bt('nv', 'Outra pessoa')}</div>`;
    const des = () => { $('gt').innerHTML = G.map((g, k) => `<button type="button" class="ct${fora.has(k) ? ' foi' : ''}" data-k="${k}">${rosto(g, 74)}<b>${g.nome}</b></button>`).join(''); $('gt').querySelectorAll('button').forEach(b => b.onclick = () => { const g = G[+b.dataset.k], ok = g == alvo; msg('qm', ok ? `<b>Yes, it's ${g.nome}!</b> Você usou ${n} pergunta${n == 1 ? '' : 's'}.` : `<b>No, it isn't ${g.nome}.</b> Pergunte mais.`, ok ? 'ok' : 'bad'); falar(ok ? `Yes! It's ${g.nome}!` : `No, it isn't ${g.nome}.`); if (!ok) { fora.add(+b.dataset.k); des(); } }); };
    $('pg').querySelectorAll('button').forEach(b => b.onclick = () => { const q = PG[+b.dataset.k], s = !!q[1](alvo); if (!b.disabled) n++; b.disabled = true; G.forEach((g, k) => { if (!!q[1](g) != s) fora.add(k); }); const v = q[2] == 'd' ? (s ? 'does' : "doesn't") : (s ? 'is' : "isn't"), r = `${s ? 'Yes' : 'No'}, ${pr} ${v}.`; des(); msg('qm', `${q[0]} <b>${r}</b> Quem não combina saiu do jogo.`, 'info'); falar(q[0], { fim: () => falar(r, { v: 1 }) }); });
    $('nv').onclick = novo; des();
  };
  novo();
};
// ---------- crie um personagem: escolhe os traços, o desenho muda e o texto em inglês se escreve sozinho
EN.personagem = function (el) {
  const g = { pr: 'she', pele: 'brown', cor: 'black', tipo: 'curly', comp: 'long', extra: 'glasses', roupa: 'purple', jeito: 'brave', nome: 'Luna' };
  const C = [['pr', 'He ou she?', ['she', 'he']], ['pele', 'Pele', Object.keys(PELES)], ['tipo', 'Cabelo', ['straight', 'curly', 'bald']], ['comp', 'Comprimento', ['short', 'long']], ['cor', 'Cor do cabelo', Object.keys(CABS)], ['extra', 'Mais alguma coisa', ['nothing', 'glasses', 'hat', 'beard']], ['roupa', 'Camiseta', Object.keys(ROUPAS)], ['jeito', 'Jeito de ser', ['brave', 'shy', 'funny', 'kind', 'honest']]]; let t = '';
  el.innerHTML = AV + `<div class="fig" id="pf"></div><div class="fr" style="min-height:0;font-size:17px;text-align:left" id="pt"></div><div class="row">${bt('ov', SOM + ' Ouvir', 'or')}${bt('sr', 'Sortear')}</div><label class="cx">Nome<input class="n tx" id="nm" maxlength="16" autocomplete="off" value="Luna"></label>${C.map(([k, r, l]) => `<div class="rot">${r}</div><div class="chips" id="c_${k}">${l.map(x => `<button type="button" data-v="${x}">${x}</button>`).join('')}</div>`).join('')}`;
  const des = () => { const S = g.pr == 'she' ? 'She' : 'He', H = g.pr == 'she' ? 'Her' : 'His', art = /^[aeiouh]/.test(g.jeito) && g.jeito != 'happy' ? 'an' : 'a';
    t = `This is ${g.nome || '…'}. ${S} has ${g.pele} skin. ` + (g.tipo == 'bald' ? `${S} is bald.` : `${H} hair is ${g.comp}, ${g.tipo} and ${g.cor}.`) + (g.extra == 'nothing' ? '' : g.extra == 'glasses' ? ` ${S} wears glasses.` : g.extra == 'hat' ? ` ${S} is wearing an orange hat.` : ` ${S} has a beard.`) + ` ${S} is wearing a ${g.roupa} T-shirt. ${g.nome || S} is ${art} ${g.jeito} person!`;
    $('pf').innerHTML = rosto({ ...g, oculos: g.extra == 'glasses', chapeu: g.extra == 'hat', barba: g.extra == 'beard' }, 170); $('pt').textContent = t; C.forEach(([k]) => document.querySelectorAll(`#c_${k} button`).forEach(b => b.classList.toggle('on', b.dataset.v == g[k]))); };
  C.forEach(([k]) => document.querySelectorAll(`#c_${k} button`).forEach(b => b.onclick = () => { g[k] = b.dataset.v; des(); }));
  $('nm').oninput = () => { g.nome = $('nm').value.trim(); des(); }; $('ov').onclick = () => falar(t); $('sr').onclick = () => { C.forEach(([k, , l]) => { g[k] = pick(l); }); des(); }; des();
};
// ---------- onde está? a bola em volta da caixa: explorar e depois adivinhar
const POS = [['in', 'dentro da', 95, 92], ['on', 'em cima da', 95, 50], ['under', 'debaixo da', 95, 150], ['next to', 'ao lado da', 165, 110], ['behind', 'atrás da', 118, 62], ['in front of', 'na frente da', 95, 122], ['above', 'acima da', 95, 16], ['near', 'perto da', 215, 122]];
EN.onde = function (el) {
  let k = 1, jogo = false, trava = false, pt = 0, n = 0;
  const cena = () => { const [p, , x, y] = POS[k], S = '#0E2354', bola = (o = 1) => `<g opacity="${o}"><circle cx="${x}" cy="${y}" r="15" fill="#F7821E" stroke="${S}" stroke-width="2.500"/><path d="M${x - 15} ${y} H${x + 15} M${x} ${y - 15} V${y + 15}" stroke="${S}" stroke-width="1.500"/></g>`;
    const mesa = p == 'under', dy = mesa ? -28 : 0, cx = `<g transform="translate(0 ${dy})"><path d="M60 68 L75 54 H130 L130 116 L116 130 M116 68 L130 54" fill="#E3B27A" stroke="${S}" stroke-width="2.500" stroke-linejoin="round"/><rect x="60" y="68" width="56" height="62" fill="#D79A55" stroke="${S}" stroke-width="2.500"/>${p == 'in' ? '<rect x="68" y="76" width="40" height="34" fill="#7A4A20"/>' : ''}</g>${mesa ? `<path d="M60 104 V168 M116 104 V168 M130 92 V154" stroke="${S}" stroke-width="4"/>` : ''}`;
    return `<svg viewBox="0 0 270 175" width="100%" style="max-width:340px" role="img" aria-label="bola e caixa"><path d="M10 ${mesa ? 168 : 134} H260" stroke="#C9D2E3" stroke-width="3"/>${p == 'behind' ? bola() + cx : cx + bola()}</svg>`; };
  const frase = i => `The ball is ${POS[i][0]} the box.`;
  el.innerHTML = AV + `<div class="fig" id="of"></div><div class="fr" id="ot" style="min-height:0"></div><div class="chips" id="oc">${POS.map((p, i) => `<button type="button" data-k="${i}">${p[0]}</button>`).join('')}</div><div id="om"></div><div class="row">${bt('oj', 'Agora adivinhe', 'or')}</div>`;
  const des = () => { $('of').innerHTML = cena(); $('ot').innerHTML = jogo ? 'Where is the ball?' : `The ball is <span class="k">${POS[k][0]}</span> the box.`; if (!jogo) msg('om', `A bola está <b>${POS[k][1]} caixa</b>.`, 'info'); };
  const sorteia = () => { let j; do j = rnd(0, POS.length - 1); while (j == k); k = j; trava = false; $('om').innerHTML = ''; $('oj').textContent = 'Outra'; document.querySelectorAll('#oc button').forEach(b => b.classList.remove('okk', 'bad', 'on')); des(); };
  $('oc').querySelectorAll('button').forEach(b => b.onclick = () => { const i = +b.dataset.k; if (!jogo) { k = i; des(); falar(frase(k)); return; } if (trava) return; trava = true; n++; const ok = i == k; if (ok) pt++; pinta('oc', k, i); msg('om', `<b>${ok ? 'Yes!' : 'No.'}</b> ${frase(k)} <small>${pt} de ${n}</small>`, ok ? 'ok' : 'bad'); falar(frase(k)); });
  $('oj').onclick = () => { jogo = true; sorteia(); }; des();
};
// ---------- siga o caminho: cidade em quadras, três ordens
const LUGS = { '0,0': ['🏥', 'hospital'], '2,0': ['🏫', 'school'], '4,0': ['🏟️', 'stadium'], '1,1': ['🏦', 'bank'], '3,1': ['🍞', 'bakery'], '0,2': ['🌳', 'park'], '2,2': ['⛲', 'fountain'], '4,2': ['🎬', 'movie theater'], '1,3': ['📚', 'library'], '3,3': ['🛒', 'supermarket'], '0,4': ['🚓', 'police station'], '4,4': ['🚉', 'train station'] };
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]], NUM = ['', 'one block', 'two blocks', 'three blocks', 'four blocks'];
EN.rota = function (el) {
  let ini, alvo, txt, s, feito, casa = 0;
  const gera = () => { for (; ;) { let x = 2, y = 4, d = 0, T = []; const pernas = Math.min(2 + (casa > 2), 3); for (let i = 0; i < pernas; i++) { if (i) { const v = pick([-1, 1]); d = (d + v + 4) % 4; T.push(v > 0 ? 'Turn right.' : 'Turn left.'); } const m = rnd(1, 3), X = x + DIRS[d][0] * m, Y = y + DIRS[d][1] * m; if (X < 0 || Y < 0 || X > 4 || Y > 4) { T = null; break; } x = X; y = Y; T.push(`Go straight for ${NUM[m]}.`); } if (T && LUGS[x + ',' + y]) return [x + ',' + y, T]; } };
  const P = v => 34 + v * 58, map = () => { let b = '<rect width="300" height="300" rx="12" fill="#DDE6D5"/>'; for (let i = 0; i < 5; i++) b += `<path d="M${P(i)} 8 V292 M8 ${P(i)} H292" stroke="#fff" stroke-width="16"/>`; for (const k in LUGS) { const [x, y] = k.split(',').map(Number); b += `<circle cx="${P(x)}" cy="${P(y)}" r="17" fill="#fff" stroke="#C9D2E3" stroke-width="1.500"/><text x="${P(x)}" y="${P(y) + 7}" font-size="19" text-anchor="middle">${LUGS[k][0]}</text>`; }
    b += s.r.length > 1 ? `<path d="M${s.r.map(([x, y]) => P(x) + ' ' + P(y)).join(' L')}" fill="none" stroke="#F7821E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>` : ''; b += `<g transform="translate(${P(s.x)} ${P(s.y)}) rotate(${s.d * 90})"><circle r="13" fill="#2457D6" stroke="#fff" stroke-width="2.500"/><path d="M0 -8 L6 6 L0 2 L-6 6 z" fill="#fff"/></g>`; $('rm').innerHTML = `<svg viewBox="0 0 300 300" width="100%" style="max-width:340px">${b}</svg>`; };
  const zera = () => { s = { x: 2, y: 4, d: 0, r: [[2, 4]] }; $('rr').innerHTML = ''; map(); }, nova = () => { [alvo, txt] = gera(); feito = false; $('rt').innerHTML = txt.join(' '); zera(); };
  el.innerHTML = AV + `<div class="nota">Você é a seta azul e olha para o alto do mapa. Siga as ordens. Direita e esquerda são <b>as da seta</b>.</div><div class="fr" id="rt" style="min-height:0;font-size:18px"></div><div class="row">${bt('ro', SOM + ' Ouvir', 'or')}${bt('rn', 'Outro caminho')}</div><div class="fig" id="rm"></div><div class="row">${bt('rl', '↰ Turn left')}${bt('rs', '↑ Go straight')}${bt('rd', '↱ Turn right')}</div><div class="row">${bt('rc', 'Cheguei! OK', 'or')}${bt('rz', 'Voltar ao início')}</div><div id="rr"></div>`;
  const vira = v => { s.d = (s.d + v + 4) % 4; map(); }; $('rl').onclick = () => { vira(-1); falar('Turn left.'); }; $('rd').onclick = () => { vira(1); falar('Turn right.'); };
  $('rs').onclick = () => { const X = s.x + DIRS[s.d][0], Y = s.y + DIRS[s.d][1]; if (X < 0 || Y < 0 || X > 4 || Y > 4) { msg('rr', '<b>Dead end!</b> A rua acaba aqui.', 'bad'); return; } s.x = X; s.y = Y; s.r.push([X, Y]); map(); falar('Go straight.'); };
  $('rc').onclick = () => { const a = s.x + ',' + s.y, L = LUGS[a], ok = a == alvo; if (ok && !feito) { casa++; feito = true; } msg('rr', ok ? `<b>You're at the ${L[1]}!</b> Caminho certo.` : L ? `Você está em: <b>${L[1]}</b>. Não era aqui. Volte ao início e releia.` : 'Não há nada nesta esquina. Volte ao início e releia.', ok ? 'ok' : 'bad'); falar(ok ? `You're at the ${L[1]}!` : 'Sorry, try again.'); };
  $('rz').onclick = zera; $('rn').onclick = nova; $('ro').onclick = () => falar(txt.join(' ')); nova();
};
// ---------- metrô: escolha saída e chegada; o caminho se escreve em inglês
const LIN = { Blue: ['#2457D6', ['Airport', 'Hill Park', 'Central', 'Museum', 'Beach'], [[30, 50], [85, 50], [150, 115], [205, 170], [270, 170]]], Red: ['#D7263D', ['Stadium', 'Market', 'Central', 'University', 'Zoo'], [[30, 170], [90, 170], [150, 115], [210, 50], [270, 50]]], Green: ['#2E9E4F', ['Hill Park', 'Harbor', 'Market'], [[85, 50], [50, 110], [90, 170]]] };
EN.metro = function (el) {
  const EST = [...new Set(Object.values(LIN).flatMap(l => l[1]))].sort(), XY = {}; for (const l in LIN) LIN[l][1].forEach((e, i) => { XY[e] = LIN[l][2][i]; }); let de = 'Airport', ate = 'Zoo', t = '';
  const acha = () => { let F = [[de, null, []]], v = new Set(); while (F.length) { F.sort((a, b) => a[2].length - b[2].length); const [e, lin, c] = F.shift(); if (e == ate) return c; const ch = e + '|' + lin; if (v.has(ch)) continue; v.add(ch); for (const l in LIN) { if (lin && l != lin && c.length && c[c.length - 1][0] != lin) continue; const i = LIN[l][1].indexOf(e); if (i < 0) continue; [i - 1, i + 1].forEach(j => { const p = LIN[l][1][j]; if (p) F.push([p, l, [...c, [l, e, p]]]); }); } } return []; };
  const des = () => { const c = de == ate ? [] : acha(), T = []; let i = 0; while (i < c.length) { let j = i; while (j < c.length && c[j][0] == c[i][0]) j++; const n = j - i, f = c[j - 1][2]; T.push(`${i ? 'Change to' : 'Take'} the ${c[i][0]} Line${i ? '. Go' : ' for'} ${n} stop${n > 1 ? 's' : ''}${j < c.length ? ` and get off at ${f}` : ''}.`); i = j; } t = c.length ? T.join(' ') + ` You're at ${ate} Station!` : "You're already there!";
    let b = ''; for (const l in LIN) b += `<path d="M${LIN[l][2].map(p => p.join(' ')).join(' L')}" fill="none" stroke="${LIN[l][0]}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`; c.forEach(([, a, z]) => { b += `<path d="M${XY[a].join(' ')} L${XY[z].join(' ')}" stroke="#fff" stroke-width="2.500" stroke-dasharray="5 5"/>`; }); EST.forEach(e => { const [x, y] = XY[e], on = e == de || e == ate; b += `<circle cx="${x}" cy="${y}" r="${on ? 9 : 6}" fill="${on ? '#F7821E' : '#fff'}" stroke="#0E2354" stroke-width="2.500"/><text x="${x + (e == 'Central' ? 14 : e == 'Harbor' ? -11 : 0)}" y="${e == 'Central' || e == 'Harbor' ? y + 4 : y > 150 ? y + 23 : y - 14}" font-size="11.500" font-weight="700" text-anchor="${e == 'Central' ? 'start' : e == 'Harbor' ? 'end' : 'middle'}" fill="#0E2354">${e}</text>`; }); $('mm').innerHTML = `<svg viewBox="-8 20 318 185" width="100%">${b}</svg>`; $('mt').textContent = t; ['de', 'at'].forEach(k => document.querySelectorAll(`#m${k} button`).forEach(x => x.classList.toggle('on', x.dataset.e == (k == 'de' ? de : ate)))); };
  const chips = id => `<div class="chips" id="${id}">${EST.map(e => `<button type="button" data-e="${e}">${e}</button>`).join('')}</div>`;
  el.innerHTML = AV + `<div class="fig" id="mm"></div><div class="fr" id="mt" style="min-height:0;font-size:17px;text-align:left"></div><div class="row">${bt('mo', SOM + ' Ouvir', 'or')}${bt('ms', 'Sortear')}</div><div class="rot">From (de):</div>${chips('mde')}<div class="rot">To (para):</div>${chips('mat')}`;
  $('mde').querySelectorAll('button').forEach(b => b.onclick = () => { de = b.dataset.e; des(); }); $('mat').querySelectorAll('button').forEach(b => b.onclick = () => { ate = b.dataset.e; des(); }); $('mo').onclick = () => falar(t); $('ms').onclick = () => { de = pick(EST); do ate = pick(EST); while (ate == de); des(); }; des();
};
// ---------- máquina do presente: pessoa × verbo × tipo de frase
const PV = [['play', 'soccer', 'plays'], ['watch', 'TV', 'watches'], ['study', 'English', 'studies'], ['go', 'to school', 'goes'], ['have', 'breakfast', 'has'], ['do', 'the dishes', 'does'], ['wash', 'the car', 'washes'], ['work', 'here', 'works'], ['fly', 'a kite', 'flies'], ['live', 'in Recife', 'lives']], PS = [['I', 0], ['You', 0], ['He', 1], ['She', 1], ['My dog', 1], ['We', 0], ['They', 0], ['Ana and Leo', 0]];
const PQ = s => (s == 'My dog' ? 'my dog' : ['I', 'Ana and Leo'].includes(s) ? s : s.toLowerCase());
EN.presente = function (el) {
  let s = 3, v = 1, m = 0, t = '';
  const TS = ['Afirmar', 'Negar', 'Perguntar'], des = () => { const [S, z] = PS[s], [b, c, w] = PV[v]; let h, n;
    if (m == 0) { t = `${S} ${z ? w : b} ${c}.`; h = `${S} ${z ? w.replace(/(ies|es|s)$/, '<span class="k">$1</span>') : b} ${c}.`; n = !z ? 'Fora de he, she e it, o verbo fica <b>puro</b>.' : b == 'have' ? 'Have vira <b>has</b>.' : /ies$/.test(w) ? 'Consoante + y: troca por <b>ies</b>.' : /[^aeiou]es$/.test(w) && !/ves$/.test(w) || /oes$/.test(w) ? 'Fim que chia, ou em o: <b>es</b>.' : 'He, she, it: o verbo ganha <b>s</b>.'; }
    else if (m == 1) { t = `${S} ${z ? "doesn't" : "don't"} ${b} ${c}.`; h = `${S} <span class="k">${z ? "doesn't" : "don't"}</span> ${b} ${c}.`; n = z ? 'O s passou para <b>doesn’t</b>, e o verbo voltou a ser puro.' : '<b>Don’t</b> e o verbo puro.'; }
    else { t = `${z ? 'Does' : 'Do'} ${PQ(S)} ${b} ${c}?`; h = `<span class="k">${z ? 'Does' : 'Do'}</span> ${PQ(S)} ${b} ${c}?`; n = z ? 'O s está em <b>does</b>. O verbo fica puro.' : '<b>Do</b> abre a pergunta.'; }
    $('pf').innerHTML = h; msg('pm', n, 'info'); [['ps', s], ['pv', v], ['pt', m]].forEach(([k, x]) => document.querySelectorAll(`#${k} button`).forEach((b, i) => b.classList.toggle('on', i == x))); };
  const ch = (id, l) => `<div class="chips" id="${id}">${l.map(x => `<button type="button">${x}</button>`).join('')}</div>`;
  el.innerHTML = AV + `<div class="fr" id="pf"></div><div id="pm"></div><div class="row">${bt('po', SOM + ' Ouvir', 'or')}${bt('pr', 'Sortear')}</div><div class="rot">Tipo de frase</div>${ch('pt', TS)}<div class="rot">Quem</div>${ch('ps', PS.map(x => x[0]))}<div class="rot">O quê</div>${ch('pv', PV.map(x => x[0] + ' ' + x[1]))}`;
  [['ps', i => { s = i; }], ['pv', i => { v = i; }], ['pt', i => { m = i; }]].forEach(([k, f]) => document.querySelectorAll(`#${k} button`).forEach((b, i) => b.onclick = () => { f(i); des(); }));
  $('po').onclick = () => falar(t); $('pr').onclick = () => { s = rnd(0, PS.length - 1); v = rnd(0, PV.length - 1); m = rnd(0, 2); des(); }; des();
};
// ---------- o meu dia: escolha as atividades e as horas; o texto sai na primeira ou na terceira pessoa
const ROT = [['⏰', 'get up', 'gets up', 390], ['🥖', 'have breakfast', 'has breakfast', 405], ['🚌', 'go to school', 'goes to school', 420], ['🍛', 'have lunch', 'has lunch', 750], ['📚', 'do my homework', 'does @ homework', 870], ['⚽', 'play soccer', 'plays soccer', 960], ['🚿', 'take a shower', 'takes a shower', 1080], ['🍽️', 'have dinner', 'has dinner', 1170], ['📱', 'watch videos', 'watches videos', 1230], ['🛏️', 'go to bed', 'goes to bed', 1320]];
const hora12 = m => { m = (m + 1440) % 1440; const h = Math.floor(m / 60), k = m % 60; return `${h % 12 || 12}${k ? ':' + String(k).padStart(2, '0') : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`; };
EN.dia = function (el) {
  const H = ROT.map(r => r[3]), on = ROT.map((r, i) => ![1, 6, 8].includes(i)); let p = 'I', t = '';
  el.innerHTML = AV + `<div class="chips" id="dp">${['I', 'She', 'He'].map(x => `<button type="button" data-p="${x}">${x}</button>`).join('')}</div><div class="fr" id="dt" style="min-height:0;font-size:17px;text-align:left"></div><div class="row">${bt('do', SOM + ' Ouvir', 'or')}</div><div class="rot">Toque na atividade para pôr ou tirar; use − e + para a hora.</div>${ROT.map((r, i) => `<div style="display:flex;gap:6px;align-items:center;margin:6px 0"><button type="button" class="alt" id="a${i}" style="flex:1;text-align:left;padding:8px 10px">${r[0]} ${r[1]}</button><button type="button" class="alt" id="m${i}" aria-label="mais cedo" style="padding:8px 13px">−</button><b id="h${i}" style="min-width:86px;text-align:center"></b><button type="button" class="alt" id="p${i}" aria-label="mais tarde" style="padding:8px 13px">+</button></div>`).join('')}`;
  const des = () => { const L = ROT.map((r, i) => i).filter(i => on[i]).sort((a, b) => H[a] - H[b]), G = []; L.forEach((i, k) => { const v = p == 'I' ? ROT[i][1] : ROT[i][2].replace('@', p == 'She' ? 'her' : 'his'), h = `at ${hora12(H[i])}`; G.push(k == 0 ? `${p} ${v} ${h}.` : k == L.length - 1 ? `Finally, ${p == 'I' ? p : p.toLowerCase()} ${v} ${h}.` : k == 1 ? `Then ${p == 'I' ? p : p.toLowerCase()} ${v} ${h}.` : `${p} ${v} ${h}.`); });
    t = G.join(' ').replace(/\.m\.\./g, '.m.') || 'What a lazy day!'; $('dt').textContent = t; ROT.forEach((r, i) => { $('h' + i).textContent = hora12(H[i]); $('a' + i).classList.toggle('on', on[i]); $('a' + i).style.opacity = on[i] ? 1 : .45; }); document.querySelectorAll('#dp button').forEach(b => b.classList.toggle('on', b.dataset.p == p)); };
  ROT.forEach((r, i) => { $('a' + i).onclick = () => { on[i] = !on[i]; des(); }; $('m' + i).onclick = () => { H[i] = Math.max(0, H[i] - 15); des(); }; $('p' + i).onclick = () => { H[i] = Math.min(1425, H[i] + 15); des(); }; });
  document.querySelectorAll('#dp button').forEach(b => b.onclick = () => { p = b.dataset.p; des(); }); $('do').onclick = () => falar(t.replace(/a\.m\./g, 'AM').replace(/p\.m\./g, 'PM')); des();
};
// ---------- régua da frequência: escolha o hábito, quem e quantos dias por semana; o advérbio entra no lugar certo
const VEZ = [['never', 'nunca'], ['rarely', 'raramente'], ['sometimes', 'às vezes'], ['sometimes', 'às vezes'], ['often', 'muitas vezes'], ['usually', 'geralmente'], ['usually', 'geralmente'], ['always', 'sempre']];
const HAB = [['🎮', 'play video games', 'plays video games'], ['📖', 'read before bed', 'reads before bed'], ['🏃', 'run in the park', 'runs in the park'], ['🎧', 'listen to music', 'listens to music'], ['🍳', 'cook dinner', 'cooks dinner'], ['⏰', 'late', 'late'], ['😴', 'tired at night', 'tired at night']];
EN.vezes = function (el) {
  let h = 0, q = 'I', n = 3, t = '';
  el.innerHTML = AV + `<div class="chips" id="vq">${['I', 'She', 'They'].map(x => `<button type="button" data-q="${x}">${x}</button>`).join('')}</div><div class="chips" id="vh">${HAB.map((x, i) => `<button type="button" data-h="${i}">${x[0]} ${i > 4 ? 'be ' : ''}${x[1]}</button>`).join('')}</div><div class="fr" id="vt"></div><div class="nota" id="vn"></div><label class="rot" for="vr">Quantos dias por semana?</label><input type="range" id="vr" min="0" max="7" value="3" style="width:100%"><div style="display:flex;justify-content:space-between;font-weight:700">${[0, 1, 2, 3, 4, 5, 6, 7].map(x => `<span>${x}</span>`).join('')}</div><div class="row">${bt('vo', SOM + ' Ouvir', 'or')}</div>`;
  const des = () => {
    const be = h > 4, a = VEZ[n][0], v = be ? { I: 'am', She: 'is', They: 'are' }[q] : HAB[h][q == 'She' ? 2 : 1], A = `<span style="color:#C2560C">${a}</span>`; t = be ? `${q} ${v} ${a} ${HAB[h][1]}.` : `${q} ${a} ${v}.`;
    $('vt').innerHTML = be ? `${q} <b>${v}</b> ${A} ${HAB[h][1]}.` : `${q} ${A} ${v}.`; $('vn').innerHTML = `<b>${a}</b>: ${VEZ[n][1]}. ${be ? 'Com am, is, are, o advérbio vem <b>depois</b>.' : 'Com os outros verbos, o advérbio vem <b>antes</b>.'}`;
    el.querySelectorAll('#vq button').forEach(b => b.classList.toggle('on', b.dataset.q == q)); el.querySelectorAll('#vh button').forEach(b => b.classList.toggle('on', b.dataset.h == h));
  };
  el.querySelectorAll('#vq button').forEach(b => b.onclick = () => { q = b.dataset.q; des(); }); el.querySelectorAll('#vh button').forEach(b => b.onclick = () => { h = +b.dataset.h; des(); }); $('vr').oninput = e => { n = +e.target.value; des(); }; $('vo').onclick = () => falar(t); des();
};
// ---------- a receita: mude o número de pessoas e as quantidades se refazem (em quartos)
const REC = [['flour', 'farinha', 6, 'cup'], ['milk', 'leite', 5, 'cup'], ['sugar', 'açúcar', 2, 'spoon'], ['salt', 'sal', 1, 'pinch'], ['butter', 'manteiga', 3, 'spoon'], ['eggs', 'ovos', 4, '']];
EN.receita = function (el) {
  let n = 4, L = []; const FR = ['', '¼', '½', '¾'], NF = ['', 'a quarter', 'half', 'three quarters'], NN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen'];
  el.innerHTML = AV + `<div class="fr" id="rq" style="min-height:0"></div><input type="range" id="rr" min="2" max="8" step="2" value="4" aria-label="pessoas" style="width:100%"><div style="display:flex;justify-content:space-between;font-weight:700">${[2, 4, 6, 8].map(x => `<span>${x}</span>`).join('')}</div><div id="rl" style="text-align:left;font-size:17px;line-height:1.9;margin:10px 0"></div><div class="row">${bt('ro', SOM + ' Ouvir', 'or')}</div>`;
  const des = () => {
    $('rq').innerHTML = `Pancakes for <b>${n}</b> people`;
    L = REC.map(([a, , q, u]) => {
      const t = q * n / 4, uni = { cup: 'cup', spoon: 'tablespoon', pinch: 'pinch' }[u]; let i, f;
      if (u == 'cup') { const w = t; i = Math.floor(w / 4); f = Math.round(w % 4 * 2) / 2; if (f % 1) f = Math.round(f); if (f == 4) { i++; f = 0; } } else if (u == 'pinch') { i = Math.max(1, Math.round(t)); f = 0; } else { i = Math.floor(t); f = (t % 1) * 4; }
      if (!u) return [`${i} ${i == 1 ? 'egg' : 'eggs'}`, `${NN[i]} ${i == 1 ? 'egg' : 'eggs'}`];
      const pl = i > 1 || (i == 1 && f) ? (u == 'pinch' ? 'es' : 's') : '', num = (i || '') + (i && f ? ' ' : '') + FR[f]; const fala = i && f ? `${NN[i]} and ${f == 2 ? 'a half' : f == 1 ? 'a quarter' : NF[f]} ${uni}s` : i ? `${i == 1 ? 'one' : NN[i]} ${uni}${pl}` : f == 2 ? `half a ${uni}` : `${NF[f]} of a ${uni}`;
      return [`${num} ${uni}${pl} <span style="color:#C2560C">of</span> ${a}`, `${fala} of ${a}`];
    });
    $('rl').innerHTML = L.map((x, k) => `<div>• <b>${x[0]}</b> <span style="color:#6B7280;font-size:14px">${REC[k][1]}</span></div>`).join('');
  };
  $('rr').oninput = e => { n = +e.target.value; des(); }; $('ro').onclick = () => falar(`Pancakes for ${n} people. ` + L.map(x => x[1]).join('. ') + '.'); des();
};
// ---------- o garçom: escolha do cardápio; o pedido se escreve e a conta se soma
const CARD = [['Soup of the day', 'sopa do dia', 5, 'the soup of the day'], ['Green salad', 'salada verde', 4, 'a green salad'], ['Grilled fish', 'peixe grelhado', 12, 'the grilled fish'], ['Cheeseburger and fries', 'hambúrguer com queijo e fritas', 9, 'the cheeseburger and fries'], ['Vegetable pasta', 'massa com legumes', 8, 'the vegetable pasta'], ['Orange juice', 'suco de laranja', 3, 'an orange juice'], ['Sparkling water', 'água com gás', 2, 'a sparkling water'], ['Apple pie', 'torta de maçã', 5, 'some apple pie'], ['Ice cream', 'sorvete', 4, 'some ice cream']];
EN.cardapio = function (el) {
  const on = new Set(); let t = '';
  el.innerHTML = AV + `<div class="nota"><b>Waiter:</b> Are you ready to order? <span style="color:#6B7280">(Já querem pedir?)</span></div>${CARD.map((x, i) => `<button type="button" class="alt" data-i="${i}" style="display:flex;justify-content:space-between;width:100%;text-align:left;margin:5px 0;padding:9px 12px"><span><b>${x[0]}</b> <small>${x[1]}</small></span><b>$${x[2]}</b></button>`).join('')}<div class="fr" id="gt" style="min-height:0;font-size:18px"></div><div class="nota" id="gc"></div><div class="row">${bt('go', SOM + ' Fazer o pedido', 'or')}</div>`;
  const B = [...el.querySelectorAll('[data-i]')];
  const des = () => { const L = [...on].sort((a, b) => a - b).map(i => CARD[i]); t = L.length ? `I'd like ${L.length > 1 ? L.slice(0, -1).map(x => x[3]).join(', ') + ' and ' + L[L.length - 1][3] : L[0][3]}, please.` : 'Just a minute, please.'; $('gt').textContent = t; const s = L.reduce((a, x) => a + x[2], 0); $('gc').innerHTML = `<b>The bill:</b> $${s}. ${s ? `Nos Estados Unidos, some uns 20% de gorjeta (<i>tip</i>): $${(s * 1.2).toFixed(2)}.` : 'Escolha no cardápio.'}`; B.forEach((b, i) => { b.classList.toggle('on', on.has(i)); b.style.outline = on.has(i) ? '3px solid #F78D33' : ''; }); };
  B.forEach((b, i) => b.onclick = () => { on.has(i) ? on.delete(i) : on.add(i); des(); }); $('go').onclick = () => falar(t); des();
};
// ---------- agora ou sempre: pessoa × verbo × tipo de frase × tempo; o verbo troca de roupa
const AGV = [['read', 'reading', 'reads', '📖'], ['cook', 'cooking', 'cooks', '🍳'], ['swim', 'swimming', 'swims', '🏊'], ['write', 'writing', 'writes', '✍️'], ['sleep', 'sleeping', 'sleeps', '😴'], ['dance', 'dancing', 'dances', '💃']];
EN.agora = function (el) {
  let q = 'She', v = 0, k = '+', a = 1, t = '';
  const G = (id, L) => `<div class="chips" id="${id}">${L.map(([d, x]) => `<button type="button" data-d="${d}">${x}</button>`).join('')}</div>`;
  el.innerHTML = AV + G('gq', ['I', 'You', 'She', 'They'].map(x => [x, x])) + G('gv', AGV.map((x, i) => [i, x[3] + ' ' + x[0]])) + G('gk', [['+', 'afirmar'], ['-', 'negar'], ['?', 'perguntar']]) + G('ga', [[1, 'now, agora'], [0, 'every day, todo dia']]) + `<div class="fr" id="gt"></div><div class="nota" id="gn"></div><div class="row">${bt('go', SOM + ' Ouvir', 'or')}</div>`;
  const des = () => {
    const [b, g, s] = AGV[v], s3 = q == 'She', be = { I: 'am', You: 'are', She: 'is', They: 'are' }[q], qq = q == 'I' ? 'I' : q.toLowerCase(), O = x => `<span style="color:#C2560C">${x}</span>`; let h;
    if (a) h = k == '?' ? `${O(be[0].toUpperCase() + be.slice(1))} ${qq} ${O(g)} now?` : `${q} ${O(be + (k == '-' ? ' not' : ''))} ${O(g)} now.`;
    else h = k == '?' ? `${O(s3 ? 'Does' : 'Do')} ${qq} ${b} every day?` : k == '-' ? `${q} ${O(s3 ? "doesn't" : "don't")} ${b} every day.` : `${q} ${s3 ? O(s) : b} every day.`;
    $('gt').innerHTML = h; t = $('gt').textContent; $('gn').innerHTML = a ? 'Agora: duas peças, <b>am, is, are</b> e o verbo com <b>-ing</b>.' + (k == '?' ? ' Na pergunta, a primeira pula para a frente.' : '') : k == '+' ? 'Sempre: o verbo sozinho' + (s3 ? ', com <b>s</b>.' : '.') : 'Sempre: o ajudante <b>do, does</b> e o verbo puro.';
    [['gq', q], ['gv', v], ['gk', k], ['ga', a]].forEach(([i, x]) => document.querySelectorAll('#' + i + ' button').forEach(b => b.classList.toggle('on', b.dataset.d == x)));
  };
  const L = (i, f) => document.querySelectorAll('#' + i + ' button').forEach(b => b.onclick = () => { f(b.dataset.d); des(); }); L('gq', x => q = x); L('gv', x => v = +x); L('gk', x => k = x); L('ga', x => a = +x); $('go').onclick = () => falar(t); des();
};
// ---------- a cena do parque: toque em alguém e descubra o que está fazendo; depois responda
const PARQ = [['The girl', 'She', 'is reading a book', 'está lendo um livro'], ['The boy', 'He', 'is flying a kite', 'está soltando pipa'], ['The woman', 'She', 'is running', 'está correndo'], ['The dog', 'It', 'is sleeping', 'está dormindo'], ['The man', 'He', 'is playing the guitar', 'está tocando violão'], ['The ducks', 'They', 'are swimming', 'estão nadando']];
EN.cena = function (el) {
  const N = '#0E2354', gente = (x, y, c, cab, cc, extra) => `<g transform="translate(${x} ${y})"><path d="M-9 34 Q-10 12 0 12 Q10 12 9 34z" fill="${c}" stroke="${N}"/><circle r="9" fill="${cab}" stroke="${N}"/><path d="M-9 -1Q-8 -11 0 -11Q8 -11 9 -1Q3 -6 -9 -1z" fill="${cc}"/><circle cx="-3" cy="1" r="1" fill="${N}"/><circle cx="3" cy="1" r="1" fill="${N}"/>${extra}</g>`, ob = (i, x, y, w, h, b) => `<g data-z="${i}" style="cursor:pointer"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>${b}</g>`;
  const svg = `<svg viewBox="0 0 340 250" style="width:100%;border-radius:12px;background:#DDF1FF" id="pz"><path d="M0 95Q90 75 180 95T340 90V250H0z" fill="#BFE5B4"/><ellipse cx="255" cy="215" rx="78" ry="28" fill="#8CC6F2"/><rect x="28" y="70" width="9" height="42" fill="#8A5A24"/><circle cx="32" cy="58" r="27" fill="#5FA958"/><circle cx="304" cy="30" r="15" fill="#FFD15C"/>`
    + ob(0, 8, 108, 60, 72, gente(38, 126, '#7A46B5', '#E9B48A', '#3A2417', `<path d="M-12 24L0 27L12 24V34L0 37L-12 34z" fill="#fff" stroke="${N}"/><path d="M0 27V37" stroke="${N}"/><path d="M-10 36h20l5 10h-30z" fill="#2457D6" stroke="${N}"/>`))
    + ob(1, 92, 10, 96, 118, `<path d="M122 92Q140 60 160 34" fill="none" stroke="${N}"/><path d="M160 14L176 32L160 50L144 32z" fill="#F78D33" stroke="${N}"/><path d="M160 50q-6 8 0 14t0 12" fill="none" stroke="#C2281D" stroke-width="2"/>` + gente(112, 88, '#2457D6', '#8D5B3A', '#1E120B', `<path d="M8 18L14 6" stroke="${N}" stroke-width="3"/><path d="M-5 34V46M5 34V46" stroke="${N}" stroke-width="3"/>`))
    + ob(2, 196, 76, 58, 80, gente(224, 96, '#C2281D', '#C98A5E', '#4A2C1A', `<path d="M8 18L18 24L22 16M-8 18L-17 26L-22 20" fill="none" stroke="${N}" stroke-width="3"/><path d="M4 34L14 40L10 50M-4 34L-10 44L-20 42" fill="none" stroke="${N}" stroke-width="3"/><path d="M-30 6h-10M-30 14h-14" stroke="#6B7280" stroke-width="2"/>`))
    + ob(3, 82, 176, 70, 46, `<path d="M92 210Q92 192 112 192H130Q142 192 142 210z" fill="#C98B4B" stroke="${N}"/><circle cx="96" cy="203" r="10" fill="#C98B4B" stroke="${N}"/><path d="M90 203q3 3 6 0" fill="none" stroke="${N}" stroke-width="1.5"/><path d="M99 194l8 -2l-2 10z" fill="#7A4A20"/><text x="98" y="188" font-size="11" font-weight="700" fill="${N}">z z Z</text>`)
    + ob(4, 272, 92, 62, 80, gente(302, 112, '#178A47', '#E9B48A', '#6B7280', `<ellipse cx="-4" cy="26" rx="9" ry="7" fill="#D9A25F" stroke="${N}"/><path d="M4 23L22 14" stroke="#8A5A24" stroke-width="4"/><path d="M-5 34V48M5 34V48" stroke="${N}" stroke-width="3"/><text x="-26" y="2" font-size="15" fill="#C2560C">♪</text>`))
    + ob(5, 206, 196, 96, 42, [[228, 214], [266, 222]].map(([x, y]) => `<path d="M${x - 14} ${y}Q${x} ${y + 14} ${x + 14} ${y - 3}L${x + 6} ${y - 2}Q${x - 4} ${y - 6} ${x - 14} ${y}z" fill="#fff" stroke="${N}"/><circle cx="${x + 11}" cy="${y - 9}" r="5.5" fill="#fff" stroke="${N}"/><path d="M${x + 16} ${y - 9}l6 2l-6 1z" fill="#F78D33"/>`).join('')) + '</svg>';
  const ver = () => {
    el.innerHTML = AV + svg + `<div class="fr" id="zt" style="font-size:20px;min-height:52px">What's happening?</div><div class="row">${bt('zj', 'Agora me pergunte', 'or')}</div>`;
    el.querySelectorAll('[data-z]').forEach(g => g.onclick = () => { const o = PARQ[g.dataset.z]; $('zt').innerHTML = `${o[0]} <b style="color:#C2560C">${o[2]}</b>.<div style="font-size:15px;color:#6B7280;font-weight:500">${o[3]}</div>`; falar(`${o[0]} ${o[2]}.`); }); $('zj').onclick = () => joga(shuffle(PARQ.map((x, i) => i)), 0, 0);
  };
  const joga = (L, i, c) => {
    if (i == L.length) { el.innerHTML = AV + svg + `<div class="nota">Você acertou <b>${c} de ${L.length}</b>. ${c == L.length ? 'Nada escapa a você.' : 'Olhe a cena de novo e tente outra vez.'}</div><div class="row">${bt('zv', 'Ver a cena de novo', 'or')}</div>`; $('zv').onclick = ver; return; }
    const o = PARQ[L[i]], op = shuffle([L[i]].concat(shuffle(PARQ.map((x, k) => k).filter(k => k != L[i])).slice(0, 2))), pl = o[1] == 'They', per = `What ${pl ? 'are' : 'is'} ${o[0].toLowerCase()} doing?`; let feito = 0;
    const limpo = x => x.replace(/^(is|are) /, ''); el.innerHTML = AV + svg + `<div class="dq">${i + 1} de ${L.length}. ${per}</div><div class="chips" id="zo">${op.map(k => `<button type="button" data-k="${k}">${o[1]} ${pl ? 'are' : 'is'} ${limpo(PARQ[k][2])}.</button>`).join('')}</div><div id="zm"></div><div class="row">${bt('zk', 'OK', 'or')}${bt('zn', 'Próxima')}</div>`; $('zn').disabled = true; opcoes('zo', op, () => feito); falar(per);
    $('zk').onclick = () => { if (feito) return; const s = escolhido('zo'); if (s < 0) { msg('zm', 'Escolha uma resposta e toque em OK.', 'info'); return; } feito = 1; const ok = s == L[i]; if (ok) c++; pinta('zo', L[i], s); msg('zm', `${ok ? 'Isso!' : 'Olhe de novo.'} <b>${o[1]} ${o[2]}.</b>`, ok ? 'ok' : 'bad'); falar(`${o[1]} ${o[2]}.`); $('zn').disabled = false; }; $('zn').onclick = () => joga(L, i + 1, c);
  };
  ver();
};
// ---------- jogo da memória da bandeja: itens [[emoji, inglês]]
EN.kim = function (el, p) {
  let tm = null;
  const novo = () => {
    clearInterval(tm); const P = shuffle(p.itens), na = P.slice(0, 7), fora = P.slice(7, 12); let t = 15;
    el.innerHTML = AV + `<div class="cts" id="kb">${na.map(x => `<div class="ct"><span class="em">${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div><div class="row"><b id="kt">15 segundos</b>${bt('kc', 'Já decorei', 'or')}</div>`;
    const cobre = () => {
      clearInterval(tm); const T = shuffle(na.concat(fora));
      el.innerHTML = AV + `<div class="nota">Havia <b>7</b> coisas. Marque as que estavam na bandeja.</div><div class="chips" id="kf">${T.map((x, k) => `<button type="button" data-k="${k}">${x[1]}</button>`).join('')}</div><div class="row">${bt('ko', 'OK', 'or')}${bt('kn', 'Jogar de novo')}</div><div id="km"></div>`;
      const B = [...el.querySelectorAll('#kf button')]; let fim = false; B.forEach(b => b.onclick = () => { if (!fim) { b.classList.toggle('on'); falar(b.textContent); } });
      $('kn').onclick = novo; $('ko').onclick = () => { if (fim) return; const n = B.filter(b => b.classList.contains('on')).length; if (!n) { msg('km', 'Marque pelo menos uma coisa.', 'info'); return; } fim = true; let c = 0, e = 0; B.forEach((b, k) => { const d = na.includes(T[k]), m = b.classList.contains('on'); if (d && m) c++; if (!d && m) e++; b.classList.remove('on'); if (d) b.classList.add('okk'); else if (m) b.classList.add('bad'); }); msg('km', `Você lembrou <b>${c} de 7</b>${e ? ` e marcou ${e} que não ${e > 1 ? 'estavam' : 'estava'} lá` : ''}. ${c == 7 && !e ? 'Memória de espião!' : 'Tente outra bandeja.'}`, c >= 5 && !e ? 'ok' : 'info'); };
    };
    $('kc').onclick = cobre; tm = setInterval(() => { t--; const k = $('kt'); if (!k) { clearInterval(tm); return; } k.textContent = t + (t == 1 ? ' segundo' : ' segundos'); if (t <= 0) cobre(); }, 1000);
  };
  novo();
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
// ---------- bichos: Can a penguin fly? (EN12)
EN.bichos = function (el) {
  const B = [['🐧', 'a penguin', 'um pinguim', 'NYNN'], ['🐒', 'a monkey', 'um macaco', 'NYYN'], ['🦜', 'a parrot', 'um papagaio', 'YNYY'], ['🐟', 'a goldfish', 'um peixinho dourado', 'NYNN'], ['🦆', 'a duck', 'um pato', 'YYNN'], ['🧒', 'a child', 'uma criança', 'NYYY']];
  const V = [['fly', 'voar'], ['swim', 'nadar'], ['climb a tree', 'subir em árvore'], ['talk', 'falar']]; let b = 0, v = 0; const vis = new Set();
  el.innerHTML = AV + `<div class="chips" id="bb">${B.map((x, n) => `<button type="button" data-n="${n}">${x[0]} ${x[1].replace(/^a /, '')}</button>`).join('')}</div><div class="chips" id="bv">${V.map((x, n) => `<button type="button" data-n="${n}">${x[0]}</button>`).join('')}</div><div class="ficha" id="bf"></div><div class="row">${bt('bs', 'Yes, it can.')}${bt('bn', 'No, it can’t.')}${bt('ov', SOM + ' Ouvir')}</div><div id="bm"></div><p class="muted" id="bc"></p>`;
  const des = () => { const c = b == 5; $('bf').innerHTML = `<span style="font-size:52px;line-height:1.2">${B[b][0]}</span><br>Can ${B[b][1]} ${V[v][0]}?<em>${B[b][2]} sabe ${V[v][1]}?</em>`; $('bs').textContent = `Yes, ${c ? 'he or she' : 'it'} can.`; $('bn').textContent = `No, ${c ? 'he or she' : 'it'} can’t.`; msg('bm', ''); $('bc').textContent = `Perguntas respondidas: ${vis.size} de 24.`; [['bb', b], ['bv', v]].forEach(([i, k]) => $(i).querySelectorAll('button').forEach((x, n) => x.classList.toggle('on', n == k))); };
  const resp = s => { const ok = (B[b][3][v] == 'Y') == s, y = B[b][3][v] == 'Y'; if (ok) vis.add(b * 4 + v); const A = B[b][1][0].toUpperCase() + B[b][1].slice(1); let x = `<b>${A} ${y ? 'can' : 'can’t'} ${V[v][0]}.</b>`; if (b == 2 && v == 3) x += ' Pelo menos, sabe imitar palavras.'; if (b == 5 && v > 0) x += ' Depois de aprender, claro.'; if (b == 1 && v == 1) x += ' Muitos nadam bem.'; msg('bm', (ok ? 'Certo! ' : 'Olhe de novo: ') + x, ok ? 'ok' : 'bad'); $('bc').textContent = `Perguntas respondidas: ${vis.size} de 24.`; };
  $('bs').onclick = () => resp(true); $('bn').onclick = () => resp(false); $('ov').onclick = () => falar(`Can ${B[b][1]} ${V[v][0]}?`);
  $('bb').querySelectorAll('button').forEach(x => x.onclick = () => { b = +x.dataset.n; des(); }); $('bv').querySelectorAll('button').forEach(x => x.onclick = () => { v = +x.dataset.n; des(); }); des();
};
// ---------- pedido: termômetro da educação (EN12)
EN.pedido = function (el) {
  const C = [['água', 'some water', 'have'], ['seu caderno', 'your notebook', 'borrow'], ['a janela aberta', 'the window', 'open'], ['ir ao banheiro', 'to the bathroom', 'go']]; let c = 0, t = 0;
  const N = [['Give me!', '😠', 'Ordem. Só em emergência ou brincadeira.'], ['I want…', '😐', 'Parece criança pequena. É gramática certa e modos errados.'], ['Can I…?', '🙂', 'Ótimo entre amigos e em casa.'], ['Could I…?', '😊', 'Educado: professores, lojas, desconhecidos.'], ['Could I…, please?', '😍', 'O mais gentil. Abre qualquer porta.']];
  const fr = () => { const [, o, v] = C[c]; const I = v == 'have' ? `Give me ${o}!` : v == 'borrow' ? `Give me ${o}!` : v == 'open' ? `Open ${o}!` : `Let me go ${o}!`, W = v == 'have' ? `I want ${o}.` : v == 'borrow' ? `I want ${o}.` : v == 'open' ? `I want to open ${o}.` : `I want to go ${o}.`; return [I, W, `Can I ${v} ${o}?`, `Could I ${v} ${o}?`, `Could I ${v} ${o}, please?`][t]; };
  el.innerHTML = AV + `<div class="chips" id="pc">${C.map((x, n) => `<button type="button" data-n="${n}">${x[0]}</button>`).join('')}</div><label for="pr">Educação</label><input type="range" id="pr" min="0" max="4" value="0" style="width:100%"><div class="ficha" id="pf"></div><div id="pm"></div><div class="row">${bt('ov', SOM + ' Ouvir')}</div>`;
  const des = () => { $('pf').innerHTML = `<span style="font-size:52px;line-height:1.2">${N[t][1]}</span><br>${esc(fr())}`; msg('pm', N[t][2], t < 2 ? 'bad' : 'ok'); $('pc').querySelectorAll('button').forEach((x, n) => x.classList.toggle('on', n == c)); };
  $('pr').oninput = () => { t = +$('pr').value; des(); }; $('pc').querySelectorAll('button').forEach(x => x.onclick = () => { c = +x.dataset.n; des(); }); $('ov').onclick = () => falar(fr()); des();
};
// ---------- braille: escreva e veja os pontos; depois leia (EN12)
EN.braille = function (el, p) {
  const P = { a: '1', b: '12', c: '14', d: '145', e: '15', f: '124', g: '1245', h: '125', i: '24', j: '245', w: '2456' }; 'klmnopqrst'.split('').forEach((x, n) => P[x] = P['abcdefghij'[n]] + '3'); 'uvxyz'.split('').forEach((x, n) => P[x] = P['abcde'[n]] + '36');
  const cel = (l, x, k) => { let g = ''; for (let q = 1; q <= 6; q++) { const X = x + (q > 3 ? 17 : 0), Y = 14 + ((q - 1) % 3) * 17, on = (P[l] || '').includes(q); g += `<circle cx="${X}" cy="${Y}" r="${on ? 6 : 2.2}" fill="${on ? '#0E2354' : '#C3CADB'}"/>`; } return g + (k ? `<text x="${x + 8}" y="80" text-anchor="middle" font-size="16" font-weight="700" font-family="Poppins,sans-serif" fill="#C2560C">${l}</text>` : ''); };
  const pal = (t, k) => { t = t.toLowerCase().replace(/[^a-z ]/g, ''); const W = Math.max(120, t.length * 42 + 10); return `<svg viewBox="0 0 ${W} 90" width="${Math.min(W, 360)}" role="img" aria-label="palavra em braille">${[...t].map((l, n) => l == ' ' ? '' : cel(l, 14 + n * 42, k)).join('')}</svg>`; };
  let i = 0; const ps = shuffle(p.palavras.slice());
  el.innerHTML = AV + `<label for="bw">Escreva uma palavra em inglês</label><input class="n tx" id="bw" value="could" maxlength="9" autocomplete="off" autocapitalize="none"><div class="fig" id="bg"></div><p style="margin:14px 0 4px"><b>Agora leia com os olhos o que um dedo leria:</b></p><div class="fig" id="bq"></div><input class="n tx" id="br" placeholder="Que palavra é?" maxlength="9" autocomplete="off" autocapitalize="none"><div class="row">${bt('bo', 'OK', 'or')}${bt('px', 'Outra palavra')}</div><div id="bm"></div>`;
  const des = () => { $('bq').innerHTML = pal(ps[i][0], false); $('br').value = ''; msg('bm', ''); };
  $('bw').oninput = () => { $('bg').innerHTML = pal($('bw').value || ' ', true); }; $('bw').oninput();
  $('bo').onclick = () => { const v = limpa($('br').value); if (!v) return msg('bm', 'Escreva a palavra. Compare os pontos com as letras lá de cima.', 'info'); const ok = v == ps[i][0]; msg('bm', ok ? `Certo! <b>${ps[i][0]}</b>: ${ps[i][1]}.` : 'Ainda não. Escreva o seu palpite no primeiro campo e compare os pontos.', ok ? 'ok' : 'bad'); if (ok) falar(ps[i][0]); };
  $('px').onclick = () => { i = (i + 1) % ps.length; des(); }; des();
};
// ---------- recebe: quem faz e quem recebe (EN13); p.r = permite a mesma pessoa (myself)
EN.recebe = function (el, p) {
  const Q = [['I', 'me', 'myself', '🙋', 'eu'], ['you', 'you', 'yourself', '🫵', 'você'], ['he', 'him', 'himself', '👦', 'ele'], ['she', 'her', 'herself', '👧', 'ela'], ['we', 'us', 'ourselves', '👫', 'nós'], ['they', 'them', 'themselves', '👥', 'eles']];
  const V = p.r ? [['see', 'sees'], ['draw', 'draws'], ['help', 'helps'], ['teach', 'teaches']] : [['help', 'helps'], ['call', 'calls'], ['know', 'knows'], ['love', 'loves']]; let a = p.r ? 0 : 3, b = p.r ? 0 : 2, v = 0;
  const bot = (id, l, k) => `<div class="chips" id="${id}">${l.map((x, n) => `<button type="button" data-n="${n}">${x[k]}</button>`).join('')}</div>`;
  el.innerHTML = AV + `<p class="muted" style="margin:0">Quem faz?</p>${bot('ra', Q, 0)}<p class="muted" style="margin:6px 0 0">O quê?</p>${bot('rv', V, 0)}<p class="muted" style="margin:6px 0 0">Quem recebe?</p>${bot('rb', Q, 1)}<div class="ficha" id="rf"></div><div id="rm"></div><div class="row">${bt('ov', SOM + ' Ouvir')}</div>`;
  const mix = () => a != b && ((a == 0 && b == 4) || (a == 4 && b == 0)); let t = '';
  const des = () => { [['ra', a], ['rv', v], ['rb', b]].forEach(([i, k]) => $(i).querySelectorAll('button').forEach((x, n) => x.classList.toggle('on', n == k))); const s = Q[a][0], S = s[0].toUpperCase() + s.slice(1), ve = V[v][a == 2 || a == 3 ? 1 : 0], ig = a == b, o = ig ? Q[b][2] : Q[b][1]; t = `${S} ${ve} ${o}.`;
    $('rf').innerHTML = `<span style="font-size:42px;line-height:1.3">${Q[a][3]} ${ig ? '🪞' : '➜'} ${Q[b][3]}</span><br>${S} ${ve} <span style="color:#C2560C">${o}</span>.`;
    msg('rm', mix() ? 'Esta quase não se usa: quem diz “nós” já se incluiu.' : ig && (a == 2 || a == 3 || a == 5) ? `Com <b>${Q[b][2]}</b>, é a mesma pessoa. <b>${S} ${ve} ${Q[b][1]}</b> também existe, mas aí quem recebe é outra pessoa.` : ig ? `Quem faz é quem recebe: <b>${Q[b][2]}</b>.` : `Antes do verbo, <b>${s}</b>. Depois dele, <b>${o}</b>${s == Q[a][1] || o == Q[b][0] ? ' (you não muda)' : ''}.`, 'info'); };
  ['ra', 'rv', 'rb'].forEach(i => $(i).querySelectorAll('button').forEach(x => x.onclick = () => { const n = +x.dataset.n; if (i == 'ra') a = n; else if (i == 'rb') b = n; else v = n; des(); })); $('ov').onclick = () => falar(t); des();
};
// ---------- donos: my book / mine (EN13)
EN.donos = function (el) {
  const D = [['my', 'mine', 'eu', 'meu'], ['your', 'yours', 'você', 'seu'], ['his', 'his', 'ele', 'dele'], ['her', 'hers', 'ela', 'dela'], ['our', 'ours', 'nós', 'nosso'], ['their', 'theirs', 'eles', 'deles']], C = [['🎒', 'backpack'], ['🚲', 'bike'], ['🥪', 'sandwich'], ['☂️', 'umbrella']]; let d = 0, c = 0, k = 0;
  el.innerHTML = AV + `<div class="chips" id="dc">${C.map((x, n) => `<button type="button" data-n="${n}">${x[0]} ${x[1]}</button>`).join('')}</div><div class="chips" id="dd">${D.map((x, n) => `<button type="button" data-n="${n}">${x[2]}</button>`).join('')}</div><div class="ficha" id="df"></div><div class="row">${bt('dk', 'Esconder a coisa', 'or')}${bt('ov', SOM + ' Ouvir')}</div><div id="dm"></div>`;
  const fr = () => k ? `It's ${D[d][1]}.` : `It's ${D[d][0]} ${C[c][1]}.`;
  const des = () => { [['dc', c], ['dd', d]].forEach(([i, q]) => $(i).querySelectorAll('button').forEach((x, n) => x.classList.toggle('on', n == q))); $('df').innerHTML = `Whose ${C[c][1]} is it?<br><span style="font-size:44px;line-height:1.35;opacity:${k ? .25 : 1}">${C[c][0]}</span><br><span style="color:#C2560C">${fr()}</span><em>${k ? `É ${D[d][3]}.` : ''}</em>`; $('dk').textContent = k ? 'Mostrar a coisa' : 'Esconder a coisa'; msg('dm', k ? `Sem a coisa: <b>${D[d][1]}</b>, sozinho.${d == 2 ? ' His é igual nas duas formas.' : ''}` : `Com a coisa: <b>${D[d][0]}</b> + ${C[c][1]}.`, 'info'); };
  $('dk').onclick = () => { k = 1 - k; des(); }; $('ov').onclick = () => falar(fr()); [['dc', 0], ['dd', 1]].forEach(([i, q]) => $(i).querySelectorAll('button').forEach(x => x.onclick = () => { if (q) d = +x.dataset.n; else c = +x.dataset.n; des(); })); des();
};
// ---------- estreia: Who's on first? (EN13)
EN.estreia = function (el) {
  const J = [['Who', 'primeira base', 'first'], ['What', 'segunda base', 'second'], ['I Don’t Know', 'terceira base', 'third'], ['Why', 'campo esquerdo', 'left field'], ['Tomorrow', 'arremessador', 'pitcher'], ['Today', 'receptor', 'catcher']];
  const P = [['Costello: “Who’s on first?” Abbott: “Yes.” Por quê?', ['Abbott não ouviu', 'Who é o nome do jogador', 'não há ninguém ali'], 1, 'Para Abbott, é uma afirmação: o Who está na primeira.'], ['“What’s the name of the guy on second?” Certo ou errado?', ['Certo: What é o nome dele', 'Errado: é Who'], 0, 'Dita como afirmação, a frase é verdadeira.'], ['“Who’s on second?” O que Abbott responde?', ['“Who is on first!”', '“Yes.”', '“Tomorrow.”'], 0, 'Who é o da primeira.'], ['“I don’t know!”, grita Costello. E Abbott:', ['“Ask me!”', '“Third base!”', '“Why?”'], 1, 'I Don’t Know é o nome do jogador da terceira.'], ['“When does he pitch? Tomorrow?” O que é Tomorrow?', ['só o dia', 'só o nome', 'as duas coisas: aí está a graça'], 2, 'O arremessador se chama Tomorrow.']]; let i = 0, e = -1;
  el.innerHTML = AV + `<div class="lst">${J.map(x => `<button type="button" class="lin" data-t="${x[0]} is ${x[2] == 'pitcher' || x[2] == 'catcher' ? 'the ' + x[2] : x[2] == 'left field' ? 'in left field' : 'on ' + x[2]}."><span class="ic">${SOM}</span><span><b>${x[0]}</b><em>${x[1]} (${x[2]})</em></span></button>`).join('')}</div><div id="ep"></div><div class="row">${bt('eo', 'OK', 'or')}${bt('ex', 'Próxima')}</div><div id="em"></div>`;
  const des = () => { e = -1; msg('em', ''); $('ep').innerHTML = `<p style="margin:14px 0 6px"><b>${i + 1} de ${P.length}. ${P[i][0]}</b></p><div class="chips">${P[i][1].map((x, n) => `<button type="button" data-n="${n}">${x}</button>`).join('')}</div>`; $('ep').querySelectorAll('button').forEach(x => x.onclick = () => { e = +x.dataset.n; $('ep').querySelectorAll('button').forEach(y => y.classList.toggle('on', y == x)); }); };
  el.querySelectorAll('.lin').forEach(x => x.onclick = () => falar(x.dataset.t)); $('eo').onclick = () => { if (e < 0) return msg('em', 'Escolha uma resposta.', 'info'); const ok = e == P[i][2]; msg('em', ok ? 'Certo! ' + P[i][3] : 'Ainda não. Olhe de novo a lista dos jogadores.', ok ? 'ok' : 'bad'); }; $('ex').onclick = () => { i = (i + 1) % P.length; des(); }; des();
};
// ---------- passado: a alavanca do tempo (EN14)
EN.passado = function (el) {
  const Q = ['I', 'she', 'we', 'they'], V = [['be', '', 'here', ''], ['work', 'worked', 'here', 'works'], ['live', 'lived', 'here', 'lives'], ['study', 'studied', 'French', 'studies'], ['stop', 'stopped', 'here', 'stops']], M = ['afirmar', 'negar', 'perguntar']; let q = 1, v = 1, m = 0, t = 0;
  const bot = (id, l) => `<div class="chips" id="${id}">${l.map((x, n) => `<button type="button" data-n="${n}">${x}</button>`).join('')}</div>`;
  el.innerHTML = AV + bot('pq', Q) + bot('pv', V.map(x => x[0])) + bot('pm2', M) + `<div class="ficha" id="pf"></div><div class="row">${bt('pt', 'Puxar para o passado', 'or')}${bt('ov', SOM + ' Ouvir')}</div><div id="pm"></div>`; let f = '';
  const C = s => s[0].toUpperCase() + s.slice(1), o = s => `<span style="color:#C2560C">${s}</span>`;
  const des = () => { [['pq', q], ['pv', v], ['pm2', m]].forEach(([i, k]) => $(i).querySelectorAll('button').forEach((x, n) => x.classList.toggle('on', n == k))); const s = Q[q], S = C(s), [b, ed, r, es] = V[v], he = q == 1; let h, d;
    if (v == 0) { const p = t ? (q < 2 ? 'was' : 'were') : q == 0 ? 'am' : he ? 'is' : 'are'; h = m == 0 ? `${S} ${o(p)} ${r}` : m == 1 ? `${S} ${o(!t && q == 0 ? 'am not' : p + 'n’t')} ${r}` : `${o(C(p))} ${s} ${r}`; d = t ? 'Be tem duas formas no passado: <b>was</b> para um só, <b>were</b> para vários e para you. Nega e pergunta sozinho.' : 'Be no presente: am, is, are.'; }
    else { const a = t ? 'did' : he ? 'does' : 'do'; h = m == 0 ? `${S} ${o(t ? ed : he ? es : b)} ${r}` : m == 1 ? `${S} ${o(a + 'n’t')} ${b} ${r}` : `${o(C(a))} ${s} ${b} ${r}`; d = t ? (m == 0 ? 'Uma forma só, para todos: o verbo com <b>-ed</b>.' : 'O <b>did</b> carrega o passado, e o verbo volta ao natural.') : m == 0 ? (he ? 'She pede s.' : 'O verbo ao natural.') : 'Quem ajuda é do ou does.'; }
    h += (t ? ' in 1999' : ' now') + (m == 2 ? '?' : '.'); if (!t && v) h = h.replace(' now', ' every day').replace(/stops? here/, x => x); $('pf').innerHTML = `<span style="font-size:14px;color:#6B7280">${t ? '⏪ 1999' : '▶ hoje'}</span><br>${h}`; f = h.replace(/<[^>]+>/g, '').replace(/’/g, "'"); $('pt').textContent = t ? 'Voltar ao presente' : 'Puxar para o passado'; msg('pm', d, 'info'); };
  [['pq', 0], ['pv', 1], ['pm2', 2]].forEach(([i, k]) => $(i).querySelectorAll('button').forEach(x => x.onclick = () => { const n = +x.dataset.n; if (k == 0) q = n; else if (k == 1) v = n; else m = n; des(); })); $('pt').onclick = () => { t = 1 - t; des(); }; $('ov').onclick = () => falar(f); des();
};
// ---------- ordem: toque nos fatos na ordem em que aconteceram. itens [[inglês, tradução ou data]] na ordem certa
EN.ordem = function (el, p) {
  const N = p.itens.length; let L = shuffle([...Array(N).keys()]), R = [];
  el.innerHTML = AV + `<div class="lst" id="ol"></div><p style="margin:12px 0 4px"><b>A sua ordem:</b></p><ol id="or" style="margin:0;padding-left:24px;min-height:40px"></ol><div class="row">${bt('ok', 'OK', 'or')}${bt('ds', 'Desfazer')}${bt('ov', SOM + ' Ouvir a ordem')}</div><div id="om"></div>`;
  const des = () => { $('ol').innerHTML = L.filter(i => !R.includes(i)).map(i => `<button type="button" class="lin" data-i="${i}"><span><b>${esc(p.itens[i][0])}</b></span></button>`).join(''); $('or').innerHTML = R.map(i => `<li style="margin:4px 0">${esc(p.itens[i][0])}</li>`).join(''); $('ol').querySelectorAll('button').forEach(b => b.onclick = () => { R.push(+b.dataset.i); msg('om', ''); des(); }); };
  $('ds').onclick = () => { R.pop(); msg('om', ''); des(); }; $('ov').onclick = () => { if (R.length) falar(R.map(i => p.itens[i][0]).join(' ')); };
  $('ok').onclick = () => { if (R.length < N) return msg('om', 'Faltam fatos: toque em todos, do primeiro ao último.', 'info'); const e = R.findIndex((x, n) => x != n); msg('om', e < 0 ? 'Na ordem certa!<br>' + p.itens.map(x => `<b>${esc(x[0])}</b> ${esc(x[1])}`).join('<br>') : `Está certo até o número ${e}. Veja de novo o número ${e + 1}: procure as palavras de tempo.`, e < 0 ? 'ok' : 'bad'); }; des();
};
// ---------- baralho: cartas que voltam quando você erra. cartas [[presente, passado, tradução do passado]]
EN.baralho = function (el, p) {
  let F = shuffle([...Array(p.cartas.length).keys()]), ok = 0, t = 0; const N = F.length;
  const des = () => {
    if (!F.length) { el.innerHTML = AV + `<div class="ficha">🎉 ${N} de ${N}</div><p>Baralho vencido em ${t} tentativas. ${t == N ? 'Nenhum erro!' : 'As que você errou voltaram até você acertar.'}</p><div class="row">${bt('nv', 'Jogar de novo', 'or')}</div>`; $('nv').onclick = () => { F = shuffle([...Array(N).keys()]); ok = t = 0; des(); }; return; }
    const c = p.cartas[F[0]]; let feito = 0;
    el.innerHTML = AV + `<div class="muted">Vencidas: <b>${ok}</b> de ${N}</div><div class="ficha"><span style="font-size:14px;color:#6B7280">${esc(c[2])}</span><br>${esc(c[0])} → ?</div><input id="bi" class="n tx" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="passado do verbo"><div class="row">${bt('ok', 'OK', 'or')}${bt('ov', SOM + ' Ouvir a resposta')}</div><div id="bm"></div>`;
    $('ov').style.display = 'none'; $('ov').onclick = () => falar(c[1].split('/')[0]);
    const vai = () => { if (feito) { des(); return; } const v = $('bi').value.trim().toLowerCase(); if (!v) return msg('bm', 'Escreva o passado e toque em OK.', 'info'); t++; feito = 1; const i = F.shift(), c2 = c[1].split('/').includes(v); if (c2) ok++; else F.splice(Math.min(3, F.length), 0, i); msg('bm', c2 ? `Certo! ${esc(c[0])}, <b>${esc(c[1])}</b>.` : `É <b>${esc(c[1])}</b>. Esta carta volta daqui a pouco.`, c2 ? 'ok' : 'bad'); $('ov').style.display = ''; $('ok').textContent = 'Próxima'; };
    $('ok').onclick = vai; $('bi').onkeydown = e => { if (e.key == 'Enter') vai(); };
  }; des();
};
// ---------- conserta: ache as palavras erradas do texto. pars ["texto com {errada|certa}"]
EN.conserta = function (el, p) {
  const T = []; const html = p.pars.map(s => '<p style="line-height:2.1">' + s.split(/(\{[^}]+\}|\s+)/).filter(x => x).map(x => { if (/^\s+$/.test(x)) return ' '; const m = x.match(/^\{([^|]+)\|([^}]+)\}$/); if (!/[a-z]/i.test(x)) return esc(x); T.push(m ? [m[1], m[2]] : [x, '']); return `<span class="pal" role="button" tabindex="0" data-i="${T.length - 1}" style="cursor:pointer;padding:3px 4px;border-radius:6px">${esc(m ? m[1] : x)}</span>`; }).join('') + '</p>').join('');
  const n = T.filter(x => x[1]).length, S = new Set(); let fim = 0; el.innerHTML = AV + `<div class="nota">Há <b>${n}</b> palavras erradas. Toque nelas e depois em OK.</div>${html}<div class="row">${bt('ok', 'OK', 'or')}${bt('ov', SOM + ' Ouvir o texto certo')}</div><div id="cm"></div>`; $('ov').style.display = 'none';
  const W = [...el.querySelectorAll('.pal')]; W.forEach(w => { const f = () => { if (fim) return; const i = +w.dataset.i; S.has(i) ? S.delete(i) : S.add(i); w.style.background = S.has(i) ? '#FDE0C5' : ''; }; w.onclick = f; w.onkeydown = e => { if (e.key == 'Enter' || e.key == ' ') { e.preventDefault(); f(); } }; });
  $('ok').onclick = () => { if (!S.size) return msg('cm', 'Toque em pelo menos uma palavra.', 'info'); fim = 1; let a = 0, x = 0; W.forEach((w, i) => { const e = T[i][1]; if (e) { const c = S.has(i); if (c) a++; w.style.background = c ? '#CFEBD6' : '#F9D2D2'; w.innerHTML = `<s>${esc(T[i][0])}</s> <b>${esc(e)}</b>`; } else if (S.has(i)) { x++; w.style.background = '#E5E7EB'; } }); msg('cm', `Você achou ${a} de ${n}.${x ? ` ${x} em cinza ${x > 1 ? 'estavam certas' : 'estava certa'}.` : ''}`, a == n && !x ? 'ok' : 'bad'); $('ok').style.display = 'none'; $('ov').style.display = ''; };
  $('ov').onclick = () => falar(p.pars.map(s => s.replace(/\{[^|]+\|([^}]+)\}/g, '$1')).join(' '));
};
// ---------- interrompe: a ação longa e o corte (EN16)
EN.interrompe = function (el) {
  const A = [['I', 'was', 'sleeping', 'eu dormia'], ['we', 'were', 'eating dinner', 'nós jantávamos'], ['Ana', 'was', 'singing in the shower', 'Ana cantava no chuveiro'], ['the students', 'were', 'taking a test', 'os alunos faziam uma prova']], B = [['the phone rang', 'o telefone tocou'], ['the lights went out', 'a luz acabou'], ['a cat came in', 'um gato entrou'], ['somebody knocked on the door', 'alguém bateu à porta']]; let a = 0, b = 0, w = 0, t = 50, f = '';
  const bot = (id, l) => `<div class="chips" id="${id}">${l.map((x, n) => `<button type="button" data-n="${n}">${x}</button>`).join('')}</div>`, C = s => s[0].toUpperCase() + s.slice(1);
  el.innerHTML = AV + bot('ia', A.map(x => x[2])) + bot('ib', B.map(x => x[0])) + bot('iw', ['when no meio', 'when no começo', 'while no começo']) + `<svg viewBox="0 0 340 92" style="width:100%;max-width:420px;display:block;margin:10px auto"><line x1="10" y1="60" x2="330" y2="60" stroke="#0E2354" stroke-width="2"/><rect x="50" y="38" width="240" height="22" rx="11" fill="#1F55D6" opacity=".85"/><text id="it" x="170" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff"></text><g id="ip"><path d="M0 8 L-9 30 L0 27 L-3 62 L9 24 L1 27 L6 8 Z" fill="#F78D33" stroke="#fff"/></g><text x="10" y="82" font-size="12" fill="#6B7280">antes</text><text x="300" y="82" font-size="12" fill="#6B7280">depois</text></svg><label for="is">Arraste o corte: </label><input id="is" type="range" min="0" max="100" value="50" style="width:100%" aria-label="momento do corte"><div class="ficha" id="if"></div><div class="row">${bt('ov', SOM + ' Ouvir', 'or')}</div><div id="im"></div>`;
  const des = () => { [['ia', a], ['ib', b], ['iw', w]].forEach(([i, k]) => $(i).querySelectorAll('button').forEach((x, n) => x.classList.toggle('on', n == k))); const [s, be, v, pt] = A[a], [e, ept] = B[b], L = `${s} <span style="color:#1F55D6">${be} ${v}</span>`, E = `<span style="color:#C2560C">${e}</span>`, x = 10 + t * 3.2; $('it').textContent = v; $('ip').setAttribute('transform', `translate(${x},0)`); let h, d;
    if (t < 13) { h = `${E.replace(/>(.)/, (m, q) => '>' + q.toUpperCase())}. Then ${s} <span style="color:#1F55D6">started ${v}</span>.`; d = 'O corte veio <b>antes</b>: não interrompeu nada. São dois fatos em fila.'; }
    else if (t > 87) { h = `${C(s)} <span style="color:#1F55D6">finished ${v}</span>. Then ${E}.`; d = 'O corte veio <b>depois</b>: a ação já tinha acabado.'; }
    else { h = w == 0 ? `${C(L)} when ${E}.` : w == 1 ? `When ${E}, ${L}.` : `While ${L}, ${E}.`; d = `${C(pt)} quando ${ept}. ` + ['<b>When</b> cola no corte.', 'Começou por when? Vírgula no meio.', '<b>While</b> cola na ação longa.'][w]; }
    $('if').innerHTML = h; f = h.replace(/<[^>]+>/g, ''); msg('im', d, 'info'); };
  [['ia', 0], ['ib', 1], ['iw', 2]].forEach(([i, k]) => $(i).querySelectorAll('button').forEach(x => x.onclick = () => { const n = +x.dataset.n; if (k == 0) a = n; else if (k == 1) b = n; else w = n; des(); })); $('is').oninput = e => { t = +e.target.value; des(); }; $('ov').onclick = () => falar(f); des();
};
// ---------- dados: sorteia os ingredientes e confere o que a história já tem (EN16)
EN.dados = function (el) {
  const D = [['🧙 a retired wizard', '👧 a girl with no name', '🐕 a talking dog', '👨‍🍳 a sad cook', '🤖 an old robot'], ['🚉 an empty train station', '🏝️ a very small island', '🏫 the school at night', '🛗 a broken elevator', '🌋 near a volcano'], ['🔑 a key', '📮 an old letter', '🥚 a blue egg', '🪞 a mirror', '🎒 a heavy backpack'], ['⏰ it was almost midnight', '🌧️ it was raining', '🎂 it was their birthday', '🌫️ nobody could see', '🥶 it was freezing']], N = ['quem', 'onde', 'objeto', 'clima'];
  const S = () => D.map(x => x[Math.floor(Math.random() * x.length)]); let r = S();
  el.innerHTML = AV + `<div class="lst" id="dl"></div><div class="row">${bt('dr', '🎲 Sortear')}</div><label for="dt"><b>Escreva a sua história em inglês:</b></label><textarea id="dt" rows="7" style="width:100%;box-sizing:border-box;font:inherit;padding:10px;border:2px solid #CBD5E1;border-radius:10px;margin-top:6px" spellcheck="false"></textarea><div class="row">${bt('ok', 'OK', 'or')}${bt('ov', SOM + ' Ouvir')}</div><div id="dm"></div>`;
  const des = () => { $('dl').innerHTML = r.map((x, i) => `<div style="padding:6px 0"><span class="muted">${N[i]}:</span> <b>${x}</b></div>`).join(''); }; $('dr').onclick = () => { r = S(); des(); }; $('ov').onclick = () => { if ($('dt').value.trim()) falar($('dt').value); };
  $('ok').onclick = () => { const v = $('dt').value.toLowerCase().replace(/’/g, "'"), n = (v.match(/[a-z']+/g) || []).length; if (n < 5) return msg('dm', 'Escreva pelo menos uma frase.', 'info');
    const c = [['um cenário com was ou were + -ing', /\b(was|were)\s+(\w+\s+)?\w+ing\b/], ['um corte: when, while ou suddenly', /\b(when|while|suddenly)\b/], ['uma palavra de ordem: first, then, after, finally', /\b(first|then|after|later|finally|next)\b/], ['um motivo ou contraste: because, but, so', /\b(because|but|so|however)\b/], ['uma fala entre aspas', /["“][^"”]+["”]/]], g = c.filter(x => x[1].test(v)).length;
    msg('dm', `<b>${n}</b> palavras. A história já tem ${g} de 5 ingredientes:<br>` + c.map(x => (x[1].test(v) ? '✓ ' : '○ ') + x[0]).join('<br>') + '<br><small>O celular só procura os ingredientes: não corrige o inglês. Mostre a alguém.</small>', g == 5 ? 'ok' : 'info'); }; des();
};
// ---------- percurso: a bola se move, e a preposição diz como (EN17)
EN.percurso = function (el) {
  const S = '#0E2354', box = '<path d="M130 50 H210 V120 H130 Z" fill="#E3B27A" stroke="#0E2354" stroke-width="2.5"/>', chao = '<path d="M10 120 H330" stroke="#C9D2E3" stroke-width="3"/>', rio = '<rect x="120" y="10" width="100" height="130" fill="#BFDDF5"/><path d="M130 40 q12 -8 24 0 t24 0 t24 0 M130 100 q12 -8 24 0 t24 0 t24 0" fill="none" stroke="#5B9BD5" stroke-width="2"/>', tun = '<path d="M90 120 Q90 40 170 40 Q250 40 250 120 Z" fill="#9DB58B" stroke="#0E2354" stroke-width="2.5"/><path d="M90 120 V98 H250 V120" fill="#5B4632" opacity=".55"/>';
  const P = [['into', 'para dentro de', 'box', chao + box, [[40, 106], [100, 30], [170, 30], [170, 104]], 0], ['out of', 'para fora de', 'box', chao + box, [[170, 104], [170, 30], [240, 30], [300, 106]], 0], ['over', 'por cima de', 'box', chao + box, [[40, 106], [130, 30], [210, 30], [300, 106]], 0], ['through', 'por dentro, através de', 'tunnel', tun + chao, [[30, 108], [170, 108], [312, 108]], 0], ['across', 'de um lado ao outro de', 'river', rio, [[60, 75], [170, 75], [290, 75]], 0], ['along', 'ao longo de', 'river', rio, [[240, 14], [240, 75], [240, 136]], 0], ['around', 'em volta de', 'box', '<path d="M135 45 H205 V105 H135 Z" fill="#E3B27A" stroke="#0E2354" stroke-width="2.5"/>', [[110, 75], [120, 22], [220, 22], [230, 75], [220, 128], [120, 128], [110, 75]], 0], ['toward', 'na direção de', 'box', chao + box, [[20, 106], [60, 106], [108, 106]], 0]];
  let k = 4, jogo = 0, trava = 0, pt = 0, n = 0, raf = 0;
  el.innerHTML = AV + `<svg id="pg" viewBox="0 0 340 150" style="width:100%;max-width:420px;display:block;margin:auto" role="img" aria-label="caminho da bola"></svg><div class="ficha" id="pt"></div><div class="chips" id="pc">${P.map((p, i) => `<button type="button" data-k="${i}">${p[0]}</button>`).join('')}</div><div class="row">${bt('pj', 'Agora adivinhe', 'or')}${bt('pr', 'Ver de novo')}</div><div id="pm"></div>`;
  const pos = (A, t) => { const m = A.length - 1, i = Math.min(m - 1, Math.floor(t * m)), f = t * m - i; return [A[i][0] + (A[i + 1][0] - A[i][0]) * f, A[i][1] + (A[i + 1][1] - A[i][1]) * f]; }, fr = i => `The ball goes ${P[i][0]} the ${P[i][2]}.`;
  const anda = () => { cancelAnimationFrame(raf); const p = P[k], A = p[4]; $('pg').innerHTML = p[3] + `<polyline points="${A.map(a => a.join(',')).join(' ')}" fill="none" stroke="#F78D33" stroke-width="2.5" stroke-dasharray="5 6" opacity=".8"/><circle id="pb" cx="${A[0][0]}" cy="${A[0][1]}" r="12" fill="#F7821E" stroke="${S}" stroke-width="2.5"/>`; let t0 = 0; const q = t => { if (!t0) t0 = t; const u = Math.min(1, (t - t0) / 1800), [x, y] = pos(A, u), b = $('pb'); if (!b) return; b.setAttribute('cx', x); b.setAttribute('cy', y); if (u < 1) raf = requestAnimationFrame(q); }; raf = requestAnimationFrame(q); };
  const des = () => { anda(); $('pt').innerHTML = jogo && !trava ? 'Where does the ball go?' : `The ball goes <span style="color:#C2560C">${P[k][0]}</span> the ${P[k][2]}.`; if (!jogo) { $('pc').querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i == k)); msg('pm', `<b>${P[k][0]}</b>: ${P[k][1]}.`, 'info'); } };
  $('pc').querySelectorAll('button').forEach(b => b.onclick = () => { const i = +b.dataset.k; if (!jogo) { k = i; des(); falar(fr(k)); return; } if (trava) return; trava = 1; n++; const ok = i == k; if (ok) pt++; pinta('pc', k, i); $('pt').innerHTML = fr(k); msg('pm', `<b>${ok ? 'Yes!' : 'No.'}</b> ${P[k][0]}: ${P[k][1]}. <small>${pt} de ${n}</small>`, ok ? 'ok' : 'bad'); falar(fr(k)); });
  $('pj').onclick = () => { jogo = 1; trava = 0; let j; do j = rnd(0, P.length - 1); while (j == k); k = j; $('pj').textContent = 'Outra'; $('pm').innerHTML = ''; $('pc').querySelectorAll('button').forEach(b => b.classList.remove('okk', 'bad', 'on')); des(); }; $('pr').onclick = anda; des();
};
// ---------- particula: um verbo, várias partículas (EN17)
EN.particula = function (el) {
  const V = { look: { at: ['olhar para', 'Look at the moon!'], for: ['procurar', "I'm looking for my keys."], after: ['cuidar de', 'She looks after her brother.'], up: ['consultar (palavra)', 'Look it up in the dictionary.'], out: ['cuidado!', 'Look out! A car!'] }, get: { up: ['levantar-se', 'I get up at six.'], on: ['subir (no ônibus)', 'Get on the bus.'], off: ['descer (do ônibus)', 'Get off at the next stop.'], in: ['entrar (no carro)', 'Get in the car!'], out: ['sair', 'Get out of my room!'] }, turn: { on: ['ligar', 'Turn on the light.'], off: ['desligar', 'Turn off the TV.'], up: ['aumentar (o som)', 'Turn up the music!'], down: ['abaixar (o som); recusar', 'Turn it down, please.'] }, take: { off: ['tirar (roupa); decolar', 'Take off your shoes.'], out: ['levar para fora', 'Take out the trash.'], after: ['puxar a (alguém)', 'He takes after his dad.'], up: ['ocupar (espaço)', 'The bed takes up the room.'] }, put: { on: ['vestir, calçar', 'Put on your coat.'], away: ['guardar', 'Put away your toys.'], off: ['adiar', "Don't put it off."], out: ['apagar (fogo)', 'They put out the fire.'] }, give: { up: ['desistir', 'Never give up!'], back: ['devolver', 'Give back my pen.'], away: ['dar, doar', 'She gave away her books.'] } }, PS = ['at', 'for', 'after', 'up', 'down', 'on', 'off', 'in', 'out', 'away', 'back']; let v = 'look', p = 'for'; const visto = new Set(); let tot = 0; for (const x in V) tot += Object.keys(V[x]).length;
  el.innerHTML = AV + `<div class="chips" id="xv">${Object.keys(V).map(x => `<button type="button">${x}</button>`).join('')}</div><div class="chips" id="xp">${PS.map(x => `<button type="button">${x}</button>`).join('')}</div><div class="ficha" id="xf"></div><div class="row">${bt('ov', SOM + ' Ouvir', 'or')}</div><div id="xm"></div>`;
  const des = () => { [['xv', v], ['xp', p]].forEach(([i, s]) => $(i).querySelectorAll('button').forEach(b => b.classList.toggle('on', b.textContent == s))); const c = V[v][p]; if (c) visto.add(v + p); $('xf').innerHTML = `${v} <span style="color:#C2560C">${p}</span><br><span style="font-size:16px;color:#6B7280">${c ? c[0] : 'fora desta máquina'}</span>`; $('ov').style.display = c ? '' : 'none'; msg('xm', (c ? `“${c[1]}”` : 'Este par não está entre os mais usados. Experimente outra partícula.') + `<br><small>Pares descobertos: ${visto.size} de ${tot}</small>`, c ? 'ok' : 'info'); };
  $('xv').querySelectorAll('button').forEach(b => b.onclick = () => { v = b.textContent; des(); }); $('xp').querySelectorAll('button').forEach(b => b.onclick = () => { p = b.textContent; des(); }); $('ov').onclick = () => { const c = V[v][p]; if (c) falar(c[1]); }; des();
};
