/* TempGuard sales website — config wiring, language switch, nav, reveal, lightbox */
(function () {
  "use strict";

  var root = document.documentElement;
  var cfg = window.TEMPGUARD_CONFIG || {};
  var STORAGE_KEY = "tempguard.lang";

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ------------------------------ Config wiring ------------------------------ */
  function applyConfig() {
    var botUrl = cfg.botBuyUrl || cfg.botUrl || "";
    var supportUrl = cfg.supportUrl || "";
    var downloadUrl = cfg.downloadUrl || "";

    $$('[data-link="bot"]').forEach(function (a) {
      if (botUrl) a.setAttribute("href", botUrl);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });

    $$('[data-link="support"]').forEach(function (a) {
      if (supportUrl) a.setAttribute("href", supportUrl);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });

    $$('[data-link="download"]').forEach(function (a) {
      if (downloadUrl) a.setAttribute("href", downloadUrl);
    });

    if (cfg.priceUsd !== undefined && cfg.priceUsd !== null && cfg.priceUsd !== "") {
      var price = String(cfg.priceUsd).replace(/\.00$/, "");
      $$("[data-price]").forEach(function (el) { el.textContent = price; });
    }

    if (cfg.supportUsername) {
      $$("[data-support-handle]").forEach(function (el) { el.textContent = cfg.supportUsername; });
    }
    if (cfg.botUsername) {
      $$("[data-bot-handle]").forEach(function (el) { el.textContent = cfg.botUsername; });
    }
    if (cfg.binancePayId) {
      $$("[data-binance-pay-id]").forEach(function (el) { el.textContent = cfg.binancePayId; });
      $$("[data-binance-pay-wrap]").forEach(function (el) { el.removeAttribute("hidden"); });
    }
    if (cfg.year) {
      $$("[data-year]").forEach(function (el) { el.textContent = String(cfg.year); });
    }
  }

  /* ------------------------------ Language switch ------------------------------ */
  var META = {
    ar: {
      title: "TempGuard — حارس حرارة اللابتوب أثناء اللعب | 2 USDT",
      desc: "TempGuard يراقب حرارة لابتوبك أثناء أي لعبة وينبّهك قبل ما يسخن ويطفى فجأة. تحذير عند 85°م وإنذار أحمر عند 91°م يصغّر اللعبة تلقائياً، بواجهة عربية أو إنجليزية. دفعة واحدة 2 USDT، مدى الحياة لجهاز واحد."
    },
    en: {
      title: "TempGuard — Laptop Heat Guard for Any Game | 2 USDT",
      desc: "TempGuard monitors your laptop's temperature in any game and warns you before it overheats and shuts down. Amber warning at 85°C, full-screen red alarm at 91°C that minimizes the game. Arabic & English interface. One-time 2 USDT, lifetime license for one device."
    }
  };

  function applyLang(lang, persist) {
    var l = lang === "en" ? "en" : "ar";
    root.setAttribute("lang", l);
    root.setAttribute("dir", l === "ar" ? "rtl" : "ltr");
    var meta = META[l];
    document.title = meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.desc);
    var toggle = $("#langToggle");
    if (toggle) toggle.setAttribute("aria-label", l === "ar" ? "Switch to English" : "التبديل إلى العربية");
    $$("[data-src-ar][data-src-en]").forEach(function (img) {
      var next = l === "en" ? img.getAttribute("data-src-en") : img.getAttribute("data-src-ar");
      if (next && img.getAttribute("src") !== next) img.setAttribute("src", next);
    });
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, l); } catch (e) { /* file:// or privacy mode */ }
    }
  }

  function initLang() {
    var saved = null;
    try { saved = new URLSearchParams(window.location.search).get("lang"); } catch (e) { saved = null; }
    if (saved !== "en" && saved !== "ar") {
      try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { saved = null; }
    }
    applyLang(saved === "en" ? "en" : "ar", false);

    var toggle = $("#langToggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        applyLang(root.getAttribute("lang") === "ar" ? "en" : "ar", true);
      });
    }
  }

  /* ------------------------------ Header + mobile nav ------------------------------ */
  function initHeader() {
    var header = $("#siteHeader");
    var onScroll = function () {
      if (!header) return;
      if (window.scrollY > 8) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var btn = $("#menuToggle");
    var panel = $("#mobileNav");
    if (!btn || !panel) return;

    function setOpen(open) {
      panel.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    btn.addEventListener("click", function () {
      setOpen(!panel.classList.contains("open"));
    });
    panel.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") setOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setOpen(false);
    });
  }

  /* ------------------------------ Scroll reveal ------------------------------ */
  function initReveal() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var nodes = $$(".stats, .section-head, .pain-card, .solution-bar, .feature-card, .shot-card, .step, .pay-strip, .pricing-card, .faq-list details, .cta-band");
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("reveal", "in"); });
      return;
    }
    nodes.forEach(function (n) { n.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var siblings = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
          el.style.transitionDelay = Math.min(siblings, 5) * 55 + "ms";
          el.classList.add("in");
          io.unobserve(el);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ------------------------------ Lightbox ------------------------------ */
  function initLightbox() {
    var box = $("#lightbox");
    var img = $("#lightboxImg");
    var cap = $("#lightboxCaption");
    var closeBtn = $("#lightboxClose");
    if (!box || !img || !cap || !closeBtn) return;
    var lastFocus = null;

    function open(card) {
      var src = card.querySelector("img");
      var caption = card.querySelector("figcaption");
      if (!src) return;
      lastFocus = document.activeElement;
      img.setAttribute("src", src.getAttribute("src") || "");
      img.setAttribute("alt", src.getAttribute("alt") || "");
      cap.textContent = caption ? caption.textContent.trim() : "";
      box.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function close() {
      if (box.hidden) return;
      box.hidden = true;
      document.body.style.overflow = "";
      img.setAttribute("src", "");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    $$("[data-lightbox]").forEach(function (card) {
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.addEventListener("click", function () { open(card); });
      card.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          open(card);
        }
      });
    });
    closeBtn.addEventListener("click", close);
    box.addEventListener("click", function (ev) {
      if (ev.target === box) close();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") close();
    });
  }

  /* ------------------------------ FAQ accordion ------------------------------ */
  function initFaq() {
    var items = $$(".faq-list details");
    items.forEach(function (d) {
      d.addEventListener("toggle", function () {
        if (!d.open) return;
        items.forEach(function (other) {
          if (other !== d) other.open = false;
        });
      });
    });
  }

  /* ------------------------------ Boot ------------------------------ */
  applyConfig();
  initLang();
  initHeader();
  initReveal();
  initLightbox();
  initFaq();
})();
