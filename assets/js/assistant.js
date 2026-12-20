/* ==========================================================================
   assistant.js : the "Ask AI" chat assistant.

   HOW IT ANSWERS (set in data/site.js > assistant):
   - provider "local"  : built-in answers about Alfred, services, projects and
                         contact. Works offline, needs nothing. (default)
   - provider "openai" : any OpenAI-compatible service called directly from the
                         browser with a PUBLISHABLE key (for example Pollinations).
                         Never put a secret key here: anyone can read this file.
   - provider "proxy"  : your own tiny server function (api/chat.js, included)
                         that keeps the secret Anthropic key private.
   With "openai" or "proxy" the assistant answers general questions too, and
   falls back to the built-in answers if the AI service is unreachable.
   ========================================================================== */
(function () {
  "use strict";
  var H = window.HUB;
  if (!H || !H.api) return;
  var e = H.esc, site = H.api.getSite(), cfg = site.assistant || {};
  if (cfg.enabled === false) return;

  var remote = (cfg.provider === "proxy" && !!cfg.endpoint) || (cfg.provider === "openai" && !!cfg.endpoint && !!cfg.publishableKey);
  var history = [], busy = false, panel, log, input, fab;

  /* ---------- What the assistant knows about the site ---------- */
  function realOnly(list) { return list.filter(function (x) { return !x.sample; }); }

  function knowledge() {
    var a = site.about, L = [];
    L.push("Name: Alfred Vandi. Roles: " + a.identities.join(", ") + ".");
    L.push("Education: " + a.programme + " at " + a.institution + " (" + a.level + ").");
    L.push("Brand: " + site.brand + ". Mission: " + site.hub.mission + " Tagline: Innovate, Create, Solve, Impact.");
    L.push("Contact: email " + site.email + "; WhatsApp " + site.whatsappDisplay + "; Contact page: contact.html; Request a service form: request.html.");
    L.push("Social links: " + site.socials.map(function (s) { return s.label + " " + s.url; }).join("; ") + ".");
    L.push("Services (no prices are published; visitors request a quote):");
    H.api.getServices().forEach(function (s) { L.push("- " + s.title + ": " + s.short + " Includes: " + s.includes.join(", ") + "."); });
    var sys = realOnly(H.api.getSystems()), pr = realOnly(H.api.getProjects());
    L.push(sys.length ? "Alfred's Systems: " + sys.map(function (s) { return s.name + " (" + s.stage + "): " + s.tagline; }).join("; ") + "." : "No finished Alfred's Systems entries are published yet.");
    L.push(pr.length ? "Projects: " + pr.map(function (p) { return p.title + " (" + p.status + "): " + p.summary; }).join("; ") + "." : "No finished project entries are published yet.");
    return L.join("\n");
  }

  var SYSTEM = "You are the AI assistant on the website of Alfred Vandi and Alfred Vandi's Tech Hub. " +
    "Answer any question helpfully and accurately, like a general AI assistant (explanations, study help, writing, coding, general knowledge). " +
    "For questions about Alfred, his services, projects, prices, availability or experience, use ONLY the site facts below. If a fact is not listed, say you do not know and point to the Contact page or the Request a service page. " +
    "Never invent achievements, clients, prices, certifications or availability for Alfred. You are an AI, not Alfred: do not speak for him or make commitments on his behalf. " +
    "Be concise (under about 150 words unless asked for more), friendly and professional, and reply in the user's language. " +
    "Do not help with illegal hacking, malware or other harm; cybersecurity help is defensive and educational only. " +
    "If someone wants a quote or to hire Alfred, send them to the Request a service page. Do not ask for personal data.\n\nSITE FACTS:\n";

  /* ---------- Built-in answers ---------- */
  var INTENTS = [
    [/^(hi|hello|hey|good (morning|afternoon|evening)|yo|salut)\b/i, function () {
      return "Hello! I can tell you about Alfred, his services and projects, and how to work with him." + (remote ? " You can also ask me general questions." : "");
    }],
    [/(contact|email|e-mail|whatsapp|phone|call|reach|talk to)/i, function () {
      return "You can reach Alfred here:\n- Email: [" + site.email + "](mailto:" + site.email + ")\n- WhatsApp: [" + site.whatsappDisplay + "](" + site.whatsappLink + ")\n- Or use the [contact form](contact.html).";
    }],
    [/(price|cost|how much|quote|budget|rate|charge|fee)/i, function () {
      return "Alfred does not list fixed prices because every project is different. Describe what you need on the [Request a service](request.html) page and he will reply with questions or a quote.";
    }],
    [/(cyber|security|hack|pentest|penetration)/i, function () {
      return "Alfred offers **authorised, defensive** cybersecurity services only: awareness sessions, security education, basic assessments and website reviews for systems you own or have written permission to test. He does not offer unauthorised or offensive testing. [Request it here](request.html?service=cybersecurity).";
    }],
    [/(website|web site|landing page|web development)/i, function () { return svc("website"); }],
    [/(logo|flyer|poster|graphic|brand identity|branding)/i, function () { return svc("graphic-design"); }],
    [/(ui\b|ux\b|wireframe|prototype|interface design)/i, function () { return svc("ui-ux"); }],
    [/(consult|advice|digital transformation|recommend technology)/i, function () { return svc("consultation"); }],
    [/(software|app\b|application|management system|custom system)/i, function () { return svc("software"); }],
    [/(service|offer|what (can|do) you|hire|work with|do you (do|build|make|design))/i, function () {
      return "Alfred offers:\n" + H.api.getServices().map(function (s) { return "- **" + s.title + "**: " + s.short; }).join("\n") + "\n\n[See details](services.html) or [request a quote](request.html).";
    }],
    [/(system|project|portfolio|built|made|develop(ed)? )/i, function () {
      var sys = realOnly(H.api.getSystems()), pr = realOnly(H.api.getProjects());
      if (!sys.length && !pr.length) return "Alfred is adding his finished systems and projects to the site now. You can browse what is there on the [Projects](projects.html) and [Alfred's Systems](systems.html) pages.";
      var out = [];
      if (sys.length) out.push("**Alfred's Systems**\n" + sys.map(function (s) { return "- [" + s.name + "](system.html?id=" + s.id + "): " + s.tagline + " (" + H.STATUS[s.stage].label + ")"; }).join("\n"));
      if (pr.length) out.push("**Projects**\n" + pr.map(function (p) { return "- [" + p.title + "](project.html?id=" + p.id + "): " + H.STATUS[p.status].label; }).join("\n"));
      return out.join("\n\n");
    }],
    [/(spoken|poem|poetry|motivat|coach|speak|perform|book(ing)? )/i, function () {
      return "Alfred is also a spoken word artist and motivational coach. See the [Creative Corner](creative.html), or [send an invitation](contact.html?topic=Booking) for a performance, talk or coaching session.";
    }],
    [/(tech hub|mission|vision|values|philosophy)/i, function () {
      return "**Alfred Vandi's Tech Hub** exists to " + site.hub.mission.charAt(0).toLowerCase() + site.hub.mission.slice(1) + " Learn more on the [Tech Hub page](hub.html).";
    }],
    [/(who is|about|alfred|founder|ceo|study|studies|student|university|education|school)/i, function () {
      var a = site.about;
      return "Alfred Vandi is a " + a.identities.slice(0, 2).join(" and ").toLowerCase() + " and the founder of " + site.brand + ". He studies " + a.programme + " at " + a.institution + ". He is also a spoken word artist and motivational coach. More on the [About page](about.html).";
    }],
    [/(instagram|facebook|linkedin|twitter|\bx\b|github|social|follow|channel)/i, function () {
      return "Follow Alfred:\n" + site.socials.map(function (s) { return "- [" + s.label + "](" + s.url + ")"; }).join("\n");
    }],
    [/(request|order|start a project|get started|need (a|an))/i, function () {
      return "Great. Choose a service and answer a few short questions on the [Request a service](request.html) page. It goes straight to Alfred by email.";
    }],
    [/(dark|light|theme|colou?r|night|day)/i, function () { return "Use the **Night / Day** switch at the top of the page to change the colour theme."; }]
  ];
  function svc(id) {
    var s = H.api.getService(id);
    return "**" + s.title + "**: " + s.description + "\n\nIncludes: " + s.includes.join(", ") + ".\n\n[Request a quote](request.html?service=" + id + ").";
  }
  function localAnswer(q) {
    for (var i = 0; i < INTENTS.length; i++) if (INTENTS[i][0].test(q)) return INTENTS[i][1]();
    return "";
  }
  var FALLBACK = "I can answer questions about Alfred, his services, projects and how to work with him. For anything else, or to talk to Alfred directly, please use the [contact page](contact.html).";

  /* ---------- Remote AI ---------- */
  function askRemote() {
    var msgs = history.slice(-(cfg.maxHistory || 8));
    var ctrl = new AbortController(), timer = setTimeout(function () { ctrl.abort(); }, 25000);
    var headers = { "Content-Type": "application/json" }, body;
    if (cfg.provider === "proxy") body = { messages: msgs, context: knowledge() };
    else {
      headers.Authorization = "Bearer " + cfg.publishableKey;
      body = { model: cfg.model || "openai", max_tokens: cfg.maxTokens || 500, messages: [{ role: "system", content: SYSTEM + knowledge() }].concat(msgs) };
    }
    return fetch(cfg.endpoint, { method: "POST", headers: headers, body: JSON.stringify(body), signal: ctrl.signal })
      .then(function (r) { clearTimeout(timer); if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (d) {
        var t = d.reply || (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || "";
        t = String(t).trim();
        if (!t) throw new Error("empty");
        return t;
      });
  }

  /* ---------- Rendering ---------- */
  function md(text) {
    var h = e(text);
    h = h.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    h = h.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, label, url) {
      url = url.replace(/&amp;/g, "&");
      if (!/^(https?:\/\/|mailto:|tel:|[a-z0-9-]+\.html)/i.test(url)) return label;
      var ext = /^https?:/i.test(url);
      return '<a href="' + e(url) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + label + "</a>";
    });
    var out = [], list = false;
    h.split("\n").forEach(function (l) {
      var m = l.match(/^\s*[-*]\s+(.*)$/);
      if (m) { if (!list) { out.push("<ul>"); list = true; } out.push("<li>" + m[1] + "</li>"); }
      else { if (list) { out.push("</ul>"); list = false; } out.push(l ? l + "<br>" : "<br>"); }
    });
    if (list) out.push("</ul>");
    return out.join("").replace(/(<br>)+$/, "");
  }
  function add(role, text, html) {
    var d = document.createElement("div");
    d.className = "ai-msg ai-msg--" + (role === "user" ? "user" : "bot");
    if (html) d.innerHTML = html; else if (role === "user") d.textContent = text; else d.innerHTML = md(text);
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function ask(q) {
    q = q.trim().slice(0, 500);
    if (!q || busy) return;
    busy = true;
    add("user", q);
    history.push({ role: "user", content: q });
    var typing = add("bot", "", '<span class="ai-typing" aria-label="Assistant is typing"><i></i><i></i><i></i></span>');
    var done = function (txt) {
      typing.remove();
      add("bot", txt);
      history.push({ role: "assistant", content: txt });
      busy = false;
      input.focus();
    };
    if (remote) {
      askRemote().then(done, function () {
        var l = localAnswer(q);
        done((l ? l + "\n\n" : "") + (l ? "(The AI service did not respond, so this is a built-in answer.)" : "Sorry, the AI service is not responding right now. " + FALLBACK));
      });
    } else {
      setTimeout(function () { done(localAnswer(q) || FALLBACK); }, 350);
    }
  }

  /* ---------- Mount ---------- */
  function mount() {
    if (document.querySelector(".ai-fab")) return;
    fab = document.createElement("button");
    fab.type = "button"; fab.className = "ai-fab";
    fab.setAttribute("aria-haspopup", "dialog"); fab.setAttribute("aria-expanded", "false"); fab.setAttribute("aria-controls", "ai-panel");
    fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/></svg>' + e(cfg.buttonLabel || "Ask AI");
    document.body.appendChild(fab);

    panel = document.createElement("section");
    panel.id = "ai-panel"; panel.className = "ai-panel";
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "AI assistant");
    panel.innerHTML =
      '<div class="ai-head"><img src="assets/img/brand/logo-hub-sm.png" width="34" height="34" alt=""><div><strong>Ask the AI assistant</strong><small>' + (remote ? "Ask about Alfred or anything else" : "Ask about Alfred, services and projects") + '</small></div>' +
      '<button type="button" class="icon-btn" data-ai-close aria-label="Close assistant"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
      '<div class="ai-log" role="log" aria-live="polite"></div><div class="ai-suggest"></div>' +
      '<form class="ai-form"><label class="sr-only" for="ai-input">Your question</label><input id="ai-input" maxlength="500" autocomplete="off" placeholder="Type your question..."><button class="btn btn--sm" type="submit">Send</button></form>' +
      '<p class="ai-note">AI answers can be wrong. Do not share private information. ' + (remote ? "Your messages are sent to an AI service to produce answers. " : "") + "For quotes, use the request form.</p>";
    document.body.appendChild(panel);
    log = panel.querySelector(".ai-log"); input = panel.querySelector("input");

    var chips = ["What services do you offer?", "How do I request a quote?", "Who is Alfred?"];
    if (remote) chips.push("Explain what a database is");
    panel.querySelector(".ai-suggest").innerHTML = chips.map(function (c) { return '<button type="button" class="chip">' + e(c) + "</button>"; }).join("");
    add("bot", "Hi! I'm the website's AI assistant. " + (remote ? "Ask me about Alfred, his services and projects, or any other question." : "I can tell you about Alfred, his services and projects, and how to get in touch."));

    function open() { panel.classList.add("is-open"); fab.setAttribute("aria-expanded", "true"); fab.hidden = true; input.focus(); }
    function close() { panel.classList.remove("is-open"); fab.setAttribute("aria-expanded", "false"); fab.hidden = false; fab.focus(); }
    fab.addEventListener("click", open);
    panel.querySelector("[data-ai-close]").addEventListener("click", close);
    panel.addEventListener("keydown", function (ev) { if (ev.key === "Escape") close(); });
    panel.querySelector(".ai-suggest").addEventListener("click", function (ev) { var b = ev.target.closest("button"); if (b) ask(b.textContent); });
    panel.querySelector("form").addEventListener("submit", function (ev) { ev.preventDefault(); var v = input.value; input.value = ""; ask(v); });
    // Selecting a link inside an answer closes the panel on small screens
    log.addEventListener("click", function (ev) { if (ev.target.closest("a") && window.innerWidth < 700 && !/^https?:/.test(ev.target.closest("a").getAttribute("href") || "")) close(); });
  }

  H.assistant = { ask: ask, knowledge: knowledge, isRemote: remote };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
