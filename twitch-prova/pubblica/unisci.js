// Save That Second – Unisci clip con transizioni (modulo a parte, solo Pro).
// Usa dall'app solo: recBlob, recMime, recDur, recMsg(), trimReset(), shareReady, isPro(), #savebtn, #recprev, #promodal.
(function () {
  var $u = function (id) { return document.getElementById(id); };
  var TR = [["cut", "Taglio netto"], ["fade", "Dissolvenza incrociata"], ["black", "Passaggio dal nero"], ["flash", "Flash bianco"], ["slide", "Scorrimento"], ["zoom", "Zoom"]];
  var TD = 0.8; // durata transizione in secondi

  var css = document.createElement("style");
  css.textContent =
    "#unmodal{position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:9999;display:flex;align-items:center;justify-content:center}#unmodal[hidden]{display:none}" +
    "#uncard{background:#18181b;border:1px solid #2f2f35;border-radius:12px;padding:16px;width:min(980px,96vw);max-height:94vh;overflow:auto;color:#efeff1;font:14px system-ui,'Segoe UI',sans-serif}" +
    "#uncard h2{margin:0 0 10px;font-size:20px;cursor:move;user-select:none}#unrow{display:grid;grid-template-columns:1.3fr 1fr;gap:16px}" +
    "#uncv{width:100%;background:#000;border-radius:8px;display:block}#unlist{display:flex;flex-direction:column;gap:4px}" +
    ".unclip{display:flex;align-items:center;gap:8px;background:#1f1f23;border:1px solid #2f2f35;border-radius:8px;padding:6px}" +
    ".unclip video{width:96px;height:54px;object-fit:cover;background:#000;border-radius:4px}.unclip .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    ".unclip button,.unbtn{border:none;border-radius:6px;background:#2f2f35;color:#fff;cursor:pointer;padding:5px 9px;font-size:13px}" +
    ".untr{display:flex;align-items:center;gap:6px;justify-content:center;color:#bf94ff;font-size:13px}.untr select{background:#1f1f23;color:#fff;border:1px solid #2f2f35;border-radius:6px;padding:3px 6px;min-width:0}" +
    ".unbig{padding:10px 14px;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:14px;color:#fff}" +
    "#unmsg{margin-top:8px;color:#adadb8}@media(max-width:760px){#unrow{grid-template-columns:1fr}}";
  document.head.appendChild(css);

  var m = document.createElement("div"); m.id = "unmodal"; m.hidden = true;
  m.innerHTML = '<div id="uncard"><h2 id="unhead">🎞 Unisci clip <span style="font-size:12px;color:#adadb8;font-weight:400">✥ trascinami da qui</span></h2><div id="unrow"><div>' +
    '<canvas id="uncv" width="1280" height="720"></canvas><div id="unmsg">Metti in ordine le clip, scegli le transizioni e premi ✅ Crea video unito.</div></div><div>' +
    '<div id="unlist"></div>' +
    '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><label class="unbtn" style="display:inline-block">➕ Aggiungi video dal computer<input type="file" id="unfile" accept="video/*" multiple hidden></label></div>' +
    '<div style="color:#adadb8;font-size:12px;margin-top:6px">Le clip che registri adesso vengono aggiunte qui da sole. Puoi anche aggiungere clip salvate prima.</div>' +
    '</div></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="unbig" id="unplay" style="background:#2f2f35">▶ Anteprima</button><button class="unbig" id="unmake" style="background:#9147ff">✅ Crea video unito</button><button class="unbig" id="unclose" style="background:#3a3a3f">Chiudi</button></div></div>';
  document.body.appendChild(m);

  // finestra spostabile dal titolo
  (function () { var h = $u("unhead"), c = $u("uncard"), dx = 0, dy = 0, st = null;
    h.addEventListener("pointerdown", function (e) { st = { x: e.clientX - dx, y: e.clientY - dy }; h.setPointerCapture(e.pointerId); });
    h.addEventListener("pointermove", function (e) { if (!st) return; dx = e.clientX - st.x; dy = e.clientY - st.y; c.style.transform = "translate(" + dx + "px," + dy + "px)"; });
    h.addEventListener("pointerup", function () { st = null; }); })();

  // pulsante nell'app accanto a "Salva": compare quando c'è una clip
  var ub = document.createElement("button"); ub.id = "unbtn"; ub.className = "recb"; ub.hidden = true;
  ub.innerHTML = '🎞 Unisci clip <span style="background:#f5c518;color:#111;border-radius:4px;padding:0 5px;font-size:11px;font-weight:800;margin-left:4px">PRO</span>';
  var sb = $u("savebtn");
  if (sb) { sb.parentNode.insertBefore(ub, sb.nextSibling); new MutationObserver(function () { ub.hidden = sb.hidden; }).observe(sb, { attributes: true, attributeFilter: ["hidden"] }); }

  // raccolta: ogni nuova registrazione entra da sola
  var clips = [], lastBlob = null, n = 0;
  function addClip(blob, name) { n++; clips.push({ blob: blob, name: name || ("Clip " + n), tr: "fade", url: URL.createObjectURL(blob), dur: 0 }); }
  setInterval(function () { try { if (typeof recBlob !== "undefined" && recBlob && recBlob !== lastBlob) { lastBlob = recBlob; if (!clips.some(function (c) { return c.blob === recBlob; }) && !recBlob._unito) { addClip(recBlob); if (!m.hidden) list(); } } } catch (e) {} }, 800);

  function fmtS(x) { x = Math.round(x || 0); return Math.floor(x / 60) + ":" + String(x % 60).padStart(2, "0"); }
  function list() {
    var L = $u("unlist"); L.innerHTML = "";
    clips.forEach(function (c, i) {
      var row = document.createElement("div"); row.className = "unclip";
      var v = document.createElement("video"); v.src = c.url; v.muted = true; v.preload = "metadata";
      v.onloadedmetadata = function () { c.dur = v.duration; nm.textContent = (i + 1) + ". " + c.name + " · " + fmtS(v.duration); };
      var nm = document.createElement("span"); nm.className = "nm"; nm.textContent = (i + 1) + ". " + c.name;
      var up = document.createElement("button"); up.textContent = "▲"; up.title = "Sposta su"; up.disabled = i === 0; up.onclick = function () { var t = clips[i - 1]; clips[i - 1] = clips[i]; clips[i] = t; list(); };
      var dn = document.createElement("button"); dn.textContent = "▼"; dn.title = "Sposta giù"; dn.disabled = i === clips.length - 1; dn.onclick = function () { var t = clips[i + 1]; clips[i + 1] = clips[i]; clips[i] = t; list(); };
      var rm = document.createElement("button"); rm.textContent = "✕"; rm.title = "Togli"; rm.onclick = function () { clips.splice(i, 1); list(); };
      row.appendChild(v); row.appendChild(nm); row.appendChild(up); row.appendChild(dn); row.appendChild(rm); L.appendChild(row);
      if (i < clips.length - 1) {
        var tr = document.createElement("div"); tr.className = "untr"; tr.appendChild(document.createTextNode("↓ Transizione"));
        var sel = document.createElement("select"); TR.forEach(function (t) { var o = document.createElement("option"); o.value = t[0]; o.textContent = t[1]; sel.appendChild(o); });
        sel.value = c.tr; sel.onchange = function () { c.tr = sel.value; }; tr.appendChild(sel); L.appendChild(tr);
      }
    });
    if (clips.length < 2) { var h = document.createElement("div"); h.style.cssText = "color:#f5c518;font-size:13px;padding:4px"; h.textContent = "Servono almeno 2 clip: registrane un'altra o aggiungi un video dal computer."; L.appendChild(h); }
  }
  $u("unfile").onchange = function () { [].forEach.call(this.files, function (f) { addClip(f, f.name.replace(/\.[^.]+$/, "")); }); this.value = ""; list(); };

  // disegno di una clip adattata al riquadro (bande nere se il formato è diverso)
  var cv = $u("uncv"), ctx = cv.getContext("2d");
  function fit(v, ox, sc, al) {
    var W = cv.width, H = cv.height, vw = v.videoWidth || W, vh = v.videoHeight || H, r = Math.min(W / vw, H / vh) * (sc || 1), w = vw * r, h = vh * r;
    ctx.save(); ctx.globalAlpha = al == null ? 1 : al; ctx.drawImage(v, (W - w) / 2 + (ox || 0), (H - h) / 2, w, h); ctx.restore();
  }
  function blend(tr, a, b, p) {
    var W = cv.width, H = cv.height;
    if (tr === "fade") { fit(a); fit(b, 0, 1, p); }
    else if (tr === "black") { if (p < 0.5) { fit(a); ctx.fillStyle = "rgba(0,0,0," + (p * 2) + ")"; } else { fit(b); ctx.fillStyle = "rgba(0,0,0," + (2 - p * 2) + ")"; } ctx.fillRect(0, 0, W, H); }
    else if (tr === "flash") { fit(p < 0.5 ? a : b); ctx.fillStyle = "rgba(255,255,255," + (1 - Math.abs(p * 2 - 1)) + ")"; ctx.fillRect(0, 0, W, H); }
    else if (tr === "slide") { var e = p * p * (3 - 2 * p); fit(a, -e * W); fit(b, (1 - e) * W); }
    else if (tr === "zoom") { fit(b); fit(a, 0, 1 + p * 0.6, 1 - p); }
    else fit(p < 1 ? a : b);
  }

  var running = false, stopFn = null;
  // riproduce in sequenza tutte le clip con le transizioni; se rec=true registra il risultato
  function run(rec) {
    return new Promise(function (done) {
      if (clips.length < 2) { $u("unmsg").textContent = "Servono almeno 2 clip: registrane un'altra o aggiungi un video dal computer."; return done(null); }
      var ac = new (window.AudioContext || window.webkitAudioContext)(), dest = ac.createMediaStreamDestination();
      var vids = clips.map(function (c) {
        var v = document.createElement("video"); v.src = c.url; v.playsInline = true; v.preload = "auto";
        var g = ac.createGain(); g.gain.value = 1; try { ac.createMediaElementSource(v).connect(g); } catch (e) {} g.connect(dest); g.connect(ac.destination);
        return { v: v, g: g, c: c };
      });
      // i video registrati dal browser a volte non dicono quanto durano ("infinito"): lo scopro andando in fondo e tornando all'inizio
      var fixDur = function (v) { return new Promise(function (ok) { var go = function () { if (isFinite(v.duration) && v.duration > 0) return ok(); var t = setTimeout(ok, 4000); v.onseeked = function () { if (isFinite(v.duration) && v.duration > 0) { v.onseeked = function () { v.onseeked = null; clearTimeout(t); ok(); }; v.currentTime = 0; } }; v.currentTime = 1e9; }; if (v.readyState >= 1) go(); else v.onloadedmetadata = go; }); };
      Promise.all(vids.map(function (x) { return fixDur(x.v); })).then(function () {
        var f0 = vids[0].v; cv.width = f0.videoWidth || 1280; cv.height = f0.videoHeight || 720;
        var mr = null, chunks = [], mime = (typeof recMime !== "undefined" && recMime) || (MediaRecorder.isTypeSupported("video/mp4;codecs=avc1") ? "video/mp4;codecs=avc1" : "video/webm");
        if (rec) { var st = cv.captureStream(30); dest.stream.getAudioTracks().forEach(function (t) { st.addTrack(t); }); mr = new MediaRecorder(st, { mimeType: mime, videoBitsPerSecond: 8000000 }); mr.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); }; mr.start(500); }
        var i = 0, nextStarted = false, raf = 0, total = vids.reduce(function (s, x) { return s + (x.v.duration || 0); }, 0), elapsed = 0;
        running = true; vids[0].v.currentTime = 0; vids[0].v.play();
        var finish = function () { running = false; cancelAnimationFrame(raf); vids.forEach(function (x) { x.v.pause(); }); var end = function () { ac.close(); done(rec ? new Blob(chunks, { type: mime }) : null); }; if (mr && mr.state !== "inactive") { mr.onstop = end; mr.stop(); } else end(); };
        stopFn = finish;
        var loop = function () {
          if (!running) return;
          var a = vids[i], b = vids[i + 1], tr = a.c.tr, td = tr === "cut" ? 0 : Math.min(TD, (a.v.duration || 1) / 3, b ? (b.v.duration || 1) / 3 : TD), left = (a.v.duration || 0) - a.v.currentTime;
          if (b && left <= td && !nextStarted) { nextStarted = true; b.v.currentTime = 0; b.v.play(); }
          if (b && nextStarted && td > 0) { var p = Math.min(1, Math.max(0, 1 - left / td)); blend(tr, a.v, b.v, p); a.g.gain.value = 1 - p; b.g.gain.value = p; }
          else fit(a.v);
          if (a.v.ended || (b && left <= 0.02)) { elapsed += a.v.duration || 0; a.v.pause(); i++; nextStarted = false; if (i >= vids.length) return finish(); if (!vids[i].v.played.length || vids[i].v.paused) vids[i].v.play(); vids[i].g.gain.value = 1; }
          $u("unmsg").textContent = (rec ? "Creo il video unito… " : "Anteprima… ") + fmtS(elapsed + a.v.currentTime) + " / " + fmtS(total);
          raf = requestAnimationFrame(loop);
        };
        loop();
      });
    });
  }

  ub.onclick = function () {
    if (typeof isPro === "function" && !isPro()) { var pm = $u("promodal"); if (pm) { pm.hidden = false; var ms = $u("promsg"); if (ms) ms.textContent = "🎞 Unisci clip è una funzione di Save That Second Pro."; } return; }
    m.hidden = false; list();
  };
  $u("unclose").onclick = function () { if (running && stopFn) stopFn(); m.hidden = true; };
  $u("unplay").onclick = function () { if (running) { stopFn && stopFn(); $u("unplay").textContent = "▶ Anteprima"; return; } $u("unplay").textContent = "⏹ Ferma"; run(false).then(function () { $u("unplay").textContent = "▶ Anteprima"; }); };
  $u("unmake").onclick = function () {
    if (running) return; var btn = this; btn.disabled = true;
    run(true).then(function (b) {
      btn.disabled = false; if (!b) return;
      if (!b.size) { $u("unmsg").textContent = "Qualcosa non ha funzionato: riprova."; return; }
      b._unito = true; recBlob = b; lastBlob = b; try { shareReady = false; } catch (e) {}
      var pv = $u("recprev"); pv.onloadedmetadata = function () { pv.onloadedmetadata = null; try { if (isFinite(pv.duration)) recDur = pv.duration; trimReset(); } catch (e) {} }; pv.src = URL.createObjectURL(b);
      $u("unmsg").textContent = "✅ Video unito pronto. Chiudi e premi 💾 Salva, oppure ✏️ Testo e musica per aggiungere testo, musica ed effetti.";
      try { recMsg("Video unito pronto (" + (b.size / 1048576).toFixed(1).replace(".", ",") + " MB). Premi 💾 Salva."); } catch (e) {}
    });
  };
})();
