/* ==========================================================================
   forms.js : validation, draft saving and FormSubmit sending.
   FormSubmit needs no password or API key. NEVER put secrets in this file.
   ========================================================================== */
(function () {
  "use strict";
  var H = window.HUB;
  var e = H.esc;
  var site = H.api.getSite();
  var loadedAt = Date.now();
  function resetTimer() { loadedAt = Date.now(); }

  function fieldOf(el) { return el.closest(".field") || el.parentElement; }
  function errorBox(el) { var f = fieldOf(el); return f ? f.querySelector(".error") : null; }

  function setError(el, msg) {
    var box = errorBox(el);
    if (box) { box.textContent = msg || ""; }
    if (el.tagName === "FIELDSET") return;
    if (msg) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
  }

  /** Validate every control inside `scope`. Returns true when all are valid. */
  function validate(scope) {
    var ok = true, first = null;
    function fail(el, msg) { ok = false; setError(el, msg); if (!first) first = el; }

    scope.querySelectorAll("input, select, textarea").forEach(function (el) {
      if (el.name === "_honey" || el.type === "checkbox" && el.closest("[data-group]")) return;
      var v = (el.value || "").trim();
      setError(el, "");
      if (el.type === "checkbox") {
        if (el.required && !el.checked) fail(el, "Please tick this box to continue.");
        return;
      }
      if (el.required && !v) return fail(el, "This field is required.");
      if (el.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return fail(el, "Enter a valid email address.");
      if (el.dataset.min && v && v.length < parseInt(el.dataset.min, 10)) return fail(el, "Please write at least " + el.dataset.min + " characters.");
    });

    scope.querySelectorAll("[data-group][data-required]").forEach(function (g) {
      var any = g.querySelector("input:checked");
      var box = g.parentElement.querySelector(".error");
      if (box) box.textContent = any ? "" : "Please choose at least one option.";
      if (!any) { ok = false; if (!first) first = g.querySelector("input"); }
    });

    if (first) first.focus();
    return ok;
  }

  /** Collect values using each control's data-label as the email field name. */
  function collect(form) {
    var out = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.name === "_honey" || el.disabled || el.type === "button" || el.type === "submit") return;
      var key = el.dataset.label || el.name;
      if (el.type === "checkbox") {
        if (!el.checked) return;
        var val = el.dataset.group ? el.value : "Yes";
        out[key] = out[key] ? out[key] + ", " + val : val;
      } else if (el.type === "radio") {
        if (el.checked) out[key] = el.value;
      } else {
        var v = (el.value || "").trim();
        if (v) out[key] = v;
      }
    });
    return out;
  }

  /** Send to FormSubmit (AJAX endpoint). Resolves { ok, message }. */
  function send(fields, subject) {
    var body = Object.assign({}, fields, { _subject: subject, _template: "table", _captcha: "false" });
    var reply = fields.Email || fields.email;
    if (reply) body._replyto = reply;
    return fetch(site.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body)
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        var ok = res.ok && (data.success === true || data.success === "true");
        return { ok: ok, message: data.message || "" };
      });
    }).catch(function () { return { ok: false, message: "network" }; });
  }

  /** Bot checks. Returns "bot" (silently drop), "fast" (ask to retry) or "". */
  function botCheck(form) {
    var hp = form.querySelector('[name="_honey"]');
    if (hp && hp.value) return "bot";
    if ((Date.now() - loadedAt) / 1000 < (site.formMinSeconds || 4)) return "fast";
    return "";
  }

  function status(el, kind, title, html) {
    el.className = "form-status is-shown form-status--" + kind;
    el.innerHTML = "<h3>" + e(title) + "</h3>" + html;
    el.setAttribute("tabindex", "-1");
    el.focus();
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function clearStatus(el) { el.className = "form-status"; el.innerHTML = ""; }

  function fallbackHtml(subject) {
    var mail = "mailto:" + site.email + "?subject=" + encodeURIComponent(subject);
    return '<p>Your message was not sent. Nothing is lost: your answers are saved in this browser. You can try again, or contact Alfred directly:</p>' +
      '<p><a class="btn btn--sm" href="' + e(mail) + '">Email Alfred</a> <a class="btn btn--ghost btn--sm" href="' + e(site.whatsappLink) + '" target="_blank" rel="noopener">WhatsApp</a></p>';
  }

  /* ---------- Draft saving (browser storage; private to this browser) ---------- */
  function saveDraft(form, key) {
    try {
      var data = {};
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || el.name === "_honey" || el.type === "button" || el.type === "submit") return;
        if (el.type === "checkbox") { (data[el.name] = data[el.name] || []); if (el.checked) data[el.name].push(el.value); }
        else if (el.type === "radio") { if (el.checked) data[el.name] = el.value; }
        else data[el.name] = el.value;
      });
      localStorage.setItem("hub-draft-" + key, JSON.stringify(data));
    } catch (err) { /* storage unavailable: ignore */ }
  }
  function restoreDraft(form, key) {
    try {
      var raw = localStorage.getItem("hub-draft-" + key);
      if (!raw) return;
      var data = JSON.parse(raw);
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || !(el.name in data)) return;
        if (el.type === "checkbox") el.checked = Array.isArray(data[el.name]) ? data[el.name].indexOf(el.value) !== -1 : !!data[el.name];
        else if (el.type === "radio") el.checked = el.value === data[el.name];
        else if (!el.value) el.value = data[el.name];
      });
    } catch (err) { /* ignore */ }
  }
  function clearDraft(key) { try { localStorage.removeItem("hub-draft-" + key); } catch (err) { /* ignore */ } }
  function watchDraft(form, key) {
    var t;
    form.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { saveDraft(form, key); }, 400); });
    form.addEventListener("change", function () { saveDraft(form, key); });
  }

  H.forms = { resetTimer: resetTimer, validate: validate, collect: collect, send: send, botCheck: botCheck, status: status, clearStatus: clearStatus, fallbackHtml: fallbackHtml, saveDraft: saveDraft, restoreDraft: restoreDraft, clearDraft: clearDraft, watchDraft: watchDraft };
})();
