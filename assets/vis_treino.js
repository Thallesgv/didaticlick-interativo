// Robôs que veem e ouvem (Trilha Programação · Aprofundamento): exercícios sorteados (visao/treino.html?l=<livro>&m=<módulo>).
const VIS_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const F = (v, d = 1) => (Math.round(v * 10 ** d) / 10 ** d).toString().replace('.', ',');
  const M = n => n.toLocaleString('pt-BR');
  const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [20, 21, 29], [7, 24, 25]];
  const CORES = [['vermelho', [255, 0, 0]], ['verde', [0, 255, 0]], ['azul', [0, 0, 255]], ['amarelo', [255, 255, 0]], ['branco', [255, 255, 255]], ['preto', [0, 0, 0]], ['ciano', [0, 255, 255]], ['magenta', [255, 0, 255]]];
  const mist = (a) => a.sort(() => Math.random() - .5);
  const g = {
    // ---------- Livro 1 ----------
    v1m1: () => {
      const t = R(0, 2);
      if (t == 0) { const n = P([100, 120, 176, 200, 250]); return { q: `Uma imagem quadrada tem <b>${n}</b> pixels de largura e ${n} de altura. Quantos pixels ela tem?`, a: n * n, exp: `Largura × altura: ${n} × ${n} = ${M(n * n)} pixels.` }; }
      if (t == 1) { const [a, b] = P([[1861, 1957], [1957, 1975], [1878, 1957], [1861, 1975]]); return { q: `Quantos anos se passaram de <b>${a}</b> até <b>${b}</b>?`, a: b - a, exp: `${b} − ${a} = ${b - a} anos.` }; }
      const s = P([10, 20, 23, 30]), n = P([2, 5, 10, 30]); return { q: `Uma câmera antiga levava <b>${s} s</b> para gravar uma foto. Quanto tempo para ${n} fotos, em segundos?`, a: s * n, exp: `${n} × ${s} = ${s * n} s.` };
    },
    v1m2: () => {
      const t = R(0, 2), W = P([320, 160, 640, 100]), H = W * 3 / 4;
      if (t == 0) return { q: `Uma imagem tem <b>${W}</b> colunas e <b>${H}</b> linhas. Qual é o x do centro?`, a: W / 2, exp: `O centro fica no meio da largura: ${W} ÷ 2 = ${W / 2}.` };
      if (t == 1) { const x = R(1, W - 2); return { q: `Na imagem de 320 colunas (x de 0 a 319), um pixel está em <b>x = ${Math.min(x, 319)}</b>. Quantos pixels há à direita dele na mesma linha?`, a: 319 - Math.min(x, 319), exp: `O último é o 319: 319 − ${Math.min(x, 319)} = ${319 - Math.min(x, 319)}.` }; }
      const y1 = R(10, 100), d = R(10, 120); return { q: `Na imagem, o y cresce para <b>baixo</b>. A bola A está em y = ${y1} e a bola B em y = ${y1 + d}. Qual está mais alta na foto?`, opts: ['A', 'B'], a: 'A', exp: `Quanto menor o y, mais perto do topo: ${y1} < ${y1 + d}, então A está mais alta.` };
    },
    v1m3: () => {
      const t = R(0, 2);
      if (t == 0) { const [n, c] = P(CORES); return { q: `Um pixel tem <b>R = ${c[0]}, G = ${c[1]}, B = ${c[2]}</b>. Que cor ele mostra?`, opts: mist(CORES.map(x => x[0]).filter(x => x != n).slice(0, 3).concat([n])), a: n, exp: `Vermelho + verde dá amarelo, verde + azul dá ciano, vermelho + azul dá magenta; tudo 255 é branco e tudo 0 é preto. Aqui: ${n}.` }; }
      if (t == 1) { const W = P([320, 100, 200]), H = W * 3 / 4; return { q: `Quantos números o computador guarda para uma imagem RGB de <b>${W} × ${H}</b>?`, a: 3 * W * H, exp: `${W} × ${H} = ${M(W * H)} pixels; cada um tem 3 números: ${M(W * H)} × 3 = ${M(3 * W * H)}.` }; }
      const v = R(1, 8) * 32 - 1; return { q: `Num canal de cor, qual a diferença entre o máximo (255) e o valor <b>${v}</b>?`, a: 255 - v, exp: `255 − ${v} = ${255 - v}.` };
    },
    v1m4: () => {
      const t = R(0, 1), tot = P([1000, 2000, 4000, 76800]);
      if (t == 0) { const p = P([5, 10, 12.5, 20, 25, 40]), n = tot * p / 100; return { q: `Numa imagem de <b>${M(tot)}</b> pixels, <b>${M(n)}</b> são laranja. Que porcentagem da imagem é laranja?`, a: p, tol: 0.05, exp: `${M(n)} ÷ ${M(tot)} = ${F(p / 100, 3)}; × 100 = ${F(p)}%.` }; }
      const p = P([1, 2, 5, 10]); return { q: `A máscara só aceita a cor se ela ocupar pelo menos <b>${p}%</b> de uma imagem de ${M(tot)} pixels. Quantos pixels, no mínimo?`, a: tot * p / 100, exp: `${p}% de ${M(tot)} = ${M(tot)} × ${p} ÷ 100 = ${M(tot * p / 100)}.` };
    },
    v1m5: () => {
      const t = R(0, 1), x = R(10, 310);
      if (t == 0) return { q: `A bola está em <b>x = ${x}</b> e o meio da imagem é 160. Qual é o erro (x − 160)?`, a: x - 160, neg: true, exp: `${x} − 160 = ${x - 160}. ${x < 160 ? 'Negativo: a bola está à esquerda.' : x > 160 ? 'Positivo: a bola está à direita.' : 'Zero: no meio.'}` };
      const k = P([0.2, 0.5, 1]); return { q: `O robô gira <b>ganho × erro</b>, com ganho ${F(k)}. A bola está em x = ${x}. Quanto ele gira?`, a: k * (x - 160), neg: true, tol: 0.01, exp: `Erro: ${x} − 160 = ${x - 160}; ${F(k)} × ${x - 160} = ${F(k * (x - 160))}.` };
    },
    v1m6: () => {
      const n = R(5, 8), lim = P([20, 30, 50]), s = Array.from({ length: n }, () => P([3, 8, 12, 25, 40, 55, 80, 120])), c = s.filter(v => v >= lim).length;
      return { q: `O balde de tinta achou manchas com estes tamanhos (em pixels): <b>${s.join(', ')}</b>. Só contam manchas com pelo menos <b>${lim}</b> pixels. Quantos objetos?`, a: c, exp: `Maiores ou iguais a ${lim}: ${s.filter(v => v >= lim).join(', ') || 'nenhuma'}. Total: ${c}.` };
    },
    // ---------- Livro 2 ----------
    v2m1: () => { const [a, b, c] = P(TRI), x = R(0, 50), y = R(0, 50); return { q: `Dois exemplos estão nos pontos <b>(${x}, ${y})</b> e <b>(${x + a}, ${y + b})</b>. Qual a distância entre eles?`, a: c, exp: `Diferenças: ${a} e ${b}. Pitágoras: ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}; raiz de ${c * c} = ${c}.` }; },
    v2m2: () => {
      const k = P([3, 5, 7]), a = R(Math.ceil(k / 2), k), cl = P([['plástico', 'papel'], ['maçã', 'laranja'], ['gato', 'cachorro']]);
      if (R(0, 1)) return { q: `Com k = ${k}, os vizinhos mais próximos são <b>${a} ${cl[0]}</b> e <b>${k - a} ${cl[1]}</b>. Qual a certeza da máquina, em %? (1 casa)`, a: Math.round(a / k * 1000) / 10, tol: 0.06, exp: `${a} votos de ${k}: ${a} ÷ ${k} × 100 ≈ ${F(a / k * 100)}%.` };
      return { q: `Com k = ${k}, os vizinhos são <b>${a} ${cl[0]}</b> e <b>${k - a} ${cl[1]}</b>. Qual é a resposta?`, opts: [cl[0], cl[1]], a: cl[0], exp: `Ganha quem tem mais votos: ${a} contra ${k - a}.` };
    },
    v2m3: () => { const tot = P([20, 25, 40, 50, 80]), ac = R(Math.floor(tot / 2), tot); return { q: `A máquina acertou <b>${ac}</b> de <b>${tot}</b> fotos do teste. Qual a porcentagem de acerto? (1 casa)`, a: Math.round(ac / tot * 1000) / 10, tol: 0.06, exp: `${ac} ÷ ${tot} = ${F(ac / tot, 3)}; × 100 = ${F(ac / tot * 100)}%.` }; },
    v2m4: () => {
      const a = R(8, 15), b = R(0, 4), c = R(0, 4), d = R(8, 15), tot = a + b + c + d;
      if (R(0, 1)) return { q: `Tabela de erros: plástico reconhecido como plástico <b>${a}</b>, como papel <b>${b}</b>; papel como plástico <b>${c}</b>, como papel <b>${d}</b>. Quantos erros ao todo?`, a: b + c, exp: `Erros são as casas fora da diagonal: ${b} + ${c} = ${b + c}.` };
      return { q: `Na mesma ideia: ${a} + ${d} acertos e ${b} + ${c} erros. Qual a porcentagem de <b>erro</b>? (1 casa)`, a: Math.round((b + c) / tot * 1000) / 10, tol: 0.06, exp: `Total ${tot}; erros ${b + c}; ${b + c} ÷ ${tot} × 100 ≈ ${F((b + c) / tot * 100)}%.` };
    },
    v2m5: () => { const lim = P([60, 70, 80]), c = P([40, 55, 60, 67, 75, 80, 100]), m = P(['plástico', 'papel', 'metal', 'orgânico']); const r = c >= lim ? 'abre a tampa de ' + m : 'pede ajuda'; return { q: `A lixeira reconheceu <b>${m}</b> com certeza de <b>${c}%</b>. Ela só abre a tampa se a certeza for pelo menos ${lim}%. O que ela faz?`, opts: ['abre a tampa de ' + m, 'pede ajuda'], a: r, exp: `${c} ${c >= lim ? '≥' : '<'} ${lim}: ${r}.` }; },
    v2m6: () => {
      const t = R(0, 1), h = R(0, 35) * 10;
      if (t == 0) return { q: `A matiz da camiseta é <b>${h}°</b> no círculo cromático. Qual a matiz da cor complementar (do lado oposto)?`, a: (h + 180) % 360, exp: `Lado oposto = mais 180°: ${h} + 180 = ${h + 180}${h + 180 >= 360 ? '; passou de 360, tira 360: ' + ((h + 180) % 360) : ''}.` };
      const h2 = R(0, 35) * 10, d = Math.abs(h - h2), r = Math.min(d, 360 - d); return { q: `Duas roupas têm matizes <b>${h}°</b> e <b>${h2}°</b>. Qual a distância entre elas no círculo (o caminho mais curto)?`, a: r, exp: `|${h} − ${h2}| = ${d}; pelo outro lado 360 − ${d} = ${360 - d}. O menor: ${r}°.` };
    },
    // ---------- Livro 3 ----------
    v3m1: () => {
      const t = R(0, 1);
      if (t == 0) { const p = P([[0, 'nariz'], [11, 'ombro'], [13, 'cotovelo'], [15, 'punho'], [23, 'quadril'], [25, 'joelho'], [27, 'tornozelo']]); return { q: `No detector de 33 pontos, que parte do corpo é o ponto <b>${p[0]}</b>?`, opts: mist(['nariz', 'ombro', 'cotovelo', 'punho', 'quadril', 'joelho', 'tornozelo'].filter(x => x != p[1]).slice(0, 3).concat([p[1]])), a: p[1], exp: `0 nariz, 11/12 ombros, 13/14 cotovelos, 15/16 punhos, 23/24 quadris, 25/26 joelhos, 27/28 tornozelos. Ponto ${p[0]}: ${p[1]}.` }; }
      const n = R(2, 30); return { q: `O detector dá x e y para cada um dos 33 pontos. Quantos números ele entrega para <b>${n}</b> quadros de vídeo?`, a: 66 * n, exp: `Por quadro: 33 × 2 = 66 números; ${n} × 66 = ${M(66 * n)}.` };
    },
    v3m2: () => {
      if (R(0, 1)) { const [a, b, c] = P(TRI), x = R(50, 150), y = R(50, 150); return { q: `O ombro está em <b>(${x}, ${y})</b> e o punho em <b>(${x + a}, ${y + b})</b>. Qual a distância entre eles?`, a: c, exp: `Diferenças ${a} e ${b}; ${a}² + ${b}² = ${c * c}; raiz = ${c}.` }; }
      const a = R(30, 150), b = R(10, 170 - a); return { q: `Num triângulo, dois ângulos medem <b>${a}°</b> e <b>${b}°</b>. Quanto mede o terceiro?`, a: 180 - a - b, exp: `Os três somam 180°: 180 − ${a} − ${b} = ${180 - a - b}°.` };
    },
    v3m3: () => { const lim = 100, s = Array.from({ length: R(5, 8) }, () => P([85, 88, 92, 96, 105, 120, 135, 140])), c = s.filter(v => v < lim).length; return { q: `O ângulo do joelho no ponto mais baixo de cada agachamento foi: <b>${s.join('°, ')}°</b>. Conta como bom se ficar abaixo de ${lim}°. Quantos bons?`, a: c, exp: `Abaixo de ${lim}: ${s.filter(v => v < lim).join(', ') || 'nenhum'}. Total: ${c}.` }; },
    v3m4: () => { const s = Array.from({ length: R(6, 10) }, () => P(['C', 'B'])); let est = 'B', n = 0; s.forEach(v => { if (v == 'C' && est == 'B') est = 'C'; else if (v == 'B' && est == 'C') { est = 'B'; n++; } }); return { q: `Os braços foram vistos assim, quadro a quadro (C = em cima, B = embaixo), começando embaixo: <b>${s.join(' ')}</b>. Um polichinelo conta quando os braços sobem e voltam a descer. Quantos?`, a: n, exp: `A variável guarda "em cima" ou "embaixo" e conta a cada volta de C para B. Resultado: ${n}.` }; },
    v3m5: () => {
      if (R(0, 1)) { const a = R(0, 18) * 10, b = R(0, 18) * 10, d = Math.abs(a - b); return { q: `O braço do robô está em <b>${a}°</b> e precisa ir para <b>${b}°</b>, girando a 60° por segundo. Quantos segundos leva? (1 casa)`, a: Math.round(d / 60 * 10) / 10, tol: 0.06, exp: `Diferença ${d}°; ${d} ÷ 60 ≈ ${F(d / 60)} s.` }; }
      const a = P([0, 45, 90, 135, 180]), r = { 0: 'para baixo', 45: 'meio para baixo', 90: 'reto para o lado', 135: 'meio para cima', 180: 'para cima' }; return { q: `O braço do robô está em <b>${a}°</b> (0° é para baixo). Como ele está?`, opts: Object.values(r), a: r[a], exp: `0° para baixo, 90° para o lado, 180° para cima. ${a}°: ${r[a]}.` };
    },
    v3m6: () => { const s = Array.from({ length: R(6, 10) }, () => P([150, 155, 158, 162, 168, 172, 178])), c = s.filter(v => v < 160).length; return { q: `O ângulo do quadril (ombro, quadril, joelho) foi medido a cada minuto: <b>${s.join('°, ')}°</b>. Abaixo de 160° é postura curvada. Em quantos minutos o alerta tocou?`, a: c, exp: `Abaixo de 160: ${s.filter(v => v < 160).join(', ') || 'nenhum'}. Total: ${c} de ${s.length}.` }; },
    // ---------- Livro 4 ----------
    v4m1: () => {
      if (R(0, 1)) { const t = P([0.5, 1, 2, 3, 5]); return { q: `O microfone mede o som <b>16 000</b> vezes por segundo. Quantas amostras em <b>${F(t)} s</b>?`, a: 16000 * t, exp: `16 000 × ${F(t)} = ${M(16000 * t)}.` }; }
      const T = P([2, 4, 5, 10, 20]); return { q: `Uma onda se repete a cada <b>${T} ms</b>. Qual a frequência em hertz?`, a: 1000 / T, exp: `1 s = 1000 ms; 1000 ÷ ${T} = ${1000 / T} ondas por segundo = ${1000 / T} Hz.` };
    },
    v4m2: () => { const s = Array.from({ length: R(10, 14) }, () => P([5, 10, 20, 35, 45, 60, 80, 90])); let arm = true, n = 0; s.forEach(v => { if (arm && v > 50) { n++; arm = false; } else if (!arm && v < 30) arm = true; }); return { q: `O volume, quadro a quadro, foi: <b>${s.join(', ')}</b>. Conta uma palma quando passa de 50; só conta de novo depois de cair abaixo de 30. Quantas palmas?`, a: n, exp: `Seguindo a regra dos dois limites (50 para contar, 30 para rearmar): ${n}.` }; },
    v4m3: () => {
      const t = R(0, 2), f = P([110, 220, 300, 440, 600, 880, 1200]);
      if (t == 0) { const ms = P([10, 20, 50, 100]); return { q: `Quantas ondas de <b>${f} Hz</b> cabem em <b>${ms} ms</b>?`, a: f * ms / 1000, tol: 0.01, exp: `${f} ondas por segundo; ${ms} ms = ${ms / 1000} s; ${f} × ${String(ms / 1000).replace('.', ',')} = ${F(f * ms / 1000)}.` }; }
      if (t == 1) return { q: `Qual a frequência da nota uma <b>oitava acima</b> de ${f} Hz?`, a: 2 * f, exp: `Uma oitava acima dobra a frequência: 2 × ${f} = ${2 * f} Hz.` };
      return { q: `O robô vira à esquerda se a frequência for menor que 700 Hz e à direita se for maior. Tocou <b>${f} Hz</b>. Para onde ele vira?`, opts: ['esquerda', 'direita'], a: f < 700 ? 'esquerda' : 'direita', exp: `${f} ${f < 700 ? '<' : '>'} 700.` };
    },
    v4m4: () => { const k = R(5, 80); return { q: `O espectro divide 16 000 Hz em 1024 faixas, cada uma com 16 000 ÷ 1024 = 15,625 Hz. Que frequência fica na faixa número <b>${k}</b>? (1 casa)`, a: Math.round(k * 15.625 * 10) / 10, tol: 0.06, exp: `${k} × 15,625 = ${F(k * 15.625)} Hz.` }; },
    v4m5: () => {
      const dirs = ['norte', 'leste', 'sul', 'oeste'], s = Array.from({ length: R(3, 6) }, () => P(['esquerda', 'direita', 'frente'])); let d = 0; s.forEach(c => { if (c == 'direita') d = (d + 1) % 4; if (c == 'esquerda') d = (d + 3) % 4; });
      return { q: `O robô começa virado para o <b>norte</b> e ouve: <b>${s.join(', ')}</b>. "esquerda" e "direita" giram 90°; "frente" não muda a direção. Para onde ele termina virado?`, opts: dirs.slice(), a: dirs[d], exp: `Direita gira norte → leste → sul → oeste; esquerda gira ao contrário. Final: ${dirs[d]}.` };
    },
    v4m6: () => {
      if (R(0, 1)) { const t = P([1, 2, 2.5, 5]); return { q: `Cada quadro de som tem 1024 amostras (64 ms). Quantos quadros cabem em <b>${F(t)} s</b>? (1 casa)`, a: Math.round(t * 1000 / 64 * 10) / 10, tol: 0.06, exp: `${F(t)} s = ${t * 1000} ms; ${t * 1000} ÷ 64 ≈ ${F(t * 1000 / 64)}.` }; }
      const h = R(6, 20), m = R(0, 59); return { q: `Perguntaram "que horas são" às <b>${h}h${String(m).padStart(2, '0')}</b>. Quantos minutos faltam para as ${h + 1}h?`, a: 60 - m, exp: `60 − ${m} = ${60 - m}.` };
    },
  };
  const L = (T, fs, N) => ({ T, G: Object.fromEntries(fs.map((f, i) => [i + 1, f])), N });
  const pick = a => () => P(a)();
  return {
    vis1: L(['A história da imagem digital', 'Pixels: a imagem é uma tabela', 'Cores em números', 'Achar uma cor', 'O robô que segue a bola', 'Contar objetos'], [g.v1m1, g.v1m2, g.v1m3, g.v1m4, g.v1m5, g.v1m6]),
    vis2: L(['Aprender com exemplos', 'Treino e teste', 'A porcentagem de acerto', 'Por que a máquina erra', 'A lixeira da coleta seletiva', 'O consultor de moda'], [g.v2m1, g.v2m2, g.v2m3, g.v2m4, g.v2m5, g.v2m6]),
    vis3: L(['O corpo em pontos', 'Distância e ângulo', 'O treinador de academia', 'Contar movimentos', 'O robô que imita', 'Postura e cuidado'], [g.v3m1, g.v3m2, g.v3m3, g.v3m4, g.v3m5, g.v3m6]),
    vis4: L(['O som é uma onda', 'Contar palmas', 'Grave e agudo', 'O espectro', 'O robô que obedece', 'O assistente da turma'], [g.v4m1, g.v4m2, g.v4m3, g.v4m4, g.v4m5, g.v4m6]),
    vis5: L(['Projetos com cores', 'Projetos que aprendem', 'Projetos com o corpo', 'Projetos com som', 'Planejar projetos maiores', 'A Feira de IA'],
      [pick([g.v1m2, g.v1m3, g.v1m4, g.v1m5, g.v1m6]), pick([g.v2m1, g.v2m2, g.v2m3, g.v2m5, g.v2m6]), pick([g.v3m2, g.v3m3, g.v3m4, g.v3m5, g.v3m6]), pick([g.v4m1, g.v4m2, g.v4m3, g.v4m5]),
       pick([g.v1m5, g.v2m5, g.v3m3, g.v4m3, g.v4m5]), pick([g.v2m3, g.v2m4])], 'Seção'),
  };
})();
