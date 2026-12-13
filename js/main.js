// Skill map: a radial cloud. Four areas branch from the centre and each splits into skills.
// Node size = how much I have used a skill across all projects.
// Pick a project to light up the skills it used: bigger and bolder for the main part of my work.
// Data: one value per project per skill, in the order of PROJECTS.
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
    ["Mechanical", [
      ["SolidWorks CAD",                  [2, 2, 2, 0, 0, 1, 2, 0]],
      ["FEA",                             [2, 0, 0, 0, 0, 0, 0, 0]],
      ["Design for manufacture",          [2, 1, 2, 0, 0, 2, 1, 0]],
      ["3D printing",                     [2, 2, 2, 0, 0, 2, 2, 0]],
      ["Laser cutting and CNC milling",   [0, 0, 1, 0, 0, 0, 0, 0]],
      ["Silicone moulding",               [1, 0, 0, 0, 0, 0, 0, 0]],
      ["Electroplating",                  [0, 2, 0, 0, 0, 0, 0, 0]],
      ["Lean manufacturing (5S, SMED)",   [0, 0, 0, 0, 0, 0, 0, 2]]
    ]],
    ["Management", [
      ["Leading a team",                  [2, 0, 2, 0, 0, 0, 0, 0]],
      ["Project management",              [2, 0, 2, 1, 0, 0, 0, 0]],
      ["Technical presenting",            [2, 0, 2, 2, 1, 0, 0, 0]],
      ["Root cause analysis",             [1, 0, 1, 0, 0, 0, 2, 2]]
    ]],
    ["Software", [
      ["Python",                          [0, 0, 0, 0, 2, 0, 0, 0]],
      ["Computer vision (YOLOv8)",        [0, 0, 0, 0, 2, 0, 0, 0]],
      ["Optimisation and Monte Carlo",    [0, 0, 2, 0, 2, 0, 0, 0]],
      ["MATLAB",                          [0, 0, 2, 0, 0, 0, 0, 0]],
      ["Machine learning (design)",       [0, 0, 0, 2, 1, 0, 0, 0]],
      ["Test data analysis",              [1, 2, 1, 0, 2, 0, 0, 0]]
    ]],
    ["Electronics", [
      ["Circuit design",                  [1, 2, 2, 2, 0, 0, 1, 0]],
      ["Schematic and PCB (KiCad)",       [0, 2, 1, 0, 0, 0, 0, 0]],
      ["Embedded C/C++",                  [0, 2, 0, 1, 0, 0, 0, 0]],
      ["Sensors and signal conditioning", [1, 2, 0, 2, 0, 0, 0, 0]],
      ["HV and power electronics",        [1, 2, 0, 0, 0, 0, 1, 2]],
      ["Functional safety",               [0, 0, 0, 2, 0, 0, 0, 1]],
      ["Commissioning and fault finding", [0, 1, 1, 0, 0, 0, 2, 2]]
    ]]
  ];

  var NS = "http://www.w3.org/2000/svg";
  var W = 1100, H = 600, CX = W / 2, CY = H / 2, R = 272, R1 = 120, YR = 262;
  // which areas sit on which side of the circle, top to bottom
  var SIDES = [[1, [0, 1]], [-1, [3, 2]]];
  var skills = [], cats = [], pills = [], chips = [];
  var locked = -1;

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function f(n) { return n.toFixed(1); }

  // ---------- the radial map ----------
  function buildSvg() {
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "group", "aria-label": "Skill map: four areas of skills branching from the centre", class: "net" });

    // a faint point cloud behind everything (fixed seed so it never changes)
    var seed = 11, gCloud = el("g", { class: "cloud" }, svg);
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < 260; i++) {
      var t = rnd() * 2 * Math.PI, rr = 30 + Math.sqrt(rnd()) * (R - 14);
      el("circle", { cx: f(CX + rr * Math.cos(t)), cy: f(CY + rr * Math.sin(t)), r: f(0.7 + rnd() * 1.5) }, gCloud);
    }
    el("circle", { cx: CX, cy: CY, r: R1, class: "ring" }, svg);
    el("circle", { cx: CX, cy: CY, r: R, class: "ring" }, svg);

    var gEdges = el("g", { class: "edges" }, svg);
    var gNodes = el("g", { class: "nodes" }, svg);

    // skills sit round the circle, evenly spaced top to bottom on each side so the labels never collide
    var byGroup = [];
    SIDES.forEach(function (side) {
      var dir = side[0], gs = side[1];
      var n = gs.reduce(function (k, gi) { return k + GROUPS[gi][1].length; }, 0) + (gs.length - 1);
      var step = 2 * YR / (n - 1), slot = 0;
      gs.forEach(function (gi, j) {
        if (j) slot++;
        byGroup[gi] = [];
        GROUPS[gi][1].forEach(function (sk, k) {
          var y = CY - YR + step * slot++;
          var dy = y - CY, x = CX + dir * (Math.sqrt(Math.max(R * R - dy * dy, 0)) + (k % 2 ? 10 : -6));
          var sum = sk[1].reduce(function (u, v) { return u + v; }, 0);
          var s = { name: sk[0], v: sk[1], x: x, y: y, dir: dir, g: gi, r: 4 + 0.8 * sum };
          byGroup[gi].push(s);
        });
      });
    });
    GROUPS.forEach(function (g, gi) { byGroup[gi].forEach(function (s) { skills.push(s); }); });

    // each area's hub sits on the inner ring, pointing at the middle of its skills
    GROUPS.forEach(function (g, gi) {
      var list = byGroup[gi], mx = 0, my = 0;
      list.forEach(function (s) { mx += s.x; my += s.y; });
      mx = mx / list.length - CX; my = my / list.length - CY;
      var m = Math.sqrt(mx * mx + my * my);
      cats.push({ name: g[0], x: CX + R1 * mx / m, y: CY + R1 * my / m, dir: list[0].dir });
    });

    cats.forEach(function (c) {
      c.edge = el("path", { d: "M" + CX + " " + CY + "L" + f(c.x) + " " + f(c.y), class: "e1" }, gEdges);
    });
    skills.forEach(function (s) {
      var c = cats[s.g];
      var d = "M" + f(c.x) + " " + f(c.y) + "C" + f(c.x + c.dir * 70) + " " + f(c.y) + " " +
        f(s.x - s.dir * 70) + " " + f(s.y) + " " + f(s.x) + " " + f(s.y);
      s.edge = el("path", { d: d, class: "e2" }, gEdges);
    });

    skills.forEach(function (s, i) {
      var g = el("g", { class: "snode", tabindex: "0", "data-i": i }, gNodes);
      s.dot = el("circle", { cx: f(s.x), cy: f(s.y), r: f(s.r) }, g);
      var t = el("text", { x: f(s.x + s.dir * (s.r + 9)), y: f(s.y), dy: "0.35em", "text-anchor": s.dir > 0 ? "start" : "end" }, g);
      t.textContent = s.name;
      s.el = g;
    });

    cats.forEach(function (c) {
      var w = c.name.length * 8.6 + 32;
      var g = el("g", { class: "cnode" }, gNodes);
      el("rect", { x: f(c.x - w / 2), y: f(c.y - 17), width: f(w), height: 34, rx: 17 }, g);
      var t = el("text", { x: f(c.x), y: f(c.y), dy: "0.35em", "text-anchor": "middle" }, g);
      t.textContent = c.name;
      c.el = g;
    });
    el("circle", { cx: CX, cy: CY, r: 7, class: "hub" }, gNodes);
    return svg;
  }

  // ---------- highlighting ----------
  function clear() {
    host.classList.remove("focus");
    skills.forEach(function (s) { s.el.classList.remove("on", "on2"); s.edge.classList.remove("on", "on2"); });
    cats.forEach(function (c) { c.el.classList.remove("on"); c.edge.classList.remove("on"); });
    pills.forEach(function (b) { b.classList.remove("on", "hint", "hint2"); });
    chips.forEach(function (c) { c.c.classList.remove("on", "on2"); });
  }

  function showProject(pi) {
    clear();
    host.classList.add("focus");
    pills[pi].classList.add("on");
    skills.forEach(function (s, i) {
      var v = s.v[pi];
      if (!v) return;
      var k = v === 2 ? "on2" : "on";
      s.el.classList.add(k); s.edge.classList.add(k);
      cats[s.g].el.classList.add("on"); cats[s.g].edge.classList.add("on");
      chips[i].c.classList.add(k);
    });
    var p = PROJECTS[pi];
    link.href = p[1];
    link.textContent = (p[1].indexOf("projects/") === 0 ? "Open the " + p[0] + " page" : "Read more") + " →";
    link.hidden = false;
  }

  function showSkill(si) {
    clear();
    host.classList.add("focus");
    var s = skills[si];
    s.el.classList.add("on2"); s.edge.classList.add("on2");
    cats[s.g].el.classList.add("on"); cats[s.g].edge.classList.add("on");
    s.v.forEach(function (v, pi) { if (v) pills[pi].classList.add(v === 2 ? "hint2" : "hint"); });
  }

  function restore() {
    if (locked >= 0) showProject(locked);
    else { clear(); link.hidden = true; }
  }

  // ---------- build ----------
  var bar = document.createElement("div");
  bar.className = "pills";
  PROJECTS.forEach(function (p, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = p[0];
    b.addEventListener("mouseenter", function () { showProject(i); });
    b.addEventListener("mouseleave", restore);
    b.addEventListener("focus", function () { showProject(i); });
    b.addEventListener("blur", restore);
    b.addEventListener("click", function () {
      locked = locked === i ? -1 : i;
      b.setAttribute("aria-pressed", locked === i ? "true" : "false");
      pills.forEach(function (x, j) { if (j !== i) x.setAttribute("aria-pressed", "false"); });
      restore();
    });
    b.setAttribute("aria-pressed", "false");
    bar.appendChild(b);
    pills.push(b);
  });
  var link = document.createElement("a");
  link.className = "pill-link";
  link.hidden = true;

  var svg = buildSvg();

  // narrow screens: the same skills as chips, grouped by area
  var groupsEl = document.createElement("div");
  groupsEl.className = "chip-groups";
  var si = 0;
  GROUPS.forEach(function (g) {
    var box = document.createElement("div");
    var h = document.createElement("h4");
    h.textContent = g[0];
    box.appendChild(h);
    g[1].forEach(function (s) {
      var c = document.createElement("span");
      c.className = "chip";
      c.textContent = s[0];
      box.appendChild(c);
      chips.push({ c: c, i: si++ });
    });
    groupsEl.appendChild(box);
  });

  host.appendChild(bar);
  host.appendChild(link);
  host.appendChild(svg);
  host.appendChild(groupsEl);

  skills.forEach(function (s, i) {
    s.el.addEventListener("mouseenter", function () { showSkill(i); });
    s.el.addEventListener("mouseleave", restore);
    s.el.addEventListener("focus", function () { showSkill(i); });
    s.el.addEventListener("blur", restore);
  });
})();
