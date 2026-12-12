/* DidatiClick Interativo · bloqueio de seleção, cópia, botão direito e arrastar.
   Incluído em todas as páginas do site (ver tools/aplicar_bloqueio.py).
   Não impede print de tela (isso nenhum site consegue impedir).
   Campos de digitação (input, textarea, contenteditable) continuam livres. */
(function () {
  if (window.__dcBloqueio) return;
  window.__dcBloqueio = true;

  var css =
    'html,body{-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;-webkit-touch-callout:none}' +
    'input,textarea,select,[contenteditable]:not([contenteditable="false"]),[contenteditable]:not([contenteditable="false"]) *' +
    '{-webkit-user-select:text;-moz-user-select:text;-ms-user-select:text;user-select:text;-webkit-touch-callout:default}' +
    'img,a,svg image{-webkit-user-drag:none;user-drag:none}';
  var st = document.createElement('style');
  st.id = 'dc-bloqueio';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function el(t) { return t && t.nodeType === 3 ? t.parentElement : t; }
  function editavel(t) {
    t = el(t);
    if (!t || !t.closest) return false;
    return !!t.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])');
  }
  function bloqueia(e) { if (!editavel(e.target)) e.preventDefault(); }

  document.addEventListener('selectstart', bloqueia);
  document.addEventListener('copy', bloqueia);
  document.addEventListener('cut', bloqueia);
  document.addEventListener('contextmenu', bloqueia);
  document.addEventListener('dragstart', function (e) {
    var t = el(e.target);
    // elementos marcados como arrastáveis pelas atividades continuam funcionando
    if (t && t.closest && t.closest('[draggable="true"]')) return;
    if (editavel(t)) return;
    e.preventDefault();
  });
})();
