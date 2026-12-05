// Robótica de Sucata (3º ao 5º ano): geradores de exercícios sorteados (suc/treino.html?l=<livro>&m=<módulo>).
const SUC_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const F = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d).toString().replace('.', ',');
  const LIV = {
    suc1: {
      T: ['A história da pilha', 'Pilha, fio e LED', 'Circuito aberto e fechado', 'A chave de clipe', 'A lanterna de rolo', 'Projeto: a casinha iluminada'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(1801, 2026); const s1 = 1900 - 1800; return a <= 1900
              ? { q: `Quantos anos se passaram de <b>1800</b> (a pilha de Volta) até <b>${a}</b>?`, a: a - 1800, exp: `${a} − 1800 = ${a - 1800} anos.` }
              : { q: `Quantos anos se passaram de <b>1800</b> (a pilha de Volta) até <b>${a}</b>?`, a: a - 1800, exp: `De 1800 até 1900: 100 anos. De 1900 até ${a}: ${a - 1900} anos. Somando: 100 + ${a - 1900} = ${a - 1800} anos.` }; }
          if (t == 1) { const n = R(2, 9); return { q: `Uma pilha de Volta tem <b>${n} andares</b>. Cada andar tem 3 peças (zinco, papelão e cobre). Quantas peças ela tem ao todo?`, a: 3 * n, exp: `${n} andares × 3 peças = ${3 * n} peças.` }; }
          const n = R(1, 6); return { q: `Cada andar da pilha de Volta dá <b>0,76 V</b>. Qual é a força de uma pilha com <b>${n} andares</b>? (em volts)`, a: +(0.76 * n).toFixed(2), tol: 0.01, exp: `${Array(n).fill('0,76').join(' + ')} = ${F(0.76 * n)} V.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const n = R(1, 6); return { q: `Qual é a força de <b>${n} pilha${n > 1 ? 's' : ''}</b> AA de 1,5 V em fila? (em volts)`, a: 1.5 * n, tol: 0.01, exp: `${Array(n).fill('1,5').join(' + ')} = ${F(1.5 * n)} V.` }; }
          if (t == 1) { const e = R(3, 12), p = P([2, 3, 4]); return { q: `A turma tem <b>${e} equipes</b>. Cada equipe usa <b>${p} pilhas</b>. Quantas pilhas é preciso comprar?`, a: e * p, exp: `${e} × ${p} = ${e * p} pilhas.` }; }
          const v = P([3, 4.5, 6, 7.5, 9]); return { q: `Quantas pilhas de 1,5 V em fila dão <b>${F(v)} V</b>?`, a: v / 1.5, exp: `Somando 1,5 até chegar em ${F(v)}: ${Array(v / 1.5).fill('1,5').join(' + ')} = ${F(v)}. São ${v / 1.5} pilhas.` };
        },
        3: () => {
          const t = R(0, 1);
          if (t == 0) { const n = R(8, 20), c = R(2, n - 2); return { q: `A turma testou <b>${n} objetos</b> no circuito. <b>${c}</b> acenderam o LED. Quantos eram isolantes?`, a: n - c, exp: `Os que não acenderam são isolantes: ${n} − ${c} = ${n - c}.` }; }
          const objs = [['clipe', 1], ['moeda', 1], ['papel-alumínio', 1], ['colher de metal', 1], ['chave de casa', 1], ['borracha', 0], ['palito de picolé', 0], ['tampinha de plástico', 0], ['folha de papel', 0], ['régua de plástico', 0], ['copo de vidro', 0]];
          const o = P(objs); return { q: `O objeto <b>${o[0]}</b> acende o LED quando fecha o buraco do circuito?`, a: o[1] ? 0 : 1, opts: ['sim, é condutor', 'não, é isolante'], exp: o[1] ? 'É de metal, e os metais são condutores.' : 'O material é isolante: não deixa a eletricidade passar.' };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const n = R(2, 5); return { q: `Cada chave pode estar aberta ou fechada. Com <b>${n} chave${n > 1 ? 's' : ''}</b>, quantas combinações existem?`, a: 2 ** n, exp: `${Array(n).fill('2').join(' × ')} = ${2 ** n}.` }; }
          const A = R(0, 1), B = R(0, 1), nm = v => v ? 'fechada' : 'aberta';
          if (t == 1) return { q: `Duas chaves <b>em fila</b>. A está <b>${nm(A)}</b> e B está <b>${nm(B)}</b>. O LED acende?`, a: A && B ? 0 : 1, opts: ['acende', 'fica apagado'], exp: 'Em fila, as duas precisam estar fechadas (A E B).' };
          return { q: `Duas chaves <b>lado a lado</b>. A está <b>${nm(A)}</b> e B está <b>${nm(B)}</b>. O LED acende?`, a: A || B ? 0 : 1, opts: ['acende', 'fica apagado'], exp: 'Lado a lado, basta uma fechada (A OU B).' };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const d = R(2, 30) * 10; return { q: `A mancha de luz mede a metade da distância até a parede. Com a lanterna a <b>${d} cm</b>, qual é o tamanho da mancha? (em cm)`, a: d / 2, exp: `${d} ÷ 2 = ${d / 2} cm.` }; }
          if (t == 1) { const m = R(5, 60); return { q: `Você quer uma mancha de luz de <b>${m} cm</b>. A que distância a lanterna deve ficar? (em cm)`, a: 2 * m, exp: `O dobro da mancha: ${m} × 2 = ${2 * m} cm. Confira: ${2 * m} ÷ 2 = ${m}.` }; }
          const objs = [['vidro da janela', 0], ['garrafa PET limpa', 0], ['papel vegetal', 1], ['papel de seda', 1], ['papelão', 2], ['madeira', 2], ['a sua mão', 2]];
          const o = P(objs); return { q: `<b>${o[0]}</b>: é transparente, translúcido ou opaco?`, a: o[1], opts: ['transparente', 'translúcido', 'opaco'], exp: ['A luz atravessa e dá para ver através.', 'Passa um pouco de luz, mas não dá para ver através.', 'A luz não passa e faz sombra.'][o[1]] };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const n = P([1, 2, 4, 5]); return { q: `As pilhas guardam <b>2000 mAh</b>. Cada LED gasta <b>20 mA</b>. Com <b>${n} LED${n > 1 ? 's' : ''}</b> acesos, quantas horas as pilhas duram?`, a: 2000 / (20 * n), exp: `Gasto: ${n} × 20 = ${20 * n} mA. Duração: 2000 ÷ ${20 * n} = ${2000 / (20 * n)} horas.` }; }
          if (t == 1) { const c = R(2, 8), f = P([20, 25, 30, 40]); return { q: `A casinha tem <b>${c} cômodos</b>. Cada chave precisa de <b>${f} cm</b> de fio. Quantos centímetros de fio para todas as chaves?`, a: c * f, exp: `${c} × ${f} = ${c * f} cm.` }; }
          const n = P([2, 4, 5]), hd = P([2, 3, 4]), H = 2000 / (20 * n); return { q: `Os <b>${n} LEDs</b> (20 mA cada) ficam acesos <b>${hd} horas por dia</b>. Por quantos dias inteiros as pilhas de 2000 mAh duram?`, a: Math.floor(H / hd), exp: `Gasto: ${n} × 20 = ${20 * n} mA. Horas: 2000 ÷ ${20 * n} = ${H}. Dias: ${H} ÷ ${hd} = ${Math.floor(H / hd)} e sobram ${H % hd} h. São ${Math.floor(H / hd)} dias inteiros.` };
        },
      },
    },
    suc2: {
      T: ['A história do motor', 'O motor e a pilha', 'O ventilador de garrafa', 'O robô que dança', 'O barquinho de hélice', 'Projeto: o brinquedo que gira'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(1901, 2026); return { q: `Quantos anos se passaram de <b>1821</b> (o motor de Faraday) até <b>${a}</b>?`, a: a - 1821, exp: `De 1821 até 1900: 79 anos. De 1900 até ${a}: ${a - 1900} anos. Somando: 79 + ${a - 1900} = ${a - 1821} anos.` }; }
          if (t == 1) { const v = R(2, 8) * 10; return { q: `No teste, cada 10 voltas de fio seguraram 1 clipe. Quantos clipes seguram <b>${v} voltas</b>?`, a: v / 10, exp: `${v} ÷ 10 = ${v / 10} clipes.` }; }
          const c2 = R(2, 6) * 2; return { q: `Com 2 pilhas, cada 10 voltas seguram 2 clipes. Quantas voltas para segurar <b>${c2} clipes</b>?`, a: c2 / 2 * 10, exp: `Grupos de 2 clipes: ${c2} ÷ 2 = ${c2 / 2}. Cada grupo precisa de 10 voltas: ${c2 / 2} × 10 = ${c2 / 2 * 10} voltas.` };
        },
        2: () => {
          const t = R(0, 2), v = P([30, 40, 50, 60, 80, 100, 120, 150]);
          if (t == 0) return { q: `O eixo dá <b>${v} voltas por segundo</b>. Quantas voltas em 1 minuto?`, a: v * 60, exp: `1 minuto = 60 segundos. ${v} × 60 = ${v * 60} voltas.` };
          if (t == 1) return { q: `Um motor deu <b>${v * 60} voltas</b> em 1 minuto. Quantas voltas por segundo?`, a: v, exp: `${v * 60} ÷ 60 = ${v} voltas por segundo.` };
          const m = R(2, 9); return { q: `Quantos segundos há em <b>${m} minutos</b>?`, a: m * 60, exp: `${m} × 60 = ${m * 60} segundos.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const n = R(2, 8); return { q: `Uma hélice tem <b>${n} pás</b> iguais. Que fração da volta fica para cada pá?`, a: 0, opts: [`1/${n}`, `${n}/1`, `1/${2 * n}`], exp: `A volta dividida em ${n} partes iguais: 1/${n}.` }; }
          if (t == 1) { const e = R(3, 12), n = R(2, 5); return { q: `A turma vai fazer <b>${e} ventiladores</b> de <b>${n} pás</b>. Quantas pás vão recortar?`, a: e * n, exp: `${e} × ${n} = ${e * n} pás.` }; }
          const a = P([2, 3, 4, 5, 6, 8]), b = P([2, 3, 4, 5, 6, 8].filter(x => x != a)); return { q: `Qual fração é maior: <b>1/${a}</b> ou <b>1/${b}</b>?`, a: 0, opts: [`1/${Math.min(a, b)}`, `1/${Math.max(a, b)}`], exp: `Com menos pedaços, cada pedaço é maior: 1/${Math.min(a, b)} é maior que 1/${Math.max(a, b)}.` };
        },
        4: () => {
          const t = R(0, 1), D = ['a frente', 'a direita', 'trás', 'a esquerda'];
          if (t == 0) { const k = R(1, 11); return { q: `A bailarina olha para a frente e gira <b>1/4 de volta</b> no sentido horário, <b>${k} vez${k > 1 ? 'es' : ''}</b>. Para onde ela olha no fim?`, a: k % 4, opts: D, exp: `${k} quartos de volta: ${Math.floor(k / 4)} volta(s) inteira(s) e sobram ${k % 4} quarto(s). Ela olha para ${D[k % 4]}.` }; }
          const p = R(2, 6), r = R(2, 6); return { q: `Uma coreografia tem <b>${p} passos</b> e é repetida <b>${r} vezes</b>. Quantos passos ao todo?`, a: p * r, exp: `${p} × ${r} = ${p * r} passos.` };
        },
        5: () => {
          const t = R(0, 2), v = P([10, 20, 25, 40, 50]);
          if (t == 0) { const m = R(1, 5); return { q: `O barco anda <b>${v} cm por segundo</b>. Quanto tempo leva para andar <b>${m} metro${m > 1 ? 's' : ''}</b>? (em segundos)`, a: m * 100 / v, tol: 0.01, exp: `${m} m = ${m * 100} cm. ${m * 100} ÷ ${v} = ${F(m * 100 / v)} segundos.` }; }
          if (t == 1) { const s = R(2, 12); return { q: `O barco anda <b>${v} cm por segundo</b>. Quantos centímetros anda em <b>${s} segundos</b>?`, a: v * s, exp: `${v} × ${s} = ${v * s} cm.` }; }
          const o = P([['garrafa PET fechada', 0], ['rolha', 0], ['bandeja de isopor', 0], ['pedra', 1], ['bloco de massinha', 1], ['moeda', 1]]);
          return { q: `<b>${o[0]}</b>: flutua ou afunda?`, a: o[1], opts: ['flutua', 'afunda'], exp: o[1] ? 'É mais pesado que a mesma quantidade de água: afunda.' : 'É leve ou guarda ar: flutua.' };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(10, 40), b = R(5, a - 1); return { q: `No gráfico, o pião deu <b>${a} voltas</b> e o carrossel <b>${b}</b>. Quantas voltas a mais deu o pião?`, a: a - b, exp: `${a} − ${b} = ${a - b} voltas.` }; }
          if (t == 1) { const v = R(5, 40); return { q: `Um brinquedo deu <b>${v} voltas em 10 segundos</b>. Quantas voltas daria em 1 minuto, no mesmo ritmo?`, a: v * 6, exp: `1 minuto tem 6 grupos de 10 segundos: 6 × ${v} = ${6 * v} voltas.` }; }
          const n = R(2, 8), pr = P([0.25, 0.5, 0.75]), m = P([5, 6, 8]); return { q: `A equipe comprou <b>${n} palitos</b> a R$ ${F(pr)} cada e um motorzinho de R$ ${m},00. Quanto gastou? (em reais)`, a: n * pr + m, tol: 0.01, exp: `Palitos: ${n} × ${F(pr)} = R$ ${F(n * pr)}. Total: ${F(n * pr)} + ${m} = R$ ${F(n * pr + m)}.` };
        },
      },
    },
    suc3: {
      T: ['A história das máquinas que desenham', 'O motor que treme', 'O copo e as canetinhas', 'Formas e rabiscos', 'Simetria nos desenhos', 'Projeto: a exposição dos robôs'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(1801, 2026); return { q: `Quantos anos se passaram de <b>1774</b> (o Desenhista pronto) até <b>${a}</b>?`, a: a - 1774, exp: `De 1774 até 1800: 26 anos. De 1800 até ${a}: ${a - 1800} anos. Somando: 26 + ${a - 1800} = ${a - 1774} anos.` }; }
          if (t == 1) { const x = R(0, 9), y1 = R(0, 4), y2 = R(y1 + 1, 9); return { q: `O lápis vai de <b>(${x}, ${y1})</b> até <b>(${x}, ${y2})</b>. Quantos quadradinhos ele anda?`, a: y2 - y1, exp: `A coluna não muda (${x}); a linha vai de ${y1} até ${y2}: ${y2} − ${y1} = ${y2 - y1} quadradinhos para cima.` }; }
          const x = R(0, 9), y = R(0, 9), w = P(['coluna', 'linha']); return { q: `No ponto <b>(${x}, ${y})</b>, qual é a <b>${w}</b>?`, a: w == 'coluna' ? x : y, exp: `O primeiro número é a coluna (${x}) e o segundo é a linha (${y}).` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const e = R(3, 9), m = R(2, 4); return { q: `A turma tem <b>${e} equipes</b>, cada uma com <b>${m} motores</b> que tremem. Quantos motores ao todo?`, a: e * m, exp: `${e} × ${m} = ${e * m} motores.` }; }
          if (t == 1) { const v = P([20, 30, 40, 50]), s = P([2, 5, 10, 30]); return { q: `O motor sacode o robô <b>${v} vezes por segundo</b>. Quantas sacudidas em <b>${s} segundos</b>?`, a: v * s, exp: `${v} × ${s} = ${v * s} sacudidas.` }; }
          const n = R(2, 9), g = P([3, 4, 5]); return { q: `Uma rolha pesa <b>${g} gramas</b>. Quanto pesam <b>${n} rolhas</b>? (em gramas)`, a: n * g, exp: `${n} × ${g} = ${n * g} gramas.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const r = R(3, 12); return { q: `A turma vai montar <b>${r} robôs</b> com 3 canetinhas cada. Quantas canetinhas?`, a: 3 * r, exp: `${r} × 3 = ${3 * r} canetinhas.` }; }
          if (t == 1) { const c = R(2, 10) * 3; return { q: `Há <b>${c} canetinhas</b>. Quantos robôs de 3 pernas dá para montar?`, a: c / 3, exp: `${c} ÷ 3 = ${c / 3} robôs.` }; }
          const l = R(4, 12); return { q: `As pontas das 3 canetinhas formam um triângulo de lados iguais, com <b>${l} cm</b> cada lado. Quanto mede o contorno?`, a: 3 * l, exp: `${l} + ${l} + ${l} = ${3 * l} cm.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(10, 40), b = R(5, 25); return { q: `A caixa de sapato mede <b>${a} cm</b> por <b>${b} cm</b>. Quanto mede a volta toda da borda?`, a: 2 * (a + b), exp: `${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} cm.` }; }
          if (t == 1) { const L = P(['O', 'C', 'D', 'U', 'L', 'B', 'S', 'Q']), f = ['O', 'D', 'B', 'Q'].includes(L); return { q: `A letra <b>${L}</b> tem alguma parte de linha fechada?`, a: f ? 0 : 1, opts: ['sim', 'não'], exp: f ? 'Ela tem uma parte que volta ao começo, fechando um espaço.' : 'Todas as linhas dela têm começo e fim separados: é aberta.' }; }
          const a = R(5, 15), b = R(5, 15), c = R(5, 15); return { q: `As 3 canetinhas fizeram <b>${a}</b>, <b>${b}</b> e <b>${c}</b> laços. Quantos ao todo?`, a: a + b + c, exp: `${a} + ${b} = ${a + b}; ${a + b} + ${c} = ${a + b + c} laços.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const d = R(1, 9); return { q: `Um ponto está a <b>${d} cm</b> do eixo de simetria. Qual é a distância entre ele e o gêmeo dele?`, a: 2 * d, exp: `O gêmeo fica a ${d} cm do outro lado: ${d} + ${d} = ${2 * d} cm.` }; }
          if (t == 1) { const e = R(4, 8), p = R(0, e - 1); return { q: `O eixo é a coluna <b>${e}</b>. Um ponto está na coluna <b>${p}</b>. Em que coluna fica o gêmeo?`, a: 2 * e - p, exp: `Distância até o eixo: ${e} − ${p} = ${e - p}. Do outro lado: ${e} + ${e - p} = ${2 * e - p}.` }; }
          const L = P(['A', 'H', 'M', 'T', 'V', 'W', 'O', 'X', 'F', 'R', 'G', 'J', 'L', 'P']), s = 'AHMTVWOX'.includes(L); return { q: `A letra <b>${L}</b> tem eixo de simetria de pé?`, a: s ? 0 : 1, opts: ['sim', 'não'], exp: s ? 'Dobrando de cima a baixo no meio, as metades se encaixam.' : 'Dobrando no meio, as metades ficam diferentes.' };
        },
        6: () => {
          const t = R(0, 2), v = P([2, 5, 10]);
          if (t == 0) { const e = R(2, 8); return { q: `No gráfico pictórico, cada estrela vale <b>${v} votos</b>. Um desenho tem <b>${e} estrelas</b>. Quantos votos?`, a: e * v, exp: `${e} × ${v} = ${e * v} votos.` }; }
          if (t == 1) { const e = R(2, 9); return { q: `Cada estrela vale <b>${v} votos</b>. Quantas estrelas para <b>${e * v} votos</b>?`, a: e, exp: `${e * v} ÷ ${v} = ${e} estrelas.` }; }
          const n = R(4, 12), w = P([20, 25, 30]); return { q: `Na exposição há <b>${n} desenhos</b> e cada um ocupa <b>${w} cm</b> do varal. Quantos centímetros de varal?`, a: n * w, exp: `${n} × ${w} = ${n * w} cm.` };
        },
      },
    },
    suc4: {
      T: ['As máquinas de Leonardo da Vinci', 'Engrenagens de tampinha', 'Contar voltas', 'Polias e elásticos', 'Mais rápido ou mais forte', 'Projeto: a roda-gigante'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(1453, 1519); return { q: `Leonardo nasceu em <b>1452</b>. Quantos anos ele tinha em <b>${a}</b>?`, a: a - 1452, exp: `${a} − 1452 = ${a - 1452} anos.` }; }
          if (t == 1) { const v = R(2, 9), e = P([3, 4, 6, 9]); return { q: `Um tambor enrola <b>${e} cm</b> de cabo por volta. Quanto enrola em <b>${v} voltas</b>? (em cm)`, a: v * e, exp: `${v} × ${e} = ${v * e} cm.` }; }
          const v = R(2, 9), e = P([3, 4, 5, 6, 9]); return { q: `Um tambor enrola <b>${e} cm</b> por volta. Quantas voltas para enrolar <b>${v * e} cm</b>?`, a: v, exp: `${v * e} ÷ ${e} = ${v} voltas.` };
        },
        2: () => {
          const t = R(0, 1);
          if (t == 0) { const n = R(2, 15); return { q: `Numa fila de engrenagens, a 1ª gira no sentido horário. Para que lado gira a <b>${n}ª</b>?`, a: n % 2 ? 0 : 1, opts: ['horário', 'anti-horário'], exp: `${n} é ${n % 2 ? 'ímpar: gira como a 1ª, no horário' : 'par: gira ao contrário da 1ª, no anti-horário'}.` }; }
          const n = R(2, 10) * 2; return { q: `Numa fila de <b>${n}</b> engrenagens, quantas giram no sentido horário (como a 1ª)?`, a: n / 2, exp: `As ímpares giram como a 1ª. De 1 a ${n}, metade é ímpar: ${n} ÷ 2 = ${n / 2}.` };
        },
        3: () => {
          const t = R(0, 2), b = P([8, 10, 12]), k = R(2, 4), a = b * k;
          if (t == 0) return { q: `Uma engrenagem de <b>${a} dentes</b> gira uma de <b>${b} dentes</b>. Quantas voltas a pequena dá para 1 volta da grande?`, a: k, exp: `${a} ÷ ${b} = ${k} voltas.` };
          if (t == 1) { const v = R(2, 6); return { q: `A grande (${a} dentes) gira a pequena (${b} dentes). Quantas voltas da pequena em <b>${v} voltas</b> da grande?`, a: k * v, exp: `Por volta da grande: ${a} ÷ ${b} = ${k}. Em ${v} voltas: ${v} × ${k} = ${k * v}.` }; }
          const v = R(2, 9); return { q: `Uma engrenagem de <b>${b} dentes</b> deu <b>${v} voltas</b>. Quantos dentes ela empurrou?`, a: b * v, exp: `${v} × ${b} = ${b * v} dentes.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const d = R(2, 10); return { q: `Uma tampa tem <b>${d} cm</b> de diâmetro. A volta dela mede um pouco mais de quanto? (3 diâmetros, em cm)`, a: 3 * d, exp: `3 × ${d} = ${3 * d} cm, e mais um pouquinho (cerca de ${F(3.14 * d, 1)} cm).` }; }
          if (t == 1) { const b = P([1, 2, 3]), k = R(2, 4), a = b * k; return { q: `Uma polia de <b>${a} cm</b> gira uma de <b>${b} cm</b>. Quantas voltas a pequena dá para cada volta da grande?`, a: k, exp: `${a} ÷ ${b} = ${k} voltas.` }; }
          const b = R(2, 6), k = R(2, 5); return { q: `Ache o número que falta: <b>${b * k} ÷ ? = ${k}</b>.`, a: b, exp: `${k} × ${b} = ${b * k}, então o número é ${b}.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const k = R(2, 5); return { q: `Sozinho, o motor levanta 100 g. Com engrenagens que deixam o giro <b>${k} vezes mais devagar</b>, quanto levanta? (em g)`, a: 100 * k, exp: `${k} × 100 = ${100 * k} g.` }; }
          if (t == 1) { const p = R(4, 15), k = P([2, 3, 4]); return { q: `Duas engrenagens têm juntas <b>${p * (k + 1)} dentes</b>. A grande tem <b>${k} vezes</b> os dentes da pequena. Quantos dentes tem a pequena?`, a: p, exp: `Partes: 1 + ${k} = ${k + 1}. Cada parte: ${p * (k + 1)} ÷ ${k + 1} = ${p}. A pequena tem ${p} e a grande ${k * p}.` }; }
          const a = R(2, 6), b = P([2, 3, 4]); return { q: `O guincho sobe <b>${a} cm</b> a cada 2 segundos. Quanto sobe em <b>${2 * b} segundos</b>? (em cm)`, a: a * b, exp: `${2 * b} segundos são ${b} vezes 2 segundos: ${b} × ${a} = ${a * b} cm.` };
        },
        6: () => {
          const t = R(0, 2), n = P([4, 5, 6, 8, 10, 12]);
          if (t == 0) { const T = n * R(3, 8); return { q: `A roda-gigante tem <b>${n} cabines</b> e dá 1 volta em <b>${T} segundos</b>. De quanto em quanto tempo chega uma cabine? (em s)`, a: T / n, exp: `${T} ÷ ${n} = ${T / n} segundos.` }; }
          if (t == 1) { const l = R(2, 4); return { q: `Com <b>${n} cabines</b> de <b>${l} lugares</b>, quantos bonecos cabem?`, a: n * l, exp: `${n} × ${l} = ${n * l} bonecos.` }; }
          const c = R(2, 5), b = R(2, 6); return { q: `Copinhos de <b>${c} cores</b> e <b>${b} bonecos</b>. De quantos jeitos escolho uma cabine e um boneco?`, a: c * b, exp: `${c} × ${b} = ${c * b} jeitos.` };
        },
      },
    },
    suc5: {
      T: ['Pascal e a força dos líquidos', 'Seringa empurra seringa', 'Medir em mL', 'O braço de seringas', 'A mão de canudos', 'Projeto: a garra da turma'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(1624, 1662); return { q: `Pascal nasceu em <b>1623</b>. Quantos anos ele tinha em <b>${a}</b>?`, a: a - 1623, exp: `${a} − 1623 = ${a - 1623} anos.` }; }
          if (t == 1) { const n = R(3, 12), j = R(2, 9) * 5; return { q: `A bola de Pascal tem <b>${n} furos</b> e cada jato mede <b>${j} cm</b>. Quanto dá a soma de todos os jatos? (em cm)`, a: n * j, exp: `O aperto chega igual a todos os furos: ${n} × ${j} = ${n * j} cm.` }; }
          const k = P([5, 10, 20]), f = R(2, 9); return { q: `Numa prensa, o pistão grosso empurra com <b>${k} vezes</b> a força do fino. Empurrando o fino com <b>${f} kg</b>, o grosso aguenta quantos kg?`, a: k * f, exp: `${k} × ${f} = ${k * f} kg.` };
        },
        2: () => {
          const t = R(0, 2), A = P([10, 20]);
          if (t == 0) { const e = R(1, A); return { q: `Com água, você empurrou <b>${e} mL</b> na seringa A. Quantos mL entram em B?`, a: e, exp: `A água não se espreme: o que sai de A entra em B. ${e} mL.` }; }
          if (t == 1) { const s = R(1, A - 1); return { q: `A seringa A tinha <b>${A} mL</b>. Você empurrou e sobraram <b>${s} mL</b>. Quantos mL foram para B?`, a: A - s, exp: `${A} − ? = ${s}. ${s} + ${A - s} = ${A}, então foram ${A - s} mL.` }; }
          const g = P([10, 20]), f = P([2, 5]); return { q: `A fina empurra <b>${f} mL</b> numa grossa de <b>${g} mL</b>. Que fração do caminho a grossa anda?`, a: 0, opts: [`1/${g / f}`, `1/${f}`, `${f}/${f}`, `${g}/${f}`], exp: `${f} de ${g}: ${g} ÷ ${f} = ${g / f}, então anda 1/${g / f} do caminho.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const l = R(2, 9); return { q: `Quantos mL têm <b>${l} L</b>?`, a: l * 1000, exp: `${l} × 1000 = ${l * 1000} mL.` }; }
          if (t == 1) { const s = P([5, 10, 20, 25, 50]), n = R(2, 20); return { q: `Quantas seringadas de <b>${s} mL</b> enchem um copo de <b>${s * n} mL</b>?`, a: n, exp: `${s * n} ÷ ${s} = ${n}. Conferindo: ${n} × ${s} = ${s * n}.` }; }
          const s = P([3, 5, 10, 20]), n = R(2, 9); return { q: `Você deu <b>${n} seringadas</b> de <b>${s} mL</b> num copo. Quantos mL tem no copo?`, a: n * s, exp: `${n} × ${s} = ${n * s} mL.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const m = R(1, 10); return { q: `Cada 1 mL na seringa azul levanta o braço <b>9 graus</b>. Quantos graus com <b>${m} mL</b>?`, a: 9 * m, exp: `${m} × 9 = ${9 * m} graus.` }; }
          if (t == 1) { const m = R(1, 10); return { q: `Com 9 graus por mL, quantos mL para o braço subir <b>${9 * m} graus</b>?`, a: m, exp: `${9 * m} ÷ 9 = ${m} mL. Conferindo: ${m} × 9 = ${9 * m}.` }; }
          const g = P([30, 45, 60, 90, 120, 135, 150]); return { q: `O braço está em <b>${g} graus</b>. Esse ângulo é:`, a: g < 90 ? 0 : g == 90 ? 1 : 2, opts: ['menor que o reto', 'reto', 'maior que o reto'], exp: `O ângulo reto tem 90 graus. ${g} ${g < 90 ? 'é menor' : g == 90 ? 'é o reto' : 'é maior'}.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const d = R(4, 9), k = R(2, 3); return { q: `Seu dedo mede <b>${d} cm</b>. Numa mão <b>${k} vezes</b> maior, quanto mede o dedo de canudo? (em cm)`, a: d * k, exp: `${d} × ${k} = ${d * k} cm.` }; }
          if (t == 1) { const a = R(2, 4), b = R(1, 3), c = R(1, 2); return { q: `Um dedo de canudo tem pedaços de <b>${a} cm</b>, <b>${b} cm</b> e <b>${c} cm</b>. Quanto mede o dedo todo? (em cm)`, a: a + b + c, exp: `${a} + ${b} + ${c} = ${a + b + c} cm.` }; }
          const n = R(1, 4), pol = R(0, 1); return { q: `Você puxa <b>${n}</b> dedo(s) de 3 juntas${pol ? ' e também o <b>polegar</b> (2 juntas)' : ''}. Quantas juntas dobram?`, a: 3 * n + 2 * pol, exp: `${n} × 3 = ${3 * n}${pol ? ` e ${3 * n} + 2 = ${3 * n + 2}` : ''} juntas.` };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const c = R(6, 10), v = R(2, 6); return { q: `Um algoritmo da garra tem <b>${c} comandos</b>. Repetindo <b>${v} vezes</b>, quantos comandos no total?`, a: c * v, exp: `${v} × ${c} = ${c * v} comandos.` }; }
          if (t == 1) { const n = R(3, 10), ch = R(0, 3); return { q: `Cada tampinha no copo vale 2 pontos e cada uma no chão tira 1 ponto. A equipe pôs <b>${n}</b> no copo e deixou cair <b>${ch}</b>. Quantos pontos?`, a: 2 * n - ch, exp: `${n} × 2 = ${2 * n}; ${2 * n} − ${ch} = ${2 * n - ch} pontos.` }; }
          const s = P([5, 6, 10, 12, 15, 20]); return { q: `A garra leva <b>${s} segundos</b> para levar uma tampinha e voltar. Quantas tampinhas em <b>1 minuto</b>?`, a: 60 / s, exp: `1 minuto = 60 s. 60 ÷ ${s} = ${60 / s} tampinhas.` };
        },
      },
    },
    suc6: {
      N: 'Seção',
      T: ['A sucata da turma', 'As peças para comprar', 'O orçamento', 'Montar com segurança', 'Ficha de cada projeto', 'Guardar e reaproveitar'],
      G: {
        1: () => {
          const t = R(0, 1), it = P([['rolos', 2], ['garrafas', 2], ['tampinhas', 8], ['copinhos', 3], ['canudos', 5]]), e = R(2, 8);
          if (t == 0) return { q: `Cada equipe precisa de <b>${it[1]} ${it[0]}</b>. Quantos para <b>${e} equipes</b>?`, a: it[1] * e, exp: `${it[1]} × ${e} = ${it[1] * e}.` };
          const m = it[1] * e, c = R(0, m - 1); return { q: `A turma precisa de <b>${m} ${it[0]}</b> e já tem <b>${c}</b>. Quantos faltam?`, a: m - c, exp: `${m} − ${c} = ${m - c}.` };
        },
        2: () => {
          const t = R(0, 1), pc = P([['pilhas', 350], ['LEDs', 50], ['motorzinhos', 490], ['seringas', 120], ['bastões de cola', 80]]), n = R(2, 9);
          const v = x => (x / 100).toFixed(2).replace('.', ',');
          if (t == 0) return { q: `Quanto custam <b>${n} ${pc[0]}</b> de <b>R$ ${v(pc[1])}</b>? (em reais)`, a: n * pc[1] / 100, tol: 0.001, exp: `${n} × ${v(pc[1])} = R$ ${v(n * pc[1])}.` };
          const pago = Math.ceil(n * pc[1] / 1000) * 10; return { q: `Comprei <b>${n} ${pc[0]}</b> de R$ ${v(pc[1])} e paguei com <b>R$ ${pago},00</b>. Qual o troco? (em reais)`, a: (pago * 100 - n * pc[1]) / 100, tol: 0.001, exp: `Compra: ${n} × ${v(pc[1])} = ${v(n * pc[1])}. Troco: ${pago},00 − ${v(n * pc[1])} = R$ ${v(pago * 100 - n * pc[1])}.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const q = R(3, 6), e = R(4, 9); return { q: `<b>${q * e} alunos</b> em equipes de <b>${q}</b>. Quantas equipes?`, a: e, exp: `${q * e} ÷ ${q} = ${e}. Conferindo: ${e} × ${q} = ${q * e}.` }; }
          if (t == 1) { const v = R(10, 90) * 10; return { q: `Quanto é <b>10%</b> de <b>R$ ${v},00</b>? (em reais)`, a: v / 10, exp: `10% é a décima parte: ${v} ÷ 10 = ${v / 10}.` }; }
          const q = P([4, 5]), e = R(5, 8), r = R(1, q - 1), a = q * e + r; return { q: `<b>${a} alunos</b> em equipes de <b>${q}</b>. Qual o resto da divisão?`, a: r, exp: `${a} ÷ ${q} = ${e}, resto ${r} (${e} × ${q} = ${q * e}).` };
        },
        4: () => {
          const t = R(0, 1);
          if (t == 0) { const f = P([['O LED pode ficar sem resistor.', 1], ['A cola quente é trabalho do adulto.', 0], ['Pode ligar o projeto na tomada.', 1], ['Seringas sempre sem agulha.', 0], ['Pode misturar pilha nova com velha.', 1], ['Pilha que vazou: não tocar.', 0]]); return { q: `Verdadeiro ou falso: "${f[0]}"`, a: f[1], opts: ['verdadeiro', 'falso'], exp: f[1] ? 'Falso: é uma regra de segurança.' : 'Verdadeiro: é uma regra de segurança.' }; }
          const n = R(2, 6); return { q: `Cada pilha AA tem 1,5 volt. Quantos volts têm <b>${n} pilhas</b> em fila?`, a: 1.5 * n, tol: 0.001, exp: `${n} × 1,5 = ${F(1.5 * n, 1)} volts.` };
        },
        5: () => {
          const t = R(0, 1);
          if (t == 0) { const m = R(61, 240); return { q: `<b>${m} minutos</b> são quantas horas inteiras? (o resto fica em minutos)`, a: Math.floor(m / 60), exp: `${Math.floor(m / 60)} × 60 = ${Math.floor(m / 60) * 60}; sobram ${m % 60} min.` }; }
          const a = P([30, 40, 45, 90, 100]), b = P([30, 40, 45, 90, 100]); return { q: `Um projeto leva <b>${a} min</b> e outro <b>${b} min</b>. Quanto tempo os dois juntos?`, a: a + b, exp: `${a} + ${b} = ${a + b} minutos.` };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const g = P([20, 40, 50, 80, 100, 200, 250]); return { q: `Uma pilha de <b>2000 mAh</b> com um aparelho que gasta <b>${g} mA</b> dura quantas horas?`, a: 2000 / g, exp: `2000 ÷ ${g} = ${2000 / g} horas.` }; }
          if (t == 1) { const h = R(2, 12); return { q: `<b>${h} horas</b> são quantos minutos?`, a: 60 * h, exp: `${h} × 60 = ${60 * h} minutos.` }; }
          const d = R(3, 8), tem = R(0, d - 1); return { q: `A caixa deve ter <b>${d}</b> seringas e tem <b>${tem}</b>. Quantas faltam?`, a: d - tem, exp: `${d} − ${tem} = ${d - tem}.` };
        },
      },
    },
  };
  // alternativas: o gerador devolve o índice; a página compara com o texto
  for (const k in LIV) for (const m in LIV[k].G) { const g = LIV[k].G[m]; LIV[k].G[m] = () => { const r = g(); if (r.opts && typeof r.a == 'number') r.a = r.opts[r.a]; return r; }; }
  return LIV;
})();
