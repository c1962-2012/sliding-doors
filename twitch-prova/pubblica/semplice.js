// Versione semplice: una finestra, un pulsante "Salva questo momento", poi Salva / Condividi / La mia faccia.
(function () {
  var g = function (id) { return document.getElementById(id); };
  var css = document.createElement("style");
  css.textContent = [
    "body:not(.adv) #rdrag .ri,body:not(.adv) #fromstart,body:not(.adv) [data-b='3600'],body:not(.adv) #rmute,body:not(.adv) #golive,",
    "body:not(.adv) .rbtn,body:not(.adv) #mobrow,body:not(.adv) .recrow{display:none!important}",
    "#cutind{font-size:16px!important;gap:18px!important;margin:8px 0!important}#cutind b{font-size:18px}#ci_d{font-size:24px!important;color:#f5c518!important}",
    ".rbox.sts{left:50%!important;top:50%!important;bottom:auto!important;right:auto!important;transform:translate(-50%,-50%);width:min(1000px,calc((100vh - 360px) * 16 / 9),calc(100vw - 40px))!important;max-height:96vh;overflow:auto;box-shadow:0 0 0 100vmax rgba(0,0,0,.88)!important;padding:12px!important}",
    ".rbox.sts.stsrec{transform:none}",
    "#rdrag{cursor:default!important}",
    "#stsrew{display:inline-block;margin-left:10px;background:#EF9F27;color:#412402;border-radius:6px;padding:2px 9px;font-size:13px;font-weight:600}",
    "#stsp{margin-top:10px;display:flex;flex-direction:column;gap:10px}",
    "#stsp .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}",
    "#stsp .big{font-size:18px;font-weight:700;padding:14px 22px;border-radius:10px;border:none;cursor:pointer;color:#fff}",
    "#stsp .small{background:transparent;border:1px solid #3a3a44;color:#adadb8;border-radius:8px;padding:7px 12px;cursor:pointer;font-size:14px}",
    "#stsp video{width:100%;max-height:300px;background:#000;border-radius:8px}",
    "#rtoggle{font-size:18px!important;padding:12px 22px!important;font-weight:700}",
    "#ststip{color:#adadb8;font-size:14px}",
    "#stssd{position:fixed;left:12px;bottom:12px;z-index:10045;display:flex;align-items:center;gap:8px;padding:5px 12px 5px 5px;border-radius:20px;background:#1f1f23;border:1px solid #3a3a44;color:#efeff1;font:600 13px system-ui,Segoe UI,sans-serif;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.5);opacity:.9}",
    "#stssd:hover{opacity:1;border-color:#9147ff}body.recording #stssd{display:none}",
    "#stscl{position:fixed;left:12px;bottom:56px;z-index:10045;display:flex;align-items:center;gap:8px;padding:5px 12px 5px 5px;border-radius:20px;background:#1f1f23;border:1px solid #3a3a44;color:#efeff1;font:600 13px system-ui,Segoe UI,sans-serif;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.5);opacity:.9}#stscl:hover{opacity:1;border-color:#147653}body.recording #stscl{display:none}#stscl img{width:30px;height:30px;border-radius:50%;flex:none}",
    "@keyframes stsblink{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(245,197,24,.0)}50%{opacity:.35;box-shadow:0 0 12px 4px rgba(245,197,24,.8)}}#stssd .sdic{animation:stsblink 1.4s ease-in-out infinite}",
    "#stsF .stsfl{font-size:15px;font-weight:700;color:#fff}#stsp .stsfb{font-size:16px;font-weight:700;padding:10px 16px;border-radius:10px;border:2px solid #3a3a44;background:#26262c;color:#efeff1;cursor:pointer}#stsp .stsfb.on{border-color:#f5c518;background:#3a2f0a;color:#f5c518}#stsfh{color:#adadb8;font-size:13px;margin-top:-4px}",
    ".rbox.stsres #stsF,.rbox.stsres #stsfh{display:none!important}body.recording #stsF,body.recording #stsfh{display:none!important}",
    "#stsprevbtn{margin-left:8px;background:#c4302b;color:#fff;font-weight:700;border:none;border-radius:8px;padding:8px 14px;cursor:pointer}",
    "#stsprev{position:fixed;inset:0;z-index:10040;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center}",
    "#stsprev .card{background:#18181b;border:1px solid #3a3a44;border-radius:12px;width:min(760px,94vw);max-height:88vh;overflow:auto;padding:16px;color:#efeff1}",
    "#stsprev .it{display:flex;gap:12px;align-items:center;padding:8px;border-radius:8px;cursor:pointer;border:1px solid transparent}#stsprev .it:hover{background:#26262c;border-color:#9147ff}",
    "#stsprev img{width:160px;height:90px;object-fit:cover;border-radius:6px;flex:none;background:#000}#stsprev .tl{font-size:15px;font-weight:600}#stsprev .lv{display:inline-block;background:#e91916;color:#fff;font-size:11px;font-weight:700;border-radius:4px;padding:1px 6px;margin-right:6px}",
    ".rbox.stsres .rvid,.rbox.stsres #mtr,.rbox.stsres .rtop,.rbox.stsres #cutind,.rbox.stsres #mlab,.rbox.stsres #zl,.rbox.stsres #zr,.rbox.stsres #zout{display:none!important}.rbox.stsres #stsp video{max-height:62vh}",
    "#edcard .edbtns{position:sticky;bottom:-16px;z-index:6;background:#221a35;border:2px solid #9147ff;border-radius:12px;padding:12px 14px;margin:14px 0 0;align-items:center;box-shadow:0 -8px 20px rgba(0,0,0,.6)}",
    "#edcard .edbtns #edmake,#edcard .edbtns #edsave,#edcard .edbtns #edshare{font-size:18px;font-weight:700;padding:12px 20px;border-radius:10px}",
    "#edcard .edbtns #edmake{background:#2ecc71;color:#06210f}",
    "#stsfin{flex-basis:100%;font-size:15px;font-weight:700;color:#fff}",
    "#stsvol{border:2px solid #f5c518!important}#stsvol label{display:flex;align-items:center;gap:8px;margin:6px 0}#stsvol input[type=range]{flex:1}",
    "#edmodal.stsfull{padding:0!important;background:#000!important}#edmodal.stsfull #edcard{width:100vw!important;height:100vh!important;max-height:100vh!important;border-radius:0!important;border:none!important;padding:12px 18px!important}",
    "#edmodal.stsfull #edgrid{grid-template-columns:2.3fr 1fr!important}#edmodal.stsfull #edgrid>div:first-child{position:sticky;top:-12px;align-self:start;z-index:3;background:#18181b}#edmodal.stsfull #edcv{max-height:calc(100vh - 130px);object-fit:contain}",
    "#stsfs{position:fixed;top:14px;right:28px;z-index:10050;font-size:16px;font-weight:700;padding:10px 16px;border-radius:10px;border:2px solid #9147ff;background:#2a1f3d;color:#fff;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.6)}"
  ].join("");
  document.head.appendChild(css);

  var box = g("rbox"); box.classList.add("sts");
  var head = g("rdrag"); var tag = document.createElement("span"); tag.id = "stsrew"; tag.textContent = "Stai rivedendo"; head.querySelector("b").after(tag);

  var p = document.createElement("div"); p.id = "stsp";
  p.innerHTML =
    '<div class="row" id="stsF"><span class="stsfl">Formato del video:</span><button type="button" class="stsfb" data-f="169">▭ 16:9 Orizzontale</button><button type="button" class="stsfb" data-f="916">▯ 9:16 Verticale</button><button type="button" class="stsfb" data-f="11">□ 1:1 Quadrato</button></div>' +
    '<div id="stsfh"></div>' +
    '<div class="row" id="stsA">' +
    '<button class="big" id="stssave" style="background:#E24B4A">💾 Salva questo momento</button>' +
    '<button class="big" id="stslive" style="background:#2f2f35">🔴 Torna in diretta</button>' +
    '</div>' +
    '<div id="ststip">Sposta la maniglia verde (inizio) e la rossa (fine): sopra vedi quanto dura il pezzo. Poi premi Salva.</div>' +
    '<div id="stsB" style="display:flex;flex-direction:column;gap:10px">' +
    '<div class="row"><button class="big" id="stsdl" style="background:#1D9E75">💾 Salva</button>' +
    '<button class="big" id="stssh" style="background:#534AB7">📤 Condividi</button>' +
    '<button class="big" id="stscam" style="background:#185FA5">📷 Aggiungi la mia faccia</button></div>' +
    '<div class="row"><button class="small" id="stsagain">↩ Salva un altro momento</button><button class="small" id="stsedit">✏️ Modifica (testo, musica, sottotitoli)</button></div>' +
    '</div>' +
    '<div class="row" style="justify-content:flex-end"><button class="small" id="stsadv">⚙️ Avanzate</button></div>';
  g("remote").appendChild(p);
  // anteprima e messaggi dentro il pannello semplice
  g("stsB").insertBefore(g("recprev"), g("stsB").firstChild);
  g("ststip").after(g("rectime"));
  g("stsB").style.display = "none";

  function showB(on) { if (on) loopOn = false; box.classList.toggle("stsres", !!on); if (on) { try { rp.pause(); } catch (e) {} } if (on) setTimeout(function () { g("stsB").scrollIntoView({ block: "center", behavior: "smooth" }); }, 200); g("stsB").style.display = on ? "flex" : "none"; g("stsA").style.display = on ? "none" : "flex"; g("ststip").style.display = on ? "none" : "block"; }

  g("stssave").onclick = function () {
    try {
      if (typeof mode === "undefined" || mode !== "vod" || !vod || !rp) { g("rectime").textContent = "Aspetta che il video sia partito, poi riprova."; return; }
      if (typeof mkDefaults === "function") mkDefaults();
      if (markIn == null || markOut == null || Math.abs(markOut - markIn) < 1000) { g("rectime").textContent = "Scegli il pezzo con la maniglia verde e la rossa, poi riprova."; return; }
      g("usecut").checked = true; g("rsrc").value = "rp";
      if (g("rfmt").value !== stsFmt) { g("rfmt").value = stsFmt; g("rfmt").dispatchEvent(new Event("change")); }
      g("rq").value = (typeof isPro === "function" && isPro()) ? "1080" : "720";
      g("recbtn").click();
    } catch (e) { g("rectime").textContent = "Non sono riuscito a salvare: riprova."; }
  };
  // formato: 16:9 / 9:16 / 1:1 — scelto qui, ricordato; per 9:16 e 1:1 compare il riquadro giallo da spostare sul video
  var stsFmt = "169"; try { stsFmt = localStorage.getItem("sts_fmt") || "169"; } catch (e) {}
  if (!/^(169|916|11)$/.test(stsFmt)) stsFmt = "169";
  var FH = { "169": "Orizzontale, come la diretta: per YouTube e il computer.", "916": "Verticale per TikTok, Reels e Shorts: sposta il riquadro giallo sulla parte del video da tenere, tira l'angolo giallo per ingrandire.", "11": "Quadrato per i post: sposta il riquadro giallo sulla parte del video da tenere, tira l'angolo giallo per ingrandire." };
  function setFmt(f) {
    stsFmt = f; try { localStorage.setItem("sts_fmt", f); } catch (e) {}
    document.querySelectorAll(".stsfb").forEach(function (b) { b.classList.toggle("on", b.dataset.f === f); });
    g("stsfh").textContent = FH[f];
    try { g("rsrc").value = "rp"; g("rsrc").dispatchEvent(new Event("change")); } catch (e) {}
    if (g("rfmt").value !== f) { g("rfmt").value = f; g("rfmt").dispatchEvent(new Event("change")); }
  }
  document.querySelectorAll(".stsfb").forEach(function (b) { b.onclick = function () { setFmt(b.dataset.f); }; });
  setFmt(stsFmt);
  g("stslive").onclick = function () { g("golive").click(); };
  g("stsdl").onclick = function () { g("savebtn").click(); };
  g("stssh").onclick = function () { g("sharebtn").click(); };
  g("stsedit").onclick = function () { var b = g("edbtn"); if (b) b.click(); };
  g("stscam").onclick = function () {
    var b = g("edbtn"); if (!b) return; b.click();
    setTimeout(function () { var r = g("edcamrec"); if (!r) return; r.scrollIntoView({ block: "center" }); r.style.outline = "3px solid #f5c518"; setTimeout(function () { r.style.outline = ""; }, 4000); }, 900);
  };
  g("stsagain").onclick = function () { showB(false); g("recprev").pause && g("recprev").pause(); };
  g("stsadv").onclick = function () { var on = document.body.classList.toggle("adv"); this.textContent = on ? "⚙️ Meno opzioni" : "⚙️ Avanzate"; };

  // dopo la registrazione: mostra i tre pulsanti grandi
  new MutationObserver(function () { if (!g("savebtn").hidden) { if (box.hidden && typeof showBox === "function") showBox(true); showB(true); window.stsLiveRec = false; } }).observe(g("savebtn"), { attributes: true, attributeFilter: ["hidden"] });
  // durante la registrazione il riquadro non deve essere spostato
  new MutationObserver(function () { box.classList.toggle("stsrec", document.body.classList.contains("recording")); }).observe(document.body, { attributes: true, attributeFilter: ["class"] });

  // una sola finestra: quando rivedi, la diretta dietro tace e si sente il momento rivisto
  var liveWasMuted = null;
  new MutationObserver(function () {
    try {
      if (!box.hidden) {
        if (!document.body.classList.contains("recording") && g("stsB").style.display === "none") g("rectime").textContent = "";
        if (typeof rp !== "undefined" && rp) { rp.setMuted(false); if (typeof rmuteLabel === "function") rmuteLabel(); }
      } else {
        showB(false);
      }
    } catch (e) {}
  }).observe(box, { attributes: true, attributeFilter: ["hidden"] });

  // audio della diretta spento mentre rivedi, registri o lavori sulla clip; torna quando hai finito
  function busy() { var m = g("edmodal"); if (window.stsLiveRec && document.body.classList.contains("recording")) return false; return !box.hidden || document.body.classList.contains("recording") || (m && !m.hidden); }
  setInterval(function () {
    try {
      if (typeof player === "undefined" || !player) return;
      if (busy()) { if (liveWasMuted === null) liveWasMuted = player.getMuted(); if (!player.getMuted()) player.setMuted(true); }
      else if (liveWasMuted !== null) { player.setMuted(liveWasMuted); liveWasMuted = null; }
      if (typeof muteLabel === "function") muteLabel();
    } catch (e) {}
  }, 300);

  // pulsante "Schermo intero" nella finestra di modifica: lo scegli tu
  function fsSet(on) {
    var m = g("edmodal"), b = g("stsfs"); if (!m) return;
    m.classList.toggle("stsfull", on);
    if (b) b.textContent = on ? "✕ Esci da schermo intero" : "⛶ Schermo intero";
    try { if (on && !document.fullscreenElement) m.requestFullscreen(); if (!on && document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
  }
  document.addEventListener("fullscreenchange", function () { var m = g("edmodal"); if (m && !document.fullscreenElement && m.classList.contains("stsfull")) fsSet(false); });
  setInterval(function () {
    var h = g("edhead"); if (!h || g("stsfs")) return;
    var b = document.createElement("button"); b.id = "stsfs"; b.type = "button"; b.textContent = "⛶ Schermo intero";
    b.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
    b.onclick = function (e) { e.stopPropagation(); fsSet(!g("edmodal").classList.contains("stsfull")); };
    h.appendChild(b);
  }, 500);
  setInterval(function () { var m = g("edmodal"); if (m && m.hidden && m.classList.contains("stsfull")) fsSet(false); }, 500);


  // quando lasci una maniglia la barra si ingrandisce sul pezzo; se il video esce dalla zona ingrandita, la zona lo segue
  var hGrab = false;
  var stsAct = 0; ["pointerup", "keyup"].forEach(function (ev) { window.addEventListener(ev, function () { stsAct = Date.now(); }, true); }); g("seek").addEventListener("change", function () { stsAct = Date.now(); });
  ["hin", "hout", "mgrip", "mseg"].forEach(function (id) { g(id).addEventListener("pointerdown", function () { hGrab = true; }, true); });
  // il video fa rivedere SOLO il pezzo scelto: parte dalla verde e alla rossa ricomincia
  var loopOn = false;
  function playPiece() { try { pinAt = null; var lo = Math.min(markIn, markOut); seekTarget = lo; rp.seek((lo - vod.t0) / 1000); rp.play(); g("pp").textContent = "⏸ Pausa"; } catch (e) {} }
  window.addEventListener("pointerup", function () { if (!hGrab) return; hGrab = false; setTimeout(function () { try { if (!vZoom && markIn != null && markOut != null) zoomAround(Math.min(markIn, markOut), Math.max(markIn, markOut)); loopOn = true; playPiece(); } catch (e) {} }, 80); });
  g("seek").addEventListener("change", function () { loopOn = false; });
  setInterval(function () {
    try {
      // la ripetizione si spegne: dopo il salvataggio, con l'editor aperto (webcam, voce, anteprima) e durante ogni registrazione
      var edm = g("edmodal");
      if (loopOn && (document.body.classList.contains("recording") || box.classList.contains("stsres") || (edm && !edm.hidden))) { loopOn = false; return; }
      if (!loopOn || box.hidden || hdrag || mode !== "vod" || !rp || rp.isPaused() || markIn == null || markOut == null) return;
      var lo = Math.min(markIn, markOut), hi = Math.max(markIn, markOut), now = vod.t0 + rp.getCurrentTime() * 1000;
      if (now >= hi || now < lo - 4000) playPiece();
    } catch (e) {}
  }, 200);
  setInterval(function () {
    try {
      if (box.hidden || !vZoom || hdrag || mode !== "vod" || document.body.classList.contains("recording")) return;
      if (Date.now() - stsAct < 4000) return;
      var p = nowAbs(); if (!(p > 0) || (p >= vZoom[0] && p <= vZoom[1])) return;
      var w = vZoom[1] - vZoom[0], a = p - w / 2, mx = cmax(); if (a + w > mx) a = mx - w; if (a < vod.t0) a = vod.t0;
      vZoom = [a, a + w]; hPaint(); if (typeof upd === "function") upd();
    } catch (e) {}
  }, 700);

  // all'apertura le maniglie partono dove si trova il video (non in fondo alla barra), finché non le tocchi tu
  var hTouched = false;
  ["hin", "hout", "mgrip", "mseg"].forEach(function (id) { g(id).addEventListener("pointerdown", function () { hTouched = true; }, true); });
  setInterval(function () {
    try {
      if (box.hidden) { box.dataset.stsH = ""; hTouched = false; return; }
      if (box.dataset.stsH || hTouched || mode !== "vod" || !vod || !vod.t0 || !rp || !(rp.getCurrentTime() > 1)) return;
      var p = vod.t0 + rp.getCurrentTime() * 1000, mx = cmax(); var a = Math.max(vod.t0, Math.min(p - 15000, mx - 30000));
      markIn = a; markOut = Math.min(mx, a + 30000); box.dataset.stsH = "1"; hPaint();
    } catch (e) {}
  }, 500);

  // nell'editor: riquadro Volumi in fondo ai comandi + fascia finale Salva/Condividi ben visibile
  setInterval(function () {
    try {
      if (!g("edcard") || g("stsvol")) return;
      var col = g("edgrid").children[1]; if (!col) return;
      var fs = document.createElement("fieldset"); fs.id = "stsvol";
      fs.innerHTML = '<legend>🎚 Volumi</legend>' +
        '<label>🎙 La mia voce <input type="range" id="stsvoice" min="0" max="200" value="120"></label>' +
        '<div id="stsvolmv"></div>' +
        '<button type="button" id="stsonly" class="edsm" style="background:#9147ff;font-weight:700;margin-top:6px">🎙 Solo la mia voce</button> ' +
        '<button type="button" id="stsall" class="edsm" style="margin-top:6px">↩ Rimetti tutto</button>';
      col.appendChild(fs);
      var mv = g("stsvolmv");
      [["edvc", "📺 Diretta"], ["edvm", "🎵 Musica"]].forEach(function (k) { var inp = g(k[0]); if (!inp) return; var lab = inp.closest("label"); if (!lab) return; lab.firstChild.nodeValue = k[1] + " "; mv.appendChild(lab); });
      function fire(el) { el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true })); }
      var vv = g("edvv"), cv = g("edcamv"); if (cv) g("stsvoice").value = cv.value;
      g("stsvoice").addEventListener("input", function () { [vv, cv].forEach(function (x) { if (x) { x.value = g("stsvoice").value; fire(x); } }); });
      var saved = null;
      g("stsonly").onclick = function () { saved = [g("edvc").value, g("edvm").value]; g("edvc").value = 0; g("edvm").value = 0; fire(g("edvc")); fire(g("edvm")); };
      g("stsall").onclick = function () { g("edvc").value = saved ? saved[0] : 100; g("edvm").value = saved ? saved[1] : 60; fire(g("edvc")); fire(g("edvm")); };
      var bt = document.querySelector("#edcard .edbtns"); if (bt && !g("stsfin")) { var t = document.createElement("div"); t.id = "stsfin"; t.textContent = "🏁 Hai finito? 1) premi ✅ Crea clip  2) poi 💾 Salva o 📤 Condividi"; bt.insertBefore(t, bt.firstChild); }
    } catch (e) {}
  }, 500);

  // nell'editor deve suonare solo l'editor: fermo il pezzo salvato, il video "Torna indietro" e la diretta
  function hushOthers() {
    try { var pv = g("recprev"); if (pv && !pv.paused) pv.pause(); } catch (e) {}
    try { if (typeof rp !== "undefined" && rp && !rp.isPaused()) rp.pause(); } catch (e) {}
    try { if (typeof player !== "undefined" && player && !player.getMuted()) player.setMuted(true); } catch (e) {}
    try { document.querySelectorAll("video,audio").forEach(function (m) { if (!m.closest("#edmodal") && !m.paused && m !== g("recprev")) m.pause(); }); } catch (e) {}
  }
  document.addEventListener("click", function (e) { var t = e.target && e.target.closest && e.target.closest("#edplay,#edmake,#edbtn,#stsedit,#stscam,#edcamrec"); if (t) hushOthers(); }, true);
  setInterval(function () { var m = g("edmodal"); if (m && !m.hidden) { try { var pv = g("recprev"); if (pv && !pv.paused) pv.pause(); } catch (e) {} } }, 500);
  // nell'editor si vede e si sente SOLO la clip salvata: diretta e "Torna indietro" spariti e muti, sfondo nero pieno
  (function () {
    var st = document.createElement("style");
    st.textContent = "body.stsed #edmodal{background:#000!important}body.stsed #pl,body.stsed #rp,body.stsed #msgs{visibility:hidden!important}#ststitle{font-weight:700;font-size:15px;color:#f5c518;margin:0 0 6px}";
    document.head.appendChild(st);
    setInterval(function () {
      var m = g("edmodal"), on = !!(m && !m.hidden);
      document.body.classList.toggle("stsed", on);
      if (!on) return;
      try { if (typeof player !== "undefined" && player && !player.getMuted()) player.setMuted(true); } catch (e) {}
      try { if (typeof player !== "undefined" && player && player.pause && !(player.isPaused && player.isPaused())) player.pause(); } catch (e) {}
      try { if (typeof rp !== "undefined" && rp && !rp.isPaused()) rp.pause(); } catch (e) {}
      var cv = g("edcv");
      if (cv && !g("ststitle")) { var t = document.createElement("div"); t.id = "ststitle"; t.textContent = "🎬 Questa è la clip che hai salvato: la tua faccia e la tua voce vanno sopra di lei"; cv.parentNode.insertBefore(t, cv); }
    }, 300);
  })();

  // precisione con ◀ ▶ di 1 secondo accanto a Inizio e Fine
  function nudge(which, d) {
    try {
      if (!mkDefaults()) return; var mx = cmax();
      if (which === "in") markIn = Math.max(vod.t0, Math.min(mx, markIn + d)); else markOut = Math.max(vod.t0, Math.min(mx, markOut + d));
      hPaint(); try { showAt(which === "in" ? markIn : markOut); } catch (e) {}
    } catch (e) {}
  }
  [["ci_a", "in"], ["ci_b", "out"]].forEach(function (k) {
    var b = g(k[0]); if (!b) return;
    var mk = function (txt, d) { var x = document.createElement("button"); x.type = "button"; x.textContent = txt; x.style.cssText = "margin-left:4px;padding:2px 9px;font-size:15px;border-radius:6px;background:#2f2f35;color:#fff;border:1px solid #555;cursor:pointer"; x.title = d < 0 ? "1 secondo prima" : "1 secondo dopo"; x.onclick = function () { nudge(k[1], d); }; return x; };
    b.after(mk("▶", 1000)); b.after(mk("◀", -1000));
  });


  // 📺 Dirette precedenti: elenco degli ultimi video/dirette del canale YouTube, si aprono con un clic
  (function () {
    var go = g("go"); if (!go) return;
    var b = document.createElement("button"); b.id = "stsprevbtn"; b.type = "button"; b.textContent = "📺 Dirette precedenti"; go.after(b);
    function close() { var m = g("stsprev"); if (m) m.remove(); }
    function show(html) { close(); var m = document.createElement("div"); m.id = "stsprev"; m.innerHTML = '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b style="font-size:18px">📺 Dirette precedenti</b><button type="button" id="stsprevx" style="font-size:18px;background:none;border:none;color:#fff;cursor:pointer">✕</button></div><div id="stsprevl">' + html + '</div></div>'; document.body.appendChild(m); g("stsprevx").onclick = close; m.addEventListener("click", function (e) { if (e.target === m) close(); }); }
    function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
    async function twList(c) {
      show('<p>Cerco le dirette passate di ' + esc(c) + '…</p>');
      try {
        var t = await (await fetch("https://decapi.me/twitch/videos/" + encodeURIComponent(c) + "?limit=20&separator=%23%23&broadcast_type=archive")).text();
        var items = String(t).split("##").map(function (x) { var m = x.match(/^(.*) - https:\/\/www\.twitch\.tv\/videos\/(\d+)\s*$/); return m ? { t: m[1], id: m[2] } : null; }).filter(Boolean);
        if (!items.length) { g("stsprevl").innerHTML = '<p>' + esc(c) + ' non ha dirette passate visibili: forse non le salva o le riserva agli abbonati.</p>'; return; }
        g("stsprevl").innerHTML = '<p style="color:#adadb8;margin:0 0 8px">' + esc(c) + ' · le ultime ' + items.length + ' dirette. Clicca per aprirla.</p>' + items.map(function (it, i) { return '<div class="it" data-id="' + it.id + '"><div style="width:160px;height:90px;border-radius:6px;background:#6441a5;display:flex;align-items:center;justify-content:center;font-size:28px;flex:none">📺</div><div class="tl"><span class="lv">LIVE</span>' + esc(it.t) + (i === 0 ? ' <span style="color:#adadb8">(la più recente)</span>' : '') + '</div></div>'; }).join("");
        g("stsprevl").querySelectorAll(".it").forEach(function (el) { el.onclick = function () { close(); openTwPast(el.dataset.id); }; });
      } catch (e) { g("stsprevl").innerHTML = '<p>Non riesco a trovare l&rsquo;elenco adesso. Riprova tra poco.</p>'; }
    }
    // apre una diretta passata di Twitch nel "Torna indietro" (barra e maniglie come sempre)
    window.stsTwPast = null;
    try { var _fvf = findVodFree; findVodFree = async function () { if (window.stsTwPast) return; return _fvf.apply(this, arguments); }; } catch (e) {}
    function openTwPast(id) {
      window.stsTwPast = id;
      try { if (rp) { rp.pause(); } } catch (e) {} g("rp").innerHTML = ""; rp = null;
      markIn = null; markOut = null; vZoom = null; mode = "live";
      vod = { id: id, t0: Date.now() - 12 * 3600000, past: true, dur: 12 * 3600 };
      showBox(true); seekAbs(vod.t0);
      var n = 0, iv = setInterval(function () { try { var d = rp && rp.getDuration && rp.getDuration(); if (d > 0) { vod.dur = d; clearInterval(iv); hPaint(); upd(); } } catch (e) {} if (++n > 80) clearInterval(iv); }, 500);
    }
    function twBackToLive() { if (!window.stsTwPast) return; window.stsTwPast = null; try { if (rp) rp.pause(); } catch (e) {} g("rp").innerHTML = ""; rp = null; vod = null; markIn = null; markOut = null; vZoom = null; try { findVodFree(); } catch (e) {} }
    g("stslive").addEventListener("click", twBackToLive, true);
    g("go").addEventListener("click", function () { window.stsTwPast = null; }, true);
    b.onclick = async function () {
      var raw = (g("ch").value || "").trim(), id = (typeof ytId !== "undefined" && ytId) || (typeof ytParse === "function" ? ytParse(raw) : null);
      if (!id && typeof platform !== "undefined" && platform === "twitch" && typeof ch !== "undefined" && ch && ch !== "YouTube") { twList(ch); return; }
      var cq = !id && window.stsYtChannelQ && (pick === "yt" || /youtube\.com/i.test(raw)) ? window.stsYtChannelQ(raw) : null;
      if (!id && !cq) { show('<p>Per vedere le dirette precedenti collegati prima a un canale <b>Twitch</b> oppure incolla il link di una diretta o di un video <b>YouTube</b> e premi Collegati.</p>'); return; }
      show('<p>Cerco le ultime dirette del canale…</p>');
      try {
        var oe = {}, q = cq;
        if (!q) {
          oe = await (await fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + id))).json();
          var au = oe.author_url || "";
          var mh = au.match(/\/@([^/?]+)/), mc = au.match(/\/channel\/(UC[\w-]+)/);
          if (mh) q = "handle=" + encodeURIComponent(decodeURIComponent(mh[1])); else if (mc) q = "id=" + mc[1]; else throw 0;
        }
        var reqs = []; for (var k = 0; k < 15; k++) reqs.push(fetch("https://decapi.me/youtube/latest_video?" + q + "&skip=" + k).then(function (r) { return r.text(); }).catch(function () { return ""; }));
        var rows = await Promise.all(reqs), seen = {}, items = [];
        rows.forEach(function (t) { var m = String(t).match(/^(.*) - https:\/\/youtu\.be\/([\w-]{11})\s*$/); if (m && !seen[m[2]]) { seen[m[2]] = 1; items.push({ t: m[1], id: m[2] }); } });
        if (!items.length) throw 0;
        var html = '<p style="color:#adadb8;margin:0 0 8px">' + esc(oe.author_name || "") + ' · gli ultimi ' + items.length + ' video. Clicca per aprirlo.</p>' + items.map(function (it) { var live = /live|diretta/i.test(it.t); return '<div class="it" data-id="' + it.id + '"><img src="https://i.ytimg.com/vi/' + it.id + '/mqdefault.jpg" alt=""><div class="tl">' + (live ? '<span class="lv">LIVE</span>' : '') + esc(it.t) + (it.id === id ? ' <span style="color:#f5c518">(aperto ora)</span>' : '') + '</div></div>'; }).join("");
        g("stsprevl").innerHTML = html;
        g("stsprevl").querySelectorAll(".it").forEach(function (el) { el.onclick = function () { close(); window.stsWantPast = el.dataset.id; g("ch").value = "https://www.youtube.com/watch?v=" + el.dataset.id; connect(); }; });
      } catch (e) { g("stsprevl").innerHTML = '<p>Non riesco a trovare l&rsquo;elenco adesso. Riprova tra poco.</p>'; }
    };
  })();

  // YouTube: se il link è un video registrato ma il canale è in diretta adesso, vado da solo alla diretta
  // (non lo faccio se il video l'hai scelto tu da «📺 Dirette precedenti»)
  (function () {
    var checked = null;
    function probe(id) {
      return new Promise(function (res) {
        var d = document.createElement("div"); d.style.cssText = "position:fixed;left:-9999px;top:0;width:320px;height:180px"; var inner = document.createElement("div"); d.appendChild(inner); document.body.appendChild(d);
        var p = null, n = 0, done = false;
        function fin(v) { if (done) return; done = true; clearInterval(iv); try { p.destroy(); } catch (e) {} d.remove(); res(v); }
        try { p = new YT.Player(inner, { width: 320, height: 180, videoId: id, playerVars: { autoplay: 1, mute: 1, playsinline: 1 }, events: { onReady: function (e) { try { e.target.mute(); e.target.playVideo(); } catch (x) {} } } }); } catch (e) { fin(false); return; }
        var iv = setInterval(function () {
          n++;
          try { var vd = p.getVideoData && p.getVideoData(); if (vd && vd.isLive) return fin(true); if (p.getPlayerState && p.getPlayerState() === 1 && p.getDuration() > 0 && vd && !vd.isLive) return fin(false); } catch (e) {}
          if (n > 24) fin(false);
        }, 500);
      });
    }
    // indirizzo del CANALE YouTube (youtube.com/@nome, /channel/UC…, /c/…, /user/… o solo il nome):
    // cerco da solo la diretta in corso del canale e mi collego a quella
    function tr(s) { try { return window.RivediLang ? RivediLang.t(s) : s; } catch (e) { return s; } }
    function bigMsg(txt) {
      var pl = g("pl"); if (!pl) return; var host = pl.parentElement, el = g("stsbig");
      if (!txt) { if (el) el.remove(); return; }
      if (!el) { el = document.createElement("div"); el.id = "stsbig"; el.style.cssText = "position:absolute;inset:0;z-index:6;background:#000;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:#fff;font:600 20px/1.4 system-ui,sans-serif"; host.appendChild(el); }
      el.textContent = txt;
    }
    window.stsYtChannelQ = function (raw) {
      raw = String(raw || "").trim(); var m;
      if ((m = raw.match(/youtube\.com\/channel\/(UC[\w-]{20,})/i))) return "id=" + m[1];
      if ((m = raw.match(/youtube\.com\/@([^/?#\s]+)/i))) return "handle=" + encodeURIComponent(decodeURIComponent(m[1]));
      if ((m = raw.match(/youtube\.com\/(?:c|user)\/([^/?#\s]+)/i))) return "handle=" + encodeURIComponent(decodeURIComponent(m[1]));
      if (/^UC[\w-]{20,}$/.test(raw)) return "id=" + raw;
      if ((m = raw.match(/^@?([^\s/?#:]{3,})$/))) return "handle=" + encodeURIComponent(m[1]);
      return null;
    };
    window.stsFindChannelLive = async function (q, raw) {
      var tok = {}; window.stsChanTok = tok; var st = g("st");
      function msg(t) { if (window.stsChanTok !== tok) return; st.textContent = t; bigMsg(t); }
      // fermo la diretta di prima (video, audio e chat) mentre cerco quella nuova
      try { if (typeof ws !== "undefined" && ws) { ws.onclose = null; ws.close(); ws = null; } } catch (e) {}
      try { if (typeof closeReplay === "function") closeReplay(); } catch (e) {}
      try { if (rp) { g("rp").innerHTML = ""; rp = null; } } catch (e) {}
      try { if (player) { g("pl").innerHTML = ""; player = null; } } catch (e) {}
      try { g("msgs").innerHTML = ""; } catch (e) {}
      msg(tr("🔎 Cerco la diretta del canale…"));
      try {
        await new Promise(function (r) { loadYT(r); });
        var reqs = []; for (var k = 0; k < 15; k++) reqs.push(fetch("https://decapi.me/youtube/latest_video?" + q + "&skip=" + k).then(function (r) { return r.text(); }).catch(function () { return ""; }));
        var rows = await Promise.all(reqs), seen = {}, items = [];
        rows.forEach(function (t) { var m = String(t).match(/^(.*) - https:\/\/youtu\.be\/([\w-]{11})\s*$/); if (m && !seen[m[2]]) { seen[m[2]] = 1; items.push({ t: m[1], id: m[2] }); } });
        if (window.stsChanTok !== tok) return;
        if (!items.length) { msg(tr("⚠️ Non trovo questo canale su YouTube. Controlla il nome oppure incolla il link della diretta.")); return; }
        items.sort(function (a, b) { return (/live|diretta/i.test(b.t) ? 1 : 0) - (/live|diretta/i.test(a.t) ? 1 : 0); });
        for (var i = 0; i < items.length; i += 4) {
          var grp = items.slice(i, i + 4), r = await Promise.all(grp.map(function (it) { return probe(it.id); }));
          if (window.stsChanTok !== tok) return;
          var hit = grp[r.indexOf(true)];
          if (hit) {
            window.stsChanTok = null; bigMsg(null); window.stsWantPast = null;
            g("ch").value = "https://www.youtube.com/watch?v=" + hit.id; connect();
            g("ch").value = raw; try { localStorage.setItem("rivedi_ch", raw); } catch (e) {}
            setTimeout(function () { g("st").textContent = tr("🔴 Collegato alla diretta del canale."); }, 300);
            return;
          }
        }
        msg(tr("📴 Questo canale adesso non è in diretta. Premi «📺 Dirette precedenti» per rivedere le ultime."));
      } catch (e) { msg(tr("⚠️ Non riesco a cercare la diretta adesso. Controlla la connessione e premi di nuovo Collegati.")); }
    };
    window.stsStopChannelSearch = function () { window.stsChanTok = null; bigMsg(null); };
    setInterval(async function () {
      try {
        if (typeof platform === "undefined" || platform !== "yt" || !vod || !vod.past || !ytId || checked === ytId) return;
        checked = ytId; if (window.stsWantPast === ytId) { window.stsLiveDone = ytId; return; }
        var st = g("st"), me = ytId; st.textContent = "⚠️ Questo link è un video registrato, non una diretta: cerco la diretta del canale…";
        var oe = await (await fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + me))).json();
        var au = oe.author_url || "", q = "", mh = au.match(/\/@([^/?]+)/), mc = au.match(/\/channel\/(UC[\w-]+)/);
        if (mh) q = "handle=" + encodeURIComponent(decodeURIComponent(mh[1])); else if (mc) q = "id=" + mc[1]; else throw 0;
        var reqs = []; for (var k = 0; k < 15; k++) reqs.push(fetch("https://decapi.me/youtube/latest_video?" + q + "&skip=" + k).then(function (r) { return r.text(); }).catch(function () { return ""; }));
        var rows = await Promise.all(reqs), seen = {}, items = [];
        rows.forEach(function (t) { var m = String(t).match(/^(.*) - https:\/\/youtu\.be\/([\w-]{11})\s*$/); if (m && !seen[m[2]] && m[2] !== me) { seen[m[2]] = 1; items.push({ t: m[1], id: m[2] }); } });
        // prima quelli che nel titolo dicono LIVE/diretta, poi gli altri; 4 alla volta
        items.sort(function (a, b) { return (/live|diretta/i.test(b.t) ? 1 : 0) - (/live|diretta/i.test(a.t) ? 1 : 0); });
        for (var i = 0; i < items.length; i += 4) {
          if (ytId !== me) return; // nel frattempo hai cambiato link
          var grp = items.slice(i, i + 4), r = await Promise.all(grp.map(function (it) { return probe(it.id); }));
          var hit = grp[r.indexOf(true)];
          if (hit) { if (ytId !== me) return; g("ch").value = "https://www.youtube.com/watch?v=" + hit.id; connect(); setTimeout(function () { g("st").textContent = "🔴 Il link era un video registrato: ti ho portato alla DIRETTA del canale."; }, 300); return; }
        }
        if (ytId === me) { st.textContent = "⚠️ Questo link è un video registrato e il canale adesso non è in diretta."; window.stsLiveDone = me; }
      } catch (e) { window.stsLiveDone = ytId; try { g("st").textContent = "⚠️ Questo link è un video registrato, non una diretta."; } catch (x) {} }
    }, 300);
    // finché non so se il link è la diretta vera, il lettore grande resta NASCOSTO e MUTO:
    // così non si vede e non si sente mai un pezzo di una diretta vecchia
    var hushId = null, cover = null;
    function coverOn(on) {
      var pl = g("pl"); if (!pl) return; var host = pl.parentElement;
      if (on && !cover) { cover = document.createElement("div"); cover.id = "stscover"; cover.style.cssText = "position:absolute;inset:0;z-index:5;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;font:600 20px system-ui,sans-serif"; cover.textContent = "⏳ Mi collego alla diretta…"; host.appendChild(cover); }
      if (!on && cover) { cover.remove(); cover = null; }
    }
    setInterval(function () {
      try {
        if (typeof platform === "undefined" || platform !== "yt" || !player || !ytId) { if (hushId) { hushId = null; coverOn(false); } return; }
        var known = vod && vod.id === ytId;
        var ok = known && (!vod.past || window.stsLiveDone === ytId);
        var err = player.err; if (!err) try { var vdx = player.ready && player.p.getVideoData(); err = vdx && vdx.errorCode; } catch (e) {}
        if (!ok) {
          if (hushId !== ytId) hushId = ytId;
          coverOn(true); if (!player.getMuted()) player.setMuted(true);
          if (err && cover) { var em = tr("⚠️ YouTube non fa vedere questo video: la diretta è finita oppure il video è bloccato. Scrivi l'indirizzo del canale o incolla il link della diretta di adesso."); if (cover.textContent !== em) { cover.style.padding = "24px"; cover.style.textAlign = "center"; cover.textContent = em; g("st").textContent = em; } }
        } else if (hushId) {
          hushId = null; coverOn(false); player.setMuted(false); try { if (typeof muteLabel === "function") muteLabel(); } catch (e) {}
        }
      } catch (e) {}
    }, 100);
  })();

  // dopo ✅ Crea clip: spengo la webcam dal vivo e faccio vedere SUBITO la clip registrata (faccia e voce comprese)
  var lastShown = null;
  setInterval(function () {
    try {
      var m = g("edmodal"), sv = g("edsave"); if (!m || m.hidden || !sv || sv.hidden || typeof recBlob === "undefined" || !recBlob || recBlob === lastShown) return;
      var nuova = !!window._stsMade; window._stsMade = false; lastShown = recBlob;
      var cr = g("edcamrec"); if (cr && /Spegni/.test(cr.textContent)) cr.click();
      var box2 = g("stsresbox");
      if (!box2) {
        box2 = document.createElement("div"); box2.id = "stsresbox"; box2.style.cssText = "margin-top:12px;border:2px solid #2ecc71;border-radius:10px;padding:8px;background:#0f1a12";
        box2.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px"><span style="font-weight:700;font-size:16px;color:#2ecc71">🎬 Ecco la tua clip finita (quella che salvi o condividi)</span><button type="button" id="stsback" style="padding:4px 10px;border-radius:6px;background:#2f2f35;color:#fff;border:1px solid #555;cursor:pointer">✏️ Modifica ancora</button></div><video id="stsresv" controls playsinline style="width:100%;max-height:50vh;background:#000;border-radius:8px"></video>';
        g("edcv").parentNode.insertBefore(box2, g("edcv"));
        g("stsback").onclick = stsShowEditor;
      }
      // un solo monitor: nascondo l'anteprima di lavoro e mostro solo la clip finita al suo posto
      g("edcv").style.display = "none"; box2.style.display = "";
      var v = g("stsresv"); if (v.dataset.blobUrl) URL.revokeObjectURL(v.dataset.blobUrl); v.dataset.blobUrl = URL.createObjectURL(recBlob); v.loop = false; v.src = v.dataset.blobUrl; v.currentTime = 0;
      // la clip finita resta FERMA: parte solo quando premi tu ▶ (niente audio che riparte mentre salvi)
      if (typeof window._stsVoicePeak === "number") { var pk = window._stsVoicePeak; delete window._stsVoicePeak; var cm = g("edcammsg"); if (cm) cm.textContent = pk > 0.01 ? "✅ Fatto: la clip qui sotto ha dentro la tua faccia e la tua voce." : (pk < 0 ? "✅ Fatto: la clip qui sotto ha dentro la tua faccia." : "⚠️ La tua faccia c'è, ma il microfono non ha registrato la voce. Nel riquadro «Il tuo commento a voce» scegli un altro microfono e rifai."); }
      box2.scrollIntoView({ block: "center", behavior: "smooth" });
    } catch (e) {}
  }, 400);
  // se rifai modifiche e premi di nuovo Anteprima, fermo la clip registrata così non senti due audio
  // se rifai modifiche (Anteprima o Crea clip) torna l'anteprima di lavoro e sparisce la clip finita: sempre un solo monitor
  function stsShowEditor() { var v = g("stsresv"); if (v) v.pause(); var b = g("stsresbox"); if (b) b.style.display = "none"; var c = g("edcv"); if (c) c.style.display = ""; }
  document.addEventListener("click", function (e) { if (e.target && e.target.closest && e.target.closest("#edplay,#edmake")) stsShowEditor(); if (e.target && e.target.closest && e.target.closest("#edmake,#edcamgo")) window._stsMade = true; }, true);

  // ── Aggiornamenti: il cliente decide (tranne quando senza aggiornare l'app non funziona più) ──
  var APP_VERSION = "1.0.6";
  function vnum(v) { return String(v || "0").split(".").map(function (x) { return +x || 0; }); }
  function vcmp(a, b) { a = vnum(a); b = vnum(b); for (var i = 0; i < Math.max(a.length, b.length); i++) { var d = (a[i] || 0) - (b[i] || 0); if (d) return d > 0 ? 1 : -1; } return 0; }
  // copia nel computer: sempre accesa sul sito vero; sul computer di prova solo con ?prova-agg
  try {
    if ("serviceWorker" in navigator) navigator.serviceWorker.ready.then(function (r) {
      var on = !/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /prova-agg/.test(location.search);
      if (r.active) r.active.postMessage({ cmd: "mode", on: on });
    });
  } catch (e) {}
  function tt(t) { try { return window.RivediLang ? RivediLang.t(t) : t; } catch (e) { return t; } }
  function esc2(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  async function doUpdate() {
    try { var ks = await caches.keys(); await Promise.all(ks.filter(function (k) { return k === "sts-app"; }).map(function (k) { return caches.open(k).then(function (c) { return c.keys().then(function (rs) { return Promise.all(rs.filter(function (r) { return !/__sts_mode$/.test(r.url); }).map(function (r) { return c.delete(r); })); }); }); })); } catch (e) {}
    location.reload();
  }
  function showUpdate(info, forced) {
    if (g("stsupd")) g("stsupd").remove();
    var m = document.createElement("div"); m.id = "stsupd";
    m.style.cssText = "position:fixed;inset:0;z-index:10060;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center";
    var news = (info.news || []).map(function (n) { return "<li>" + esc2(n) + "</li>"; }).join("");
    m.innerHTML = '<div style="background:#18181b;border:2px solid ' + (forced ? "#e91916" : "#9147ff") + ';border-radius:14px;padding:20px 22px;width:min(520px,92vw);color:#efeff1;font:15px system-ui,Segoe UI,sans-serif">' +
      '<div style="font-size:21px;font-weight:700;margin-bottom:6px">' + (forced ? "⚠️ Aggiornamento necessario" : "🆕 È disponibile una nuova versione") + '</div>' +
      '<div style="color:#adadb8;margin-bottom:10px"><span>Versione nuova:</span> <b style="color:#fff">' + esc2(info.version) + '</b>' + (info.date ? ' <b style="font-weight:400">(' + esc2(info.date) + ')</b>' : "") + ' · <span>la tua:</span> <b style="color:#fff">' + APP_VERSION + '</b></div>' +
      (forced ? '<div style="background:#3a1010;border-radius:8px;padding:10px;margin-bottom:10px">' + esc2(info.requiredReason || "YouTube o Twitch hanno cambiato qualcosa: senza questo aggiornamento Save That Second non funziona più.") + '</div>' : "") +
      (news ? '<div style="font-weight:700;margin-bottom:4px">Novità:</div><ul style="margin:0 0 14px 18px;padding:0">' + news + "</ul>" : "") +
      '<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" id="stsupdgo" style="font-size:16px;font-weight:700;padding:11px 18px;border:none;border-radius:10px;background:#2ecc71;color:#06210f;cursor:pointer">⬇️ Aggiorna adesso</button>' +
      (forced ? "" : '<button type="button" id="stsupdno" style="font-size:16px;padding:11px 18px;border:1px solid #555;border-radius:10px;background:#2f2f35;color:#fff;cursor:pointer">Più tardi</button>') + "</div>" +
      (forced ? "" : '<div style="color:#adadb8;font-size:12px;margin-top:10px">Se scegli «Più tardi» continui con la versione che hai. L&rsquo;avviso ricompare la prossima volta che apri l&rsquo;app.</div>') + "</div>";
    document.body.appendChild(m);
    g("stsupdgo").onclick = function () { this.disabled = true; this.textContent = "⏳ Aggiorno…"; doUpdate(); };
    if (!forced) g("stsupdno").onclick = function () { m.remove(); };
  }
  // ── Aggiornamento: esce da solo l'avviso con le novità, si installa solo quando il cliente conferma ──
  // Non compare mentre il cliente registra, è nell'editor o ha una clip non ancora chiusa: aspetta che abbia finito.
  function stsBusy() {
    try {
      if (document.body.classList.contains("recording")) return true;
      var ed = g("edmodal"); if (ed && !ed.hidden) return true;
      if (typeof recBlob !== "undefined" && recBlob) return true;
    } catch (e) {}
    return false;
  }
  var stsUpdTimer = null;
  function stsAutoUpdate(info) {
    var tried = null; try { tried = sessionStorage.getItem("sts_upd_try"); } catch (e) {}
    if (tried === info.version) return; // già installata in questa sessione (evita giri a vuoto)
    if (g("stsupd")) return; // avviso già sullo schermo
    if (stsBusy()) { if (!stsUpdTimer) stsUpdTimer = setInterval(function () { if (!stsBusy()) { clearInterval(stsUpdTimer); stsUpdTimer = null; stsAutoUpdate(info); } }, 15000); return; }
    // novità nella lingua del cliente (version.json: news_en, news_de…), se manca in italiano
    var lg = "it"; try { lg = window.RivediLang ? RivediLang.get() : "it"; } catch (e) {}
    var news = (info["news_" + lg] || info.news || []).map(function (n) { return '<li style="margin-bottom:4px">' + esc2(n) + "</li>"; }).join("");
    var m = document.createElement("div"); m.id = "stsupd";
    m.style.cssText = "position:fixed;inset:0;z-index:10060;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center";
    m.innerHTML = '<div style="background:#18181b;border:2px solid #9147ff;border-radius:14px;padding:22px 24px;width:min(560px,92vw);color:#efeff1;font:15px system-ui,Segoe UI,sans-serif">' +
      '<div style="font-size:22px;font-weight:700;margin-bottom:4px">🆕 Nuova versione di Save That Second</div>' +
      '<div style="color:#adadb8;margin-bottom:12px"><span>Versione nuova:</span> <b style="color:#fff">' + esc2(info.version) + '</b> · <span>la tua:</span> <b style="color:#fff">' + APP_VERSION + '</b></div>' +
      (news ? '<div style="font-weight:700;margin-bottom:6px">Cosa c\'è di nuovo:</div><ul style="margin:0 0 16px 18px;padding:0">' + news + "</ul>" : "") +
      '<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" id="stsupdgo" style="font-size:17px;font-weight:700;padding:12px 20px;border:none;border-radius:10px;background:#2ecc71;color:#06210f;cursor:pointer">⬇️ Installa l\'aggiornamento</button>' +
      '<button type="button" id="stsupdno" style="font-size:15px;padding:12px 18px;border:1px solid #555;border-radius:10px;background:#2f2f35;color:#fff;cursor:pointer">Più tardi</button></div></div>';
    document.body.appendChild(m);
    g("stsupdno").onclick = function () { m.remove(); };
    g("stsupdgo").onclick = function () {
      this.disabled = true; this.textContent = "⏳ Installo…";
      try { sessionStorage.setItem("sts_upd_try", info.version); localStorage.setItem("sts_upd_news", JSON.stringify({ version: info.version })); } catch (e) {}
      if (info._demo) { setTimeout(function () { m.remove(); stsShowDone(info); }, 1500); return; }
      doUpdate();
    };
  }
  // solo sul computer di prova: ?mostra-agg fa vedere l'avviso senza installare niente
  if (/[?&]mostra-agg\b/.test(location.search) && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    setTimeout(function () {
      try { sessionStorage.removeItem("sts_upd_try"); } catch (e) {}
      fetch("version.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (v) { v._demo = true; v.version = v.version + " (prova)"; stsAutoUpdate(v); });
    }, 2500);
  }
  // dopo l'installazione: conferma breve che sparisce da sola
  (function () {
    var s = null; try { s = localStorage.getItem("sts_upd_news"); } catch (e) {}
    if (!s) return;
    var info = null; try { info = JSON.parse(s); } catch (e) {}
    if (!info || vcmp(APP_VERSION, info.version) < 0) return;
    try { localStorage.removeItem("sts_upd_news"); } catch (e) {}
    stsShowDone(info);
  })();
  function stsShowDone(info) {
    var m = document.createElement("div"); m.id = "stsupdok";
    m.style.cssText = "position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:10060;background:#18181b;border:2px solid #2ecc71;border-radius:12px;padding:12px 20px;color:#efeff1;font:17px system-ui,Segoe UI,sans-serif;font-weight:700;box-shadow:0 6px 30px #000";
    m.innerHTML = '✅ <span>Aggiornato alla versione</span> ' + esc2(info.version);
    var show = function () { document.body.appendChild(m); setTimeout(function () { m.remove(); }, 6000); };
    if (document.body) setTimeout(show, 800); else document.addEventListener("DOMContentLoaded", function () { setTimeout(show, 800); });
  }
  async function checkUpdate(manual) {
    var lab = g("stsverbtn");
    try {
      if (manual && lab) lab.textContent = "⏳ Controllo…";
      var info = await (await fetch("version.json?t=" + Date.now(), { cache: "no-store" })).json();
      var forced = info.minVersion && vcmp(APP_VERSION, info.minVersion) < 0;
      if (vcmp(info.version, APP_VERSION) > 0) stsAutoUpdate(info);
      else if (manual) alert(tt("Hai già l'ultima versione.") + " (" + APP_VERSION + ")");
    } catch (e) { if (manual) alert(tt("Non riesco a controllare gli aggiornamenti adesso: controlla la connessione e riprova.")); }
    if (lab) lab.textContent = "🔄 Controlla aggiornamenti";
  }
  (function () {
    var f = g("copyr"); if (f) { var sp = document.createElement("span"); sp.innerHTML = ' · <span>Versione</span> <b>' + APP_VERSION + '</b> · <button type="button" id="stsverbtn" style="background:none;border:1px solid #555;color:#adadb8;border-radius:6px;padding:2px 8px;cursor:pointer;font-size:12px">🔄 Controlla aggiornamenti</button>'; f.appendChild(sp); g("stsverbtn").onclick = function () { checkUpdate(true); }; }
    setTimeout(function () { checkUpdate(false); }, 1500);
    // con l'app aperta controlla di nuovo ogni 30 minuti
    setInterval(function () { checkUpdate(false); }, 30 * 60 * 1000);
  })();

  // 🚪 Sliding Doors: collegamento sempre visibile (anche nell'editor e a schermo intero)
  (function () {
    var a = document.createElement("a"); a.id = "stssd"; a.href = "https://c1962-2012.github.io/sliding-doors/?da=sts&torna=" + encodeURIComponent(location.origin + location.pathname); a.addEventListener("mousedown", function () { if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) a.href = "http://localhost:8765/?da=sts&torna=" + encodeURIComponent(location.origin + location.pathname); }); a.target = "_blank"; a.rel = "noopener"; a.translate = false; a.innerHTML = '<span class="sdic" style="width:30px;height:30px;border-radius:50%;overflow:hidden;position:relative;flex:none;background:#4a0f1f"><img src="sliding-doors-icona.png" alt="" style="position:absolute;width:58px;height:58px;left:-14px;top:-10px"></span>Sliding Doors'; a.title = "Apri Sliding Doors";
    document.body.appendChild(a);
    a.addEventListener("click", function () { try { if (window.goatcounter && goatcounter.count) goatcounter.count({ path: "sts-link-sliding-doors", title: "Clic Sliding Doors", event: true }); } catch (e) {} });
    document.addEventListener("fullscreenchange", function () { (document.fullscreenElement || document.body).appendChild(a); });
  })();
  // Arrivati da Cronagol (?da=calcio&torna=indirizzo): il pulsante "Cronagol" riporta a quella scheda (vale solo in questa scheda)
  (function () {
    var ok = function (u) { return /^https:\/\/c1962-2012\.github\.io\/|^http:\/\/localhost(:\d+)?\//.test(u || ""); };
    try { var q = new URLSearchParams(location.search); if (q.get("da") === "calcio" && ok(q.get("torna"))) sessionStorage.setItem("sts-da-calcio", q.get("torna")); } catch (e) {}
  })();
  // ⚽ Cronagol: collegamento sempre visibile, sopra quello di Sliding Doors
  (function () {
    var a = document.createElement("a"); a.id = "stscl"; a.href = "https://c1962-2012.github.io/cronagol/?da=sts&torna=" + encodeURIComponent(location.origin + location.pathname); a.addEventListener("mousedown", function () { if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) a.href = "http://localhost:5180/cronagol/?da=sts&torna=" + encodeURIComponent(location.origin + location.pathname); }); a.target = "_blank"; a.rel = "noopener"; a.translate = false; a.innerHTML = '<img src="calcio-live-icona.png" alt="">Cronagol'; a.title = "Apri Cronagol";
    document.body.appendChild(a);
    a.addEventListener("click", function () { try { if (window.goatcounter && goatcounter.count) goatcounter.count({ path: "sts-link-calcio-live", title: "Clic Cronagol", event: true }); } catch (e) {} });
    a.addEventListener("click", function (e) { var t = ""; try { t = sessionStorage.getItem("sts-da-calcio") || ""; } catch (x) {} if (!t) return; e.preventDefault(); try { window.close(); } catch (x) {} setTimeout(function () { if (!window.closed) location.href = t; }, 300); });
    document.addEventListener("fullscreenchange", function () { (document.fullscreenElement || document.body).appendChild(a); });
  })();
  // la scritta di attesa nel riquadro della chat (il traduttore salta la chat apposta)
  setInterval(function () {
    try {
      var m = g("msgs"); if (!m || m.children.length !== 1 || m.firstElementChild.tagName !== "P") return;
      var p = m.firstElementChild, it = p.dataset.stsIt || p.textContent.trim(); if (!/^Collegati a un canale per vedere la chat\.$/.test(it)) return;
      p.dataset.stsIt = it; var t = window.RivediLang ? RivediLang.t(it) : it; if (p.textContent !== t) p.textContent = t;
    } catch (e) {}
  }, 700);

  // 🔴 Registra adesso: registra la diretta che stai guardando, finché premi Ferma
  (function () {
    var rt = g("rtoggle"); if (!rt) return;
    var b = document.createElement("button"); b.id = "stslive"; b.type = "button"; b.textContent = "🔴 Registra adesso";
    b.style.cssText = "background:#c0392b;color:#fff;font-weight:700;border:none;border-radius:8px;padding:12px 20px;font-size:18px;cursor:pointer;margin-left:8px";
    rt.after(b);
    setInterval(function () {
      b.hidden = rt.hidden;
      var recOn = document.body.classList.contains("recording") && window.stsLiveRec;
      b.textContent = recOn ? "⏹ Ferma la registrazione" : "🔴 Registra adesso";
    }, 400);
    b.onclick = function () {
      try {
        if (rec && rec.state === "recording") { stopRec(); return; }
        if (typeof player === "undefined" || !player) { g("st").textContent = "Collegati prima a una diretta."; return; }
        if (!box.hidden) { try { g("golive").click(); } catch (e) {} }
        window.stsLiveRec = true;
        g("usecut").checked = false; g("rsrc").value = "pl";
        g("rq").value = (typeof isPro === "function" && isPro()) ? "1080" : "720";
        g("recbtn").click();
      } catch (e) { window.stsLiveRec = false; }
    };
  })();

  // condivisione (🟢 Apri WhatsApp, 🎬 Trascinami nella chat): sempre in vista, nel pannello del pezzo salvato o nell'editor
  setInterval(function () {
    try {
      var pc = g("pcshare"); if (!pc) return;
      var m = g("edmodal"), dest = (m && !m.hidden) ? document.querySelector("#edcard .edbtns") : g("stsB");
      if (dest && pc.parentNode !== dest) { dest.appendChild(pc); pc.style.flexBasis = "100%"; pc.style.marginTop = "6px"; }
      if (typeof recBlob !== "undefined" && recBlob && !g("savebtn").hidden && pc.hidden) pc.hidden = false;
    } catch (e) {}
  }, 500);
  // il riquadro rivedi nasce muto: appena esiste lo accendo
  setInterval(function () { try { if (!box.hidden && rp && rp.getMuted() && !document.body.classList.contains("recording") && !box.dataset.stsUn) { rp.setMuted(false); box.dataset.stsUn = "1"; if (typeof rmuteLabel === "function") rmuteLabel(); } if (box.hidden) delete box.dataset.stsUn; } catch (e) {} }, 1000);
})();

// Benvenuto (solo la prima volta, solo in prova): spiega che i 15 giorni sono gratis e fa partire la prova con un clic
(function () {
  var KEY = "sts_benvenuto";
  try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
  function aperto(sel) { return [].some.call(document.querySelectorAll(sel), function (e) { return e.offsetParent !== null || getComputedStyle(e).position === "fixed" && getComputedStyle(e).display !== "none" && !e.hidden; }); }
  var t = setInterval(function () {
    if (typeof isPro !== "function" || typeof daysLeft !== "function") return;
    if (isPro() || daysLeft() <= 0) { clearInterval(t); try { localStorage.setItem(KEY, "1"); } catch (e) {} return; }
    if (aperto(".langpick,.termsmodal,.pagemodal") || !document.getElementById("promodal").hidden) return;
    clearInterval(t); mostra();
  }, 600);
  function mostra() {
    var m = document.createElement("div");
    m.id = "stswelcome";
    m.style.cssText = "position:fixed;inset:0;z-index:3500;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px";
    m.innerHTML =
      '<div style="background:#18181b;border:2px solid #1D9E75;border-radius:16px;max-width:520px;width:100%;padding:28px 26px;text-align:center;color:#efeff1;font-family:system-ui,Segoe UI,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.6)">' +
      '<div style="font-size:26px;font-weight:800;line-height:1.25">🎁 Prova Save That Second gratis per 15 giorni</div>' +
      '<div style="margin-top:8px;color:#adadb8;font-size:15px">Nessuna carta di credito, niente da pagare.</div>' +
      '<div style="margin:20px auto 0;display:inline-block;text-align:left;font-size:17px;line-height:1.9">' +
      '<div>⏪ Torna indietro nelle dirette Twitch e YouTube</div><div>✂️ Scegli il momento al secondo</div><div>💾 Salvalo e condividilo</div></div>' +
      '<button id="stswgo" style="display:block;width:100%;margin-top:22px;background:#1D9E75;color:#fff;border:none;border-radius:10px;padding:15px;font-size:19px;font-weight:800;cursor:pointer">▶ Inizia la prova gratis</button>' +
      '<button id="stswpro" style="margin-top:12px;background:none;border:none;color:#f5c518;font-size:14px;font-weight:700;cursor:pointer;text-decoration:underline">⭐ Vedi cosa c\'è nel Pro</button>' +
      '<div style="margin-top:16px;height:4px;background:#2f2f35;border-radius:3px;overflow:hidden"><div id="stswbar" style="height:100%;width:100%;background:#1D9E75;transition:width 7s linear"></div></div>' +
      '</div>';
    document.body.appendChild(m);
    // sparisce da sola dopo 7 secondi (la barra verde mostra il tempo che manca); un clic fuori la chiude subito
    setTimeout(function () { var br = document.getElementById("stswbar"); if (br) br.style.width = "0%"; }, 50);
    var auto = setTimeout(function () { if (document.getElementById("stswelcome")) chiudi(); }, 7100);
    m.addEventListener("click", function (e) { if (e.target === m) chiudi(); });
    function chiudi() { try { localStorage.setItem(KEY, "1"); } catch (e) {} try { clearTimeout(auto); } catch (e) {} m.remove(); }
    document.getElementById("stswgo").onclick = function () { chiudi(); try { var c = document.getElementById("ch"); if (c) c.focus(); } catch (e) {} };
    document.getElementById("stswpro").onclick = function () { chiudi(); document.getElementById("promodal").hidden = false; };
  }
})();

// Copyright sempre visibile in fondo alla pagina (come in tutte le app di ciuffa62), nella lingua dell'app.
(function () {
  try {
    var T = { it: "Tutti i diritti riservati", en: "All rights reserved", es: "Todos los derechos reservados", pt: "Todos os direitos reservados", de: "Alle Rechte vorbehalten", fr: "Tous droits réservés", tr: "Tüm hakları saklıdır", pl: "Wszelkie prawa zastrzeżone" };
    var lang = (localStorage.getItem("rivedi_lang") || navigator.language || "it").slice(0, 2);
    var st = document.createElement("style");
    st.textContent = "#stsCopy{position:fixed;left:50%;transform:translateX(-50%);bottom:6px;z-index:10044;margin:0;padding:4px 14px;border-radius:14px;background:rgba(7,22,64,.88);color:#fff;font:700 12px system-ui,Segoe UI,sans-serif;white-space:nowrap;pointer-events:none;box-shadow:0 2px 10px rgba(0,0,0,.35)}body.recording #stsCopy{display:none}@media(max-width:720px){#stsCopy{font-size:10px;padding:3px 10px;bottom:2px}}";
    var p = document.createElement("p"); p.id = "stsCopy"; p.translate = false;
    var write = function () { var l = (localStorage.getItem("rivedi_lang") || lang).slice(0, 2); p.textContent = "© " + new Date().getFullYear() + " ciuffa62 · Save That Second · " + (T[l] || T.en); };
    write(); setInterval(write, 3000);
    var add = function () { document.head.appendChild(st); document.body.appendChild(p); };
    document.body ? add() : document.addEventListener("DOMContentLoaded", add);
  } catch (e) {}
})();
