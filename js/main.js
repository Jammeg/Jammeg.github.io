// Skill map: projects in the middle, skills branching out to each side.
// Hover (or tap) a project to see the skills it used, or a skill to see where it was used.
// Data: for each skill, one value per project, in the order of PROJECTS below.
// 2 = main part of my work, 1 = used, or done with the team, 0 = not used.
(function () {
  var host = document.getElementById("skillnet");
  if (!host) return;

  var PROJECTS = [
    ["Durham Heart", "projects/durham-heart.html"],
    ["Ion thruster", "projects/ion-thruster.html"],
    ["Climbing robot", "projects/pipe-climbing-robot.html"],
    ["H₂ safety controller", "projects/hydrogen-safety-controller.html"],
    ["Traffic optimiser", "projects/traffic-optimiser.html"],
    ["AECOM jig", "#other"],
    ["Racing drone", "#other"],
    ["Siemens Energy", "about.html#experience"]
  ];

  //                                    Heart Thrust Robot H2  Traffic AECOM Drone Siemens
  var GROUPS = [
    ["Electronics", "left", [
      ["Circuit design",                  [1, 2, 2, 2, 0, 0, 1, 0]],
      ["Schematic and PCB (KiCad)",       [0, 2, 1, 0, 0, 0, 0, 0]],
      ["Embedded C/C++",                  [0, 2, 0, 1, 0, 0, 0, 0]],
      ["Sensors and signal conditioning", [1, 2, 0, 2, 0, 0, 0, 0]],
      ["HV and power electronics",        [1, 2, 0, 0, 0, 0, 1, 2]],
      ["Functional safety",               [0, 0, 0, 2, 0, 0, 0, 1]],
      ["Commissioning and fault finding", [0, 1, 1, 0, 0, 0, 2, 2]]
    ]],
    ["Software and analysis", "left", [
      ["Python",                          [0, 0, 0, 0, 2, 0, 0, 0]],
      ["Computer vision (YOLOv8)",        [0, 0, 0, 0, 2, 0, 0, 0]],
      ["Optimisation and Monte Carlo",    [0, 0, 2, 0, 2, 0, 0, 0]],
      ["MATLAB",                          [0, 0, 2, 0, 0, 0, 0, 0]],
      ["Machine learning (design)",       [0, 0, 0, 2, 1, 0, 0, 0]],
      ["Test data analysis",              [1, 2, 1, 0, 2, 0, 0, 0]]
    ]],
    ["Mechanical and manufacturing", "right", [
      ["SolidWorks CAD",                  [2, 2, 2, 0, 0, 1, 2, 0]],
      ["FEA",                             [2, 0, 0, 0, 0, 0, 0, 0]],
      ["Design for manufacture",          [2, 1, 2, 0, 0, 2, 1, 0]],
      ["3D printing",                     [2, 2, 2, 0, 0, 2, 2, 0]],
      ["Laser cutting and CNC milling",   [0, 0, 1, 0, 0, 0, 0, 0]],
      ["Silicone moulding",               [1, 0, 0, 0, 0, 0, 0, 0]],
      ["Electroplating",                  [0, 2, 0, 0, 0, 0, 0, 0]],
      ["Lean manufacturing (5S, SMED)",   [0, 0, 0, 0, 0, 0, 0, 2]]
    ]],
    ["People", "right", [
      ["Leading a team",                  [2, 0, 2, 0, 0, 0, 0, 0]],
      ["Technical presenting",            [2, 0, 2, 2, 1, 0, 0, 0]],
      ["Root cause analysis",             [1, 0, 1, 0, 0, 0, 2, 2]]
    ]]
  ];

  // Where each project sits in the central cluster (clockwise from the top), chosen so that
  // electronics-heavy projects face the electronics side and mechanical ones the other.
  var SLOT = [0, 7, 1, 6, 5, 2, 3, 4];

  var NS = "http://www.w3.org/2000/svg";
  var W = 1200, H = 660, CX = 600, CY = 330;
  var skills = [], edges = [], pnodes = [];

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // ---------- wide layout: SVG network ----------
  function buildSvg() {
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "group", "aria-label": "Skill map: projects linked to the skills they used", class: "net" });
    var gEdges = el("g", { class: "edges" }, svg);
    var gSkills = el("g", { class: "skills" }, svg);
    var gProj = el("g", { class: "projects" }, svg);

    // projects on an ellipse in the middle
    PROJECTS.forEach(function (p, i) {
      var a = -Math.PI / 2 + SLOT[i] * Math.PI / 4;
      var x = CX + 128 * Math.cos(a), y = CY + 156 * Math.sin(a);
      var g = el("a", { href: p[1], class: "pnode", "data-i": i }, gProj);
      var w = p[0].length * 7.6 + 30;
      el("rect", { x: x - w / 2, y: y - 16, width: w, height: 32, rx: 16 }, g);
      var t = el("text", { x: x, y: y + 5, "text-anchor": "middle" }, g);
      t.textContent = p[0];
      pnodes.push({ g: g, x: x, y: y, w: w });
    });

    // skills on two arcs, one each side, with a gap between groups
    ["left", "right"].forEach(function (side) {
      var gs = GROUPS.filter(function (g) { return g[1] === side; });
      var slots = gs.reduce(function (n, g) { return n + g[2].length; }, 0) + gs.length - 1;
      var k = 0, sgn = side === "left" ? -1 : 1;
      gs.forEach(function (grp, gi) {
        if (gi > 0) k++;
        grp[2].forEach(function (s, si) {
          var t = (-64 + 128 * (k + 0.5) / slots) * Math.PI / 180;
          var x = CX + sgn * 335 * Math.cos(t), y = CY + 292 * Math.sin(t);
          var anchor = side === "left" ? "end" : "start";
          if (si === 0) {
            var hdr = el("text", { x: x + sgn * 14, y: y - 20, "text-anchor": anchor, class: "grp" }, gSkills);
            hdr.textContent = grp[0].toUpperCase();
          }
          var g = el("g", { class: "snode", tabindex: "0", "data-i": skills.length }, gSkills);
          el("circle", { cx: x, cy: y, r: 5.5 }, g);
          var tx = el("text", { x: x + sgn * 14, y: y + 4.5, "text-anchor": anchor }, g);
          tx.textContent = s[0];
          skills.push({ name: s[0], v: s[1], x: x, y: y, g: g, side: sgn });
          k++;
        });
      });
    });

    // edges: curves from the edge of the project pill to the skill node
    skills.forEach(function (s, si) {
      s.v.forEach(function (v, pi) {
        if (!v) return;
        var p = pnodes[pi];
        var x0 = p.x + s.side * p.w / 2, y0 = p.y;
        var mx = (x0 + s.x) / 2;
        var d = "M" + x0.toFixed(1) + " " + y0.toFixed(1) + "C" + mx.toFixed(1) + " " + y0.toFixed(1) + " " +
                mx.toFixed(1) + " " + s.y.toFixed(1) + " " + s.x.toFixed(1) + " " + s.y.toFixed(1);
        var e = el("path", { d: d, class: v === 2 ? "main" : "part" }, gEdges);
        edges.push({ e: e, p: pi, s: si, v: v });
      });
    });

    return svg;
  }

  function clear() {
    host.classList.remove("focus");
    edges.forEach(function (x) { x.e.classList.remove("on"); });
    skills.forEach(function (s) { s.g.classList.remove("on", "on2"); });
    pnodes.forEach(function (p) { p.g.classList.remove("on"); });
  }

  function showProject(pi) {
    clear();
    host.classList.add("focus");
    pnodes[pi].g.classList.add("on");
    edges.forEach(function (x) {
      if (x.p !== pi) return;
      x.e.classList.add("on");
      skills[x.s].g.classList.add(x.v === 2 ? "on2" : "on");
    });
  }

  function showSkill(si) {
    clear();
    host.classList.add("focus");
    skills[si].g.classList.add("on2");
    edges.forEach(function (x) {
      if (x.s !== si) return;
      x.e.classList.add("on");
      pnodes[x.p].g.classList.add("on");
    });
  }

  // ---------- narrow layout: project buttons and skill chips ----------
  function buildChips() {
    var wrap = document.createElement("div");
    wrap.className = "chipnet";
    var pr = document.createElement("div");
    pr.className = "chip-projects";
    var groups = document.createElement("div");
    groups.className = "chip-groups";
    var link = document.createElement("a");
    link.className = "chip-link";
    var chips = [];

    GROUPS.forEach(function (g) {
      var box = document.createElement("div");
      box.innerHTML = "<h4>" + g[0] + "</h4>";
      g[2].forEach(function (s) {
        var c = document.createElement("span");
        c.className = "chip";
        c.textContent = s[0];
        box.appendChild(c);
        chips.push({ c: c, v: s[1] });
      });
      groups.appendChild(box);
    });

    var btns = PROJECTS.map(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = p[0];
      b.addEventListener("click", function () {
        var on = !b.classList.contains("on");
        btns.forEach(function (x) { x.classList.remove("on"); });
        wrap.classList.toggle("focus", on);
        chips.forEach(function (c) {
          c.c.classList.remove("on", "on2");
          if (on && c.v[i]) c.c.classList.add(c.v[i] === 2 ? "on2" : "on");
        });
        if (on) {
          b.classList.add("on");
          link.href = p[1];
          link.textContent = (p[1].indexOf("projects/") === 0 ? "Open the project page" : "Read more") + " →";
          link.style.display = "";
        } else {
          link.style.display = "none";
        }
      });
      pr.appendChild(b);
      return b;
    });
    link.style.display = "none";
    wrap.appendChild(pr);
    wrap.appendChild(link);
    wrap.appendChild(groups);
    return wrap;
  }

  // ---------- build and wire up ----------
  var svg = buildSvg();
  var chipsView = buildChips();
  host.appendChild(svg);
  host.appendChild(chipsView);

  var touch = false;
  host.addEventListener("pointerdown", function (e) { touch = e.pointerType !== "mouse"; });

  pnodes.forEach(function (p, i) {
    p.g.addEventListener("mouseenter", function () { showProject(i); });
    p.g.addEventListener("focus", function () { showProject(i); });
    p.g.addEventListener("click", function (e) {
      // on touch screens the first tap shows the links, the second opens the project
      if (touch && !p.g.classList.contains("on")) { e.preventDefault(); showProject(i); }
    });
  });
  skills.forEach(function (s, i) {
    s.g.addEventListener("mouseenter", function () { showSkill(i); });
    s.g.addEventListener("focus", function () { showSkill(i); });
    s.g.addEventListener("click", function () { showSkill(i); });
  });
  svg.addEventListener("mouseleave", clear);
  svg.addEventListener("focusout", function (e) { if (!svg.contains(e.relatedTarget)) clear(); });
})();
