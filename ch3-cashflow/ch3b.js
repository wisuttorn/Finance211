/* Chapter 3: Financial statements analysis and cash flow statement */
(function () {
  var G = Games, $ = function (id) { return document.getElementById(id); };
  var rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var pick = function (a) { return a[rnd(0, a.length - 1)]; };
  var d1 = function (v) { return (Math.round(v * 10) / 10).toFixed(1); };
  var d2 = function (v) { return (Math.round(v * 100) / 100).toFixed(2); };
  var nf = function (v) { return G.fmt(Math.round(v), 0); };
  function S(el, buckets, items) { G.sort($(el), { buckets: buckets, items: items }); }

  G.tally($('g-poll'), { options: ['มีเงินสดเหลือมากเสมอ', 'ไม่เสมอไป', 'ไม่แน่ใจ'] });
  G.tally($('g-poll2'), { options: ['มีเงินสดเหลือมากเสมอ', 'ไม่เสมอไป', 'ไม่แน่ใจ'] });
  G.match($('g-user'), { pairs: [['เจ้าหนี้ / ธนาคาร', 'ความสามารถในการชำระหนี้'], ['ผู้ถือหุ้น / นักลงทุน', 'กำไร เงินปันผล และการเติบโต'], ['ผู้บริหาร', 'ประสิทธิภาพการดำเนินงานเพื่อวางแผน'], ['กรมสรรพากร', 'กำไรสุทธิเพื่อคำนวณภาษี'], ['พนักงาน', 'ความมั่นคงและความสามารถในการจ่ายค่าตอบแทน']] });
  G.match($('g-3q'), { pairs: [['กิจการมีทรัพย์สินและหนี้สินเท่าใด ณ วันนี้', 'งบฐานะการเงิน'], ['งวดนี้กิจการกำไรหรือขาดทุน', 'งบกำไรขาดทุน'], ['เงินสดมาจากไหนและใช้ไปกับอะไร', 'งบกระแสเงินสด']] });
  S('g-asset', [{ id: 'c', label: 'หมุนเวียน' }, { id: 'n', label: 'ไม่หมุนเวียน' }], [
    { t: 'เงินสด', b: 'c', why: 'พร้อมใช้ทันที' }, { t: 'ลูกหนี้การค้า', b: 'c', why: 'เก็บเงินภายใน 1 ปี' }, { t: 'สินค้าคงเหลือ', b: 'c', why: 'ขายภายใน 1 ปี' },
    { t: 'อาคารและอุปกรณ์', b: 'n', why: 'ใช้งานระยะยาว' }, { t: 'ที่ดิน', b: 'n', why: 'ถือใช้ระยะยาว' }, { t: 'ค่าลิขสิทธิ์', b: 'n', why: 'สินทรัพย์ไม่มีตัวตน' }]);
  S('g-liab', [{ id: 'c', label: 'หมุนเวียน' }, { id: 'n', label: 'ไม่หมุนเวียน' }], [
    { t: 'เจ้าหนี้การค้า', b: 'c', why: 'ชำระภายใน 1 ปี' }, { t: 'ค่าใช้จ่ายค้างจ่าย', b: 'c', why: 'ชำระเร็ว' }, { t: 'ตั๋วเงินจ่าย 6 เดือน', b: 'c', why: 'ครบกำหนดภายใน 1 ปี' },
    { t: 'หุ้นกู้ 5 ปี', b: 'n', why: 'เกิน 1 ปี' }, { t: 'เงินกู้ธนาคาร 10 ปี', b: 'n', why: 'เกิน 1 ปี' }, { t: 'ภาษีค้างจ่าย', b: 'c', why: 'ชำระภายใน 1 ปี' }]);
  G.match($('g-en'), { pairs: [['เงินสดและรายการเทียบเท่า', 'Cash and cash equivalents'], ['ลูกหนี้การค้า', 'Accounts receivable'], ['สินค้าคงเหลือ', 'Inventories'], ['เจ้าหนี้การค้า', 'Accounts payable'], ['กำไรสะสม', 'Retained earnings'], ['ส่วนของผู้ถือหุ้น', "Shareholders' equity"]] });
  G.order($('g-plorder'), { items: ['ยอดขาย (Sales)', 'ต้นทุนขาย (COGS)', 'กำไรขั้นต้น (Gross profit)', 'ค่าใช้จ่ายในการขายและบริหาร', 'กำไรก่อนดอกเบี้ยและภาษี (EBIT)', 'ดอกเบี้ยจ่าย', 'ภาษีเงินได้', 'กำไรสุทธิ (Net income)'] });
  S('g-3s', [{ id: 'b', label: 'งบฐานะการเงิน' }, { id: 'p', label: 'งบกำไรขาดทุน' }, { id: 'c', label: 'งบกระแสเงินสด' }], [
    { t: 'ลูกหนี้การค้า', b: 'b', why: 'สินทรัพย์' }, { t: 'ต้นทุนขาย', b: 'p', why: 'ค่าใช้จ่าย' }, { t: 'เงินสดรับจากการขายหุ้น', b: 'c', why: 'จัดหาเงินทุน' },
    { t: 'กำไรสะสม', b: 'b', why: 'ส่วนของผู้ถือหุ้น' }, { t: 'ดอกเบี้ยจ่าย', b: 'p', why: 'ค่าใช้จ่ายทางการเงิน' }, { t: 'เงินสดจ่ายซื้อเครื่องจักร', b: 'c', why: 'กิจกรรมลงทุน' }]);
  G.quiz($('g-qcs'), { questions: [
    { q: 'ฐานร่วมของงบกำไรขาดทุนใช้รายการใดเป็นฐาน 100%', o: ['ยอดขาย', 'สินทรัพย์รวม', 'กำไรสุทธิ', 'ต้นทุนขาย'], a: 0, why: 'งบกำไรขาดทุนใช้ยอดขาย' },
    { q: 'ฐานร่วมของงบฐานะการเงินใช้รายการใดเป็นฐาน 100%', o: ['สินทรัพย์รวม', 'ยอดขาย', 'ส่วนของผู้ถือหุ้น', 'หนี้สินรวม'], a: 0, why: 'ใช้สินทรัพย์รวม' },
    { q: 'ABC ปี 2568 สินค้าคงเหลือ 370.8 จากสินทรัพย์รวม 1,023.4 คิดเป็นประมาณ', o: ['36.2%', '27.5%', '14.8%', '57.1%'], a: 0, why: '370.8 ÷ 1,023.4 × 100' },
    { q: 'ต้นทุนขายต่อยอดขายเพิ่มขึ้น แปลว่า', o: ['อัตรากำไรขั้นต้นลดลง', 'อัตรากำไรขั้นต้นเพิ่มขึ้น', 'หนี้ลดลง', 'ไม่มีผล'], a: 0, why: 'Gross Profit Margin = 100% − COGS%' }] });
  var dfl = 1;
  var bs = [['เงินสด', 'ลูกหนี้', 'สินค้าคงเหลือ', 'สินทรัพย์ถาวรสุทธิ'], ['เจ้าหนี้การค้า', 'เงินกู้ระยะยาว', 'กำไรสะสม']];
  G.drill($('g-drill-cs'), { gen: function () {
    var ta = pick([500, 800, 1000, 1200, 2000]), pc = pick([5, 10, 15, 20, 25, 30, 40]), v = ta * pc / 100, nm = pick(bs[0].concat(bs[1]));
    return { q: 'สินทรัพย์รวม <b>' + nf(ta) + '</b> ล้านบาท · <b>' + nm + '</b> <b>' + nf(v) + '</b> ล้านบาท', fields: [{ label: 'ร้อยละของสินทรัพย์รวม', ans: pc, tol: 0.06, unit: '%', show: d1(pc) }], why: nf(v) + ' ÷ ' + nf(ta) + ' × 100 = ' + d1(pc) + '%' };
  } });
  S('g-grp', [{ id: 'l', label: 'อัตราส่วนแสดงสภาพคล่อง (Liquidity Ratios)' }, { id: 'a', label: 'อัตราส่วนวัดประสิทธิภาพการดำเนินงาน (Efficiency Ratios)' }, { id: 'v', label: 'อัตราส่วนวัดการก่อหนี้ (Leverage Ratios)' }, { id: 'p', label: 'อัตราส่วนวัดความสามารถในการทำกำไร (Profitability Ratios)' }, { id: 'm', label: 'อัตราส่วนราคาตลาด (Market Price Ratios)' }], [
    { t: 'Current Ratio', b: 'l', why: 'อัตราส่วนสภาพคล่อง' }, { t: 'Quick Ratio', b: 'l', why: 'อัตราส่วนสภาพคล่องหมุนเร็ว' }, { t: 'Account Receivable Turnover', b: 'a', why: 'หมุนลูกหนี้' }, { t: 'Inventory Turnover', b: 'a', why: 'หมุนสินค้า' }, { t: 'Total Asset Turnover', b: 'a', why: 'หมุนสินทรัพย์' },
    { t: 'Debt Ratio', b: 'v', why: 'หนี้ต่อสินทรัพย์' }, { t: 'Interest Coverage Ratio', b: 'v', why: 'ความสามารถจ่ายดอกเบี้ย' }, { t: 'Return on Equity', b: 'p', why: 'ผลตอบแทนส่วนผู้ถือหุ้น' }, { t: 'Net Profit Margin', b: 'p', why: 'กำไรสุทธิต่อขาย' }, { t: 'P/E', b: 'm', why: 'ราคาต่อกำไร' }, { t: 'P/BV', b: 'm', why: 'ราคาต่อมูลค่าบัญชี' }]);
  G.drill($('g-drill-liq'), { gen: function () {
    var ca = pick([300, 400, 500, 600]), inv = pick([80, 100, 150, 200]), cl = pick([200, 250, 300, 400]), cr = ca / cl, qr = (ca - inv) / cl;
    return { q: 'สินทรัพย์หมุนเวียน <b>' + ca + '</b> · สินค้าคงเหลือ <b>' + inv + '</b> · หนี้สินหมุนเวียน <b>' + cl + '</b>', fields: [{ label: 'Current Ratio', ans: cr, tol: 0.011, unit: 'เท่า', show: d2(cr) }, { label: 'Quick Ratio', ans: qr, tol: 0.011, unit: 'เท่า', show: d2(qr) }], why: 'Current Ratio = ' + ca + ' ÷ ' + cl + ' = ' + d2(cr) + ' · Quick Ratio = (' + ca + ' − ' + inv + ') ÷ ' + cl + ' = ' + d2(qr) };
  } });
  G.range(['lq-ca', 'lq-inv', 'lq-cl'], function (ca, inv, cl) {
    $('lq-cao').textContent = nf(ca); $('lq-invo').textContent = nf(inv); $('lq-clo').textContent = nf(cl);
    var cr = ca / cl, qr = (ca - inv) / cl;
    $('lq-cr').textContent = d2(cr); $('lq-qr').textContent = d2(qr); $('lq-gap').textContent = d2(cr - qr);
    $('lq-ind').textContent = (cr >= 1.5 ? 'Current Ratio สูงกว่า' : 'Current Ratio ต่ำกว่า') + ' · ' + (qr >= 0.6 ? 'Quick Ratio สูงกว่า' : 'Quick Ratio ต่ำกว่า');
    var v = $('lq-vd'); v.className = 'verdict ' + (qr >= 0.6 && cr >= 1.5 ? 'ok' : 'bad');
    v.textContent = 'สินค้าคงเหลือ ' + nf(inv) + ' ล้านบาท คิดเป็น ' + d1(inv / ca * 100) + '% ของสินทรัพย์หมุนเวียน ยิ่งสัดส่วนสูง Quick Ratio ยิ่งต่ำกว่า Current Ratio';
  });
  G.drill($('g-drill-act'), { gen: function () {
    var s = pick([1200, 1800, 2400, 3000]), ar = pick([100, 150, 200, 300]), c = pick([900, 1200, 1500]), iv = pick([100, 150, 300]), art = s / ar, acp = 365 / art, ito = c / iv, aip = 365 / ito;
    return { q: 'ขาย <b>' + nf(s) + '</b> · ลูกหนี้ <b>' + ar + '</b> · ต้นทุนขาย <b>' + nf(c) + '</b> · สินค้า <b>' + iv + '</b>', fields: [{ label: 'Account Receivable Turnover', ans: art, tol: 0.011, unit: 'เท่า', show: d2(art) }, { label: 'Average Collection Period', ans: acp, tol: 0.15, unit: 'วัน', show: d1(acp) }, { label: 'Inventory Turnover', ans: ito, tol: 0.011, unit: 'เท่า', show: d2(ito) }, { label: 'Average Sale Period', ans: aip, tol: 0.15, unit: 'วัน', show: d1(aip) }], why: 'Account Receivable Turnover = ' + s + '/' + ar + ' · Average Collection Period = 365/ART · Inventory Turnover = ' + c + '/' + iv + ' · Average Sale Period = 365/ITO' };
  } });
  G.drill($('g-drill-lev'), { gen: function () {
    var ta = pick([800, 1000, 1500]), tl = ta * pick([0.3, 0.4, 0.5, 0.6]), eq = ta - tl, eb = pick([100, 150, 200, 300]), it = pick([10, 20, 25, 50]);
    return { q: 'สินทรัพย์รวม <b>' + nf(ta) + '</b> · หนี้สินรวม <b>' + nf(tl) + '</b> · EBIT <b>' + eb + '</b> · ดอกเบี้ย <b>' + it + '</b>', fields: [{ label: 'Debt Ratio', ans: tl / ta * 100, tol: 0.06, unit: '%', show: d1(tl / ta * 100) }, { label: 'D/E', ans: tl / eq * 100, tol: 0.06, unit: '%', show: d1(tl / eq * 100) }, { label: 'Interest Coverage Ratio', ans: eb / it, tol: 0.011, unit: 'เท่า', show: d2(eb / it) }], why: 'Debt Ratio = ' + nf(tl) + '/' + nf(ta) + ' · D/E = ' + nf(tl) + '/' + nf(eq) + ' · Interest Coverage Ratio = ' + eb + '/' + it };
  } });
  G.drill($('g-drill-prof'), { gen: function () {
    var s = pick([1000, 2000, 3000]), gp = s * pick([0.2, 0.25, 0.3]), ni = s * pick([0.04, 0.06, 0.08]), ta = pick([800, 1000, 1500]), eq = ta * pick([0.5, 0.6, 0.7]);
    return { q: 'ขาย <b>' + nf(s) + '</b> · กำไรขั้นต้น <b>' + nf(gp) + '</b> · กำไรสุทธิ <b>' + nf(ni) + '</b> · สินทรัพย์ <b>' + nf(ta) + '</b> · ส่วนทุน <b>' + nf(eq) + '</b>', fields: [{ label: 'Gross Profit Margin', ans: gp / s * 100, tol: 0.06, unit: '%', show: d1(gp / s * 100) }, { label: 'Return on Asset', ans: ni / ta * 100, tol: 0.06, unit: '%', show: d1(ni / ta * 100) }, { label: 'Return on Equity', ans: ni / eq * 100, tol: 0.06, unit: '%', show: d1(ni / eq * 100) }], why: 'Gross Profit Margin = GP/ขาย · Return on Asset = NI/TA · Return on Equity = NI/Equity' };
  } });
  G.drill($('g-drill-mkt'), { gen: function () {
    var ni = pick([200, 300, 400, 500]), sh = pick([50, 100, 200]), eq = pick([800, 1000, 1600]), p = pick([20, 30, 50, 80]), eps = ni / sh, bv = eq / sh;
    return { q: 'กำไรสุทธิ <b>' + ni + '</b> ล้านบาท · หุ้น <b>' + sh + '</b> ล้านหุ้น · ส่วนทุน <b>' + eq + '</b> ล้านบาท · ราคา <b>' + p + '</b> บาท', fields: [{ label: 'EPS', ans: eps, tol: 0.011, unit: 'บาท', show: d2(eps) }, { label: 'P/E', ans: p / eps, tol: 0.06, unit: 'เท่า', show: d1(p / eps) }, { label: 'BVPS', ans: bv, tol: 0.011, unit: 'บาท', show: d2(bv) }, { label: 'P/BV', ans: p / bv, tol: 0.011, unit: 'เท่า', show: d2(p / bv) }], why: 'EPS = NI/หุ้น · P/E = ราคา/EPS · BVPS = ส่วนทุน/หุ้น · P/BV = ราคา/BVPS' };
  } });
  G.range(['dp-n', 'dp-t', 'dp-m'], function (n, t, m) {
    $('dp-no').textContent = d1(n) + '%'; $('dp-to').textContent = d2(t); $('dp-mo').textContent = d2(m);
    var roa = n * t, roe = roa * m;
    $('dp-a').textContent = d1(roa) + '%'; $('dp-e').textContent = d1(roe) + '%'; $('dp-d').textContent = d1((1 - 1 / m) * 100) + '%';
    $('dp-i').textContent = (roa >= 20 ? 'Return on Asset สูงกว่า' : 'Return on Asset ต่ำกว่า') + ' · ' + (roe >= 25 ? 'Return on Equity สูงกว่า' : 'Return on Equity ต่ำกว่า');
    var v = $('dp-vd'); v.className = 'verdict ' + (roe >= 25 ? 'ok' : 'bad');
    v.textContent = 'Return on Equity = ' + d1(n) + '% × ' + d2(t) + ' × ' + d2(m) + ' = ' + d1(roe) + '% · เพิ่ม Equity Multiplier (ใช้หนี้มากขึ้น) ทำให้ Return on Equity สูงขึ้น แต่ความเสี่ยงสูงขึ้นด้วย';
  });
  var up = '2568 ดีขึ้น', dn = '2568 แย่ลง', sm = 'ใกล้เคียง';
  S('g-self', [{ id: 'u', label: up }, { id: 'd', label: dn }, { id: 's', label: sm }], [
    { t: 'Current Ratio 1.86 → 1.79', b: 's', why: 'ลดเล็กน้อย' }, { t: 'Quick Ratio 0.83 → 0.65', b: 'd', why: 'ลดชัดเจน' }, { t: 'Average Collection Period 39.2 → 28.6 วัน', b: 'u', why: 'เก็บหนี้เร็วขึ้น' }, { t: 'Average Sale Period 62.7 → 65.3 วัน', b: 's', why: 'ช้าลงเล็กน้อย' },
    { t: 'Debt Ratio 49.7% → 37.8%', b: 'u', why: 'ภาระหนี้ลดลง' }, { t: 'Interest Coverage Ratio 10.1 → 39.7 เท่า', b: 'u', why: 'จ่ายดอกเบี้ยได้มากขึ้น' }, { t: 'Net Profit Margin 7.1% → 6.1%', b: 'd', why: 'กำไรสุทธิต่อขายลดลง' }, { t: 'Return on Equity 31.9% → 25.8%', b: 'd', why: 'ผลตอบแทนผู้ถือหุ้นลดลง' }]);
  S('g-ind', [{ id: 'u', label: 'ดีกว่าอุตสาหกรรม' }, { id: 'd', label: 'แย่กว่าอุตสาหกรรม' }], [
    { t: 'Current Ratio 1.79 (อุตสาหกรรม 1.5)', b: 'u', why: 'สูงกว่า' }, { t: 'Quick Ratio 0.65 (0.6)', b: 'u', why: 'สูงกว่า' }, { t: 'Account Receivable Turnover 12.76 (15)', b: 'd', why: 'ต่ำกว่า' }, { t: 'Inventory Turnover 5.59 (6.0)', b: 'd', why: 'ต่ำกว่า' },
    { t: 'Debt Ratio 37.8% (50%)', b: 'u', why: 'หนี้ต่ำกว่า' }, { t: 'Interest Coverage Ratio 39.7 (15)', b: 'u', why: 'สูงกว่า' }, { t: 'Net Profit Margin 6.1% (12%)', b: 'd', why: 'ต่ำกว่า' }, { t: 'Return on Equity 25.8% (25%)', b: 'u', why: 'ใกล้/สูงกว่าเล็กน้อย' }]);
  G.match($('g-lim'), { pairs: [['ใช้ข้อมูลในอดีต', 'ไม่ได้บอกอนาคตโดยตรง'], ['นโยบายบัญชีต่างกัน', 'เทียบข้ามกิจการได้ยาก'], ['ภาวะเงินเฟ้อ', 'ตัวเลขต้นทุนเดิมบิดเบือนมูลค่า'], ['ค่าเฉลี่ยอุตสาหกรรม', 'อาจไม่เหมาะกับกิจการที่หลากหลายธุรกิจ']] });
  G.quiz($('g-q3a'), { questions: [
    { q: 'สินทรัพย์หมุนเวียน 600 หนี้สินหมุนเวียน 300 สินค้าคงเหลือ 150 ค่า Quick Ratio คือ', o: ['1.50', '2.00', '0.50', '1.00'], a: 0, why: '(600 − 150) ÷ 300' },
    { q: 'Average Collection Period คำนวณจาก', o: ['365 ÷ Account Receivable Turnover', 'Account Receivable Turnover ÷ 365', 'ขาย ÷ สินค้า', 'ต้นทุนขาย ÷ ลูกหนี้'], a: 0, why: 'ระยะเวลาเก็บหนี้เฉลี่ย' },
    { q: 'Interest Coverage Ratio = EBIT ÷ ดอกเบี้ยจ่าย ถ้า EBIT 240 ดอกเบี้ยจ่าย 6 จะได้', o: ['40 เท่า', '4 เท่า', '0.025 เท่า', '246 เท่า'], a: 0, why: '240 ÷ 6' },
    { q: 'Return on Equity = Net Profit Margin × Total Asset Turnover × Equity Multiplier ถ้า Net Profit Margin 5% Total Asset Turnover 2 และ Equity Multiplier 1.5 จะได้', o: ['15%', '10%', '7.5%', '3.3%'], a: 0, why: '5 × 2 × 1.5' },
    { q: 'P/E ต่ำมากอาจหมายถึง', o: ['ตลาดคาดการเติบโตต่ำ หรือราคาถูก', 'กำไรติดลบเสมอ', 'หนี้สูงเสมอ', 'จ่ายปันผลสูงเสมอ'], a: 0, why: 'ต้องดูบริบทอุตสาหกรรม' },
    { q: 'ข้อใดเป็นข้อจำกัดของการวิเคราะห์อัตราส่วน', o: ['ใช้ข้อมูลในอดีต', 'คำนวณไม่ได้', 'ใช้เฉพาะกิจการใหญ่', 'ไม่ใช้ตัวเลข'], a: 0, why: 'ไม่ใช่ตัวทำนายอนาคต' }] });

  /* ---- Part 3 ---- */
  S('g-su', [{ id: 's', label: 'ที่มา (Source)' }, { id: 'u', label: 'ที่ใช้ไป (Use)' }], [
    { t: 'ลูกหนี้ลดลง', b: 's', why: 'สินทรัพย์ลด' }, { t: 'สินค้าคงเหลือเพิ่มขึ้น', b: 'u', why: 'สินทรัพย์เพิ่ม' }, { t: 'เจ้าหนี้การค้าเพิ่มขึ้น', b: 's', why: 'หนี้สินเพิ่ม' },
    { t: 'ชำระคืนเงินกู้', b: 'u', why: 'หนี้สินลด' }, { t: 'ออกหุ้นเพิ่มทุน', b: 's', why: 'ทุนเพิ่ม' }, { t: 'จ่ายเงินปันผล', b: 'u', why: 'ทุนลด' }, { t: 'ขายอุปกรณ์เก่า', b: 's', why: 'สินทรัพย์ลด' }, { t: 'ซื้อเครื่องจักร', b: 'u', why: 'สินทรัพย์เพิ่ม' }]);
  S('g-cfact', [{ id: 'o', label: 'ดำเนินงาน' }, { id: 'i', label: 'ลงทุน' }, { id: 'f', label: 'จัดหาเงินทุน' }], [
    { t: 'รับเงินจากลูกค้า', b: 'o', why: 'ขายสินค้า' }, { t: 'จ่ายซื้อสินค้า', b: 'o', why: 'ต้นทุนดำเนินงาน' }, { t: 'ซื้ออาคาร', b: 'i', why: 'สินทรัพย์ถาวร' }, { t: 'ขายเงินลงทุน', b: 'i', why: 'เงินลงทุน' },
    { t: 'กู้เงินธนาคาร', b: 'f', why: 'หนี้' }, { t: 'จ่ายเงินปันผล', b: 'f', why: 'ผู้ถือหุ้น' }, { t: 'ออกหุ้น', b: 'f', why: 'ทุน' }, { t: 'จ่ายภาษี', b: 'o', why: 'ดำเนินงาน' }, { t: 'ตั๋วเงินจ่ายเพิ่ม (กู้ยืม)', b: 'f', why: 'การกู้ยืม' }]);
  S('g-bsu', [{ id: 's', label: 'ที่มา (Source)' }, { id: 'u', label: 'ที่ใช้ไป (Use)' }], [
    { t: 'ลูกหนี้ −100', b: 's', why: 'สินทรัพย์ลด' }, { t: 'สินค้าคงเหลือ −300', b: 's', why: 'สินทรัพย์ลด' }, { t: 'สินทรัพย์ไม่หมุนเวียน (ทุน) +300', b: 'u', why: 'สินทรัพย์เพิ่ม' },
    { t: 'ค่าเสื่อมราคาสะสม +100', b: 's', why: 'ไม่ใช่เงินสด' }, { t: 'เจ้าหนี้การค้า +200', b: 's', why: 'หนี้เพิ่ม' }, { t: 'ตั๋วเงินจ่าย −100', b: 'u', why: 'หนี้ลด' }, { t: 'ค่าใช้จ่ายค้างจ่าย −100', b: 'u', why: 'หนี้ลด' },
    { t: 'หนี้สินไม่หมุนเวียน +200', b: 's', why: 'หนี้เพิ่ม' }, { t: 'กำไรสะสม +100', b: 's', why: 'ทุนเพิ่ม' }, { t: 'เงินสดและหลักทรัพย์ +500', b: 'u', why: 'ผลลัพธ์ของทุกรายการ' }]);
  S('g-cmp', [{ id: 'r', label: 'สมเหตุสมผล' }, { id: 'w', label: 'ไม่สมเหตุสมผล' }], [
    { t: 'Baker มีเงินสดเพิ่มจากการดำเนินงานที่แข็งแรง', b: 'r', why: 'CFO +780' }, { t: 'คู่แข่งดีกว่าเพราะเงินสดเพิ่ม 700', b: 'w', why: 'CFO ติดลบ มาจากขายสินทรัพย์และกู้เงิน' },
    { t: 'คู่แข่งพึ่งพาแหล่งเงินทุนภายนอก', b: 'r', why: 'จัดหาเงิน +700' }, { t: 'ควรดูเงินสดสุทธิอย่างเดียว', b: 'w', why: 'ต้องแยกดู 3 กิจกรรม' }]);
  G.drill($('g-drill-cf'), { gen: function () {
    var ni = pick([100, 150, 200, 250]), dep = pick([20, 40, 60]), ar = pick([-40, 30, 50]), inv = pick([-30, 20, 60]), ap = pick([-20, 30, 40]), cfo = ni + dep - ar - inv + ap;
    return { q: 'NI <b>' + ni + '</b> · ค่าเสื่อมราคา <b>' + dep + '</b> · ลูกหนี้เพิ่ม <b>' + ar + '</b> · สินค้าเพิ่ม <b>' + inv + '</b> · เจ้าหนี้เพิ่ม <b>' + ap + '</b> (ลบ = ลดลง)', fields: [{ label: 'CFO', ans: cfo, tol: 0.5, unit: 'ล้านบาท', show: nf(cfo) }], why: 'CFO = ' + ni + ' + ' + dep + ' − (' + ar + ') − (' + inv + ') + (' + ap + ') = ' + nf(cfo) };
  } });
  G.range(['cf-ni', 'cf-dep', 'cf-ar', 'cf-inv', 'cf-ap'], function (ni, dep, ar, inv, ap) {
    ['ni', 'dep', 'ar', 'inv', 'ap'].forEach(function (k, i) { $('cf-' + k + 'o').textContent = nf([ni, dep, ar, inv, ap][i]); });
    var cfo = ni + dep - ar - inv + ap;
    $('cf-cfo').textContent = nf(cfo); $('cf-ni2').textContent = ni !== 0 ? d2(cfo / ni) : '-'; $('cf-gap').textContent = nf(cfo - ni);
    $('cf-sig').textContent = cfo < 0 ? 'ดำเนินงานติดลบ' : cfo < ni ? 'CFO ต่ำกว่ากำไร' : 'CFO ไม่ต่ำกว่ากำไร';
    var v = $('cf-vd'); v.className = 'verdict ' + (cfo >= Math.max(ni, 0) ? 'ok' : 'bad');
    v.textContent = 'CFO = ' + nf(ni) + ' + ' + nf(dep) + ' − (' + nf(ar) + ') − (' + nf(inv) + ') + (' + nf(ap) + ') = ' + nf(cfo) + ' ล้านบาท · ลูกหนี้หรือสินค้าที่เพิ่มดึงเงินสดออก';
  });
  G.quiz($('g-q3b'), { questions: [
    { q: 'ค่าเสื่อมราคาในการหา CFO แบบทางอ้อม', o: ['บวกกลับ', 'หักออก', 'ไม่เกี่ยวข้อง', 'จัดเป็นกิจกรรมลงทุน'], a: 0, why: 'เป็นค่าใช้จ่ายที่ไม่ใช่เงินสด' },
    { q: 'ลูกหนี้การค้าเพิ่มขึ้น 50 ผลต่อ CFO', o: ['ลด 50', 'เพิ่ม 50', 'ไม่มีผล', 'ลด 100'], a: 0, why: 'ขายแล้วยังไม่ได้เงิน' },
    { q: 'การจ่ายเงินปันผลจัดอยู่ในกิจกรรม', o: ['จัดหาเงินทุน', 'ดำเนินงาน', 'ลงทุน', 'ไม่แสดงในงบ'], a: 0, why: 'เกี่ยวกับผู้ถือหุ้น' },
    { q: 'กำไรสุทธิ 180 กำไรสะสมเพิ่ม 100 เงินปันผลจ่ายเท่ากับ', o: ['80', '280', '100', '180'], a: 0, why: 'DIV = NI − ΔRE' },
    { q: 'ผลรวม Sources และ Uses ต้อง', o: ['เท่ากัน', 'Sources มากกว่า', 'Uses มากกว่า', 'ไม่ต้องตรวจ'], a: 0, why: 'งบฐานะการเงินต้องสมดุล' },
    { q: 'ข้อใดบอกสุขภาพกิจการได้ดีที่สุด', o: ['CFO เป็นบวกต่อเนื่อง', 'เงินสดสุทธิเพิ่มทุกปี', 'กู้เงินได้มาก', 'ขายสินทรัพย์ได้'], a: 0, why: 'เงินสดจากการดำเนินงานจริง' }] });
})();
