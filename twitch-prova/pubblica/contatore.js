// Contatore privato delle aperture di Save That Second (GoatCounter, senza cookie).
// Usa lo stesso account di Sliding Doors (slidingdoors.goatcounter.com) con voci separate "sts-…".
// Conta ogni apertura dell'app e, una volta sola per computer, il "nuovo utente".
// Sul computer di casa (localhost, copia Desktop) non conta niente.
(function () {
  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === "file:") return;
  window.goatcounter = window.goatcounter || {};
  window.goatcounter.no_onload = true;
  var s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://slidingdoors.goatcounter.com/count");
  s.onload = function () {
    try {
      var da = (location.search.match(/[?&]da=([a-z0-9-]+)/i) || [])[1];
      window.goatcounter.count({ path: "/sts-apertura" + (da ? "-" + da : ""), title: "Save That Second: apertura dell'app" });
      if (!localStorage.getItem("sts_utente")) {
        window.goatcounter.count({ path: "sts-nuovo-utente", title: "Save That Second: nuovo utente", event: true });
        localStorage.setItem("sts_utente", String(Date.now()));
      }
    } catch (e) {}
  };
  document.head.appendChild(s);
})();
