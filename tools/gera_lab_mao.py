"""Gera um Laboratório por livro da série Arduino na Mão (6º e 7º ano).

mao/lab_l1..l3.html saem de mao/lab_base.html (circuitos: LEDs, botões, som, servo, ultrassom);
mao/lab_l4.html sai de bancada/lab_base.html (o carrinho), com textos trocados para esta série.
Cada livro só enxerga as próprias missões. Rodar de novo sempre que um dos dois lab_base mudar:
    python3 tools/gera_lab_mao.py
"""
import re, pathlib

RAIZ = pathlib.Path(__file__).resolve().parent.parent
LIVROS = {
    1: ('Livro 1 · Primeiras luzes', ['pisca', 'semaforo', 'escuro', 'dado', 'livre1'],
        ['ard_botao', 'ard_distancia', 'ard_nota', 'ard_som', 'ard_silencio', 'ard_servo']),
    2: ('Livro 2 · Botões e sons', ['botao', 'campainha', 'gaveta', 'piano', 'reflexo', 'livre2'],
        ['ard_distancia', 'ard_servo']),
    3: ('Livro 3 · Coisas que se mexem', ['servo', 'cancela', 'estaciona', 'lixeira', 'comedouro', 'livre3'], []),
}
CARRO = ('Livro 4 · O primeiro carrinho', ['quadrado', 'parede', 'livre'])


def separa(base):
    a = base.index('const MISSOES=[') + len('const MISSOES=[')
    b = base.index('\n];', a)
    partes = re.split(r"\n(?= \{id:')", base[a:b])
    cab = partes[0]
    missoes = {re.match(r" \{id:'(\w+)'", m).group(1): m.rstrip().rstrip(',') for m in partes[1:]}
    return a, b, cab, missoes


def monta(base, grupo, ids):
    a, b, cab, missoes = separa(base)
    corpo = '\n'.join(re.sub(r"g:'[^']*'", "g:'%s'" % grupo, missoes[i], count=1) + ',' for i in ids)
    return base[:a] + cab.rstrip() + '\n' + corpo + base[b:]


base = (RAIZ / 'mao/lab_base.html').read_text(encoding='utf-8')
for n, (grupo, ids, esconde) in LIVROS.items():
    s = monta(base, grupo, ids)
    s = s.replace("location.hash.slice(1)||'pisca'", "location.hash.slice(1)||'%s'" % ids[0])
    s = s.replace('const ESCONDE=[];', 'const ESCONDE=%s;' % repr(esconde).replace(' ', ''))
    s = s.replace('<h1>Laboratório de Circuitos · Arduino na Mão</h1>', '<h1>Laboratório de Circuitos · Arduino na Mão · Livro %d</h1>' % n)
    s = s.replace('<title>Laboratório de Circuitos · DidatiClick</title>', '<title>Laboratório · Arduino na Mão · Livro %d · DidatiClick</title>' % n)
    (RAIZ / ('mao/lab_l%d.html' % n)).write_text(s, encoding='utf-8')
    print('mao/lab_l%d.html' % n, ids)

# Livro 4: o carrinho, a partir do laboratório da Bancada
car = (RAIZ / 'bancada/lab_base.html').read_text(encoding='utf-8')
grupo, ids = CARRO
s = monta(car, grupo, ids)
TROCA = [
    ("location.hash.slice(1)||'quadrado'", "location.hash.slice(1)||'quadrado'"),
    ('<h1>Laboratório da Bancada · Robótica na Bancada</h1>', '<h1>Laboratório do Carrinho · Arduino na Mão · Livro 4</h1>'),
    ('<title>Laboratório da Bancada · DidatiClick</title>', '<title>Laboratório · Arduino na Mão · Livro 4 · DidatiClick</title>'),
    ("'// Gerado pelo Laboratório da Bancada DidatiClick · Robótica na Bancada, Livro 2'", "'// Gerado pelo Laboratório do Carrinho DidatiClick · Arduino na Mão, Livro 4'"),
    ("(ligações do Livro 1, Módulo 4)", "(ligações do Livro 4, Módulo 2)"),
    ("(Livro 1, Módulo 5)", "(Livro 4, Módulo 3)"),
    ("(confira no Livro 3)", "(confira com o seu módulo)"),
    ("(calibre ESCURO e CLARO no Livro 3)", "(calibre ESCURO e CLARO com o seu sensor)"),
    ('#modo{min-height:34px;padding:0 8px;font-size:13px;display:none}', '#modo,#vt{display:none!important}'),
    ("const chave=id=>'dc-robo-'+id;", "const chave=id=>'dc-mao4-'+id;"),
]
for x, y in TROCA:
    assert x in s, x
    s = s.replace(x, y)
(RAIZ / 'mao/lab_l4.html').write_text(s, encoding='utf-8')
print('mao/lab_l4.html', ids)
