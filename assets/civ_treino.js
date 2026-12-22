// A Matemática das Civilizações: geradores de exercícios sorteados (civ/treino.html?l=<livro>&m=<módulo>).
const CIV_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const F = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('pt-BR', { maximumFractionDigits: d });
  const NOM = { 1: 'traço', 10: 'peia', 100: 'rolo de corda', 1000: 'flor de lótus', 10000: 'dedo dobrado', 100000: 'girino' };
  const VAL = [100000, 10000, 1000, 100, 10, 1];
  const parts = n => VAL.map(v => { const q = Math.floor(n / v); n -= q * v; return [v, q]; }).filter(p => p[1]);
  const dobros = n => { const r = []; for (let v = 1 << 10; v >= 1; v >>= 1) if (n >= v) { r.push(v); n -= v; } return r; };
  return {
    civ1: {
      T: ['Os hieróglifos', 'O hierático', 'Multiplicar dobrando', 'Frações unitárias e o hekat', 'A tabela 2/n', 'O rolo de couro', 'Os problemas de "aha"', 'O pesu', 'Os 100 pães em escada', 'O côvado e as áreas', 'O seked', 'Os volumes', 'O calendário'],
      G: {
        1: () => {
          if (R(0, 1)) { const n = R(11, 99999), p = parts(n); return { q: `Na parede do celeiro há: ${p.map(x => `<b>${x[1]}</b> × ${NOM[x[0]]}`).join(', ')}. Que número é?`, a: n, exp: p.map(x => `${x[1]} × ${x[0]}`).join(' + ') + ` = ${n}.` }; }
          const n = R(11, 9999), p = parts(n), s = p.reduce((a, x) => a + x[1], 0); return { q: `Quantos sinais o escriba desenha para escrever <b>${n}</b> em hieróglifos?`, a: s, exp: p.map(x => `${x[1]} ${NOM[x[0]]}${x[1] > 1 ? 's' : ''}`).join(' + ') + ` = ${s} sinais (é a soma dos algarismos).` };
        },
        2: () => {
          const n = R(101, 99999), d = String(n).split('').map(Number), h = d.filter(x => x > 0).length, g = d.reduce((a, b) => a + b, 0);
          return R(0, 1) ? { q: `Quantos sinais o número <b>${n}</b> usa em hierático (um sinal por algarismo diferente de zero)?`, a: h, exp: `Algarismos não nulos de ${n}: ${d.filter(x => x).join(', ')}. São ${h} sinais.` }
            : { q: `Quantos sinais a mais os hieróglifos gastam que o hierático para escrever <b>${n}</b>?`, a: g - h, exp: `Hieróglifos: ${d.join(' + ')} = ${g}. Hierático: ${h}. Diferença: ${g - h}.` };
        },
        3: () => {
          const a = R(11, 63), b = R(3, 40), ds = dobros(a);
          return { q: `Faça <b>${a} × ${b}</b> dobrando. (Dica: escreva ${a} como soma de 1, 2, 4, 8, 16, 32...)`, a: a * b, exp: `${a} = ${ds.join(' + ')}. Linhas: ${ds.map(v => v * b).join(' + ')} = ${a * b}.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const k = R(2, 6), s = 64 - 64 / 2 ** k; return { q: `Quanto falta, em 64 avos de hekat, para completar 1 hekat depois de somar 1/2 + 1/4 + ... até 1/${2 ** k}?`, a: 64 / 2 ** k, exp: `A soma dá ${s}/64; falta ${64 / 2 ** k}/64 = 1/${2 ** k}.` }; }
          if (t == 1) { const f = P([2, 4, 8, 16, 32, 64]); return { q: `Quantos litros tem 1/${f} de hekat (1 hekat ≈ 4,8 L)?`, a: +(4.8 / f).toFixed(3), tol: 0.01, exp: `4,8 ÷ ${f} ≈ ${F(4.8 / f, 3)} L.` }; }
          const f = P([2, 4, 8, 16, 32, 64]); return { q: `Quantos ro tem 1/${f} de hekat (1 ro = 1/320 de hekat)?`, a: 320 / f, exp: `320 ÷ ${f} = ${320 / f} ro.` };
        },
        5: () => {
          const k = R(3, 33), n = 3 * k; return R(0, 1) ? { q: `Pela regra dos múltiplos de 3, 2/${n} = 1/x + 1/y com x < y. Quanto vale <b>x</b>?`, a: 2 * k, exp: `n = 3 × ${k}; x = 2 × ${k} = ${2 * k} e y = 6 × ${k} = ${6 * k}.` }
            : { q: `Pela regra dos múltiplos de 3, 2/${n} = 1/x + 1/y com x < y. Quanto vale <b>y</b>?`, a: 6 * k, exp: `n = 3 × ${k}; x = ${2 * k} e y = 6 × ${k} = ${6 * k}.` };
        },
        6: () => {
          const n = R(2, 20); return { q: `Pela regra do rolo, 1/${n + 1} + 1/x = 1/${n}. Quanto vale x?`, a: n * (n + 1), exp: `x = ${n} × ${n + 1} = ${n * (n + 1)}. Confira: ${n}/${n * (n + 1)} + 1/${n * (n + 1)} = ${n + 1}/${n * (n + 1)} = 1/${n}.` };
        },
        7: () => {
          const k = R(2, 9), m = R(2, 12), x = k * m, t = x + m; return { q: `Um aha e ${k == 2 ? 'a sua metade' : 'o seu 1/' + k}, juntos, dão <b>${t}</b>. Qual é o aha?`, a: x, exp: `Chute ${k}: ${k} + 1 = ${k + 1}. ${t} ÷ ${k + 1} = ${m}. aha = ${k} × ${m} = ${x}.` };
        },
        8: () => {
          const t = R(0, 2), g = R(2, 20), p = R(5, 40), q = R(5, 50);
          if (t == 0) return { q: `Com <b>${g} hekats</b> e pesu <b>${p}</b>, quantos pães saem?`, a: g * p, exp: `${g} × ${p} = ${g * p}.` };
          if (t == 1) return { q: `<b>${g * p}</b> pães de pesu ${p} gastam quantos hekats?`, a: g, exp: `${g * p} ÷ ${p} = ${g}.` };
          return { q: `Troque <b>${g * p}</b> pães de pesu ${p} por pães de pesu ${q}. Quantos pães?`, a: g * q, exp: `${g * p} ÷ ${p} = ${g} hekats; ${g} × ${q} = ${g * q}.` };
        },
        9: () => {
          const n = R(3, 6), a = R(1, 10), d = R(1, 8), T = n * a + d * n * (n - 1) / 2;
          return { q: `Repartir <b>${T}</b> pães entre ${n} pessoas em PA de razão ${d}. Quanto recebe quem recebe menos?`, a: a, exp: `${n}a + ${d} × ${n * (n - 1) / 2} = ${T}; ${n}a = ${n * a}; a = ${a}.` };
        },
        10: () => {
          const t = R(0, 3), a = R(2, 12), b = R(2, 12), z = R(1, a);
          if (t == 0) return { q: `Área de um campo triangular de base ${a} khet e altura ${b} khet, em setat.`, a: a * b / 2, exp: `${a} × ${b} ÷ 2 = ${F(a * b / 2)}.` };
          if (t == 1) return { q: `Área de um trapézio de lados ${a} e ${z} khet e altura ${b} khet, em setat.`, a: (a + z) / 2 * b, exp: `(${a} + ${z}) ÷ 2 × ${b} = ${F((a + z) / 2 * b)}.` };
          if (t == 2) { const d = 9 * R(1, 4); return { q: `Pela regra do escriba, qual a área de um círculo de diâmetro ${d}?`, a: (d * 8 / 9) ** 2, exp: `${d} − ${d / 9} = ${d * 8 / 9}; ${d * 8 / 9}² = ${(d * 8 / 9) ** 2}.` }; }
          const p = R(2, 20); return { q: `Quantos dedos tem ${p} palmos?`, a: 4 * p, exp: `${p} × 4 = ${4 * p}.` };
        },
        11: () => {
          if (R(0, 1)) { const h = 7 * R(10, 40), s = P([4, 5, 5.5, 6, 7]), m = h / 7 * s; return { q: `Pirâmide de base <b>${F(2 * m)}</b> côvados e altura <b>${h}</b>. Qual o seked, em palmos?`, a: s, tol: 0.01, exp: `Meia base ${F(m)}; ${F(m)} ÷ ${h} × 7 = ${F(s)}.` }; }
          const s = P([4, 5, 5.5, 7]), m = 7 * R(5, 30) / 7 * s * 2 / 2, h = m * 7 / s; return { q: `Seked ${F(s)} palmos e meia base de ${F(m)} côvados. Qual a altura?`, a: h, tol: 0.05, exp: `a = ${F(m)} × 7 ÷ ${F(s)} = ${F(h)}.` };
        },
        12: () => {
          if (R(0, 1)) { const a = R(2, 10), t = R(0, a), h = 3 * R(1, 5); return { q: `Tronco de pirâmide: base ${a}, topo ${t}, altura ${h}. Volume?`, a: h / 3 * (a * a + a * t + t * t), exp: `${h} ÷ 3 × (${a * a} + ${a * t} + ${t * t}) = ${h / 3} × ${a * a + a * t + t * t} = ${h / 3 * (a * a + a * t + t * t)}.` }; }
          const d = 9 * R(1, 2), h = R(2, 12); return { q: `Celeiro de diâmetro ${d} e altura ${h}, pela regra do escriba. Volume em côvados cúbicos?`, a: (d * 8 / 9) ** 2 * h, exp: `(${d * 8 / 9})² = ${(d * 8 / 9) ** 2}; × ${h} = ${(d * 8 / 9) ** 2 * h}.` };
        },
        13: () => {
          const t = R(0, 1);
          if (t == 0) { const n = 4 * R(2, 100); return { q: `Sem ano bissexto, quantos dias o calendário egípcio atrasa em <b>${n}</b> anos?`, a: n / 4, exp: `${n} × ¼ = ${n / 4}.` }; }
          const h = P([10, 10.5, 11, 12, 13, 13.5, 14]); return { q: `Uma noite tem ${F(h, 1)} horas das nossas. Quantos minutos dura cada uma das 12 horas egípcias dessa noite?`, a: h * 60 / 12, tol: 0.01, exp: `${F(h, 1)} × 60 ÷ 12 = ${F(h * 5, 1)} min.` };
        },
      },
    },
  };
})();
