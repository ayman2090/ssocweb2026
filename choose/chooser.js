/* shows one section with all its designs and lets one be chosen */
(function(){
  var cfg = SECTIONS.filter(function(s){ return s.key === document.body.dataset.choose; })[0];
  var at = SECTIONS.indexOf(cfg), main = document.getElementById('main'), opts = [];
  var chosen = readChoices()[cfg.key], mem = chosen ? chosen.id : '';

  var keep = [];
  function top(e){ while (e && e.parentNode !== main) e = e.parentNode; return e; }
  var cur = document.querySelector(cfg.cur);
  keep.push(top(cur));
  opts.push({ el: cur });
  if (cfg.samples === 'shadow') {
    var host = document.getElementById('tls');
    keep.push(host);
    Array.prototype.forEach.call(host.shadowRoot.querySelectorAll('section'), function(e){ opts.push({ el: e }); });
    var intro = host.shadowRoot.querySelector('.intro'); if (intro) intro.style.display = 'none';
  } else if (cfg.samples) {
    Array.prototype.forEach.call(document.querySelectorAll(cfg.samples), function(e){ keep.push(top(e)); opts.push({ el: e }); });
  }
  Array.prototype.forEach.call(main.children, function(c){ if (keep.indexOf(c) < 0) c.style.setProperty('display', 'none', 'important'); });
  ['header.hdr', 'footer.ftr', 'nav.qa', '#cookie', '#alertBar'].forEach(function(q){
    var e = document.querySelector(q); if (e) e.style.setProperty('display', 'none', 'important');
  });

  function name(o, i){
    var m = o.el.querySelector('.mname'), tag = o.el.querySelector('.head .tag'), h = o.el.querySelector('.head h2');
    if (m) return m.innerHTML;
    if (tag) return tag.innerHTML + (h ? ' · ' + h.innerHTML : '');
    return i === 0 ? bi('Current design', 'التصميم الحالي') : bi('Design ' + (i + 1), 'التصميم ' + (i + 1));
  }

  opts.forEach(function(o, i){
    o.id = i === 0 ? 'current' : 'sample' + i;
    var label = name(o, i);
    if (i === 0 && o.el.querySelector('.mname')) label += ' (' + bi('current', 'الحالي') + ')';
    var tmp = document.createElement('div'); tmp.innerHTML = label;
    Array.prototype.forEach.call(tmp.querySelectorAll('.ar'), function(e){ e.remove(); });
    o.text = tmp.textContent.trim();
    var bar = document.createElement('div');
    bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:12px 20px;background:#fff;color:#1b1719;border-top:6px solid #C29A6B;font:600 1rem/1.4 system-ui,sans-serif';
    bar.innerHTML = '<span>' + bi('Option ' + (i + 1) + ' of ' + opts.length, 'الخيار ' + (i + 1) + ' من ' + opts.length) + ' · ' + label + '</span>';
    var b = document.createElement('button'); b.type = 'button';
    b.addEventListener('click', function(){ pick(o); });
    bar.appendChild(b); o.btn = b; o.bar = bar;
    o.el.parentNode.insertBefore(bar, o.el);
  });

  var tool = document.createElement('div');
  tool.style.cssText = 'position:sticky;top:0;z-index:999;display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between;padding:10px 20px;background:#111113;color:#F3EEE7;font:600 .95rem/1.4 system-ui,sans-serif;border-bottom:3px solid #8A1538';
  var link = 'color:#C29A6B;text-decoration:none';
  tool.innerHTML = '<a style="' + link + '" href="index.html">' + bi('All sections', 'كل الأقسام') + '</a>' +
    '<span>' + bi(cfg.en, cfg.ar) + ' · <span id="chStatus" aria-live="polite"></span></span>' +
    '<span style="display:flex;gap:14px;align-items:center">' +
    (at > 0 ? '<a style="' + link + '" href="' + SECTIONS[at - 1].file + '">' + bi('Previous', 'السابق') + '</a>' : '') +
    (at < SECTIONS.length - 1 ? '<a style="' + link + '" href="' + SECTIONS[at + 1].file + '">' + bi('Next section', 'القسم التالي') + '</a>' : '') +
    '<button type="button" id="chLang" style="background:none;border:1px solid #C29A6B;color:#C29A6B;border-radius:999px;padding:4px 14px;cursor:pointer">عربي / English</button></span>';
  document.body.insertBefore(tool, document.body.firstChild);
  document.getElementById('chLang').addEventListener('click', function(){ document.getElementById('langBtn').click(); });

  function paint(){
    var sel = null;
    opts.forEach(function(o){
      var on = o.id === mem; if (on) sel = o;
      o.btn.innerHTML = on ? '✓ ' + bi('Chosen', 'تم الاختيار') : bi('Choose this design', 'اختر هذا التصميم');
      o.btn.setAttribute('aria-pressed', String(on));
      o.btn.style.cssText = 'cursor:pointer;border-radius:999px;padding:8px 20px;font:600 .95rem system-ui,sans-serif;border:2px solid #8A1538;background:' + (on ? '#8A1538;color:#fff' : '#fff;color:#8A1538');
      o.bar.style.background = on ? '#f6e3c8' : '#fff';
    });
    document.getElementById('chStatus').innerHTML = sel ? bi('Chosen: ', 'المختار: ') + '<bdi>' + sel.text + '</bdi>' : bi('Nothing chosen yet', 'لم يتم الاختيار بعد');
  }
  function pick(o){
    var all = readChoices();
    if (mem === o.id) { mem = ''; delete all[cfg.key]; }
    else { mem = o.id; all[cfg.key] = { id: o.id, text: o.text }; }
    if (!saveChoices(all)) alert('This browser could not save the choice. Please note it down.');
    paint();
  }
  paint();
  window.scrollTo(0, 0);
})();
