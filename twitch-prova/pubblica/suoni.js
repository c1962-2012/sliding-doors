// Save That Second – 🔊 Effetti sonori (Pro). Libreria in suoni/elenco.js: tutti CC0 (Freesound.org solo CC0, Kenney.nl).
// Si aggancia all'editor: editor.js chiama window.stsSuoniStart(ac, dest) quando la clip parte e window.stsSuoniStop() quando finisce.
(function () {
  var CATS = [["stadio", "⚽ Stadio"], ["pubblico", "👏 Pubblico"], ["transizioni", "💨 Transizioni"], ["botte", "💥 Botte"], ["suspense", "🥁 Suspense"], ["divertenti", "😂 Divertenti"], ["avvisi", "🔔 Avvisi"], ["giochi", "🎮 Giochi"], ["musichette", "🎵 Musichette"], ["spazio", "🚀 Laser e spazio"], ["rumori", "🏠 Rumori"]];
  var ICON = {}; CATS.forEach(function (c) { ICON[c[0]] = c[1].split(" ")[0]; });
  var LIB = [], cat = "stadio", added = [], bufs = {}, prev = null, running = [];
  function el(h) { var d = document.createElement("div"); d.innerHTML = h; return d.firstChild; }
  function url(f) { return "suoni/" + f; }
  function dur() { var p = document.getElementById("recprev"); var d = p && p.duration; return isFinite(d) && d > 0 ? d : (typeof recDur === "number" && recDur > 0 ? recDur : 30); }
  function secs(d) { return d == null ? "" : (d < 10 ? String(d).replace(".", ",") : Math.round(d)) + " s"; }

  // ascolto veloce
  function listen(f, btn) {
    if (prev) { prev.pause(); if (prev._b) prev._b.textContent = "▶"; if (prev._f === f) { prev = null; return; } }
    prev = new Audio(url(f)); prev._f = f; prev._b = btn; btn.textContent = "■";
    prev.onended = function () { btn.textContent = "▶"; prev = null; }; prev.play().catch(function () { btn.textContent = "▶"; });
  }
  // carica il suono per metterlo nella clip
  function load(f) {
    if (bufs[f]) return Promise.resolve(bufs[f]);
    return fetch(url(f)).then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
      var c = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, 44100, 44100);
      return c.decodeAudioData(ab);
    }).then(function (b) { bufs[f] = b; return b; });
  }
  window.stsSuoniStart = function (ac, dest) {
    window.stsSuoniStop(); var t0 = ac.currentTime + 0.02;
    added.forEach(function (a) {
      var b = bufs[a.f]; if (!b) return;
      var s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = a.v / 100;
      s.connect(g); g.connect(dest); g.connect(ac.destination); s.start(t0 + a.s); running.push(s);
    });
  };
  window.stsSuoniN = function () { return added.length; };
  window.stsSuoniStop = function () { running.forEach(function (s) { try { s.stop(); } catch (e) {} }); running = []; };

  function init() {
    var cv = document.getElementById("edcv"), fs = (document.getElementById("edanim") || document.createElement("i")).closest("fieldset"); // il riquadro «✨ Effetti» (in qualunque lingua)
    if (!cv || !fs || !window.STS_SUONI || !window.STS_SUONI_T) return setTimeout(init, 300);
    LIB = window.STS_SUONI;
    var css = document.createElement("style");
    css.textContent = "#sncats{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px}#sncats button{background:#1f1f23;color:#efeff1;border:1px solid #2f2f35;border-radius:14px;padding:4px 9px;font-size:12px;cursor:pointer}#sncats button.on{background:#9147ff;border-color:#9147ff;font-weight:700}#sncats small{color:#adadb8;font-weight:400}" +
      "#snlist{max-height:190px;overflow:auto;border:1px solid #2f2f35;border-radius:6px}#snlist .r{display:flex;align-items:center;gap:8px;padding:4px 8px;border-bottom:1px solid #2f2f35}#snlist .r:last-child{border:0}#snlist .r span{flex:1}#snlist .r i{color:#adadb8;font-size:11px;font-style:normal}" +
      ".snpl{background:#2a2a30;border:1px solid #3a3a44;color:#fff;border-radius:50%;width:26px;height:26px;cursor:pointer;padding:0;flex:none}.snadd{background:#16a34a;color:#fff;border:0;border-radius:5px;padding:4px 8px;font-weight:700;cursor:pointer;font-size:12px}" +
      "#snadded .a{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:5px 0;border-bottom:1px solid #2f2f35;font-size:13px}#snadded .a:last-child{border:0}#snadded input[type=number]{width:58px;background:#1f1f23;color:#efeff1;border:1px solid #2f2f35;border-radius:4px;padding:2px}" +
      "#snbar{position:relative;height:30px;background:#1f1f23;border:1px solid #2f2f35;border-radius:6px;margin-top:4px}#snbar .m{position:absolute;top:3px;transform:translateX(-50%);font-size:17px;cursor:grab;touch-action:none;filter:drop-shadow(0 0 2px #000);user-select:none}#snbarlab{font-size:12px;color:#adadb8;margin-top:6px}";
    document.head.appendChild(css);
    var box = el('<fieldset id="snbox"><legend><span id="snleg"></span> <span id="sncount" style="color:#adadb8;font-weight:400;font-size:12px"></span></legend><div id="sncats"></div><input id="snq" style="width:100%;box-sizing:border-box;background:#1f1f23;color:#efeff1;border:1px solid #2f2f35;border-radius:6px;padding:6px 8px;margin-bottom:6px"><div id="snlist"></div><div id="snaddlab" style="font-weight:700;margin:10px 0 4px"></div><div id="snadded"></div><div id="sncred" style="color:#adadb8;font-size:11px;margin-top:6px"></div></fieldset>');
    fs.parentNode.insertBefore(box, fs.nextSibling);
    var lab = el('<div id="snbarlab"></div>'), bar = el('<div id="snbar"></div>');
    cv.parentNode.insertBefore(bar, cv.nextSibling); cv.parentNode.insertBefore(lab, bar);
    document.getElementById("snq").oninput = list; texts(); cats(); list(); draw();
    var eb = document.getElementById("edbtn"); if (eb) eb.addEventListener("click", function () { setTimeout(marks, 500); });
    // se il cliente cambia lingua, il riquadro si rifà nella lingua nuova
    var lastLang = LANG(); setInterval(function () { var l = LANG(); if (l !== lastLang) { lastLang = l; texts(); cats(); list(); draw(); } }, 1000);
  }
  // ── lingue: suoni-lingue.js (window.STS_SUONI_T) ──
  var CODES = ["en", "es", "pt", "de", "fr", "tr", "pl"];
  function LANG() { try { return window.RivediLang ? RivediLang.get() : "it"; } catch (e) { return "it"; } }
  function T(it) { var i = CODES.indexOf(LANG()), r = window.STS_SUONI_T && window.STS_SUONI_T[it]; return (i >= 0 && r && r[i]) || it; }
  function TN(n) { var m = n.match(/^(.*?)( \d+)?$/); return T(m[1]) + (m[2] || ""); } // "Fischio arbitro 2" → "Referee whistle 2"
  function TC(c) { var k = CATS.filter(function (x) { return x[0] === c; })[0]; return k ? T(k[1]) : c; }
  function texts() {
    document.getElementById("snleg").textContent = T("🔊 Effetti sonori");
    document.getElementById("sncount").textContent = "(" + LIB.length + " " + T("suoni") + ")";
    document.getElementById("snq").placeholder = T("🔎 Cerca un suono (fischio, applausi, whoosh…)");
    document.getElementById("snaddlab").textContent = T("🎚️ Suoni messi sulla clip");
    document.getElementById("sncred").textContent = T("Tutti i suoni sono liberi (CC0, da Freesound.org e Kenney.nl): puoi usarli nelle tue clip anche sui social. Premi ▶ Anteprima per sentirli sulla clip.");
    document.getElementById("snbarlab").textContent = T("🔊 I suoni sulla clip: trascina l’icona nel punto giusto");
  }
  function cats() {
    var c = document.getElementById("sncats"); c.innerHTML = "";
    CATS.forEach(function (k) { var n = LIB.filter(function (s) { return s.c === k[0]; }).length; var b = document.createElement("button"); b.type = "button"; b.textContent = T(k[1]) + " "; var sm = document.createElement("small"); sm.textContent = n; b.appendChild(sm); if (k[0] === cat) b.className = "on"; b.onclick = function () { cat = k[0]; document.getElementById("snq").value = ""; cats(); list(); }; c.appendChild(b); });
  }
  function list() {
    // la ricerca trova il suono sia col nome nella lingua del cliente sia in italiano (e anche col nome del tipo)
    var q = document.getElementById("snq").value.toLowerCase().trim();
    var it = LIB.filter(function (s) { if (!q) return s.c === cat; var h = (TN(s.n) + " " + s.n + " " + TC(s.c)).toLowerCase(); return h.indexOf(q) >= 0; });
    var L = document.getElementById("snlist"); L.innerHTML = "";
    if (!it.length) { var e0 = document.createElement("div"); e0.className = "r"; e0.textContent = T("Nessun suono trovato"); L.appendChild(e0); }
    it.forEach(function (s) {
      var r = el('<div class="r"><button type="button" class="snpl">▶</button><span></span><i></i><button type="button" class="snadd"></button></div>');
      r.children[0].title = T("Ascolta"); r.children[3].textContent = T("➕ Aggiungi");
      r.children[1].textContent = (q ? ICON[s.c] + " " : "") + TN(s.n); r.children[1].title = s.s; r.children[2].textContent = secs(s.d);
      r.children[0].onclick = function () { listen(s.f, this); };
      r.children[3].onclick = function () { var b = this; b.disabled = true; b.textContent = "…"; load(s.f).then(function () { added.push({ i: ICON[s.c], n: s.n, f: s.f, s: 0, v: 100 }); draw(); b.textContent = "✅"; setTimeout(function () { b.textContent = T("➕ Aggiungi"); b.disabled = false; }, 900); }).catch(function () { b.textContent = T("⚠️ riprova"); b.disabled = false; }); };
      L.appendChild(r);
    });
  }
  function draw() {
    var A = document.getElementById("snadded"); A.innerHTML = "";
    if (!added.length) { var e0 = document.createElement("span"); e0.style.cssText = "color:#adadb8;font-size:12px"; e0.textContent = T("Nessun suono: scegline uno sopra e premi ➕ Aggiungi."); A.appendChild(e0); }
    added.forEach(function (a, x) {
      var r = el('<div class="a"><span></span><b></b><span></span><input type="number" min="0" step="0.5"><span></span><input type="range" min="0" max="200"> <button type="button" class="snpl">▶</button> <button type="button" style="background:none;border:1px solid #555;color:#f87171;border-radius:4px;cursor:pointer">✕</button></div>');
      r.children[0].textContent = a.i; r.children[1].textContent = TN(a.n); r.children[2].textContent = " · " + T("parte al secondo") + " "; r.children[4].textContent = " · " + T("volume") + " ";
      r.children[3].value = a.s; r.children[5].value = a.v; r.children[6].title = T("Ascolta"); r.children[7].title = T("Togli");
      r.children[3].oninput = function () { a.s = Math.max(0, +this.value || 0); marks(); }; r.children[5].oninput = function () { a.v = +this.value; };
      r.children[6].onclick = function () { listen(a.f, this); }; r.children[7].onclick = function () { added.splice(x, 1); draw(); };
      A.appendChild(r);
    });
    marks();
  }
  function marks() {
    var b = document.getElementById("snbar"); if (!b) return; var D = dur(); b.innerHTML = "";
    added.forEach(function (a) {
      var m = el('<span class="m"></span>'); m.textContent = a.i; m.title = TN(a.n) + " – " + T("secondo") + " " + a.s; m.style.left = Math.min(100, a.s / D * 100) + "%";
      m.onpointerdown = function (e) { e.preventDefault(); m.setPointerCapture(e.pointerId); m.onpointermove = function (ev) { var R = b.getBoundingClientRect(); a.s = Math.round(Math.max(0, Math.min(1, (ev.clientX - R.left) / R.width)) * D * 2) / 2; m.style.left = (a.s / D * 100) + "%"; }; m.onpointerup = function () { m.onpointermove = null; draw(); }; };
      b.appendChild(m);
    });
  }

  // prova: ?provasuoni apre l'editor con una clip di esempio
  async function prova() {
    try { localStorage.setItem("rivedi_pro", "RIVEDI-PROVA-SUB"); localStorage.setItem("rivedi_pro_t", String(Date.now())); localStorage.setItem("rivedi_subs", "1"); localStorage.setItem("rivedi_terms_ok", "1"); var lq = (location.search.match(/lingua=([a-z]{2})/) || [])[1]; if (lq) { if (localStorage.getItem("rivedi_lang") !== lq) { localStorage.setItem("rivedi_lang", lq); location.reload(); return; } } else if (!localStorage.getItem("rivedi_lang")) localStorage.setItem("rivedi_lang", "it"); } catch (e) {}
    var b = await (await fetch("../demo/clip-italiano-sottotitoli.mp4")).blob();
    recBlob = b; var p = document.getElementById("recprev"); p.src = URL.createObjectURL(b);
    var go = function () { var e = document.getElementById("edbtn"); if (e) e.click(); else setTimeout(go, 300); }; setTimeout(go, 800);
    // ?giro-lingue: mostra il riquadro in tutte le 8 lingue, una ogni 8 secondi (solo prova)
    if (/giro-lingue/.test(location.search)) setTimeout(function () {
      var LL = [["it", "Italiano"], ["en", "English"], ["es", "Español"], ["pt", "Português"], ["de", "Deutsch"], ["fr", "Français"], ["tr", "Türkçe"], ["pl", "Polski"]], k = 0;
      var tag = document.createElement("div"); tag.style.cssText = "position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:10070;background:#ffd23f;color:#000;font:700 26px system-ui,Segoe UI,sans-serif;padding:8px 22px;border-radius:12px;box-shadow:0 4px 20px #000"; document.body.appendChild(tag);
      var step = function () { var l = LL[k % 8]; RivediLang.set(l[0]); tag.textContent = "🌍 " + l[1] + "  (" + (k % 8 + 1) + "/8)"; var f = document.getElementById("snbox"); if (f) f.scrollIntoView({ block: "center" }); k++; };
      step(); setInterval(step, 8000);
    }, 4000);
    var want = (location.search.match(/provasuoni=([a-z]+)/) || [])[1]; if (want) setTimeout(function () { cat = want; cats(); list(); var f = document.getElementById("sncats"); if (f) f.scrollIntoView({ block: "center" }); }, 2500);
  }
  var sc = document.createElement("script"); sc.src = "suoni/elenco.js?v=2"; document.head.appendChild(sc);
  var st = document.createElement("script"); st.src = "suoni-lingue.js?v=1"; document.head.appendChild(st);
  init();
  // solo sul computer di prova: online non deve mai toccare la licenza del cliente
  if (/[?&]provasuoni\b/.test(location.search) && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) prova();
})();
