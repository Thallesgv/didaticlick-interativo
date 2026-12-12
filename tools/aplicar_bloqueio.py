#!/usr/bin/env python3
"""Inclui assets/bloqueio.js (bloqueio de seleção, cópia, botão direito e arrastar)
em toda página .html do site que ainda não o tenha.

Uso: python3 tools/aplicar_bloqueio.py [pasta]   (padrão: raiz do repositório)
Roda sozinho a cada publicação no main (.github/workflows/bloqueio.yml). Pula fragmentos sem </head>
(ex.: */src/*.html, que não são páginas servidas).
"""
import os, re, sys

TAG = '<script src="/didaticlick-interativo/assets/bloqueio.js"></script>'
MARCA = 'assets/bloqueio.js'
HEAD = re.compile(r'</head\s*>', re.I)

def main(raiz):
    mudou = 0
    for d, subs, arqs in os.walk(raiz):
        subs[:] = [s for s in subs if s not in ('.git', 'node_modules')]
        for a in arqs:
            if not a.lower().endswith(('.html', '.htm')):
                continue
            p = os.path.join(d, a)
            with open(p, 'rb') as f:
                b = f.read()
            try:
                t = b.decode('utf-8')
            except UnicodeDecodeError:
                continue
            if MARCA in t:
                continue
            m = HEAD.search(t)
            if not m:
                continue
            t = t[:m.start()] + TAG + t[m.start():]
            with open(p, 'wb') as f:
                f.write(t.encode('utf-8'))
            mudou += 1
    print(f'{mudou} página(s) receberam o bloqueio')

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
