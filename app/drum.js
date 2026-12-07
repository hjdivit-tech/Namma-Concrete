/* Namma Concrete — rotating mixer drum on the hero truck photo.
   Paints the ನಮ್ಮ CONCRETE ಹಾಸನ logo onto the drum and turns the drum, keeping the photo's
   own light and shade (the logo is blended with "multiply").

   NCDrum.mount(canvas, { photo, logo, speed })
     canvas : <canvas> that replaces the <img> (sized by CSS, like the photo)
     photo  : URL of the truck photo (860 x 571)
     logo   : URL of the stacked logo PNG (transparent)
     speed  : drum turns per second (default 0.25)
   Returns { renderAt(seconds), start(), stop() }.  */
(function () {
  "use strict";

  var PHOTO_W = 860, PHOTO_H = 571;

  // Drum outline in photo pixels
  var TOP = [[376, 226], [384, 216], [392, 210], [400, 205], [420, 197], [440, 190], [460, 186], [480, 183],
             [500, 179], [520, 176], [540, 172], [560, 168], [580, 166], [600, 167], [620, 170], [640, 171], [652, 172]];
  var BOT = [[376, 326], [384, 334], [392, 338], [400, 340], [420, 341], [440, 341], [460, 340], [480, 339],
             [500, 337], [520, 335], [540, 333], [560, 330], [580, 325], [600, 318], [620, 312], [640, 305],
             [660, 298], [672, 290]];
  // Brown ring at the back of the drum (right edge of the painted area)
  var RING = [[652, 172], [662, 182], [671, 200], [677, 222], [680, 245], [678, 266], [672, 286]];
  // Rounded front end (left edge)
  var FRONT = [[376, 326], [373, 305], [372, 280], [372, 255], [374, 238], [376, 226]];

  var U0 = 382, U1 = 668;            // drum length used for the texture
  var BX0 = 366, BY0 = 160, BX1 = 686, BY1 = 346; // working box

  function lerpTable(tab, x) {
    if (x <= tab[0][0]) return tab[0][1];
    for (var i = 1; i < tab.length; i++) {
      if (x <= tab[i][0]) {
        var a = tab[i - 1], b = tab[i], t = (x - a[0]) / (b[0] - a[0]);
        return a[1] + (b[1] - a[1]) * t;
      }
    }
    return tab[tab.length - 1][1];
  }

  function loadImage(src) {
    return new Promise(function (res, rej) {
      var im = new Image();
      im.onload = function () { res(im); };
      im.onerror = rej;
      im.src = src;
    });
  }

  function buildTexture(logo) {
    // u (along the drum) x v (around the drum)
    var TW = 1024, TH = 2048;
    var c = document.createElement("canvas");
    c.width = TW; c.height = TH;
    var g = c.getContext("2d");

    // Logo size: arc length around the drum vs drum length
    var L = U1 - U0;                 // ~286 px
    var C = 2 * Math.PI * 76;        // ~478 px circumference
    var wU = 0.60;                   // logo width as share of drum length
    var aspect = logo.width / logo.height;
    var hV = (wU * L / aspect) / C;  // logo height as share of the circumference
    var uC = 0.47;

    // Two thin red helical stripes, halfway between the logos, so the turning always shows
    g.fillStyle = "rgba(215,20,26,0.85)";
    [0.25, 0.75].forEach(function (vc) {
      for (var k = -1; k <= 1; k++) {
        [-0.035, 0.035].forEach(function (off) {
          g.beginPath();
          var slope = 0.30, half = 0.011;
          var y0 = (vc + k + off - slope * 0.5) * TH, y1 = (vc + k + off + slope * 0.5) * TH;
          g.moveTo(0, y0 - half * TH); g.lineTo(TW, y1 - half * TH);
          g.lineTo(TW, y1 + half * TH); g.lineTo(0, y0 + half * TH);
          g.closePath(); g.fill();
        });
      }
    });

    [0.0, 0.5].forEach(function (vc) {
      for (var k = -1; k <= 1; k++) {
        g.drawImage(logo, (uC - wU / 2) * TW, (vc + k - hV / 2) * TH, wU * TW, hV * TH);
      }
    });
    return { data: g.getImageData(0, 0, TW, TH).data, TW: TW, TH: TH };
  }

  function mount(canvas, opts) {
    var speed = opts.speed || 0.25;
    var ctx = canvas.getContext("2d");
    var state = { raf: 0, ready: null, t0: 0 };

    state.ready = Promise.all([loadImage(opts.photo), loadImage(opts.logo)]).then(function (imgs) {
      var photo = imgs[0], logo = imgs[1];
      // Device pixels per photo pixel, matching how the photo is shown (object-fit: cover)
      var cw = canvas.clientWidth || PHOTO_W, ch = canvas.clientHeight || PHOTO_H;
      var S = opts.scale || Math.max(0.5, Math.min(2,
        Math.max(cw / PHOTO_W, ch / PHOTO_H) * (window.devicePixelRatio || 1)));
      canvas.width = Math.round(PHOTO_W * S);
      canvas.height = Math.round(PHOTO_H * S);

      var bw = Math.ceil((BX1 - BX0) * S), bh = Math.ceil((BY1 - BY0) * S);

      // Drum mask (anti-aliased)
      var m = document.createElement("canvas");
      m.width = bw; m.height = bh;
      var mc = m.getContext("2d");
      mc.setTransform(S, 0, 0, S, -BX0 * S, -BY0 * S);
      mc.beginPath();
      var pts = TOP.concat(RING.slice(1)).concat(BOT.slice().reverse()).concat(FRONT.slice(1));
      pts.forEach(function (p, i) { if (i) mc.lineTo(p[0], p[1]); else mc.moveTo(p[0], p[1]); });
      mc.closePath();
      mc.fillStyle = "#000";
      mc.fill();
      var mask = mc.getImageData(0, 0, bw, bh).data;

      var tex = buildTexture(logo);

      // Precompute, for every drum pixel: where it sits along the drum (u) and its angle (theta)
      var idx = [], uu = [], th = [], al = [];
      for (var py = 0; py < bh; py++) {
        for (var px = 0; px < bw; px++) {
          var a = mask[(py * bw + px) * 4 + 3];
          if (!a) continue;
          var x = BX0 + (px + 0.5) / S, y = BY0 + (py + 0.5) / S;
          var yt = lerpTable(TOP, x), yb = lerpTable(BOT, x);
          var yc = (yt + yb) / 2, r = (yb - yt) / 2;
          var s = (y - yc) / r;
          if (s > 1) s = 1; if (s < -1) s = -1;
          var theta = Math.asin(s);
          var u = (x - U0) / (U1 - U0);
          // fade the paint a little where the surface turns away (edges of the drum)
          var edge = 1 - Math.pow(Math.abs(s), 6) * 0.55;
          idx.push(py * bw + px);
          uu.push(u);
          th.push(theta);
          al.push((a / 255) * edge);
        }
      }
      var N = idx.length;
      var U = new Float32Array(uu), T = new Float32Array(th), A = new Float32Array(al), I = new Int32Array(idx);

      var ov = document.createElement("canvas");
      ov.width = bw; ov.height = bh;
      var oc = ov.getContext("2d");
      var img = oc.createImageData(bw, bh);
      var out = img.data;
      var TD = tex.data, TW = tex.TW, TH = tex.TH;
      var TWO_PI = Math.PI * 2;

      function sample(u, v, o) {
        // bilinear, wraps in v
        var fx = u * TW - 0.5, fy = v * TH - 0.5;
        var x0 = Math.floor(fx), y0 = Math.floor(fy);
        var dx = fx - x0, dy = fy - y0;
        var x1 = x0 + 1, y1 = y0 + 1;
        if (x0 < 0) x0 = 0; if (x1 > TW - 1) x1 = TW - 1; if (x0 > TW - 1) x0 = TW - 1;
        y0 = ((y0 % TH) + TH) % TH; y1 = ((y1 % TH) + TH) % TH;
        var i00 = (y0 * TW + x0) * 4, i10 = (y0 * TW + x1) * 4, i01 = (y1 * TW + x0) * 4, i11 = (y1 * TW + x1) * 4;
        var w00 = (1 - dx) * (1 - dy), w10 = dx * (1 - dy), w01 = (1 - dx) * dy, w11 = dx * dy;
        var a00 = TD[i00 + 3] * w00, a10 = TD[i10 + 3] * w10, a01 = TD[i01 + 3] * w01, a11 = TD[i11 + 3] * w11;
        var aS = a00 + a10 + a01 + a11;
        if (aS < 0.5) { o[3] = 0; return; }
        o[0] = (TD[i00] * a00 + TD[i10] * a10 + TD[i01] * a01 + TD[i11] * a11) / aS;
        o[1] = (TD[i00 + 1] * a00 + TD[i10 + 1] * a10 + TD[i01 + 1] * a01 + TD[i11 + 1] * a11) / aS;
        o[2] = (TD[i00 + 2] * a00 + TD[i10 + 2] * a10 + TD[i01 + 2] * a01 + TD[i11 + 2] * a11) / aS;
        o[3] = aS;
      }

      var px4 = [0, 0, 0, 0];
      function renderAt(seconds) {
        var phase = (seconds * speed) % 1;
        out.fill(0);
        for (var n = 0; n < N; n++) {
          var u = U[n];
          if (u < 0 || u > 1) continue;
          var v = T[n] / TWO_PI - phase;   // surface moves upward
          v = v - Math.floor(v);
          sample(u, v, px4);
          if (!px4[3]) continue;
          var o = I[n] * 4;
          out[o] = px4[0]; out[o + 1] = px4[1]; out[o + 2] = px4[2];
          out[o + 3] = px4[3] * A[n];
        }
        oc.putImageData(img, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(photo, 0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "multiply";
        ctx.drawImage(ov, Math.round(BX0 * S), Math.round(BY0 * S));
        ctx.globalCompositeOperation = "source-over";
      }

      state.renderAt = renderAt;
      renderAt(0);
      return state;
    });

    var last = 0, elapsed = 0;
    function frame(ts) {
      state.raf = requestAnimationFrame(frame);
      if (!state.t0) { state.t0 = ts; last = ts; }
      if (ts - last < 32) return;            // ~30 fps is plenty and saves battery
      elapsed += Math.min(ts - last, 100);   // no jump after a pause
      last = ts;
      state.renderAt(elapsed / 1000);
    }

    return {
      ready: state.ready,
      renderAt: function (t) { if (state.renderAt) state.renderAt(t); },
      start: function () {
        state.ready.then(function () {
          if (!state.raf) state.raf = requestAnimationFrame(frame);
        });
      },
      stop: function () { cancelAnimationFrame(state.raf); state.raf = 0; state.t0 = 0; }
    };
  }

  window.NCDrum = { mount: mount };

  // Auto-start on <canvas data-drum data-photo="…" data-logo="…">.
  // The photo <img> next to it stays as the fallback until the first frame is drawn.
  function autoInit() {
    var canvas = document.querySelector("canvas[data-drum]");
    if (!canvas || !canvas.getContext) return;
    var drum = mount(canvas, { photo: canvas.getAttribute("data-photo"), logo: canvas.getAttribute("data-logo") });
    var visible = true, onScreen = true;
    function update() {
      if (visible && onScreen) drum.start(); else drum.stop();
    }
    drum.ready.then(function () {
      canvas.classList.add("on");
      update();
    }).catch(function () { /* keep the plain photo */ });
    document.addEventListener("visibilitychange", function () {
      visible = document.visibilityState !== "hidden";
      update();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[0].isIntersecting;
        update();
      }).observe(canvas);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", autoInit);
  else autoInit();
})();
