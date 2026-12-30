/* The Crafty Cookie — concept site behaviour.
   No tracking, no storage, no network calls: everything renders from data.js. */
(function () {
  "use strict";
  var D = window.CRAFTY;
  if (!D) return;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  };
  var au = function (url, text, cls) {
    var a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    if (cls) a.className = cls;
    if (text) a.textContent = text;
    return a;
  };

  /* ---------- dates ---------- */
  var cd = $("#captured-date");
  if (cd) cd.textContent = D.captured;

  /* ---------- menu ---------- */
  var filters = $("#filters");
  var grid = $("#menu-grid");
  var cats = D.categories;
  var active = "all";

  function countFor(c) { return c.items.length; }

  function addChip(key, label, n) {
    var b = el("button", "chip");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", key === active ? "true" : "false");
    b.dataset.key = key;
    b.appendChild(document.createTextNode(label));
    if (n !== null) {
      var s = el("span", "chip__n", String(n));
      b.appendChild(s);
    }
    b.addEventListener("click", function () {
      active = key;
      Array.prototype.forEach.call(filters.children, function (c) {
        c.setAttribute("aria-selected", c.dataset.key === key ? "true" : "false");
      });
      paintMenu();
    });
    filters.appendChild(b);
  }

  var total = cats.reduce(function (a, c) { return a + countFor(c); }, 0);
  addChip("all", "Everything", total);
  cats.forEach(function (c) { addChip(c.key, c.label, countFor(c)); });

  function paintMenu() {
    grid.textContent = "";
    var i = 0;
    cats.forEach(function (c) {
      if (active !== "all" && active !== c.key) return;
      if (c.note) {
        var note = el("p", "catnote", c.note);
        grid.appendChild(note);
      }
      c.items.forEach(function (it) {
        var card = el("article", "item");
        card.style.animationDelay = Math.min(i * 16, 320) + "ms";
        i++;
        card.appendChild(el("h3", "item__name", it[0]));
        var price = el("p", "item__price");
        if (it[2]) {
          price.appendChild(el("small", null, "from"));
        }
        price.appendChild(document.createTextNode(it[1]));
        card.appendChild(price);
        var go = au(c.url, "Order this on Bakesy", "item__go");
        go.setAttribute("aria-label", "Order " + it[0] + " on the Bakesy shop (opens Bakesy)");
        card.appendChild(go);
        grid.appendChild(card);
      });
    });
  }
  paintMenu();

  /* ---------- flavors ---------- */
  var fl = $("#flavor-list");
  if (fl) {
    D.cakeFlavors.forEach(function (f) {
      fl.appendChild(el("li", null, f));
    });
  }

  /* ---------- pricing table ---------- */
  var pl = $("#pricelist");
  if (pl) {
    D.pricing.forEach(function (row) {
      var d = el("div");
      d.appendChild(el("span", null, row[0]));
      d.appendChild(el("span", null, row[1]));
      var wrap = el("dl");
      pl.appendChild(d);
    });
  }

  /* ---------- FAQ ---------- */
  var fq = $("#faq");
  if (fq) {
    D.faq.forEach(function (item, idx) {
      var d = document.createElement("details");
      if (idx === 0) d.open = true;
      var s = document.createElement("summary");
      s.textContent = item.q;
      var p = document.createElement("p");
      p.textContent = item.a;
      d.appendChild(s);
      d.appendChild(p);
      fq.appendChild(d);
    });
  }

  /* ---------- gallery ---------- */
  var gg = $("#gallery-grid");
  var more = $("#gallery-more");
  var photos = D.gallery;
  var shown = 0;
  var STEP = 21;
  var gc = $("#gallery-count");
  if (gc) gc.textContent = String(photos.length);

  function addPhotos() {
    var end = Math.min(shown + STEP, photos.length);
    for (var n = shown; n < end; n++) {
      var p = photos[n];
      var fig = document.createElement("figure");
      fig.tabIndex = 0;
      fig.setAttribute("role", "button");
      fig.setAttribute("aria-label", "Enlarge photo " + (n + 1) + " of " + photos.length);
      var img = document.createElement("img");
      img.src = p.src;
      img.width = 400;
      img.height = 400;
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = "A bake from The Crafty Cookie's gallery (" + (n + 1) + ")";
      fig.appendChild(img);
      fig.addEventListener("click", function () { openLb(n); });
      fig.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(n); }
      });
      gg.appendChild(fig);
    }
    shown = end;
    if (shown >= photos.length) more.hidden = true;
  }
  if (gg && photos.length) {
    addPhotos();
    if (more) more.addEventListener("click", addPhotos);
  } else if (more) {
    more.hidden = true;
  }

  /* ---------- lightbox ---------- */
  var lb = $("#lightbox");
  var lbImg = $("#lb-img");
  var lbCap = $("#lb-cap");
  var cur = 0;
  var lastFocus = null;

  function showLb(n) {
    cur = (n + photos.length) % photos.length;
    lbImg.src = photos[cur].src;
    lbImg.alt = "A bake from The Crafty Cookie's gallery (" + (cur + 1) + ")";
    lbCap.textContent = "Photo " + (cur + 1) + " of " + photos.length + " — from The Crafty Cookie's Bakesy gallery";
  }
  function openLb(n) {
    lastFocus = document.activeElement;
    showLb(n);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lb-close").focus();
  }
  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (lb) {
    $("#lb-close").addEventListener("click", closeLb);
    $("#lb-prev").addEventListener("click", function () { showLb(cur - 1); });
    $("#lb-next").addEventListener("click", function () { showLb(cur + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowRight") showLb(cur + 1);
      if (e.key === "ArrowLeft") showLb(cur - 1);
    });
  }

  /* ---------- reviews ---------- */
  var rail = $("#reviews-rail");
  if (rail) {
    D.reviews.forEach(function (r) {
      var c = el("article", "review");
      c.appendChild(el("p", "review__stars", "★★★★★"));
      var q = el("p", "review__text");
      q.textContent = "“" + r.text + "”";
      c.appendChild(q);
      var who = el("p", "review__who");
      var s = el("strong", null, r.name.trim());
      who.appendChild(s);
      who.appendChild(document.createTextNode(" · " + r.item + " · " + r.when));
      c.appendChild(who);
      c.appendChild(el("span", "review__tag", "Verified order"));
      rail.appendChild(c);
    });

    /* drag to scroll, desktop convenience only */
    var down = false, startX = 0, startScroll = 0;
    rail.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch") return;
      down = true; startX = e.clientX; startScroll = rail.scrollLeft;
      rail.style.cursor = "grabbing";
    });
    window.addEventListener("pointerup", function () {
      if (!down) return;
      down = false; rail.style.cursor = "";
    });
    rail.addEventListener("pointermove", function (e) {
      if (!down) return;
      var d = e.clientX - startX;
      if (Math.abs(d) > 4) e.preventDefault();
      rail.scrollLeft = startScroll - d;
    });
  }

  /* ---------- nav: highlight the section you're looking at ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  if ("IntersectionObserver" in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = map[en.target.id];
        if (!a) return;
        if (en.isIntersecting) {
          links.forEach(function (l) { l.removeAttribute("aria-current"); });
          a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) obs.observe(sec);
    });
  }
})();
