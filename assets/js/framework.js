/*
 * Olfactory Expertise Framework: schematic figure (made-up data)
 * ---------------------------------------------------------------
 * What it shows:
 *   1. A 2D snapshot at the first measurement (t1): five people (A–E) placed on
 *      two dimensions, semantic knowledge (to know) and performative skill (to do).
 *   2. The plane turns to reveal a third axis, time, with five measurements (t1–t5).
 *   3. Each person moves through their measurements along a smooth curve.
 *      Person E barely changes (dashed line).
 *
 * There are no "novice" or "expert" labels on purpose: the framework describes
 * people by where they are on the dimensions and how they move over time,
 * not by group labels.
 *
 * How to use it on the website:
 *   <div data-fig="olfactory-framework"></div>
 *   <script src="framework.js" defer></script>
 *
 * Options (attributes on the element):
 *   data-aspect="3:2" (default) or "1:1"   -> wide project-page figure or square tile
 *   data-labels="full" (default) or "none" -> "none" hides all text (for small tiles)
 *   data-static="true"                     -> no animation; shows the final frame
 *
 * Motion follows the design guide: it plays ONCE when the figure scrolls into view,
 * stops on the final frame, and offers a "Replay" link. Visitors with
 * "reduce motion" switched on see the final frame with no animation.
 */
(function () {
  "use strict";

  // ---------- 1. Design tokens (from "Zuza's signature") ----------
  var C = {
    bg: "#F5F3F0",        // gallery white
    surface: "#FBFAF8",   // planes
    ink: "#2A1A22",       // axes
    muted: "#675D62",     // axis labels
    line: "#CFCBC6",      // hairlines and grid
  };
  // Lapis only, in shades from the guide (full strength, light, and two tints).
  var LAPIS = {
    full: "#1A2C6E",      // lapis
    light: "#4A66AC",     // lapis light
    tint25: "#515E8E",    // lapis 25% tint
    tint50: "#8890AF",    // lapis 50% tint
  };
  var FONT_BODY = "'Instrument Sans', -apple-system, 'Segoe UI', Arial, sans-serif";

  var AXIS = {
    x: "Semantic knowledge (to know)",
    y: "Performative skill (to do)",
    z: "Time",
  };

  // ---------- 2. Made-up people (not the paper's data) ----------
  // Five measurements per person (t1..t5). Values are 0..1 on each axis.
  var PEOPLE = [
    { id: "A", colour: LAPIS.full, dashed: false,     // knowing grows first, doing catches up
      x: [0.28, 0.40, 0.62, 0.80, 0.87], y: [0.22, 0.25, 0.34, 0.52, 0.70] },
    { id: "B", colour: LAPIS.light, dashed: false,    // doing grows first
      x: [0.18, 0.21, 0.29, 0.41, 0.54], y: [0.36, 0.57, 0.73, 0.82, 0.89] },
    { id: "C", colour: LAPIS.tint25, dashed: false,   // starts higher, rises gently
      x: [0.50, 0.57, 0.63, 0.69, 0.73], y: [0.56, 0.61, 0.66, 0.71, 0.77] },
    { id: "D", colour: LAPIS.tint50, dashed: false,   // a late start
      x: [0.34, 0.35, 0.38, 0.48, 0.63], y: [0.42, 0.41, 0.43, 0.49, 0.58] },
    { id: "E", colour: LAPIS.tint50, dashed: true,    // barely changes
      x: [0.12, 0.14, 0.13, 0.15, 0.14], y: [0.14, 0.12, 0.15, 0.13, 0.15] },
  ];
  var N = 5;                                  // number of measurements
  var TIMES = [0, 0.25, 0.5, 0.75, 1];        // where t1..t5 sit on the time axis
  var STEPS = 24;                             // curve samples between two measurements
  var END = 11.2;                             // length of the single play, in seconds

  // ---------- 3. Small helpers ----------
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function lerp(a, b, p) { return a + (b - a) * p; }
  // 0..1 progress between two moments, with smooth easing at both ends.
  function phase(t, start, end) {
    var p = clamp((t - start) / (end - start), 0, 1);
    return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  }
  var NS = "http://www.w3.org/2000/svg";
  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function text(parent, str, size, colour, weight) {
    var t = el("text", { "font-size": size, fill: colour }, parent);
    t.style.fontFamily = FONT_BODY;
    if (weight) t.style.fontWeight = weight;
    t.textContent = str;
    return t;
  }
  function place(node, x, y, anchor, transform) {
    node.setAttribute("x", x); node.setAttribute("y", y);
    node.setAttribute("text-anchor", anchor || "start");
    if (transform) node.setAttribute("transform", transform); else node.removeAttribute("transform");
  }

  // A smooth curve that passes exactly through every measurement (Catmull–Rom spline).
  // Returns sample points {x, y, z} where z runs 0..1 along time.
  function smoothCurve(xs, ys) {
    var pts = [];
    function get(arr, i) { return arr[clamp(i, 0, arr.length - 1)]; }
    for (var i = 0; i < N - 1; i++) {
      for (var s = 0; s < STEPS; s++) {
        var u = s / STEPS, u2 = u * u, u3 = u2 * u;
        function cr(arr) {
          var p0 = get(arr, i - 1), p1 = get(arr, i), p2 = get(arr, i + 1), p3 = get(arr, i + 2);
          return 0.5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 +
                        (-p0 + 3 * p1 - 3 * p2 + p3) * u3);
        }
        pts.push({ x: cr(xs), y: cr(ys), z: lerp(TIMES[i], TIMES[i + 1], u) });
      }
    }
    pts.push({ x: xs[N - 1], y: ys[N - 1], z: 1 });
    return pts;
  }

  // ---------- 4. 3D -> 2D projection ----------
  // yaw turns the plane sideways; pitch makes us look slightly from above.
  function project(p, cam) {
    var x = p.x - 0.5, y = p.y - 0.5, z = p.z - 0.5;
    var cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
    var x1 = x * cy + z * sy, depth = -x * sy + z * cy;
    var cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    return { x: x1, y: y * cp - depth * sp };
  }

  // ---------- 5. One figure ----------
  function Figure(root) {
    this.root = root;
    var square = root.getAttribute("data-aspect") === "1:1";
    this.W = square ? 900 : 1200;
    this.H = square ? 900 : 800;
    this.showText = root.getAttribute("data-labels") !== "none";
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.isStatic = reduce || root.getAttribute("data-static") === "true";
    this.curves = PEOPLE.map(function (p) { return smoothCurve(p.x, p.y); });
    this.build();
    this.t = this.isStatic ? END : 0;
    this.render(this.t);
    if (!this.isStatic) this.setupPlayback();
  }

  Figure.prototype.build = function () {
    var self = this, root = this.root;
    root.style.position = "relative";
    var svg = el("svg", {
      viewBox: "0 0 " + this.W + " " + this.H, width: "100%", role: "img",
      "aria-label": "Schematic with made-up data. Five people, A to E, are placed on two axes, " +
        "semantic knowledge and performative skill. The view turns to add time, with five " +
        "measurements, and each person's path over time is drawn as a curve. Each changes in " +
        "a different way; E barely changes.",
    }, root);
    svg.style.display = "block";
    this.svg = svg;

    this.gPlanes = el("g", {}, svg);
    this.gAxes = el("g", {}, svg);
    this.gPaths = el("g", {}, svg);
    this.gText = el("g", {}, svg);

    // Five measurement planes, back to front in drawing order.
    // The quiet grid is drawn right after the first plane, so later planes cover it.
    this.planes = [];
    this.planes.push(el("polygon", { fill: C.surface, stroke: C.line, "stroke-width": 1 }, this.gPlanes));
    var gGrid = el("g", {}, this.gPlanes);
    for (var i = 1; i < N; i++) {
      this.planes.push(el("polygon", { fill: C.surface, stroke: C.line, "stroke-width": 1 }, this.gPlanes));
    }
    this.grid = [];
    for (var g = 1; g < 4; g++) {
      var v = g / 4;
      this.grid.push({ a: { x: v, y: 0 }, b: { x: v, y: 1 } });
      this.grid.push({ a: { x: 0, y: v }, b: { x: 1, y: v } });
    }
    this.grid.forEach(function (gr) {
      gr.node = el("line", { stroke: C.line, "stroke-width": 1, "stroke-opacity": 0.7 }, gGrid);
    });

    // Axes, arrowheads and time ticks.
    this.axisLines = {};
    this.arrows = {};
    ["x", "y", "z"].forEach(function (k) {
      self.axisLines[k] = el("line", { stroke: C.ink, "stroke-width": 1.5 }, self.gAxes);
      self.arrows[k] = el("polygon", { fill: C.ink }, self.gAxes);
    });
    this.ticks = TIMES.map(function () { return el("line", { stroke: C.ink, "stroke-width": 1.5 }, self.gAxes); });

    // People: one smooth path each, a small dot at every measurement, a moving head and a letter.
    this.people = PEOPLE.map(function (p) {
      return {
        path: el("path", { fill: "none", stroke: p.colour, "stroke-width": p.dashed ? 2.2 : 2.8,
          "stroke-linecap": "round", "stroke-linejoin": "round",
          "stroke-dasharray": p.dashed ? "6 8" : "none" }, self.gPaths),
        dots: TIMES.map(function () {
          return el("circle", { r: 5.5, fill: p.colour, stroke: C.surface, "stroke-width": 2 }, self.gPaths);
        }),
        head: el("circle", { r: 7.5, fill: p.colour, stroke: C.surface, "stroke-width": 2 }, self.gPaths),
        label: self.showText ? text(self.gText, p.id, 21, p.colour, 500) : null,
      };
    });

    if (this.showText) {
      this.labels = {
        x: text(this.gText, AXIS.x, 19, C.muted),
        y: text(this.gText, AXIS.y, 19, C.muted),
        z: text(this.gText, AXIS.z, 19, C.muted),
        xLow: text(this.gText, "low", 15, C.muted), xHigh: text(this.gText, "high", 15, C.muted),
        yLow: text(this.gText, "low", 15, C.muted), yHigh: text(this.gText, "high", 15, C.muted),
        t: TIMES.map(function (z, i) {
          var t = text(self.gText, "t", 17, C.muted);
          var sub = el("tspan", { "font-size": 12, dy: 4 }, t);   // subscript number
          sub.textContent = String(i + 1);
          return t;
        }),
      };
    }
  };

  // Draws the figure as it looks at second t of the single play.
  Figure.prototype.render = function (t) {
    var W = this.W, H = this.H, self = this;
    // --- timeline ---
    var turn = phase(t, 0.8, 3.6);             // the plane turns and time appears
    var timeText = phase(t, 2.8, 3.8);         // time labels fade in
    var draw = phase(t, 3.6, 10.8);            // people move t1 -> t5 (eased start and finish)

    var cam = { yaw: lerp(0, 1.0, turn), pitch: lerp(0, 0.3, turn) };

    // --- fit everything into the frame ---
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (var a = 0; a <= 1; a++) for (var b = 0; b <= 1; b++) for (var c = 0; c <= 1; c++) {
      var q = project({ x: a, y: b, z: c * turn }, cam);
      minX = Math.min(minX, q.x); maxX = Math.max(maxX, q.x);
      minY = Math.min(minY, q.y); maxY = Math.max(maxY, q.y);
    }
    var padL = this.showText ? 120 : 50, padR = this.showText ? 90 : 50;
    var padT = this.showText ? 50 : 40, padB = this.showText ? 120 : 40;
    var scale = Math.min((W - padL - padR) / (maxX - minX), (H - padT - padB) / (maxY - minY));
    var cx = padL + (W - padL - padR) / 2, cyy = padT + (H - padT - padB) / 2;
    var mx = (minX + maxX) / 2, my = (minY + maxY) / 2;
    function S(p) {
      var q = project(p, cam);
      return { x: cx + (q.x - mx) * scale, y: cyy - (q.y - my) * scale };
    }
    function line(node, p1, p2) {
      var s1 = S(p1), s2 = S(p2);
      node.setAttribute("x1", s1.x); node.setAttribute("y1", s1.y);
      node.setAttribute("x2", s2.x); node.setAttribute("y2", s2.y);
    }
    function arrow(node, tip, from) {
      var s1 = S(tip), s0 = S(from);
      var dx = s1.x - s0.x, dy = s1.y - s0.y, L = Math.hypot(dx, dy) || 1;
      var ux = dx / L, uy = dy / L;
      node.setAttribute("points", s1.x + "," + s1.y + " " +
        (s1.x - 13 * ux - 5.5 * uy) + "," + (s1.y - 13 * uy + 5.5 * ux) + " " +
        (s1.x - 13 * ux + 5.5 * uy) + "," + (s1.y - 13 * uy - 5.5 * ux));
    }
    function angle(p1, p2) { var s1 = S(p1), s2 = S(p2); return Math.atan2(s2.y - s1.y, s2.x - s1.x) * 180 / Math.PI; }

    // --- measurement planes: t1 always; the others travel out with the time axis ---
    TIMES.forEach(function (z, i) {
      var zz = z * turn;
      var pts = [{ x: 0, y: 0, z: zz }, { x: 1, y: 0, z: zz }, { x: 1, y: 1, z: zz }, { x: 0, y: 1, z: zz }]
        .map(function (p) { var s = S(p); return s.x + "," + s.y; }).join(" ");
      self.planes[i].setAttribute("points", pts);
      self.planes[i].setAttribute("opacity", i === 0 ? 1 : turn);
      self.planes[i].setAttribute("fill-opacity", i === 0 ? 0.9 : 0.6);
    });
    this.grid.forEach(function (g) { line(g.node, { x: g.a.x, y: g.a.y, z: 0 }, { x: g.b.x, y: g.b.y, z: 0 }); });

    // --- axes ---
    var O = { x: 0, y: 0, z: 0 };
    // The semantic axis sits under the newest plane: at t1 in the 2D view, at t5 once time is shown.
    var xz = turn;
    var xO = { x: 0, y: 0, z: xz };
    var xEnd = { x: 1.08, y: 0, z: xz }, yEnd = { x: 0, y: 1.08, z: 0 }, zEnd = { x: 0, y: 0, z: 1.04 * turn };
    line(this.axisLines.x, xO, xEnd); arrow(this.arrows.x, xEnd, xO);
    line(this.axisLines.y, O, yEnd); arrow(this.arrows.y, yEnd, O);
    line(this.axisLines.z, O, zEnd); arrow(this.arrows.z, zEnd, { x: 0, y: 0, z: Math.max(0, zEnd.z - 0.05) });
    this.axisLines.z.setAttribute("opacity", turn > 0.01 ? 1 : 0);
    this.arrows.z.setAttribute("opacity", turn);
    var zAng = angle(O, { x: 0, y: 0, z: 1 }) * Math.PI / 180;
    this.ticks.forEach(function (tick, i) {
      var s = S({ x: 0, y: 0, z: TIMES[i] * turn });
      var nx = -Math.sin(zAng) * 7, ny = Math.cos(zAng) * 7;   // perpendicular to the axis
      tick.setAttribute("x1", s.x); tick.setAttribute("y1", s.y);
      tick.setAttribute("x2", s.x + nx); tick.setAttribute("y2", s.y + ny);
      tick.setAttribute("opacity", timeText);
    });

    // --- people ---
    // progress runs 0..(N-1): how many measurement steps each person has completed.
    var progress = draw * (N - 1);
    PEOPLE.forEach(function (p, k) {
      var P = self.people[k], curve = self.curves[k];
      function toScreen(pt) { return S({ x: pt.x, y: pt.y, z: pt.z * turn }); }
      // Visible part of the curve, plus an interpolated end point for a smooth reveal.
      var exact = progress * STEPS, last = Math.floor(exact), frac = exact - last;
      var d = "", s;
      for (var i = 0; i <= Math.min(last, curve.length - 1); i++) {
        s = toScreen(curve[i]);
        d += (i === 0 ? "M" : "L") + s.x.toFixed(1) + " " + s.y.toFixed(1);
      }
      var headPt = curve[Math.min(last, curve.length - 1)];
      if (last < curve.length - 1 && frac > 0) {
        var n0 = curve[last], n1 = curve[last + 1];
        headPt = { x: lerp(n0.x, n1.x, frac), y: lerp(n0.y, n1.y, frac), z: lerp(n0.z, n1.z, frac) };
        s = toScreen(headPt);
        d += "L" + s.x.toFixed(1) + " " + s.y.toFixed(1);
      }
      P.path.setAttribute("d", progress > 0 ? d : "");
      // Dots at the measurements already reached.
      P.dots.forEach(function (dot, i) {
        var ds = S({ x: p.x[i], y: p.y[i], z: TIMES[i] * turn });
        dot.setAttribute("cx", ds.x); dot.setAttribute("cy", ds.y);
        dot.setAttribute("opacity", i === 0 || progress >= i - 1e-6 ? 1 : 0);
      });
      // Moving head: larger dot at the current position; the letter follows it.
      var hs = toScreen(progress > 0 ? headPt : curve[0]);
      P.head.setAttribute("cx", hs.x); P.head.setAttribute("cy", hs.y);
      if (P.label) place(P.label, hs.x + 13, hs.y - 11, "start");
    });

    // --- axis text ---
    if (this.showText) {
      var L = this.labels;
      // Semantic: under its axis, following the axis direction.
      var xa = angle(xO, { x: 1, y: 0, z: xz });
      var xm = S({ x: 0.5, y: 0, z: xz });
      place(L.x, xm.x, xm.y, "middle", "rotate(" + xa + " " + xm.x + " " + xm.y + ") translate(0 " + (40 + 10 * turn) + ")");
      var xl = S({ x: 0.1 * turn, y: 0, z: xz }), xh = S({ x: 1, y: 0, z: xz });
      place(L.xLow, xl.x, xl.y, "start", "rotate(" + xa + " " + xl.x + " " + xl.y + ") translate(4 22)");
      place(L.xHigh, xh.x, xh.y, "end", "rotate(" + xa + " " + xh.x + " " + xh.y + ") translate(0 22)");
      // Performative: along the vertical axis, reading upwards.
      var ym = S({ x: 0, y: 0.5, z: 0 });
      place(L.y, ym.x, ym.y, "middle", "rotate(-90 " + ym.x + " " + ym.y + ") translate(0 -46)");
      var yl = S(O), yh = S({ x: 0, y: 1, z: 0 });
      place(L.yLow, yl.x - 12, yl.y - 6, "end"); place(L.yHigh, yh.x - 12, yh.y + 5, "end");
      // Time: axis name and t1..t5 under the ticks, appearing with the axis.
      var zA = angle(O, { x: 0, y: 0, z: 1 });
      var zm = S({ x: 0, y: 0, z: 0.5 * turn });
      place(L.z, zm.x, zm.y, "middle", "rotate(" + zA + " " + zm.x + " " + zm.y + ") translate(0 58)");
      L.z.setAttribute("opacity", timeText);
      L.t.forEach(function (node, i) {
        var s = S({ x: 0, y: 0, z: TIMES[i] * turn });
        place(node, s.x, s.y, "middle", "rotate(" + zA + " " + s.x + " " + s.y + ") translate(" + (i === 0 ? 10 : 0) + " 28)");
        node.setAttribute("opacity", timeText);
      });
    }
  };

  // ---------- 6. Play once, then "Replay" ----------
  Figure.prototype.setupPlayback = function () {
    var self = this;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Replay";
    btn.setAttribute("aria-label", "Replay the animation");
    // Secondary action from the guide: lapis text with a thin underline, no box.
    btn.style.cssText = "position:absolute;right:0;top:0;background:none;border:none;padding:8px 4px;" +
      "font:15px " + FONT_BODY + ";color:" + LAPIS.full + ";text-decoration:underline;" +
      "text-underline-offset:3px;cursor:pointer;visibility:hidden;";
    btn.addEventListener("click", function () { self.play(); });
    // Square tiles play once with no "Replay" link (a tile is usually a link itself).
    if (this.root.getAttribute("data-aspect") !== "1:1") this.root.appendChild(btn);
    this.btn = btn;

    if ("IntersectionObserver" in window) {
      var played = false;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting && !played) { played = true; self.play(); io.disconnect(); }
        });
      }, { threshold: 0.5 });
      io.observe(this.root);
    } else {
      this.play();
    }
  };

  Figure.prototype.play = function () {
    var self = this, startTime = null;
    this.btn.style.visibility = "hidden";
    if (this.raf) cancelAnimationFrame(this.raf);
    function tick(now) {
      if (startTime === null) startTime = now;
      self.t = Math.min((now - startTime) / 1000, END);
      self.render(self.t);
      if (self.t < END) self.raf = requestAnimationFrame(tick);
      else self.btn.style.visibility = "visible";
    }
    this.raf = requestAnimationFrame(tick);
  };

  // ---------- 7. Start every figure on the page ----------
  function init() {
    var figs = document.querySelectorAll('[data-fig="olfactory-framework"]');
    window.__oefFigures = [];
    for (var i = 0; i < figs.length; i++) window.__oefFigures.push(new Figure(figs[i]));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
