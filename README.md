# DidatiClick Interativo

Páginas interativas abertas pelos QR codes das apostilas de Matemática da DidatiClick: balanças, gráficos com controles, quizzes de autocorreção e resoluções comentadas. Tudo estático, gratuito e sem cadastro.

Site: https://thallesgv.github.io/didaticlick-interativo/

© Thalles Gomes Vieira · DidatiClick — Clique e Aprenda.

## Bloqueio de cópia (todas as páginas)

Todas as páginas incluem `assets/bloqueio.js`, que bloqueia seleção de texto, copiar/recortar, botão direito (e toque longo no celular) e arrastar imagens. Campos de digitação continuam livres. Não há marca d'água.

Páginas novas recebem o bloqueio sozinhas: a cada publicação no `main`, a automação `.github/workflows/bloqueio.yml` roda `tools/aplicar_bloqueio.py`, que inclui o bloqueio em toda página `.html` que ainda não o tenha (e não mexe nas que já têm). Se quiser, rode o script antes de publicar para a página já subir com o bloqueio.
