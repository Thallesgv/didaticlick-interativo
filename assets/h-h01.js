// DidatiClick · História H01: simulações próprias (calendários, séculos, escavação, carbono-14)
HW.calend = function (el) {
  cena(el, [{ id: 'a', r: 'Nosso ano', a: 1, b: 2100, v: 2026, fmt: v => `${v}` }], s => {
    const isl = Math.floor((s.a - 621.57) * 1.03069) , jud = s.a + 3760, L = [['Gregoriano', s.a, LR], ['Judaico', `${jud} e ${jud + 1}`, '#7A4BB5'], ['Islâmico', s.a < 623 ? 'ainda não começou' : `perto de ${isl}`, VD]];
    let g = R(0, 0, 360, 168, '#F7F9FD'); L.forEach((x, i) => g += R(12, 10 + i * 52, 336, 44, '#fff', { s: x[2], w: 2, r: 8 }) + T(26, 37 + i * 52, x[0], { a: 'start', fs: 15 }) + T(336, 38 + i * 52, x[1], { a: 'end', fs: String(x[1]).length > 12 ? 15 : 20, c: x[2], w: 700 }));
    return { f: [360, 168, g], n: (s.a < 623 ? 'Maomé foi para Medina em 622: antes disso não há ano islâmico. ' : `Do ano 622 até ${s.a} passaram ${s.a - 622} anos do Sol, mas o ano da Lua é mais curto: por isso o número islâmico cresce mais depressa. `) + 'O ano judaico muda em setembro ou outubro, no meio do nosso.' };
  });
};
const ROM = n => { let r = ''; [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].forEach(([v, t]) => { while (n >= v) { r += t; n -= v; } }); return r; };
HW.seculo = function (el) {
  cena(el, [{ id: 'l', r: 'Lado', op: ['antes de Cristo', 'depois de Cristo'], v: 1 }, { id: 'a', r: 'Ano', a: 1, b: 2100, v: 1822, fmt: v => `${v}` }], s => {
    const c = Math.ceil(s.a / 100), ini = (c - 1) * 100 + 1, fim = c * 100, ac = !s.l, X = a => ac ? 340 - (a - ini) / 99 * 320 : 20 + (a - ini) / 99 * 320, pri = ac ? s.a > ini + 49 : s.a < ini + 50, z = s.a % 100 == 0;
    let g = T(180, 34, `século ${ROM(c)}${ac ? ' a.C.' : ''}`, { fs: 26, c: LR, w: 700 }) + R(20, 60, 160, 26, '#D6E1FB') + R(180, 60, 160, 26, '#A9C1F5') + T(100, 78, '1ª metade', { fs: 12 }) + T(260, 78, '2ª metade', { fs: 12 }) + Ln(X(s.a), 54, X(s.a), 94, VM, 4) + T(Math.max(40, Math.min(320, X(s.a))), 112, `${s.a}${ac ? ' a.C.' : ''}`, { fs: 14, c: VM }) + T(20, 132, `${ac ? fim : ini}${ac ? ' a.C.' : ''}`, { a: 'start', fs: 11 }) + T(340, 132, `${ac ? ini : fim}${ac ? ' a.C.' : ''}`, { a: 'end', fs: 11 });
    return { f: [360, 140, g], n: (z ? `Termina em 00: corte os zeros. ${s.a} fica <b>${c}</b>.` : `Corte os dois últimos algarismos: ${Math.floor(s.a / 100)}. Some 1: <b>${c}</b>.`) + ` É a ${pri ? 'primeira' : 'segunda'} metade do século ${ROM(c)}${ac ? ' a.C. Antes de Cristo os anos diminuem.' : '.'}` };
  });
};
HW.escava = function (el) {
  const L = [['Rua e praça', '#4B5563', 'Asfalto e calçada. Em <b>1911</b> uma reforma cobriu o cais de vez, e a praça ficou por cima.'], ['Aterro', '#B08968', 'Terra trazida para subir o nível do chão. Cacos de louça e garrafas ajudam a datar.'], ['Cais da Imperatriz', '#D9D2C3', 'Pedra lisa e bem cortada, de <b>1843</b>. Foi feito para a chegada de Teresa Cristina, noiva de Dom Pedro II.'], ['Aterro fino', '#C7A67A', 'Uns <b>60 cm</b> de terra separam os dois cais. É a espessura do esquecimento.'], ['Cais do Valongo', '#9CA3AF', 'Pedras irregulares, de <b>1811</b>. Por aqui passaram de 500 mil a 1 milhão de africanos escravizados. Entre elas: contas, búzios e amuletos.'], ['Praia', '#E3CF9A', 'A areia de antes do cais. Embaixo é mais antigo.']];
  cena(el, [{ id: 'd', r: 'Camada', a: 1, b: 6, v: 1 }], s => {
    let g = R(0, 0, 360, 24, '#EAF4FC'); L.forEach((x, i) => { const y = 24 + i * 28, ab = i < s.d; g += R(0, y, 360, 28, x[1]) + (ab ? R(110, y, 140, 28, i == s.d - 1 ? '#FFF7EF' : '#F4F6FB', { s: i == s.d - 1 ? LR : '#D5DBE8', w: 2 }) + T(180, y + 19, x[0], { fs: 12, c: i == s.d - 1 ? LR : '#6B7280' }) : ''); if (i == 2) for (let k = 0; k < 9; k++) if (!ab || k < 2 || k > 6) g += R(4 + k * 40, y + 6, 34, 16, '#F2EDE2', { s: '#8A8371' }); if (i == 4) for (let k = 0; k < 14; k++) { const xx = 14 + k * 26; if (!ab || xx < 98 || xx > 262) g += `<ellipse cx="${xx}" cy="${y + 14 + (k % 2) * 4}" rx="11" ry="8" fill="#6B7280" stroke="#fff"/>`; } });
    if (s.d >= 5) g += C(130, 163, 4, '#2457D6', '#fff') + C(142, 166, 3, '#D7263D', '#fff') + C(228, 164, 4, '#fff', NV);
    return { f: [360, 192, g], n: `<b>${L[s.d - 1][0]}.</b> ${L[s.d - 1][2]}` + (s.d < 6 ? '' : ' Você chegou ao fundo.') };
  });
};
HW.carbono = function (el) {
  cena(el, [{ id: 'a', r: 'Idade', a: 0, b: 50000, v: 5730, st: 10, fmt: v => fmt(v) + ' anos' }], s => {
    const X = a => 36 + a / 50000 * 306, Y = p => 150 - p * 1.3, p = 100 * Math.pow(.5, s.a / 5730); let d = ''; for (let a = 0; a <= 50000; a += 500) d += `${a ? 'L' : 'M'}${X(a).toFixed(1)} ${Y(100 * Math.pow(.5, a / 5730)).toFixed(1)}`;
    const g = Ln(36, 150, 346, 150) + Ln(36, 150, 36, 14) + `<path d="${d}" fill="none" stroke="${AZ}" stroke-width="3"/>` + Ln(X(s.a), 150, X(s.a), Y(p), LR, 2, '4 4') + C(X(s.a), Y(p), 6, LR, '#fff', 2) + T(30, 24, '100%', { a: 'end', fs: 10 }) + T(30, 89, '50%', { a: 'end', fs: 10 }) + T(346, 168, '50 mil anos', { a: 'end', fs: 11 }) + T(230, 50, (p < 10 ? p.toFixed(1) : p.toFixed(0)).replace('.', ',') + '%', { fs: 30, c: LR, w: 700 });
    return { f: [360, 174, g], n: `Resta <b>${(p < 10 ? p.toFixed(1) : p.toFixed(0)).replace('.', ',')}%</b> do carbono-14. Passaram <b>${(s.a / 5730).toFixed(1).replace('.', ',')}</b> meias-vidas de 5 730 anos. ` + (s.a > 45000 ? 'Quase nada para medir: aqui o método chega ao limite.' : s.a < 300 ? 'Mudou pouco demais: para coisas recentes, a data sai imprecisa.' : 'Quanto mais velho, mais devagar a curva desce.') };
  });
};
