/* =========================================================================
   O'Connor & Sons Electric — interactions
   All motion respects prefers-reduced-motion and stays transform/opacity.
   ========================================================================= */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Theme (persisted) ------------------------------------------------ */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("oce-theme"); } catch (e) {}
  if (saved) root.setAttribute("data-theme", saved);
  else if (window.matchMedia("(prefers-color-scheme: dark)").matches) root.setAttribute("data-theme", "dark");

  function toggleTheme() {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("oce-theme", next); } catch (e) {}
  }
  document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
    b.addEventListener("click", toggleTheme);
  });

  /* ---- Mobile drawer ---------------------------------------------------- */
  var drawer = document.getElementById("drawer");
  var backdrop = document.getElementById("drawer-backdrop");
  function openDrawer() { if (drawer) { drawer.classList.add("open"); backdrop.classList.add("open"); document.body.style.overflow = "hidden"; } }
  function closeDrawer() { if (drawer) { drawer.classList.remove("open"); backdrop.classList.remove("open"); document.body.style.overflow = ""; } }
  document.querySelectorAll("[data-drawer-open]").forEach(function (b) { b.addEventListener("click", openDrawer); });
  document.querySelectorAll("[data-drawer-close]").forEach(function (b) { b.addEventListener("click", closeDrawer); });
  if (backdrop) backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDrawer(); });

  /* ---- Sticky header shadow on scroll ----------------------------------- */
  var header = document.querySelector(".header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 8); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Scroll reveal ---------------------------------------------------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---- Animated counters ------------------------------------------------ */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var decimals = (target % 1 !== 0) ? 1 : 0;
    if (reduce) { el.textContent = target.toFixed(decimals) + suffix; return; }
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals) + suffix;
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCount);
    } else {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { cio.observe(el); });
    }
  }

  /* ---- Contact form (no backend → builds a mailto, shows success) ------- */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (input) {
        var field = input.closest(".field");
        var valid = input.value.trim() !== "";
        if (input.type === "email" && valid) valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value);
        field.classList.toggle("invalid", !valid);
        if (!valid && ok) { ok = false; input.focus(); }
      });
      if (!ok) return;

      var get = function (n) { var f = form.elements[n]; return f ? f.value.trim() : ""; };
      var body = "Name: " + get("name") + "\nPhone: " + get("phone") + "\nEmail: " + get("email") +
        "\nService needed: " + get("service") + "\n\n" + get("message");
      var mailto = "mailto:oconnorelectric@comcast.net?subject=" +
        encodeURIComponent("Website estimate request — " + get("name")) +
        "&body=" + encodeURIComponent(body);

      var success = document.getElementById("form-success");
      if (success) success.classList.add("show");
      form.reset();
      window.location.href = mailto; // opens the user's email client pre-filled
    });
    // clear invalid state as the user types
    form.querySelectorAll("input,select,textarea").forEach(function (input) {
      input.addEventListener("input", function () {
        var field = input.closest(".field");
        if (field) field.classList.remove("invalid");
      });
    });
  }

  /* ---- Footer year ------------------------------------------------------ */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
