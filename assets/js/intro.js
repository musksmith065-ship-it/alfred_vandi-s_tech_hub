/* ==========================================================================
   intro.js : the 3D opening animation (cubes assemble, then the brand name).
   Plays once each time a visitor opens the site (once per browser session).
   Tap or press any key to skip. Honours "reduce motion".
   ========================================================================== */
(function () {
  "use strict";
  var el = document.getElementById("founderIntro");
  var root = document.documentElement;
  if (!el) return;
  function finish() {
    if (el.classList.contains("is-done")) return;
    el.classList.add("is-done");
    root.classList.remove("has-intro");
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 800);
  }
  if (!root.classList.contains("has-intro")) { el.parentNode.removeChild(el); return; }
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var holder = document.getElementById("introBlocks");
  if (holder && !reduce) {
    var count = window.innerWidth < 600 ? 30 : 54;
    for (var i = 0; i < count; i++) {
      var c = document.createElement("span");
      c.className = "intro-cube";
      var a = (i / count) * Math.PI * 2, r = Math.min(window.innerWidth, window.innerHeight) * (.35 + Math.random() * .45);
      c.style.setProperty("--sx", Math.cos(a) * r + "px");
      c.style.setProperty("--sy", Math.sin(a) * r + "px");
      c.style.setProperty("--sz", (Math.random() - .5) * 900 + "px");
      c.style.setProperty("--rx", Math.random() * 720 - 360 + "deg");
      c.style.setProperty("--ry", Math.random() * 720 - 360 + "deg");
      c.style.setProperty("--rz", Math.random() * 720 - 360 + "deg");
      c.style.animationDelay = Math.random() * .55 + "s";
      holder.appendChild(c);
    }
  }
  setTimeout(finish, reduce ? 1200 : 4500);
  el.addEventListener("click", finish);
  document.addEventListener("keydown", finish, { once: true });
})();
