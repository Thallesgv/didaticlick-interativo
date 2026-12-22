// Mão na Obra · Projetos STEAM Maker: geradores de exercícios sorteados (mno/treino.html?l=<livro>&m=<módulo>).
const MNO_LIV = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const F = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('pt-BR', { maximumFractionDigits: d });
  const LIV = {
    st6: {
      T: ['Calor e temperatura', 'Os caminhos do calor', 'Medir direito', 'Isolantes', 'Projeto em escala', 'Montar a versão 1', 'Testar e refazer', 'Feira Maker'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(-15, -1), b = R(1, 30); return { q: `De manhã fazia <b>${a} °C</b>; à tarde, <b>${b} °C</b>. Quantos graus a temperatura subiu?`, a: b - a, exp: `De ${a} até 0: ${-a}; de 0 até ${b}: ${b}; ${-a} + ${b} = ${b - a} °C.` }; }
          if (t == 1) { const a = R(-25, -5), b = R(1, 10); return { q: `O congelador está a <b>${a} °C</b> e a geladeira a <b>${b} °C</b>. Quantos graus de diferença?`, a: b - a, exp: `${-a} + ${b} = ${b - a} °C.` }; }
          const a = R(15, 40), b = R(2, 14); return { q: `A água estava a <b>${a} °C</b> e esfriou <b>${b} °C</b>. Qual a temperatura agora?`, a: a - b, exp: `${a} − ${b} = ${a - b} °C.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(20, 28), d = R(5, 20); return { q: `Uma lata foi de <b>${a} °C</b> a <b>${a + d} °C</b> ao sol. Quanto subiu?`, a: d, exp: `${a + d} − ${a} = ${d} °C.` }; }
          if (t == 1) { const b = R(3, 8), k = P([2, 3]); return { q: `A lata branca subiu <b>${b} °C</b> e a preta <b>${b * k} °C</b>. Quantas vezes a preta subiu mais?`, a: k, exp: `${b * k} ÷ ${b} = ${k}.` }; }
          const d = P([6, 9, 12, 15, 18]), m = P([30, 60]); return { q: `Uma lata subiu <b>${d} °C</b> em <b>${m} minutos</b>. Quanto, em média, por minuto?`, a: d / m, tol: 0.001, exp: `${d} ÷ ${m} = ${F(d / m)} °C por minuto.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const m = R(22, 34), a = R(-2, 2), b = -a; const v = [m + a, m, m + b]; return { q: `Três termômetros marcaram <b>${v.join(' °C, ')} °C</b>. Qual é a média?`, a: m, exp: `${v.join(' + ')} = ${3 * m}; ${3 * m} ÷ 3 = ${m} °C.` }; }
          if (t == 1) { const a = R(-10, 5), b = R(1, 6); return { q: `A temperatura estava em <b>${a} °C</b> e caiu <b>${b}</b> graus. Quanto ficou?`, a: a - b, exp: `${a} − ${b} = ${a - b} °C.` }; }
          const a = R(18, 27), b = R(18, 27); return { q: `Às 14 h fazia <b>${a} °C</b>; às 18 h, <b>${b} °C</b>. Qual foi a variação (use sinal de menos se caiu)?`, a: b - a, exp: `${b} − ${a} = ${b - a} °C.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(10, 30), b = R(8, 20); return { q: `Qual a área do teto de uma maquete de <b>${a} cm × ${b} cm</b>, em cm²?`, a: a * b, exp: `${a} × ${b} = ${a * b} cm².` }; }
          if (t == 1) { const f = R(38, 45), d = R(2, 9); return { q: `Um copo de água morna foi de <b>${f} °C</b> a <b>${f - d} °C</b> em 20 minutos. Quanto perdeu?`, a: d, exp: `${f} − ${f - d} = ${d} °C.` }; }
          const A = R(3, 9) * 100, b = 240; return { q: `Quantas bandejas de isopor de <b>240 cm²</b> são precisas, no mínimo, para cobrir <b>${A} cm²</b>?`, a: Math.ceil(A / b), exp: `${A} ÷ 240 ≈ ${F(A / b)}; arredonda para cima: ${Math.ceil(A / b)}.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const m = P([2, 3, 4, 5, 6, 8, 10, 12.5, 15]); return { q: `Na escala <b>1 : 50</b>, quanto mede na maquete (em cm) uma parede de <b>${F(m)} m</b>?`, a: m * 100 / 50, exp: `${F(m)} m = ${F(m * 100)} cm; ${F(m * 100)} ÷ 50 = ${F(m * 2)} cm.` }; }
          if (t == 1) { const c = R(1, 12); return { q: `Uma peça mede <b>${c} cm</b> na maquete (1 : 50). Quanto mede de verdade, em metros?`, a: c * 50 / 100, exp: `${c} × 50 = ${c * 50} cm = ${F(c / 2)} m.` }; }
          const s = P([2, 5, 10]), b = P([20, 30, 40, 50, 60]); return { q: `Uma vareta de 10 cm faz sombra de <b>${s} cm</b>. Quantos cm de parede um beiral de <b>${b} cm</b> deixa na sombra?`, a: 10 / s * b, exp: `10 ÷ ${s} = ${F(10 / s)}; ${F(10 / s)} × ${b} = ${F(10 / s * b)} cm.` };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const m = R(30, 38), a = R(-1, 1); const v = [m + a, m - a, m]; return { q: `A maquete marcou <b>${v.join(', ')} °C</b> em três dias. Qual é a média?`, a: m, exp: `${v.join(' + ')} = ${3 * m}; ÷ 3 = ${m} °C.` }; }
          if (t == 1) { const ar = R(24, 29), d = R(3, 11); return { q: `Ar na sombra <b>${ar} °C</b>; maquete <b>${ar + d} °C</b>. Quantos graus acima do ar?`, a: d, exp: `${ar + d} − ${ar} = ${d} °C.` }; }
          const a = R(3, 6), b = R(2, 4), n = R(2, 6); return { q: `A maquete tem <b>${n}</b> janelas de <b>${a} cm × ${b} cm</b>. Quanto plástico, em cm²?`, a: n * a * b, exp: `${a} × ${b} = ${a * b}; × ${n} = ${n * a * b} cm².` };
        },
        7: () => {
          const t = R(0, 1);
          if (t == 0) { const e0 = P([8, 10, 12, 16, 20]), p = P([25, 50, 75]), e1 = e0 * (100 - p) / 100; return { q: `O excesso caiu de <b>${e0} °C</b> para <b>${F(e1)} °C</b>. Qual a melhora em %?`, a: p, exp: `${e0} − ${F(e1)} = ${F(e0 - e1)}; ${F(e0 - e1)} ÷ ${e0} = ${F(p / 100)} → ${p}%.` }; }
          const ar = R(24, 28), c = ar + 10, v = ar + R(2, 7); return { q: `Ar <b>${ar} °C</b>, controle <b>${c} °C</b>, versão 2 <b>${v} °C</b>. Em quantos % o excesso caiu?`, a: (10 - (v - ar)) * 10, exp: `Excessos: 10 e ${v - ar}; caiu ${10 - (v - ar)}; ${10 - (v - ar)} ÷ 10 → ${(10 - (v - ar)) * 10}%.` };
        },
        8: () => {
          const t = R(0, 2);
          if (t == 0) { const m = R(2, 6); return { q: `Um pitch de <b>${m} minutos</b> tem quantos segundos?`, a: m * 60, exp: `${m} × 60 = ${m * 60} s.` }; }
          if (t == 1) { const A = P([60, 75, 90, 120]), p = P([3, 4, 5]); return { q: `O forro tem <b>${A} m²</b> e cada placa de 0,5 m² custa <b>R$ ${p}</b>. Quanto custa o forro?`, a: A / 0.5 * p, exp: `${A} ÷ 0,5 = ${A * 2} placas; × ${p} = R$ ${A * 2 * p}.` }; }
          const A = P([70, 90, 110, 130]), l = 40; return { q: `Uma lata de tinta pinta <b>40 m²</b>. Quantas latas, no mínimo, para <b>${A} m²</b>?`, a: Math.ceil(A / l), exp: `${A} ÷ 40 = ${F(A / l)}; arredonda para cima: ${Math.ceil(A / l)}.` };
        },
      },
    },
    st5: {
      T: ['Desmontar um brinquedo', 'O came', 'O gráfico do movimento', 'Biela e engrenagens', 'Personagem e caixa', 'Montar a versão 1', 'Testar e refazer', 'Feira Maker'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const v = R(20, 80), s = P([1, 2, 3]); return { q: `Uma criança dá 1 volta a cada <b>${s} s</b>. Quantos segundos levam <b>${v} voltas</b>?`, a: v * s, exp: `${v} × ${s} = ${v * s} s.` }; }
          if (t == 1) { const a = R(1700, 1800), b = R(1950, 2026); return { q: `Quantos anos se passaram de <b>${a}</b> até <b>${b}</b>?`, a: b - a, exp: `${b} − ${a} = ${b - a} anos.` }; }
          const x = R(8, 20), y = R(6, 15); return { q: `A base da caixa mede <b>${x} cm × ${y} cm</b>. Qual é a área da base, em cm²?`, a: x * y, exp: `${x} × ${y} = ${x * y} cm².` };
        },
        2: () => {
          const t = R(0, 2), r = P([2, 2.5, 3, 3.5, 4, 5]), e = P([0.5, 1, 1.5]);
          if (t == 0) return { q: `Came redondo de raio <b>${F(r)} cm</b>, com o furo a <b>${F(e)} cm</b> do centro. Qual é a MAIOR altura do seguidor, a partir do eixo?`, a: r + e, exp: `${F(r)} + ${F(e)} = ${F(r + e)} cm.` };
          if (t == 1) return { q: `Came redondo de raio <b>${F(r)} cm</b>, com o furo a <b>${F(e)} cm</b> do centro. Quantos cm o seguidor sobe?`, a: 2 * e, exp: `Mais baixo ${F(r - e)}; mais alto ${F(r + e)}; ${F(r + e)} − ${F(r - e)} = ${F(2 * e)} cm (o dobro do furo).` };
          const s = P([1, 2, 3, 4, 5]); return { q: `Para o seguidor subir <b>${s} cm</b>, a quantos cm do centro fica o furo de um came redondo?`, a: s / 2, exp: `O seguidor sobe o dobro do furo: ${s} ÷ 2 = ${F(s / 2)} cm.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const f = P([[1, 2], [1, 4], [3, 4], [1, 8], [3, 8], [5, 8], [1, 3], [2, 3]]); return { q: `Quantos graus tem <b>${f[0]}/${f[1]}</b> de volta?`, a: 360 / f[1] * f[0], exp: `360 ÷ ${f[1]} = ${F(360 / f[1])}; × ${f[0]} = ${F(360 / f[1] * f[0])}°.` }; }
          if (t == 1) { const v = R(2, 6) + P([0, 0.5]); return { q: `O came deu <b>${F(v)} voltas</b>. Quantos graus ele girou?`, a: v * 360, exp: `${F(v)} × 360 = ${F(v * 360)}°.` }; }
          const a = P([45, 90, 135, 180, 270]); return { q: `Quantos passos de 45° cabem em <b>${a}°</b>?`, a: a / 45, exp: `${a} ÷ 45 = ${a / 45}.` };
        },
        4: () => {
          const t = R(0, 3);
          if (t == 0) { const r = P([0.5, 1, 1.5, 2, 2.5, 3]); return { q: `O pino da biela está a <b>${F(r)} cm</b> do eixo. Quantos cm a peça vai e vem?`, a: 2 * r, exp: `2 × ${F(r)} = ${F(2 * r)} cm.` }; }
          if (t == 1) { const a = P([6, 8, 10, 12, 15]), k = P([2, 3, 4]); return { q: `Engrenagens de <b>${a}</b> e <b>${a * k}</b> dentes. Quantas voltas a pequena dá para a grande dar 1?`, a: k, exp: `${a * k} ÷ ${a} = ${k} voltas.` }; }
          if (t == 2) { const a = P([10, 12, 15]), k = P([2, 3]), v = R(2, 8) * k; return { q: `Engrenagens de <b>${a}</b> e <b>${a * k}</b> dentes. A pequena deu <b>${v} voltas</b>. Quantas voltas deu a grande?`, a: v / k, exp: `${v} × ${a} = ${v * a} dentes; ${v * a} ÷ ${a * k} = ${F(v / k)} voltas.` }; }
          const d = R(2, 20); return { q: `Um círculo tem <b>${d} cm</b> de diâmetro. Quanto mede a circunferência, usando π ≈ 3,14? (duas casas)`, a: +(3.14 * d).toFixed(2), tol: 0.01, exp: `3,14 × ${d} = ${F(3.14 * d)} cm.` };
        },
        5: () => {
          const t = R(0, 2), a = R(8, 20), b = R(5, 15), c = R(5, 15);
          if (t == 0) return { q: `Qual é o volume de uma caixa de <b>${a} × ${b} × ${c} cm</b>, em cm³?`, a: a * b * c, exp: `${a} × ${b} × ${c} = ${a * b * c} cm³.` };
          if (t == 1) return { q: `Quanto papelão (área total, em cm²) gasta uma caixa fechada de <b>${a} × ${b} × ${c} cm</b>?`, a: 2 * (a * b + a * c + b * c), exp: `2 × (${a * b} + ${a * c} + ${b * c}) = 2 × ${a * b + a * c + b * c} = ${2 * (a * b + a * c + b * c)} cm².` };
          const e = P([5, 10, 20]), m = R(3, 30); return { q: `Na escala <b>1 : ${e}</b>, quanto mede no desenho uma aresta de <b>${m} cm</b>? (duas casas)`, a: +(m / e).toFixed(2), tol: 0.01, exp: `${m} ÷ ${e} = ${F(m / e)} cm.` };
        },
        6: () => {
          const t = R(0, 2), x = [R(0, 8), R(0, 8), R(0, 8)], s = x.reduce((a, b) => a + b, 0);
          if (t == 0) return { q: `Travadas em três testes: <b>${x.join(', ')}</b>. Qual é a média? (uma casa)`, a: +(s / 3).toFixed(1), tol: 0.1, exp: `${x.join(' + ')} = ${s}; ${s} ÷ 3 ≈ ${F(s / 3, 1)}.` };
          if (t == 1) { const d = R(10, 20), n = P([30, 50, 70, 100]); return { q: `10 voltas levam <b>${d} s</b>. Quantos segundos levam <b>${n} voltas</b>?`, a: d * n / 10, exp: `${n} ÷ 10 = ${n / 10}; ${n / 10} × ${d} = ${d * n / 10} s.` }; }
          const tr = R(1, 10), v = P([50, 100, 150, 200]); return { q: `Em <b>${v} voltas</b> houve <b>${tr} travadas</b>. Que porcentagem das voltas travou?`, a: tr / v * 100, exp: `${tr} ÷ ${v} = ${F(tr / v, 3)} → ${F(tr / v * 100)}%.` };
        },
        7: () => {
          const a = R(4, 12), b = R(0, a - 1);
          return { q: `Antes <b>${a} travadas</b>, depois <b>${b}</b>. Qual foi a melhora em %? (uma casa)`, a: +((a - b) / a * 100).toFixed(1), tol: 0.1, exp: `${a} − ${b} = ${a - b}; ${a - b} ÷ ${a} ≈ ${F((a - b) / a, 3)}; × 100 ≈ ${F((a - b) / a * 100, 1)}%.` };
        },
        8: () => {
          const t = R(0, 1);
          if (t == 0) { const p = R(2, 5), a = R(0, 5 - p); return { q: `Na rubrica, “Pronto” vale 3 e “Além” vale 4. Uma equipe teve <b>${p}</b> critérios “Pronto” e <b>${a}</b> “Além”. Qual é a soma?`, a: 3 * p + 4 * a, exp: `3 × ${p} + 4 × ${a} = ${3 * p} + ${4 * a} = ${3 * p + 4 * a}.` }; }
          const n = R(2, 4), v = R(20, 80); return { q: `Um sininho toca <b>${n} vezes</b> por volta. Em <b>${v} voltas</b>, quantas vezes toca?`, a: n * v, exp: `${n} × ${v} = ${n * v}.` };
        },
      },
    },
    st4: {
      T: ['Desmontar uma seringa', 'Ar e água sob pressão', 'Áreas e forças', 'A alavanca do braço', 'Protótipo de papelão', 'Montar a versão 1', 'Testar e refazer', 'Feira Maker'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const v = P([5, 10, 20, 60]), c = P([100, 200, 300, 500, 1000]); return { q: `Quantas seringas de <b>${v} mL</b> cheias enchem <b>${F(c, 0)} mL</b>? (uma casa)`, a: +(c / v).toFixed(1), tol: 0.1, exp: `${F(c, 0)} ÷ ${v} = ${F(c / v, 1)}.` }; }
          if (t == 1) { const l = P([0.25, 0.5, 1, 1.5, 2, 2.5]); return { q: `Quantos mL há em <b>${F(l)} L</b>?`, a: l * 1000, exp: `${F(l)} × 1 000 = ${F(l * 1000, 0)} mL.` }; }
          const v0 = 20, v = P([2, 4, 5, 8, 10, 12, 15]); return { q: `Com o bico tapado, 20 mL de ar foram apertados até <b>${v} mL</b>. Que porcentagem do espaço inicial o ar ocupa?`, a: v / v0 * 100, exp: `${v} ÷ 20 = ${F(v / 20)} → ${F(v / 20 * 100, 0)}%.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const e = R(4, 20), b = R(1, Math.max(1, Math.floor(e / 3))); return { q: `Empurrei <b>${e} mL</b>, mas uma bolha “comeu” <b>${b} mL</b>. Quanto a outra seringa recebeu?`, a: e - b, exp: `${e} − ${b} = ${e - b} mL.` }; }
          if (t == 1) { const e = R(2, 10) * 4, fr = P([[3, 4], [1, 2], [2, 3]]); if (e % fr[1]) return LIV.st4.G[2](); return { q: `Com bolha, a outra seringa recebe só <b>${fr[0]}/${fr[1]}</b> do que é empurrado. Empurrando <b>${e} mL</b>, quanto ela recebe?`, a: e / fr[1] * fr[0], exp: `${e} ÷ ${fr[1]} × ${fr[0]} = ${F(e / fr[1] * fr[0], 1)} mL.` }; }
          const g = R(1, 10) * 50; return { q: `Um peso de <b>${g} g</b> está sobre um êmbolo de 1 cm². Quantos gramas empurram cada cm² da água?`, a: g, exp: `Pressão igual em todos os pontos: ${g} g em cada cm².` };
        },
        3: () => {
          const t = R(0, 3);
          if (t == 0) { const a = P([0.5, 1, 1.5, 2, 2.5, 3]), c = P([2, 4, 5, 6, 8]); const v = a * c; return { q: `A escala de 0 a <b>${F(v, 1)} mL</b> de uma seringa ocupa <b>${c} cm</b>. Qual é a área do êmbolo, em cm²?`, a: a, tol: 0.01, exp: `${F(v, 1)} ÷ ${c} = ${F(a, 2)} cm².` }; }
          if (t == 1) { const a1 = P([1, 2]), a2 = P([3, 4, 6]), d = R(2, 12); return { q: `Um êmbolo de <b>${a1} cm²</b> anda <b>${d} cm</b> e empurra outro de <b>${a2} cm²</b>. Quanto o outro anda? (duas casas)`, a: +(a1 * d / a2).toFixed(2), tol: 0.01, exp: `Água: ${a1} × ${d} = ${a1 * d} mL; ${a1 * d} ÷ ${a2} ≈ ${F(a1 * d / a2)} cm.` }; }
          if (t == 2) { const a1 = 1, a2 = P([2, 3, 4, 5]), f = R(2, 10) * 50; return { q: `A pequena (1 cm²) empurra como <b>${f} g</b>. Com quanta força empurra a grande, de <b>${a2} cm²</b>?`, a: f * a2, exp: `${f} g em cada cm²; ${a2} × ${f} = ${f * a2} g.` }; }
          const v = P([6, 12, 24]), a = P([1, 2, 3, 4, 6]); return { q: `Entram <b>${v} mL</b> numa seringa de <b>${a} cm²</b>. Quanto o êmbolo anda?`, a: v / a, exp: `${v} ÷ ${a} = ${F(v / a)} cm.` };
        },
        4: () => {
          const t = R(0, 3), a = R(2, 6), k = R(2, 6), b = a * k;
          if (t == 0) { return { q: `A seringa empurra a <b>${a} cm</b> do pino e a ponta está a <b>${b} cm</b>. Quantas vezes a ponta anda mais que a seringa?`, a: k, exp: `${b} ÷ ${a} = ${k}.` }; }
          if (t == 1) { const s = P([0.5, 1, 1.5, 2]); return { q: `Seringa a <b>${a} cm</b>, ponta a <b>${b} cm</b>. A seringa anda <b>${F(s, 1)} cm</b>. Quanto a ponta anda?`, a: k * s, exp: `${b} ÷ ${a} = ${k}; ${k} × ${F(s, 1)} = ${F(k * s, 1)} cm.` }; }
          if (t == 2) { const f = R(4, 20) * 60; return { q: `Seringa a <b>${a} cm</b>, ponta a <b>${b} cm</b>. A seringa empurra com <b>${f} g</b>. Quanto chega à ponta? (uma casa)`, a: +(f / k).toFixed(1), tol: 0.1, exp: `${f} ÷ ${k} = ${F(f / k, 1)} g.` }; }
          const x = R(1, 6) * 5, y = x + R(4, 14) * 5; return { q: `O braço foi de <b>${x}°</b> a <b>${y}°</b>. Quantos graus ele girou?`, a: y - x, exp: `${y} − ${x} = ${y - x}°.` };
        },
        5: () => {
          const t = R(0, 2), e = P([2, 4, 5, 10]);
          if (t == 0) { const m = R(2, 12) * e; return { q: `Na escala <b>1 : ${e}</b>, quanto mede no desenho uma peça de <b>${m} cm</b>?`, a: m / e, exp: `${m} ÷ ${e} = ${F(m / e, 1)} cm.` }; }
          if (t == 1) { const d = R(2, 16) / 2; return { q: `No desenho em escala <b>1 : ${e}</b>, uma peça mede <b>${F(d, 1)} cm</b>. Quanto ela mede de verdade?`, a: d * e, exp: `${F(d, 1)} × ${e} = ${F(d * e, 1)} cm.` }; }
          const b = R(8, 16), a = R(6, 14); return { q: `Braço de <b>${b} cm</b> e antebraço de <b>${a} cm</b>. Qual é o alcance esticado, em cm?`, a: a + b, exp: `${b} + ${a} = ${a + b} cm.` };
        },
        6: () => {
          const t = R(0, 2);
          if (t == 0) { const m = R(30, 90), d1 = R(1, 10), v = [m - d1, m + d1 * 2, m - d1]; return { q: `Três testes deram <b>${v.join(' s, ')} s</b>. Qual é a média, em segundos?`, a: m, exp: `(${v.join(' + ')}) ÷ 3 = ${v[0] + v[1] + v[2]} ÷ 3 = ${m} s.` }; }
          if (t == 1) { const m = R(8, 25) * 5; return { q: `Com média de <b>${m} s</b> para 5 cubos, quantos segundos leva cada cubo, em média?`, a: m / 5, exp: `${m} ÷ 5 = ${F(m / 5, 1)} s.` }; }
          const m = R(50, 90), a = R(m - 10, m + 10), b = R(m - 10, m + 10), c = 3 * m - a - b; return { q: `Dois testes deram <b>${a} s</b> e <b>${b} s</b>. Qual deve ser o terceiro para a média dar <b>${m} s</b>?`, a: c, exp: `${m} × 3 = ${3 * m}; ${3 * m} − ${a} − ${b} = ${c} s.` };
        },
        7: () => {
          const t = R(0, 1), p = P([10, 20, 25, 30, 40, 50, 60, 75]), a = P([40, 60, 80, 100, 120, 200]);
          if (t == 0) { const d = a * (1 - p / 100); return { q: `A média caiu de <b>${a} s</b> para <b>${F(d, 1)} s</b>. Qual foi a melhora em %?`, a: p, exp: `${a} − ${F(d, 1)} = ${F(a - d, 1)}; ${F(a - d, 1)} ÷ ${a} = ${F(p / 100)} → ${p}%.` }; }
          const d = a * (1 + p / 100); return { q: `Uma medida passou de <b>${a}</b> para <b>${F(d, 1)}</b>. Qual foi o aumento em %?`, a: p, exp: `${F(d, 1)} − ${a} = ${F(d - a, 1)}; ${F(d - a, 1)} ÷ ${a} = ${F(p / 100)} → ${p}%.` };
        },
        8: () => {
          const t = R(0, 2);
          if (t == 0) { const m = R(2, 6); return { q: `Um pitch de <b>${m} minutos</b> tem quantos segundos?`, a: m * 60, exp: `${m} × 60 = ${m * 60} s.` }; }
          if (t == 1) { const n = R(10, 30), s = R(4, 12) * 10; return { q: `<b>${n}</b> crianças jogam uma rodada cada, de <b>${s} s</b>. Quantos minutos leva tudo? (uma casa)`, a: +(n * s / 60).toFixed(1), tol: 0.1, exp: `${n} × ${s} = ${n * s} s; ${n * s} ÷ 60 ≈ ${F(n * s / 60, 1)} min.` }; }
          const p = R(1, 5), al = 5 - p; return { q: `Uma equipe teve “Pronto” (3 pontos) em <b>${p}</b> critérios e “Além” (4 pontos) em <b>${al}</b>. Qual é a soma?`, a: 3 * p + 4 * al, exp: `${p} × 3 + ${al} × 4 = ${3 * p} + ${4 * al} = ${3 * p + 4 * al}.` };
        },
      },
    },
    st3: {
      T: ['O bairro de 2.000 moradores', 'Ler o lugar no mapa', 'Quanto o bairro consome', 'Sol, sombra e placas', 'A chuva em litros', 'A maquete em escala', 'Luzes e balanço de energia', 'A audiência pública'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(2, 8) * 50, b = R(2, 6) * 50; return { q: `Um terreno tem <b>${a} m</b> por <b>${b} m</b>. Quantos hectares ele tem? (até duas casas)`, a: +(a * b / 10000).toFixed(2), tol: 0.01, exp: `Área: ${a} × ${b} = ${F(a * b, 0)} m²; ${F(a * b, 0)} ÷ 10.000 = ${F(a * b / 10000)} ha.` }; }
          if (t == 1) { const p = R(8, 40) * 100, ha = R(4, 20); return { q: `<b>${F(p, 0)}</b> moradores vivem em <b>${ha} ha</b>. Qual é a densidade, em moradores por hectare? (uma casa)`, a: +(p / ha).toFixed(1), tol: 0.1, exp: `${F(p, 0)} ÷ ${ha} ≈ ${F(p / ha, 1)} moradores por ha.` }; }
          const p = R(8, 40) * 100, m = Math.ceil(p / 2.79); return { q: `Quantas moradias precisam <b>${F(p, 0)}</b> moradores, com 2,79 moradores por moradia? (arredonde para cima)`, a: m, exp: `${F(p, 0)} ÷ 2,79 ≈ ${F(p / 2.79, 1)} → ${F(m, 0)} moradias.` };
        },
        2: () => {
          const e = P([1000, 2000, 2500, 5000, 10000, 20000]), t = R(0, 1);
          if (t == 0) { const d = R(2, 18) / 2; return { q: `Num mapa <b>1 : ${F(e, 0)}</b>, dois pontos estão a <b>${F(d, 1)} cm</b>. Qual é a distância real, em metros?`, a: d * e / 100, exp: `1 cm vale ${F(e, 0)} cm = ${F(e / 100, 0)} m; ${F(d, 1)} × ${F(e / 100, 0)} = ${F(d * e / 100, 0)} m.` }; }
          const m = R(2, 20) * 50; return { q: `Quantos centímetros ocupam <b>${m} m</b> num mapa <b>1 : ${F(e, 0)}</b>? (até duas casas)`, a: +(m * 100 / e).toFixed(2), tol: 0.01, exp: `${m} m = ${F(m * 100, 0)} cm; ${F(m * 100, 0)} ÷ ${F(e, 0)} = ${F(m * 100 / e)} cm.` };
        },
        3: () => {
          const t = R(0, 2);
          if (t == 0) { const w = R(30, 75) * 100, min = R(2, 12) * 5, v = w / 1000 * min / 60 * 30; return { q: `Um chuveiro de <b>${F(w, 0)} W</b> fica ligado <b>${min} min</b> por dia. Quantos kWh ele gasta em 30 dias? (até duas casas)`, a: +v.toFixed(2), tol: 0.02, exp: `${F(w / 1000, 1)} kW × ${min}/60 h × 30 = ${F(v)} kWh.` }; }
          if (t == 1) { const v = [R(10, 20) * 10, R(10, 20) * 10, R(10, 20) * 10, R(10, 20) * 10, R(10, 20) * 10], s = v.reduce((a, b) => a + b, 0); return { q: `Consumos de cinco casas: <b>${v.join(', ')} kWh</b>. Qual é a média?`, a: s / 5, exp: `Soma: ${s}; ${s} ÷ 5 = ${F(s / 5, 1)} kWh.` }; }
          const n = R(3, 20) * 50, m = R(10, 25) * 10; return { q: `Um bairro tem <b>${n}</b> moradias e a média é <b>${m} kWh</b> por mês. Quanto o bairro consome por mês, em kWh?`, a: n * m, exp: `${n} × ${m} = ${F(n * m, 0)} kWh.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const s = P([1.2, 1.5, 1.73, 2, 2.5]), H = R(3, 20); return { q: `Uma vareta de 1 m faz sombra de <b>${F(s)} m</b>. Na mesma hora, qual é a sombra de um prédio de <b>${H} m</b>? (até duas casas)`, a: +(H * s).toFixed(2), tol: 0.02, exp: `Triângulos semelhantes: ${H} × ${F(s)} = ${F(H * s)} m.` }; }
          if (t == 1) { const w = R(30, 70) * 10, h = P([4, 4.5, 5, 5.5, 6]), l = P([10, 15, 20, 25]), v = w / 1000 * h * (1 - l / 100) * 30; return { q: `Uma placa de <b>${w} W</b>, com <b>${F(h, 1)} h</b> de sol pleno e <b>${l}%</b> de perdas, gera quantos kWh em 30 dias? (até duas casas)`, a: +v.toFixed(2), tol: 0.02, exp: `${F(w / 1000)} × ${F(h, 1)} × ${F(1 - l / 100)} × 30 ≈ ${F(v)} kWh.` }; }
          const c = R(10, 30) * 10, g = P([48, 52.8, 60, 66, 72]), n = Math.ceil(c / g); return { q: `Uma casa gasta <b>${c} kWh</b> por mês. Cada placa gera <b>${F(g, 1)} kWh</b> por mês. Quantas placas, no mínimo?`, a: n, exp: `${c} ÷ ${F(g, 1)} ≈ ${F(c / g)} → ${n} placas.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const a = R(4, 20) * 10, mm = R(2, 16) * 5; return { q: `Choveu <b>${mm} mm</b> num telhado de <b>${a} m²</b>. Quantos litros caíram?`, a: a * mm, exp: `1 mm em 1 m² = 1 L; ${a} × ${mm} = ${F(a * mm, 0)} L.` }; }
          if (t == 1) { const mm = R(2, 16) * 5, v = R(10, 60); return { q: `Um temporal de <b>${mm} mm</b> cai num bairro de 100.000 m² com <b>${v}%</b> de área verde. No modelo do livro, quantos m³ escorrem?`, a: 100 * mm * (100 - v) / 100, exp: `Cai: 100.000 × ${mm} = ${F(100 * mm, 0)} m³. Escorre ${100 - v}%: ${F(100 * mm * (100 - v) / 100, 0)} m³.` }; }
          const a = R(2, 8) * 10, b = R(2, 6) * 10, p = R(3, 15) / 10; return { q: `Qual é o volume, em m³, de uma praça rebaixada de <b>${a} m × ${b} m × ${F(p, 1)} m</b>?`, a: +(a * b * p).toFixed(1), tol: 0.1, exp: `${a} × ${b} × ${F(p, 1)} = ${F(a * b * p, 1)} m³.` };
        },
        6: () => {
          const e = P([100, 200, 250, 500, 1000]), t = R(0, 1);
          if (t == 0) { const m = R(2, 80) * 5; return { q: `Na escala <b>1 : ${e}</b>, quanto mede na maquete, em cm, algo de <b>${m} m</b>? (até duas casas)`, a: +(m * 100 / e).toFixed(2), tol: 0.01, exp: `${m} m = ${F(m * 100, 0)} cm; ${F(m * 100, 0)} ÷ ${e} = ${F(m * 100 / e)} cm.` }; }
          const cmv = R(2, 40) / 2; return { q: `Na maquete <b>1 : ${e}</b>, um prédio mede <b>${F(cmv, 1)} cm</b>. Qual é a altura real, em metros? (até duas casas)`, a: +(cmv * e / 100).toFixed(2), tol: 0.01, exp: `${F(cmv, 1)} × ${e} = ${F(cmv * e, 0)} cm = ${F(cmv * e / 100)} m.` };
        },
        7: () => {
          const t = R(0, 2);
          if (t == 0) { const g = R(60, 130) * 1000, c = R(80, 130) * 1000; return { q: `O bairro gera <b>${F(g, 0)} kWh</b> e consome <b>${F(c, 0)} kWh</b> por mês. Que porcentagem o sol cobre? (inteiro)`, a: Math.round(100 * g / c), tol: 1, exp: `${F(g, 0)} ÷ ${F(c, 0)} ≈ ${F(g / c, 3)} → ${Math.round(100 * g / c)}%.` }; }
          if (t == 1) { const c = R(80, 130) * 1000, e = R(1, 4) * 5; return { q: `O consumo é de <b>${F(c, 0)} kWh</b>. Com <b>${e}%</b> de economia, qual é o novo consumo?`, a: c * (100 - e) / 100, exp: `${F((100 - e) / 100)} × ${F(c, 0)} = ${F(c * (100 - e) / 100, 0)} kWh.` }; }
          const se = R(0, 1); return { q: `Três LEDs ligados em <b>${se ? 'série' : 'paralelo'}</b>; um queima. O que acontece com os outros?`, opts: ['todos apagam', 'os outros continuam acesos'], a: se ? 0 : 1, exp: se ? 'Em série há um caminho só: cortado, todos apagam.' : 'Em paralelo cada LED tem o seu caminho: os outros continuam.' };
        },
        8: () => {
          const a = R(4, 20) * 50, d = R(5, 50) * 10, b = R(0, 1) ? a + d : a - d > 0 ? a - d : a + d, m = Math.abs(b - a) / a * 100;
          return { q: `Um número do projeto foi de <b>${a}</b> para <b>${b}</b>. Quantos % mudou? (uma casa)`, a: +m.toFixed(1), tol: 0.1, exp: `${Math.abs(b - a)} ÷ ${a} ≈ ${F(m / 100, 3)} → ${F(m, 1)}%.` };
        },
      },
    },
    st2: {
      T: ['O edital da ponte', 'Por que o triângulo', 'Tração e compressão', 'Treliças e pontes reais', 'Desenho e lista de corte', 'Construir com gabarito', 'O teste de carga', 'Refazer e apresentar'],
      G: {
        1: () => {
          if (R(0, 1)) { const m = R(15, 30) * 10, e = R(25, 55), c = +(e * m / 1000).toFixed(1); return { q: `Uma ponte de <b>${m} g</b> aguentou <b>${F(c, 1)} kg</b>. Qual é a eficiência? (uma casa)`, a: +(c / (m / 1000)).toFixed(1), tol: 0.1, exp: `${m} g = ${F(m / 1000, 3)} kg; ${F(c, 1)} ÷ ${F(m / 1000, 3)} ≈ ${F(c / (m / 1000), 1)}.` }; }
          const r = R(6, 15), p = +(r * (1 + P([-0.3, -0.15, -0.05, 0.05, 0.2, 0.4, 0.6]))).toFixed(1), d = Math.abs(p - r) / r, f = d <= 0.1 ? 1.5 : d <= 0.25 ? 1.2 : d <= 0.5 ? 1 : 0.5;
          return { q: `A previsão foi <b>${F(p, 1)} kg</b> e a ponte aguentou <b>${r} kg</b>. Qual é o fator de previsão do edital da turma?`, opts: ['1,5', '1,2', '1', '0,5'], a: [1.5, 1.2, 1, 0.5].indexOf(f), exp: `Diferença: ${F(Math.abs(p - r), 1)} ÷ ${r} ≈ ${F(d * 100, 0)}% → fator ${F(f, 1)}.` };
        },
        2: () => {
          const tr = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]);
          if (R(0, 1)) return { q: `Um retângulo de palitos mede <b>${tr[0]} cm</b> por <b>${tr[1]} cm</b>. Quanto mede a diagonal?`, a: tr[2], exp: `${tr[0]} × ${tr[0]} + ${tr[1]} × ${tr[1]} = ${tr[0] ** 2} + ${tr[1] ** 2} = ${tr[2] ** 2}; √${tr[2] ** 2} = ${tr[2]} cm.` };
          return { q: `A diagonal de um painel mede <b>${tr[2]} cm</b> e a largura, <b>${tr[1]} cm</b>. Qual é a altura?`, a: tr[0], exp: `${tr[2] ** 2} − ${tr[1] ** 2} = ${tr[0] ** 2}; √${tr[0] ** 2} = ${tr[0]} cm.` };
        },
        3: () => {
          const tr = P([[20, 15, 25], [12, 9, 15], [16, 12, 20], [30, 40, 50], [24, 10, 26]]), P0 = R(2, 12) * 2, r = (P0 / 2) / tr[1];
          if (R(0, 1)) return { q: `Ponte de um triângulo: meia base <b>${tr[0]} cm</b>, altura <b>${tr[1]} cm</b>, lados <b>${tr[2]} cm</b>, carga de <b>${P0} kg</b> no topo. Qual é a compressão em cada lado inclinado, em kg? (duas casas)`, a: +(tr[2] * r).toFixed(2), tol: 0.02, exp: `Cada apoio: ${P0 / 2} kg. Razão: ${P0 / 2} ÷ ${tr[1]} = ${F(r, 3)} kg/cm. Compressão: ${tr[2]} × ${F(r, 3)} ≈ ${F(tr[2] * r)} kg.` };
          return { q: `Ponte de um triângulo: meia base <b>${tr[0]} cm</b>, altura <b>${tr[1]} cm</b>, carga de <b>${P0} kg</b> no topo. Qual é a tração na base, em kg? (duas casas)`, a: +(tr[0] * r).toFixed(2), tol: 0.02, exp: `Razão: ${P0 / 2} ÷ ${tr[1]} = ${F(r, 3)} kg/cm. Tração: ${tr[0]} × ${F(r, 3)} ≈ ${F(tr[0] * r)} kg.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const n = R(3, 9); return { q: `Uma treliça Warren tem <b>${n}</b> triângulos apoiados na base. Quantas diagonais ela tem?`, a: 2 * n, exp: `${n} × 2 = ${2 * n}.` }; }
          if (t == 1) return { q: 'Na treliça <b>Pratt</b> com a carga no meio, as diagonais ficam em:', opts: ['tração', 'compressão'], a: 0, exp: 'Diagonais puxadas; as verticais, mais curtas, ficam comprimidas.' };
          return { q: 'Na treliça <b>Howe</b> com a carga no meio, as diagonais ficam em:', opts: ['tração', 'compressão'], a: 1, exp: 'Diagonais empurradas; as verticais ficam puxadas.' };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const tot = R(50, 110) * 10, u = 10; const n = Math.ceil(tot / u * 1.1); return { q: `A lista de corte deu <b>${tot} cm</b> de palito, com <b>10 cm</b> úteis por palito. Quantos palitos comprar, com 10% a mais (arredonde para cima)?`, a: n, exp: `${tot} ÷ 10 = ${tot / 10}; × 1,1 = ${F(tot / 10 * 1.1, 1)} → ${n}.` }; }
          if (t == 1) { const n = R(60, 130), m = P([1.6, 1.8, 2, 2.2]), k = P([10, 15, 20, 25]); return { q: `São <b>${n}</b> palitos de <b>${F(m, 1)} g</b>, e a cola acrescenta <b>${k}%</b>. Qual é a massa estimada, em g? (uma casa)`, a: +(n * m * (1 + k / 100)).toFixed(1), tol: 0.2, exp: `${n} × ${F(m, 1)} = ${F(n * m, 1)} g; × ${F(1 + k / 100, 2)} ≈ ${F(n * m * (1 + k / 100), 1)} g.` }; }
          const p = R(3, 8), lp = R(8, 15); return { q: `Uma ponte tem <b>${p}</b> painéis de <b>${lp} cm</b>. Qual é o comprimento do banzo de baixo?`, a: p * lp, exp: `${p} × ${lp} = ${p * lp} cm.` };
        },
        6: () => {
          if (R(0, 1)) { const a = R(18, 26) * 10, b = Math.round(a * (1 + R(5, 40) / 100)); return { q: `A massa prevista era <b>${a} g</b> e a ponte pesou <b>${b} g</b>. Quanto passou, em %? (uma casa)`, a: +((b - a) / a * 100).toFixed(1), tol: 0.1, exp: `${b} − ${a} = ${b - a}; ${b - a} ÷ ${a} ≈ ${F((b - a) / a, 3)} → ${F((b - a) / a * 100, 1)}%.` }; }
          const L = R(4, 8) * 10; return { q: `Um banzo de <b>${L} cm</b> é feito com palitos de 10 cm, em 2 camadas. Quantos palitos ele usa?`, a: L / 10 * 2, exp: `${L} ÷ 10 = ${L / 10} por camada; × 2 = ${L / 5}.` };
        },
        7: () => {
          if (R(0, 1)) { const c = R(8, 16), k = P([0.5, 0.6, 0.75, 0.8, 1]); return { q: `A barra mais comprimida aguenta <b>${c} kg</b> e recebe <b>${F(k)} kg</b> para cada kg no balde. Qual é a carga máxima no balde? (uma casa)`, a: +(c / k).toFixed(1), tol: 0.1, exp: `${c} ÷ ${F(k)} ≈ ${F(c / k, 1)} kg.` }; }
          const e = R(25, 50), f = P([1.5, 1.2, 1, 0.5]); return { q: `Eficiência <b>${e}</b> e fator de previsão <b>${F(f, 1)}</b>. Qual é a nota?`, a: e * f, tol: 0.01, exp: `${e} × ${F(f, 1)} = ${F(e * f, 1)}.` };
        },
        8: () => {
          const a = R(20, 40), b = a + R(4, 25); return { q: `A eficiência foi de <b>${a}</b> para <b>${b}</b>. Qual foi a melhora em %? (uma casa)`, a: +((b - a) / a * 100).toFixed(1), tol: 0.1, exp: `${b} − ${a} = ${b - a}; ${b - a} ÷ ${a} ≈ ${F((b - a) / a, 3)} → ${F((b - a) / a * 100, 1)}%.` };
        },
      },
    },
    st1: {
      T: ['O desafio do recesso', 'Como a planta bebe água', 'O sensor vira função', 'A estufa em escala', 'Programar a bomba', 'Sete dias de dados', 'Refazer: a versão 2', 'Feira Maker'],
      G: {
        1: () => {
          const t = R(0, 2);
          if (t == 0) { const g = R(12, 40), k = P([15, 20, 25]); return { q: `Uma garrafa gotejadora solta <b>${g} gotas por minuto</b>, e <b>${k} gotas</b> fazem 1 mL. Quantos mL saem por hora?`, a: g * 60 / k, tol: 0.1, exp: `${g} × 60 = ${g * 60} gotas por hora; ${g * 60} ÷ ${k} = ${F(g * 60 / k, 1)} mL.` }; }
          if (t == 1) { const v = P([500, 600, 1000, 1500, 2000]), h = P([40, 50, 60, 75, 80, 100, 125]); return { q: `Uma garrafa de <b>${v} mL</b> perde <b>${h} mL por hora</b>. Em quantas horas ela esvazia? (uma casa decimal)`, a: +(v / h).toFixed(1), tol: 0.1, exp: `${v} ÷ ${h} = ${F(v / h, 1)} horas.` }; }
          const d = R(5, 30); return { q: `Quantas horas há em <b>${d} dias</b>?`, a: d * 24, exp: `${d} × 24 = ${d * 24} horas.` };
        },
        2: () => {
          const t = R(0, 2);
          if (t == 0) { const n = P([20, 25, 40, 50]), g = R(Math.round(n * 0.4), n); return { q: `De <b>${n}</b> sementes, <b>${g}</b> germinaram. Qual é a porcentagem de germinação?`, a: g / n * 100, tol: 0.1, exp: `${g} ÷ ${n} = ${F(g / n, 3)}; × 100 = ${F(g / n * 100, 1)}%.` }; }
          if (t == 1) { const a = R(1000, 1600), p = [R(90, 140), R(90, 140), R(90, 140)], b = [a, a - p[0], a - p[0] - p[1], a - p[0] - p[1] - p[2]], s = p[0] + p[1] + p[2];
            return { q: `Um vaso pesou <b>${b.join(' g, ')} g</b> em quatro dias seguidos. Qual é a média de água perdida por dia, em mL?`, a: +(s / 3).toFixed(1), tol: 0.1, exp: `Perdas: ${p.join(', ')} g. Soma: ${s}. Média: ${s} ÷ 3 ≈ ${F(s / 3, 1)} g = ${F(s / 3, 1)} mL.` }; }
          const m = R(80, 160), n = R(4, 12), d = P([7, 10, 15]); return { q: `Cada muda usa <b>${m} mL</b> de água por dia. Quantos litros <b>${n} mudas</b> usam em <b>${d} dias</b>?`, a: m * n * d / 1000, tol: 0.01, exp: `${m} × ${n} × ${d} = ${m * n * d} mL = ${F(m * n * d / 1000, 2)} L.` };
        },
        3: () => {
          const a = P([500, 520, 540, 560, 600]), w = P([240, 260, 280, 300]), t = R(0, 1);
          if (t == 0) { const U = P([10, 20, 25, 30, 40, 50, 60, 75, 80]), L = a - (a - w) * U / 100; return { q: `O sensor deu <b>${a}</b> no ar e <b>${w}</b> na água. Com a leitura <b>L = ${F(L, 1)}</b>, qual é a umidade, em %?`, a: U, tol: 0.1, exp: `(${a} − ${F(L, 1)}) ÷ ${a - w} × 100 = ${F(a - L, 1)} ÷ ${a - w} × 100 = ${U}%.` }; }
          const U = P([20, 30, 40, 50, 60, 70]); return { q: `O sensor deu <b>${a}</b> no ar e <b>${w}</b> na água. Que leitura L corresponde a <b>${U}%</b> de umidade?`, a: a - (a - w) * U / 100, tol: 0.1, exp: `${U}% = ${F(U / 100, 2)}; ${F(U / 100, 2)} × ${a - w} = ${F((a - w) * U / 100, 1)}; ${a} − ${F((a - w) * U / 100, 1)} = ${F(a - (a - w) * U / 100, 1)}.` };
        },
        4: () => {
          const t = R(0, 2);
          if (t == 0) { const e = P([2, 5, 10, 20]), m = R(3, 30) * 5; return { q: `Na escala <b>1 : ${e}</b>, quanto mede no desenho uma medida real de <b>${m} cm</b>?`, a: m / e, tol: 0.01, exp: `${m} ÷ ${e} = ${F(m / e)} cm.` }; }
          if (t == 1) { const d = R(10, 30) * 2; return { q: `Qual é o comprimento de um arco de meia-volta com diâmetro <b>${d} cm</b>? Use π ≈ 3,14.`, a: 3.14 * d / 2, tol: 0.1, exp: `3,14 × ${d} = ${F(3.14 * d)}; ÷ 2 = ${F(3.14 * d / 2)} cm.` }; }
          const r = R(10, 30), c = R(4, 12) * 10; return { q: `Quantos litros de ar há num meio cilindro de raio <b>${r} cm</b> e comprimento <b>${c} cm</b>? Use π ≈ 3,14 (duas casas).`, a: +(3.14 * r * r * c / 2 / 1000).toFixed(2), tol: 0.02, exp: `3,14 × ${r} × ${r} × ${c} = ${F(3.14 * r * r * c)} cm³; ÷ 2 = ${F(3.14 * r * r * c / 2)} cm³; ÷ 1 000 = ${F(3.14 * r * r * c / 2000)} L.` };
        },
        5: () => {
          const t = R(0, 2);
          if (t == 0) { const v = R(5, 30), s = R(4, 20); return { q: `Uma bomba encheu <b>${v * s} mL</b> em <b>${s} segundos</b>. Qual é a vazão, em mL/s?`, a: v, exp: `${v * s} ÷ ${s} = ${v} mL/s.` }; }
          if (t == 1) { const v = R(8, 25), s = R(2, 6), m = R(4, 10), b = R(8, 16) * 10, N = Math.ceil(m * b / (v * s)); return { q: `Vazão de <b>${v} mL/s</b>, regas de <b>${s} s</b>. A estufa tem <b>${m} mudas</b> que bebem <b>${b} mL</b> por dia cada. Quantas regas por dia, no mínimo?`, a: N, exp: `Cada rega: ${v} × ${s} = ${v * s} mL. Por dia: ${m} × ${b} = ${m * b} mL. ${m * b} ÷ ${v * s} = ${F(m * b / (v * s))} → ${N} regas.` }; }
          const s = R(1, 10) * (R(0, 1) ? 60 : 1); return { q: `Quantos milissegundos se escrevem no delay para esperar <b>${s >= 60 ? s / 60 + ' minuto(s)' : s + ' segundo(s)'}</b>?`, a: s * 1000, exp: `${s} s × 1 000 = ${s * 1000} ms.` };
        },
        6: () => {
          const t = R(0, 2), n = P([5, 7]), x = Array.from({ length: n }, () => R(16, 34)), s = x.reduce((a, b) => a + b, 0), o = [...x].sort((a, b) => a - b);
          if (t == 0) return { q: `Temperaturas: <b>${x.join(', ')} °C</b>. Qual é a média? (uma casa decimal)`, a: +(s / n).toFixed(1), tol: 0.1, exp: `Soma: ${s}. ${s} ÷ ${n} ≈ ${F(s / n, 1)} °C.` };
          if (t == 1) return { q: `Temperaturas: <b>${x.join(', ')} °C</b>. Qual é a mediana?`, a: o[(n - 1) / 2], exp: `Em ordem: ${o.join(', ')}. O valor do meio é ${o[(n - 1) / 2]}.` };
          const a = R(50, 70), b = R(30, a - 10), h = R(4, 10); return { q: `A umidade foi de <b>${a}%</b> para <b>${b}%</b> em <b>${h} horas</b>. Quantos pontos caiu por hora? (uma casa decimal)`, a: +((a - b) / h).toFixed(1), tol: 0.1, exp: `${a} − ${b} = ${a - b}; ${a - b} ÷ ${h} ≈ ${F((a - b) / h, 1)}.` };
        },
        7: () => {
          const t = R(0, 1);
          if (t == 0) { const a = R(20, 60), b = R(2, a - 5); return { q: `A bomba ligava <b>${a} vezes</b> por dia e passou a ligar <b>${b}</b>. Qual foi a queda em %? (uma casa decimal)`, a: +((a - b) / a * 100).toFixed(1), tol: 0.1, exp: `${a} − ${b} = ${a - b}; ${a - b} ÷ ${a} ≈ ${F((a - b) / a, 3)}; × 100 ≈ ${F((a - b) / a * 100, 1)}%.` }; }
          const l = P([30, 35, 40]), s = P([55, 60, 65]), u = R(l + 2, s - 2), on = R(0, 1);
          return { q: `Histerese: liga abaixo de <b>${l}%</b> e desliga acima de <b>${s}%</b>. A umidade está em <b>${u}%</b> e a bomba está <b>${on ? 'ligada' : 'desligada'}</b>. Como ela fica?`, opts: ['ligada', 'desligada'], a: on ? 0 : 1, exp: `Entre ${l}% e ${s}%, a bomba continua como estava: ${on ? 'ligada' : 'desligada'}.` };
        },
        8: () => {
          const t = R(0, 1);
          if (t == 0) { const v = R(3, 12) * 1000, d = R(150, 400), n = P([10, 15, 20]); return { q: `O reservatório tem <b>${v / 1000} L</b> e a estufa gasta <b>${d} mL</b> por dia. Quanto sobra, em mL, depois de <b>${n} dias</b>? (resposta negativa se faltar)`, a: v - d * n, neg: true, exp: `${d} × ${n} = ${d * n} mL; ${v} − ${d * n} = ${v - d * n} mL.` }; }
          const p = R(2, 5), a = R(0, 5 - p); return { q: `Na rubrica, “Pronto” vale 3 e “Além” vale 4. Uma equipe teve <b>${p}</b> critérios “Pronto” e <b>${a}</b> “Além”. Qual é a soma?`, a: 3 * p + 4 * a, exp: `3 × ${p} + 4 × ${a} = ${3 * p} + ${4 * a} = ${3 * p + 4 * a}.` };
        },
      },
    },
  };
  for (const k in LIV) for (const m in LIV[k].G) { const g = LIV[k].G[m]; LIV[k].G[m] = () => { const r = g(); if (r.opts && typeof r.a == 'number') r.a = r.opts[r.a]; return r; }; }
  return LIV;
})();
