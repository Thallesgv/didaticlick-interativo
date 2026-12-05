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
  };
  // alternativas: o gerador devolve o índice; a página compara com o texto
  for (const k in LIV) for (const m in LIV[k].G) { const g = LIV[k].G[m]; LIV[k].G[m] = () => { const r = g(); if (r.opts && typeof r.a == 'number') r.a = r.opts[r.a]; return r; }; }
  return LIV;
})();
