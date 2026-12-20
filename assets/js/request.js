/* ==========================================================================
   request.js : the adaptive service-request wizard.
   Step 1 pick a service -> Step 2 service-specific questions (from
   data/services.js) -> Step 3 contact details and consent -> send.
   ========================================================================== */
(function () {
  "use strict";
  var H = window.HUB;
  /** Called once on the request page (or after each visit in the single-file build). */
  H.initRequest = function () {
  var e = H.esc, api = H.api, site = api.getSite();
  var form = document.getElementById("request-form");
  if (!form) return;

  var services = api.getServices();
  var step = 1, current = null;
  var pick = document.getElementById("svc-pick"), dyn = document.getElementById("dynamic"), stEl = document.getElementById("form-status");
  var panels = [document.getElementById("step-1"), document.getElementById("step-2"), document.getElementById("step-3")];
  var steps = document.querySelectorAll(".steps li");
  var back = document.getElementById("back"), next = document.getElementById("next"), submit = document.getElementById("submit");
  var summary = document.getElementById("summary");
  H.auth.gate(form, [document.querySelector(".steps")], "request a service");

  pick.innerHTML = services.map(function (s) {
    return '<label><input type="radio" name="service" value="' + e(s.id) + '" required><strong>' + e(s.title) + "</strong><small>" + e(s.short) + "</small></label>";
  }).join("");

  function fieldHtml(q, i) {
    var id = "q" + i, req = q.required ? " required" : "", star = q.required ? "" : ' <span class="muted" style="font-weight:400">(optional)</span>';
    var label = '<label for="' + id + '">' + e(q.label) + star + "</label>";
    var err = '<div class="error" id="' + id + '-err" aria-live="polite"></div>';
    var meta = ' name="' + id + '" data-label="' + e(q.name) + '" aria-describedby="' + id + '-err"';
    if (q.type === "textarea") return '<div class="field">' + label + '<textarea id="' + id + '"' + meta + req + ' placeholder="' + e(q.placeholder || "") + '" maxlength="2000"></textarea>' + err + "</div>";
    if (q.type === "select") return '<div class="field">' + label + '<select id="' + id + '"' + meta + req + '><option value="">Choose one</option>' + q.options.map(function (o) { return "<option>" + e(o) + "</option>"; }).join("") + "</select>" + err + "</div>";
    if (q.type === "checks") return '<fieldset class="field"><legend>' + e(q.label) + star + '</legend><div class="check-group" data-group' + (q.required ? " data-required" : "") + ">" + q.options.map(function (o) { return '<label><input type="checkbox" name="' + id + '" data-group data-label="' + e(q.name) + '" value="' + e(o) + '">' + e(o) + "</label>"; }).join("") + "</div>" + err + "</fieldset>";
    if (q.type === "authorize") return '<div class="field"><label class="consent"><input type="checkbox" id="' + id + '"' + meta + " required><span>" + e(q.label) + "</span></label>" + err + "</div>";
    return '<div class="field">' + label + '<input type="text" id="' + id + '"' + meta + req + ' placeholder="' + e(q.placeholder || "") + '" maxlength="200">' + err + "</div>";
  }

  function renderQuestions(svc) {
    var html = svc.questions.map(fieldHtml).join("");
    html += '<div class="field"><label for="budget">Estimated budget <span class="muted" style="font-weight:400">(optional)</span></label><input type="text" id="budget" name="budget" data-label="Estimated budget" placeholder="For example: SLE 5,000 or USD 200" maxlength="80" aria-describedby="budget-err"><div class="hint">Skip this if you prefer a quote first.</div><div class="error" id="budget-err"></div></div>';
    html += '<div class="field"><label for="extra">Anything else? <span class="muted" style="font-weight:400">(optional)</span></label><textarea id="extra" name="extra" data-label="Additional requirements" maxlength="2000"></textarea><div class="error"></div></div>';
    dyn.innerHTML = html;
    document.getElementById("svc-title").textContent = svc.title;
  }

  function show(n) {
    step = n;
    panels.forEach(function (p, i) { p.hidden = i !== n - 1; });
    steps.forEach(function (s, i) { s.classList.toggle("is-on", i === n - 1); s.classList.toggle("is-done", i < n - 1); s.setAttribute("aria-current", i === n - 1 ? "step" : "false"); });
    back.hidden = n === 1; next.hidden = n === 3; submit.hidden = n !== 3;
    if (n === 3) summary.textContent = "Service: " + current.title;
    window.scrollTo({ top: document.querySelector(".steps").getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
  }

  function choose(id) {
    var svc = api.getService(id);
    if (!svc) return false;
    current = svc;
    var r = pick.querySelector('input[value="' + id + '"]'); if (r) r.checked = true;
    renderQuestions(svc);
    H.forms.restoreDraft(form, "request-" + id);
    return true;
  }

  pick.addEventListener("change", function (ev) { if (ev.target.name === "service") choose(ev.target.value); });
  back.addEventListener("click", function () { H.forms.clearStatus(stEl); show(step - 1); });
  next.addEventListener("click", function () {
    H.forms.clearStatus(stEl);
    if (step === 1) {
      if (!current) { var er = document.getElementById("pick-err"); er.textContent = "Please choose a service to continue."; return; }
      document.getElementById("pick-err").textContent = "";
      show(2);
    } else if (step === 2) {
      if (H.forms.validate(panels[1])) show(3);
    }
  });

  H.forms.watchDraft(form, "request");
  form.addEventListener("input", function () { if (current) H.forms.saveDraft(form, "request-" + current.id); });
  form.addEventListener("change", function () { if (current) H.forms.saveDraft(form, "request-" + current.id); });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    H.forms.clearStatus(stEl);
    if (!current) { show(1); return; }
    if (!H.forms.validate(panels[1])) { show(2); return; }
    if (!H.forms.validate(panels[2])) return;
    var bot = H.forms.botCheck(form);
    if (bot === "bot") { H.forms.status(stEl, "ok", "Request sent", "<p>Thank you.</p>"); return; }
    if (bot === "fast") { H.forms.status(stEl, "err", "Please wait a moment", "<p>That was very quick. Please review your answers and send again.</p>"); return; }
    var acct = H.backend.user();
    if (!acct) { H.auth.open("up", { reason: "Create an account to send your request." }); return; }
    var data = H.forms.collect(form);
    delete data.service; // replaced by the readable title below
    var fields = Object.assign({ Service: current.title, "Account email": acct.email }, data);
    var subject = "[Service Request] " + current.title + ": " + (fields.Name || "New inquiry");
    submit.disabled = true; submit.textContent = "Sending...";
    H.forms.send(fields, subject).then(function (r) {
      submit.disabled = false; submit.textContent = "Send request";
      if (r.ok) {
        H.backend.addEnquiry("request", subject, fields).catch(function () {});
        H.forms.clearDraft("request-" + current.id);
        form.hidden = true;
        document.querySelector(".steps").hidden = true;
        H.forms.status(stEl, "ok", "Request sent", "<p>Thank you. Alfred has received your request for <strong>" + e(current.title) + "</strong> and will reply by email with questions or a quote.</p><p><a class=\"btn btn--sm\" href=\"index.html\">Back to home</a></p>");
      } else {
        H.forms.status(stEl, "err", "Request not sent", H.forms.fallbackHtml(subject));
      }
    });
  });

  // Pre-select from ?service=
  var pre = H.param("service");
  if (pre && choose(pre)) show(2); else show(1);
  };
  if (!H.bundle) H.initRequest();
})();
