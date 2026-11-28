/* App-shell layer: PWA registration + Capacitor (Android) integration.
 * Loaded last on every page. */
(function () {
  "use strict";

  var cap = window.Capacitor;
  var isNative = !!(cap && typeof cap.isNativePlatform === "function" && cap.isNativePlatform());
  var plugins = (cap && cap.Plugins) || {};

  document.documentElement.classList.add(isNative ? "is-app" : "is-web");

  // Dealer / staff login links appear only once the portal is connected to Supabase
  var portalCfg = window.NC_CONFIG || {};
  var portalReady = !!portalCfg.SUPABASE_URL && !/YOUR-PROJECT-REF/.test(portalCfg.SUPABASE_URL);
  function hidePortalLinks() {
    if (portalReady) return;
    document.querySelectorAll("[data-portal]").forEach(function (el) { el.hidden = true; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hidePortalLinks);
  else hidePortalLinks();

  /* ---------- Browser / PWA: register the service worker ---------- */
  if (!isNative && "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  /* ---------- Offline gate: the app only works with internet ---------- */
  (function offlineGate() {
    // Several independent endpoints, so one blocked/slow host doesn't lock users out
    var PROBES = [
      "https://www.gstatic.com/generate_204",
      "https://clients3.google.com/generate_204",
      "https://www.cloudflare.com/cdn-cgi/trace"
    ];
    var wasOffline = false;
    var checking = false;
    var screen = null;

    function build() {
      screen = document.createElement("div");
      screen.id = "offline-screen";
      screen.setAttribute("role", "alert");
      screen.hidden = true;
      screen.innerHTML =
        '<div class="offline-card">' +
        '<img src="Assests/logo-trim.png" alt="Namma Concrete" class="offline-logo">' +
        '<div class="tile"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M2 8.8a15 15 0 0 1 20 0"/><path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><path d="M12 19.5h.01"/><path d="M3 3l18 18"/></svg></div>' +
        '<h2>No internet connection</h2>' +
        '<p>Please connect to the internet and try again.</p>' +
        '<h2 class="offline-kn" lang="kn" style="margin-top:10px">ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವಿಲ್ಲ</h2>' +
        '<p class="offline-kn" lang="kn">ದಯವಿಟ್ಟು ಇಂಟರ್ನೆಟ್‌ಗೆ ಸಂಪರ್ಕಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.</p>' +
        '<button type="button" id="offline-retry" class="btn btn-primary">Retry / ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ</button>' +
        '</div>';
      document.body.appendChild(screen);
      document.getElementById("offline-retry").addEventListener("click", check);
    }

    function probeOne(url) {
      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 5000);
      return fetch(url + "?t=" + Date.now(), { mode: "no-cors", cache: "no-store", signal: ctrl ? ctrl.signal : undefined })
        .then(function () { clearTimeout(timer); return true; })
        .catch(function () { clearTimeout(timer); return false; });
    }

    function isOnline() {
      if (!navigator.onLine) return Promise.resolve(false);
      return probeOne(PROBES[0])
        .then(function (ok) { return ok || probeOne(PROBES[1]); })
        .then(function (ok) { return ok || probeOne(PROBES[2]); });
    }

    function show() {
      if (!document.body) return;
      if (!screen) build();
      wasOffline = true;
      screen.hidden = false;
      document.documentElement.classList.add("is-offline");
    }

    function hide() {
      if (screen) screen.hidden = true;
      document.documentElement.classList.remove("is-offline");
      // reload so images / data that failed while offline load properly
      if (wasOffline) { wasOffline = false; location.reload(); }
    }

    function check() {
      if (checking) return;
      checking = true;
      var btn = document.getElementById("offline-retry");
      if (btn) btn.disabled = true;
      isOnline().then(function (ok) {
        checking = false;
        if (btn) btn.disabled = false;
        if (ok) hide(); else show();
      });
    }

    window.addEventListener("offline", show);
    window.addEventListener("online", check);
    // re-check when the app comes back to the foreground, and every 15s while on screen
    document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
    setInterval(function () { if (!document.hidden) check(); }, 15000);

    function start() { if (!navigator.onLine) show(); check(); }
    if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  })();

  // Home-screen app on iPhone / installed PWA (opens full screen, no browser bar)
  var isStandalone = false;
  try {
    isStandalone = window.navigator.standalone === true ||
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
  } catch (err) {}
  if (isStandalone) document.documentElement.classList.add("is-standalone");

  // A logged-in dealer / owner / board opens the app straight into their dashboard
  // (index.html?home=1 shows the public screens instead)
  if (isNative || isStandalone) {
    try {
      var path = location.pathname.replace(/\/+$/, "");
      var onHome = path === "" || /\/app$/.test(path) || /\/index\.html$/.test(path);
      if (onHome && !/[?&]home=1/.test(location.search) && localStorage.getItem("nc-auth")) {
        location.replace("login.html");
        return;
      }
    } catch (err) {}
  }

  if (!isNative) return;

  /* ---------- Android app only ---------- */

  // External links (wa.me, Instagram, Maps, tel:) are handed to Android, which
  // opens the matching app directly (WhatsApp / Instagram / Maps / dialer) or the
  // browser if the app isn't installed.
  function openExternal(url) {
    try {
      window.location.href = url;
    } catch (err) {
      if (plugins.Browser && plugins.Browser.open) plugins.Browser.open({ url: url });
    }
  }

  // Order sheets call window.open("https://wa.me/...", "_blank", ...).
  window.open = function (url) {
    if (url) openExternal(String(url));
    return null;
  };

  document.addEventListener(
    "click",
    function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      var href = a.getAttribute("href") || "";
      if (/^https?:\/\//i.test(href) && a.hostname !== location.hostname) {
        e.preventDefault();
        openExternal(href);
      }
      // tel: / mailto: are handled natively by the WebView
    },
    true
  );

  // Light status bar (dark icons) to match the app background
  try {
    if (plugins.StatusBar) {
      plugins.StatusBar.setStyle({ style: "LIGHT" });
      plugins.StatusBar.setBackgroundColor({ color: "#F7F7F5" });
    }
  } catch (err) {}
  var splashHidden = false;
  function hideSplash() {
    if (splashHidden) return;
    splashHidden = true;
    try {
      if (plugins.SplashScreen) plugins.SplashScreen.hide();
    } catch (err) {}
  }
  window.addEventListener("load", hideSplash);
  // never leave the user stuck on the splash if something slow delays "load"
  setTimeout(hideSplash, 3500);

  // Android back button: sheets first, then the page's own views/tabs, then exit
  if (plugins.App && plugins.App.addListener) {
    plugins.App.addListener("backButton", function () {
      if (typeof window.NCBack === "function" && window.NCBack()) return;
      if (window.scrollY > 200) return window.scrollTo({ top: 0, behavior: "smooth" });
      plugins.App.exitApp();
    });
  }
})();
