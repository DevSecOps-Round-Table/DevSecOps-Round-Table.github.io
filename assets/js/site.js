/* DevSecOps Round Table — small progressive enhancements. No dependencies. */
(function () {
  "use strict";

  /* ---- Mobile navigation ---- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.hidden = false;
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    window.matchMedia("(min-width: 901px)").addEventListener("change", function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  /* ---- Click-to-load YouTube player ---- */
  document.querySelectorAll(".video-frame[data-yt-src]").forEach(function (frame) {
    var btn = frame.querySelector(".video-play");
    if (!btn) return;
    btn.hidden = false;
    btn.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.src = frame.getAttribute("data-yt-src");
      iframe.title = frame.getAttribute("data-yt-title") || "YouTube video player";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      frame.replaceChildren(iframe);
      frame.classList.add("is-playing");
      iframe.focus();
    });
  });

  /* ---- Recordings filter (search + group + topic) ---- */
  var list = document.querySelector("[data-filter-list]");
  if (list) {
    var cards = Array.prototype.slice.call(list.querySelectorAll(".talk-card"));
    var search = document.querySelector("[data-filter-search]");
    var empty = document.querySelector("[data-filter-empty]");
    var count = document.querySelector("[data-filter-count]");
    var state = { q: "", group: "all", tag: "all" };

    var params = new URLSearchParams(window.location.search);
    if (params.get("tag")) state.tag = params.get("tag").toLowerCase();
    if (params.get("group")) state.group = params.get("group").toLowerCase();
    if (params.get("q")) state.q = params.get("q").toLowerCase();
    if (search && state.q) search.value = state.q;

    var syncChips = function () {
      document.querySelectorAll("[data-filter-group] .chip").forEach(function (c) {
        c.setAttribute("aria-pressed", String(c.dataset.value === state.group));
      });
      document.querySelectorAll("[data-filter-tag] .chip").forEach(function (c) {
        c.setAttribute("aria-pressed", String(c.dataset.value === state.tag));
      });
    };

    var apply = function () {
      var shown = 0;
      cards.forEach(function (card) {
        var tags = (card.dataset.tags || "").split(",");
        var ok =
          (state.group === "all" || card.dataset.group === state.group) &&
          (state.tag === "all" || tags.indexOf(state.tag) !== -1) &&
          (!state.q || (card.dataset.search || "").indexOf(state.q) !== -1);
        card.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
      if (count) count.textContent = shown + (shown === 1 ? " session" : " sessions");
      syncChips();

      var p = new URLSearchParams();
      if (state.q) p.set("q", state.q);
      if (state.group !== "all") p.set("group", state.group);
      if (state.tag !== "all") p.set("tag", state.tag);
      var qs = p.toString();
      history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : ""));
    };

    document.querySelectorAll("[data-filter-group] .chip").forEach(function (c) {
      c.addEventListener("click", function () { state.group = c.dataset.value; apply(); });
    });
    document.querySelectorAll("[data-filter-tag] .chip").forEach(function (c) {
      c.addEventListener("click", function () {
        state.tag = (state.tag === c.dataset.value && c.dataset.value !== "all") ? "all" : c.dataset.value;
        apply();
      });
    });
    if (search) {
      search.addEventListener("input", function () { state.q = search.value.trim().toLowerCase(); apply(); });
    }
    document.querySelectorAll("[data-filter-ui]").forEach(function (el) { el.hidden = false; });
    apply();
  }
})();
