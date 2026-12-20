/* ==========================================================================
   auth.js : sign-in / create-account dialog, account menu, and the "gate"
   that stops enquiry forms until the visitor has an account.
   ========================================================================== */
(function () {
  "use strict";
  var H = window.HUB, e = H.esc, B = H.backend;
  var dlg, after = null;

  function build() {
    if (dlg) return;
    dlg = document.createElement("dialog");
    dlg.className = "auth-dialog";
    dlg.setAttribute("aria-label", "Account");
    dlg.innerHTML =
      '<div class="auth-box"><button type="button" class="icon-btn auth-x" data-x aria-label="Close">&times;</button>' +
      '<img class="auth-logo" src="assets/img/brand/logo-hub-sm.png" width="64" height="64" alt="">' +
      '<h2 id="auth-title">Create your free account</h2><p class="muted" id="auth-reason">An account lets Alfred know who is asking and reply to the right person.</p>' +
      '<div class="auth-tabs" role="tablist"><button type="button" role="tab" data-tab="up" aria-selected="true">Create account</button><button type="button" role="tab" data-tab="in" aria-selected="false">Sign in</button></div>' +
      '<form id="auth-form" novalidate><div class="field" data-f="name"><label for="au-name">Full name</label><input id="au-name" autocomplete="name" maxlength="80"></div>' +
      '<div class="field"><label for="au-email">Email</label><input id="au-email" type="email" autocomplete="email" maxlength="150"></div>' +
      '<div class="field"><label for="au-pw">Password</label><input id="au-pw" type="password" autocomplete="new-password" maxlength="100"><div class="hint" data-f="pwhint">At least 8 characters.</div></div>' +
      '<label class="consent" data-f="terms"><input type="checkbox" id="au-terms"><span>I have read and agree to the <a href="terms.html" target="_blank">Terms of Service</a> and <a href="privacy.html" target="_blank">Privacy Policy</a>.</span></label>' +
      '<div class="error" id="au-err" role="alert" aria-live="polite"></div>' +
      '<button class="btn" type="submit" id="au-go">Create account</button>' +
      '<p class="auth-links"><button type="button" class="linkish" data-forgot hidden>Forgot password?</button></p></form>' +
      '<p class="auth-mode" id="auth-mode"></p></div>';
    document.body.appendChild(dlg);
    var mode = "up";
    function setMode(m) {
      mode = m;
      dlg.querySelectorAll("[data-tab]").forEach(function (t) { t.setAttribute("aria-selected", String(t.dataset.tab === m)); });
      dlg.querySelector('[data-f="name"]').hidden = m === "in";
      dlg.querySelector('[data-f="terms"]').hidden = m === "in";
      dlg.querySelector('[data-f="pwhint"]').hidden = m === "in";
      dlg.querySelector("[data-forgot]").hidden = m === "up";
      dlg.querySelector("#au-go").textContent = m === "up" ? "Create account" : "Sign in";
      dlg.querySelector("#auth-title").textContent = m === "up" ? "Create your free account" : "Welcome back";
      dlg.querySelector("#au-pw").setAttribute("autocomplete", m === "up" ? "new-password" : "current-password");
      dlg.querySelector("#au-err").textContent = "";
      dlg.querySelector("#auth-mode").innerHTML = B.mode === "preview" ? "<strong>Preview mode:</strong> accounts are saved only in this browser until the live database is connected." : "";
    }
    dlg._setMode = setMode;
    dlg.querySelectorAll("[data-tab]").forEach(function (t) { t.addEventListener("click", function () { setMode(t.dataset.tab); }); });
    dlg.querySelector("[data-x]").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (ev) { if (ev.target === dlg) dlg.close(); });
    dlg.querySelector("[data-forgot]").addEventListener("click", function () {
      var err = dlg.querySelector("#au-err");
      B.resetPassword(dlg.querySelector("#au-email").value).then(function () { err.style.color = "var(--accent-2)"; err.textContent = "If that email has an account, a reset link is on its way."; }, function (x) { err.style.color = ""; err.textContent = x.message; });
    });
    dlg.querySelector("#auth-form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var err = dlg.querySelector("#au-err"), btn = dlg.querySelector("#au-go");
      err.style.color = ""; err.textContent = "";
      var em = dlg.querySelector("#au-email").value, pw = dlg.querySelector("#au-pw").value;
      var p;
      if (mode === "up") {
        if (!dlg.querySelector("#au-terms").checked) { err.textContent = "Please agree to the Terms and Privacy Policy to create an account."; return; }
        p = B.signUp(dlg.querySelector("#au-name").value, em, pw);
      } else p = B.signIn(em, pw);
      btn.disabled = true;
      p.then(function (r) {
        btn.disabled = false;
        if (r.needsConfirm) { err.style.color = "var(--accent-2)"; err.textContent = "Almost done: we sent a confirmation link to your email. Open it, then come back and sign in."; setMode("in"); return; }
        dlg.querySelector("#au-pw").value = "";
        dlg.close();
        if (after) { var f = after; after = null; f(r.user); }
      }, function (x) { btn.disabled = false; err.textContent = x.message; });
    });
  }

  /** Open the dialog. mode: "up" | "in". opts.reason: text under the title. opts.then: callback after success. */
  function open(mode, opts) {
    build(); opts = opts || {};
    after = opts.then || null;
    dlg.querySelector("#auth-reason").textContent = opts.reason || "An account lets Alfred know who is asking and reply to the right person.";
    dlg._setMode(mode || "up");
    if (!dlg.open) dlg.showModal();
    dlg.querySelector(mode === "in" ? "#au-email" : "#au-name").focus();
  }

  /* ---------- header account button ---------- */
  function paintAccount() {
    var host = document.getElementById("account-slot");
    if (!host) return;
    var u = B.user();
    if (!u) {
      host.innerHTML = '<button type="button" class="btn btn--ghost btn--sm" data-auth="in">Sign in</button>';
      host.querySelector("button").addEventListener("click", function () { open("in", { reason: "Sign in to send enquiries to Alfred." }); });
      return;
    }
    host.innerHTML = '<div class="acct"><button type="button" class="acct__btn" aria-expanded="false" aria-label="Account menu"><span>' + e((u.name || "?").charAt(0).toUpperCase()) + '</span></button>' +
      '<div class="acct__menu" hidden><strong>' + e(u.name) + '</strong><small>' + e(u.email) + '</small>' +
      (u.admin ? '<a href="admin.html" data-u="admin.html">Admin desk</a>' : "") +
      '<button type="button" data-out>Sign out</button></div></div>';
    var b = host.querySelector(".acct__btn"), m = host.querySelector(".acct__menu");
    b.addEventListener("click", function (ev) { ev.stopPropagation(); m.hidden = !m.hidden; b.setAttribute("aria-expanded", String(!m.hidden)); });
    document.addEventListener("click", function () { m.hidden = true; b.setAttribute("aria-expanded", "false"); });
    host.querySelector("[data-out]").addEventListener("click", function () { B.signOut().then(function () { if (H.afterSignOut) H.afterSignOut(); }); });
  }
  B.onAuth(paintAccount);

  /* ---------- gate: forms are hidden until signed in ---------- */
  /** form: the <form>; extras: other elements to hide while locked (e.g. step list). */
  function gate(form, extras, what) {
    if (!form) return;
    var box = form.parentNode.querySelector(".gate");
    if (box) box.remove();
    box = document.createElement("div");
    box.className = "gate"; box.setAttribute("role", "region"); box.setAttribute("aria-label", "Account required");
    box.innerHTML = '<h2>Create a free account to ' + e(what || "send an enquiry") + '</h2><p>New visitors need an account first. It takes under a minute, and it lets Alfred reply to the right person and keep your requests together.</p>' +
      '<div class="btn-row"><button type="button" class="btn" data-g="up">Create account</button><button type="button" class="btn btn--ghost" data-g="in">I already have an account</button></div>' +
      '<p class="muted gate__fine">By creating an account you agree to the <a href="terms.html">Terms</a> and <a href="privacy.html">Privacy Policy</a>.</p>';
    form.parentNode.insertBefore(box, form);
    function apply() {
      var u = B.user();
      box.hidden = !!u;
      form.hidden = !u;
      (extras || []).forEach(function (x) { if (x) x.hidden = !u; });
      if (u) {
        var n = form.querySelector('[name="name"]'), m = form.querySelector('[name="email"]');
        if (n && !n.value) n.value = u.name;
        if (m) { m.value = u.email; m.readOnly = true; m.setAttribute("aria-describedby", "acct-note"); if (!form.querySelector("#acct-note")) { var f = m.closest(".field"); if (f) { var h = document.createElement("div"); h.className = "hint"; h.id = "acct-note"; h.textContent = "From your account, so Alfred replies to the right address."; f.appendChild(h); } } }
      }
    }
    box.querySelectorAll("[data-g]").forEach(function (b) { b.addEventListener("click", function () { open(b.dataset.g, { reason: "Sign in or create an account to " + (what || "send an enquiry") + ".", then: apply }); }); });
    apply();
    B.onAuth(apply);
  }

  H.auth = { open: open, gate: gate, paint: paintAccount };
})();
