/* Coordinates that show where to find a place: hover (mouse) or tap (touch) a .pdx-loc pill
   to see a screenshot. The picture comes from data-shot, else from a gallery picture on the
   same page whose caption ends with the same coordinates, else from the site-wide index in
   pdx-locshots.js (built by tools/gen-locshots.py). */
(function () {
  var pop, img, cap, current = null;
  var norm = function (s) { return (s || "").replace(/\s+/g, " ").trim().toLowerCase(); };

  function ensurePop() {
    if (pop && document.body.contains(pop)) return;
    pop = document.createElement("div");
    pop.className = "pdx-locshot";
    pop.setAttribute("role", "dialog");
    pop.hidden = true;
    img = document.createElement("img");
    img.alt = "";
    cap = document.createElement("div");
    cap.className = "pdx-locshot__cap";
    pop.appendChild(img); pop.appendChild(cap);
    document.body.appendChild(pop);
  }

  function place(el) {
    var r = el.getBoundingClientRect();
    var w = Math.min(300, window.innerWidth - 24);
    pop.style.width = w + "px";
    var left = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), window.innerWidth - w - 12);
    pop.style.left = left + "px";
    var h = pop.offsetHeight || w * 1.55;
    var below = r.bottom + 8, above = r.top - h - 8;
    pop.style.top = (above >= 8 && below + h > window.innerHeight ? above : below) + "px";
  }

  function show(el) {
    ensurePop();
    current = el;
    if (img.getAttribute("src") !== el.dataset.shotSrc) img.src = el.dataset.shotSrc;
    cap.textContent = el.dataset.shotCap || el.textContent.trim();
    pop.hidden = false;
    el.setAttribute("aria-expanded", "true");
    place(el);
    if (!img.complete) img.onload = function () { if (current === el) place(el); };
  }

  function hide() {
    if (pop) pop.hidden = true;
    if (current) current.setAttribute("aria-expanded", "false");
    current = null;
  }

  function siteRoot() {
    var link = document.querySelector('link[href*="stylesheets/extra.css"]');
    return link ? link.getAttribute("href").split("stylesheets/extra.css")[0] : "";
  }

  function init() {
    hide();
    var index = window.PDX_LOCSHOTS || {}, root = siteRoot();
    var shots = [];
    document.querySelectorAll(".pdx-gallery img").forEach(function (im) {
      shots.push({ alt: norm(im.getAttribute("alt")), src: im.getAttribute("src"), cap: im.getAttribute("alt") });
    });
    document.querySelectorAll(".md-typeset .pdx-loc").forEach(function (el) {
      if (el.dataset.shotSrc) return;
      var src = el.getAttribute("data-shot"), capText = el.getAttribute("data-shot-caption");
      if (!src) {
        var key = norm(el.textContent);
        for (var i = 0; i < shots.length; i++) {
          if (shots[i].alt.slice(-key.length) === key) { src = shots[i].src; capText = shots[i].cap; break; }
        }
        if (!src && index[key]) { src = root + index[key][0]; capText = index[key][1]; }
      }
      if (!src) return;
      el.dataset.shotSrc = src;
      if (capText) el.dataset.shotCap = capText;
      el.classList.add("pdx-loc--shot");
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "button");
      el.setAttribute("aria-expanded", "false");
      el.setAttribute("aria-label", el.textContent.trim() + ", show where it is");
      el.addEventListener("mouseenter", function (e) { if (matchMedia("(hover: hover)").matches) show(el); });
      el.addEventListener("mouseleave", function () { if (matchMedia("(hover: hover)").matches) hide(); });
      el.addEventListener("click", function (e) {
        e.stopPropagation();
        if (matchMedia("(hover: hover)").matches) { show(el); return; }
        if (current === el) hide(); else show(el);
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (current === el) hide(); else show(el); }
        if (e.key === "Escape") hide();
      });
    });
  }

  document.addEventListener("click", function (e) { if (current && !(pop && pop.contains(e.target))) hide(); });
  window.addEventListener("scroll", function () { if (current) hide(); }, { passive: true });
  window.addEventListener("resize", hide);
  if (typeof document$ !== "undefined") document$.subscribe(init); else document.addEventListener("DOMContentLoaded", init);
})();
