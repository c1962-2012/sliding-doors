// Rivedi – motore delle lingue: traduce le scritte dell'app nella lingua scelta e mostra la scelta della lingua
(function () {
  var codes = RIVEDI_LANGS.map(function (l) { return l[0]; });
  var map = {};
  RIVEDI_T.forEach(function (r) { map[r[0]] = r; });
  var lang = null, orig = new WeakMap(), last = new WeakMap();
  var SKIP = "#msgs, .chips, #reps, script, style, textarea, .langpick-list, .pagemodal, #langsel, #helpbtn, #infobtn, #termsbtn, .brand";
  function norm(t) { return t.replace(/\s+/g, " ").trim(); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  function tr(it) {
    if (!lang || lang === "it") return null;
    var i = codes.indexOf(lang), key = norm(it);
    if (!key) return null;
    var r = map[key];
    if (r) return r[i];
    for (var k = 0; k < RIVEDI_RULES.length; k++) {
      var rule = RIVEDI_RULES[k];
      if (rule[0].test(key)) return key.replace(rule[0], rule[1][i - 1]).replace(/\$\d/g, "");
    }
    return null;
  }
  function skip(el) { return el && el.closest && el.closest(SKIP); }

  function doText(n) {
    if (skip(n.parentElement)) return;
    var cur = n.nodeValue;
    if (last.get(n) !== cur) orig.set(n, cur);
    var o = orig.get(n);
    if (o == null) return;
    var t = tr(o), out;
    if (t == null) out = o;
    else { var m = o.match(/^(\s*)[\s\S]*?(\s*)$/); out = m[1] + t + m[2]; }
    if (out !== cur) n.nodeValue = out;
    last.set(n, out);
  }
  function doAttrs(el) {
    if (skip(el)) return;
    ["placeholder", "title", "aria-label"].forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      var key = "data-it-" + a, cur = el.getAttribute(a);
      if (el.getAttribute("data-tr-" + a) !== cur) el.setAttribute(key, cur);
      var o = el.getAttribute(key), t = tr(o), out = t == null ? o : t;
      if (out !== cur) el.setAttribute(a, out);
      el.setAttribute("data-tr-" + a, out);
    });
  }
  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 || skip(root)) return;
    doAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    var n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
  }
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === "characterData") doText(m.target);
      else if (m.type === "attributes") doAttrs(m.target);
      else m.addedNodes.forEach(walk);
    });
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "title", "aria-label"] });

  var setLang = function (l) {
    lang = l; store("rivedi_lang", l);
    document.documentElement.lang = l;
    walk(document.body);
    if (window.RivediPagine) window.RivediPagine.render(l);
    if (window.RivediCondizioni) window.RivediCondizioni.render(l);
  };
  window.RivediLang = { set: setLang, get: function () { return lang || "it"; }, t: function (s) { return tr(s) || s; } };

  // pulsante in alto per cambiare lingua: riapre la finestra delle lingue
  var h1 = document.querySelector("h1"), lb = null;
  if (h1) {
    lb = document.createElement("button");
    lb.id = "langsel"; lb.className = "langsel"; lb.setAttribute("aria-label", "Lingua");
    lb.addEventListener("click", function () { openPicker(lang || "it"); });
    h1.appendChild(lb);
  }
  function paintBtn() { if (!lb) return; var L = RIVEDI_LANGS[codes.indexOf(lang || "it")]; lb.textContent = "🌐 " + L[2]; }
  var _set = setLang;
  setLang = function (l) { _set(l); paintBtn(); };
  window.RivediLang.set = setLang;

  function openPicker(start) {
    var old = document.querySelector(".langpick"); if (old) old.remove();
    var ov = document.createElement("div");
    ov.className = "langpick";
    ov.innerHTML = '<div class="langpick-card"><div class="langpick-title"></div><div class="langpick-sub"></div><div class="langpick-list"></div><button class="langpick-ok"></button></div>';
    var list = ov.querySelector(".langpick-list"), chosen = start;
    function paint() {
      var i = codes.indexOf(chosen), n = RIVEDI_T.length;
      ov.querySelector(".langpick-title").textContent = RIVEDI_T[n - 3][i];
      ov.querySelector(".langpick-sub").textContent = RIVEDI_T[n - 2][i];
      ov.querySelector(".langpick-ok").textContent = RIVEDI_T[n - 1][i];
      list.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.l === chosen); });
    }
    RIVEDI_LANGS.forEach(function (l) {
      var b = document.createElement("button");
      b.dataset.l = l[0]; b.innerHTML = '<span class="flag">' + l[1] + "</span>" + l[2];
      b.addEventListener("click", function () { chosen = l[0]; store("rivedi_lang_scelta", "1"); setLang(chosen); paint(); });
      list.appendChild(b);
    });
    ov.querySelector(".langpick-ok").addEventListener("click", function () { store("rivedi_lang_scelta", "1"); setLang(chosen); ov.remove(); });
    ov.addEventListener("click", function (e) { if (e.target === ov) { setLang(chosen); ov.remove(); } });
    document.body.appendChild(ov);
    paint();
  }

  // prima apertura: scelta della lingua, con quella del computer già selezionata
  // Si usa sempre la lingua del computer; una lingua diversa resta solo se l'utente l'ha scelta lui dal menu.
  var saved = store("rivedi_lang");
  if (store("rivedi_lang_scelta") === "1" && saved && codes.indexOf(saved) >= 0) { setLang(saved); return; }
  var guess = (navigator.language || "en").slice(0, 2).toLowerCase(); // lingua del computer
  if (codes.indexOf(guess) < 0) guess = "en";
  setLang(guess);
  // niente finestra di scelta: si apre nella lingua del computer, poi l'utente la cambia dal menu se vuole
  store("rivedi_lang", guess);
})();
