// S14 · Desigualdade no Brasil: simulações e dados dos desafios
const NV = '#0E2354', LJ = '#F7821F', AZ = '#2457D6', VD = '#15803D', VM = '#D7263D', CZ = '#6B7280', RX = '#7A4BB5', TQ = '#0E9AA7';
// M1: média e mediana quando só um enriquece
SW.media = function (el) {
  const B = [600, 700, 800, 900, 1000, 1100, 1300, 1500, 1900];
  cena(el, [{ id: 'r', r: 'renda do mais rico', a: 2000, b: 50000, v: 2000, st: 1000, fmt: v => fmt(v) }], s => {
    const L = [...B, s.r], m = L.reduce((a, b) => a + b, 0) / 10, md = 1050, H = v => Math.min(92, v / Math.max(6000, s.r) * 92); let g = ''; L.forEach((v, i) => { const h = Math.max(2, H(v)); g += R(16 + i * 33, 104 - h, 24, h, i == 9 ? LJ : AZ, { r: 2 }); });
    const y = 104 - H(m); g += Ln(10, y, 346, y, VM, 2, '6 4') + T(12, y - 6, 'média ' + fmt(Math.round(m)), { fs: 12, a: 'start', c: VM }) + Ln(10, 104, 346, 104, NV, 1.6) + T(180, 120, 'mediana: ' + fmt(md), { fs: 12, c: AZ });
    const ab = L.filter(v => v < m).length; return { f: [360, 126, g], n: `A média é <b>${fmt(Math.round(m))}</b>, e ${ab} de 10 moradores ganham menos que ela. ` + (s.r <= 2000 ? 'Agora aumente só a barra laranja.' : 'Os outros nove não receberam um centavo a mais. O rei comemora.') }; });
};
// M2: preço do lote e anos de trabalho
SW.lote = function (el) {
  cena(el, [{ id: 'p', r: 'preço do lote', a: 50, b: 1000, v: 100, st: 50 }, { id: 's', r: 'ganho por ano', a: 60, b: 200, v: 100, st: 10 }, { id: 'c', r: 'custo de vida', a: 50, b: 100, v: 80, st: 10 }], s => {
    const q = s.s - s.c, a = q > 0 ? s.p / q : Infinity, vida = 40, k = Math.min(1, a / vida); let g = T(20, 16, 'vida de trabalho: 40 anos', { fs: 12, a: 'start' }) + R(20, 26, 320, 26, '#DCFCE7', { r: 5 }) + R(20, 26, 320 * k, 26, k >= 1 ? VM : LJ, { r: 5 });
    if (k < .66) g += T(20 + 320 * (k + 1) / 2, 44, 'na própria terra', { fs: 11, c: VD }); if (k > .3) g += T(20 + 160 * k, 44, 'para os outros', { fs: 11, c: '#fff' }); g += gente(20 + 320 * Math.min(k, .96), 106, k >= 1 ? VM : TQ, 1);
    return { f: [360, 112, g], n: q <= 0 ? 'Não sobra nada no fim do ano. Nenhum preço, por menor que seja, cabe no bolso.' : a >= vida ? `Seriam ${fmt(Math.round(a))} anos. <b>A lei funcionou</b> para quem a fez: ele nunca deixará de trabalhar para os outros.` : `Poupa ${q} por ano: <b>${fmt(Math.round(a * 10) / 10)} anos</b> até o lote. ` + (a <= 5 ? 'Quem vai colher o café do visconde?' : 'Cada moeda a mais no preço é um pedaço da vida dele.') }; });
};
// M3: parada de Pen com o Brasil de 2025
SW.parada = function (el) {
  const P = [[0, 40], [2, 110], [5, 270], [12, 450], [20, 640], [30, 860], [40, 1090], [50, 1370], [60, 1700], [70, 2150], [80, 2850], [90, 4700], [95, 7400], [99, 15000], [99.6, 26000], [100, 70000]], ren = p => { for (let i = 1; i < P.length; i++) if (p <= P[i][0]) { const [a, b] = [P[i - 1], P[i]]; return a[1] + (b[1] - a[1]) * (p - a[0]) / (b[0] - a[0]); } return 70000; };
  cena(el, [{ id: 'm', r: 'minuto da parada', a: 0, b: 60, v: 5, st: .5, fmt: v => fmt(v) }], s => {
    const r = ren(s.m / 60 * 100), h = r / 2264 * 1.7, esc = 92 / Math.max(2.2, h), y = 108; let g = Ln(10, y, 350, y, NV, 2) + gente(90, y, CZ, 1.7 * esc / 48.5) + gente(210, y, h < 1 ? VM : h < 3 ? AZ : LJ, h * esc / 48.5) + T(90, y + 15, 'altura comum', { fs: 10.5, c: CZ }) + T(300, 40, h < 1 ? fmt(Math.round(h * 100)) + ' cm' : fmt(Math.round(h * 10) / 10) + ' m', { fs: 20, c: LJ }) + T(300, 58, fmt(Math.round(r / 10) * 10) + ' por mês', { fs: 11 });
    return { f: [360, 128, g], n: s.m < 8 ? 'Passam os menores. Quem pisca não vê.' : s.m < 30 ? 'Já se passaram minutos, e ninguém chegou ao tamanho comum.' : s.m < 41 ? '<b>Metade do país já passou</b>, e a cabeça mal chega ao peito do homem cinza.' : s.m < 46 ? '<b>Agora, sim:</b> alguém de altura comum. Mais de dois terços já ficaram para trás.' : s.m < 57 ? 'Daqui em diante, cada um é bem maior que o anterior.' : s.m < 60 ? 'Gigantes. O homem cinza vai sumindo ao lado deles.' : 'O último: mais alto que um prédio de quinze andares. E ainda há quem ganhe muito mais que ele.' }; });
};
// M4: peso da comida na renda
SW.cesta = function (el) {
  cena(el, [{ id: 'r', r: 'renda da casa', a: 1000, b: 12000, v: 2000, st: 500, fmt: v => fmt(v) }, { id: 'p', r: 'moradores', a: 1, b: 6, v: 4 }, { id: 'c', r: 'comida por pessoa', a: 150, b: 500, v: 250, st: 50 }], s => {
    const f = s.p * s.c, k = f / s.r; let g = `<circle cx="80" cy="60" r="50" fill="#EEF1F7" stroke="${NV}" stroke-width="2"/>`; const a = Math.min(.9999, k) * 2 * Math.PI; g += `<path d="M80 60 L80 10 A50 50 0 ${a > Math.PI ? 1 : 0} 1 ${80 + 50 * Math.sin(a)} ${60 - 50 * Math.cos(a)} Z" fill="${k > .5 ? VM : k > .25 ? LJ : VD}"/>`;
    g += T(160, 34, 'comida: ' + fmt(f), { fs: 13, a: 'start' }) + T(160, 56, Math.min(999, Math.round(k * 100)) + '% da renda', { fs: 16, a: 'start', c: k > .5 ? VM : LJ }) + T(160, 82, k > 1 ? 'faltam ' + fmt(f - s.r) : 'para o resto: ' + fmt(s.r - f), { fs: 13, a: 'start' });
    return { f: [360, 120, g], n: k > 1 ? '<b>Não fecha.</b> Alguém vai pular refeição, e quase sempre é a mãe.' : k > .5 ? 'Mais da metade vai para o prato. Aluguel, luz, remédio e ônibus disputam o resto.' : k > .25 ? 'Dá para comer. Uma alta de preços já obriga a cortar.' : 'A comida pesa pouco. Quem vive assim quase não nota quando o arroz sobe.' }; });
};
// M5: esgoto por lugar
SW.esgoto = function (el) {
  const D = [['São Paulo', 91], ['Sudeste', 86], ['Brasil', 62], ['Norte', 23], ['Amapá', 11]];
  cena(el, [{ id: 'k', r: 'Lugar', op: D.map(d => d[0]) }], s => {
    const n = D[s.k][1]; let g = ''; for (let i = 0; i < 100; i++) g += gente(16 + (i % 20) * 17.2, 24 + Math.floor(i / 20) * 24, i < n ? TQ : '#C9B08F', .43);
    return { f: [360, 128, g], n: `<b>${n} em cada 100</b> têm coleta por rede. ` + ['O melhor estado. E ainda faltam 9.', 'A região mais atendida.', 'No país, mais de um em cada três está fora da rede.', 'De quatro moradores, mais de três não têm. E ali corre o maior rio do mundo.', 'O menor índice do país. Para onde vai o resto?'][s.k] }; });
};
// M6: onde cobrar
SW.imposto = function (el) {
  const C = [['pobre', 2000, 1], ['gerente', 10000, .7], ['milionário', 200000, .15]];
  cena(el, [{ id: 'c', r: 'imposto nas compras', a: 0, b: 40, v: 30, st: 5, fmt: v => v + '%' }, { id: 'i', r: 'Imposto de renda', op: ['nenhum', '10% para todos', 'por faixas'] }], s => {
    const f = r => s.i == 0 ? 0 : s.i == 1 ? .1 : r <= 5000 ? 0 : r <= 20000 ? .1 : .3; let g = '', V = []; C.forEach((c, k) => { const t = f(c[1]), v = t + (1 - t) * c[2] * s.c / 100, y = 6 + k * 34; V.push(v); g += T(92, y + 17, c[0], { fs: 12, a: 'end' }) + R(100, y, 200, 25, '#EEF1F7', { r: 4 }) + R(100, y, 200 * t / .5, 25, AZ) + R(100 + 200 * t / .5, y, 200 * (v - t) / .5, 25, LJ) + T(306, y + 17, Math.round(v * 100) + '%', { fs: 13, a: 'start' }); });
    g += R(100, 110, 10, 10, AZ, { r: 2 }) + T(115, 119, 'na renda', { fs: 11, a: 'start' }) + R(200, 110, 10, 10, LJ, { r: 2 }) + T(215, 119, 'nas compras', { fs: 11, a: 'start' });
    const [a, , c] = V, d = c - a; return { f: [360, 124, g], n: Math.abs(d) < .015 ? (a ? 'Quase proporcional: todos entregam parte parecida.' : 'Sem impostos. E sem escola, vacina nem bombeiro.') : d < 0 ? '<b>Regressivo.</b> O pobre gasta tudo o que ganha; o milionário guarda quase tudo, e o que se guarda não paga.' : '<b>Progressivo.</b> Quem ganha mais entrega uma parte maior.' }; });
};
// M7: dez famílias e a linha
SW.linha = function (el) {
  const F = [40, 80, 110, 140, 170, 200, 260, 340, 500, 900], L = 218;
  cena(el, [{ id: 'm', r: 'Quem recebe', op: ['só abaixo da linha', 'todas'] }, { id: 'v', r: 'valor por pessoa', a: 0, b: 200, v: 60, st: 20 }], s => {
    const Q = F.map(f => s.m || f < L ? s.v : 0), y = v => 100 - Math.min(v, 500) * .18; let g = ''; F.forEach((f, i) => { const x = 14 + i * 33, u = Math.min(500, f), t = Math.min(500, f + Q[i]); g += R(x, y(u), 24, 100 - y(u), AZ) + R(x, y(t), 24, y(u) - y(t), VD); });
    g += Ln(8, y(L), 346, y(L), VM, 2, '6 4') + T(8, 14, 'linha: 218 reais', { fs: 11, a: 'start', c: VM }) + Ln(8, 100, 346, 100, NV, 1.6) + R(70, 110, 10, 10, AZ, { r: 2 }) + T(85, 119, 'renda', { fs: 11, a: 'start' }) + R(190, 110, 10, 10, VD, { r: 2 }) + T(205, 119, 'benefício', { fs: 11, a: 'start' });
    const n = F.filter((f, i) => f + Q[i] < L).length, c = Q.reduce((a, b) => a + b, 0); return { f: [360, 124, g], n: `Abaixo da linha: <b>${n} de 10</b> (eram 6). Custo: ${fmt(c)} por mês. ` + (!s.v ? 'Sem benefício, nada muda.' : !n ? 'Ninguém abaixo da linha. Dá para gastar menos e conseguir o mesmo?' : s.m ? 'Todas recebem: é mais simples, ninguém fica marcado, e custa mais.' : 'As mais pobres subiram, mas ainda não chegaram. O mesmo valor para todas basta?') }; });
};
// M8: imposto, gasto e Gini
SW.gini = function (el) {
  const B = [500, 1100, 1900, 3500, 13000], G = L => { const S = [...L].sort((a, b) => a - b), n = 5, t = S.reduce((a, b) => a + b, 0); return S.reduce((a, x, i) => a + (2 * (i + 1) - n - 1) * x, 0) / (n * t); }, T0 = [() => 0, r => Math.min(300, r), r => r * .15, r => r < 1500 ? 0 : r < 3000 ? .05 * r : r < 6000 ? .12 * r : .22 * r];
  cena(el, [{ id: 'i', r: 'Imposto', op: ['nenhum', '300 por pessoa', '15% de todos', 'por faixas'] }, { id: 'd', r: 'Destino', op: ['partes iguais', 'só a base', 'só o topo'] }], s => {
    const t = B.map(T0[s.i]), tot = t.reduce((a, b) => a + b, 0), D = [[.2, .2, .2, .2, .2], [.6, .4, 0, 0, 0], [0, 0, 0, 0, 1]][s.d], L = B.map((b, i) => b - t[i] + tot * D[i]), g0 = G(B), g1 = G(L); let g = ''; L.forEach((v, i) => { const x = 16 + i * 44, h = v / 14500 * 92, h0 = B[i] / 14500 * 92; g += R(x, 100 - h, 32, h, i < 2 ? TQ : i < 4 ? AZ : LJ, { r: 2 }) + Ln(x - 2, 100 - h0, x + 34, 100 - h0, NV, 1.6, '4 3') + T(x + 16, 116, fmt(Math.round(v)), { fs: 10 }); });
    g += Ln(10, 100, 236, 100, NV, 1.6) + T(298, 30, 'Gini', { fs: 13 }) + T(298, 62, g1.toFixed(3).replace('.', ','), { fs: 23, c: g1 < g0 - .001 ? VD : g1 > g0 + .001 ? VM : NV }) + T(298, 84, 'antes: ' + g0.toFixed(3).replace('.', ','), { fs: 11, c: CZ });
    return { f: [360, 122, g], n: !s.i ? 'Sem imposto, não há o que repartir. Escolha um.' : s.d == 2 ? '<b>Piorou.</b> Todos pagam, e só o topo recebe. Quem aprovaria uma regra assim?' : s.i == 1 && s.d == 0 ? 'Cada um paga 300 e recebe 300 de volta. Muito papel, e nada mudou.' : s.i == 3 && s.d == 1 ? '<b>A maior queda.</b> Quem tem mais paga mais, e o dinheiro vai para quem tem menos.' : 'Caiu. Repare: o destino do dinheiro pesa tanto quanto o jeito de cobrar.' }; });
};
// dados dos desafios
const TEC = ['posse', 'propriedade', 'grilagem'];
const TEQ = [['“Planto aqui desde moço; escritura, nunca vi.”', 0, 'usa a terra, sem título'], ['“Comprou no cartório e paga o imposto todo ano.”', 1, 'o título é válido e registrado'], ['“A escritura é de 1890, e a tinta é de caneta esferográfica.”', 2, 'o documento foi falsificado'], ['“A vila toda pesca e colhe ali, sem papel nenhum.”', 0, 'uso comum, sem título'], ['“O juiz reconheceu a usucapião e mandou registrar.”', 1, 'a posse virou título'], ['“Derrubou a mata pública e registrou como herança.”', 2, 'inventou uma origem'], ['“Fez casa e horta no terreno abandonado.”', 0, 'ocupa e usa'], ['“Ganhou o lote no assentamento, com título definitivo.”', 1, 'o Estado passou o documento']];
const FVC = ['falta de serviço', 'estigma', 'saída coletiva'];
const FVQ = [['“O entregador deixa a compra na avenida; dali, a gente carrega.”', 0, 'a entrega não chega à porta'], ['“Quando digo onde moro, a conversa muda.”', 1, 'o endereço marca a pessoa'], ['“Cada família deu um saco de cimento para a ponte.”', 2, 'os vizinhos fizeram juntos'], ['“A luz cai toda vez que chove.”', 0, 'a rede é precária'], ['“O táxi viu o endereço e cancelou.”', 1, 'o lugar foi tratado como ameaça'], ['“As mães se revezam para buscar todos na escola.”', 2, 'organizaram-se'], ['“A ambulância para lá embaixo.”', 0, 'o socorro não sobe'], ['“Na reportagem, só entrevistaram a polícia.”', 1, 'os moradores viram suspeitos']];
const IGC = ['concentração', 'regressividade', 'estigma', 'redistribuição'];
const IGQ = [['“Cinco famílias controlam as rádios, as terras e o comércio.”', 0, 'muito poder em poucas mãos'], ['“A taxa do lixo é a mesma na mansão e no barraco.”', 1, 'a mesma quantia pesa mais no pobre'], ['“Riram do sotaque dela antes de ouvir a proposta.”', 2, 'julgaram pela origem'], ['“O imposto dos terrenos vazios pagou a creche.”', 3, 'o dinheiro passou de quem tem mais para todos'], ['“Um só dono tem trinta prédios fechados no centro.”', 0, 'a propriedade se acumulou'], ['“No remédio, o aposentado paga o mesmo imposto que o banqueiro.”', 1, 'a parte da renda dele é maior'], ['“Trocou a foto do currículo e passou a ser chamado.”', 2, 'a aparência decidia antes'], ['“A merenda é igual para todos e paga por todos.”', 3, 'o serviço reparte a riqueza']];
