/*
 * Cognitive Maps of Flavour: schematic figure (simulated data, not real participants)
 *
 * Usage:
 *   <script src="cogmaps-data.js"></script>
 *   <div data-fig="cogmaps"></div>                                  animated figure
 *   <div data-fig="cogmaps" data-aspect="1:1"></div>   square tile, animated once (no Replay link)
 *   <script src="cogmaps.js" defer></script>
 *
 * The figure plays once when it scrolls into view, stops on its final frame and shows
 * "Replay". With "reduce motion" switched on, the final frame is shown without animation.
 */
(function () {
  "use strict";

  // ---------- 1. Design tokens ("Zuza's signature") ----------
  var C = {
    bg: "#F5F3F0", surface: "#FBFAF8", ink: "#2A1A22", muted: "#675D62", line: "#CFCBC6",
    wine: "#7A1F3D", wine50: "#B88996", lapis: "#1A2C6E",
  };
  var MAP_COLOURS = [C.wine, C.wine50];                  // Map 1, Map 2
  var SANS = "'Instrument Sans', -apple-system, 'Segoe UI', Arial, sans-serif";
  var SERIF = "'Newsreader', Georgia, serif";

  // ---------- 2. Helpers ----------
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, p) { return a + (b - a) * p; }
  function phase(t, s, e) {                              // eased 0..1 between two moments
    var p = clamp((t - s) / (e - s), 0, 1);
    return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  }
  function window01(t, s, e, fade) {                     // 1 inside [s, e], fading in and out
    fade = fade || 0.4;
    return Math.min(phase(t, s - fade, s), 1 - phase(t, e, e + fade));
  }
  function hex(c) { var n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function mix(a, b, p) {
    var A = hex(a), B = hex(b);
    return "rgb(" + Math.round(lerp(A[0], B[0], p)) + "," + Math.round(lerp(A[1], B[1], p)) + "," +
      Math.round(lerp(A[2], B[2], p)) + ")";
  }
  var NS = "http://www.w3.org/2000/svg";
  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function text(parent, str, o) {
    var t = el("text", { "font-size": o.size || 16, fill: o.colour || C.ink,
      "text-anchor": o.anchor || "start", x: o.x || 0, y: o.y || 0 }, parent);
    t.style.fontFamily = o.serif ? SERIF : SANS;
    if (o.italic) t.style.fontStyle = "italic";
    if (o.weight) t.style.fontWeight = o.weight;
    t.textContent = str;
    return t;
  }

  // ---------- 3. Shared player: play once on view, then "Replay" ----------
  function Player(root, fig, end) {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    fig.render(reduce || root.getAttribute("data-static") === "true" ? end : 0);
    if (reduce || root.getAttribute("data-static") === "true") { fig.t = end; return; }
    root.style.position = "relative";
    var btn = document.createElement("button");
    btn.type = "button"; btn.textContent = "Replay";
    btn.setAttribute("aria-label", "Replay the animation");
    btn.style.cssText = "position:absolute;right:0;top:0;background:none;border:none;padding:8px 4px;" +
      "font:15px " + SANS + ";color:" + C.lapis + ";text-decoration:underline;text-underline-offset:3px;" +
      "cursor:pointer;visibility:hidden;";
    // Square tiles play once with no "Replay" link (a tile is usually a link itself).
    if (root.getAttribute("data-aspect") !== "1:1") root.appendChild(btn);
    var raf = null;
    function play() {
      var start = null; btn.style.visibility = "hidden";
      if (raf) cancelAnimationFrame(raf);
      function tick(now) {
        if (start === null) start = now;
        fig.t = Math.min((now - start) / 1000, end);
        fig.render(fig.t);
        if (fig.t < end) raf = requestAnimationFrame(tick); else btn.style.visibility = "visible";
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
  }

  // ---------- 4. Graph drawing shared by options 1 and 2 ----------
  // Builds the edges (all 105 pairs) and nodes of one map.
  function GraphLayer(parent, D, m) {
    var g = el("g", {}, parent), self = this;
    this.g = g; this.m = m; this.W = D.weights[m];
    this.edges = [];
    for (var i = 0; i < D.n; i++) for (var j = i + 1; j < D.n; j++) {
      this.edges.push({ i: i, j: j, w: this.W[i][j],
        node: el("line", { "stroke-linecap": "round" }, g) });
    }
    this.nodes = [];
    for (var k = 0; k < D.n; k++) {
      this.nodes.push(el("circle", { r: 8.5, fill: MAP_COLOURS[m], stroke: C.surface, "stroke-width": 2 }, g));
    }
    // simil: 0 = plain distance lines (all equal), 1 = similarity-weighted lines
    this.draw = function (pos, simil, lineAlpha, edgeScale, radius) {
      edgeScale = edgeScale === undefined ? 1 : edgeScale;
      self.edges.forEach(function (e) {
        var a = pos[e.i], b = pos[e.j], w = e.w;
        var width = lerp(0.8, 0.4 + 5.5 * Math.pow(w, 1.4), simil) * edgeScale;
        var op = lerp(0.55, 0.04 + 0.9 * w, simil);
        e.node.setAttribute("x1", a.x); e.node.setAttribute("y1", a.y);
        e.node.setAttribute("x2", b.x); e.node.setAttribute("y2", b.y);
        e.node.setAttribute("stroke", mix(C.line, MAP_COLOURS[m], simil));
        e.node.setAttribute("stroke-width", width);
        e.node.setAttribute("stroke-opacity", op * lineAlpha);
      });
      self.nodes.forEach(function (n, k) {
        n.setAttribute("cx", pos[k].x); n.setAttribute("cy", pos[k].y);
        n.setAttribute("r", radius || 8.5);
      });
    };
  }

  // ---------- 5. The figure ----------
  function OptionMethod(root, D) {
    var W = 1200, H = 660, self = this;
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", role: "img",
      "aria-label": "Schematic with simulated data. Two maps of the same 15 wines, placed on square " +
        "sheets, become weighted graphs in which closer wines are joined by stronger links. The graphs " +
        "settle into groups, and the second map is then rotated and scaled onto the first, with dashed " +
        "lines joining the same wine in both maps." }, root);
    svg.style.display = "block";
    this.svg = svg;
    // Square tile (data-aspect="1:1"): crop the viewBox to the final, aligned overlay.
    // Use it with data-static="true" so it shows the final frame without text.
    if (root.getAttribute("data-aspect") === "1:1") {
      svg.setAttribute("viewBox", "350 60 500 500");
      svg.setAttribute("aria-label", "Schematic with simulated data: two weighted graphs of the same " +
        "15 wines, one aligned onto the other, with dashed lines joining the same wine in both.");
    }

    // Geometry: two square panels side by side; at the end both move to the centre.
    var PW = 460, top = 80;
    var panelX = [80, 660], centreX = (W - PW) / 2;
    // Square tile: both maps start in the centre (inside the crop), so the whole sequence is visible.
    if (root.getAttribute("data-aspect") === "1:1") panelX = [centreX, centreX];
    var sheetH = PW * D.sheet[1] / D.sheet[0];            // square sheet: 60 x 60 cm
    var layoutSize = 420, layoutTop = top + (sheetH - layoutSize) / 2;

    this.sheets = [0, 1].map(function () {
      return el("rect", { width: PW, height: sheetH, y: top, fill: C.surface, stroke: C.line, "stroke-width": 1 }, svg);
    });
    var gResid = el("g", {}, svg);
    // Map 2 is drawn first so Map 1 sits on top in the overlay.
    var layers = [];
    layers[1] = new GraphLayer(svg, D, 1);
    layers[0] = new GraphLayer(svg, D, 0);
    this.resid = [];
    for (var i = 0; i < D.n; i++) {
      this.resid.push(el("line", { stroke: C.ink, "stroke-width": 1.2, "stroke-dasharray": "3 4" }, gResid));
    }
    this.titles = [0, 1].map(function (m) {
      return text(svg, "Map " + (m + 1), { size: 26, serif: true, colour: MAP_COLOURS[m], y: 52 });
    });
    // Two measures under each panel (small muted label above the value).
    var labels = [["Communities", "communities"], ["Modularity", "modularity"]];
    this.facts = [0, 1].map(function (m) {
      var g = el("g", {}, svg);
      labels.forEach(function (lab, k) {
        var x = panelX[m] + k * 170;
        text(g, lab[0], { size: 14, colour: C.muted, x: x, y: top + sheetH + 48 });
        text(g, String(D.measures[m][lab[1]]), { size: 24, colour: C.ink, x: x, y: top + sheetH + 80 });
      });
      return g;
    });

    function napPos(m, i, px) {
      var p = D.napping[m][i];
      return { x: px + p[0] * PW, y: top + (1 - p[1]) * sheetH };
    }
    function layPos(m, i, px, aligned) {
      var p = aligned ? D.layoutAligned[m][i] : D.layout[m][i];
      var ox = px + (PW - layoutSize) / 2;
      return { x: ox + p[0] * layoutSize, y: layoutTop + (1 - p[1]) * layoutSize };
    }

    this.render = function (t) {
      var dist = phase(t, 1.2, 2.4);          // distance lines appear
      var simil = phase(t, 3.0, 4.4);         // ... become similarity links
      var settle = phase(t, 4.9, 6.9);        // nodes move to the graph layout; sheet fades
      var facts = phase(t, 7.3, 8.1) * (1 - phase(t, 9.3, 9.9));
      var merge = phase(t, 9.6, 12.2);        // panels move together; Map 2 aligns
      var resid = phase(t, 12.2, 13.2);       // dashed lines between the same wine

      [0, 1].forEach(function (m) {
        var px = lerp(panelX[m], centreX, merge);
        self.sheets[m].setAttribute("x", px);
        self.sheets[m].setAttribute("opacity", 1 - settle);
        var pos = [];
        for (var i = 0; i < D.n; i++) {
          var a = napPos(m, i, px), b = layPos(m, i, px, false), c = layPos(m, i, px, true);
          var p1 = { x: lerp(a.x, b.x, settle), y: lerp(a.y, b.y, settle) };
          pos.push({ x: lerp(p1.x, c.x, merge), y: lerp(p1.y, c.y, merge) });
        }
        self.positions = self.positions || [];
        self.positions[m] = pos;
        layers[m].draw(pos, simil, dist, 1 - 0.35 * merge, lerp(6.5, 8.5, settle));
        self.titles[m].setAttribute("x", px);
        self.titles[m].setAttribute("opacity", 1 - merge);
        self.facts[m].setAttribute("opacity", facts);
      });
      for (var i = 0; i < D.n; i++) {
        var a = self.positions[0][i], b = self.positions[1][i], r = self.resid[i];
        r.setAttribute("x1", a.x); r.setAttribute("y1", a.y);
        r.setAttribute("x2", b.x); r.setAttribute("y2", b.y);
        r.setAttribute("opacity", resid);
      }
    };
    this.end = 13.4;
  }

  // ---------- 8. Start every figure on the page ----------
  function init() {
    var D = window.COGMAPS_DATA;
    if (!D) return;
    window.__cogFigures = [];
    var figs = document.querySelectorAll('[data-fig="cogmaps"]');
    for (var i = 0; i < figs.length; i++) {
      var root = figs[i];
      var fig = new OptionMethod(root, D);
      fig.t = 0;
      window.__cogFigures.push(fig);
      Player(root, fig, fig.end);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
