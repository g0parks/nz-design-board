/* Now & Zen design board — shared review toolbar (not part of the final design).
   Each concept page sets <html data-concept="01" data-logo-default="evolved|original">
   and marks up BOTH logo variants:
     <span class="logo-evolved">...</span>  <span class="logo-original">...</span>
   This script injects the visibility rule, a small floating toolbar
   (board link, prev/next, logo toggle), and persists the logo choice per concept. */
(function () {
  var CONCEPTS = [
    { id: "01", slug: "01-alpenglow", name: "Alpenglow" },
    { id: "02", slug: "02-aspen-sage", name: "Aspen & Sage" },
    { id: "03", slug: "03-hearth-stone", name: "Hearth & Stone" },
    { id: "04", slug: "04-snowmelt", name: "Snowmelt" },
    { id: "05", slug: "05-lantern", name: "Lantern" }
  ];
  var root = document.documentElement;
  var id = root.getAttribute("data-concept") || "00";
  var key = "nz-board-logo-" + id;
  var params = new URLSearchParams(location.search);
  var chrome = params.get("chrome") !== "0";
  var logo = params.get("logo") || localStorage.getItem(key) || root.getAttribute("data-logo-default") || "evolved";
  root.setAttribute("data-logo", logo);

  var css = document.createElement("style");
  css.textContent =
    'html[data-logo="evolved"] .logo-original{display:none!important}' +
    'html[data-logo="original"] .logo-evolved{display:none!important}' +
    '.nzb{position:fixed;left:12px;bottom:12px;z-index:2147483000;display:flex;gap:4px;align-items:center;' +
    'font:500 12px/1 ui-sans-serif,system-ui,sans-serif;background:rgba(20,20,20,.82);color:#fff;padding:5px;border-radius:999px;' +
    'box-shadow:0 4px 18px rgba(0,0,0,.25);opacity:.55;transition:opacity .2s}' +
    '.nzb:hover,.nzb:focus-within{opacity:1}' +
    '.nzb a,.nzb button{all:unset;cursor:pointer;padding:7px 10px;border-radius:999px;color:#fff;white-space:nowrap}' +
    '.nzb a:hover,.nzb button:hover,.nzb a:focus-visible,.nzb button:focus-visible{background:rgba(255,255,255,.16)}' +
    '.nzb .on{background:#fff;color:#111}' +
    '.nzb .lbl{opacity:.6;padding:0 4px 0 8px}' +
    '@media (max-width:760px){.nzb{bottom:auto;top:auto;left:8px;bottom:84px}.nzb .hide-sm{display:none}}';
  document.head.appendChild(css);

  if (!chrome) return;
  var i = CONCEPTS.findIndex(function (c) { return c.id === id; });
  var prev = CONCEPTS[(i - 1 + CONCEPTS.length) % CONCEPTS.length];
  var next = CONCEPTS[(i + 1) % CONCEPTS.length];

  function build() {
    var bar = document.createElement("div");
    bar.className = "nzb";
    bar.setAttribute("aria-label", "Design board review toolbar");
    bar.innerHTML =
      '<a href="../../index.html" title="Back to board">&#9638; Board</a>' +
      '<a class="hide-sm" href="../' + prev.slug + '/index.html" title="Previous: ' + prev.name + '">&larr;</a>' +
      '<a class="hide-sm" href="../' + next.slug + '/index.html" title="Next: ' + next.name + '">&rarr;</a>' +
      '<span class="lbl">Logo</span>' +
      '<button type="button" data-l="evolved">Evolved</button>' +
      '<button type="button" data-l="original">Original</button>';
    document.body.appendChild(bar);
    function paint() {
      bar.querySelectorAll("button").forEach(function (b) {
        b.classList.toggle("on", b.getAttribute("data-l") === root.getAttribute("data-logo"));
      });
    }
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-l]");
      if (!b) return;
      var v = b.getAttribute("data-l");
      root.setAttribute("data-logo", v);
      localStorage.setItem(key, v);
      paint();
    });
    paint();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
