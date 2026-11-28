/* Namma Concrete portal — shared core: Supabase client, session/role guard,
 * English/Kannada text, small UI helpers. Loaded by login.html, dealer.html, staff.html. */
(function () {
  "use strict";

  var cfg = window.NC_CONFIG || {};
  var configured =
    !!cfg.SUPABASE_URL && !/YOUR-PROJECT-REF/.test(cfg.SUPABASE_URL) &&
    !!cfg.SUPABASE_ANON_KEY && !/YOUR-ANON/.test(cfg.SUPABASE_ANON_KEY);

  var NC = (window.NC = {
    configured: configured,
    cfg: cfg,
    sb: null,
    profile: null,
  });

  if (configured && window.supabase) {
    NC.sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: "nc-auth" },
    });
  }

  /* ------------------------------------------------------------------ */
  /* Language                                                            */
  /* ------------------------------------------------------------------ */
  var STR = {
    en: {
      home: "Home",
      cancel: "Cancel",
      logout: "Log out",
      call_us: "Call us",
      // login
      login_title: "Dealer & Staff Login",
      login_sub: "We'll send a 6-digit code to your WhatsApp.",
      mobile: "Mobile number",
      send_code: "Get code on WhatsApp",
      sending: "Sending…",
      enter_code: "Enter the 6-digit code",
      code_sent_to: "Code sent on WhatsApp to",
      verify: "Log in",
      verifying: "Checking…",
      change_number: "Change number",
      resend: "Send code again",
      resend_in: "Send again in {s}s",
      err_phone: "Enter your 10-digit mobile number.",
      err_not_approved: "This number is not registered with Namma Concrete. Please call us to get access.",
      err_code: "Wrong or expired code. Please check and try again.",
      err_wait: "Too many attempts. Please wait a minute and try again.",
      err_generic: "Something went wrong. Please check your internet and try again.",
      err_no_access: "Your access has been turned off. Please call Namma Concrete.",
      not_configured: "Login is being set up. Please try again later.",
      // dealer home
      namaskara: "Namaskara",
      this_month: "This month",
      of_target: "of {t} m³ target",
      no_target: "completed this month",
      target_hit: "Target achieved! 🎉",
      to_go: "{n} m³ to go",
      open_orders: "{n} order(s) in progress",
      my_orders: "My Orders",
      our_grades: "Order Concrete",
      order_btn: "Order",
      popular: "Popular",
      design_mix: "Design Mix",
      design_mix_desc: "Your own mix formulation",
      design_mix_use: "Tell us the strength, slump and admixture you need",
      // order sheet
      order_title: "Order",
      quantity: "Quantity (m³)",
      contact_name: "Contact person at site",
      contact_phone: "Contact number",
      site: "Site location / address",
      site_ph: "Village / area, landmark, town",
      date: "Delivery date",
      today: "Today",
      tomorrow: "Tomorrow",
      notes: "Notes (optional)",
      notes_ph: "Pump needed, timing, floor, etc.",
      notes_dm_ph: "Strength, slump, admixture, cement content…",
      place_order: "Place Order",
      placing: "Placing order…",
      ordered_title: "Order placed!",
      ordered_text: "Order {no} is received. You'll get a WhatsApp confirmation and our team will call you shortly.",
      done: "Done",
      err_qty: "Enter the quantity in m³.",
      err_name: "Enter the contact person's name.",
      err_site: "Enter the site location.",
      err_date: "Choose a delivery date (today or later).",
      // orders list
      back: "Back",
      no_orders: "No orders yet. Your orders will show here.",
      st_received: "In progress",
      st_completed: "Completed",
      st_cancelled: "Cancelled",
      placed_on: "Placed {d}",
      delivery_on: "Delivery {d}",
      delivered_qty: "Delivered {q} m³",
      order_completed_toast: "Order {no} is completed ✓",
      // grades
      g_M5: ["Lean concrete", "Levelling, foundation bedding, base layer"],
      g_M10: ["Basic non-structural mix", "PCC works, blinding, levelling"],
      g_M15: ["Light-duty fill concrete", "Plain cement concrete, fills"],
      g_M20: ["Standard structural mix", "House slabs, footings, columns"],
      g_M25: ["Enhanced structural mix", "Commercial buildings, beams, foundations"],
      g_M30: ["Heavy-duty load bearing", "Heavy beams, bridges, industrial floors"],
      g_M35: ["High-strength mix", "Pre-stressed concrete, heavy infrastructure"],
      g_M40: ["Advanced structural grade", "High-strength columns, tall structures"],
    },
    kn: {
      home: "ಮುಖಪುಟ",
      cancel: "ರದ್ದು",
      logout: "ಲಾಗ್ ಔಟ್",
      call_us: "ಕರೆ ಮಾಡಿ",
      login_title: "ಡೀಲರ್ ಮತ್ತು ಸಿಬ್ಬಂದಿ ಲಾಗಿನ್",
      login_sub: "ನಿಮ್ಮ ವಾಟ್ಸಾಪ್‌ಗೆ 6 ಅಂಕಿಯ ಕೋಡ್ ಕಳುಹಿಸುತ್ತೇವೆ.",
      mobile: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      send_code: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೋಡ್ ಪಡೆಯಿರಿ",
      sending: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…",
      enter_code: "6 ಅಂಕಿಯ ಕೋಡ್ ನಮೂದಿಸಿ",
      code_sent_to: "ಕೋಡ್ ಈ ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆಗೆ ಕಳುಹಿಸಲಾಗಿದೆ",
      verify: "ಲಾಗಿನ್",
      verifying: "ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…",
      change_number: "ಸಂಖ್ಯೆ ಬದಲಾಯಿಸಿ",
      resend: "ಮತ್ತೆ ಕೋಡ್ ಕಳುಹಿಸಿ",
      resend_in: "{s} ಸೆಕೆಂಡಿನಲ್ಲಿ ಮತ್ತೆ ಕಳುಹಿಸಿ",
      err_phone: "ನಿಮ್ಮ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
      err_not_approved: "ಈ ಸಂಖ್ಯೆ ನಮ್ಮ ಕಾಂಕ್ರೀಟ್‌ನಲ್ಲಿ ನೋಂದಾಯಿಸಿಲ್ಲ. ಪ್ರವೇಶಕ್ಕಾಗಿ ನಮಗೆ ಕರೆ ಮಾಡಿ.",
      err_code: "ಕೋಡ್ ತಪ್ಪಾಗಿದೆ ಅಥವಾ ಅವಧಿ ಮುಗಿದಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      err_wait: "ಹಲವು ಪ್ರಯತ್ನಗಳು. ಒಂದು ನಿಮಿಷ ಕಾದು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      err_generic: "ಏನೋ ತಪ್ಪಾಗಿದೆ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      err_no_access: "ನಿಮ್ಮ ಪ್ರವೇಶವನ್ನು ನಿಲ್ಲಿಸಲಾಗಿದೆ. ನಮ್ಮ ಕಾಂಕ್ರೀಟ್‌ಗೆ ಕರೆ ಮಾಡಿ.",
      not_configured: "ಲಾಗಿನ್ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ. ನಂತರ ಪ್ರಯತ್ನಿಸಿ.",
      namaskara: "ನಮಸ್ಕಾರ",
      this_month: "ಈ ತಿಂಗಳು",
      of_target: "{t} m³ ಗುರಿಯಲ್ಲಿ",
      no_target: "ಈ ತಿಂಗಳು ಪೂರ್ಣಗೊಂಡಿದೆ",
      target_hit: "ಗುರಿ ತಲುಪಿದ್ದೀರಿ! 🎉",
      to_go: "ಇನ್ನೂ {n} m³ ಬಾಕಿ",
      open_orders: "{n} ಆರ್ಡರ್ ಪ್ರಗತಿಯಲ್ಲಿದೆ",
      my_orders: "ನನ್ನ ಆರ್ಡರ್‌ಗಳು",
      our_grades: "ಕಾಂಕ್ರೀಟ್ ಆರ್ಡರ್ ಮಾಡಿ",
      order_btn: "ಆರ್ಡರ್",
      popular: "ಜನಪ್ರಿಯ",
      design_mix: "ಡಿಸೈನ್ ಮಿಕ್ಸ್",
      design_mix_desc: "ನಿಮ್ಮದೇ ಮಿಶ್ರಣ ಸೂತ್ರ",
      design_mix_use: "ಬೇಕಾದ ಸಾಮರ್ಥ್ಯ, ಸ್ಲಂಪ್ ಮತ್ತು ಮಿಶ್ರಕವನ್ನು ತಿಳಿಸಿ",
      order_title: "ಆರ್ಡರ್",
      quantity: "ಪ್ರಮಾಣ (m³)",
      contact_name: "ಸೈಟ್‌ನಲ್ಲಿ ಸಂಪರ್ಕ ವ್ಯಕ್ತಿ",
      contact_phone: "ಸಂಪರ್ಕ ಸಂಖ್ಯೆ",
      site: "ಸೈಟ್ ಸ್ಥಳ / ವಿಳಾಸ",
      site_ph: "ಗ್ರಾಮ / ಪ್ರದೇಶ, ಹೆಗ್ಗುರುತು, ಊರು",
      date: "ವಿತರಣೆ ದಿನಾಂಕ",
      today: "ಇಂದು",
      tomorrow: "ನಾಳೆ",
      notes: "ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ)",
      notes_ph: "ಪಂಪ್ ಬೇಕು, ಸಮಯ, ಮಹಡಿ ಇತ್ಯಾದಿ",
      notes_dm_ph: "ಸಾಮರ್ಥ್ಯ, ಸ್ಲಂಪ್, ಮಿಶ್ರಕ, ಸಿಮೆಂಟ್ ಪ್ರಮಾಣ…",
      place_order: "ಆರ್ಡರ್ ಮಾಡಿ",
      placing: "ಆರ್ಡರ್ ಮಾಡಲಾಗುತ್ತಿದೆ…",
      ordered_title: "ಆರ್ಡರ್ ಸ್ವೀಕರಿಸಲಾಗಿದೆ!",
      ordered_text: "ಆರ್ಡರ್ {no} ಸ್ವೀಕರಿಸಲಾಗಿದೆ. ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ದೃಢೀಕರಣ ಬರುತ್ತದೆ, ನಮ್ಮ ತಂಡ ಶೀಘ್ರದಲ್ಲೇ ಕರೆ ಮಾಡುತ್ತದೆ.",
      done: "ಸರಿ",
      err_qty: "ಪ್ರಮಾಣವನ್ನು m³ ನಲ್ಲಿ ನಮೂದಿಸಿ.",
      err_name: "ಸಂಪರ್ಕ ವ್ಯಕ್ತಿಯ ಹೆಸರು ನಮೂದಿಸಿ.",
      err_site: "ಸೈಟ್ ಸ್ಥಳ ನಮೂದಿಸಿ.",
      err_date: "ವಿತರಣೆ ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ (ಇಂದು ಅಥವಾ ನಂತರ).",
      back: "ಹಿಂದೆ",
      no_orders: "ಇನ್ನೂ ಆರ್ಡರ್‌ಗಳಿಲ್ಲ. ನಿಮ್ಮ ಆರ್ಡರ್‌ಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
      st_received: "ಪ್ರಗತಿಯಲ್ಲಿದೆ",
      st_completed: "ಪೂರ್ಣಗೊಂಡಿದೆ",
      st_cancelled: "ರದ್ದಾಗಿದೆ",
      placed_on: "ಆರ್ಡರ್ ದಿನಾಂಕ {d}",
      delivery_on: "ವಿತರಣೆ {d}",
      delivered_qty: "ವಿತರಿಸಿದ್ದು {q} m³",
      order_completed_toast: "ಆರ್ಡರ್ {no} ಪೂರ್ಣಗೊಂಡಿದೆ ✓",
      g_M5: ["ಲೀನ್ ಕಾಂಕ್ರೀಟ್", "ಸಮತಟ್ಟು, ಅಡಿಪಾಯ ಹಾಸು, ಬೇಸ್ ಪದರ"],
      g_M10: ["ಮೂಲ ನಾನ್-ಸ್ಟ್ರಕ್ಚರಲ್ ಮಿಶ್ರಣ", "PCC ಕೆಲಸ, ಬ್ಲೈಂಡಿಂಗ್, ಸಮತಟ್ಟು"],
      g_M15: ["ಲಘು ಭರ್ತಿ ಕಾಂಕ್ರೀಟ್", "ಪ್ಲೇನ್ ಸಿಮೆಂಟ್ ಕಾಂಕ್ರೀಟ್, ಭರ್ತಿ"],
      g_M20: ["ಸಾಮಾನ್ಯ ಸ್ಟ್ರಕ್ಚರಲ್ ಮಿಶ್ರಣ", "ಮನೆ ಸ್ಲ್ಯಾಬ್, ಫುಟಿಂಗ್, ಕಾಲಮ್"],
      g_M25: ["ಉನ್ನತ ಸ್ಟ್ರಕ್ಚರಲ್ ಮಿಶ್ರಣ", "ವಾಣಿಜ್ಯ ಕಟ್ಟಡ, ಬೀಮ್, ಅಡಿಪಾಯ"],
      g_M30: ["ಭಾರೀ ಹೊರೆ ಹೊರುವ ಮಿಶ್ರಣ", "ಭಾರೀ ಬೀಮ್, ಸೇತುವೆ, ಕೈಗಾರಿಕಾ ನೆಲ"],
      g_M35: ["ಹೆಚ್ಚಿನ ಸಾಮರ್ಥ್ಯದ ಮಿಶ್ರಣ", "ಪ್ರೀ-ಸ್ಟ್ರೆಸ್ಡ್ ಕಾಂಕ್ರೀಟ್, ಭಾರೀ ಮೂಲಸೌಕರ್ಯ"],
      g_M40: ["ಸುಧಾರಿತ ಸ್ಟ್ರಕ್ಚರಲ್ ಗ್ರೇಡ್", "ಹೆಚ್ಚಿನ ಸಾಮರ್ಥ್ಯದ ಕಾಲಮ್, ಎತ್ತರದ ಕಟ್ಟಡ"],
    },
  };

  function getLang() {
    try { return localStorage.getItem("nc-lang") === "kn" ? "kn" : "en"; } catch (e) { return "en"; }
  }
  NC.lang = getLang();

  NC.t = function (key, vars) {
    var s = (STR[NC.lang] && STR[NC.lang][key]) || STR.en[key] || key;
    if (typeof s === "string" && vars) {
      Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    }
    return s;
  };

  /** Add / override strings: NC.addStrings({ en: {...}, kn: {...} }) */
  NC.addStrings = function (map) {
    Object.keys(map).forEach(function (l) {
      STR[l] = STR[l] || {};
      Object.keys(map[l]).forEach(function (k) { STR[l][k] = map[l][k]; });
    });
  };

  NC.applyLang = function (root) {
    document.documentElement.lang = NC.lang;
    (root || document).querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = NC.t(el.getAttribute("data-i18n"));
    });
    (root || document).querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.setAttribute("placeholder", NC.t(el.getAttribute("data-i18n-ph")));
    });
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === NC.lang);
    });
  };

  NC.setLang = function (lang) {
    NC.lang = lang === "kn" ? "kn" : "en";
    try { localStorage.setItem("nc-lang", NC.lang); } catch (e) {}
    NC.applyLang();
    document.dispatchEvent(new CustomEvent("nc-lang"));
  };

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".lang-switch button[data-lang]");
    if (b) NC.setLang(b.getAttribute("data-lang"));
  });

  /* ------------------------------------------------------------------ */
  /* Session + role                                                      */
  /* ------------------------------------------------------------------ */
  NC.loadProfile = function () {
    return NC.sb.rpc("current_profile").then(function (res) {
      if (res.error) throw res.error;
      var p = res.data;
      // rpc returning a composite gives an object with null fields when no row
      NC.profile = p && p.id ? p : null;
      return NC.profile;
    });
  };

  NC.pageFor = function (role) {
    return role === "dealer" ? "dealer.html" : role === "owner" || role === "board" ? "staff.html" : "login.html";
  };

  /** Ensure a logged-in, active user with one of `roles`; otherwise redirect. */
  NC.guard = function (roles) {
    if (!NC.sb) { location.replace("login.html"); return Promise.reject(new Error("not configured")); }
    return NC.sb.auth.getSession().then(function (r) {
      if (!r.data || !r.data.session) { location.replace("login.html"); throw new Error("no session"); }
      return NC.loadProfile();
    }).then(function (p) {
      if (!p) {
        return NC.sb.auth.signOut().then(function () {
          location.replace("login.html?denied=1");
          throw new Error("no profile");
        });
      }
      if (roles.indexOf(p.role) === -1) { location.replace(NC.pageFor(p.role)); throw new Error("wrong page"); }
      return p;
    });
  };

  NC.logout = function () {
    var done = function () { location.replace("login.html"); };
    if (!NC.sb) return done();
    NC.sb.auth.signOut().then(done, done);
  };

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */
  NC.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  NC.fmtDate = function (v) {
    if (!v) return "-";
    var d = /^\d{4}-\d{2}-\d{2}$/.test(v) ? new Date(v + "T00:00:00") : new Date(v);
    if (isNaN(d)) return String(v);
    return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
  };
  NC.fmtDateTime = function (v) {
    var d = new Date(v);
    if (isNaN(d)) return "-";
    var h = d.getHours(), m = String(d.getMinutes()).padStart(2, "0");
    return NC.fmtDate(v) + ", " + ((h % 12) || 12) + ":" + m + (h < 12 ? " AM" : " PM");
  };
  NC.fmtMonth = function (iso) {
    var d = new Date(iso + "T00:00:00");
    return MONTHS[d.getMonth()] + " " + d.getFullYear();
  };
  NC.fmtQty = function (n) {
    var x = Number(n || 0);
    return (Math.round(x * 100) / 100).toLocaleString("en-IN");
  };
  NC.localISO = function (d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  NC.monthStart = function (offset) {
    var d = new Date();
    d = new Date(d.getFullYear(), d.getMonth() + (offset || 0), 1);
    return NC.localISO(d);
  };
  NC.addMonths = function (iso, n) {
    var d = new Date(iso + "T00:00:00");
    return NC.localISO(new Date(d.getFullYear(), d.getMonth() + n, 1));
  };
  /** 919844872892 → +91 98448 72892 */
  NC.fmtPhone = function (p) {
    var d = String(p || "").replace(/\D/g, "");
    if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
    return d.length === 10 ? "+91 " + d.slice(0, 5) + " " + d.slice(5) : String(p || "");
  };
  NC.telHref = function (p) {
    var d = String(p || "").replace(/\D/g, "");
    if (d.length === 10) d = "91" + d;
    return "tel:+" + d;
  };
  NC.validPhone = function (v) {
    var d = String(v || "").replace(/\D/g, "");
    return d.length === 10 || (d.length === 11 && d[0] === "0") || (d.length === 12 && d.indexOf("91") === 0);
  };

  /** Friendly text for a Supabase / Postgres error */
  NC.errText = function (err) {
    var m = (err && (err.message || err.error_description || err.msg)) || "";
    if (/Failed to fetch|NetworkError|network/i.test(m)) return NC.t("err_generic");
    return m || NC.t("err_generic");
  };

  var toastHost;
  NC.toast = function (msg, kind) {
    if (!toastHost) {
      toastHost = document.createElement("div");
      toastHost.className = "toast-host";
      toastHost.setAttribute("aria-live", "polite");
      document.body.appendChild(toastHost);
    }
    var t = document.createElement("div");
    t.className = "toast " + (kind || "");
    t.textContent = msg;
    toastHost.appendChild(t);
    setTimeout(function () { t.remove(); }, 3800);
  };

  /** Simple bottom sheet. Returns { el, close }. Back button closes the top one. */
  var sheets = [];
  NC.openSheet = function (html, onClose) {
    var wrap = document.createElement("div");
    wrap.className = "sheet-backdrop";
    wrap.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' + html + "</div>";
    document.body.appendChild(wrap);
    document.body.style.overflow = "hidden";
    var api = {
      el: wrap.querySelector(".sheet"),
      close: function () {
        if (!wrap.parentNode) return;
        wrap.remove();
        sheets = sheets.filter(function (s) { return s !== api; });
        if (!sheets.length) document.body.style.overflow = "";
        if (onClose) onClose();
      },
    };
    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) api.close();
      if (e.target.closest("[data-close]")) api.close();
    });
    sheets.push(api);
    NC.applyLang(wrap);
    return api;
  };

  NC.confirm = function (title, text, okLabel, danger) {
    return new Promise(function (resolve) {
      var answered = false;
      var s = NC.openSheet(
        '<div class="sheet-head"><h2>' + NC.esc(title) + "</h2></div>" +
          '<p class="muted" style="margin-top:0">' + NC.esc(text) + "</p>" +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-top:1.25rem">' +
          '<button class="btn btn-ghost" data-close>' + NC.esc(NC.t("cancel")) + "</button>" +
          '<button class="btn ' + (danger ? "btn-danger" : "btn-primary") + '" data-ok>' + NC.esc(okLabel || "OK") + "</button></div>",
        function () { if (!answered) resolve(false); }
      );
      s.el.querySelector("[data-ok]").addEventListener("click", function () {
        answered = true; s.close(); resolve(true);
      });
    });
  };

  /** Android back button: close sheet first, then page-specific handler (app.js calls this). */
  NC.backHandlers = [];
  window.NCBack = function () {
    if (sheets.length) { sheets[sheets.length - 1].close(); return true; }
    for (var i = NC.backHandlers.length - 1; i >= 0; i--) {
      if (NC.backHandlers[i]()) return true;
    }
    return false;
  };

  document.addEventListener("DOMContentLoaded", function () {
    NC.applyLang();
    document.querySelectorAll("[data-call]").forEach(function (a) { a.href = NC.telHref(cfg.CALL_NUMBER); });
    document.querySelectorAll("[data-logout]").forEach(function (b) {
      b.addEventListener("click", function () {
        NC.confirm(NC.t("logout") + "?", "", NC.t("logout"), true).then(function (ok) { if (ok) NC.logout(); });
      });
    });
  });
})();
