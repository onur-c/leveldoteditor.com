// Home page: screenshots open large on the page (never navigate away).
(function () {
  var box = document.getElementById("lightbox");

  // ---- lightbox
  if (!box || typeof box.showModal !== "function") return;  // old browser: links open the picture
  var img = box.querySelector("img");
  var cap = box.querySelector("figcaption");
  var list = [];
  var at = 0;

  function items() {
    return Array.prototype.slice.call(document.querySelectorAll(".shots .zoom")).map(function (a) {
      var fc = a.parentNode.querySelector("figcaption");
      return { src: a.getAttribute("href"), caption: fc ? fc.textContent : "" };
    });
  }
  function show(i) {
    at = (i + list.length) % list.length;
    img.src = list[at].src;
    img.alt = list[at].caption;
    cap.textContent = list[at].caption;
  }
  document.querySelectorAll(".zoom").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      list = items();
      var href = a.getAttribute("href");
      var i = list.findIndex(function (x) { return x.src === href; });
      show(i < 0 ? 0 : i);
      box.showModal();
      box.focus();  // arrows and Esc work at once; no button starts out focused
    });
  });
  box.querySelector(".lb-close").addEventListener("click", function () { box.close(); });
  box.querySelector(".lb-prev").addEventListener("click", function () { show(at - 1); });
  box.querySelector(".lb-next").addEventListener("click", function () { show(at + 1); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });  // the dark area around
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { show(at + 1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { show(at - 1); e.preventDefault(); }
  });
})();
