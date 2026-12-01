// Save That Second – Testi e musica sulla clip registrata (modulo a parte: non modifica il resto dell'app).
// Usa dall'app solo: recBlob, recMime, recDur, recMsg(), trimReset(), shareReady e gli elementi #savebtn e #recprev.
(function () {
  // [famiglia, nome sul pulsante, peso] — tutti gratuiti (Google Fonts, licenza libera)
  var FONTS = [
    ["Anton", "Impatto", 400], ["Montserrat", "Pulito", 800], ["Bangers", "Fumetto", 400],
    ["Press Start 2P", "Gaming", 400], ["Permanent Marker", "A mano", 400], ["Roboto", "Classico", 900],
    ["TikTok Sans", "TikTok", 800], ["Poppins", "Poppins", 900], ["Bebas Neue", "Bebas", 400],
    ["League Spartan", "Spartan", 900], ["Oswald", "Oswald", 700], ["Archivo Black", "Archivo", 400],
    ["Kanit", "Kanit", 800], ["Luckiest Guy", "Luckiest", 400], ["Titan One", "Titan", 400],
    ["Bungee", "Bungee", 400], ["Lobster", "Lobster", 400], ["Pacifico", "Pacifico", 400],
    ["Caveat", "Caveat", 700], ["Courier Prime", "Courier", 700]
  ];
  function fw(f) { for (var i = 0; i < FONTS.length; i++) if (FONTS[i][0] === f) return FONTS[i][2] || 400; return 400; }
  var gf = document.createElement("link");
  gf.rel = "stylesheet";
  gf.href = "https://fonts.googleapis.com/css2?family=Anton&family=Bangers&family=Montserrat:wght@800&family=Permanent+Marker&family=Press+Start+2P&family=Roboto:wght@900&family=TikTok+Sans:wght@800&family=Poppins:wght@900&family=Bebas+Neue&family=League+Spartan:wght@900&family=Oswald:wght@700&family=Archivo+Black&family=Kanit:wght@800&family=Luckiest+Guy&family=Titan+One&family=Bungee&family=Lobster&family=Pacifico&family=Caveat:wght@700&family=Courier+Prime:wght@700&display=swap";
  document.head.appendChild(gf);

  var css = document.createElement("style");
  css.textContent =
    "#edmodal{position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:9999;display:flex;align-items:center;justify-content:center}" +
    "#edmodal[hidden]{display:none}" +
    "#edcard{background:#18181b;border:1px solid #2f2f35;border-radius:12px;padding:16px;width:min(980px,96vw);max-height:94vh;overflow:auto;color:#efeff1;font:14px system-ui,'Segoe UI',sans-serif}" +
    "#edcard h2{margin:0 0 10px;font-size:20px;cursor:move;user-select:none;touch-action:none}#edgrid{display:grid;grid-template-columns:1.4fr 1fr;gap:16px}" +
    "@media(min-width:761px){#edgrid>div:first-child{position:sticky;top:-16px;align-self:start;z-index:3;background:#18181b;padding-top:4px}}#edcv{width:100%;background:#000;border-radius:8px;display:block}" +
    "#edcard label{display:block;margin:8px 0 3px;font-weight:600}#edcard input[type=text]{width:100%;padding:8px;border-radius:6px;border:1px solid #2f2f35;background:#1f1f23;color:#fff;font-size:15px}" +
    "#edcard select,#edcard input[type=number]{padding:6px;border-radius:6px;border:1px solid #2f2f35;background:#1f1f23;color:#fff}" +
    "#edcard input[type=number]{width:70px}.edrow{display:flex;gap:10px;align-items:center;flex-wrap:wrap}" +
    "#edcard fieldset{border:1px solid #2f2f35;border-radius:8px;padding:8px 12px;margin:10px 0}#edcard legend{padding:0 6px;color:#bf94ff;font-weight:700}" +
    ".edbtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.edbtns button{padding:10px 14px;border-radius:8px;border:none;font-weight:700;cursor:pointer;font-size:14px}" +
    "#edplay{background:#2f2f35;color:#fff}#edmake{background:#9147ff;color:#fff}#edclose{background:#3a3a3f;color:#fff}#edundo{background:#5a3a1a;color:#fff}" +
    "#edmsg{margin-top:8px;color:#adadb8}#edfonts{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;max-height:190px;overflow:auto}#edfonts button{background:#1f1f23;color:#fff;border:2px solid #2f2f35;border-radius:8px;padding:6px 4px;cursor:pointer;font-size:15px;white-space:nowrap;overflow:hidden}" +
    "#edfonts button.on{border-color:#f5c518}.edsm{padding:5px 10px;border-radius:6px;border:none;background:#2f2f35;color:#fff;cursor:pointer;font-size:13px}" +
    "#edcard input{min-width:0}#edcard .edrow label,#edcard label.edck{display:inline-flex;align-items:center;gap:6px;margin:6px 12px 2px 0;font-weight:600}" +
    "#edcard input[type=range]{width:110px;margin:0}#edcard input[type=color]{width:44px!important;flex:none!important;height:28px;padding:0;border:none;background:none}" +
    "#edcard input[type=checkbox]{width:16px!important;height:16px;flex:none!important;margin:0}#edcard input[type=file]{width:100%;color:#adadb8}@media(max-width:760px){#edgrid{grid-template-columns:1fr}}";
  document.head.appendChild(css);

  var m = document.createElement("div");
  m.id = "edmodal"; m.hidden = true;
  m.innerHTML =
    '<div id="edcard"><h2 id="edhead" title="Trascinami per spostare la finestra">✏️ Testo e musica <span style="font-size:12px;color:#adadb8;font-weight:400">✥ trascinami da qui</span></h2><div id="edgrid"><div>' +
    '<canvas id="edcv" width="1280" height="720"></canvas><div id="edmsg">Scrivi il testo, scegli lo stile e premi ▶ Anteprima.</div><div style="color:#bf94ff;margin-top:4px">✋ Clicca nell&rsquo;anteprima dove vuoi il testo, oppure trascinalo tenendo premuto il mouse.</div></div><div>' +
    '<fieldset><legend>Testo</legend><div id="edtxtabs" class="edrow" style="margin-bottom:4px"></div><label>Cosa scrivere (anche emoji 😱🔥⚽)</label><input type="text" id="edtxt" maxlength="120" placeholder="Es. CHE GOL! 😱"><div class="edrow" style="margin-top:4px"><button type="button" id="edemo" class="edsm">😀 Emoji</button></div><div id="edemopanel" hidden style="background:#1f1f23;border:1px solid #2f2f35;border-radius:8px;padding:6px;margin-top:4px"><div id="edemotabs" style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:4px"></div><div id="edemogrid" style="display:grid;grid-template-columns:repeat(10,1fr);gap:2px;max-height:150px;overflow:auto"></div></div>' +
    '<label>Stile</label><div id="edfonts"></div>' +
    '<div class="edrow"><label>Colore <input type="color" id="edcol" value="#ffffff"></label><label>Grandezza <input type="range" id="edsize" min="4" max="16" value="9"></label></div>' +
    '<div class="edrow"><label>Posizione <select id="edpos"><option value="0.15">In alto</option><option value="0.5">Al centro</option><option value="0.85" selected>In basso</option></select></label>' +
    '<label class="edck"><input type="checkbox" id="edout" checked> Bordo nero</label></div>' +
    '<div class="edrow"><label>Dal secondo <input type="number" id="edfrom" min="0" step="0.5" value="0"></label><label>al secondo <input type="number" id="edto" min="0" step="0.5" value="0"></label><span style="color:#adadb8">(0 = fino alla fine)</span></div></fieldset>' +
    '<fieldset><legend>✨ Effetti</legend><div class="edrow"><label>Animazione del testo <select id="edanim"><option value="">Nessuna</option><option value="pop">Pop</option><option value="fade">Dissolvenza</option><option value="type">Macchina da scrivere</option><option value="up">Scivola dal basso</option><option value="left">Scivola da sinistra</option><option value="bounce">Rimbalzo</option><option value="shake">Vibrazione</option><option value="pulse">Pulsazione</option></select></label></div><div class="edrow"><label>Filtro <select id="edfilt"><option value="">Nessuno</option><option value="bw">Bianco e nero</option><option value="vintage">Vintage</option><option value="vivid">Colori accesi</option><option value="contrast">Più contrasto</option><option value="warm">Caldo</option><option value="cold">Freddo</option><option value="cinema">Cinema</option><option value="dream">Sogno</option></select></label></div><div class="edrow"><label class="edck"><input type="checkbox" id="edzoom"> Zoom lento</label><label class="edck"><input type="checkbox" id="edflash"> Flash all’inizio</label></div><div class="edrow"><label class="edck"><input type="checkbox" id="edfin"> Entra dal nero</label><label class="edck"><input type="checkbox" id="edfout"> Esce verso il nero</label></div></fieldset>' +
    '<fieldset><legend>🎙️ Il tuo commento a voce</legend><div class="edrow"><label>Microfono <select id="edmic"><option value="">Microfono predefinito</option></select></label></div><label class="edck"><input type="checkbox" id="edvolisten" checked> Senti la clip mentre parli (meglio con le cuffie)</label><div class="edrow"><button type="button" id="edvorec" class="edsm" style="background:#c0392b;font-weight:700">🎙️ Registra il commento</button></div><div id="edvolvlw" hidden style="height:8px;background:#0e0e10;border-radius:4px;overflow:hidden;margin-top:6px"><div id="edvolvl" style="height:100%;width:0;background:#2ecc71"></div></div><div id="edvomsg" style="color:#adadb8;font-size:12px;margin-top:4px">La clip parte dall&rsquo;inizio e tu parli sopra: la tua voce resta a tempo con le immagini.</div><div id="edvobox" hidden><audio id="edvoplay" controls style="width:100%;height:36px;margin-top:6px"></audio><div class="edrow"><label>Volume commento <input type="range" id="edvv" min="0" max="200" value="120"></label><button type="button" id="edvodel" class="edsm">🗑 Togli il commento</button></div><label class="edck"><input type="checkbox" id="edduck" checked> Abbassa la diretta mentre parlo</label></div></fieldset>' +
    '<fieldset><legend>📷 La tua webcam</legend><div class="edrow"><label>Webcam <select id="edcam"><option value="">Webcam predefinita</option></select></label></div><label class="edck"><input type="checkbox" id="edcammic" checked> Registra anche la mia voce (microfono scelto sopra)</label><div class="edrow"><button type="button" id="edcamrec" class="edsm" style="background:#c0392b;font-weight:700">📷 Registra la webcam</button></div><div id="edcammsg" style="color:#adadb8;font-size:12px;margin-top:4px">1) 📷 Prepara la webcam e sistemala sull&rsquo;anteprima. 2) 🔴 Registra con la mia faccia: la clip riparte dall&rsquo;inizio e registra faccia e voce. Alla fine (o con ⏹ Ferma) la webcam si spegne e l&rsquo;app prepara la clip finale.</div><div id="edcambox" hidden><div style="color:#adadb8;font-size:12px;margin:4px 0">Trascina il riquadro della webcam sull&rsquo;anteprima per spostarlo; tira l&rsquo;angolo giallo per ingrandirlo.</div><div class="edrow"><label>Forma <select id="edcamshape"><option value="round">Arrotondata</option><option value="rect">Rettangolo</option><option value="circle">Cerchio</option></select></label><span id="edcamoffw" style="display:flex;gap:10px;flex-wrap:wrap;flex-basis:100%"><label>↔ Destra/sinistra <input type="range" id="edcamoff" min="-100" max="100" value="0" style="width:100px"></label><label>↕ Su/giù <input type="range" id="edcamoffy" min="-100" max="100" value="0" style="width:100px"></label><label>🔍 Zoom <input type="range" id="edcamz" min="100" max="300" value="100" style="width:100px"></label><button type="button" id="edcamctr" class="edsm" style="background:#9147ff;font-weight:700">↺ Centra</button></span><label>Grandezza <input type="range" id="edcamsz" min="8" max="95" value="30" style="width:110px"></label><label class="edck"><input type="checkbox" id="edcambd" checked> Bordo</label><input type="color" id="edcambc" value="#ffffff" title="Colore del bordo"><label class="edck"><input type="checkbox" id="edcammir" checked> Specchio</label></div><div class="edrow"><label>Volume della mia voce <input type="range" id="edcamv" min="0" max="200" value="120"></label><button type="button" id="edcamdel" class="edsm">🗑 Togli la webcam</button></div></div></fieldset>' +
    '<fieldset><legend>💬 Sottotitoli automatici</legend><div id="edsubsrcrow" hidden class="edrow"><label>Sottotitoli da <select id="edsubsrc"><option value="voce">il mio commento</option><option value="clip">l&rsquo;audio della clip</option></select></label></div><button type="button" id="edsubgo" class="edsm" style="background:#9147ff;font-weight:700">💬 Crea sottotitoli dal parlato</button><div style="color:#adadb8;font-size:12px;margin-top:4px">I sottotitoli sono scritti nella lingua parlata nel video (non è una traduzione).</div><div id="edsubask" hidden style="background:#1f1f23;border:1px solid #f5c518;border-radius:8px;padding:8px;margin-top:6px"><b>Serve il riconoscimento vocale</b><div style="font-size:13px;margin:4px 0">Save That Second senza sottotitoli: meno di 1 MB · Save That Second con sottotitoli: circa 690 MB in più, scaricati una volta sola e salvati su questo computer.</div><div class="edrow"><button type="button" id="edsubyes" class="edsm" style="background:#1f6f3f">⬇️ Sì, scarica (690 MB)</button><button type="button" id="edsubno" class="edsm">No, grazie</button></div></div><div id="edsubmsg" style="color:#adadb8;font-size:12px;margin-top:4px"></div><div id="edsubinst" hidden class="edrow" style="font-size:12px;color:#2ecc71">✅ Riconoscimento vocale installato (circa 690 MB su questo computer)<button type="button" id="edsubdel" class="edsm">🗑 Rimuovi</button></div><div id="edsubbox" hidden><label class="edck"><input type="checkbox" id="edsubon" checked> Mostra i sottotitoli nel video</label><div style="color:#adadb8;font-size:12px">Puoi correggere ogni frase qui sotto.</div><div class="edrow" style="margin-top:4px"><label>🌍 Traduci in <select id="edtrlang"></select></label><button type="button" id="edtrgo" class="edsm" style="background:#1f6f9f">Traduci</button><button type="button" id="edtrback" class="edsm" hidden>↩ Lingua originale</button></div><div id="edtrmsg" style="color:#adadb8;font-size:12px"></div><div id="edsublist" style="max-height:150px;overflow:auto;margin-top:4px"></div></div></fieldset>' +
    '<fieldset><legend>Musica (facoltativa)</legend><div class="edrow"><label>🎵 I miei brani <select id="edlib"><option value="">— nessuno —</option></select></label><button type="button" id="edlibdel" class="edsm" hidden>🗑 Elimina</button></div><label>Oppure carica un brano dal computer</label><input type="file" id="edmus" accept="audio/*"><div id="edmcut" hidden style="margin-top:8px"><audio id="edfull" controls style="width:100%;height:36px"></audio><canvas id="edwave" width="900" height="110" style="width:100%;height:90px;background:#0e0e10;border-radius:8px;margin-top:6px;cursor:pointer;touch-action:none;display:block"></canvas><div class="edrow" style="justify-content:space-between"><span><b style="color:#2ecc71">▶ Inizio</b> <b id="edmstartl">0:00</b></span><span><b style="color:#ff5a4a">■ Fine</b> <b id="edmendl">0:00</b></span><span>Pezzo: <b id="edmlenl">0:00</b></span></div><div style="color:#adadb8;font-size:12px">Trascina la maniglia verde e la rossa sull&rsquo;onda. Clic sull&rsquo;onda: la musica parte da lì.</div><input type="range" id="edmstart" min="0" max="100" step="0.1" value="0" hidden><input type="range" id="edmend" min="0" max="100" step="0.1" value="100" hidden><div class="edrow"><button type="button" id="edmcutok" class="edsm" style="background:#9147ff;font-weight:700">✂ Conferma taglio</button><button type="button" id="edmcutundo" class="edsm" hidden>↩ Rifai il taglio</button></div><div id="edmcutmsg" style="color:#2ecc71;font-weight:700"></div><div class="edrow"><button type="button" id="edmlisten" class="edsm">▶ Ascolta il pezzo</button><button type="button" id="edmsave" class="edsm" style="background:#1f6f3f">💾 Salva il pezzo in «I miei brani»</button></div></div><div style="color:#adadb8;font-size:12px;margin-top:4px">Usa solo musica che hai il diritto di usare: le canzoni famose possono far bloccare la clip sui social.</div><div class="edrow"><label>Volume diretta <input type="range" id="edvc" min="0" max="100" value="100"></label><label>Volume musica <input type="range" id="edvm" min="0" max="100" value="60"></label></div><label class="edck"><input type="checkbox" id="edfade" checked> Musica che entra ed esce piano</label></fieldset>' +
    '</div></div><div class="edbtns"><button id="edplay">▶ Anteprima</button><button id="edmake">✅ Crea clip</button><button id="edsave" hidden style="background:#1f6f3f;color:#fff">💾 Salva</button><button id="edshare" hidden style="background:#9147ff;color:#fff">📤 Salva e condividi</button><button id="edundo" hidden>↩ Torna alla clip senza modifiche</button><button id="edclose">Chiudi</button></div></div>';
  document.body.appendChild(m);
  var $e = function (id) { return document.getElementById(id); };
  // la finestra si sposta trascinando il titolo
  (function () {
    var h = $e("edhead"), card = $e("edcard"), dx = 0, dy = 0, st = null;
    h.addEventListener("pointerdown", function (e) { st = { x: e.clientX - dx, y: e.clientY - dy }; h.setPointerCapture(e.pointerId); e.preventDefault(); });
    h.addEventListener("pointermove", function (e) { if (!st) return; dx = e.clientX - st.x; dy = e.clientY - st.y; card.style.transform = "translate(" + dx + "px," + dy + "px)"; });
    h.addEventListener("pointerup", function () { st = null; });
  })();

  // pannello emoji: clic = inserisce l'emoji nel testo (sono caratteri, non pesano niente)
  (function () {
    var E = {"😀": "😀😃😄😁😆😅🤣😂🙂😉😊😇🥰😍🤩😘😋😛😜🤪😝🤑🤗🤭🤫🤔🤐🤨😐😑😶😏😒🙄😬😮‍💨🤥😌😔😪🤤😴😷🤒🤕🤢🤮🥵🥶🥴😵😵‍💫🤯🤠🥳🥸😎🤓🧐😕😟🙁😮😯😲😳🥺🥹😦😧😨😰😥😢😭😱😖😣😞😓😩😫🥱😤😡😠🤬😈👿💀☠️💩🤡👹👺👻👽👾🤖", "👍": "👍👎👏🙌👐🤲🤝🙏✌️🤞🫰🤟🤘👌🤌🤏👈👉👆👇☝️✋🤚🖐️🖖👋🤙💪🦾✍️🫵🫶👊✊🤛🤜👀🧠🗣️", "⚽": "⚽🏀🏈⚾🥎🎾🏐🏉🥏🎱🏓🏸🏒🏑🥍🏏🥅⛳🏹🎣🥊🥋⛸️🎿🏂🏋️🤼🤸🏎️🏍️🚴🏆🥇🥈🥉🏅🎖️🏟️", "🎮": "🎮🕹️👾🎯🎲♟️🧩🃏🎰🖥️💻⌨️🖱️🎧🎤📸🎬📺📱💾🔫🗡️⚔️🛡️💣🧨🏹👑💎🪙", "❤️": "❤️🧡💛💚💙💜🖤🤍🤎💔❤️‍🔥💕💞💓💗💖💘💝💟❣️💯💢💥💫💦💨🕳️💬💭💤", "🔥": "🔥✨⭐🌟💫⚡☄️💥🎉🎊🎈🎁🏁🚩🔔📢📣🆕🆒🆙🆗🔝🔜✅❌❗❓‼️⁉️⚠️🚫⛔🔴🟢🔵🟡🟣⏪⏩▶️⏸️⏹️🔄➡️⬅️⬆️⬇️", "🐶": "🐶🐱🐭🐹🐰🦊🐻🐼🐨🐯🦁🐮🐷🐸🐵🙈🙉🙊🐔🐧🐦🦅🦉🐺🐗🐴🦄🐝🦋🐌🐢🐍🦖🐙🦈🐬🐳🐊", "🍕": "🍕🍔🍟🌭🥪🌮🌯🍝🍜🍣🍦🍩🍪🎂🍰🧁🍫🍿🍺🍻🥂🍷🥃☕🍵🥤🧃🍓🍉🍌🍎🌶️", "🌍": "🌍🌙☀️🌈☁️⛈️❄️🌊🌋🏔️🏖️🏙️🌃🌅🚀✈️🚗🏎️🚓🚑🚒⏰⌛📅💰💸🏠🎵🎶🎸🥁🎺🎹"};
    var tabs = $e("edemotabs"), grid = $e("edemogrid"), seg = (window.Intl && Intl.Segmenter) ? new Intl.Segmenter() : null;
    function split(str) { return seg ? Array.from(seg.segment(str), function (x) { return x.segment; }) : Array.from(str); }
    function show(k) {
      grid.innerHTML = ""; [].forEach.call(tabs.children, function (t) { t.style.background = t.dataset.k === k ? "#9147ff" : "#2f2f35"; });
      split(E[k]).forEach(function (em) { if (!em.trim()) return; var b = document.createElement("button"); b.type = "button"; b.textContent = em;
        b.style.cssText = "background:none;border:none;font-size:22px;cursor:pointer;padding:2px;line-height:1.2";
        b.onclick = function () { var t = $e("edtxt"), a = t.selectionStart == null ? t.value.length : t.selectionStart, z = t.selectionEnd == null ? a : t.selectionEnd;
          t.value = t.value.slice(0, a) + em + t.value.slice(z); t.focus(); t.selectionStart = t.selectionEnd = a + em.length; t.dispatchEvent(new Event("input")); };
        grid.appendChild(b); });
    }
    Object.keys(E).forEach(function (k, i) { var t = document.createElement("button"); t.type = "button"; t.textContent = k; t.dataset.k = k;
      t.style.cssText = "border:none;border-radius:6px;padding:3px 7px;font-size:18px;cursor:pointer;background:#2f2f35"; t.onclick = function () { show(k); }; tabs.appendChild(t); });
    $e("edemo").onclick = function () { var p = $e("edemopanel"); p.hidden = !p.hidden; if (!p.hidden && !grid.children.length) show(Object.keys(E)[0]); };
  })();
  var font = FONTS[0][0];
  FONTS.forEach(function (f, i) {
    var b = document.createElement("button");
    b.textContent = f[1]; b.style.fontFamily = '"' + f[0] + '"'; b.style.fontWeight = f[2] || 400; if (!i) b.className = "on";
    b.onclick = function () { font = f[0]; [].forEach.call($e("edfonts").children, function (x) { x.className = ""; }); b.className = "on"; drawStill(); };
    $e("edfonts").appendChild(b);
  });

  // pulsante nell'app, accanto a "Salva": compare quando c'è una clip registrata
  var eb = document.createElement("button");
  eb.id = "edbtn"; eb.className = "recb"; eb.hidden = true; eb.innerHTML = "✏️ Testo e musica <span style=\"background:#f5c518;color:#111;border-radius:4px;padding:0 5px;font-size:11px;font-weight:800;margin-left:4px\">PRO</span>";
  var sb = $e("savebtn");
  if (sb) {
    sb.parentNode.insertBefore(eb, sb.nextSibling);
    new MutationObserver(function () { eb.hidden = sb.hidden; }).observe(sb, { attributes: true, attributeFilter: ["hidden"] });
  }

  var vid = null, music = null, musicURL = null, playing = false, origBlob = null, raf = 0, rendering = false;
  var cv = $e("edcv"), ctx = cv.getContext("2d");

  var tpos = { x: 0.5, y: 0.85 }, tbox = null, drag = null; // posizione del testo (0-1), trascinabile col mouse
  function opts() {
    return { t: $e("edtxt").value, col: $e("edcol").value, size: +$e("edsize").value,
      out: $e("edout").checked, from: +$e("edfrom").value || 0, to: +$e("edto").value || 0,
      font: font, anim: $e("edanim").value, x: tpos.x, y: tpos.y };
  }
  // ---- più scritte nella stessa clip: ognuna con testo, stile, posizione, animazione e tempi suoi ----
  var texts = [null], cur = 0;
  function saveCur() { texts[cur] = opts(); }
  function loadCur() {
    var o = texts[cur] || { t: "", col: "#ffffff", size: 9, out: true, from: 0, to: 0, font: FONTS[0][0], anim: "", x: 0.5, y: 0.85 };
    $e("edtxt").value = o.t; $e("edcol").value = o.col; $e("edsize").value = o.size; $e("edout").checked = o.out;
    $e("edfrom").value = o.from; $e("edto").value = o.to; $e("edanim").value = o.anim; font = o.font; tpos = { x: o.x, y: o.y };
    [].forEach.call($e("edfonts").children, function (b, i) { b.className = FONTS[i] && FONTS[i][0] === font ? "on" : ""; });
  }
  function tabs() {
    var T = $e("edtxtabs"); T.innerHTML = "";
    texts.forEach(function (o, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "edsm";
      var lab = (o && o.t) ? o.t : ""; b.textContent = (i + 1) + ". " + (lab.length > 14 ? lab.slice(0, 14) + "…" : (lab || "—"));
      b.style.background = i === cur ? "#9147ff" : "#2f2f35";
      b.onclick = function () { saveCur(); cur = i; loadCur(); tabs(); drawStill(); };
      T.appendChild(b);
    });
    var add = document.createElement("button"); add.type = "button"; add.className = "edsm"; add.style.background = "#1f6f3f";
    add.textContent = "➕ Aggiungi un'altra scritta";
    add.onclick = function () { saveCur(); var p = texts[cur] || opts(); texts.push({ t: "", col: p.col, size: p.size, out: p.out, from: 0, to: 0, font: p.font, anim: p.anim, x: 0.5, y: 0.5 }); cur = texts.length - 1; loadCur(); tabs(); $e("edtxt").focus(); drawStill(); };
    T.appendChild(add);
    if (texts.length > 1) { var del = document.createElement("button"); del.type = "button"; del.className = "edsm"; del.textContent = "🗑 Togli questa";
      del.onclick = function () { texts.splice(cur, 1); cur = Math.max(0, cur - 1); loadCur(); tabs(); drawStill(); }; T.appendChild(del); }
  }
  function drawText(o, time, isCur) {
    if (!o || !o.t) return;
    var font = o.font, tpos = { x: o.x, y: o.y };
    if (time < o.from || (o.to > 0 && time > o.to)) return;
    var px = Math.round(cv.height * o.size / 100), an = o.anim || "", lt = time - o.from, txt = o.t;
    var y = cv.height * tpos.y, x = cv.width * tpos.x, sc = 1, al = 1, e = function (v) { return Math.min(1, Math.max(0, v)); };
    if (an === "pop") { var k = e(lt / 0.35); sc = k < 1 ? 0.3 + 0.7 * k + 0.3 * Math.sin(k * Math.PI) : 1; al = e(lt / 0.12); }
    else if (an === "fade") { al = e(lt / 0.6); if (o.to > 0) al = Math.min(al, e((o.to - time) / 0.6)); }
    else if (an === "type") { var seg = Array.from(txt); txt = seg.slice(0, Math.max(1, Math.floor(lt / 0.07) + 1)).join(""); }
    else if (an === "up") { var k2 = e(lt / 0.45); y += (1 - k2) * (1 - k2) * cv.height * 0.25; al = k2; }
    else if (an === "left") { var k3 = e(lt / 0.45), slideX = (1 - k3) * (1 - k3) * cv.width * 0.6; }
    else if (an === "bounce") { y -= Math.abs(Math.sin(lt * 5)) * px * 0.35 * Math.max(0, 1 - lt / 3); }
    else if (an === "shake") { x += (Math.random() - 0.5) * px * 0.18; y += (Math.random() - 0.5) * px * 0.18; }
    else if (an === "pulse") { sc = 1 + 0.08 * Math.sin(lt * 6); }
    // la scritta resta sempre dentro il video: si rimpicciolisce se non ci sta e non esce dai bordi
    var maxSc = an === "pop" ? 1.2 : an === "pulse" ? 1.08 : 1, mW = cv.width * 0.9 / maxSc;
    ctx.font = fw(font) + " " + px + 'px "' + font + '", "Segoe UI Emoji", sans-serif';
    var tw = ctx.measureText(o.t).width;
    if (tw > mW) { px = Math.max(10, Math.floor(px * mW / tw)); ctx.font = fw(font) + " " + px + 'px "' + font + '", "Segoe UI Emoji", sans-serif'; tw = ctx.measureText(o.t).width; }
    var mg = cv.width * 0.05, hw = tw * maxSc / 2, hh = px * 0.7 * maxSc;
    x = Math.min(cv.width - mg - hw, Math.max(mg + hw, x)); y = Math.min(cv.height - mg - hh, Math.max(mg + hh, y)); if (an === "left") x -= slideX;
    ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    if (isCur) tbox = { x0: cv.width * tpos.x - tw / 2 - px * 0.3, x1: cv.width * tpos.x + tw / 2 + px * 0.3, y0: cv.height * tpos.y - px * 0.7, y1: cv.height * tpos.y + px * 0.7 };
    if (an === "type") ctx.textAlign = "left";
    var dx = an === "type" ? -tw / 2 : 0;
    if (o.out) { ctx.lineJoin = "round"; ctx.lineWidth = Math.max(3, px / 7); ctx.strokeStyle = "#000"; ctx.strokeText(txt, dx, 0); }
    else { ctx.shadowColor = "rgba(0,0,0,.8)"; ctx.shadowBlur = px / 5; }
    ctx.fillStyle = o.col; ctx.fillText(txt, dx, 0); ctx.restore();
  }
  var subs = [];
  function drawSub(time) {
    if (!subs.length || !$e("edsubon").checked) return;
    var cur = null; for (var i = 0; i < subs.length; i++) if (time >= subs[i].start && time <= subs[i].end + 0.15) { cur = subs[i]; break; }
    if (!cur || !cur.text.trim()) return;
    var px = Math.round(cv.height * 0.055);
    ctx.font = fw(font) + " " + px + 'px "' + font + '", "Segoe UI Emoji", sans-serif';
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    var x = cv.width / 2, maxW = cv.width * 0.9, t = cur.text, lines = [t];
    // frase lunga: due righe; se ancora non ci sta, carattere più piccolo (sempre dentro i bordi)
    if (ctx.measureText(t).width > maxW) { var w = t.split(" "), best = null; for (var k = 1; k < w.length; k++) { var a = w.slice(0, k).join(" "), b = w.slice(k).join(" "), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!best || m < best.m) best = { m: m, l: [a, b] }; } if (best) lines = best.l; }
    var widest = function () { return Math.max.apply(null, lines.map(function (l) { return ctx.measureText(l).width; })); };
    while (widest() > maxW && px > 10) { px -= 2; ctx.font = ctx.font.replace(/\d+px/, px + "px"); }
    var lh = px * 1.2, y0 = cv.height * 0.9 - (lines.length - 1) * lh;
    ctx.lineJoin = "round"; ctx.lineWidth = Math.max(3, px / 6); ctx.strokeStyle = "#000"; ctx.fillStyle = $e("edcol").value || "#fff";
    lines.forEach(function (l, i) { ctx.strokeText(l, x, y0 + i * lh); ctx.fillText(l, x, y0 + i * lh); });
  }
  var FILT = { bw: "grayscale(1) contrast(1.1)", vintage: "sepia(.55) contrast(1.05) saturate(.85) brightness(1.02)", vivid: "saturate(1.6) contrast(1.08)",
    contrast: "contrast(1.35) saturate(1.1)", warm: "sepia(.25) saturate(1.25) hue-rotate(-12deg)", cold: "saturate(1.1) hue-rotate(18deg) brightness(1.03)",
    cinema: "contrast(1.15) saturate(.9)", dream: "brightness(1.08) saturate(1.2) blur(.6px)" };
  function frame() {
    if (!vid) return;
    var t = vid.currentTime, d = (isFinite(vid.duration) && vid.duration > 0) ? vid.duration : (isFinite(recDur) && recDur > 0 ? recDur : 1), W = cv.width, H = cv.height, f = $e("edfilt").value;
    ctx.save(); ctx.filter = FILT[f] || "none";
    if ($e("edzoom").checked) { var z = 1 + 0.15 * Math.min(1, t / d); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); }
    ctx.drawImage(vid, 0, 0, W, H); ctx.restore();
    if (f === "vintage" || f === "cinema" || f === "dream") { var g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.85); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, f === "dream" ? "rgba(255,255,255,.18)" : "rgba(0,0,0,.45)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    if (f === "cinema") { ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H * 0.11); ctx.fillRect(0, H * 0.89, W, H * 0.11); }
    if (typeof drawCam === "function") drawCam(t);
    saveCur(); texts.forEach(function (o, i) { drawText(o, t, i === cur); });
    drawSub(t);
    var ov = 0, col = "0,0,0";
    if ($e("edfin").checked && t < 0.8) ov = Math.max(ov, 1 - t / 0.8);
    if ($e("edfout").checked && d - t < 0.8) ov = Math.max(ov, 1 - (d - t) / 0.8);
    if (ov > 0) { ctx.fillStyle = "rgba(" + col + "," + ov + ")"; ctx.fillRect(0, 0, W, H); }
    if ($e("edflash").checked && t < 0.35) { ctx.fillStyle = "rgba(255,255,255," + (1 - t / 0.35) + ")"; ctx.fillRect(0, 0, W, H); }
  }
  function drawStill() { if (vid && !playing) { document.fonts.load(fw(font) + ' 40px "' + font + '"').then(frame); } }

  function loadVid(cb) {
    if (typeof recBlob === "undefined" || !recBlob) { $e("edmsg").textContent = "Prima registra una clip."; return; }
    if (vid) { vid.pause(); vid.src = ""; }
    vid = document.createElement("video"); vid.playsInline = true; vid.preload = "auto"; if (typeof camNewVid === "function" && camURL) camNewVid();
    vid.src = URL.createObjectURL(origBlob || recBlob);
    vid.onloadedmetadata = function () {
      cv.width = vid.videoWidth || 1280; cv.height = vid.videoHeight || 720;
      vid.currentTime = 0.05; vid.onseeked = function () { vid.onseeked = null; frame(); cb && cb(); };
    };
  }
  $e("edpos").addEventListener("change", function () { tpos = { x: 0.5, y: +this.value }; drawStill(); });
  function cvPt(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * cv.width, y: (e.clientY - r.top) / r.height * cv.height }; }
  function onText(p) { return tbox && p.x >= tbox.x0 && p.x <= tbox.x1 && p.y >= tbox.y0 && p.y <= tbox.y1; }
  cv.addEventListener("pointerdown", function (e) { var p = cvPt(e); if (!onText(p)) { tpos = { x: p.x / cv.width, y: p.y / cv.height }; if (!playing) frame(); } drag = { dx: p.x - tpos.x * cv.width, dy: p.y - tpos.y * cv.height }; cv.setPointerCapture(e.pointerId); cv.style.cursor = "grabbing"; e.preventDefault(); });
  cv.addEventListener("pointermove", function (e) {
    var p = cvPt(e);
    if (!drag) { cv.style.cursor = onText(p) ? "grab" : "crosshair"; return; }
    tpos = { x: Math.min(0.98, Math.max(0.02, (p.x - drag.dx) / cv.width)), y: Math.min(0.97, Math.max(0.03, (p.y - drag.dy) / cv.height)) };
    if (!playing) frame();
  });
  cv.addEventListener("pointerup", function () { drag = null; cv.style.cursor = "grab"; });
  cv.style.touchAction = "none";
  ["edtxt", "edcol", "edsize", "edpos", "edout", "edfrom", "edto", "edanim", "edfilt", "edzoom", "edflash", "edfin", "edfout"].forEach(function (id) { $e(id).addEventListener("input", drawStill); $e(id).addEventListener("change", drawStill); });
  // ---- musica: lettore intero, taglio inizio/fine, cartella "I miei brani" (salvata nel browser, IndexedDB) ----
  function mmss(x) { x = Math.floor(x); return Math.floor(x / 60) + ":" + String(x % 60).padStart(2, "0"); }
  var musicName = "";
  function useMusic(blob, name) {
    if (musicURL) URL.revokeObjectURL(musicURL);
    musicURL = URL.createObjectURL(blob); musicName = name; $e("edvc").value = 0;
    var fa = $e("edfull"); fa.src = musicURL;
    fa.onloadedmetadata = function () {
      var d = fa.duration || 1;
      ["edmstart", "edmend"].forEach(function (id) { $e(id).max = d; });
      $e("edmstart").value = 0; $e("edmend").value = d; labels(); $e("edmcut").hidden = false; peaks = null; wdraw();
      fetch(musicURL).then(function (r) { return r.arrayBuffer(); }).then(function (ab) { return new (window.AudioContext || window.webkitAudioContext)().decodeAudioData(ab); })
        .then(function (buf) { var W = wv.width, ch = buf.getChannelData(0), step = Math.max(1, Math.floor(ch.length / W)); peaks = [];
          for (var x = 0; x < W; x++) { var m = 0; for (var i = x * step, e = Math.min(ch.length, i + step); i < e; i += 8) { var v = Math.abs(ch[i]); if (v > m) m = v; } peaks.push(m); } wdraw(); }).catch(function () {});
    };
    $e("edmsg").textContent = "Musica: " + name + ". L'audio originale è spento (puoi rialzarlo con «Volume diretta»).";
  }
  function labels() {
    var a = +$e("edmstart").value, b = +$e("edmend").value;
    $e("edmstartl").textContent = mmss(a); $e("edmendl").textContent = mmss(b); $e("edmlenl").textContent = mmss(b - a); wdraw();
  }
  // onda del brano con maniglia verde (inizio) e rossa (fine)
  var wv = $e("edwave"), wc = wv.getContext("2d"), peaks = null, wdrag = null;
  function mdur() { return +$e("edmend").max || 1; }
  function wdraw() {
    var W = wv.width, H = wv.height, d = mdur(), a = +$e("edmstart").value / d * W, b = +$e("edmend").value / d * W;
    wc.clearRect(0, 0, W, H);
    for (var x = 0; x < W; x++) { var p = peaks ? peaks[x] || 0 : 0.15, h = Math.max(2, p * (H - 16)); wc.fillStyle = x >= a && x <= b ? "#bf94ff" : "#3a3a44"; wc.fillRect(x, (H - h) / 2, 1, h); }
    wc.fillStyle = "rgba(245,197,24,.12)"; wc.fillRect(a, 0, b - a, H);
    [[a, "#2ecc71"], [b, "#ff5a4a"]].forEach(function (k) { wc.fillStyle = k[1]; wc.fillRect(k[0] - 2, 0, 4, H); wc.beginPath(); wc.arc(k[0], 10, 9, 0, 7); wc.fill(); wc.beginPath(); wc.arc(k[0], H - 10, 9, 0, 7); wc.fill(); });
    var fa = $e("edfull"); if (fa.src) { var px = fa.currentTime / d * W; wc.fillStyle = "#fff"; wc.fillRect(px - 1, 0, 2, H); }
  }
  function wsec(e) { var r = wv.getBoundingClientRect(); return Math.max(0, Math.min(mdur(), (e.clientX - r.left) / r.width * mdur())); }
  wv.addEventListener("pointerdown", function (e) {
    var t = wsec(e), d = mdur(), tol = 14 / wv.getBoundingClientRect().width * d, a = +$e("edmstart").value, b = +$e("edmend").value;
    if (Math.abs(t - a) <= tol) wdrag = "a"; else if (Math.abs(t - b) <= tol) wdrag = "b";
    else { var fa = $e("edfull"); fa.currentTime = t; fa.play(); wdraw(); return; }
    wv.setPointerCapture(e.pointerId); e.preventDefault();
  });
  wv.addEventListener("pointermove", function (e) {
    var t = wsec(e), d = mdur(), tol = 14 / wv.getBoundingClientRect().width * d;
    if (!wdrag) { wv.style.cursor = (Math.abs(t - $e("edmstart").value) <= tol || Math.abs(t - $e("edmend").value) <= tol) ? "ew-resize" : "pointer"; return; }
    if (wdrag === "a") $e("edmstart").value = Math.min(t, +$e("edmend").value - 0.5); else $e("edmend").value = Math.max(t, +$e("edmstart").value + 0.5);
    labels();
  });
  wv.addEventListener("pointerup", function () { if (wdrag) { var fa = $e("edfull"); fa.currentTime = +(wdrag === "a" ? $e("edmstart").value : Math.max(0, $e("edmend").value - 3)); } wdrag = null; wdraw(); });
  (function tick() { var fa = $e("edfull"); if (fa && fa.src && !m.hidden) wdraw(); setTimeout(tick, 100); })();
  $e("edmstart").addEventListener("input", labels); $e("edmend").addEventListener("input", labels);
  
  
  $e("edmus").onchange = function () { var f = this.files[0]; if (f) { fullMusic = null; $e("edmcutundo").hidden = true; $e("edmcutmsg").textContent = ""; useMusic(f, f.name); $e("edlib").value = ""; $e("edlibdel").hidden = true; } };
  var lis = null;
  $e("edmlisten").onclick = function () {
    var b = this;
    if (lis) { lis.pause(); lis = null; b.textContent = "▶ Ascolta il pezzo"; return; }
    if (!musicURL) return; lis = new Audio(musicURL); var a0 = +$e("edmstart").value, a1 = +$e("edmend").value;
    lis.currentTime = a0; lis.volume = $e("edvm").value / 100; lis.play(); b.textContent = "⏹ Ferma";
    var me = lis; me.ontimeupdate = function () { if (me.currentTime >= a1) { me.pause(); if (lis === me) { lis = null; b.textContent = "▶ Ascolta il pezzo"; } } };
  };
  // cartella "I miei brani"
  var dbp = null;
  function db() { if (!dbp) dbp = new Promise(function (ok, ko) { var r = indexedDB.open("rewind_brani", 1); r.onupgradeneeded = function () { r.result.createObjectStore("brani", { keyPath: "id", autoIncrement: true }); }; r.onsuccess = function () { ok(r.result); }; r.onerror = ko; }); return dbp; }
  function tx(mode, fn) { return db().then(function (d) { return new Promise(function (ok, ko) { var t = d.transaction("brani", mode), st = t.objectStore("brani"), res = fn(st); t.oncomplete = function () { ok(res && res.result); }; t.onerror = ko; }); }); }
  function libLoad(sel) {
    return tx("readonly", function (st) { return st.getAll(); }).then(function (list) {
      var s = $e("edlib"); s.innerHTML = '<option value="">— nessuno —</option>';
      (list || []).forEach(function (b) { var o = document.createElement("option"); o.value = b.id; o.textContent = b.name; s.appendChild(o); });
      if (sel != null) s.value = sel; $e("edlibdel").hidden = !s.value;
    });
  }
  $e("edlib").onchange = function () {
    var id = +this.value; $e("edlibdel").hidden = !id; if (!id) return;
    tx("readonly", function (st) { return st.get(id); }).then(function (b) { if (b) useMusic(b.blob, b.name); });
  };
  $e("edlibdel").onclick = function () {
    var id = +$e("edlib").value; if (!id) return;
    tx("readwrite", function (st) { return st.delete(id); }).then(function () { libLoad(); $e("edmsg").textContent = "Brano eliminato da «I miei brani»."; });
  };
  function wav(buf, a, b) {
    var sr = buf.sampleRate, ch = Math.min(2, buf.numberOfChannels), i0 = Math.floor(a * sr), i1 = Math.min(buf.length, Math.floor(b * sr)), n = Math.max(0, i1 - i0);
    var out = new DataView(new ArrayBuffer(44 + n * ch * 2)), w = function (o, t) { for (var i = 0; i < t.length; i++) out.setUint8(o + i, t.charCodeAt(i)); };
    w(0, "RIFF"); out.setUint32(4, 36 + n * ch * 2, true); w(8, "WAVEfmt "); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, ch, true);
    out.setUint32(24, sr, true); out.setUint32(28, sr * ch * 2, true); out.setUint16(32, ch * 2, true); out.setUint16(34, 16, true); w(36, "data"); out.setUint32(40, n * ch * 2, true);
    var data = []; for (var c = 0; c < ch; c++) data.push(buf.getChannelData(c));
    for (var i = 0, p = 44; i < n; i++) for (c = 0; c < ch; c++, p += 2) { var v = Math.max(-1, Math.min(1, data[c][i0 + i])); out.setInt16(p, v < 0 ? v * 32768 : v * 32767, true); }
    return new Blob([out], { type: "audio/wav" });
  }
  $e("edmsave").onclick = function () {
    if (!musicURL) return; var a = +$e("edmstart").value, b = +$e("edmend").value, btn = this;
    btn.disabled = true; $e("edmsg").textContent = "Salvo il pezzo…";
    fetch(musicURL).then(function (r) { return r.arrayBuffer(); }).then(function (ab) { return new (window.AudioContext || window.webkitAudioContext)().decodeAudioData(ab); })
      .then(function (buf) {
        var blob = wav(buf, a, b), name = musicName.replace(/\.[^.]+$/, "").replace(/ \(\d+:\d\d–\d+:\d\d\)$/, "") + " (" + mmss(a) + "–" + mmss(b) + ")";
        return tx("readwrite", function (st) { return st.add({ name: name, blob: blob, at: Date.now() }); }).then(function (id) {
          return libLoad(id).then(function () { useMusic(blob, name); $e("edmsg").textContent = "✅ Pezzo salvato in «I miei brani»: " + name; });
        });
      }).catch(function () { $e("edmsg").textContent = "Non riesco a leggere questo brano: prova un MP3 o un WAV."; })
      .then(function () { btn.disabled = false; });
  };
  libLoad();
  tabs();
  $e("edtxt").addEventListener("input", function () { saveCur(); var b = $e("edtxtabs").children[cur]; if (b) { var l = this.value; b.textContent = (cur + 1) + ". " + (l.length > 14 ? l.slice(0, 14) + "…" : (l || "—")); } });
  // ---- sottotitoli automatici: Parakeet v3 (NVIDIA) nel browser, l'audio non esce dal computer ----
  var asr = null;
  function asrLoad() {
    if (asr) return asr;
    asr = (async function () {
      var ort = await import("https://esm.sh/onnxruntime-web@1.24.1");
      ort.env.wasm.wasmPaths = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.24.1/dist/";
      ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 2) : 1;
      var P = await import("https://esm.sh/parakeet.js@1.4.4");
      var seen = {}, prog = function (p) { if (!p || !p.total) return; seen[p.file] = [p.loaded, p.total]; var a = 0, b = 0; for (var k in seen) { a += seen[k][0]; b += seen[k][1]; } if (b > 5e6) $e("edsubmsg").textContent = "Scarico il riconoscimento vocale… " + Math.round(a / b * 100) + "% (" + Math.round(a / 1e6) + " / " + Math.round(b / 1e6) + " MB)"; };
      return P.fromHub("parakeet-tdt-0.6b-v3", { backend: "wasm", encoderQuant: "int8", decoderQuant: "int8", progress: prog });
    })();
    asr.catch(function () { asr = null; });
    return asr;
  }
  function segment(words) {
    var out = [], cur = null;
    words.forEach(function (w) {
      var t = (w.text || "").trim(); if (!t) return;
      if (!cur || cur.n >= 7 || w.start_time - cur.end > 0.8 || w.end_time - cur.start > 3.2) { cur = { start: w.start_time, end: w.end_time, text: t, n: 1 }; out.push(cur); }
      else { cur.text += " " + t; cur.end = w.end_time; cur.n++; }
      if (/[.!?…]$/.test(t)) cur = null;
    });
    // unisce i pezzi troppo corti (1-2 parole) alla frase prima, se ci stanno
    for (var i = out.length - 1; i > 0; i--) {
      var a = out[i - 1], b = out[i];
      if (b.n <= 2 && a.n + b.n <= 10 && b.start - a.end < 0.6 && b.end - a.start < 4.5) { a.text += " " + b.text; a.end = b.end; a.n += b.n; out.splice(i, 1); }
    }
    return out;
  }
  function subList() {
    var L = $e("edsublist"); L.innerHTML = "";
    subs.forEach(function (sb) {
      var row = document.createElement("div"); row.className = "edrow"; row.style.margin = "2px 0";
      var tm = document.createElement("b"); tm.textContent = mmss(sb.start); tm.style.minWidth = "36px";
      var inp = document.createElement("input"); inp.type = "text"; inp.value = sb.text; inp.style.flex = "1";
      inp.oninput = function () { sb.text = inp.value; drawStill(); };
      inp.onfocus = function () { if (vid && !playing) { vid.currentTime = sb.start + 0.05; vid.onseeked = function () { vid.onseeked = null; frame(); }; } };
      row.appendChild(tm); row.appendChild(inp); L.appendChild(row);
    });
  }
  // ---- traduzione dei sottotitoli con il traduttore integrato di Chrome (sul computer, gratis) ----
  function myLang() { var l = (window.RivediLang && RivediLang.get && RivediLang.get()) || (navigator.language || "en"); return String(l).slice(0, 2).toLowerCase(); }
  function lname(code, inLang) { try { return new Intl.DisplayNames([inLang || "it"], { type: "language" }).of(code); } catch (e) { return code; } }
  $e("edtrgo").onclick = async function () {
    var btn = this, M = $e("edtrmsg"), tgt = $e("edtrlang").value || myLang();
    if (!subs.length) return;
    if (origSubs) { subs = origSubs; origSubs = null; }
    if (typeof Translator === "undefined") { M.textContent = "La traduzione automatica funziona solo con Google Chrome aggiornato: su questo browser non è disponibile."; return; }
    btn.disabled = true;
    try {
      var all = subs.map(function (x) { return x.orig || x.text; }).join(" "), src = "en";
      if (typeof LanguageDetector !== "undefined") { var det = await LanguageDetector.create(); var r = await det.detect(all); if (r && r[0] && r[0].detectedLanguage && r[0].detectedLanguage !== "und") src = r[0].detectedLanguage.slice(0, 2); }
      if (src === tgt) { M.textContent = "I sottotitoli sono già in questa lingua."; btn.disabled = false; return; }
      var av = await Translator.availability({ sourceLanguage: src, targetLanguage: tgt });
      if (av === "unavailable") { M.textContent = "Chrome non sa tradurre da questa lingua alla tua."; btn.disabled = false; return; }
      M.textContent = "Preparo il traduttore di Chrome…";
      var tr = await Translator.create({ sourceLanguage: src, targetLanguage: tgt, monitor: function (m) { m.addEventListener("downloadprogress", function (e) { M.textContent = "Chrome scarica il traduttore… " + Math.round((e.loaded || 0) * 100) + "%"; }); } });
      // traduce frasi intere: le righe che non finiscono con . ! ? vengono unite alla successiva prima di tradurre
      subs.forEach(function (x) { if (x.orig != null) { x.text = x.orig; } });
      var merged = [];
      subs.forEach(function (x) { var last = merged[merged.length - 1]; if (last && !/[.!?…]$/.test(last.text.trim()) && x.start - last.end < 0.8) { last.text += " " + x.text; last.end = x.end; } else merged.push({ start: x.start, end: x.end, text: x.text }); });
      for (var i = 0; i < merged.length; i++) { merged[i].orig = merged[i].text; merged[i].text = await tr.translate(merged[i].orig); M.textContent = "Traduco… " + (i + 1) + " / " + merged.length; }
      origSubs = subs; subs = merged;
      subList(); drawStill(); $e("edtrback").hidden = false;
      M.textContent = "✅ Sottotitoli tradotti: " + lname(src, tgt) + " → " + lname(tgt, tgt) + ".";
    } catch (e) { console.error(e); M.textContent = "Non riesco a tradurre adesso: riprova."; }
    btn.disabled = false;
  };
  // lingue di arrivo: si sceglie (di base quella dell'app)
  var TL = ["it", "en", "es", "pt", "de", "fr", "tr", "pl", "nl", "ro", "ru", "uk", "el", "sv", "da", "no", "fi", "cs", "hu", "ar", "hi", "ja", "ko", "zh"];
  function fillTL() { var sel = $e("edtrlang"), keep = sel.value || myLang(), ui = myLang(); sel.innerHTML = ""; TL.forEach(function (c) { var o = document.createElement("option"); o.value = c; var n = lname(c, ui); o.textContent = n.charAt(0).toUpperCase() + n.slice(1); sel.appendChild(o); }); sel.value = TL.indexOf(keep) >= 0 ? keep : "en"; }
  fillTL();
  if (window.RivediLang && RivediLang.set) { var _set = RivediLang.set; RivediLang.set = function (l) { _set(l); try { $e("edtrlang").value = ""; fillTL(); } catch (e) {} }; }
  var origSubs = null;
  $e("edtrback").onclick = function () { if (origSubs) { subs = origSubs; origSubs = null; subs.forEach(function (x) { if (x.orig != null) { x.text = x.orig; delete x.orig; } }); } subList(); drawStill(); this.hidden = true; $e("edtrmsg").textContent = "Sei tornato alla lingua originale."; };
  $e("edsubon").onchange = drawStill;
  function sttOk(v) { try { if (v === undefined) return localStorage.getItem("rewind_stt_ok") === "1"; if (v) localStorage.setItem("rewind_stt_ok", "1"); else localStorage.removeItem("rewind_stt_ok"); } catch (e) { return false; } }
  function sttShow() { $e("edsubinst").hidden = !sttOk(); }
  $e("edsubyes").onclick = function () { $e("edsubask").hidden = true; sttOk(true); $e("edsubgo").click(); };
  $e("edsubno").onclick = function () { $e("edsubask").hidden = true; $e("edsubmsg").textContent = "Va bene: Save That Second resta leggero, senza sottotitoli automatici."; };
  $e("edsubdel").onclick = function () {
    asr = null; sttOk(false); try { indexedDB.deleteDatabase("parakeet-cache-db"); } catch (e) {}
    sttShow(); $e("edsubmsg").textContent = "Riconoscimento vocale rimosso: 690 MB liberati.";
  };
  sttShow();

  // 🎙️ commento a voce: si registra dal microfono scelto mentre la clip scorre dall'inizio
  var voiceBlob = null, voiceURL = null, voiceEnv = null, voiceFor = null, micRec = null, lastMade = null;
  // 📷 webcam: registrata mentre la clip scorre, poi messa in un riquadro spostabile e ingrandibile
  var camBlob = null, camURL = null, camVid = null, camLive = null, camRec = null, camFor = null, camHasAudio = false;
  var cbox = { x: 0.8, y: 0.78, w: 0.3 }, camR = null, camDrag = null;
  try { var cs = JSON.parse(localStorage.getItem("rewind_cambox") || "null"); if (cs && cs.w) cbox = cs; } catch (e) {}
  function camList() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
    navigator.mediaDevices.enumerateDevices().then(function (ds) {
      var s = $e("edcam"), cur = s.value, n = 0; s.innerHTML = '<option value="">Webcam predefinita</option>';
      ds.forEach(function (d) { if (d.kind !== "videoinput") return; n++; var o = document.createElement("option"); o.value = d.deviceId; o.textContent = d.label || ("Webcam " + n); s.appendChild(o); });
      if (cur) s.value = cur; try { var sv = localStorage.getItem("rewind_cam"); if (!cur && sv) s.value = sv; } catch (e) {}
      if (!s.value) s.value = "";
    });
  }
  camList(); if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) navigator.mediaDevices.addEventListener("devicechange", camList);
  $e("edcam").onchange = function () { try { localStorage.setItem("rewind_cam", this.value); } catch (e) {} };
  function camNewVid() { if (!camURL) { camVid = null; return; } camVid = document.createElement("video"); camVid.playsInline = true; camVid.preload = "auto"; camVid.muted = true; camVid.src = camURL; }
  function setCam(b, hasAudio) {
    camBlob = b; if (camURL) URL.revokeObjectURL(camURL); camURL = b ? URL.createObjectURL(b) : null; camHasAudio = !!hasAudio; camNewVid();
    $e("edcambox").hidden = !b; $e("edcamrec").textContent = "📷 Prepara la webcam";
    if (camVid) { camVid.onloadeddata = function () { if (!playing) frame(); }; }
  }
  function camSrc() { return camLive || camVid; }
  function camRect(W, H, src) {
    var ar = src && src.videoWidth ? src.videoWidth / src.videoHeight : 16 / 9, shp = $e("edcamshape").value;
    var w = Math.max(40, Math.min(W * 0.95, cbox.w * W)), h = shp === "circle" ? w : w / ar;
    if (h > H * 0.95) { h = H * 0.95; w = shp === "circle" ? h : h * ar; }
    var x = Math.min(W - w / 2, Math.max(w / 2, cbox.x * W)), y = Math.min(H - h / 2, Math.max(h / 2, cbox.y * H));
    return { x: x - w / 2, y: y - h / 2, w: w, h: h };
  }
  function drawCam(t) {
    var src = camSrc(); if (!src) { camR = null; return; }
    var W = cv.width, H = cv.height;
    if (!camLive && !playing && camVid && !camVid.seeking) { var cd = isFinite(camVid.duration) ? Math.max(0, camVid.duration - 0.05) : t, want = Math.min(t, cd); if (Math.abs(camVid.currentTime - want) > 0.25 && !camVid._stsTried) { camVid._stsTried = true; try { camVid.currentTime = want; camVid.onseeked = function () { camVid.onseeked = null; camVid._stsTried = false; if (!playing) frame(); }; } catch (e) {} } }
    var ready = src.readyState >= 2 && src.videoWidth;
    if (ready) { if (!window._stsCamBuf) window._stsCamBuf = document.createElement("canvas"); var bf = window._stsCamBuf; if (bf.width !== src.videoWidth) { bf.width = src.videoWidth; bf.height = src.videoHeight; } try { bf.getContext("2d").drawImage(src, 0, 0); } catch (e) {} }
    else if (window._stsCamBuf && window._stsCamBuf.width) src = window._stsCamBuf;
    else { camR = camRect(W, H, null); return; }
    var sw = src.videoWidth || src.width, sh = src.videoHeight || src.height;
    var r = camRect(W, H, { videoWidth: sw, videoHeight: sh }), shp = $e("edcamshape").value; camR = r;
    var tar = r.w / r.h, sar = sw / sh, sx = 0, sy = 0, cw = sw, ch = sh;
    if (sar > tar) { cw = sh * tar; sx = (sw - cw) / 2; } else { ch = sw / tar; sy = (sh - ch) / 2; }
    if (true) {   // inquadratura (destra/sinistra, su/giù, zoom) con tutte le forme
      var z = Math.max(1, +$e("edcamz").value / 100), ox = +$e("edcamoff").value / 100, oy = +$e("edcamoffy").value / 100; if ($e("edcammir").checked) ox = -ox;
      cw = cw / z; ch = ch / z;
      var ccx = sw / 2 + ox * sw / 2, ccy = sh / 2 + oy * sh / 2; sx = ccx - cw / 2; sy = ccy - ch / 2;
    }
    var dx = r.x, dy = r.y, dw = r.w, dh = r.h;
    if (sx < 0 || sy < 0 || sx + cw > sw || sy + ch > sh) {
      var ix = Math.max(0, sx), iy = Math.max(0, sy), ix2 = Math.min(sw, sx + cw), iy2 = Math.min(sh, sy + ch);
      dx = r.x + (ix - sx) / cw * r.w; dy = r.y + (iy - sy) / ch * r.h; dw = Math.max(0, (ix2 - ix) / cw * r.w); dh = Math.max(0, (iy2 - iy) / ch * r.h);
      sx = ix; sy = iy; cw = Math.max(1, ix2 - ix); ch = Math.max(1, iy2 - iy);
    }
    ctx.save(); ctx.beginPath();
    if (shp === "circle") ctx.ellipse(r.x + r.w / 2, r.y + r.h / 2, r.w / 2, r.h / 2, 0, 0, 7);
    else if (shp === "round" && ctx.roundRect) ctx.roundRect(r.x, r.y, r.w, r.h, Math.min(r.w, r.h) * 0.12);
    else ctx.rect(r.x, r.y, r.w, r.h);
    ctx.save(); ctx.clip();
    if ($e("edcammir").checked) { ctx.translate(r.x * 2 + r.w, 0); ctx.scale(-1, 1); }
    ctx.fillStyle = "#111"; ctx.fillRect(r.x, r.y, r.w, r.h); if (dw > 0 && dh > 0) ctx.drawImage(src, sx, sy, cw, ch, dx, dy, dw, dh); ctx.restore();
    if ($e("edcambd").checked) { ctx.lineWidth = Math.max(3, W / 300); ctx.strokeStyle = $e("edcambc").value; ctx.stroke(); }
    ctx.restore();
    if (!rendering) { var k = Math.max(14, W / 60); ctx.fillStyle = "#f5c518"; ctx.fillRect(r.x + r.w - k, r.y + r.h - k, k, k); ctx.strokeStyle = "#000"; ctx.lineWidth = 2; ctx.strokeRect(r.x + r.w - k, r.y + r.h - k, k, k); }
  }
  ["edcamshape", "edcambd", "edcambc", "edcammir"].forEach(function (id) { $e(id).addEventListener("input", function () { if (!playing) frame(); }); $e(id).addEventListener("change", function () { if (!playing) frame(); }); });
  [["edcamoff", "sts_camx"], ["edcamoffy", "sts_camy"], ["edcamz", "sts_camz"]].forEach(function (k) {
    try { var v = localStorage.getItem(k[1]); if (v != null) $e(k[0]).value = v; } catch (e) {}
    $e(k[0]).addEventListener("input", function () { try { localStorage.setItem(k[1], this.value); } catch (x) {} if (!playing) frame(); });
  });
  $e("edcamctr").onclick = function () { [["edcamoff", 0], ["edcamoffy", 0], ["edcamz", 100]].forEach(function (k) { var el = $e(k[0]); el.value = k[1]; el.dispatchEvent(new Event("input")); }); };
  function camOffShow() { $e("edcamoffw").style.display = "flex"; }
  camOffShow(); $e("edcamshape").addEventListener("change", camOffShow);
  function camSzSync() { try { $e("edcamsz").value = Math.round(cbox.w * 100); } catch (e) {} }
  camSzSync();
  $e("edcamsz").addEventListener("input", function () { cbox.w = Math.min(0.95, Math.max(0.08, this.value / 100)); try { localStorage.setItem("rewind_cambox", JSON.stringify(cbox)); } catch (x) {} if (!playing) frame(); });
  $e("edcamdel").onclick = function () { try { if (camStream) camOff(); } catch (e) {} setCam(null); camFor = null; $e("edcammsg").textContent = "Webcam tolta."; if (!playing) frame(); };
  // spostare / ingrandire il riquadro webcam sull'anteprima (prima del trascinamento del testo)
  cv.addEventListener("pointerdown", function (e) {
    if (!camR) return;
    var p = cvPt(e), r = camR, k = Math.max(14, cv.width / 60) * 1.6;
    if (p.x < r.x || p.x > r.x + r.w || p.y < r.y || p.y > r.y + r.h) return;
    camDrag = (p.x > r.x + r.w - k && p.y > r.y + r.h - k) ? { mode: "size", x0: p.x, w0: cbox.w } : { mode: "move", dx: p.x - (r.x + r.w / 2), dy: p.y - (r.y + r.h / 2) };
    cv.setPointerCapture(e.pointerId); e.preventDefault(); e.stopImmediatePropagation();
  }, true);
  cv.addEventListener("pointermove", function (e) {
    var p = cvPt(e);
    if (!camDrag) { if (camR && p.x >= camR.x && p.x <= camR.x + camR.w && p.y >= camR.y && p.y <= camR.y + camR.h) { var k = Math.max(14, cv.width / 60) * 1.6; cv.style.cursor = (p.x > camR.x + camR.w - k && p.y > camR.y + camR.h - k) ? "nwse-resize" : "move"; e.stopImmediatePropagation(); } return; }
    if (camDrag.mode === "move") { cbox.x = Math.min(1, Math.max(0, (p.x - camDrag.dx) / cv.width)); cbox.y = Math.min(1, Math.max(0, (p.y - camDrag.dy) / cv.height)); }
    else { cbox.w = Math.min(0.95, Math.max(0.08, camDrag.w0 + (p.x - camDrag.x0) / cv.width * 1.0)); camSzSync(); }
    if (!playing) frame(); e.stopImmediatePropagation();
  }, true);
  cv.addEventListener("pointerup", function (e) { if (!camDrag) return; camDrag = null; try { localStorage.setItem("rewind_cambox", JSON.stringify(cbox)); } catch (x) {} e.stopImmediatePropagation(); }, true);
  // webcam DAL VIVO: la accendi e la spegni quando vuoi; viene registrata solo mentre premi ✅ Crea clip
  var camStream = null, runAC = null, runDest = null, micNode = null, micGain = null;
  var micAn = null, micMax = 0, micWas = false;
  function micAttach() {
    if (!runAC || !camStream || !camStream.getAudioTracks().length || micNode) return;
    try {
      micGain = runAC.createGain(); micGain.gain.value = $e("edcamv").value / 100; micGain.connect(runDest);
      micNode = runAC.createMediaStreamSource(new MediaStream(camStream.getAudioTracks())); micNode.connect(micGain);
      micAn = runAC.createAnalyser(); micAn.fftSize = 1024; micNode.connect(micAn); micWas = true;
    } catch (e2) { micNode = null; try { $e("edcammsg").textContent = "⚠️ Non riesco a registrare il microfono (" + (e2 && e2.message || e2) + ")."; } catch (x) {} }
  }
  setInterval(function () { if (!micAn) return; try { var b = new Float32Array(micAn.fftSize); micAn.getFloatTimeDomainData(b); for (var i = 0; i < b.length; i++) micMax = Math.max(micMax, Math.abs(b[i])); } catch (e) {} }, 100);
  function micDetach() {
    try { if (micNode) micNode.disconnect(); if (micGain) micGain.disconnect(); } catch (e) {}
    if (micWas && rendering) { $e("edcammsg").textContent = micMax > 0.02 ? "✅ La tua voce è stata registrata nella clip." : "⚠️ Nella clip la tua voce non c'è: il microfono non ha mandato suono. Guarda la barretta 🎙 qui sopra mentre parli: se non si muove, scegli un altro microfono in «Il tuo commento a voce» e riaccendi la webcam."; }
    micNode = null; micGain = null; micAn = null; micMax = 0; micWas = false;
  }
  // barretta del microfono: si muove quando parli (solo per vedere che il microfono arriva)
  var meterAC = null, meterAn = null;
  function meterOn() {
    try {
      if (!camStream || !camStream.getAudioTracks().length) return;
      meterAC = new AudioContext(); meterAn = meterAC.createAnalyser(); meterAn.fftSize = 1024; meterAC.createMediaStreamSource(new MediaStream(camStream.getAudioTracks())).connect(meterAn);
      if (!$e("stsmeter")) { var d = document.createElement("div"); d.id = "stsmeter"; d.innerHTML = '🎙 <span style="display:inline-block;width:160px;height:10px;background:#333;border-radius:5px;vertical-align:middle;overflow:hidden"><span id="stsmeterb" style="display:block;height:100%;width:0;background:#2ecc71"></span></span> <span id="stsmetert" style="font-size:12px;color:#adadb8"></span>'; d.style.margin = "6px 0"; $e("edcammsg").after(d); }
      $e("stsmeter").style.display = "";
    } catch (e) {}
  }
  function meterOff() { try { if (meterAC) meterAC.close(); } catch (e) {} meterAC = null; meterAn = null; if ($e("stsmeter")) $e("stsmeter").style.display = "none"; }
  setInterval(function () { if (!meterAn) return; try { var b = new Float32Array(meterAn.fftSize); meterAn.getFloatTimeDomainData(b); var m = 0; for (var i = 0; i < b.length; i++) m = Math.max(m, Math.abs(b[i])); $e("stsmeterb").style.width = Math.min(100, m * 250) + "%"; $e("stsmetert").textContent = m > 0.02 ? "ti sento" : "parla per provare"; } catch (e) {} }, 100);
  function camOff(quiet) {
    if (camStream) camStream.getTracks().forEach(function (t) { t.stop(); });
    camStream = null; camLive = null; micDetach(); meterOff();
    $e("edcamrec").textContent = "📷 Prepara la webcam"; $e("edcambox").hidden = false;
    if (!quiet) $e("edcammsg").textContent = "Webcam spenta."; if (!playing) frame();
  }
  $e("edcambox").hidden = false;
  setInterval(function () { try { if (camLive && !playing && vid && !$e("edmodal").hidden) frame(); } catch (e) {} }, 66);
  // 1) 📷 Prepara la webcam: la accende sopra la clip SOLO per sistemarla (non registra)
  // webcam, voce e sottotitoli sono del Completo: chi ha il Pro paga solo la differenza (1,50 €), chi è in prova vede le 4 caselle
  function needFull(anchor) {
    if (typeof window.hasSubs === "function" && window.hasSubs()) return false;
    if (typeof isPro === "function" && isPro()) {
      var id = "edupg_" + (anchor && anchor.id || "x"), ub = $e(id);
      if (!ub) { ub = document.createElement("div"); ub.id = id; ub.style.cssText = "margin-top:8px;padding:10px;border:2px solid #9147ff;border-radius:10px;background:#1f1a2e;font-size:13px;line-height:1.4";
        var t1 = document.createElement("div"); t1.textContent = "📷 Webcam, 🎙 voce e 💬 sottotitoli automatici sono nel Completo.";
        var t2 = document.createElement("div"); t2.textContent = "Hai già il Pro: paghi solo la differenza, 1,50 €."; t2.style.fontWeight = "700";
        var bb = document.createElement("button"); bb.type = "button"; bb.textContent = "🏆 Passa al Completo · 1,50 €"; bb.style.cssText = "margin-top:8px;background:#9147ff;color:#fff;border:none;border-radius:8px;padding:9px 14px;font-weight:800;cursor:pointer"; bb.onclick = function () { window.open(GUMROAD_UPGRADE_URL, "_blank", "noopener"); };
        var t3 = document.createElement("div"); t3.textContent = "Dopo l'acquisto incolla il codice in ⭐ Passa a Pro → «Hai già un codice?»."; t3.style.cssText = "margin-top:6px;color:#adadb8;font-size:12px";
        ub.appendChild(t1); ub.appendChild(t2); ub.appendChild(bb); ub.appendChild(t3);
        if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(ub, anchor.nextSibling); }
      ub.hidden = false; return true; }
    var pm = document.getElementById("promodal"); if (pm) { pm.hidden = false; var ms = document.getElementById("promsg"); if (ms) ms.textContent = "📷 Webcam, 🎙 voce e 💬 sottotitoli sono nel Completo (4,50 €)."; }
    return true;
  }
  function camStart(cb) {
    if (needFull($e("edcammsg"))) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { $e("edcammsg").textContent = "Questo browser non permette di usare la webcam."; return; }
    var dev = $e("edcam").value, vc = { width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30 } };
    if (dev) vc.deviceId = { exact: dev };
    var withMic = $e("edcammic").checked, au = false;
    if (withMic) { au = { echoCancellation: true, noiseSuppression: true, autoGainControl: true }; var md = $e("edmic").value; if (md) au.deviceId = { exact: md }; }
    $e("edcammsg").textContent = "Chiedo il permesso di usare la webcam…";
    navigator.mediaDevices.getUserMedia({ video: vc, audio: au }).then(function (ms) {
      camList(); try { micList(); } catch (e) {}
      camStream = ms; camLive = document.createElement("video"); camLive.muted = true; camLive.playsInline = true; camLive.srcObject = ms; camLive.play().catch(function () {});
      $e("edcamrec").textContent = "📷 Spegni la webcam"; $e("edcambox").hidden = false; meterOn();
      $e("edcammsg").textContent = "📷 Webcam pronta: sistemala sull'anteprima (trascinala, tira l'angolo giallo, scegli forma e inquadratura). Poi premi 🔴 Registra con la mia faccia.";
      if (!vid) loadVid(function () { frame(); }); else if (!playing) frame();
      if (cb) cb();
    }).catch(function (e) {
      camLive = null; camStream = null;
      $e("edcammsg").textContent = e && (e.name === "NotAllowedError" || e.name === "SecurityError") ? "La webcam è bloccata: clicca sul lucchetto vicino all'indirizzo, consenti fotocamera e microfono e riprova." : "Non trovo la webcam: controlla che sia collegata (e non usata da un'altra scheda o programma) e riprova.";
    });
  }
  $e("edcamrec").textContent = "📷 Prepara la webcam";
  $e("edcamrec").onclick = function () { if (camRec) return; if (camStream) { camOff(); return; } if (playing) return; camStart(); };
  // 2) 🔴 Registra con la mia faccia: la clip riparte, registro faccia e voce DIRETTAMENTE (come il commento a voce)
  var goBtn = document.createElement("button"); goBtn.type = "button"; goBtn.id = "edcamgo"; goBtn.className = "edsm"; goBtn.textContent = "🔴 Registra con la mia faccia"; goBtn.style.cssText = "background:#c0392b;font-weight:700;font-size:15px;margin-left:8px";
  $e("edcamrec").after(goBtn);
  goBtn.onclick = function () {
    if (camRec) { if (camRec.state === "recording") camRec.stop(); return; }
    if (playing) return;
    if (!camStream) { camStart(function () { setTimeout(function () { goBtn.onclick(); }, 800); }); return; }
    var ms = camStream, withMic = ms.getAudioTracks().length > 0;
    loadVid(function () {
      var chunks = [], mt = ["video/webm;codecs=vp8,opus", "video/webm;codecs=vp8", "video/webm"].filter(function (x) { return MediaRecorder.isTypeSupported(x); })[0] || "";
      var mr = new MediaRecorder(ms, mt ? { mimeType: mt, videoBitsPerSecond: 4000000 } : {}); camRec = mr;
      mr.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
      mr.onstop = function () {
        playing = false; cancelAnimationFrame(raf); try { vid.pause(); } catch (e) {} vid.muted = false;
        camRec = null; goBtn.textContent = "🔴 Registra con la mia faccia"; $e("edplay").disabled = false; $e("edmake").disabled = false;
        camOff(true);
        var b = new Blob(chunks, { type: mr.mimeType || mt || "video/webm" });
        if (!b.size) { $e("edcammsg").textContent = "Non ho registrato niente: controlla la webcam e riprova."; frame(); return; }
        camFor = origBlob || recBlob; setCam(b, withMic);
        $e("edcammsg").textContent = "⏳ Preparo la clip finale con la tua faccia e la tua voce… (ci vuole quanto dura la clip)";
        // controllo nel file registrato se il microfono ha preso la voce
        if (withMic) b.arrayBuffer().then(function (ab) { var ac = new (window.AudioContext || window.webkitAudioContext)(); return ac.decodeAudioData(ab).then(function (a) { ac.close(); return a; }); }).then(function (a) { var d = a.getChannelData(0), m = 0; for (var k = 0; k < d.length; k++) m = Math.max(m, Math.abs(d[k])); window._stsVoicePeak = m; }).catch(function () { window._stsVoicePeak = -1; });
        setTimeout(function () { $e("edmake").click(); }, 600);
      };
      vid.onended = function () { if (mr.state === "recording") mr.stop(); };
      vid.muted = withMic && !$e("edvolisten").checked; vid.volume = Math.min(1, $e("edvc").value / 100); vid.currentTime = 0;
      playing = true; $e("edplay").disabled = true; $e("edmake").disabled = true;
      vid.play().then(function () {
        mr.start(250); goBtn.textContent = "⏹ Ferma";
        var loop = function () { if (!playing) return; frame(); $e("edcammsg").textContent = "🔴 Registro la tua faccia e la tua voce… " + Math.floor(vid.currentTime) + " / " + Math.floor(isFinite(vid.duration) && vid.duration > 0 ? vid.duration : (recDur || 0)) + " s"; raf = requestAnimationFrame(loop); }; loop();
      }).catch(function () { mr.stop(); });
    });
  };
  // ✅ Crea clip con la webcam accesa = registra faccia e voce sopra la clip e le TIENE (si rivedono in anteprima e restano in ogni clip)
  $e("edmake").addEventListener("click", function (e) { if (camStream && !camRec && !rendering && !playing) { e.stopImmediatePropagation(); e.preventDefault(); goBtn.onclick(); } }, true);
  function micList() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
    navigator.mediaDevices.enumerateDevices().then(function (ds) {
      var s = $e("edmic"), cur = s.value, n = 0; s.innerHTML = '<option value="">Microfono predefinito</option>';
      ds.forEach(function (d) { if (d.kind !== "audioinput" || d.deviceId === "default" || d.deviceId === "communications") return; n++;
        var o = document.createElement("option"); o.value = d.deviceId; o.textContent = d.label || ("Microfono " + n); s.appendChild(o); });
      if (cur) s.value = cur; try { var sv = localStorage.getItem("rewind_mic"); if (!cur && sv) s.value = sv; } catch (e) {}
      if (!s.value) s.value = "";
    });
  }
  micList(); if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) navigator.mediaDevices.addEventListener("devicechange", micList);
  $e("edmic").onchange = function () { try { localStorage.setItem("rewind_mic", this.value); } catch (e) {} };
  function setVoice(b) {
    voiceBlob = b; if (voiceURL) URL.revokeObjectURL(voiceURL); voiceURL = b ? URL.createObjectURL(b) : null; voiceEnv = null;
    $e("edvobox").hidden = !b; $e("edsubsrcrow").hidden = !b; $e("edvoplay").src = voiceURL || "";
    $e("edvorec").textContent = b ? "🔁 Rifai il commento" : "🎙️ Registra il commento";
    if (!b) return;
    $e("edsubsrc").value = "voce";
    b.arrayBuffer().then(function (ab) { var ac = new (window.AudioContext || window.webkitAudioContext)(); return ac.decodeAudioData(ab).then(function (a) { ac.close(); return a; }); }).then(function (a) {
      var d = a.getChannelData(0), step = Math.floor(a.sampleRate / 10), rms = [], mx = 0, i, j;
      for (i = 0; i + step <= d.length; i += step) { var q = 0; for (j = i; j < i + step; j++) q += d[j] * d[j]; q = Math.sqrt(q / step); rms.push(q); if (q > mx) mx = q; }
      var th = Math.max(0.01, mx * 0.12), segs = [];
      rms.forEach(function (v, k) { if (v < th) return; var t = k / 10, l = segs[segs.length - 1]; if (l && t - l.b < 0.8) l.b = t + 0.1; else segs.push({ a: t, b: t + 0.1 }); });
      voiceEnv = segs;
      $e("edvomsg").textContent = "✅ Commento registrato (" + Math.round(a.duration) + " s). Premi ▶ Anteprima per sentirlo con la clip, poi ✅ Crea clip.";
    }).catch(function () {});
  }
  $e("edvodel").onclick = function () { setVoice(null); voiceFor = null; $e("edvomsg").textContent = "Commento tolto."; };
  $e("edvorec").onclick = function () {
    if (needFull($e("edvomsg"))) return;
    var btn = this;
    if (micRec) { if (micRec.state === "recording") micRec.stop(); return; }
    if (playing) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { $e("edvomsg").textContent = "Questo browser non permette di usare il microfono."; return; }
    var dev = $e("edmic").value, au = { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
    if (dev) au.deviceId = { exact: dev };
    btn.disabled = true; $e("edvomsg").textContent = "Chiedo il permesso di usare il microfono…";
    navigator.mediaDevices.getUserMedia({ audio: au }).then(function (ms) {
      micList();
      loadVid(function () {
        var n = 3; $e("edvomsg").textContent = "Preparati… 3";
        var iv = setInterval(function () { n--; if (n > 0) { $e("edvomsg").textContent = "Preparati… " + n; return; } clearInterval(iv); go(); }, 1000);
        function go() {
          var chunks = [], mt = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].filter(function (x) { return MediaRecorder.isTypeSupported(x); })[0] || "";
          var mr = new MediaRecorder(ms, mt ? { mimeType: mt } : {}); micRec = mr;
          var lac = new (window.AudioContext || window.webkitAudioContext)(), an = lac.createAnalyser(); an.fftSize = 1024; lac.createMediaStreamSource(ms).connect(an); try { lac.resume(); } catch (e) {} var buf = new Float32Array(an.fftSize);
          mr.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
          mr.onstop = function () {
            playing = false; cancelAnimationFrame(raf); vid.pause(); vid.muted = false; ms.getTracks().forEach(function (t) { t.stop(); }); try { lac.close(); } catch (e) {}
            micRec = null; btn.disabled = false; $e("edvolvlw").hidden = true; $e("edplay").disabled = false; $e("edmake").disabled = false;
            var b = new Blob(chunks, { type: mr.mimeType || mt || "audio/webm" });
            if (!b.size) { $e("edvomsg").textContent = "Non ho registrato niente: controlla il microfono e riprova."; return; }
            voiceFor = origBlob || recBlob; setVoice(b); $e("edvomsg").textContent = "✅ Commento registrato. Premi ▶ Anteprima per sentirlo con la clip, poi ✅ Crea clip.";
          };
          vid.onended = function () { if (mr.state === "recording") mr.stop(); };
          vid.muted = !$e("edvolisten").checked; vid.volume = Math.min(1, $e("edvc").value / 100); vid.currentTime = 0;
          playing = true; $e("edplay").disabled = true; $e("edmake").disabled = true; $e("edvolvlw").hidden = false;
          vid.play().then(function () {
            mr.start(250); btn.disabled = false; btn.textContent = "⏹ Ferma il commento";
            var loop = function () {
              frame(); an.getFloatTimeDomainData(buf); var p = 0; for (var i = 0; i < buf.length; i++) { var v = Math.abs(buf[i]); if (v > p) p = v; }
              $e("edvolvl").style.width = Math.min(100, Math.round(p * 140)) + "%"; $e("edvolvl").style.background = p > 0.7 ? "#ff5a4a" : "#2ecc71";
              $e("edvomsg").textContent = "🔴 Registro la tua voce… " + Math.floor(vid.currentTime) + " / " + Math.floor(isFinite(vid.duration) && vid.duration > 0 ? vid.duration : (recDur || 0)) + " s";
              raf = requestAnimationFrame(loop);
            }; loop();
          }).catch(function () { mr.onstop(); });
        }
      });
    }).catch(function (e) {
      btn.disabled = false;
      $e("edvomsg").textContent = e && (e.name === "NotAllowedError" || e.name === "SecurityError") ? "Il microfono è bloccato: clicca sul lucchetto vicino all'indirizzo, consenti il microfono e riprova." : "Non trovo il microfono: controlla che sia collegato e riprova.";
    });
  };
  $e("edsubgo").onclick = function () {
    var btn = this; if (typeof recBlob === "undefined" || !recBlob) return;
    // i sottotitoli sono solo nella versione Pro + Sottotitoli (5 €) o con l'aggiunta (1,50 €)
    if (needFull($e("edsubmsg"))) return;
    if (!sttOk()) { $e("edsubask").hidden = false; $e("edsubmsg").textContent = ""; return; }
    btn.disabled = true; $e("edsubmsg").textContent = "Preparo il riconoscimento vocale… (la prima volta può volerci qualche minuto)";
    var src = (voiceBlob && $e("edsubsrc").value === "voce") ? voiceBlob : (origBlob || recBlob);
    asrLoad().then(function (model) {
      $e("edsubmsg").textContent = "Ascolto la clip…";
      return src.arrayBuffer().then(function (ab) {
        var ac = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
        return ac.decodeAudioData(ab).then(function (a) {
          ac.close(); var n = a.length, pcm = new Float32Array(n);
          for (var c = 0; c < a.numberOfChannels; c++) { var d = a.getChannelData(c); for (var i = 0; i < n; i++) pcm[i] += d[i] / a.numberOfChannels; }
          // rinforzo delle voci: alza le voci deboli e quelle in sottofondo, toglie i rimbombi bassi
          var oc = new OfflineAudioContext(1, pcm.length, 16000), bf = oc.createBuffer(1, pcm.length, 16000); bf.copyToChannel(pcm, 0);
          var sr = oc.createBufferSource(); sr.buffer = bf;
          var hp = oc.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 90;
          var pk = oc.createBiquadFilter(); pk.type = "peaking"; pk.frequency.value = 2500; pk.Q.value = 0.8; pk.gain.value = 4;
          var cp = oc.createDynamicsCompressor(); cp.threshold.value = -42; cp.knee.value = 18; cp.ratio.value = 10; cp.attack.value = 0.004; cp.release.value = 0.25;
          var gn = oc.createGain(); gn.gain.value = 3;
          sr.connect(hp); hp.connect(pk); pk.connect(cp); cp.connect(gn); gn.connect(oc.destination); sr.start();
          return oc.startRendering().then(function (rb) {
            var r = rb.getChannelData(0), mx = 0; for (var i = 0; i < r.length; i++) { var v = Math.abs(r[i]); if (v > mx) mx = v; }
            var k = mx > 0 ? 0.95 / mx : 1; for (i = 0; i < r.length; i++) r[i] *= k;
            return model.transcribe(r, 16000, { returnTimestamps: true });
          });
        });
      });
    }).then(function (r) {
      subs = segment((r && r.words) || []);
      if (!subs.length) { $e("edsubmsg").textContent = "In questa clip non ho sentito parole."; return; }
      origSubs = null; sttShow(); $e("edtrback").hidden = true; $e("edtrmsg").textContent = ""; $e("edsubbox").hidden = false; subList(); drawStill();
      $e("edsubmsg").textContent = "✅ Sottotitoli pronti: " + subs.length + " frasi.";
    }).catch(function (e) { console.error(e); $e("edsubmsg").textContent = "Non riesco a creare i sottotitoli: controlla la connessione e riprova."; })
      .then(function () { btn.disabled = false; });
  };
  // ✂ Conferma taglio: il brano diventa solo il pezzo tra verde e rossa
  var fullMusic = null, cutDone = null;
  $e("edmcutok").onclick = function () {
    if (!musicURL) return; var a = +$e("edmstart").value, b = +$e("edmend").value, btn = this, name = musicName;
    btn.disabled = true; $e("edmcutmsg").textContent = "Taglio in corso…";
    fetch(musicURL).then(function (r) { return r.blob(); }).then(function (orig) {
      return orig.arrayBuffer().then(function (ab) { return new (window.AudioContext || window.webkitAudioContext)().decodeAudioData(ab); }).then(function (buf) {
        if (!fullMusic) fullMusic = { blob: orig, name: name };
        var cut = wav(buf, a, b), nm = fullMusic.name.replace(/\.[^.]+$/, "") + " (" + mmss(a) + "–" + mmss(b) + ")";
        useMusic(cut, nm); $e("edmcutundo").hidden = false;
        $e("edmcutmsg").textContent = "✅ Taglio confermato: " + mmss(a) + " – " + mmss(b) + " (" + Math.round(b - a) + " secondi). Salvo in «I miei brani» e lo metto nel video…";
        // salva il pezzo tagliato nella cartella "I miei brani" e lo inserisce subito nel video
        return tx("readwrite", function (st) { return st.add({ name: nm, blob: cut, at: Date.now() }); }).then(function (id) { return libLoad(id); }).then(function () {
          cutDone = mmss(a) + " – " + mmss(b);
          $e("edmcutmsg").textContent = "✅ Taglio " + cutDone + " salvato in «I miei brani». Creo il video con la musica…";
          setTimeout(function () { $e("edmake").click(); }, 600);
        });
      });
    }).catch(function () { $e("edmcutmsg").textContent = "Non riesco a tagliare questo brano: prova un MP3 o un WAV."; }).then(function () { btn.disabled = false; });
  };
  $e("edmcutundo").onclick = function () {
    if (!fullMusic) return; useMusic(fullMusic.blob, fullMusic.name); fullMusic = null; this.hidden = true; $e("edmcutmsg").textContent = "Sei tornato al brano intero.";
  };
  // mentre registri faccia o voce, la barra "Diretta" cambia subito il volume della clip che senti
  $e("edvc").addEventListener("input", function () { try { if (vid && !rendering && (camRec || micRec)) vid.volume = Math.min(1, this.value / 100); } catch (e) {} });
  // riproduce la clip con testo e musica; se rec=true registra il risultato
  function run(recording) {
    return new Promise(function (done) {
      if (!vid) return done(null);
      var ac = new (window.AudioContext || window.webkitAudioContext)(), dest = ac.createMediaStreamDestination();
      var vSrc = ac.createMediaElementSource(vid), gC = ac.createGain(); gC.gain.value = $e("edvc").value / 100;
      // gC = barra "Diretta" (sempre libera); gD = abbassamento automatico quando parli (separato, così non blocca la barra)
      var gD = ac.createGain(); gD.gain.value = 1;
      vSrc.connect(gC); gC.connect(gD); gD.connect(dest); gD.connect(ac.destination);
      // durata sicura: i video registrati dal browser a volte dicono "infinito" e bloccavano la creazione della clip
      var mEl = null, gM = null, dur = (isFinite(vid.duration) && vid.duration > 0) ? vid.duration : ((typeof recDur === "number" && isFinite(recDur) && recDur > 0) ? recDur : 30);
      if (musicURL) {
        mEl = new Audio(musicURL); var mStart = +$e("edmstart").value || 0, mEnd = +$e("edmend").value || 1e9; mEl.currentTime = mStart; var back = function () { mEl.currentTime = mStart; mEl.play(); }; mEl.addEventListener("ended", back); mEl.addEventListener("timeupdate", function () { if (mEl.currentTime >= mEnd) back(); });
        var mSrc = ac.createMediaElementSource(mEl); gM = ac.createGain();
        var vol = $e("edvm").value / 100, fade = $e("edfade").checked, t0 = ac.currentTime;
        if (fade) { gM.gain.setValueAtTime(0, t0); gM.gain.linearRampToValueAtTime(vol, t0 + 1.5); gM.gain.setValueAtTime(vol, t0 + Math.max(1.5, dur - 1.5)); gM.gain.linearRampToValueAtTime(0, t0 + dur); }
        else gM.gain.value = vol;
        mSrc.connect(gM); gM.connect(dest); gM.connect(ac.destination);
      }
      var vEl = null;
      if (voiceURL) { vEl = new Audio(voiceURL); var vS = ac.createMediaElementSource(vEl), gV = ac.createGain(); gV.gain.value = $e("edvv").value / 100; vS.connect(gV); gV.connect(dest); gV.connect(ac.destination); }
      var cEl = (typeof camVid !== "undefined") ? camVid : null;
      if (cEl && camHasAudio) { cEl.muted = false; var cS = ac.createMediaElementSource(cEl), gK = ac.createGain(); gK.gain.value = $e("edcamv").value / 100; cS.connect(gK); gK.connect(dest); gK.connect(ac.destination); }
      // i volumi cambiano subito mentre il video va (non solo alla prossima anteprima)
      var liveVol = function () { try { gC.gain.value = $e("edvc").value / 100; if (gV) gV.gain.value = $e("edvv").value / 100; if (gK) gK.gain.value = $e("edcamv").value / 100; if (micGain) micGain.gain.value = $e("edcamv").value / 100; if (gM) { gM.gain.cancelScheduledValues(ac.currentTime); gM.gain.setValueAtTime($e("edvm").value / 100, ac.currentTime); } } catch (e) {} };
      runAC = ac; runDest = dest; micAttach();
      ["edvc", "edvm", "edvv", "edcamv"].forEach(function (id) { $e(id).addEventListener("input", liveVol); });
      var unVol = function () { ["edvc", "edvm", "edvv", "edcamv"].forEach(function (id) { $e(id).removeEventListener("input", liveVol); }); };
      rendering = !!recording;
      var mr = null, chunks = [], mime = (typeof recMime !== "undefined" && recMime) || (MediaRecorder.isTypeSupported("video/mp4;codecs=avc1") ? "video/mp4;codecs=avc1" : "video/webm");
      if (recording) {
        var st = cv.captureStream(30); dest.stream.getAudioTracks().forEach(function (t) { st.addTrack(t); });
        mr = new MediaRecorder(st, { mimeType: mime, videoBitsPerSecond: 8000000 });
        mr.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
        mr.start(500);
      }
      playing = true; vid.currentTime = 0;
      var stop = function () {
        var wasRec = rendering; micDetach(); playing = false; rendering = false; unVol(); runAC = null; runDest = null; cancelAnimationFrame(raf); if (wasRec && camStream) camOff(true); vid.pause(); if (window.stsSuoniStop) try { window.stsSuoniStop(); } catch (e) {} if (mEl) mEl.pause(); if (vEl) vEl.pause(); if (cEl) cEl.pause();
        var finish = function () { ac.close(); done(recording ? new Blob(chunks, { type: mime }) : null); };
        if (mr && mr.state !== "inactive") { mr.onstop = finish; mr.stop(); } else finish();
      };
      vid.onended = stop; run.stop = stop;
      var loop = function () { frame(); if (recording) $e("edmsg").textContent = "Creo la clip… " + Math.floor(vid.currentTime) + " / " + Math.floor(dur) + " s"; raf = requestAnimationFrame(loop); };
      vid.play().then(function () {
        if (window.stsSuoniStart) try { window.stsSuoniStart(ac, dest); } catch (e) {}
        if (mEl) mEl.play();
        if (cEl) { cEl.currentTime = 0; cEl.play().catch(function () {}); }
        if (vEl) { vEl.currentTime = 0; vEl.play();
          if ($e("edduck").checked && voiceEnv && voiceEnv.length) { var t0 = ac.currentTime, base = 1, low = 0.3; gD.gain.setValueAtTime(base, t0);
            voiceEnv.forEach(function (sg) { gD.gain.setValueAtTime(base, t0 + Math.max(0, sg.a - 0.25)); gD.gain.linearRampToValueAtTime(low, t0 + sg.a); gD.gain.setValueAtTime(low, t0 + sg.b); gD.gain.linearRampToValueAtTime(base, t0 + sg.b + 0.4); }); } }
        loop(); });
    });
  }

  eb.onclick = function () { if (recBlob !== lastMade) origBlob = null; if (camBlob && camFor !== (origBlob || recBlob)) { setCam(null); camFor = null; $e("edcammsg").textContent = "La clip è nuova: registra di nuovo la webcam."; } if (voiceBlob && voiceFor !== (origBlob || recBlob)) { setVoice(null); voiceFor = null; $e("edvomsg").textContent = "La clip è nuova: registra il commento."; } subs = []; $e("edsubbox").hidden = true; if (typeof isPro === "function" && !isPro()) { var pm = document.getElementById("promodal"); if (pm) { pm.hidden = false; var ms = document.getElementById("promsg"); if (ms) ms.textContent = "✏️ Testo e musica è una funzione di Save That Second Pro."; } return; } m.hidden = false; $e("edsave").hidden = true; $e("edshare").hidden = true; $e("edmsg").textContent = "Carico la clip…"; loadVid(function () { $e("edmsg").textContent = "Scrivi il testo, scegli lo stile e premi ▶ Anteprima."; }); };
  $e("edclose").onclick = function () { try { if (camStream) camOff(); } catch (e) {} if (micRec && micRec.state === "recording") micRec.stop(); if (camRec && camRec.state === "recording") camRec.stop(); if (playing && run.stop) run.stop(); m.hidden = true; };
  $e("edplay").onclick = function () {
    if (playing) { run.stop && run.stop(); $e("edplay").textContent = "▶ Anteprima"; return; }
    $e("edplay").textContent = "⏹ Ferma"; loadVid(function () { run(false).then(function () { $e("edplay").textContent = "▶ Anteprima"; }); });
  };
  $e("edmake").onclick = function () {
    if (playing) return;
    if (!texts.some(function (o) { return o && o.t; }) && !$e("edtxt").value && !musicURL && !voiceURL && !camURL && !camLive && !subs.length && !$e("edfilt").value && !$e("edzoom").checked && !$e("edflash").checked && !$e("edfin").checked && !$e("edfout").checked && !(window.stsSuoniN && window.stsSuoniN())) { $e("edsave").hidden = false; $e("edshare").hidden = false; $e("edmsg").textContent = "Non hai aggiunto niente: puoi salvare o condividere la clip così com'è."; return; }
    $e("edmake").disabled = true; $e("edplay").disabled = true;
    loadVid(function () {
      run(true).then(function (b) {
        $e("edmake").disabled = false; $e("edplay").disabled = false;
        if (!b || !b.size) { $e("edmsg").textContent = "Qualcosa non ha funzionato: riprova."; return; }
        if (!origBlob) origBlob = recBlob;
        recBlob = b; lastMade = b; try { shareReady = false; } catch (e) {}
        var pv = $e("recprev"); pv.src = URL.createObjectURL(b);
        try { if (isFinite(vid.duration) && vid.duration > 0) recDur = vid.duration; trimReset(); } catch (e) {}
        $e("edundo").hidden = false; $e("edsave").hidden = false; $e("edshare").hidden = false;
        $e("edmsg").textContent = "✅ Video pronto con testo e musica: premi 💾 Salva oppure 📤 Salva e condividi."; if (cutDone) { $e("edmcutmsg").textContent = "✅ Taglio " + cutDone + " salvato in «I miei brani». Video creato con la musica ✅"; cutDone = null; }
        try { recMsg("Clip con testo e musica pronta (" + (b.size / 1048576).toFixed(1).replace(".", ",") + " MB). Premi 💾 Salva."); } catch (e) {}
      });
    });
  };
  // salva / condividi direttamente da qui (usa i pulsanti già presenti nell'app)
  // salva / condividi: l'esito si vede qui nell'editor (prima finiva dietro, dove non si vedeva)
  function edEsito(ok) {
    var t = (document.getElementById("rectime") || {}).textContent || "";
    var m = $e("edmsg"); m.textContent = ok ? "✅ " + t : t; m.style.cssText = "font-size:16px;font-weight:700;color:" + (ok ? "#2ecc71" : "#f5c518") + ";margin:6px 0";
  }
  $e("edsave").onclick = async function () { var btn = this; btn.disabled = true; $e("edmsg").textContent = "💾 Scegli dove salvare la clip…"; try { var ok = await saveRec(); edEsito(ok); } catch (e) { $e("edmsg").textContent = "Non sono riuscito a salvare: riprova."; } btn.disabled = false; };
  $e("edshare").onclick = async function () { var b = document.getElementById("sharebtn"); if (b) b.click(); setTimeout(function () { edEsito(true); }, 1500); };
  $e("edundo").onclick = function () {
    if (!origBlob) return;
    recBlob = origBlob; origBlob = null; try { shareReady = false; } catch (e) {}
    $e("recprev").src = URL.createObjectURL(recBlob); $e("edundo").hidden = true;
    $e("edmsg").textContent = "Sei tornato alla clip senza modifiche."; loadVid();
  };
})();
