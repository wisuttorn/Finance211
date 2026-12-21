/* Mini spreadsheet (Excel-style) viewer: shows cells, formulas and live calculation. No data is stored. */
(function () {
  var COLS = ['A', 'B', 'C', 'D', 'E', 'F'];
  function colN(c) { return c.charCodeAt(0) - 64; }
  function expand(a, b) {
    var m1 = /^([A-Z]+)(\d+)$/.exec(a), m2 = /^([A-Z]+)(\d+)$/.exec(b), out = [];
    for (var r = +m1[2]; r <= +m2[2]; r++) for (var c = colN(m1[1]); c <= colN(m2[1]); c++) out.push(String.fromCharCode(64 + c) + r);
    return out;
  }
  var REF = /\$?([A-Z]{1,2})\$?(\d+)(?::\$?([A-Z]{1,2})\$?(\d+))?/g;
  function Model(cells) {
    this.def = cells; this.cur = {}; this.memo = {};
    for (var k in cells) this.cur[k] = cells[k];
  }
  Model.prototype.reset = function () { this.cur = {}; for (var k in this.def) this.cur[k] = this.def[k]; this.memo = {}; };
  Model.prototype.set = function (a, v) { this.cur[a] = v; this.memo = {}; };
  Model.prototype.refs = function (a) {
    var f = this.cur[a], out = [];
    if (typeof f !== 'string' || f.charAt(0) !== '=') return out;
    f.replace(REF, function (m, c1, r1, c2, r2) { if (c2) out = out.concat(expand(c1 + r1, c2 + r2)); else out.push(c1 + r1); return m; });
    return out;
  };
  Model.prototype.val = function (a) {
    var self = this;
    if (a in this.memo) return this.memo[a];
    var f = this.cur[a];
    if (f === undefined || f === null || f === '') return 0;
    if (typeof f === 'number') return f;
    if (typeof f === 'string' && f.charAt(0) !== '=') return f;
    this.memo[a] = 0;
    var js = f.slice(1);
    js = js.replace(REF, function (m, c1, r1, c2, r2) { return c2 ? 'R("' + c1 + r1 + '","' + c2 + r2 + '")' : 'V("' + c1 + r1 + '")'; });
    js = js.replace(/<>/g, '!=').replace(/(^|[^<>=!])=(?!=)/g, '$1==');
    var V = function (x) { var v = self.val(x); return typeof v === 'number' ? v : (parseFloat(v) || 0); };
    var R = function (x, y) { return expand(x, y).map(V); };
    var flat = function (a) { var o = []; a.forEach(function (x) { if (Array.isArray(x)) o = o.concat(x); else o.push(x); }); return o; };
    var fn = {
      SUM: function () { return flat([].slice.call(arguments)).reduce(function (s, x) { return s + x; }, 0); },
      IF: function (c, a, b) { return c ? a : b; }, AND: function () { return [].slice.call(arguments).every(Boolean); },
      MIN: function () { return Math.min.apply(null, flat([].slice.call(arguments))); }, MAX: function () { return Math.max.apply(null, flat([].slice.call(arguments))); },
      CEILING: function (x, s) { return Math.ceil(Math.round(x / s * 1e9) / 1e9) * s; }, FLOOR: function (x, s) { return Math.floor(Math.round(x / s * 1e9) / 1e9) * s; }
    };
    var v;
    try { v = (new Function('V', 'R', 'SUM', 'IF', 'AND', 'MIN', 'MAX', 'CEILING', 'FLOOR', 'return (' + js + ');'))(V, R, fn.SUM, fn.IF, fn.AND, fn.MIN, fn.MAX, fn.CEILING, fn.FLOOR); } catch (e) { v = NaN; }
    if (typeof v === 'boolean') v = v ? 1 : 0;
    this.memo[a] = v; return v;
  };
  function fmtNum(v, f) {
    if (typeof v !== 'number') return v === undefined ? '' : String(v);
    if (!isFinite(v)) return '#ERR';
    if (f === 'pct') return Math.round(v * 1000) / 10 + '%';
    var r = Math.round(v * 100) / 100;
    return r.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }
  /* sheet: {rows:[{r, kind, A, cells:{B:..}, fmt}], cells: {addr: value}} */
  function mount(el, sheet, opt) {
    var model = new Model(sheet.cells), rowsSel = (el.getAttribute('data-rows') || '').split(',').filter(Boolean), show = {};
    rowsSel.forEach(function (p) { var q = p.split('-'); for (var i = +q[0]; i <= +(q[1] || q[0]); i++) show[i] = 1; });
    var editable = el.getAttribute('data-edit') === '1', mode = el.getAttribute('data-mode') || 'value', sel = null;
    var rows = sheet.rows.filter(function (x) { return !rowsSel.length || show[x.r]; });
    var tools = el.getAttribute('data-tools') !== '0';
    el.classList.add('xlwrap');
    var html = '';
    if (tools) html += '<div class="xl-bar"><span class="xl-tabs"><button type="button" data-m="value">ดูค่าที่คำนวณได้</button><button type="button" data-m="formula">ดูสูตรในเซลล์</button></span>' + (editable ? '<button type="button" class="xl-reset">รีเซ็ต</button>' : '') + '<span class="xl-fx"><b class="xl-nm">เซลล์</b><span class="fxi">fx</span><span class="xl-fv">คลิกเซลล์เพื่อดูสูตร</span></span></div>';
    html += '<div class="xl-sc"><table class="xl"><thead><tr><th class="rn"></th>' + COLS.map(function (c) { return '<th class="ch">' + c + '</th>'; }).join('') + '</tr></thead><tbody>';
    rows.forEach(function (row) {
      html += '<tr class="k-' + (row.kind || 'n') + '"><th class="rn">' + row.r + '</th>';
      COLS.forEach(function (c) {
        var a = c + row.r;
        if (c === 'A') { html += '<td class="lbl' + (row.kind === 'sec' ? ' sec' : '') + '" data-a="' + a + '">' + (row.A || '') + '</td>'; return; }
        var has = (a in sheet.cells);
        html += '<td class="c' + (has ? '' : ' e') + '" data-a="' + a + '"></td>';
      });
      html += '</tr>';
    });
    html += '</tbody></table></div>';
    el.innerHTML = html;
    var fmtOf = {}; sheet.rows.forEach(function (r) { fmtOf[r.r] = r.fmt; });
    function draw() {
      [].forEach.call(el.querySelectorAll('td.c'), function (td) {
        var a = td.getAttribute('data-a'), raw = model.cur[a];
        td.classList.remove('inp', 'sel', 'pre', 'fm', 'tx');
        if (raw === undefined) { td.textContent = ''; return; }
        var isF = typeof raw === 'string' && raw.charAt(0) === '=', isT = typeof raw === 'string' && !isF;
        var rn = +a.replace(/\D/g, ''), f = fmtOf[rn];
        if (isT) { td.textContent = raw; td.classList.add('tx'); return; }
        if (!isF) td.classList.add('inp');
        if (isF && mode === 'formula') { td.textContent = raw; td.classList.add('fm'); }
        else if (!isF && editable) { td.innerHTML = '<input type="number" step="any" inputmode="decimal" value="' + (f === 'pct' ? Math.round(raw * 1000) / 10 : raw) + '" data-a="' + a + '" aria-label="' + a + '">' + (f === 'pct' ? '<i>%</i>' : ''); }
        else td.textContent = fmtNum(isF ? model.val(a) : raw, f);
        if (a === sel) td.classList.add('sel');
      });
      if (sel) model.refs(sel).forEach(function (a) { var t = el.querySelector('td.c[data-a="' + a + '"]'); if (t) t.classList.add('pre'); });
      [].forEach.call(el.querySelectorAll('.xl-tabs button'), function (b) { b.classList.toggle('on', b.getAttribute('data-m') === mode); });
      var nm = el.querySelector('.xl-nm'), fv = el.querySelector('.xl-fv');
      if (nm && fv) { if (sel) { var raw = model.cur[sel]; nm.textContent = sel; fv.textContent = (typeof raw === 'string' && raw.charAt(0) === '=') ? raw + '  →  ' + fmtNum(model.val(sel), fmtOf[+sel.replace(/\D/g, '')]) : String(raw); } else { nm.textContent = 'เซลล์'; fv.textContent = 'คลิกเซลล์เพื่อดูสูตร'; } }
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.xl-tabs button'); if (b) { mode = b.getAttribute('data-m'); draw(); return; }
      if (e.target.closest && e.target.closest('.xl-reset')) { model.reset(); draw(); return; }
      var td = e.target.closest && e.target.closest('td.c'); if (td && !td.classList.contains('e')) { sel = td.getAttribute('data-a'); draw(); }
    });
    el.addEventListener('change', function (e) {
      var i = e.target; if (!i.matches || !i.matches('input[data-a]')) return;
      var a = i.getAttribute('data-a'), v = parseFloat(i.value); if (!isFinite(v)) v = 0;
      if (fmtOf[+a.replace(/\D/g, '')] === 'pct') v = v / 100;
      model.set(a, v); draw();
    });
    draw();
  }
  window.XL = { mount: mount, Model: Model };
})();
