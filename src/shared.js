/* UseCue — shared behaviour for the homepage and every skill page. */
(function () {
  document.documentElement.classList.remove("no-js");

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // ---------- Mobile nav (hamburger) ----------
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav__toggle");
  if (nav && toggle) {
    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
    nav.querySelectorAll(".nav__links a").forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    document.addEventListener("click", function (e) { if (!nav.contains(e.target)) setOpen(false); });
  }

  var hasIO = "IntersectionObserver" in window;

  // ---------- Scroll-triggered fade-ins ----------
  var reveals = document.querySelectorAll(".reveal");
  if (hasIO) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); ro.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  // ---------- Videos: lazy-load (data-src), play only while on screen ----------
  function load(v) {
    if (!v.dataset.src) return;
    v.src = v.dataset.src; v.removeAttribute("data-src"); v.preload = "auto";
  }
  function tryPlay(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  var vids = document.querySelectorAll("video.lazy, video.autoview");
  if (hasIO) {
    var vo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { load(v); tryPlay(v); } else if (!v.paused) { v.pause(); }
      });
    }, { rootMargin: "200px 0px", threshold: 0.2 });
    vids.forEach(function (v) { vo.observe(v); });
  } else {
    vids.forEach(function (v) { load(v); tryPlay(v); });
  }

  // ---------- Sound toggles: one video with sound at a time ----------
  var buttons = document.querySelectorAll(".sound");
  function setState(btn, on) {
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    var l = btn.querySelector(".sound__label"); if (l) l.textContent = on ? "Sound off" : "Sound on";
  }
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      var v = document.getElementById(btn.dataset.target);
      if (!v) return;
      var turnOn = v.muted;
      buttons.forEach(function (o) {
        if (o === btn) return;
        var ov = document.getElementById(o.dataset.target); if (ov) ov.muted = true; setState(o, false);
      });
      if (turnOn && v.dataset.full) {
        // Swap the short silent preview for the full Short with sound (downloaded only now)
        v.removeAttribute("data-src");
        v.src = v.dataset.full; v.removeAttribute("data-full"); v.preload = "auto";
      } else {
        load(v);
      }
      if (turnOn) v.currentTime = 0;
      v.muted = !turnOn; tryPlay(v); setState(btn, turnOn);
    });
  });

  // ---------- Sticky mobile buy bar (skill pages only) ----------
  var bar = document.querySelector(".buybar");
  var hero = document.querySelector(".hero");
  if (bar && hero && hasIO) {
    var pastHero = false, inHide = new Set();
    function update() {
      var show = pastHero && inHide.size === 0;
      bar.classList.toggle("is-visible", show);
      if (show) bar.removeAttribute("inert"); else bar.setAttribute("inert", "");
    }
    new IntersectionObserver(function (en) {
      pastHero = !en[0].isIntersecting && en[0].boundingClientRect.top < 0; update();
    }).observe(hero);
    var ho = new IntersectionObserver(function (en) {
      en.forEach(function (e) { e.isIntersecting ? inHide.add(e.target) : inHide.delete(e.target); }); update();
    }, { threshold: 0.1 });
    document.querySelectorAll("[data-hide-buybar]").forEach(function (z) { ho.observe(z); });
  }
})();
