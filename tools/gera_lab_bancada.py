"""Gera um Laboratório da Bancada por livro a partir de bancada/lab_base.html.

Cada bancada/lab_lN.html traz só as missões do Livro N (os QR codes do livro abrem essa página).
Rodar de novo sempre que lab_base.html mudar:  python3 tools/gera_lab_bancada.py
"""
import re, pathlib

RAIZ = pathlib.Path(__file__).resolve().parent.parent
LIVROS = {
    2: ('Livro 2 · Do Laboratório para o robô', ['quadrado', 'livre']),
    3: ('Livro 3 · Sensores na mão', ['garagem', 'parede', 'toque', 'cores', 'linha']),
    4: ('Livro 4 · Missões na pista', ['linha', 'cores']),
}

base = (RAIZ / 'bancada/lab_base.html').read_text(encoding='utf-8')
a = base.index('const MISSOES=[') + len('const MISSOES=[')
b = base.index('\n];', a)
partes = re.split(r"\n(?= \{id:')", base[a:b])
cab, missoes = partes[0], {re.match(r" \{id:'(\w+)'", m).group(1): m.rstrip().rstrip(',') for m in partes[1:]}

for n, (grupo, ids) in LIVROS.items():
    corpo = '\n'.join(re.sub(r"g:'[^']*'", "g:'%s'" % grupo, missoes[i], count=1) + ',' for i in ids)
    s = base[:a] + cab + '\n' + corpo + base[b:]
    s = s.replace("location.hash.slice(1)||'quadrado'", "location.hash.slice(1)||'%s'" % ids[0])
    s = s.replace('<h1>Laboratório da Bancada · Robótica na Bancada</h1>', '<h1>Laboratório da Bancada · Livro %d</h1>' % n)
    s = s.replace('<title>Laboratório da Bancada · DidatiClick</title>', '<title>Laboratório da Bancada · Livro %d · DidatiClick</title>' % n)
    (RAIZ / ('bancada/lab_l%d.html' % n)).write_text(s, encoding='utf-8')
    print('bancada/lab_l%d.html' % n, ids)
