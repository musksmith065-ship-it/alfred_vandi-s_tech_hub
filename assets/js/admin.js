/* ==========================================================================
   admin.js : the Admin Desk (admin.html). Alfred publishes projects, systems,
   services, creative pieces and design work WITHOUT touching the source code.

   Security: this screen only decides what to SHOW. The real lock is in the
   database (supabase/setup.sql): only the account listed in the "admins" table
   can create, change or delete content. A visitor who opens this page without
   being that admin sees a sign-in box and nothing else.
   ========================================================================== */
(function () {
  "use strict";
  var H = window.HUB, e = H.esc, B = H.backend;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  var CATS = ["University", "Personal", "Business", "Web app", "Management system", "Experimental", "UI/UX", "Other"];
  var STATUS_OPTS = Object.keys(H.STATUS).map(function (k) { return [k, H.STATUS[k].label + (k === "live" ? " (finished and in use)" : k === "concept" ? " (just an idea)" : k === "development" ? " (still being built)" : k === "prototype" ? " (early working draft)" : " (being tested)")]; });
  var HELP_STATUS = "Be honest: only choose Live when people can really use it. Anything else shows visitors that it is still under development.";

  var KINDS = {
    project: {
      label: "Projects", one: "project", title: "title", status: "status",
      fields: [
        { k: "title", l: "Title", t: "text", req: 1 },
        { k: "status", l: "Is it finished?", t: "select", opts: STATUS_OPTS, req: 1, help: HELP_STATUS },
        { k: "category", l: "Category", t: "select", opts: CATS.map(function (c) { return [c, c]; }), req: 1 },
        { k: "year", l: "Year", t: "text", ph: "2026" },
        { k: "course", l: "Course (university projects)", t: "text", ph: "Course code and name" },
        { k: "featured", l: "Show on the home page", t: "bool" },
        { k: "summary", l: "Short summary (1-2 sentences)", t: "textarea", req: 1, rows: 3 },
        { k: "cover", l: "Cover image", t: "image" },
        { k: "overview", l: "Overview", t: "textarea", rows: 4 },
        { k: "problem", l: "The problem it solves", t: "textarea", rows: 4 },
        { k: "solution", l: "How it solves it", t: "textarea", rows: 4 },
        { k: "technologies", l: "Technologies (separate with commas)", t: "tags", ph: "HTML, CSS, JavaScript" },
        { k: "features", l: "Features (one per line)", t: "lines" },
        { k: "screenshots", l: "Screenshots", t: "gallery" },
        { k: "challenges", l: "Challenges (one per line)", t: "lines" },
        { k: "lessons", l: "Lessons learned (one per line)", t: "lines" },
        { k: "demoUrl", l: "Live demo link (leave empty if none)", t: "text", ph: "https://" },
        { k: "codeUrl", l: "Source code link (leave empty if none)", t: "text", ph: "https://github.com/..." }
      ]
    },
    system: {
      label: "Alfred's Systems", one: "system", title: "name", status: "stage",
      fields: [
        { k: "name", l: "System name", t: "text", req: 1 },
        { k: "tagline", l: "Tagline (one line)", t: "text", req: 1 },
        { k: "stage", l: "Is it finished?", t: "select", opts: STATUS_OPTS, req: 1, help: HELP_STATUS },
        { k: "monogram", l: "Monogram (1-3 letters)", t: "text" },
        { k: "color", l: "Brand colour", t: "color" },
        { k: "category", l: "Category", t: "select", opts: CATS.map(function (c) { return [c, c]; }) },
        { k: "featured", l: "Show on the home page", t: "bool" },
        { k: "summary", l: "Short description", t: "textarea", req: 1, rows: 3 },
        { k: "cover", l: "Cover image", t: "image" },
        { k: "problem", l: "The problem", t: "textarea", rows: 4 },
        { k: "audience", l: "Who it is for", t: "textarea", rows: 2 },
        { k: "solution", l: "How it solves it", t: "textarea", rows: 4 },
        { k: "features", l: "Features (one per line)", t: "lines" },
        { k: "technologies", l: "Technologies (commas)", t: "tags" },
        { k: "screenshots", l: "Screenshots", t: "gallery" },
        { k: "roadmap", l: "Roadmap (one step per line; start a line with [x] if it is done)", t: "roadmap", help: "Example:\n[x] Requirements and design\n[ ] Testing with real users" },
        { k: "challenges", l: "Challenges (one per line)", t: "lines" },
        { k: "lessons", l: "Lessons learned (one per line)", t: "lines" },
        { k: "demoUrl", l: "Live demo link", t: "text", ph: "https://" },
        { k: "codeUrl", l: "Source code link", t: "text", ph: "https://github.com/..." }
      ]
    },
    service: {
      label: "Services", one: "service", title: "title",
      fields: [
        { k: "title", l: "Service name", t: "text", req: 1 },
        { k: "short", l: "One-line summary", t: "text", req: 1 },
        { k: "description", l: "Description", t: "textarea", req: 1, rows: 4 },
        { k: "includes", l: "What is included (one per line)", t: "lines" },
        { k: "deliverables", l: "What the client receives (one per line)", t: "lines" },
        { k: "customers", l: "Who it is for (one per line)", t: "lines" }
      ]
    },
    creative: {
      label: "Creative pieces", one: "creative piece", title: "title",
      fields: [
        { k: "type", l: "Type", t: "select", req: 1, opts: [["spoken", "Spoken word"], ["motivation", "Motivation"], ["quote", "Quote"], ["reflection", "Reflection"], ["writing", "Writing"], ["social", "Social"]] },
        { k: "title", l: "Title (optional for quotes)", t: "text" },
        { k: "text", l: "Text (the quote, poem, message or description)", t: "textarea", req: 1, rows: 6 },
        { k: "videoUrl", l: "Video link (YouTube or other)", t: "text", ph: "https://" },
        { k: "poster", l: "Thumbnail image", t: "image" },
        { k: "featured", l: "Make this the featured piece on the Creative page", t: "bool" }
      ]
    },
    design: {
      label: "Design work", one: "design piece", title: "title",
      fields: [
        { k: "title", l: "Title", t: "text", req: 1 },
        { k: "kind", l: "Kind", t: "select", opts: ["Logo", "Flyer", "Poster", "UI concept", "Social media", "Branding", "Other"].map(function (c) { return [c, c]; }), req: 1 },
        { k: "image", l: "Image", t: "image", req: 1 },
        { k: "alt", l: "Describe the image (for screen readers)", t: "text" }
      ]
    }
  };
  var ORDER = ["project", "system", "service", "creative", "design"];

  var root, rows = [], tab = "project", editing = null;

  function toast(msg, bad) {
    var t = $("#adm-toast"); if (!t) return;
    t.textContent = msg; t.className = "adm-toast is-on" + (bad ? " is-bad" : "");
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.className = "adm-toast"; }, 4200);
  }

  /* ---------------- gate ---------------- */
  function shell(inner) { root.innerHTML = '<div class="adm-toast" id="adm-toast" role="status" aria-live="polite"></div>' + inner; }

  function renderGate() {
    var u = B.user();
    if (!u) {
      shell('<div class="gate"><h2>Admin sign-in</h2><p>This area is for Alfred only. Sign in with the administrator account.</p><div class="btn-row"><button class="btn" id="adm-in" type="button">Sign in</button></div></div>');
      $("#adm-in").addEventListener("click", function () { H.auth.open("in", { reason: "Administrator sign-in.", then: start }); });
      return false;
    }
    if (!u.admin) {
      shell('<div class="gate"><h2>Not an administrator</h2><p>You are signed in as <strong>' + e(u.email) + '</strong>, which does not have admin access.</p><div class="btn-row"><button class="btn btn--ghost" id="adm-out" type="button">Sign out</button></div></div>');
      $("#adm-out").addEventListener("click", function () { B.signOut(); });
      return false;
    }
    return true;
  }

  function banner() {
    return B.mode === "preview"
      ? '<div class="adm-warn"><strong>Preview mode.</strong> Nothing here is protected, and what you save stays only in this browser: visitors will not see it. To publish for everyone, connect Supabase (the steps are in <em>SETUP-ADMIN.md</em> and take about 15 minutes).</div>'
      : '<div class="adm-ok"><strong>Connected.</strong> Everything you publish here goes live for all visitors immediately.</div>';
  }

  /* ---------------- list view ---------------- */
  function load() { return B.listContent({ all: true }).then(function (r) { rows = r; }); }

  function renderList() {
    editing = null;
    var tabs = ORDER.map(function (k) { return '<button type="button" role="tab" class="chip" data-tab="' + k + '" aria-pressed="' + (k === tab) + '">' + e(KINDS[k].label) + "</button>"; }).join("") +
      '<button type="button" role="tab" class="chip" data-tab="enq" aria-pressed="' + (tab === "enq") + '">Enquiries</button>' +
      '<button type="button" role="tab" class="chip" data-tab="set" aria-pressed="' + (tab === "set") + '">Setup</button>';
    var body = "";
    if (tab === "enq" || tab === "set") body = '<div id="adm-pane">Loading...</div>';
    else {
      var K = KINDS[tab], list = rows.filter(function (r) { return r.kind === tab; });
      body = '<div class="adm-bar"><h2>' + e(K.label) + "</h2><button type=\"button\" class=\"btn\" id=\"adm-new\">+ New " + e(K.one) + "</button></div>" +
        (list.length ? '<div class="adm-table"><div class="adm-row adm-row--h"><span>Title</span><span>Stage</span><span>Visibility</span><span></span></div>' + list.map(function (r) {
          var d = r.data, st = K.status ? d[K.status] : "";
          return '<div class="adm-row"><span><strong>' + e(d[K.title] || d.text || r.slug) + '</strong><small>' + e(r.slug) + "</small></span>" +
            "<span>" + (st ? H.render.statusBadge(st) : "&mdash;") + "</span>" +
            '<span><button type="button" class="pill ' + (r.published ? "pill--on" : "") + '" data-toggle="' + e(r.id) + '" title="Click to ' + (r.published ? "hide" : "publish") + '">' + (r.published ? "Published" : "Draft") + "</button></span>" +
            '<span class="adm-act"><button type="button" class="btn btn--ghost btn--sm" data-edit="' + e(r.id) + '">Edit</button><button type="button" class="btn btn--ghost btn--sm" data-del="' + e(r.id) + '">Delete</button></span></div>';
        }).join("") + "</div>"
          : '<div class="empty"><h3>Nothing published yet</h3><p>Use the button above to add your first ' + e(K.one) + '. Sample placeholders on the site disappear automatically once you publish real items here.</p></div>');
    }
    shell(banner() + '<div class="adm-top"><p>Signed in as <strong>' + e(B.user().email) + '</strong></p></div><div class="chips" role="tablist" aria-label="Sections">' + tabs + "</div>" + body);
    root.querySelectorAll("[data-tab]").forEach(function (b) { b.addEventListener("click", function () { tab = b.dataset.tab; renderList(); }); });
    if (tab === "enq") return renderEnquiries();
    if (tab === "set") return renderSetup();
    $("#adm-new").addEventListener("click", function () { openEditor(null); });
    root.querySelectorAll("[data-edit]").forEach(function (b) { b.addEventListener("click", function () { openEditor(b.dataset.edit); }); });
    root.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        var r = rows.filter(function (x) { return x.id === b.dataset.del; })[0];
        if (!confirm('Delete "' + (r.data[KINDS[r.kind].title] || r.slug) + '" permanently? This cannot be undone.')) return;
        B.deleteContent(r.id).then(load).then(function () { renderList(); toast("Deleted."); }, function (x) { toast(x.message, 1); });
      });
    });
    root.querySelectorAll("[data-toggle]").forEach(function (b) {
      b.addEventListener("click", function () {
        var r = rows.filter(function (x) { return x.id === b.dataset.toggle; })[0];
        r.published = !r.published;
        B.saveContent(r).then(load).then(function () { renderList(); toast(r.published ? "Published." : "Hidden from visitors (draft)."); }, function (x) { toast(x.message, 1); });
      });
    });
  }

  function renderEnquiries() {
    B.listEnquiries().then(function (list) {
      var pane = $("#adm-pane");
      pane.innerHTML = '<div class="adm-bar"><h2>Enquiries</h2></div>' + (list.length ? list.map(function (q) {
        var p = q.payload || {};
        return '<details class="faq"><summary>' + e(q.subject || q.kind) + ' <small class="muted">· ' + e((q.created_at || "").slice(0, 10)) + " · " + e(q.status || "new") + "</small></summary>" +
          '<dl class="adm-dl">' + Object.keys(p).map(function (k) { return "<dt>" + e(k) + "</dt><dd>" + e(p[k]) + "</dd>"; }).join("") + "</dl>" +
          '<label class="muted" style="font-size:.85rem">Status <select data-q="' + e(q.id) + '"><option' + (q.status === "new" ? " selected" : "") + '>new</option><option' + (q.status === "replied" ? " selected" : "") + '>replied</option><option' + (q.status === "closed" ? " selected" : "") + ">closed</option></select></label></details>";
      }).join("") : '<div class="empty"><h3>No enquiries yet</h3><p>Requests and messages from signed-in visitors appear here (you also get each one by email).</p></div>');
      pane.querySelectorAll("[data-q]").forEach(function (s) { s.addEventListener("change", function () { B.setEnquiryStatus(s.dataset.q, s.value).then(function () { toast("Status saved."); }, function (x) { toast(x.message, 1); }); }); });
    }, function (x) { $("#adm-pane").innerHTML = '<p class="error">' + e(x.message) + "</p>"; });
  }

  function renderSetup() {
    var pane = $("#adm-pane");
    pane.innerHTML = '<div class="adm-bar"><h2>Setup and backup</h2></div>' +
      "<p>Mode: <strong>" + (B.mode === "supabase" ? "Live database (Supabase)" : "Preview (this browser only)") + "</strong>" + (B.error ? '<br><span class="error">' + e(B.error) + "</span>" : "") + "</p>" +
      (B.mode === "preview" ? "<p>To go live, follow <strong>SETUP-ADMIN.md</strong> in the zip, then paste your project URL and anon key into <code>backend</code> in <code>data/site.js</code>.</p>" : "") +
      '<p><button class="btn btn--ghost" type="button" id="adm-bk">Download a backup of all content (JSON)</button></p>';
    $("#adm-bk").addEventListener("click", function () {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(rows, null, 2)], { type: "application/json" }));
      a.download = "tech-hub-content-backup.json"; a.click();
    });
  }

  /* ---------------- editor ---------------- */
  function linesToArr(v) { return String(v || "").split("\n").map(function (s) { return s.trim(); }).filter(Boolean); }

  function fieldHtml(f, d) {
    var v = d[f.k], id = "f-" + f.k, req = f.req ? " required" : "", star = f.req ? " *" : "";
    var lab = '<label for="' + id + '">' + e(f.l) + star + "</label>", help = f.help ? '<div class="hint">' + e(f.help).replace(/\n/g, "<br>") + "</div>" : "";
    switch (f.t) {
      case "textarea": return '<div class="field">' + lab + '<textarea id="' + id + '" rows="' + (f.rows || 4) + '"' + req + ">" + e(v || "") + "</textarea>" + help + "</div>";
      case "select": return '<div class="field">' + lab + '<select id="' + id + '"' + req + ">" + f.opts.map(function (o) { return '<option value="' + e(o[0]) + '"' + (v === o[0] ? " selected" : "") + ">" + e(o[1]) + "</option>"; }).join("") + "</select>" + help + "</div>";
      case "bool": return '<div class="field"><label class="consent"><input type="checkbox" id="' + id + '"' + (v ? " checked" : "") + "><span>" + e(f.l) + "</span></label></div>";
      case "tags": return '<div class="field">' + lab + '<input id="' + id + '" value="' + e((v || []).join(", ")) + '" placeholder="' + e(f.ph || "") + '">' + help + "</div>";
      case "lines": return '<div class="field">' + lab + '<textarea id="' + id + '" rows="4">' + e((v || []).join("\n")) + "</textarea>" + help + "</div>";
      case "roadmap": return '<div class="field">' + lab + '<textarea id="' + id + '" rows="5">' + e((v || []).map(function (r) { return (r.done ? "[x] " : "[ ] ") + r.label; }).join("\n")) + "</textarea>" + help + "</div>";
      case "color": return '<div class="field">' + lab + '<input id="' + id + '" type="color" value="' + e(v || "#5cf20a") + '" style="height:44px;width:90px;padding:2px"></div>';
      case "image": return '<div class="field"><label>' + e(f.l) + star + '</label><div class="img-pick" data-img="' + f.k + '"></div></div>';
      case "gallery": return '<div class="field"><label>' + e(f.l) + '</label><div class="img-pick img-pick--multi" data-gal="' + f.k + '"></div></div>';
      default: return '<div class="field">' + lab + '<input id="' + id + '" value="' + e(v || "") + '" placeholder="' + e(f.ph || "") + '"' + req + ">" + help + "</div>";
    }
  }

  function openEditor(rowId) {
    var K = KINDS[tab];
    var row = rowId ? rows.filter(function (r) { return r.id === rowId; })[0] : { kind: tab, slug: "", data: {}, published: false };
    var d = JSON.parse(JSON.stringify(row.data || {}));
    var imgs = {}, gals = {};
    K.fields.forEach(function (f) { if (f.t === "image") imgs[f.k] = d[f.k] || ""; if (f.t === "gallery") gals[f.k] = (d[f.k] || []).slice(); });
    editing = row;

    shell(banner() + '<div class="adm-bar"><h2>' + (rowId ? "Edit " : "New ") + e(K.one) + '</h2><button type="button" class="btn btn--ghost" id="adm-back">&larr; Back to list</button></div>' +
      '<form id="adm-form" class="form" novalidate>' +
      '<div class="field"><label for="f-slug">ID (used in the web address)</label><input id="f-slug" value="' + e(row.slug) + '" ' + (rowId ? "readonly" : "") + ' placeholder="created from the title"><div class="hint">Letters, numbers and dashes. Cannot be changed after saving.</div></div>' +
      K.fields.map(function (f) { return fieldHtml(f, d); }).join("") +
      '<div class="field adm-pub"><label class="consent"><input type="checkbox" id="f-published"' + (row.published ? " checked" : "") + '><span><strong>Published</strong> (visible to every visitor). Untick to keep it as a private draft.</span></label></div>' +
      '<div class="error" id="adm-err" role="alert"></div>' +
      '<div class="btn-row"><button class="btn" type="submit" id="adm-save">Save</button><button class="btn btn--ghost" type="button" id="adm-cancel">Cancel</button></div></form>');

    function paintImgs() {
      root.querySelectorAll("[data-img]").forEach(function (box) {
        var k = box.dataset.img, src = imgs[k];
        box.innerHTML = (src ? '<img src="' + e(src) + '" alt="">' : '<span class="muted">No image yet</span>') +
          '<div><label class="btn btn--ghost btn--sm">' + (src ? "Replace" : "Choose image") + '<input type="file" accept="image/*" hidden></label>' + (src ? ' <button type="button" class="btn btn--ghost btn--sm" data-rm>Remove</button>' : "") + "</div>";
        box.querySelector("input").addEventListener("change", function (ev) { pick(ev.target.files[0], k, box); });
        var rm = box.querySelector("[data-rm]"); if (rm) rm.addEventListener("click", function () { imgs[k] = ""; paintImgs(); });
      });
      root.querySelectorAll("[data-gal]").forEach(function (box) {
        var k = box.dataset.gal, list = gals[k];
        box.innerHTML = '<div class="gal">' + list.map(function (s, i) {
          return '<div class="gal__it"><img src="' + e(s.src) + '" alt=""><input data-cap="' + i + '" placeholder="Caption" value="' + e(s.caption || "") + '"><button type="button" class="btn btn--ghost btn--sm" data-rmg="' + i + '">Remove</button></div>';
        }).join("") + '</div><label class="btn btn--ghost btn--sm">Add screenshots<input type="file" accept="image/*" multiple hidden></label>';
        box.querySelector('input[type="file"]').addEventListener("change", function (ev) {
          var files = Array.prototype.slice.call(ev.target.files); if (!files.length) return;
          toast("Uploading " + files.length + " image(s)...");
          files.reduce(function (p, f) { return p.then(function () { return B.uploadImage(f, tab).then(function (u) { gals[k].push({ src: u, alt: "", caption: "" }); }); }); }, Promise.resolve())
            .then(function () { paintImgs(); toast("Uploaded."); }, function (x) { toast(x.message, 1); });
        });
        box.querySelectorAll("[data-cap]").forEach(function (inp) { inp.addEventListener("input", function () { gals[k][+inp.dataset.cap].caption = inp.value; gals[k][+inp.dataset.cap].alt = inp.value; }); });
        box.querySelectorAll("[data-rmg]").forEach(function (b) { b.addEventListener("click", function () { gals[k].splice(+b.dataset.rmg, 1); paintImgs(); }); });
      });
    }
    function pick(file, k) {
      if (!file) return;
      toast("Uploading...");
      B.uploadImage(file, tab).then(function (u) { imgs[k] = u; paintImgs(); toast("Uploaded."); }, function (x) { toast(x.message, 1); });
    }
    paintImgs();

    var slugEl = $("#f-slug"), titleKey = "f-" + K.title;
    if (!rowId) $("#" + titleKey).addEventListener("input", function () { if (!slugEl.dataset.touched) slugEl.value = B.slugify(this.value); });
    slugEl.addEventListener("input", function () { slugEl.dataset.touched = "1"; });
    $("#adm-back").addEventListener("click", renderList);
    $("#adm-cancel").addEventListener("click", renderList);

    $("#adm-form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var err = $("#adm-err"); err.textContent = "";
      var out = {};
      for (var i = 0; i < K.fields.length; i++) {
        var f = K.fields[i], el = $("#f-" + f.k), v;
        switch (f.t) {
          case "bool": v = el.checked; break;
          case "tags": v = String(el.value).split(",").map(function (s) { return s.trim(); }).filter(Boolean); break;
          case "lines": v = linesToArr(el.value); break;
          case "roadmap": v = linesToArr(el.value).map(function (l) { var done = /^\[x\]/i.test(l); return { label: l.replace(/^\[[ xX]\]\s*/, ""), done: done }; }); break;
          case "image": v = imgs[f.k]; break;
          case "gallery": v = gals[f.k]; break;
          default: v = el.value.trim();
        }
        if (f.req && (v === "" || v == null)) { err.textContent = "Please fill in: " + f.l + "."; (el || root).focus && el && el.focus(); return; }
        out[f.k] = v;
      }
      var slug = slugEl.value.trim() ? B.slugify(slugEl.value) : B.slugify(out[K.title] || out.text);
      out.id = slug;
      if (tab === "system" && !out.monogram) out.monogram = String(out.name || "S").slice(0, 2).toUpperCase();
      if (tab === "creative") { out.date = (row.data && row.data.date) || new Date().toISOString().slice(0, 10); }
      if (tab === "project" || tab === "system") out.screenshots = (out.screenshots || []).map(function (s) { return { src: s.src, alt: s.alt || s.caption || "Screenshot", caption: s.caption || "" }; });
      if (tab === "project" && !out.cover) { err.textContent = "Please add a cover image."; return; }
      if (tab === "system" && !out.cover) out.cover = "";
      if (tab === "service") out.questions = (row.data && row.data.questions && row.data.questions.length) ? row.data.questions : [
        { name: "Project description", label: "Tell me what you need", type: "textarea", required: true, placeholder: "Describe what you want and who it is for." },
        { name: "Timeline", label: "When do you need it?", type: "text", required: false, placeholder: "For example: within 2 months" }
      ];
      if (tab === "design") { out.alt = out.alt || out.title; }
      row.kind = tab; row.slug = slug; row.data = out; row.published = $("#f-published").checked;
      var btn = $("#adm-save"); btn.disabled = true; btn.textContent = "Saving...";
      B.saveContent(row).then(load).then(function () { renderList(); toast(row.published ? "Saved and published." : "Saved as a draft."); }, function (x) { btn.disabled = false; btn.textContent = "Save"; err.textContent = x.message; });
    });
  }

  /* ---------------- start ---------------- */
  function start() {
    root = $("#admin-root"); if (!root) return;
    if (!renderGate()) return;
    shell("<p>Loading...</p>");
    load().then(function () { renderList(); }, function (x) { shell('<p class="error">' + e(x.message) + "</p>"); });
  }

  H.pages = H.pages || {};
  H.pages.admin = start;
  if (!H.onceAdmin) {
    H.onceAdmin = true;
    B.onAuth(function () { if (document.body.getAttribute("data-page") === "admin") start(); });
  }
  if (!H.bundle) H.ready.then(function () { if (document.body.getAttribute("data-page") === "admin") start(); });
})();
