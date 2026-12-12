/*
 * AURA Napping Table: technical drawing (schematic, simplified from the CAD model)
 * -------------------------------------------------------------------------------
 * A three-quarter line drawing of the table: the tabletop frame with its 60 x 60 cm
 * acrylic window, three cups standing on it, and, underneath, the diagonal panel,
 * the shelf, the ultra-short-throw projector and the camera that reads a marker under
 * each cup. Side panels are left out so the inside is visible.
 *
 * Motion (one deliberate moment): the camera's lines of sight reach each cup, and the
 * marker under each cup lights up. Plays once when scrolled into view, then "Replay".
 * With "reduce motion" switched on, the finished drawing is shown without animation.
 *
 * Usage:
 *   <div data-fig="aura"></div>
 *   <script src="aura.js" defer></script>
 * Options: data-labels="none" (drawing only, e.g. for tiles; the animation still plays), data-aspect="1:1" (square
 *          crop), data-static="true" (no motion),
 *          data-panel="light" or "dark" (optional background panel; default: none, the
 *          drawing sits directly on the page colour).
 *
 * Dimensions are approximate (cm): tabletop 100 x 80, height 80, window 60 x 60.
 */
(function () {
  "use strict";

  // ---------- 1. Design tokens ("Zuza's signature") ----------
  var C = {
    bg: "#F5F3F0", surface: "#FBFAF8", band: "#E8E2DC", ink: "#2A1A22", muted: "#675D62",
    line: "#CFCBC6", lapis: "#1A2C6E", lapisLight: "#4A66AC", lapisPale: "#DBDBE0",
  };
  var SANS = "'Instrument Sans', -apple-system, 'Segoe UI', Arial, sans-serif";

  // ---------- 2. The model (cm). X: left -> right, Y: up, Z: front -> back ----------
  function box(x0, x1, y0, y1, z0, z1, kind) { return { type: "box", b: [x0, x1, y0, y1, z0, z1], kind: kind || "wood" }; }
  var LEG = 4, TOP_Y = 77, TOP_T = 3;
  var WIN = { x0: 32, x1: 92, z0: 10, z1: 70 };                 // 60 x 60 cm acrylic window
  var CUPS = [{ x: 46, z: 52 }, { x: 64, z: 34 }, { x: 78, z: 56 }];
  var CAM = { x: 36, y: 33, z: 40 };                            // camera lens position
  var PROJ_LENS = { x: 19, y: 63, z: 40 };

  // Drawing order is back-to-front for this viewing angle (painter's method).
  var PARTS = [
    box(96, 100, 0, TOP_Y, 76, 80),                             // back-right leg
    box(0, LEG, 0, TOP_Y, 76, 80),                              // back-left leg
    { type: "slab", kind: "wood" },                             // diagonal panel (built below)
    box(LEG, 40, 30, 32, LEG, 80 - LEG),                        // shelf
    box(6, 19, 32, 66, 30, 50, "dark"),                         // projector
    box(31, 41, 32, 37, 36, 44, "dark"),                        // camera body
    { type: "light" },                                          // projector light (under the top)
    { type: "rays" },                                           // camera lines of sight
    box(0, 100, TOP_Y, TOP_Y + TOP_T, WIN.z1, 80),              // tabletop: back strip
    box(0, WIN.x0, TOP_Y, TOP_Y + TOP_T, WIN.z0, WIN.z1),       // tabletop: left strip
    box(WIN.x1, 100, TOP_Y, TOP_Y + TOP_T, WIN.z0, WIN.z1),     // tabletop: right strip
    box(WIN.x0, WIN.x1, TOP_Y + TOP_T - 0.7, TOP_Y + TOP_T, WIN.z0, WIN.z1, "acrylic"),
    { type: "markers" },                                        // marker squares, under the cups
    box(0, 100, TOP_Y, TOP_Y + TOP_T, 0, WIN.z0),               // tabletop: front strip
    { type: "cups" },
    box(96, 100, 0, TOP_Y, 0, LEG),                             // front-right leg
    box(0, LEG, 0, TOP_Y, 0, LEG),                              // front-left leg
  ];

  // ---------- 3. Helpers ----------
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, p) { return a + (b - a) * p; }
  function ease(p) { p = clamp(p, 0, 1); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
  function phase(t, s, e) { return ease((t - s) / (e - s)); }
  var NS = "http://www.w3.org/2000/svg";
  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  // Viewing angle: from the front-left, slightly above (orthographic projection).
  var YAW = -0.62, PITCH = 0.46;
  function rot(p) {
    var ca = Math.cos(YAW), sa = Math.sin(YAW), cp = Math.cos(PITCH), sp = Math.sin(PITCH);
    var x1 = p.x * ca + p.z * sa, z1 = -p.x * sa + p.z * ca;
    return { x: x1, y: p.y * cp + z1 * sp, z: -p.y * sp + z1 * cp };   // z = depth (bigger = farther)
  }

  // Faces of a box, each with its outward normal; shade by which way it faces.
  function boxFaces(b) {
    var x0 = b[0], x1 = b[1], y0 = b[2], y1 = b[3], z0 = b[4], z1 = b[5];
    function P(x, y, z) { return { x: x, y: y, z: z }; }
    return [
      { n: P(0, 1, 0), pts: [P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)], shade: "top" },
      { n: P(0, -1, 0), pts: [P(x0, y0, z0), P(x0, y0, z1), P(x1, y0, z1), P(x1, y0, z0)], shade: "side" },
      { n: P(0, 0, -1), pts: [P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z0), P(x0, y1, z0)], shade: "front" },
      { n: P(0, 0, 1), pts: [P(x0, y0, z1), P(x0, y1, z1), P(x1, y1, z1), P(x1, y0, z1)], shade: "front" },
      { n: P(-1, 0, 0), pts: [P(x0, y0, z0), P(x0, y1, z0), P(x0, y1, z1), P(x0, y0, z1)], shade: "side" },
      { n: P(1, 0, 0), pts: [P(x1, y0, z0), P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0)], shade: "side" },
    ];
  }
  // The diagonal panel: a thin slab from the shelf's edge up to the far right under the top.
  function slabFaces() {
    var a = { x: 40, y: 30 }, b = { x: 96, y: TOP_Y }, t = 1.6, z0 = LEG, z1 = 80 - LEG;
    var dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    function P(x, y, z) { return { x: x, y: y, z: z }; }
    var A0 = P(a.x, a.y, z0), B0 = P(b.x, b.y, z0), A1 = P(a.x, a.y, z1), B1 = P(b.x, b.y, z1);
    var A0o = P(a.x - nx * t, a.y - ny * t, z0), B0o = P(b.x - nx * t, b.y - ny * t, z0);
    var A1o = P(a.x - nx * t, a.y - ny * t, z1), B1o = P(b.x - nx * t, b.y - ny * t, z1);
    return [
      { n: P(nx, ny, 0), pts: [A0, B0, B1, A1], shade: "top" },          // upper face (seen from above)
      { n: P(0, 0, -1), pts: [A0, A0o, B0o, B0], shade: "front" },
    ];
  }
  // A cup: a 16-sided cylinder.
  function cupFaces(c) {
    var r = 3.8, y0 = TOP_Y + TOP_T, y1 = y0 + 10, n = 16, faces = [], ring0 = [], ring1 = [];
    for (var k = 0; k < n; k++) {
      var a = k / n * 2 * Math.PI;
      ring0.push({ x: c.x + r * Math.cos(a), y: y0, z: c.z + r * Math.sin(a) });
      ring1.push({ x: c.x + r * 1.12 * Math.cos(a), y: y1, z: c.z + r * 1.12 * Math.sin(a) });
    }
    for (k = 0; k < n; k++) {
      var k2 = (k + 1) % n, am = (k + 0.5) / n * 2 * Math.PI;
      faces.push({ n: { x: Math.cos(am), y: 0, z: Math.sin(am) }, pts: [ring0[k], ring0[k2], ring1[k2], ring1[k]], shade: "cup" });
    }
    faces.push({ n: { x: 0, y: 1, z: 0 }, pts: ring1.slice(), shade: "cupTop" });
    return faces;
  }

  // ---------- 4. The figure ----------
  function Figure(root) {
    this.root = root;
    this.labels = root.getAttribute("data-labels") !== "none";
    this.square = root.getAttribute("data-aspect") === "1:1";
    this.W = 1200; this.H = this.square ? 1200 : 820;
    this.build();
  }

  Figure.prototype.build = function () {
    var self = this, W = this.W, H = this.H;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", role: "img",
      "aria-label": "Technical drawing of the AURA napping table: a wooden table with a 60 by 60 cm " +
        "acrylic window in its top, cups standing on the window, and underneath an ultra-short-throw " +
        "projector that lights the window and a camera that reads a marker under each cup." }, this.root);
    svg.style.display = "block";
    this.svg = svg;
    // Background panel, so the figure stands apart from the page (square corners, no border).
    var panelAttr = this.root.getAttribute("data-panel");
    var panel = panelAttr === "dark" ? C.band : panelAttr === "light" ? C.surface : null;
    if (panel) el("rect", { x: -5000, y: -5000, width: 10000, height: 10000, fill: panel }, svg);
    // On the darker panel, the faces that used the band colour step one shade lighter.
    var onDark = panel === C.band;

    // Fit the model into the frame (leave room for labels unless they are hidden).
    var all = [];
    PARTS.forEach(function (p) { if (p.type === "box") boxFaces(p.b).forEach(function (f) { all = all.concat(f.pts); }); });
    CUPS.forEach(function (c) { all.push({ x: c.x, y: TOP_Y + 14, z: c.z }); });
    var minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    all.forEach(function (p) { var q = rot(p); minX = Math.min(minX, q.x); maxX = Math.max(maxX, q.x); minY = Math.min(minY, q.y); maxY = Math.max(maxY, q.y); });
    var padX = this.labels ? 300 : 60, padY = this.labels ? 60 : 60;
    var scale = Math.min((W - 2 * padX) / (maxX - minX), (H - 2 * padY) / (maxY - minY));
    var cx = W / 2 - (minX + maxX) / 2 * scale, cy = H / 2 + (minY + maxY) / 2 * scale;
    function S(p) { var q = rot(p); return { x: cx + q.x * scale, y: cy - q.y * scale }; }
    this.S = S;
    function poly(pts) { return pts.map(function (p) { var s = S(p); return s.x.toFixed(1) + "," + s.y.toFixed(1); }).join(" "); }
    function visible(f) { return rot(f.n).z < 0; }               // face points towards the viewer

    var FILL = onDark ? { top: C.surface, front: C.surface, side: C.bg } : { top: C.surface, front: C.bg, side: C.band };
    PARTS.forEach(function (part) {
      if (part.type === "box" || part.type === "slab") {
        var faces = part.type === "box" ? boxFaces(part.b) : slabFaces();
        faces.forEach(function (f) {
          if (!visible(f)) return;
          var fill = FILL[f.shade], stroke = C.ink, op = 1;
          if (part.kind === "dark") { fill = f.shade === "top" ? "#4A3A42" : C.ink; }
          if (part.kind === "acrylic") { fill = f.shade === "top" ? C.lapisPale : C.lapisPale; op = 0.55; stroke = C.lapisLight; }
          el("polygon", { points: poly(f.pts), fill: fill, "fill-opacity": op, stroke: stroke,
            "stroke-width": 1, "stroke-linejoin": "round" }, svg);
        });
      }
      if (part.type === "light") {
        // Projector light: a pale wedge from the lens to the window.
        var pts = [PROJ_LENS, { x: WIN.x0, y: TOP_Y, z: WIN.z0 }, { x: WIN.x1, y: TOP_Y, z: WIN.z0 },
                   { x: WIN.x1, y: TOP_Y, z: WIN.z1 }, { x: WIN.x0, y: TOP_Y, z: WIN.z1 }].map(S);
        // Convex hull of the projected points, so the wedge is one clean shape.
        // (From this angle the solid tabletop hides the light, so only the lens is drawn.)
        var lens = S(PROJ_LENS);
        self.projLens = el("circle", { cx: lens.x, cy: lens.y, r: 4, fill: C.lapisLight }, svg);
      }
      if (part.type === "rays") {
        var cam = S(CAM);
        self.rays = CUPS.map(function (c) {
          var e = S({ x: c.x, y: TOP_Y, z: c.z });
          return { a: cam, b: e, node: el("line", { x1: cam.x, y1: cam.y, x2: cam.x, y2: cam.y,
            stroke: C.lapis, "stroke-width": 1.4, "stroke-dasharray": "5 5" }, svg) };
        });
        self.camLens = el("circle", { cx: cam.x, cy: cam.y, r: 4.5, fill: C.lapisLight }, svg);
      }
      if (part.type === "markers") {
        self.markers = CUPS.map(function (c) {
          var s = 1.6, y = TOP_Y + TOP_T - 0.75;
          return el("polygon", { points: poly([{ x: c.x - s, y: y, z: c.z - s }, { x: c.x + s, y: y, z: c.z - s },
            { x: c.x + s, y: y, z: c.z + s }, { x: c.x - s, y: y, z: c.z + s }]), fill: C.lapis }, svg);
        });
      }
      if (part.type === "cups") {
        // Draw the farthest cup first.
        CUPS.slice().sort(function (a, b) { return rot(b).z - rot(a).z; }).forEach(function (c) {
          cupFaces(c).filter(visible).sort(function (a, b) {
            function dz(f) { var s = 0; f.pts.forEach(function (p) { s += rot(p).z; }); return s / f.pts.length; }
            return dz(b) - dz(a);
          }).forEach(function (f) {
            el("polygon", { points: poly(f.pts), fill: f.shade === "cupTop" ? "#4A3A42" : C.ink,
              stroke: C.ink, "stroke-width": 0.6 }, svg);
          });
        });
      }
    });

    if (this.labels) this.addLabels(svg, S);
    if (this.square) {
      // Square crop around the drawing's own outline, with a margin.
      var bx0 = 1e9, bx1 = -1e9, by0 = 1e9, by1 = -1e9;
      all.forEach(function (p) { var s2 = S(p); bx0 = Math.min(bx0, s2.x); bx1 = Math.max(bx1, s2.x); by0 = Math.min(by0, s2.y); by1 = Math.max(by1, s2.y); });
      var size = Math.max(bx1 - bx0, by1 - by0) * 1.08;
      svg.setAttribute("viewBox", ((bx0 + bx1) / 2 - size / 2) + " " + ((by0 + by1) / 2 - size / 2) + " " + size + " " + size);
    }
  };

  // Callout labels with thin leader lines, and two dimension lines.
  Figure.prototype.addLabels = function (svg, S) {
    var self = this;
    var g = el("g", {}, svg);
    function label(lines, anchorPt, tx, ty, align) {
      var a = S(anchorPt);
      var lx = align === "end" ? tx + 8 : tx - 8;
      el("line", { x1: a.x, y1: a.y, x2: lx, y2: ty - 5, stroke: C.muted, "stroke-width": 1 }, g);
      el("circle", { cx: a.x, cy: a.y, r: 2.5, fill: C.muted }, g);
      lines.forEach(function (s, i) {
        var t = el("text", { x: tx, y: ty + i * 20, "font-size": 15, fill: i === 0 ? C.ink : C.muted,
          "text-anchor": align === "end" ? "end" : "start" }, g);
        t.style.fontFamily = SANS; t.textContent = s;
      });
    }
    var W = this.W;
    label(["Acrylic plate", "60 × 60 cm tracked area"], { x: WIN.x1 - 8, y: TOP_Y + TOP_T, z: WIN.z0 + 4 }, W - 270, 330, "start");
    label(["Cups on coasters", "a marker under each cup"], { x: CUPS[2].x, y: TOP_Y + 12, z: CUPS[2].z }, W - 270, 170, "start");
    label(["Projector", "lights the plate from below"], { x: 6, y: 56, z: 40 }, 250, 300, "end");
    label(["Camera", "reads the markers from below"], CAM, 330, 700, "end");

  };

  // Monotone-chain convex hull (2D), used for the projector light.
  function hull(pts) {
    pts = pts.slice().sort(function (a, b) { return a.x - b.x || a.y - b.y; });
    function cross(o, a, b) { return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); }
    var lo = [], up = [];
    pts.forEach(function (p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); });
    pts.slice().reverse().forEach(function (p) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); });
    up.pop(); lo.pop();
    return lo.concat(up);
  }

  // The one moment of motion: light on, then the camera's lines of sight reach each cup.
  var END = 4.2;
  Figure.prototype.render = function (t) {
    this.projLens.setAttribute("opacity", 0.3 + 0.7 * phase(t, 0.4, 1.2));
    var self = this;
    this.rays.forEach(function (r, i) {
      var p = phase(t, 1.6 + i * 0.35, 2.6 + i * 0.35);
      r.node.setAttribute("x2", lerp(r.a.x, r.b.x, p)); r.node.setAttribute("y2", lerp(r.a.y, r.b.y, p));
      r.node.setAttribute("opacity", p > 0 ? 1 : 0);
      self.markers[i].setAttribute("opacity", phase(t, 2.5 + i * 0.35, 2.9 + i * 0.35));
    });
  };

  // ---------- 5. Play once, then "Replay" ----------
  function setup(root) {
    var fig = new Figure(root);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || root.getAttribute("data-static") === "true") { fig.t = END; fig.render(END); return fig; }
    fig.t = 0; fig.render(0);
    root.style.position = "relative";
    // Tiles (square) play once with no "Replay" link: a tile is usually a link itself.
    var showReplay = root.getAttribute("data-aspect") !== "1:1";
    var btn = document.createElement("button");
    btn.type = "button"; btn.textContent = "Replay"; btn.setAttribute("aria-label", "Replay the animation");
    btn.style.cssText = "position:absolute;right:0;top:0;background:none;border:none;padding:8px 4px;font:15px " + SANS +
      ";color:" + C.lapis + ";text-decoration:underline;text-underline-offset:3px;cursor:pointer;visibility:hidden;";
    if (showReplay) root.appendChild(btn);
    var raf = null;
    function play() {
      var start = null; btn.style.visibility = "hidden";
      if (raf) cancelAnimationFrame(raf);
      function tick(now) {
        if (start === null) start = now;
        fig.t = Math.min((now - start) / 1000, END);
        fig.render(fig.t);
        if (fig.t < END) raf = requestAnimationFrame(tick); else btn.style.visibility = "visible";
      }
      raf = requestAnimationFrame(tick);
    }
    btn.addEventListener("click", play);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); play(); } });
      }, { threshold: 0.5 });
      io.observe(root);
    } else play();
    return fig;
  }

  function init() {
    window.__auraFigures = [];
    var figs = document.querySelectorAll('[data-fig="aura"]');
    for (var i = 0; i < figs.length; i++) window.__auraFigures.push(setup(figs[i]));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
