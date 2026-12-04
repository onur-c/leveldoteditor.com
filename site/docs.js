// Documentation pages: the theme switcher, the shortcut filter and the "On this page" highlight.
(function () {
  var themeImg = document.getElementById("theme-img");
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".theme-tab"));

  // ---- theme switcher
  function showTheme(tab) {
    tabs.forEach(function (t) { t.setAttribute("aria-selected", t === tab ? "true" : "false"); });
    var src = tab.getAttribute("data-src");
    themeImg.src = src;
    themeImg.alt = "The editor in the " + tab.getAttribute("data-name") + " theme";
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { showTheme(tab); });
    tab.addEventListener("keydown", function (e) {
      var step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!step) return;
      var next = tabs[(i + step + tabs.length) % tabs.length];
      next.focus();
      showTheme(next);
      e.preventDefault();
    });
  });
  // the other theme pictures load once the page is idle, so a switch is instant
  window.addEventListener("load", function () {
    tabs.forEach(function (t) { new Image().src = t.getAttribute("data-src"); });
  });

  var input = document.getElementById("filter");
  if (input) {
    var unbound = document.getElementById("show-unbound");
    var cards = Array.prototype.slice.call(document.querySelectorAll(".sc-card"));
    var empty = document.getElementById("filter-empty");
    var apply = function () {
      var words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      var showUnbound = unbound.checked || words.length > 0;
      var any = false;
      cards.forEach(function (card) {
        var shown = 0;
        card.querySelectorAll(".sc").forEach(function (item) {
          var text = (item.textContent + " " + (item.getAttribute("title") || "")).toLowerCase();
          var match = words.every(function (w) { return text.indexOf(w) !== -1; });
          var visible = match && (showUnbound || !item.classList.contains("unbound"));
          item.hidden = !visible;
          if (visible) shown++;
        });
        card.hidden = shown === 0;
        if (shown) any = true;
      });
      empty.hidden = any;
    };
    input.addEventListener("input", apply);
    unbound.addEventListener("change", apply);
    apply();
  }

  var links = document.querySelectorAll(".toc a");
  if (!links.length || !("IntersectionObserver" in window)) return;
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove("active"); });
      var a = byId[e.target.id];
      if (a) a.classList.add("active");
    });
  }, { rootMargin: "-80px 0px -70% 0px" });
  document.querySelectorAll(".doc h2[id]").forEach(function (h) { observer.observe(h); });
})();
