#!/usr/bin/env python3
"""Gera um Laboratório de Robótica por livro a partir de robotica/lab_base.html.

Cada página robotica/lab_<livro>.html traz só as missões do seu livro, para que
quem tem um livro não veja a lista dos outros. Edite sempre lab_base.html e rode:
    python3 tools/gera_lab_robotica.py
"""
import json, os, re

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(RAIZ, 'robotica', 'lab_base.html')

A1 = ['reta', 'curva', 'triangulo', 'hexagono', 'entregador', 'quadrado', 'labirinto']
A2 = ['toque', 'parede', 'garagem', 'cores', 'linha', 'giro', 'aspirador']
A3 = ['contador', 'cruzamento', 'aleatorio', 'resgate', 'labirinto']
B1 = ['pseudo', 'ponto', 'diagonal', 'cronometro', 'roda', 'estrela5', 'circulo']
B2 = ['ligadesliga', 'proporcional', 'seguidor2', 'ruido', 'corrida']
B3 = ['odometro', 'grade', 'caminho', 'flor', 'resgate3']
B4 = ['poligono9', 'rodagrande', 'graficoparede', 'calibra', 'sensormente', 'fabrica']

# livro: (rótulo, [(grupo, ids)])  — "livre" entra sempre no fim
LIVROS = {
    'a1': ('Série A · Livro 1', [('Série A · Livro 1', A1)]),
    'a2': ('Série A · Livro 2', [('Série A · Livro 2', A2)]),
    'a3': ('Série A · Livro 3', [('Série A · Livro 3', A3)]),
    'a4': ('Série A · Caderno de Missões', [('Série A · Caderno de Missões', ['curva', 'hexagono', 'garagem', 'giro', 'cruzamento', 'resgate'])]),
    'a5': ('Série A · Guia do Professor', [('Série A · Livro 1', A1), ('Série A · Livro 2', A2), ('Série A · Livro 3', [i for i in A3 if i != 'labirinto'])]),
    'b1': ('Série B · Livro 1', [('Série B · Livro 1', B1)]),
    'b2': ('Série B · Livro 2', [('Série B · Livro 2', B2)]),
    'b3': ('Série B · Livro 3', [('Série B · Livro 3', B3)]),
    'b4': ('Série B · Livro 4', [('Série B · Livro 4', B4)]),
    'b5': ('Série B · Guia do Professor', [('Série B · Livro 1', B1), ('Série B · Livro 2', B2), ('Série B · Livro 3', B3), ('Série B · Livro 4', B4)]),
}


def main():
    s = open(BASE, encoding='utf-8').read()
    ini = s.index('const MISSOES=[\n') + len('const MISSOES=[\n')
    fim = s.index('\n];', ini)
    corpo = s[ini:fim]
    partes = re.split(r'\n(?= \{id:)', corpo)
    cab = [p for p in partes if not p.startswith(' {id:')]
    miss = {re.match(r" \{id:'(\w+)'", p).group(1): p for p in partes if p.startswith(' {id:')}
    mapa = {}
    for k, (rotulo, grupos) in LIVROS.items():
        out = []
        for g, ids in grupos + [('Livre', ['livre'])]:
            for i in ids:
                e = re.sub(r"g:'[^']*'", "g:'%s'" % g, miss[i], count=1).rstrip().rstrip(',')
                out.append(e)
                mapa.setdefault(i, k)
        t = s[:ini] + '\n'.join(cab) + ('\n' if cab else '') + ',\n'.join(out) + s[fim:]
        t = t.replace('<title>Laboratório de Robótica · DidatiClick</title>', '<title>Laboratório de Robótica · %s · DidatiClick</title>' % rotulo)
        t = t.replace('<h1>Laboratório de Robótica · Robótica e Programação</h1>', '<h1>Laboratório de Robótica · %s</h1>' % rotulo)
        t = t.replace('<!DOCTYPE html>\n', '<!DOCTYPE html>\n<!-- GERADO por tools/gera_lab_robotica.py a partir de lab_base.html: não edite aqui -->\n', 1)
        open(os.path.join(RAIZ, 'robotica', 'lab_%s.html' % k), 'w', encoding='utf-8').write(t)
    # lab.html antigo: leva cada missão para o Laboratório do seu livro (QR codes já impressos)
    red = '''<!DOCTYPE html>
<!-- GERADO por tools/gera_lab_robotica.py: não edite aqui -->
<html lang="pt-BR" translate="no"><head><meta charset="utf-8"><meta name="google" content="notranslate">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Laboratório de Robótica · DidatiClick</title>
<style>body{font-family:Poppins,system-ui,sans-serif;color:#0E2354;max-width:560px;margin:12vh auto;padding:0 20px;line-height:1.5}b{color:#F78D33}</style></head>
<body><p translate="no" style="font-size:22px;font-weight:700">Didati<b>Click</b></p>
<p>Cada livro tem o seu Laboratório de Robótica. Abra pelo QR code do seu livro.</p>
<script>const M=%s;const id=location.hash.slice(1);if(M[id])location.replace('lab_'+M[id]+'.html#'+id);</script>
</body></html>
''' % json.dumps(mapa, separators=(',', ':'))
    open(os.path.join(RAIZ, 'robotica', 'lab.html'), 'w', encoding='utf-8').write(red)
    print('gerados:', ', '.join('lab_%s.html' % k for k in LIVROS))


if __name__ == '__main__':
    main()
