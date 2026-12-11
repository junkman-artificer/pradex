// Replace the theme's "Go to repository" tooltip on the Discord link,
// including after instant page loads.
function pradexFixSourceTitle() {
  document.querySelectorAll(".md-source").forEach(function (link) {
    link.title = "Message me on the Prado Discord";
  });
}
if (typeof document$ !== "undefined") {
  document$.subscribe(pradexFixSourceTitle);
} else {
  pradexFixSourceTitle();
}

// Phones have no hover, so hover notes on icons and tags (like the shop icon on the
// spellbook pages) never show there. On touch screens, tapping one pops its note up
// instead, and tapping anywhere else closes it.
(function () {
  if (!window.matchMedia || !window.matchMedia("(hover: none)").matches) return;
  var SEL = ".md-typeset .twemoji[title], .md-typeset .twemoji[data-pdx-tip], .md-typeset .pdx-status[title], .md-typeset .pdx-status[data-pdx-tip]";
  var tip = null;
  function close() { if (tip) { tip.remove(); tip = null; } }
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest(SEL);
    close();
    if (!el) return;
    var text = el.getAttribute("title") || el.getAttribute("data-pdx-tip");
    if (!text) return;
    // Keep the note, but stop the browser from also trying to show the title.
    el.setAttribute("data-pdx-tip", text); el.removeAttribute("title");
    ev.preventDefault();
    tip = document.createElement("div");
    tip.className = "pdx-tip"; tip.setAttribute("role", "tooltip"); tip.textContent = text;
    document.body.appendChild(tip);
    var r = el.getBoundingClientRect(), w = tip.offsetWidth, vw = document.documentElement.clientWidth;
    var left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), vw - w - 8);
    tip.style.left = left + window.scrollX + "px";
    tip.style.top = r.bottom + window.scrollY + 6 + "px";
  });
  window.addEventListener("resize", close);
})();

// Desktop sidebar: when the menu is taller than its panel, the mouse wheel flips it between
// two positions, the top and the bottom, instead of scrolling a little at a time.
// Once it's already at the end you scroll toward, the wheel scrolls the page as usual.
document.addEventListener("wheel", function (ev) {
  if (!window.matchMedia("(min-width: 76.25em)").matches) return;
  var wrap = ev.target.closest && ev.target.closest(".md-sidebar--primary .md-sidebar__scrollwrap");
  if (!wrap || wrap.scrollHeight <= wrap.clientHeight + 1 || !ev.deltaY) return;
  var down = ev.deltaY > 0;
  var end = down ? wrap.scrollHeight - wrap.clientHeight : 0;
  if (Math.abs(wrap.scrollTop - end) < 2) return;
  ev.preventDefault();
  wrap.scrollTo({ top: end, behavior: "smooth" });
}, { passive: false });

// Desktop sidebar: opening a section closes the other open sections beside it,
// so only one is expanded at a time.
document.addEventListener("change", function (ev) {
  var box = ev.target;
  if (!box.checked || !box.classList || !box.classList.contains("md-nav__toggle")) return;
  if (!window.matchMedia("(min-width: 76.25em)").matches) return;
  if (!box.closest(".md-sidebar--primary")) return;
  var item = box.parentElement, list = item && item.parentElement;
  if (!list) return;
  [].forEach.call(list.children, function (sib) {
    if (sib === item) return;
    var other = sib.querySelector(":scope > input.md-nav__toggle");
    if (other && other.checked) other.checked = false;
  });
});

// Screenshot galleries. In a page, a gallery is a <div class="pdx-gallery" markdown>
// holding plain Markdown images; the alt text becomes the caption. This turns each
// image into a captioned thumbnail, and tapping one opens a full screen viewer you can
// swipe or arrow through. Images only load once their gallery is opened.
(function () {
  function build() {
    document.querySelectorAll(".pdx-gallery:not([data-ready])").forEach(function (g) {
      var imgs = Array.prototype.slice.call(g.querySelectorAll("img"));
      g.textContent = "";
      imgs.forEach(function (img, i) {
        var fig = document.createElement("figure");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("aria-label", "Open screenshot " + (i + 1) + ": " + img.alt);
        img.loading = "lazy";
        btn.appendChild(img);
        var cap = document.createElement("figcaption");
        cap.textContent = img.alt;
        fig.appendChild(btn); fig.appendChild(cap);
        g.appendChild(fig);
      });
      g.setAttribute("data-ready", "");
    });
  }
  if (typeof document$ !== "undefined") document$.subscribe(build); else build();

  var box = null, list = [], at = 0;
  function show() {
    var img = list[at];
    box.querySelector("img").src = img.currentSrc || img.src;
    box.querySelector("img").alt = img.alt;
    box.querySelector(".pdx-lb__cap").textContent = img.alt;
    box.querySelector(".pdx-lb__count").textContent = (at + 1) + " / " + list.length;
  }
  function step(d) { at = (at + d + list.length) % list.length; show(); }
  function close() { if (box) { box.remove(); box = null; document.body.style.overflow = ""; } }
  function open(gallery, index) {
    list = Array.prototype.slice.call(gallery.querySelectorAll("img"));
    at = index;
    box = document.createElement("div");
    box.className = "pdx-lb";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.innerHTML =
      '<button type="button" class="pdx-lb__close" aria-label="Close">&times;</button>' +
      '<button type="button" class="pdx-lb__nav pdx-lb__prev" aria-label="Previous">&#8249;</button>' +
      '<figure><img alt=""><figcaption><span class="pdx-lb__count"></span><span class="pdx-lb__cap"></span></figcaption></figure>' +
      '<button type="button" class="pdx-lb__nav pdx-lb__next" aria-label="Next">&#8250;</button>';
    document.body.appendChild(box);
    document.body.style.overflow = "hidden";
    box.addEventListener("click", function (ev) {
      if (ev.target.closest(".pdx-lb__prev")) step(-1);
      else if (ev.target.closest(".pdx-lb__next")) step(1);
      else if (!ev.target.closest("img")) close();
    });
    var x0 = null;
    box.addEventListener("touchstart", function (ev) { x0 = ev.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (ev) {
      if (x0 === null) return;
      var dx = ev.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    });
    show();
    box.querySelector(".pdx-lb__close").focus();
  }
  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest(".pdx-gallery button");
    if (!btn) return;
    var g = btn.closest(".pdx-gallery");
    open(g, Array.prototype.indexOf.call(g.querySelectorAll("button"), btn));
  });
  document.addEventListener("keydown", function (ev) {
    if (!box) return;
    if (ev.key === "Escape") close();
    else if (ev.key === "ArrowLeft") step(-1);
    else if (ev.key === "ArrowRight") step(1);
  });
})();
