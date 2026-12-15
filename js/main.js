// Skill map: a radial cloud in three layers.
// Centre -> four areas (coloured) -> skills -> the specific methods and tools behind each skill.
// Skill dot size = how much I have used it across all projects.
// Pick a project to light up what it used: solid and larger for the main part of my work.
// Skill values: one per project, in the order of PROJECTS. 2 = main part of my work, 1 = used, or done with the team.
// Each specific skill lists the projects (by index) where I used it.
(function () {
  var host = document.getElementById("skillnet");
  if (!host) return;

  var PROJECTS = [
    ["Durham Heart", "projects/durham-heart"],
    ["Ion thruster", "projects/ion-thruster"],
    ["Climbing robot", "projects/pipe-climbing-robot"],
    ["Traffic optimiser", "projects/traffic-optimiser"],
    ["H₂ safety controller", "projects/hydrogen-safety-controller"],
    ["AECOM", "about#experience"],
    ["Racing drone", "#other"],
    ["Siemens Energy", "about#experience"],
    ["Coursework", "#other"]
  ];
  //                                       Heart Thr Robot Traf H2 AECOM Drone Siem CW
  // [area, colour, side (1 right, -1 left), skills]; areas on each side run top to bottom.
  // A specific skill with no projects ([]) is one I have but no project on this site shows.
  var TREE = [
    ["Mechanical", "#d9541e", 1, [
      ["CAD",                    [2, 2, 2, 0, 0, 2, 2, 0, 0], [["SolidWorks assemblies", [0, 2]], ["Parametric global variables", [0]], ["FEA", [0]], ["Studio renders", [2]], ["AutoCAD", [5]], ["Revit", [5]]]],
      ["Design for manufacture", [2, 1, 2, 0, 0, 2, 1, 0, 0], [["3D printing (FDM)", [0, 1, 2, 5, 6]], ["SLA resin printing", []], ["Rapid prototyping", [0, 1, 2]], ["Silicone moulding", [0]], ["Jigs and fixtures", [5]]]],
      ["Workshop processes",     [0, 2, 1, 0, 0, 0, 0, 0, 0], [["Laser cutting", [2]], ["CNC milling", [2]], ["Metal machining", []], ["Electroplating", [1]]]],
      ["Magnetic design",        [2, 0, 0, 0, 0, 0, 0, 0, 0], [["Passive magnetic alignment", [0]], ["Slotted magnet bars", [0]]]],
      ["Testing and lab work",   [2, 2, 0, 0, 0, 0, 0, 0, 0], [["Mock circulatory loop", [0]], ["Load-cell thrust stand", [1]], ["Mechanical lab equipment", []]]],
      ["Lean manufacturing",     [0, 0, 0, 0, 0, 0, 0, 2, 0], [["5S", [7]], ["SMED changeovers", [7]], ["TIMWOODS waste analysis", [7]]]]
    ]],
    ["Management", "#7d4fae", 1, [
      ["Leading a team",         [2, 0, 2, 0, 0, 0, 0, 0, 1], [["Mechanical team of 40+", [0]], ["Weekly design sessions", [0]], ["Six-person design team", [2]], ["Electronics coursework group", [8]], ["Mentoring first-years", [0]]]],
      ["Project management",     [2, 0, 2, 0, 1, 0, 0, 0, 0], [["Splitting work across sub-teams", [0]], ["Weighted design matrix", [4]], ["Risk matrix", [4]], ["Cross-functional teamwork", []]]],
      ["Technical presenting",   [2, 0, 2, 1, 2, 0, 0, 0, 0], [["Judges' Q&A at ISMCS", [0]], ["Lecture at Wuhan University", [0]], ["Best Presentation, IMechE", [2]], ["Feasibility review", [4]], ["Outreach talks", [0]]]],
      ["Root cause analysis",    [1, 0, 1, 0, 0, 0, 2, 2, 0], [["Sealing after water damage", [6]], ["Electrical fault finding", [7]]]],
      ["Grants and reports",     [2, 0, 0, 0, 0, 0, 0, 0, 1], [["IMechE grant, £750", [0]], ["Competition report", [0]], ["Technical reports", [8]]]]
    ]],
    ["Electronics", "#2f6db5", -1, [
      ["Circuit design",         [1, 2, 2, 0, 2, 0, 1, 0, 2], [["LTspice simulation", [8]], ["Class-AB amplifiers", [8]], ["Differential amplifiers", [4]], ["KiCad schematics and PCBs", [1, 2]]]],
      ["Embedded C/C++",         [0, 2, 0, 0, 1, 0, 0, 0, 0], [["Arduino", [1]], ["Trimmed-mean filtering", [1]], ["Drift compensation", [1]], ["CAN messaging", [4]]]],
      ["Digital logic",          [0, 0, 0, 0, 0, 0, 0, 0, 0], [["Verilog", []], ["Icarus Verilog testbenches", []]]],
      ["Sensors",                [1, 2, 0, 0, 2, 0, 0, 0, 0], [["Load cells (HX711)", [1]], ["Hydrogen sensors", [4]], ["Flow sensors", [0]]]],
      ["Test and measurement",   [0, 1, 0, 0, 0, 0, 0, 0, 0], [["Oscilloscopes", []], ["Data acquisition", [1]], ["Signal processing", [1]], ["Soldering and wiring", []]]],
      ["Power electronics and HV", [1, 2, 0, 0, 1, 0, 1, 2, 1], [["25 kV supply", [1]], ["Wireless power (TET)", [0]], ["Three-phase networks", [8]], ["Buck converters", [4]]]],
      ["Functional safety",      [0, 0, 0, 0, 2, 0, 0, 1, 0], [["Fail-safe valve logic", [4]], ["Sensor voting", [4]]]],
      ["Commissioning",          [0, 1, 1, 0, 0, 0, 2, 2, 0], [["Fuel cells and inverters", [7]], ["Resistance checks", [7]]]]
    ]],
    ["Software", "#23917f", -1, [
      ["Python",                 [0, 0, 0, 2, 0, 0, 0, 0, 2], [["OpenCV video processing", [3]], ["NumPy phasor solver", [8]], ["Markov-chain simulation", [8]]]],
      ["MATLAB",                 [0, 0, 2, 0, 0, 0, 0, 0, 2], [["Torque and speed model", [2]], ["Regression models", [8]]]],
      ["Optimisation",           [0, 0, 2, 2, 0, 0, 0, 0, 1], [["Particle swarm", [3]], ["Monte Carlo", [3, 8]], ["Parameter sweeps", [2]]]],
      ["Statistics and data",    [1, 2, 1, 2, 0, 0, 0, 0, 2], [["Distribution fitting", [3]], ["Kolmogorov-Smirnov tests", [3, 8]], ["Adjusted R²", [8]]]],
      ["Machine learning",       [0, 0, 0, 1, 2, 0, 0, 0, 0], [["Computer vision (YOLOv8)", [3]], ["Sensor-health model", [4]]]]
    ]]
  ];

  var NS = "http://www.w3.org/2000/svg";
  var W = 1300, SH = 18, R1 = 100, R2 = 205, R3 = 395, GAP_S = 0.8, GAP_G = 1.8, PAD = 36;
  var areas = [], skills = [], leaves = [], pills = [], locked = null, H, CX = W / 2, CY;

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function f(n) { return n.toFixed(1); }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }

  // ---------- data ----------
  TREE.forEach(function (a, ai) {
    var A = { name: a[0], col: a[1], dir: a[2], skills: [], i: ai };
    areas.push(A);
    a[3].forEach(function (sk) {
      var S = { name: sk[0], v: sk[1], a: ai, leaves: [], i: skills.length };
      skills.push(S); A.skills.push(S);
      sk[2].forEach(function (lf) {
        var L = { name: lf[0], p: lf[1], s: S.i, a: ai, i: leaves.length };
        leaves.push(L); S.leaves.push(L);
      });
    });
  });

  // ---------- layout ----------
  // The outer layer is spaced evenly top to bottom on each side, so no two labels can touch.
  var spans = {};
  [1, -1].forEach(function (dir) {
    var u = 0;
    areas.filter(function (A) { return A.dir === dir; }).forEach(function (A, j) {
      if (j) u += GAP_G;
      A.skills.forEach(function (S, k) {
        if (k) u += GAP_S;
        S.leaves.forEach(function (L) { L.u = u; u += 1; });
      });
    });
    spans[dir] = (u - 1) * SH;
  });
  H = Math.max(spans[1], spans[-1]) + 2 * PAD;
  CY = H / 2;

  // Outer layer on a slightly tall ellipse; the middle ring follows the outer layer's spacing, squeezed
  // towards the centre, so the skills stay evenly spread too. Radii are staggered so it reads as a cloud.
  var YR = Math.max(spans[1], spans[-1]) / 2, RY = YR + 34, KS = 0.62;
  var JIT = [0, 14, -8, 6, -13, 10, -3];
  leaves.forEach(function (L, n) {
    var dir = areas[L.a].dir, y = CY - spans[dir] / 2 + L.u * SH, dy = y - CY;
    var dx = R3 * Math.sqrt(Math.max(1 - (dy / RY) * (dy / RY), 0)) + JIT[n % JIT.length];
    L.dir = dir; L.x = CX + dir * dx; L.y = y;
  });
  skills.forEach(function (S, n) {
    var dir = areas[S.a].dir, my = sum(S.leaves.map(function (L) { return L.y - CY; })) / S.leaves.length;
    var dy = my * KS, ry = RY * KS, r = R2 + (n % 2 ? 22 : -14);
    S.dir = dir; S.y = CY + dy; S.x = CX + dir * r * Math.sqrt(Math.max(1 - (dy / ry) * (dy / ry), 0.04));
    S.r = 4.5 + 0.55 * sum(S.v);
  });
  // keep each outer dot clear of any skill label at about the same height (labels run outwards)
  function textW(t, px) { return t.length * px * 0.53; }
  leaves.forEach(function (L) {
    var need = 0;
    skills.forEach(function (S) {
      if (S.dir === L.dir && Math.abs(S.y - L.y) < 19) need = Math.max(need, Math.abs(S.x - CX) + S.r + 7 + textW(S.name, 15) + 18);
    });
    if (Math.abs(L.x - CX) < need) L.x = CX + L.dir * need;
  });
  areas.forEach(function (A) {
    var mx = sum(A.skills.map(function (S) { return Math.abs(S.x - CX); })) / A.skills.length;
    var my = sum(A.skills.map(function (S) { return S.y - CY; })) / A.skills.length;
    var t = Math.atan2(my, mx);
    A.x = CX + A.dir * R1 * Math.cos(t); A.y = CY + R1 * Math.sin(t);
  });

  // ---------- drawing ----------
  function buildSvg() {
    var svg = el("svg", { viewBox: "0 0 " + W + " " + f(H), role: "group", class: "net",
      "aria-label": "Skill map: four areas branching into skills, and each skill into the specific methods and tools behind it" });

    // a faint point cloud, tinted by the nearest area (fixed seed so it never changes)
    var seed = 19, gCloud = el("g", { class: "cloud" }, svg);
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < 420; i++) {
      var th = rnd() * 2 * Math.PI, rr = 24 + Math.sqrt(rnd()) * (R3 + 6);
      var x = CX + rr * Math.cos(th), y = CY + rr * Math.sin(th) * RY / (R3 + 6);
      var best = areas[0], bd = 1e9;
      areas.forEach(function (A) { var d = (A.x - x) * (A.x - x) + (A.y - y) * (A.y - y); if (d < bd) { bd = d; best = A; } });
      el("circle", { cx: f(x), cy: f(y), r: f(0.8 + rnd() * 1.8), fill: best.col }, gCloud);
    }

    var gEdges = el("g", { class: "edges" }, svg);
    var gNodes = el("g", { class: "nodes" }, svg);

    // trunks: no dot in the middle. Each leaves the centre level, so the two on each side share one stem
    // and the stems meet in a single line, then curves to its area and arrives level with the skill edges.
    // The colour fades in from a neutral grey at the centre.
    var defs = el("defs", {}, svg);
    areas.forEach(function (A) {
      var id = "trunk" + A.i, dx = Math.abs(A.x - CX);
      var g = el("linearGradient", { id: id, gradientUnits: "userSpaceOnUse", x1: CX, y1: f(CY), x2: f(A.x), y2: f(A.y) }, defs);
      el("stop", { offset: "0", "stop-color": "#b9b9b4" }, g);
      el("stop", { offset: "0.25", "stop-color": "#b9b9b4" }, g);
      el("stop", { offset: "1", "stop-color": A.col }, g);
      A.edge = el("path", { class: "e0", style: "--c:" + A.col + ";stroke:url(#" + id + ")",
        d: "M" + f(CX - A.dir * 1) + " " + f(CY) + "C" + f(CX + A.dir * dx * 0.6) + " " + f(CY) + " " +
          f(A.x - A.dir * dx * 0.55) + " " + f(A.y) + " " + f(A.x) + " " + f(A.y) }, gEdges);
    });
    skills.forEach(function (S) {
      var A = areas[S.a];
      S.edge = el("path", { class: "e1", style: "--c:" + A.col, d: "M" + f(A.x) + " " + f(A.y) + "C" + f(A.x + A.dir * 50) + " " + f(A.y) + " " +
        f(S.x - S.dir * 50) + " " + f(S.y) + " " + f(S.x) + " " + f(S.y) }, gEdges);
    });
    leaves.forEach(function (L) {
      var S = skills[L.s];
      L.edge = el("path", { class: "e2", style: "--c:" + areas[L.a].col, d: "M" + f(S.x) + " " + f(S.y) + "C" + f(S.x + S.dir * 75) + " " + f(S.y) + " " +
        f(L.x - L.dir * 80) + " " + f(L.y) + " " + f(L.x) + " " + f(L.y) }, gEdges);
    });

    function node(cls, o, r, col, label, lx, ly, anchor) {
      var g = el("g", { class: "node " + cls, style: "--c:" + col }, gNodes);
      el("circle", { cx: f(o.x), cy: f(o.y), r: f(r) }, g);
      var t = el("text", { x: f(lx), y: f(ly), dy: "0.35em", "text-anchor": anchor }, g);
      t.textContent = label;
      g.setAttribute("aria-label", label);
      o.el = g;
    }
    leaves.forEach(function (L) {
      node("lnode", L, 3.4, areas[L.a].col, L.name, L.x + L.dir * 9, L.y, L.dir > 0 ? "start" : "end");
    });
    skills.forEach(function (S) {
      node("snode", S, S.r, areas[S.a].col, S.name, S.x + S.dir * (S.r + 7), S.y, S.dir > 0 ? "start" : "end");
    });
    areas.forEach(function (A) {
      var up = A.y < CY;
      node("anode", A, 12, A.col, A.name, A.x, A.y + (up ? -27 : 28), "middle");
    });

    svg.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".node")) { locked = null; syncPressed(-1); restoreNow(); }
    });
    return svg;
  }

  // ---------- highlighting ----------
  function all() { return areas.concat(skills, leaves); }
  function clear() {
    host.classList.remove("focus");
    all().forEach(function (o) { o.el.classList.remove("on", "on2"); o.edge.classList.remove("on", "on2"); });
    pills.forEach(function (b) { b.classList.remove("on", "is-hint", "is-hint2"); });
    link.hidden = true;
  }
  function lightArea(A) { A.el.classList.add("on"); A.edge.classList.add("on"); }
  function lightSkill(S, k) {
    if (k === "on" && S.el.classList.contains("on2")) return;
    S.el.classList.add(k); S.edge.classList.add(k);
    lightArea(areas[S.a]);
  }
  function lightLeaf(L, k) {
    L.el.classList.add(k || "on"); L.edge.classList.add("on");
    lightSkill(skills[L.s], "on");
  }
  function hintPills(list, k) { list.forEach(function (pi) { pills[pi].classList.add(k); }); }

  function showProject(pi) {
    clear(); host.classList.add("focus");
    pills[pi].classList.add("on");
    skills.forEach(function (S) { var v = S.v[pi]; if (v) lightSkill(S, v === 2 ? "on2" : "on"); });
    leaves.forEach(function (L) { if (L.p.indexOf(pi) >= 0) lightLeaf(L); });
    var p = PROJECTS[pi];
    link.href = p[1];
    link.textContent = (p[1].indexOf("projects/") === 0 ? "Open the " + p[0] + " page" : "Read more") + " →";
    link.hidden = false;
  }
  function showSkill(S) {
    clear(); host.classList.add("focus");
    lightSkill(S, "on2");
    S.leaves.forEach(function (L) { lightLeaf(L); });
    S.v.forEach(function (v, pi) { if (v) pills[pi].classList.add(v === 2 ? "is-hint2" : "is-hint"); });
  }
  function showLeaf(L) {
    clear(); host.classList.add("focus");
    lightLeaf(L, "on2");
    hintPills(L.p, "is-hint2");
  }
  function showArea(A) {
    clear(); host.classList.add("focus");
    lightArea(A);
    A.skills.forEach(function (S) {
      lightSkill(S, "on");
      S.leaves.forEach(function (L) { lightLeaf(L); });
      S.v.forEach(function (v, pi) { if (v) pills[pi].classList.add("is-hint"); });
    });
  }
  function restoreNow() { clearTimeout(restoreT); if (locked) locked(); else clear(); }
  // Leaving a dot waits a moment before clearing, so sliding between close dots does not flash the map.
  var restoreT;
  function restore() { clearTimeout(restoreT); restoreT = setTimeout(restoreNow, 110); }
  function syncPressed(pi) { pills.forEach(function (b, j) { b.setAttribute("aria-pressed", j === pi ? "true" : "false"); }); }

  // ---------- build ----------
  var bar = document.createElement("div");
  bar.className = "pills";
  PROJECTS.forEach(function (p, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = p[0];
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("mouseenter", function () { clearTimeout(restoreT); showProject(i); });
    b.addEventListener("mouseleave", restore);
    b.addEventListener("focus", function () { showProject(i); });
    b.addEventListener("blur", restore);
    b.addEventListener("click", function () {
      var on = b.getAttribute("aria-pressed") !== "true";
      locked = on ? function () { showProject(i); } : null;
      syncPressed(on ? i : -1);
      restoreNow();
    });
    bar.appendChild(b);
    pills.push(b);
  });
  var link = document.createElement("a");
  link.className = "pill-link";
  link.hidden = true;

  var scroller = document.createElement("div");
  scroller.className = "net-scroll";
  scroller.appendChild(buildSvg());

  host.appendChild(bar);
  host.appendChild(link);
  host.appendChild(scroller);

  function bind(o, show) {
    var fn = function () { clearTimeout(restoreT); show(o); };
    o.el.addEventListener("mouseenter", fn);
    o.el.addEventListener("mouseleave", restore);
    o.el.addEventListener("focus", fn);
    o.el.addEventListener("blur", restore);
    o.el.addEventListener("click", function () {
      locked = locked && locked.o === o ? null : fn;
      if (locked) locked.o = o;
      syncPressed(-1);
      restoreNow();
    });
  }
  areas.forEach(function (A) { bind(A, showArea); });
  skills.forEach(function (S) { bind(S, showSkill); });
  leaves.forEach(function (L) { bind(L, showLeaf); });

  // on narrow screens the map scrolls sideways: start in the middle
  function centre() { scroller.scrollLeft = (scroller.scrollWidth - scroller.clientWidth) / 2; }
  centre();
  window.addEventListener("load", centre);
})();
