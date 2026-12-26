/* Oilson CNC Toolkit official page — theme toggle + tap drill table filter (no tracking, no network) */
(function () {
  var KEY = 'oilson-theme';
  var root = document.documentElement;

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var b = document.getElementById('themeBtn');
    if (b) {
      var toLight = b.getAttribute('data-to-light') || 'Light';
      var toDark = b.getAttribute('data-to-dark') || 'Dark';
      b.textContent = theme === 'light' ? toDark : toLight;
      b.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved !== 'light' && saved !== 'dark') {
    saved = (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
  }
  apply(saved);

  var btn = document.getElementById('themeBtn');
  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
  }

  var input = document.getElementById('tapFilter');
  if (!input) return;

  var tables = Array.prototype.slice.call(document.querySelectorAll('table.tap-table'));
  var count = document.getElementById('filterCount');
  var empty = document.getElementById('filterEmpty');
  var msgTpl = count ? (count.getAttribute('data-msg') || '{n}') : '{n}';
  var total = 0;
  tables.forEach(function (t) { total += t.querySelectorAll('tbody tr').length; });

  function norm(s) {
    return String(s).toLowerCase().replace(/\s+/g, '').replace(/[\u201c\u201d\u2033\u0022]/g, '"');
  }

  function run() {
    var q = norm(input.value);
    var shown = 0;
    tables.forEach(function (t) {
      var rows = t.querySelectorAll('tbody tr');
      var any = 0;
      rows.forEach(function (r) {
        var key = norm(r.getAttribute('data-key') || r.textContent);
        var ok = !q || key.indexOf(q) !== -1;
        r.style.display = ok ? '' : 'none';
        if (ok) any++;
      });
      shown += any;
      var card = t.closest('.table-card');
      if (card) card.style.display = any ? '' : 'none';
    });
    if (count) {
      count.textContent = msgTpl.replace('{n}', String(shown)).replace('{total}', String(total));
    }
    if (empty) empty.hidden = shown !== 0;
  }

  input.addEventListener('input', run);
  input.addEventListener('search', run);
  run();
})();
