/* Madar — renderer */
(function () {
  "use strict";
  var C = window.CONFIG || {};
  var LK = C.storageKey || "madar-lang";
  var lang = localStorage.getItem(LK) || C.defaultLang || "ar";
  var data = null;
  var page = document.body.getAttribute("data-page") || "home";
  var NAV = ["home", "projects", "units", "about", "contact"];
  var I = {
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<path d="M5 4h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    wa: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z"/><path d="M9 8.5c0 3 2.5 5.5 5.5 5.5.8 0 1.2-.7 1.2-1.2l-1.8-.9-.9.9c-1.2-.4-2.3-1.5-2.7-2.7l.9-.9-.9-1.8c-.5 0-1.3.4-1.3 1.1Z"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h6"/>',
    key: '<circle cx="8" cy="15" r="3.4"/><path d="M10.4 12.6 20 3M17 6l2 2M14 9l2 2"/>',
    build: '<path d="M4 20V9l8-5 8 5v11z"/><path d="M9 20v-6h6v6"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[n] || I.doc) + "</svg>"; }
  function t(p) { var a = p.split("."), v = data; for (var i = 0; i < a.length; i++) { if (v == null) return ""; v = v[a[i]]; } return v == null ? "" : v; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function waLink(txt) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(txt); }
  function href(k) { return k === "home" ? "index.html" : k + ".html"; }
  function tel() { return "tel:" + (C.phone || "").replace(/\s/g, ""); }

  function chrome() {
    var top = document.getElementById("site-top");
    if (top) {
      top.innerHTML = '<div class="wrap">' +
        '<a class="brand" href="index.html"><b>' + esc(t("brand.nameAr")) + '</b><span>' + esc(t("brand.name")) + '</span></a>' +
        '<nav class="nav" aria-label="Main">' + NAV.map(function (k) {
          return '<a href="' + href(k) + '"' + (page === k ? ' aria-current="page"' : "") + ">" + esc(t("nav." + k)) + "</a>";
        }).join("") + "</nav>" +
        '<div class="top-end">' +
          '<a class="tel num phn" href="' + tel() + '">' + esc(C.phone || "") + "</a>" +
          '<button class="lang" type="button" id="langBtn">' + (lang === "ar" ? "EN" : "ع") + "</button>" +
        "</div></div>";
      var lb = document.getElementById("langBtn");
      if (lb) lb.addEventListener("click", function () { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem(LK, lang); load(); });
    }
    var foot = document.getElementById("site-foot");
    if (foot) {
      foot.innerHTML = '<div class="wrap"><div class="cols">' +
        '<div><a class="brand" href="index.html"><b>' + esc(t("brand.nameAr")) + '</b><span>' + esc(t("brand.name")) + "</span></a>" +
          '<p style="margin-top:16px;max-width:36ch">' + esc(t("foot.about")) + "</p>" +
          '<p style="margin-top:18px"><span class="demo-tag">' + esc(t("foot.demo")) + "</span></p></div>" +
        '<div><h4>' + esc(t("foot.linksH")) + "</h4>" + NAV.map(function (k) {
          return '<a href="' + href(k) + '">' + esc(t("nav." + k)) + "</a>";
        }).join("") + '<a href="case-study.html">' + (lang === "ar" ? "دراسة الحالة" : "Case study") + "</a></div>" +
        '<div><h4>' + esc(t("foot.contactH")) + "</h4>" +
          '<a class="num phn" href="' + tel() + '">' + esc(C.phone || "") + "</a>" +
          '<a href="' + waLink(t("js.waIntro")) + '" target="_blank" rel="noopener">WhatsApp</a>' +
          "<span>" + esc(t("contact.addr")) + "</span>" +
          "<span>" + esc(t("contact.hours.0.d")) + " · " + esc(t("contact.hours.0.t")) + "</span></div>" +
        "</div>" +
        '<div class="base"><span>© ' + new Date().getFullYear() + " " + esc(t("brand.nameAr")) + " — " + esc(t("foot.rights")) + "</span><span>" + esc(t("foot.demo")) + "</span></div></div>";
    }
    var m = document.getElementById("mcta");
    if (m) {
      m.innerHTML = '<a class="btn btn-line" href="' + tel() + '">' + esc(t("cta.call")) + "</a>" +
        '<a class="btn btn-brass" href="' + waLink(t("js.waIntro")) + '" target="_blank" rel="noopener">' + esc(t("cta.wa")) + "</a>";
    }
  }

  function pageHead(key) {
    return '<section class="phead"><div class="wrap">' +
      '<div class="crumbs">' + esc(t("nav." + key)) + " · " + esc(t("brand.name")) + "</div>" +
      "<h1>" + esc(t(key + ".h")) + "</h1><p>" + esc(t(key + ".p")) + "</p></div></section>";
  }

  function unitRow(u) {
    return '<div class="row" data-type="' + esc(u.type) + '">' +
      '<div class="t"><b>' + esc(u.name) + "</b><span>" + esc(u.project) + "</span></div>" +
      '<div class="v num">' + esc(u.area) + "<small>" + esc(t("units.areaU")) + "</small></div>" +
      '<div class="v num">' + esc(u.beds) + "<small>" + esc(t("units.bedsU")) + "</small></div>" +
      '<div class="v num">' + esc(u.price) + "<small>" + esc(t("units.priceU")) + "</small></div>" +
      '<a class="go" href="' + waLink(t("js.unitTpl").replace("{unit}", u.name).replace("{project}", u.project)) + '" target="_blank" rel="noopener">' + esc(t("cta.ask")) + "</a>" +
    "</div>";
  }
  function unitsTable() {
    return '<div class="rhd"><span>' + esc(t("units.colName")) + "</span><span>" + esc(t("units.colArea")) + "</span><span>" + esc(t("units.colBeds")) + "</span><span>" + esc(t("units.colPrice")) + "</span><span></span></div>" +
      '<div id="unitRows">' + (t("units.items") || []).map(unitRow).join("") + "</div>";
  }

  function projCard(p) {
    return '<a class="proj" href="units.html"><span class="code">' + esc(p.code) + "</span>" +
      "<h3>" + esc(p.name) + "</h3><p>" + esc(p.desc) + "</p>" +
      '<div class="meta"><span>' + esc(p.city) + "</span><span>·</span>" + esc(p.status) + '<span>·</span>' + esc(p.delivery) + "</div></a>";
  }

  function contactForm() {
    var opts = (t("contact.interestOpts") || []).map(function (o) { return "<option>" + esc(o) + "</option>"; }).join("");
    return '<form class="form" id="cForm" novalidate>' +
      '<div class="f-row">' +
        '<div><label for="fName">' + esc(t("contact.name")) + '</label><input id="fName" type="text" placeholder="' + esc(t("contact.namePh")) + '"></div>' +
        '<div><label for="fPhone">' + esc(t("contact.phone")) + '</label><input id="fPhone" type="tel" dir="ltr" placeholder="' + esc(t("contact.phonePh")) + '"></div>' +
      "</div>" +
      '<div><label for="fInt">' + esc(t("contact.interest")) + '</label><select id="fInt">' + opts + "</select></div>" +
      '<div><label for="fMsg">' + esc(t("contact.msg")) + '</label><textarea id="fMsg" rows="3" placeholder="' + esc(t("contact.msgPh")) + '"></textarea></div>' +
      '<p class="sum" id="cSum"></p>' +
      '<button class="btn btn-brass btn-full" type="submit">' + esc(t("cta.send")) + "</button>" +
      '<p class="err" id="cErr"></p></form>';
  }

  function wireForm() {
    var f = document.getElementById("cForm");
    if (!f) return;
    var n = document.getElementById("fName"), p = document.getElementById("fPhone"),
      i = document.getElementById("fInt"), m = document.getElementById("fMsg"),
      s = document.getElementById("cSum"), e = document.getElementById("cErr");
    function build() {
      var out = t("js.summaryTpl").replace("{name}", n.value.trim() || "…").replace("{interest}", i.value);
      if (m.value.trim()) out += "\n" + m.value.trim();
      s.textContent = t("contact.summary") + "\n" + out;
      return out;
    }
    ["input", "change"].forEach(function (ev) { f.addEventListener(ev, build); });
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!n.value.trim()) { e.textContent = t("js.required"); e.style.display = "block"; n.focus(); return; }
      e.style.display = "none";
      window.open(waLink(t("js.waIntro") + "\n" + build()), "_blank", "noopener");
    });
    build();
  }


  function calcSection() {
    var items = t("units.items") || [];
    function priceNum(s) {
      var v = parseFloat(String(s).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/[^0-9.]/g, "")) || 0;
      if (/مليون|million|M\b/i.test(s)) v *= 1000000;
      else if (/ألف|thousand|K\b/i.test(s)) v *= 1000;
      return Math.round(v);
    }
    return '<section class="calc" id="calc" data-unit="' + esc(t("calc.unit")) + '" data-msg-hdr="' + esc(t("calc.msgHdr")) + '"' +
      ' data-unit-l="' + esc(t("calc.unitL")) + '" data-down-l="' + esc(t("calc.downL")) + '" data-years-l="' + esc(t("calc.yearsL")) + '"' +
      ' data-monthly-l="' + esc(t("calc.monthlyL")) + '"><div class="wrap"><div class="calc-in">' +
      '<div class="calc-hd"><span class="kicker">' + esc(t("calc.kicker")) + "</span><h2>" + esc(t("calc.h")) + "</h2><p>" + esc(t("calc.p")) + "</p></div>" +
      '<div class="calc-bd">' +
      '<div class="calc-f"><span class="calc-l">' + esc(t("calc.unitL")) + '</span><div class="calc-opts" id="ecUnits">' +
      items.map(function (u, i) {
        return '<button type="button" data-price="' + priceNum(u.price) + '" data-name="' + esc(u.name) + '"' + (i === 0 ? ' class="on"' : "") + ">" +
          esc(u.name) + "<small>" + esc(u.area) + " " + esc(t("units.areaU")) + " · " + esc(u.price) + " " + esc(t("units.priceU")) + "</small></button>";
      }).join("") + "</div></div>" +
      '<label class="calc-f"><span class="calc-l">' + esc(t("calc.downL")) + '<b id="ecDownOut">20%</b></span>' +
      '<input type="range" id="ecDown" min="10" max="50" step="5" value="20" aria-label="' + esc(t("calc.downL")) + '"></label>' +
      '<div class="calc-f"><span class="calc-l">' + esc(t("calc.yearsL")) + '</span><div class="calc-opts" id="ecYears">' +
      '<button type="button" data-years="3">3</button><button type="button" class="on" data-years="5">5</button></div></div>' +
      '<div class="calc-rows"><div><span>' + esc(t("calc.downAmtL")) + '</span><b id="ecDownAmt">—</b></div>' +
      "<div><span>" + esc(t("calc.restL")) + '</span><b id="ecRest">—</b></div></div>' +
      '<div class="calc-out"><span>' + esc(t("calc.monthlyL")) + '</span><b id="ecMonthly">0</b><small>' + esc(t("calc.unit")) + "</small></div>" +
      '<a class="btn btn-brass calc-cta" id="ecCta" href="#" target="_blank" rel="noopener">' + esc(t("calc.cta")) + "</a>" +
      '<p class="calc-note">' + esc(t("calc.note")) + "</p>" +
      "</div></div></div></section>";
  }
  var R = {};
  R.home = function () {
    return '<section class="hero"><div class="wrap"><div class="hero-grid">' +
      '<div><span class="kicker">' + esc(t("home.kicker")) + "</span>" +
        "<h1>" + t("home.h1") + "</h1>" +
        '<p class="lead">' + esc(t("home.lead")) + "</p>" +
        '<div class="hero-actions"><a class="btn" href="units.html">' + esc(t("cta.viewUnits")) + "</a>" +
        '<a class="btn btn-line" href="projects.html">' + esc(t("cta.viewProjects")) + "</a></div></div>" +
      '<div class="panel"><div class="panel-h"><span>' + esc(t("home.panelH")) + "</span><span class=\"lat\">2026</span></div>" +
        (t("home.panel") || []).map(function (r) {
          return '<div class="panel-row"><i>' + esc(r.k) + "</i><b>" + esc(r.n) + "</b><span>" + esc(r.s) + "</span></div>";
        }).join("") + "</div>" +
      "</div></div>" +
      '<div class="strip">' + (t("home.stats") || []).map(function (s) {
        return '<div class="cell"><b class="num">' + esc(s.v) + "</b><span>" + esc(s.label) + "</span></div>";
      }).join("") + "</div></section>" +
      calcSection() +
      '<section class="section"><div class="wrap"><div class="sect">' +
        '<div class="sect-label"><span class="kicker">' + esc(t("home.projK")) + "</span><h2>" + esc(t("home.projH")) + "</h2><p>" + esc(t("home.projP")) + "</p>" +
          '<p style="margin-top:20px"><a class="link" href="projects.html">' + esc(t("cta.allProjects")) + "</a></p></div>" +
        '<div class="projects">' + (t("projects.items") || []).slice(0, 4).map(projCard).join("") + "</div>" +
      "</div></div></section>" +
      '<section class="section"><div class="wrap"><div class="sect">' +
        '<div class="sect-label"><span class="kicker">' + esc(t("home.unitsK")) + "</span><h2>" + esc(t("home.unitsH")) + "</h2><p>" + esc(t("home.unitsP")) + "</p>" +
          '<p style="margin-top:20px"><a class="link" href="units.html">' + esc(t("cta.allUnits")) + "</a></p></div>" +
        "<div>" + unitsTable() + "</div>" +
      "</div></div></section>" +
      '<section class="section dark"><div class="wrap"><div class="sect">' +
        '<div class="sect-label"><span class="kicker">' + esc(t("home.howK")) + "</span><h2>" + esc(t("home.howH")) + "</h2></div>" +
        '<div class="strip" style="border:1px solid rgba(245,240,230,.2)">' + (t("home.how") || []).map(function (s, idx) {
          return '<div class="cell" style="border-color:rgba(245,240,230,.2)"><b class="lat" style="font-size:15px;color:var(--brass-l)">0' + (idx + 1) + "</b><b style=\"font-size:21px;color:var(--bone);margin-top:10px\">" + esc(s.t) + '</b><span style="color:#B9C4BE">' + esc(s.d) + "</span></div>";
        }).join("") + "</div></div></div></section>";
  };

  R.projects = function () {
    return pageHead("projects") + '<section class="section"><div class="wrap">' +
      '<div class="projects">' + (t("projects.items") || []).map(projCard).join("") + "</div>" +
      '<p style="margin-top:26px;font-size:13.5px;color:var(--muted)">' + esc(t("projects.note")) + "</p>" +
      "</div></section>" +
      '<section class="section"><div class="wrap"><div class="sect">' +
        '<div class="sect-label"><span class="kicker">' + esc(t("home.unitsK")) + "</span><h2>" + esc(t("home.unitsH")) + "</h2></div>" +
        "<div>" + unitsTable() + "</div></div></div></section>";
  };

  R.units = function () {
    var f = t("units.filters") || [];
    return pageHead("units") + '<section class="section"><div class="wrap">' +
      '<div class="filters" id="uFilters">' + f.map(function (x, i) {
        return '<button class="chip' + (i === 0 ? " on" : "") + '" type="button" data-f="' + esc(x.id) + '">' + esc(x.label) + "</button>";
      }).join("") + "</div>" +
      unitsTable() +
      '<p style="margin-top:26px;font-size:13.5px;color:var(--muted)">' + esc(t("units.note")) + "</p>" +
      "</div></section>" +
      '<section class="section"><div class="wrap cgrid"><div>' +
        "<h2 style=\"font-size:26px\">" + esc(t("units.helpH")) + "</h2><p style=\"margin-top:12px;color:var(--muted)\">" + esc(t("units.helpP")) + "</p>" +
        '<div style="display:flex;gap:10px;margin-top:22px;flex-wrap:wrap">' +
        '<a class="btn btn-brass" href="' + waLink(t("js.waIntro")) + '" target="_blank" rel="noopener">' + esc(t("cta.wa")) + "</a>" +
        '<a class="btn btn-line" href="' + tel() + '">' + esc(t("cta.call")) + "</a></div></div>" +
        "<div>" + contactForm() + "</div></div></section>";
  };

  R.about = function () {
    return pageHead("about") + '<section class="section"><div class="wrap"><div class="sect">' +
      '<div class="sect-label"><span class="kicker">' + esc(t("about.storyK")) + "</span><h2>" + esc(t("about.storyH")) + "</h2></div>" +
      "<div><p style=\"font-size:17px\">" + esc(t("about.storyP")) + "</p>" +
      '<p style="margin-top:16px;color:var(--muted)">' + esc(t("about.storyP2")) + "</p></div>" +
      "</div></div></section>" +
      '<section class="section"><div class="wrap"><div class="sect">' +
        '<div class="sect-label"><span class="kicker">' + esc(t("about.valK")) + "</span><h2>" + esc(t("about.valH")) + "</h2></div>" +
        '<div class="team">' + (t("about.vals") || []).map(function (v) {
          return '<div class="mem"><span class="ini">' + esc(v.k) + "</span><b>" + esc(v.t) + "</b><p>" + esc(v.d) + "</p></div>";
        }).join("") + "</div></div></div></section>" +
      '<section class="section"><div class="wrap"><div class="sect">' +
        '<div class="sect-label"><span class="kicker">' + esc(t("about.teamK")) + "</span><h2>" + esc(t("about.teamH")) + "</h2><p>" + esc(t("about.teamP")) + "</p></div>" +
        '<div class="team">' + (t("about.team") || []).map(function (m) {
          return '<div class="mem"><span class="ini">' + esc(m.ini) + "</span><b>" + esc(m.n) + '</b><div class="role">' + esc(m.role) + "</div><p>" + esc(m.bio) + "</p></div>";
        }).join("") + "</div></div></div></section>";
  };

  R.contact = function () {
    return pageHead("contact") + '<section class="section"><div class="wrap cgrid"><div>' +
      '<div class="crow">' + ic("pin") + "<div><small>" + esc(t("contact.addrH")) + "</small><b>" + esc(t("contact.addr")) + "</b><p style=\"font-size:14px;color:var(--muted);margin-top:6px\">" + esc(t("contact.addrNote")) + "</p></div></div>" +
      '<div class="crow">' + ic("phone") + "<div><small>" + esc(t("contact.phoneH")) + '</small><b><a class="num phn" href="' + tel() + '">' + esc(C.phone || "") + '</a></b><p style="font-size:14px;color:var(--muted);margin-top:6px">' + esc(t("contact.phoneNote")) + "</p></div></div>" +
      '<div class="crow">' + ic("clock") + "<div><small>" + esc(t("contact.hoursH")) + "</small>" + (t("contact.hours") || []).map(function (h) {
        return '<div class="hrow"><span>' + esc(h.d) + "</span><b>" + esc(h.t) + "</b></div>";
      }).join("") + "</div></div>" +
      '<div style="display:flex;gap:10px;margin-top:26px;flex-wrap:wrap">' +
        '<a class="btn btn-brass" href="' + waLink(t("js.waIntro")) + '" target="_blank" rel="noopener">' + esc(t("cta.wa")) + "</a>" +
        '<a class="btn btn-line" href="' + tel() + '">' + esc(t("cta.call")) + "</a></div>" +
      "</div><div><h2 style=\"font-size:26px;margin-bottom:18px\">" + esc(t("contact.formH")) + "</h2>" + contactForm() + "</div></div></section>" +
      '<section class="section"><div class="wrap"><div class="sect">' +
        '<div class="sect-label"><span class="kicker">FAQ</span><h2>' + esc(t("contact.faqH")) + "</h2></div>" +
        '<div class="faq">' + (t("contact.faq") || []).map(function (q) {
          return '<div class="fq"><b>' + esc(q.q) + "</b><p>" + esc(q.a) + "</p></div>";
        }).join("") + "</div></div></div></section>";
  };

  function wireFilters() {
    var box = document.getElementById("uFilters"), rows = document.getElementById("unitRows");
    if (!box || !rows) return;
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-f]");
      if (!b) return;
      var f = b.getAttribute("data-f");
      Array.prototype.forEach.call(box.querySelectorAll(".chip"), function (x) { x.classList.toggle("on", x === b); });
      Array.prototype.forEach.call(rows.querySelectorAll(".row"), function (r) {
        r.style.display = (f === "all" || r.getAttribute("data-type") === f) ? "" : "none";
      });
    });
  }

  function load() {
    fetch("content/" + lang + ".json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
      data = d;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.title = t("meta.title");
      var m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", t("meta.desc"));
      chrome();
      var host = document.querySelector("[data-render]");
      var key = host ? host.getAttribute("data-render") : page;
      if (R[key]) host.innerHTML = R[key]();
      if (key === "units" || key === "contact" || key === "projects") wireForm();
      wireFilters();
    }).catch(function (e) { console.error(e); });
  }
  load();
})();

/* ================= PRO layer: reveal, count-up, installment calculator ================= */
(function () {
  "use strict";
  var C = window.CONFIG || {};
  var RM = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var STAG = ".proj,.cell,.crow,.calc-opts button";
  var CNT = ".strip .cell>b";

  function toNum(v) {
    return parseFloat(String(v).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/[^0-9.]/g, "")) || 0;
  }
  function animNum(el, to) {
    if (!el) return;
    to = Math.round(to);
    if (RM) { el.textContent = to.toLocaleString("en-US"); return; }
    var from = toNum(el.textContent);
    el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    if (from === to) { el.textContent = to.toLocaleString("en-US"); return; }
    var t0 = performance.now(), D = 560;
    function step(now) {
      var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e).toLocaleString("en-US");
      if (k < 1) requestAnimationFrame(step); else el.textContent = to.toLocaleString("en-US");
    }
    requestAnimationFrame(step);
  }
  function countUp(el) {
    if (el.__c) return; el.__c = 1;
    var raw = el.textContent.trim();
    var m = raw.match(/^([^0-9٠-٩]*)([0-9٠-٩][0-9٠-٩,.]*)([^0-9]*)$/);
    if (!m) return;
    var pre = m[1], digits = m[2], suf = m[3], target = toNum(digits);
    if (!isFinite(target) || target <= 0) return;
    if (RM) { el.textContent = raw; return; }
    var dec = (digits.split(".")[1] || "").length, t0 = performance.now(), D = 950;
    function step(now) {
      var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3), v = target * e;
      el.textContent = pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-US")) + suf;
      if (k < 1) requestAnimationFrame(step); else el.textContent = raw;
    }
    el.textContent = pre + (dec ? (0).toFixed(dec) : "0") + suf;
    requestAnimationFrame(step);
  }

  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return;
      if (en.target.hasAttribute("data-cnt")) countUp(en.target);
      else en.target.classList.add("in");
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }) : null;

  function watch(el) {
    if (!io) { el.classList.add("in"); if (el.hasAttribute("data-cnt")) countUp(el); return; }
    io.observe(el);
  }
  var busy = false;
  function enhance() {
    if (busy) return; busy = true;
    var root = document.querySelector("[data-render]") || document.body;
    if (root) {
      Array.prototype.forEach.call(root.querySelectorAll("section,.sect,.strip,.calc"), function (s) {
        if (s.classList.contains("reveal") || s.closest(".hero") || s.id === "calc") return;
        s.classList.add("reveal"); watch(s);
      });
      Array.prototype.forEach.call(root.querySelectorAll(STAG), function (el) {
        if (el.classList.contains("reveal")) return;
        var sibs = el.parentNode ? el.parentNode.children : [], idx = Array.prototype.indexOf.call(sibs, el);
        el.classList.add("reveal");
        el.style.setProperty("--d", Math.min(idx, 6) * 70 + "ms");
        watch(el);
      });
      Array.prototype.forEach.call(root.querySelectorAll(CNT), function (el) {
        if (el.hasAttribute("data-cnt")) return;
        el.setAttribute("data-cnt", "1"); watch(el);
      });
    }
    busy = false;
  }

  /* ---- installment calculator ---- */
  function waLink(x) { return "https://wa.me/" + (C.whatsapp || "") + "?text=" + encodeURIComponent(x); }
  function money(n) { return Math.round(n).toLocaleString("en-US"); }
  function calc() {
    var box = document.getElementById("calc");
    if (!box || box.__w) return;
    box.__w = 1;
    var st = { price: 0, unit: "", pct: 20, years: 5 };
    var down = document.getElementById("ecDown"), downOut = document.getElementById("ecDownOut");
    var downAmt = document.getElementById("ecDownAmt"), rest = document.getElementById("ecRest");
    var monthly = document.getElementById("ecMonthly"), cta = document.getElementById("ecCta");
    var unit = box.getAttribute("data-unit") || "";
    function picked() {
      var b = box.querySelector("#ecUnits button.on");
      return b ? { price: parseFloat(b.getAttribute("data-price")) || 0, name: b.getAttribute("data-name") || "" } : { price: 0, name: "" };
    }
    function render(anim) {
      st.unit = picked();
      var d = st.unit.price * st.pct / 100, r = st.unit.price - d;
      var m = r / (st.years * 12);
      animNum(monthly, m);
      if (downOut) downOut.textContent = st.pct + "%";
      if (downAmt) downAmt.textContent = money(d) + " " + unit;
      if (rest) rest.textContent = money(r) + " " + unit;
      var msg = box.getAttribute("data-msg-hdr") + "\n" +
        "• " + box.getAttribute("data-unit-l") + ": " + st.unit.name + " (" + money(st.unit.price) + " " + unit + ")\n" +
        "• " + box.getAttribute("data-down-l") + ": " + st.pct + "% = " + money(d) + " " + unit + "\n" +
        "• " + box.getAttribute("data-years-l") + ": " + st.years + "\n" +
        box.getAttribute("data-monthly-l") + ": " + money(m) + " " + unit;
      if (cta) cta.href = waLink(msg);
    }
    if (down) down.addEventListener("input", function () { st.pct = parseInt(down.value, 10) || 0; render(true); });
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".calc-opts button");
      if (!b) return;
      var grp = b.parentNode;
      Array.prototype.forEach.call(grp.children, function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      if (grp.id === "ecYears") st.years = parseInt(b.getAttribute("data-years"), 10) || 3;
      render(true);
    });
    render(false);
  }

  function boot() {
    var host = document.querySelector("[data-render]");
    if (host && !host.__mo) {
      host.__mo = 1;
      new MutationObserver(function () { setTimeout(function () { enhance(); calc(); }, 60); }).observe(host, { childList: true });
    }
    enhance(); calc();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  var iv = setInterval(function () {
    var host = document.querySelector("[data-render]");
    if (host && host.children.length) { clearInterval(iv); boot(); }
  }, 80);
})();
