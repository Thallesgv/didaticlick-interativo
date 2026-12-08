#!/usr/bin/env python3
"""Gera o Laboratório da Visão (série "Robôs que veem e ouvem") para cada livro.

Junta tools/visao/base.html + cena.js (imagens, sons e pontos do corpo de exemplo, análise de cores, som)
+ lab.js (blocos, interpretador, missões). Cada visao/lab_vN.html mostra só as missões do seu livro.
Rodar de novo sempre que um desses arquivos mudar:
    python3 tools/gera_lab_visao.py
"""
import json, pathlib
RAIZ = pathlib.Path(__file__).resolve().parent.parent
T = RAIZ / 'tools' / 'visao'
L1 = ['centro', 'semaforo', 'achar', 'segue', 'contar', 'livre_cor']
L2 = ['treino', 'lixeira', 'duvida', 'moda', 'livre_aprende']
L3 = ['maoalto', 'angulo', 'agacha', 'polichinelo', 'imita', 'postura', 'livre_pose']
L4 = ['volume', 'palmas', 'tons', 'comandos', 'assistente', 'livre_som']
LIVROS = {
    'v1': ('Livro 1 · Como a máquina enxerga', L1),
    'v2': ('Livro 2 · A máquina que aprende com exemplos', L2),
    'v3': ('Livro 3 · O corpo em pontos', L3),
    'v4': ('Livro 4 · A máquina que ouve', L4),
    'v5': ('Caderno de Projetos', L1 + L2 + L3 + L4),
    'v6': ('Guia do Professor', L1 + L2 + L3 + L4),
}
base = (T / 'base.html').read_text(encoding='utf-8')
cena = (T / 'cena.js').read_text(encoding='utf-8')
lab = (T / 'lab.js').read_text(encoding='utf-8')
mapa = {}
for k, (rot, ids) in LIVROS.items():
    s = base.replace('__ROTULO__', rot).replace('__LIVRO__', json.dumps({'rot': rot, 'ids': ids}, ensure_ascii=False))
    s = s.replace('__CENA__', cena).replace('__LAB__', lab)
    s = s.replace('<!DOCTYPE html>\n', '<!DOCTYPE html>\n<!-- GERADO por tools/gera_lab_visao.py a partir de tools/visao/: não edite aqui -->\n', 1)
    (RAIZ / 'visao' / ('lab_%s.html' % k)).write_text(s, encoding='utf-8')
    for i in ids:
        mapa.setdefault(i, k)
red = '''<!DOCTYPE html>
<!-- GERADO por tools/gera_lab_visao.py: não edite aqui -->
<html lang="pt-BR" translate="no"><head><meta charset="utf-8"><meta name="google" content="notranslate">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Laboratório da Visão · DidatiClick</title>
<style>body{font-family:Poppins,system-ui,sans-serif;color:#0E2354;max-width:560px;margin:12vh auto;padding:0 20px;line-height:1.5}b{color:#F78D33}</style></head>
<body><p translate="no" style="font-size:22px;font-weight:700">Didati<b>Click</b></p>
<p>Cada livro da série Robôs que veem e ouvem tem o seu Laboratório da Visão. Abra pelo QR code do seu livro.</p>
<script>const M=%s;const id=location.hash.slice(1);if(M[id])location.replace('lab_'+M[id]+'.html#'+id);</script>
</body></html>
''' % json.dumps(mapa, separators=(',', ':'))
(RAIZ / 'visao' / 'lab.html').write_text(red, encoding='utf-8')
print('gerados:', ', '.join('lab_%s.html' % k for k in LIVROS))
