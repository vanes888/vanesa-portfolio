(function () {
  var P = window.PORTFOLIO;
  var showDraft = /[?&]draft=1/.test(location.search);
  var visible = function (x) { return showDraft || !x.draft; };

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function $(id) { return document.getElementById(id); }
  function btn(label, href, cls, ext) {
    if (!href) return null;
    var a = el("a", { class: cls, href: href, text: label });
    if (ext) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }

  document.title = P.name + " · Developer Portfolio";
  $("brand").textContent = P.name;
  $("target").textContent = P.target;
  $("name").textContent = P.name;
  $("headline").textContent = P.headline;
  $("intro").textContent = P.intro;
  $("photo").src = P.photo;
  $("foot-name").textContent = P.name + " · " + new Date().getFullYear();

  var L = P.links;
  [
    btn("Email me", L.email ? "mailto:" + L.email : "", "btn primary"),
    btn("LinkedIn", L.linkedin, "btn", true),
    btn("GitHub", L.github, "btn", true),
    btn("Download CV", L.cv, "btn")
  ].forEach(function (b) { if (b) $("cta").appendChild(b); });

  var projById = {};
  P.projects.forEach(function (p) { projById[p.id] = p; });

  P.fit.filter(visible).forEach(function (f) {
    var did = el("p", { class: "did", text: f.did });
    if (f.where) {
      var w = el("span", { class: "where", text: f.where });
      var pr = projById[f.project];
      if (pr && visible(pr)) {
        w.appendChild(document.createTextNode(" · "));
        w.appendChild(el("a", { href: "#" + pr.id, text: "details" }));
      }
      did.appendChild(w);
    }
    var row = el("div", { class: "fit-row", role: "row" }, [
      el("p", { class: "ask", role: "cell", text: f.ask }),
      el("div", { role: "cell" }, [did])
    ]);
    $("fit-list").appendChild(row);
  });

  P.stack.forEach(function (s) {
    var ul = el("ul", { class: "tags" });
    s.items.forEach(function (i) { ul.appendChild(el("li", { text: i })); });
    $("stack-list").appendChild(el("div", { class: "layer", "data-k": s.key }, [el("h3", { text: s.name }), ul]));
  });

  P.projects.filter(visible).forEach(function (p) {
    var body = el("div", {}, [
      el("h3", { text: p.title }),
      el("p", { class: "kind", text: p.kind }),
      el("p", { text: p.summary })
    ]);
    if (p.points && p.points.length) {
      var ul = el("ul", { class: "points" });
      p.points.forEach(function (t) { ul.appendChild(el("li", { text: t })); });
      body.appendChild(ul);
    }
    if (p.stack && p.stack.length) {
      var tags = el("ul", { class: "tags", "aria-label": "Tech stack" });
      p.stack.forEach(function (s) { tags.appendChild(el("li", { text: s })); });
      body.appendChild(tags);
    }
    if (p.link || p.repo) {
      var row = el("div", { class: "cta" }, [btn("Live demo", p.link, "btn", true), btn("Source code", p.repo, "btn", true)]);
      body.appendChild(row);
    }
    $("project-list").appendChild(el("article", { class: "project", id: p.id }, [
      el("div", { class: "when", text: p.period }),
      body
    ]));
  });

  var ed = P.education;
  $("edu").appendChild(el("b", { text: ed.school }));
  $("edu").appendChild(el("p", { text: ed.degree + " · " + ed.period }));
  P.certifications.forEach(function (c) { $("certs").appendChild(el("li", { text: c })); });
  P.orgs.forEach(function (o) {
    $("orgs").appendChild(el("li", {}, [
      el("span", { class: "when", text: o.when }),
      el("div", {}, [el("b", { text: o.title }), el("p", { text: o.text })])
    ]));
  });

  function contactRow(label, value, actions) {
    var acts = el("span", { class: "c-actions" });
    actions.forEach(function (a) { if (a) acts.appendChild(a); });
    return el("li", {}, [el("span", { class: "c-label", text: label }), el("span", { class: "c-value", text: value }), acts]);
  }
  function copyBtn(text) {
    var b = el("button", { class: "small", type: "button", text: "Copy" });
    b.addEventListener("click", function () {
      var done = function (s) { b.textContent = s; setTimeout(function () { b.textContent = "Copy"; }, 1800); };
      try { navigator.clipboard.writeText(text).then(function () { done("Copied"); }, function () { done("Copy manually"); }); }
      catch (e) { done("Copy manually"); }
    });
    return b;
  }
  var c = $("contact-list");
  if (L.email) c.appendChild(contactRow("Email", L.email, [copyBtn(L.email)]));
  if (L.whatsapp) c.appendChild(contactRow("WhatsApp", L.whatsappLabel || L.whatsapp, [
    btn("Open WhatsApp", "https://wa.me/" + L.whatsapp, "small", true), copyBtn(L.whatsappLabel || L.whatsapp)
  ]));
  if (L.linkedin) c.appendChild(contactRow("LinkedIn", "vanesa-dwi-lestari", [btn("Open profile", L.linkedin, "small", true)]));
  if (L.github) c.appendChild(contactRow("GitHub", L.github.replace(/^https?:\/\//, ""), [btn("Open profile", L.github, "small", true)]));
})();
