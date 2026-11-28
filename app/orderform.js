/* Shared order sheet (grade chips, quantity stepper, date buttons, site, contact).
 * Used by the public app (sends WhatsApp) and the dealer portal (place_order). */
(function () {
  "use strict";
  var GRADES = ["M5", "M10", "M15", "M20", "M25", "M30", "M35", "M40"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DAYS = { en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], kn: ["ಭಾನು", "ಸೋಮ", "ಮಂಗಳ", "ಬುಧ", "ಗುರು", "ಶುಕ್ರ", "ಶನಿ"] };

  NC.addStrings({
    en: { qty_label: "Quantity", your_name: "Your name", phone: "Phone", pick: "Pick date", popular_tag: "Popular",
      err_name2: "Enter the name.", err_phone_short: "Enter a valid 10-digit phone number." },
    kn: { qty_label: "ಪ್ರಮಾಣ", your_name: "ನಿಮ್ಮ ಹೆಸರು", phone: "ಫೋನ್", pick: "ದಿನಾಂಕ ಆರಿಸಿ", popular_tag: "ಜನಪ್ರಿಯ",
      err_name2: "ಹೆಸರು ನಮೂದಿಸಿ.", err_phone_short: "ಸರಿಯಾದ 10 ಅಂಕಿಯ ಫೋನ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ." },
  });

  NC.GRADES = GRADES;
  NC.gradeInfo = function (g) {
    return g === "Design Mix" ? [NC.t("design_mix_desc"), NC.t("design_mix_use")] : NC.t("g_" + g);
  };
  NC.dayLabel = function (iso) {
    var d = new Date(iso + "T00:00:00");
    return (DAYS[NC.lang] || DAYS.en)[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()];
  };

  function ic(n, c) { return window.NCIcon(n, c); }
  var esc = NC.esc;

  function dateButtons() {
    var t = new Date();
    var iso = function (d) { return NC.localISO(d); };
    var d0 = new Date(t), d1 = new Date(t.getTime() + 864e5), d2 = new Date(t.getTime() + 2 * 864e5);
    var day = function (d) { return (DAYS[NC.lang] || DAYS.en)[d.getDay()] + " " + d.getDate(); };
    return '<div class="dates" data-dates>' +
      '<button type="button" data-date="' + iso(d0) + '">' + esc(NC.t("today")) + "<small>" + day(d0) + "</small></button>" +
      '<button type="button" data-date="' + iso(d1) + '" class="active">' + esc(NC.t("tomorrow")) + "<small>" + day(d1) + "</small></button>" +
      '<button type="button" data-date="' + iso(d2) + '">' + day(d2) + "<small>" + MONTHS[d2.getMonth()] + "</small></button>" +
      '<button type="button" data-pick>' + ic("calendar", "sm") + "<small>" + esc(NC.t("pick")) + "</small></button></div>" +
      '<input type="date" class="date-native" data-date-input min="' + iso(d0) + '" value="' + iso(d1) + '" tabindex="-1" aria-label="' + esc(NC.t("date")) + '" />';
  }

  function wireDates(el) {
    var wrap = el.querySelector("[data-dates]");
    var input = el.querySelector("[data-date-input]");
    var pickBtn = wrap.querySelector("[data-pick]");
    function select(btn) { wrap.querySelectorAll("button").forEach(function (b) { b.classList.toggle("active", b === btn); }); }
    wrap.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.hasAttribute("data-pick")) {
        try { if (input.showPicker) { input.showPicker(); return; } } catch (err) {}
        input.className = "input"; input.style.marginTop = "8px"; input.removeAttribute("tabindex"); input.focus();
        return;
      }
      input.value = b.getAttribute("data-date");
      select(b);
    });
    input.addEventListener("change", function () {
      if (!input.value) return;
      var match = wrap.querySelector('[data-date="' + input.value + '"]');
      if (match) return select(match);
      var d = new Date(input.value + "T00:00:00");
      pickBtn.innerHTML = (DAYS[NC.lang] || DAYS.en)[d.getDay()] + " " + d.getDate() + "<small>" + MONTHS[d.getMonth()] + "</small>";
      select(pickBtn);
    });
    return function () { return input.value; };
  }

  /**
   * opts: grade, prefill {name, phone, site}, nameKey, submitHtml, hint,
   *       allowDesignMix (true → "Design Mix" chip stays in this form),
   *       onDesignMix() (called instead when allowDesignMix is false),
   *       onSubmit(values, ctx)  ctx = { el, sheet, fail(msgOrKey), busy(bool) }
   */
  NC.orderForm = function (opts) {
    var grade = opts.grade || "M20";
    var pre = opts.prefill || {};
    var s = NC.openSheet(
      '<div class="sheet-head"><h2>' + esc(NC.t("order_title")) + ' <span class="grade-pill" data-g-title></span></h2>' +
      '<button class="x" data-close aria-label="Close">' + ic("close", "sm") + "</button></div>" +
      '<div class="chiprow" data-grades>' + GRADES.map(function (g) {
        return '<button type="button" class="chip" data-g="' + g + '">' + g + "</button>";
      }).join("") + '<button type="button" class="chip" data-g="Design Mix">' + esc(NC.t("design_mix")) + "</button></div>" +
      '<div data-info style="margin-top:16px"></div>' +
      '<form novalidate data-form>' +
      '<div class="error-box" data-err hidden></div>' +
      '<div class="stepper" style="margin-bottom:16px"><span>' + esc(NC.t("qty_label")) + "</span>" +
      '<div class="ctrl"><button type="button" data-step="-1" aria-label="Less">' + ic("minus", "sm") + "</button>" +
      '<input data-qty type="text" inputmode="decimal" placeholder="0" aria-label="Quantity in cubic metres" autocomplete="off" /><span class="unit">m³</span>' +
      '<button type="button" class="plus" data-step="1" aria-label="More">' + ic("plus", "sm") + "</button></div></div>" +
      '<div class="field"><span>' + esc(NC.t("date")) + "</span>" + dateButtons() + "</div>" +
      '<label class="field"><span>' + esc(NC.t("site")) + '</span><div class="input-icon">' + ic("pin") +
      '<textarea data-site class="input" rows="2" placeholder="' + esc(NC.t("site_ph")) + '" style="min-height:56px"></textarea></div></label>' +
      '<div class="two"><label class="field"><span>' + esc(NC.t(opts.nameKey || "your_name")) + '</span><input data-name class="input" type="text" autocomplete="name" /></label>' +
      '<label class="field"><span>' + esc(NC.t(opts.phoneKey || "phone")) + '</span><input data-phone class="input" type="tel" inputmode="tel" maxlength="16" autocomplete="tel" placeholder="98450 12345" /></label></div>' +
      '<label class="field"><span>' + esc(NC.t("notes")) + '</span><input data-notes class="input" type="text" /></label>' +
      '<div class="sheet-foot"><button class="btn btn-primary btn-block" type="submit" data-submit>' + opts.submitHtml + "</button>" +
      (opts.hint ? '<p class="hint">' + esc(opts.hint) + "</p>" : "") + "</div></form>"
    );
    var el = s.el, q = function (sel) { return el.querySelector(sel); };
    var getDate = wireDates(el);
    q("[data-name]").value = pre.name || "";
    q("[data-phone]").value = pre.phone || "";
    q("[data-site]").value = pre.site || "";

    function setGrade(g) {
      if (g === "Design Mix" && !opts.allowDesignMix) { s.close(); if (opts.onDesignMix) opts.onDesignMix(); return; }
      grade = g;
      q("[data-g-title]").textContent = g === "Design Mix" ? NC.t("design_mix") : g;
      el.querySelectorAll("[data-grades] .chip").forEach(function (c) { c.classList.toggle("active", c.getAttribute("data-g") === g); });
      var info = NC.gradeInfo(g);
      q("[data-info]").innerHTML = '<div class="grade-hero"><div><b' + (g === "Design Mix" ? ' style="font-size:36px"' : "") + ">" +
        esc(g === "Design Mix" ? NC.t("design_mix") : g) + "</b><span>" + esc(info[0]) + "</span></div>" +
        (g === "M20" ? '<span class="badge" style="margin-bottom:6px">' + esc(NC.t("popular_tag")) + "</span>" : "") + "</div>" +
        (g === "Design Mix" ? '<p class="muted" style="font-size:14px;margin:8px 0 18px">' + esc(info[1]) + "</p>"
          : '<div class="use-tags">' + String(info[1]).split(/,\s*/).map(function (u) {
              return "<span>" + esc(u.charAt(0).toUpperCase() + u.slice(1)) + "</span>";
            }).join("") + "</div>");
      q("[data-notes]").placeholder = NC.t(g === "Design Mix" ? "notes_dm_ph" : "notes_ph");
    }
    setGrade(grade);
    setTimeout(function () {
      var a = q("[data-grades] .chip.active");
      if (a && a.scrollIntoView) a.scrollIntoView({ inline: "center", block: "nearest" });
    }, 60);

    q("[data-grades]").addEventListener("click", function (e) {
      var c = e.target.closest("[data-g]");
      if (c) setGrade(c.getAttribute("data-g"));
    });
    el.querySelectorAll("[data-step]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = parseFloat(String(q("[data-qty]").value).replace(",", ".")) || 0;
        v = Number(b.getAttribute("data-step")) > 0 ? Math.floor(v) + 1 : Math.max(0, Math.ceil(v) - 1);
        q("[data-qty]").value = v ? String(v) : "";
      });
    });

    var btn = q("[data-submit]"), btnHtml = btn.innerHTML;
    var ctx = {
      el: el, sheet: s,
      fail: function (msg, sel) {
        var err = q("[data-err]");
        err.textContent = /^[a-z_0-9]+$/.test(msg) ? NC.t(msg) : msg;
        err.hidden = false; el.scrollTop = 0;
        if (sel) { var f = q(sel); if (f) f.focus(); }
      },
      busy: function (on, text) {
        btn.disabled = !!on;
        btn.innerHTML = on ? '<span class="spinner" style="width:20px;height:20px;border-width:2px;border-color:rgba(255,255,255,.4);border-top-color:#fff"></span> ' + esc(text || "") : btnHtml;
      },
    };

    q("[data-form]").addEventListener("submit", function (e) {
      e.preventDefault();
      q("[data-err]").hidden = true;
      var v = {
        grade: grade,
        qty: parseFloat(String(q("[data-qty]").value).replace(",", ".")),
        date: getDate(),
        site: q("[data-site]").value.trim(),
        name: q("[data-name]").value.trim(),
        phone: q("[data-phone]").value.trim(),
        notes: q("[data-notes]").value.trim(),
      };
      if (!(v.qty > 0) || v.qty > 5000) return ctx.fail("err_qty", "[data-qty]");
      if (!v.date || v.date < NC.localISO()) return ctx.fail("err_date");
      if (v.site.length < 3) return ctx.fail("err_site", "[data-site]");
      if (v.name.length < 2) return ctx.fail("err_name2", "[data-name]");
      if (!NC.validPhone(v.phone)) return ctx.fail("err_phone_short", "[data-phone]");
      opts.onSubmit(v, ctx);
    });
    return s;
  };
})();
