window.PDF_FONTS_URL="/pdf-fonts.js?v=62404c54";

/* ===== DATA: site.js (edit your content here) ===== */
/* ==========================================================================
   SITE SETTINGS  (data/site.js)
   Edit this file to change contact details, "Now" block, About text, etc.
   ========================================================================== */
window.HUB = window.HUB || {};
window.HUB.data = window.HUB.data || {};

window.HUB.data.site = {
  /* ---------- Launch switches ---------- */
  showTodoMarkers: false,
  showSampleBadges: false,

  /* ---------- Identity ---------- */
  name: "Alfred Vandi",
  brand: "Alfred Vandi's Tech Hub",
  headline: "Technology that solves real problems.",
  siteUrl: "",

  /* ---------- Contact (confirmed by Alfred) ---------- */
  email: "musksmith065@gmail.com",
  whatsappDisplay: "+232 72 453619",
  whatsappLink: "https://wa.me/23272453619",
  whatsappChannel: "https://whatsapp.com/channel/0029Vb793mp5vKA7wHy0We3y",
  socials: [
    { id: "whatsapp-channel", label: "WhatsApp Channel", url: "https://whatsapp.com/channel/0029Vb793mp5vKA7wHy0We3y" },
    { id: "instagram", label: "Instagram", url: "https://www.instagram.com/alfredvanditechhub" },
    { id: "facebook", label: "Facebook", url: "https://www.facebook.com/profile.php?id=100081917827276" },
    { id: "x", label: "X (Twitter)", url: "https://x.com/AlfredVandixcom" },
    { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/alfred-vandi-s-tech-hub-15a64438b/" },
    { id: "github", label: "GitHub", url: "https://github.com/musksmith065-ship-it" }
  ],

  /* ---------- AI assistant ("Ask AI" button) ----------
     provider "local"  : answers questions about Alfred, services, projects and contact. Needs nothing.
     provider "openai" : ANY OpenAI-compatible service, called from the browser with a PUBLISHABLE key.
                         Example (Pollinations): endpoint "https://gen.pollinations.ai/v1/chat/completions",
                         publishableKey "pk_..." from https://enter.pollinations.ai, model "openai".
                         NEVER paste a secret key here. Anyone can read this file.
     provider "proxy"  : your own function that keeps a secret key private (api/chat.js is included;
                         see README). endpoint is its full address, e.g. "/api/chat".
     With "openai" or "proxy" the assistant answers general questions too. */
  assistant: {
    enabled: true,
    buttonLabel: "Ask AI",
    provider: "proxy",
    endpoint: "/api/chat",
    publishableKey: "",
    model: "openai",
    maxTokens: 500,
    maxHistory: 8
  },

  /* ---------- Accounts + Admin Desk backend (Supabase) ----------
     Leave supabaseUrl empty to run in PREVIEW mode (everything saved only in your own browser).
     To go live: follow SETUP-ADMIN.md, then paste your Project URL and the "anon / publishable" key.
     The anon key is MEANT to be public. NEVER paste a service_role or secret key here.
     adminEmail is only used by preview mode and to label the admin; in live mode the database
     decides who is admin (the "admins" table). */
  backend: {
    supabaseUrl: "https://efhehxvsclhcseqeeqnv.supabase.co",
    supabaseAnonKey:"sb_publishable_LT57KRV1_2V3ZVOEv70ijQ_Q9giAfQL",     // the publishable key goes here (sb_publishable_...). It is safe to be public.
    adminEmail: "musksmith065@gmail.com"
  },

  /* ---------- Forms (FormSubmit) ----------
     Step 1: leave this as-is, deploy, then send ONE test message from the live site.
     Step 2: FormSubmit emails an activation link to the address below. Click it.
     Step 3 (recommended): FormSubmit then shows a random alias for your address.
             Paste that alias into formEndpoint instead of the email, so the raw
             address is no longer visible in the page source. */
  /* Web3Forms: paste your access key between the quotes below (get it at web3forms.com).
     The access key is safe to be public. While it is empty, FormSubmit is used. */
  web3formsKey: "ea704add-0c12-45a7-92d6-c2ad9b71fdd2",
  formEndpoint: "https://formsubmit.co/ajax/cbd9ef5c6af0d89c84db7fd92f740715",
  formMinSeconds: 4,   // submissions faster than this are treated as bots

  /* ---------- Home: "Now" block (update monthly) ---------- */
  now: {
    updated: "December 2026",
    building: ["The Alfred Vandi's Tech Hub website and its admin desk", "Database-backed systems for schools and small businesses (in planning)"],
    learning: ["Database systems with PostgreSQL and Supabase", "Web design and UI/UX", "Cybersecurity fundamentals"],
    focus: ["Finishing what I start and showing every project at its true stage", "Learning something new every semester"]
  },

  /* ---------- About page ---------- */
  about: {
    institution: "Limkokwing University of Creative Technology, Sierra Leone",
    programme: "Information and Communication Technology",
    level: "Year 2, Semester 3",
    identities: ["Software Developer", "Graphic Designer", "Spoken Word Artist", "Motivational Coach", "Social Media Influencer", "Founder and CEO, Alfred Vandi's Tech Hub"],
    story: [
      { text: "I'm Alfred Vandi, an Information and Communication Technology student at Limkokwing University of Creative Technology in Sierra Leone, and the founder of Alfred Vandi's Tech Hub. I work as a software developer and graphic designer, and I'm also a spoken word artist and a motivational coach." },
      { text: "I believe technology should do more than look impressive. It should solve meaningful problems for real people and real businesses. That is the idea behind everything I build." },
      { text: "I'm still learning, and I'm open about it. I study database systems, web design and cybersecurity, and I treat every project as a chance to build something properly. I came to technology because I enjoy solving problems, and to spoken word and design because ideas should be felt as well as understood. On this site, every project shows its true stage, and nothing unfinished is presented as finished." }
    ],
    interests: {
      technical: ["Software development", "Web development", "Database systems", "Cybersecurity awareness"],
      creative: ["Graphic design", "UI/UX design", "Spoken word", "Motivational speaking"]
    },
    philosophy: "Use technology to solve real problems and help people and businesses grow.",
    mission: "To design and build reliable digital solutions that make a measurable difference for real people and real businesses.",
    ambitions: { text: "I want to build management systems for schools, small businesses and organisations in Sierra Leone, and tools that help young people learn, create and be discovered. I'm learning database design, secure systems, stronger web development and UI/UX so that what I build is reliable, safe and easy to use. In the next few years I want Alfred Vandi's Tech Hub to be a trusted name for practical software, with a small team of developers and designers, products that real people use, and a place that trains young people in technology." },
    /* Verified credentials: add ONLY real ones with a link anyone can check.
       The section stays hidden while this list is empty. */
    credentials: [
      // { title: "Certificate name", issuer: "Issuer", year: "2026", url: "https://link-to-verify" }
    ]
  },

  /* ---------- Tech Hub brand page ---------- */
  hub: {
    mission: "Use technology to solve real problems and help people and businesses grow.",
    vision: { text: "To be a trusted technology brand from Sierra Leone, known for useful software, clear design and honest delivery, and a place where young people learn and build real things." },
    values: [
      { title: "Innovation", text: "Look for better ways to solve old problems." },
      { title: "Reliability", text: "Build things that work, and say clearly when they are not finished." },
      { title: "Professionalism", text: "Clear communication, honest timelines, respect for the client's goals." },
      { title: "Problem-solving", text: "Start from the real problem, not from the technology." },
      { title: "Continuous learning", text: "Keep improving through study, practice and feedback." },
      { title: "Real-world impact", text: "Measure success by what changes for the people who use the work." }
    ],
    approach: [
      { title: "Listen", text: "Understand the problem, the people involved and the limits." },
      { title: "Define", text: "Agree what success looks like before building." },
      { title: "Design", text: "Plan the structure, the interface and the data." },
      { title: "Build", text: "Develop in small, testable steps with regular check-ins." },
      { title: "Hand over", text: "Deliver, document, and support the first period of use." }
    ]
  },

  /* ---------- Status vocabulary (used everywhere) ---------- */
  statusHelp: {
    concept: "An idea or plan. Nothing usable yet.",
    development: "Actively being built. Parts may not work.",
    prototype: "A working draft that shows the idea. Not ready for real use.",
    beta: "Usable and being tested. Expect rough edges.",
    live: "Finished and in use."
  }
};


;

/* ===== DATA: projects.js (edit your content here) ===== */
/* ==========================================================================
   PROJECTS (data/projects.js)
   Real projects are published from the ADMIN DESK (admin.html), not from this file.
   This list stays empty on purpose: no sample or unverified work is shown.
   ========================================================================== */
window.HUB = window.HUB || {};
window.HUB.data = window.HUB.data || {};
window.HUB.data.projects = [];


;

/* ===== DATA: systems.js (edit your content here) ===== */
/* ==========================================================================
   ALFRED'S SYSTEMS (data/systems.js)
   Real systems are published from the ADMIN DESK (admin.html), not from this file.
   This list stays empty on purpose: no sample or unverified work is shown.
   ========================================================================== */
window.HUB = window.HUB || {};
window.HUB.data = window.HUB.data || {};
window.HUB.data.systems = [];


;

/* ===== DATA: services.js (edit your content here) ===== */
/* ==========================================================================
   SERVICES  (data/services.js)
   Each service drives: the services page, its detail card, the command search
   and the ADAPTIVE request form (the "questions" list below).
   No prices are shown. Every service uses "Request a quote".
   Question types: text | textarea | select | checks | authorize
     select/checks need  options: [...]
     authorize = a required confirmation checkbox (used for cybersecurity)
   Edit the wording freely. Only advertise what Alfred can genuinely deliver.
   ========================================================================== */
window.HUB = window.HUB || {};
window.HUB.data = window.HUB.data || {};

window.HUB.data.services = [
  {
    id: "software",
    title: "Software Development",
    short: "Custom systems for businesses, schools and individuals.",
    description: "Custom software built around a real problem: from small management systems to business applications, planned and delivered in clear stages.",
    includes: ["Requirements discussion", "System and database design", "Development and testing", "Basic documentation", "Handover and short support period"],
    deliverables: ["Working application", "Source code (where agreed)", "User guide", "Deployment support"],
    customers: ["Small businesses", "Schools and organisations", "Startups", "Students who need learning support on academic software projects"],
    questions: [
      { name: "System type", label: "What kind of system do you need?", type: "select", required: true, options: ["Management system", "Business application", "Web application", "Academic or learning project support", "Not sure yet"] },
      { name: "Project description", label: "What problem should it solve?", type: "textarea", required: true, placeholder: "Describe who will use it and what they need to do." },
      { name: "Key features", label: "Key features you expect", type: "textarea", required: false, placeholder: "For example: login, reports, payments, stock records." },
      { name: "Platform", label: "Where should it run?", type: "checks", required: false, options: ["Web browser", "Mobile phone", "Desktop", "Not sure"] },
      { name: "Timeline", label: "When do you need it?", type: "text", required: false, placeholder: "For example: within 2 months" }
    ]
  },
  {
    id: "website",
    title: "Website Development",
    short: "Business, personal and portfolio websites that work on every device.",
    description: "Fast, responsive, professional websites: from a single landing page to a full multi-page business site.",
    includes: ["Page structure and layout", "Responsive development", "Contact form setup", "Basic search-engine setup", "Launch support"],
    deliverables: ["Finished website", "Hosting guidance", "Editable content files", "Short how-to-update guide"],
    customers: ["Local businesses", "Professionals and creatives", "Students and graduates", "Events and organisations"],
    questions: [
      { name: "Website type", label: "Website type", type: "select", required: true, options: ["Business website", "Personal website", "Portfolio website", "Landing page", "Other"] },
      { name: "Project description", label: "Tell me about the website", type: "textarea", required: true, placeholder: "What is it for and who is it for?" },
      { name: "Pages needed", label: "Pages needed", type: "checks", required: false, options: ["Home", "About", "Services", "Portfolio", "Blog", "Contact", "Shop"] },
      { name: "Functions", label: "Functions you want", type: "checks", required: false, options: ["Contact form", "Photo gallery", "Online booking", "Social links", "Multiple languages"] },
      { name: "Existing content", label: "Do you already have a logo, text and photos?", type: "select", required: false, options: ["Yes, everything", "Some of it", "No, I need help"] }
    ]
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    short: "Logos, brand identity, flyers, posters and social media graphics.",
    description: "Clear, memorable visual design for brands, events and promotions.",
    includes: ["Concept options", "Revisions", "Print and digital formats", "Brand colour and type guidance"],
    deliverables: ["Final artwork files", "Print-ready and web versions", "Simple usage notes"],
    customers: ["New businesses", "Event organisers", "Churches and community groups", "Social media creators"],
    questions: [
      { name: "Design item", label: "What do you need designed?", type: "select", required: true, options: ["Logo", "Brand identity", "Flyer", "Poster", "Social media graphics", "Other promotional design"] },
      { name: "Project description", label: "Describe the design", type: "textarea", required: true, placeholder: "Name, message, audience, mood." },
      { name: "Brand colours", label: "Preferred colours (optional)", type: "text", required: false },
      { name: "Format", label: "Where will it be used?", type: "checks", required: false, options: ["Print", "Social media", "Website", "Banner or signage"] },
      { name: "References", label: "Links to designs you like (optional)", type: "textarea", required: false }
    ]
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    short: "Interfaces, wireframes and prototypes that people can actually use.",
    description: "User-focused design for websites and applications, from first sketches to clickable prototypes.",
    includes: ["User flow mapping", "Wireframes", "Visual interface design", "Interactive prototype", "UX improvement notes"],
    deliverables: ["Wireframes", "UI screens", "Prototype link", "Design handoff notes"],
    customers: ["Startups", "Developers who need a designer", "Businesses improving an existing app or site"],
    questions: [
      { name: "Design need", label: "What do you need?", type: "select", required: true, options: ["Website interface", "Application interface", "Wireframes", "Prototype", "Improve an existing design"] },
      { name: "Project description", label: "What is the product and who uses it?", type: "textarea", required: true },
      { name: "Screens", label: "Rough number of screens", type: "select", required: false, options: ["1 to 3", "4 to 8", "9 to 15", "More than 15", "Not sure"] },
      { name: "Existing design link", label: "Link to current design or site (optional)", type: "text", required: false }
    ]
  },
  {
    id: "consultation",
    title: "Technology Consultation",
    short: "Practical guidance on digital tools, systems and next steps.",
    description: "Plain-language advice to help you choose and adopt the right technology for your situation.",
    includes: ["Discovery conversation", "Review of current tools", "Recommendations with reasons", "Simple action plan"],
    deliverables: ["Written recommendations", "Prioritised action plan"],
    customers: ["Small business owners", "Schools and organisations", "Anyone planning a digital project"],
    questions: [
      { name: "Business type", label: "What kind of business or organisation?", type: "text", required: true },
      { name: "Current tools", label: "Tools you use now", type: "textarea", required: false, placeholder: "Software, spreadsheets, paper records." },
      { name: "Problem", label: "What problem do you want to solve?", type: "textarea", required: true },
      { name: "Desired outcome", label: "What would success look like?", type: "textarea", required: false }
    ]
  },
  {
    id: "cybersecurity",
    title: "Authorized Cybersecurity Services",
    short: "Security awareness, education and basic reviews, only with permission.",
    description: "Defensive, authorised services only: awareness sessions, security education and basic reviews of websites or systems you own or have written permission to test. No unauthorised access or offensive testing is offered.",
    includes: ["Security awareness sessions", "Security education for teams or students", "Basic security assessment (with written permission)", "Authorised website security review", "Plain-language findings and advice"],
    deliverables: ["Short written findings", "Prioritised fixes", "Awareness material"],
    customers: ["Small organisations", "Schools and training groups", "Website owners"],
    questions: [
      { name: "Service needed", label: "What do you need?", type: "select", required: true, options: ["Security awareness session", "Security education or training", "Basic security assessment", "Website security review"] },
      { name: "Scope", label: "What is in scope?", type: "textarea", required: true, placeholder: "For a review: the website or system and what may be checked." },
      { name: "Purpose", label: "Why do you need it?", type: "textarea", required: false },
      { name: "Authorization", label: "I own this system, or I have written permission from the owner to have it reviewed.", type: "authorize", required: true }
    ]
  }
];


;

/* ===== DATA: creative.js (edit your content here) ===== */
/* ==========================================================================
   CREATIVE CORNER (data/creative.js)
   Spoken word, quotes, reflections, writing and design work are published from the
   ADMIN DESK (admin.html). These lists stay empty on purpose: nothing sample is shown.
   ========================================================================== */
window.HUB = window.HUB || {};
window.HUB.data = window.HUB.data || {};

window.HUB.data.creative = {
  featured: null,
  items: [],
  designWork: [],
  types: { spoken: "Spoken word", motivation: "Motivation", quote: "Quotes", reflection: "Reflections", writing: "Writing", social: "Social" }
};


;

/* ===== assets/js/api.js ===== */
/* ==========================================================================
   api.js : the ONLY place that reads the data files.
   Pages never touch window.HUB.data directly. If you later move to a backend
   or a headless CMS, change the functions below (make them async / fetch())
   and the rest of the site keeps working.
   ========================================================================== */
(function () {
  "use strict";
  var H = (window.HUB = window.HUB || {});
  var D = (H.data = H.data || {});

  H.STATUS = {
    concept: { label: "Concept", step: 1 },
    development: { label: "In development", step: 2 },
    prototype: { label: "Prototype", step: 3 },
    beta: { label: "Beta", step: 4 },
    live: { label: "Live", step: 5 }
  };

  /** Escape text before putting it into HTML. */
  H.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* In the single-file build the "page" lives in the URL hash (#/route?x=y);
     in the multi-file site it is the normal query string. */
  H.bundle = !!window.__HUB_BUNDLE__;
  H.query = function () {
    if (H.bundle) {
      var h = location.hash.replace(/^#\/?/, ""), i = h.indexOf("?");
      return new URLSearchParams(i > -1 ? h.slice(i + 1) : "");
    }
    return new URLSearchParams(window.location.search);
  };
  /** Read a URL query parameter. */
  H.param = function (name) { return H.query().get(name) || ""; };
  /** Update the query string without reloading. */
  H.replaceQuery = function (sp) {
    var s = sp.toString();
    try {
      if (H.bundle) {
        var route = location.hash.replace(/^#\/?/, "").split("?")[0] || "home";
        history.replaceState(null, "", "#/" + route + (s ? "?" + s : ""));
      } else history.replaceState(null, "", location.pathname + (s ? "?" + s : ""));
    } catch (err) { /* some browsers block this on file:// */ }
  };
  /** "project.html?id=x" -> "#/project?id=x" (single-file build only). */
  H.toHash = function (url) {
    var m = String(url).match(/^(?:\.\/)?([a-z0-9-]+)\.html(\?[^#]*)?/i);
    if (!m) return url;
    var r = m[1] === "index" ? "home" : m[1];
    return "#/" + r + (m[2] || "");
  };
  /** Navigate to an internal page URL. */
  H.go = function (url) { if (H.bundle) location.hash = H.toHash(url); else location.href = url; };
  /** Scroll to the element named by ?at=... */
  H.scrollAt = function () {
    var at = H.param("at");
    if (!at) return;
    setTimeout(function () { var t = document.getElementById(at); if (t) t.scrollIntoView(); }, 80);
  };
  /** Shown when an image file is missing. */
  H.PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><rect width="1600" height="900" fill="#0e1b30"/><rect x="14" y="14" width="1572" height="872" fill="none" stroke="#ff2fb3" stroke-width="4" stroke-dasharray="18 12"/><text x="800" y="430" font-family="Arial,sans-serif" font-size="96" font-weight="700" fill="#ff2fb3" text-anchor="middle">IMAGE COMING SOON</text><text x="800" y="520" font-family="Arial,sans-serif" font-size="40" fill="#9db0c9" text-anchor="middle">Image file not found. Add it to the assets folder.</text></svg>');

  var PAGES = [
    { title: "Home", url: "index.html", keywords: "signal start" },
    { title: "Projects", url: "projects.html", keywords: "portfolio work software" },
    { title: "Alfred's Systems", url: "systems.html", keywords: "products software systems" },
    { title: "Services", url: "services.html", keywords: "hire website design software" },
    { title: "Request a service", url: "request.html", keywords: "quote inquiry order" },
    { title: "Creative Corner", url: "creative.html", keywords: "spoken word poetry motivation quotes" },
    { title: "Design work", url: "creative.html?at=design", keywords: "graphics logo flyer poster ui ux" },
    { title: "Tech Hub", url: "hub.html", keywords: "brand mission vision values" },
    { title: "About Alfred", url: "about.html", keywords: "bio education journey" },
    { title: "Contact", url: "contact.html", keywords: "email whatsapp message collaborate" },
    { title: "Daily Spark", url: "spark.html", keywords: "quote motivation krio" },
    { title: "Spoken Word Stage", url: "stage.html", keywords: "poem poetry performance" },
    { title: "Flyer Maker", url: "flyer.html", keywords: "poster birthday event design" },
    { title: "Tech Challenge", url: "quiz.html", keywords: "quiz coding cybersecurity certificate" },
    { title: "Guest Wall", url: "wall.html", keywords: "review encouragement" },
    { title: "Booking", url: "book.html", keywords: "coaching performance consultation appointment" },
    { title: "Exam Practice", url: "exam.html", keywords: "npse bece wassce study test" },
    { title: "Study Planner", url: "planner.html", keywords: "timetable countdown" },
    { title: "Cover Page Maker", url: "cover.html", keywords: "limkokwing assignment group" },
    { title: "GPA Calculator", url: "gpa.html", keywords: "cgpa grades" },
    { title: "Scholarships and internships", url: "opps.html", keywords: "scholarship internship deadline" },
    { title: "CV Builder", url: "cv.html", keywords: "resume curriculum vitae" }
  ];

  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  H.api = {
    getSite: function () { return D.site || {}; },
    getProjects: function () { return (D.projects || []).slice(); },
    getProject: function (id) { return byId(D.projects || [], id); },
    getSystems: function () { return (D.systems || []).slice(); },
    getSystem: function (id) { return byId(D.systems || [], id); },
    getServices: function () { return (D.services || []).slice(); },
    getService: function (id) { return byId(D.services || [], id); },
    getCreative: function () { return D.creative || { items: [], designWork: [], types: {} }; },

    /** Site-wide search used by the command palette. */
    search: function (q) {
      q = (q || "").trim().toLowerCase();
      var out = [];
      function hit(text) { return !q || String(text).toLowerCase().indexOf(q) !== -1; }
      PAGES.forEach(function (p) {
        if (hit(p.title + " " + p.keywords)) out.push({ type: "Page", title: p.title, url: p.url });
      });
      (D.systems || []).forEach(function (s) {
        if (hit([s.name, s.tagline, s.summary, (s.technologies || []).join(" ")].join(" ")))
          out.push({ type: "System", title: s.name, url: "system.html?id=" + encodeURIComponent(s.id) });
      });
      (D.projects || []).forEach(function (p) {
        if (hit([p.title, p.summary, p.category, (p.technologies || []).join(" ")].join(" ")))
          out.push({ type: "Project", title: p.title, url: "project.html?id=" + encodeURIComponent(p.id) });
      });
      (D.services || []).forEach(function (s) {
        if (hit([s.title, s.short].join(" ")))
          out.push({ type: "Service", title: s.title, url: "services.html?at=" + s.id });
      });
      return out.slice(0, 30);
    }
  };
})();


;

/* ===== assets/js/icons.js ===== */
/* icons.js : official brand logos (glyph paths from Simple Icons, CC0; LinkedIn mark drawn to the same grid).
   Each icon is shown on its brand-colour tile. Keep the colours: they are the platforms' official ones. */
(function(){var H=window.HUB=window.HUB||{};
H.icons={"whatsapp":{"p":"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z","c":"#25D366"},"whatsapp-channel":{"p":"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z","c":"#25D366"},"facebook":{"p":"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z","c":"#0866FF"},"x":{"p":"M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z","c":"#000000"},"instagram":{"p":"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077","c":"#FF0069"},"github":{"p":"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12","c":"#181717"},"linkedin":{"p":"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z","c":"#0A66C2"}};
H.icons.mail={p:'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.6 2 7.4 5.2L19.4 7zM4 8.9V17h16V8.9l-8 5.6z',c:'#EA4335'};
/** HTML for one social logo tile. id = key of H.icons. */
H.socialIcon=function(id,label,url,size){
  var i=H.icons[id]; if(!i) return '';
  var bg=id==='instagram'?'linear-gradient(45deg,#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5)':i.c;
  var l=H.esc(label||id);
  return '<a class="soc soc--'+id+'" style="background:'+bg+'" href="'+H.esc(url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+l+'" title="'+l+'"><svg viewBox="0 0 24 24" width="'+(size||22)+'" height="'+(size||22)+'" fill="#fff" aria-hidden="true"><path d="'+i.p+'"/></svg></a>';
};
/** Just the logo tile (no link), for use inside a link row. */
H.socialTile=function(id,size){
  var i=H.icons[id]; if(!i) return '';
  var bg=id==='instagram'?'linear-gradient(45deg,#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5)':i.c;
  return '<span class="soc soc--'+id+'" style="background:'+bg+'" aria-hidden="true"><svg viewBox="0 0 24 24" width="'+(size||18)+'" height="'+(size||18)+'" fill="#fff"><path d="'+i.p+'"/></svg></span>';
};
})();


;

/* ===== assets/js/backend.js ===== */
/* ==========================================================================
   backend.js : accounts, published content, images and enquiries.

   TWO MODES (chosen by data/site.js > backend.supabaseUrl):
   - "supabase": REAL accounts + a REAL database + image storage (Supabase).
                 Content you publish in the Admin Desk is visible to everyone.
                 The admin lock is enforced by the database (Row Level Security),
                 not by this file. See supabase/setup.sql and README.
   - "preview" : nothing is configured yet. Accounts and content are saved only in
                 THIS browser (localStorage). Good for trying the admin desk;
                 NOT secure and NOT visible to other visitors.

   The Supabase "anon" key is designed to be public. NEVER put a service_role key here.
   ========================================================================== */
(function () {
  "use strict";
  var H = window.HUB;
  var cfg = (H.api.getSite().backend) || {};
  var listeners = [];
  var sb = null;           // supabase client (supabase mode)
  var state = { user: null, admin: false };
  var PV_KEY = "hub-preview-db";

  var KIND_TARGET = { project: "projects", system: "systems", service: "services", creative: "creative", design: "design" };

  H.backend = { mode: cfg.supabaseUrl && cfg.supabaseAnonKey ? "supabase" : "preview", cfg: cfg };
  var B = H.backend;

  /* ---------------- helpers ---------------- */
  function uid() { return "id" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function slugify(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || uid(); }
  B.slugify = slugify;
  function emit() { listeners.forEach(function (f) { try { f(B.user()); } catch (e) { /* ignore */ } }); }
  B.onAuth = function (f) { listeners.push(f); };
  B.user = function () { return state.user ? { id: state.user.id, email: state.user.email, name: state.user.name, avatar: state.user.avatar || "", admin: state.admin } : null; };
  B.isAdmin = function () { return !!state.admin; };

  /* ---------------- preview store ---------------- */
  function pvLoad() {
    try { var d = JSON.parse(localStorage.getItem(PV_KEY) || "null"); if (d) return d; } catch (e) { /* ignore */ }
    return { users: [], session: null, content: [], enquiries: [] };
  }
  function pvSave(d) {
    try { localStorage.setItem(PV_KEY, JSON.stringify(d)); return true; }
    catch (e) { throw new Error("This browser's storage is full. Use fewer or smaller images, or connect Supabase."); }
  }
  function hash(pw, salt) {
    var s = salt + "|" + pw;
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      return crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)).then(function (b) {
        return Array.prototype.map.call(new Uint8Array(b), function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
      });
    }
    var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return Promise.resolve("w" + h);
  }
  function pvUserFromSession() {
    var d = pvLoad();
    if (!d.session) return null;
    var u = d.users.filter(function (x) { return x.id === d.session; })[0];
    return u ? { id: u.id, email: u.email, name: u.name } : null;
  }
  function pvIsAdmin(u) { return !!u && !!cfg.adminEmail && u.email.toLowerCase() === cfg.adminEmail.toLowerCase(); }

  /* ---------------- load supabase ---------------- */
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src; s.onload = res; s.onerror = function () { rej(new Error("Could not load " + src)); };
      document.head.appendChild(s);
    });
  }
  /* Read the email-link details before Supabase clears them from the address. */
  B.recovery = /[#&]type=recovery/.test(location.hash);
  var le = location.hash.match(/[#&]error_description=([^&]*)/);
  B.linkError = le ? decodeURIComponent(le[1].replace(/\+/g, " ")) : "";
  if (B.linkError) history.replaceState(null, "", location.pathname + "#/home");

  B.updatePassword = function (pw) {
    return Promise.resolve().then(function () {
      checkPw(pw);
      if (!sb) throw new Error("Could not reach the server. Reload and try the link again.");
      return sb.auth.updateUser({ password: pw });
    }).then(function (r) { if (r.error) throw new Error(r.error.message); B.recovery = false; });
  };

  B.client = function () { return sb; };
  function avatarPrefix() { return cfg.supabaseUrl + "/storage/v1/object/public/avatars/"; }
  function saveAvatar(url) {
    return sb.auth.updateUser({ data: { avatar_url: url } }).then(function (r) {
      if (r.error) throw new Error(r.error.message);
      var old = state.user.avatar; state.user.avatar = url; emit();
      if (old && old !== url) sb.storage.from("avatars").remove([old.slice(avatarPrefix().length)]);
    });
  }
  /** Crop to a square, upload and use as the profile photo. */
  B.setAvatar = function (file) {
    if (!sb || !state.user) return Promise.reject(new Error("Sign in first."));
    return new Promise(function (res, rej) {
      var im = new Image(), u = URL.createObjectURL(file);
      im.onload = function () {
        var n = Math.min(im.width, im.height), c = document.createElement("canvas"); c.width = c.height = 256;
        c.getContext("2d").drawImage(im, (im.width - n) / 2, (im.height - n) / 2, n, n, 0, 0, 256, 256);
        URL.revokeObjectURL(u); c.toBlob(res, "image/jpeg", .85);
      };
      im.onerror = function () { rej(new Error("That photo could not be opened. Try a JPG or PNG.")); };
      im.src = u;
    }).then(function (blob) {
      var path = state.user.id + "/" + uid() + ".jpg";
      return sb.storage.from("avatars").upload(path, blob, { contentType: "image/jpeg" }).then(function (r) {
        if (r.error) throw new Error(r.error.message);
        return saveAvatar(avatarPrefix() + path);
      });
    });
  };
  B.removeAvatar = function () { return saveAvatar(""); };

  function initSupabase() {
    return (window.supabase ? Promise.resolve() : loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js")).then(function () {
      sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true } });
      sb.auth.onAuthStateChange(function (_ev, session) {
        setTimeout(function () {
          var key = function () { return state.user ? [state.user.id, state.admin, state.user.avatar].join("|") : ""; };
          var before = key();
          setSbUser(session && session.user).then(function () { if (key() !== before) emit(); });
        }, 0);
      });
      return sb.auth.getSession().then(function (r) { return setSbUser(r.data && r.data.session && r.data.session.user); });
    });
  }
  function setSbUser(u) {
    if (!u) { state.user = null; state.admin = false; return Promise.resolve(); }
    if (!state.user || state.user.id !== u.id) state.admin = false;
    state.user = { id: u.id, email: u.email, name: (u.user_metadata && u.user_metadata.full_name) || u.email.split("@")[0] };
    var av = String((u.user_metadata && u.user_metadata.avatar_url) || "");
    state.user.avatar = av.indexOf(avatarPrefix()) === 0 ? av : "";
    return sb.rpc("is_admin").then(function (r) { state.admin = r.data === true; }, function () { /* offline: keep the last answer */ });
  }

  /* ---------------- auth ---------------- */
  function checkPw(pw) { if (!pw || pw.length < 8) throw new Error("Use a password of at least 8 characters."); }
  function checkEmail(em) { if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em || "")) throw new Error("Enter a valid email address."); }

  B.signUp = function (name, email, pw) {
    name = (name || "").trim(); email = (email || "").trim().toLowerCase();
    return Promise.resolve().then(function () {
      if (name.length < 2) throw new Error("Please enter your full name.");
      checkEmail(email); checkPw(pw);
      if (B.mode === "supabase") {
        return sb.auth.signUp({ email: email, password: pw, options: { data: { full_name: name }, emailRedirectTo: location.origin + location.pathname } }).then(function (r) {
          if (r.error) throw new Error(r.error.message);
          if (!r.data.session) return { needsConfirm: true };       // email confirmation switched on
          return setSbUser(r.data.user).then(function () { emit(); return { user: B.user() }; });
        });
      }
      var d = pvLoad();
      if (d.users.some(function (u) { return u.email === email; })) throw new Error("An account with this email already exists here. Sign in instead.");
      var salt = uid();
      return hash(pw, salt).then(function (h) {
        var u = { id: uid(), name: name, email: email, salt: salt, hash: h };
        d.users.push(u); d.session = u.id; pvSave(d);
        state.user = { id: u.id, email: email, name: name }; state.admin = pvIsAdmin(state.user); emit();
        return { user: B.user() };
      });
    });
  };

  B.signIn = function (email, pw) {
    email = (email || "").trim().toLowerCase();
    return Promise.resolve().then(function () {
      checkEmail(email);
      if (!pw) throw new Error("Enter your password.");
      if (B.mode === "supabase") {
        return sb.auth.signInWithPassword({ email: email, password: pw }).then(function (r) {
          if (r.error) throw new Error(/confirm/i.test(r.error.message) ? "Please confirm your email first (check your inbox), then sign in." : "Email or password is not correct.");
          return setSbUser(r.data.user).then(function () { emit(); return { user: B.user() }; });
        });
      }
      var d = pvLoad();
      var u = d.users.filter(function (x) { return x.email === email; })[0];
      if (!u) throw new Error("Email or password is not correct.");
      return hash(pw, u.salt).then(function (h) {
        if (h !== u.hash) throw new Error("Email or password is not correct.");
        d.session = u.id; pvSave(d);
        state.user = { id: u.id, email: u.email, name: u.name }; state.admin = pvIsAdmin(state.user); emit();
        return { user: B.user() };
      });
    });
  };

  B.signOut = function () {
    if (B.mode === "supabase") return sb.auth.signOut().then(function () { state.user = null; state.admin = false; emit(); });
    var d = pvLoad(); d.session = null; pvSave(d);
    state.user = null; state.admin = false; emit();
    return Promise.resolve();
  };

  B.resetPassword = function (email) {
    if (B.mode !== "supabase") return Promise.reject(new Error("Password reset by email needs the live (Supabase) setup. In preview mode, create a new account."));
    return Promise.resolve().then(function () { checkEmail(email); return sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: location.origin + location.pathname }); })
      .then(function (r) { if (r.error) throw new Error(r.error.message); });
  };

  /* ---------------- images ---------------- */
  function resize(file, max, q) {
    return new Promise(function (res, rej) {
      if (!/^image\//.test(file.type)) return rej(new Error("Please choose an image file."));
      var fr = new FileReader();
      fr.onerror = function () { rej(new Error("Could not read that file.")); };
      fr.onload = function () {
        var im = new Image();
        im.onerror = function () { rej(new Error("That image could not be opened.")); };
        im.onload = function () {
          var r = Math.min(1, max / Math.max(im.width, im.height));
          var c = document.createElement("canvas");
          c.width = Math.round(im.width * r); c.height = Math.round(im.height * r);
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
          var type = "image/webp";
          c.toBlob(function (b) {
            if (b && b.type === "image/webp") return res({ blob: b, ext: "webp", canvas: c });
            c.toBlob(function (b2) { res({ blob: b2, ext: "jpg", canvas: c }); }, "image/jpeg", q);
          }, type, q);
        };
        im.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  /** Resize and store an image. Returns its public URL (or a data URL in preview mode). */
  B.uploadImage = function (file, folder) {
    if (B.mode === "supabase") {
      return resize(file, 1800, 0.84).then(function (o) {
        var path = (folder || "misc").replace(/[^a-z0-9/_-]/gi, "") + "/" + uid() + "." + o.ext;
        return sb.storage.from("media").upload(path, o.blob, { contentType: o.blob.type, cacheControl: "31536000" }).then(function (r) {
          if (r.error) throw new Error(r.error.message);
          return sb.storage.from("media").getPublicUrl(path).data.publicUrl;
        });
      });
    }
    return resize(file, 1100, 0.78).then(function (o) { return o.canvas.toDataURL("image/jpeg", 0.78); });
  };

  /* ---------------- content ---------------- */
  /** rows: [{id, kind, slug, data, published, updated_at}] */
  B.listContent = function (opts) {
    opts = opts || {};
    if (B.mode === "supabase") {
      var q = sb.from("content").select("*").order("updated_at", { ascending: false });
      if (!opts.all) q = q.eq("published", true);
      return q.then(function (r) { if (r.error) throw new Error(r.error.message); return r.data || []; });
    }
    var rows = pvLoad().content.slice().sort(function (a, b) { return String(b.updated_at).localeCompare(String(a.updated_at)); });
    return Promise.resolve(opts.all ? rows : rows.filter(function (x) { return x.published; }));
  };

  B.saveContent = function (row) {
    row.updated_at = new Date().toISOString();
    if (B.mode === "supabase") {
      var rec = { kind: row.kind, slug: row.slug, data: row.data, published: !!row.published, updated_at: row.updated_at };
      var q = row.id ? sb.from("content").update(rec).eq("id", row.id).select().single() : sb.from("content").insert(rec).select().single();
      return q.then(function (r) {
        if (r.error) throw new Error(/duplicate|unique/i.test(r.error.message) ? "Another item already uses that ID. Change the ID." : r.error.message);
        return r.data;
      });
    }
    var d = pvLoad();
    var clash = d.content.filter(function (x) { return x.kind === row.kind && x.slug === row.slug && x.id !== row.id; })[0];
    if (clash) return Promise.reject(new Error("Another item already uses that ID. Change the ID."));
    if (!row.id) { row.id = uid(); d.content.push(row); }
    else d.content = d.content.map(function (x) { return x.id === row.id ? row : x; });
    try { pvSave(d); } catch (e) { return Promise.reject(e); }
    return Promise.resolve(row);
  };

  B.deleteContent = function (id) {
    if (B.mode === "supabase") return sb.from("content").delete().eq("id", id).then(function (r) { if (r.error) throw new Error(r.error.message); });
    var d = pvLoad(); d.content = d.content.filter(function (x) { return x.id !== id; }); pvSave(d);
    return Promise.resolve();
  };

  /* ---------------- enquiries ---------------- */
  B.addEnquiry = function (kind, subject, fields) {
    var u = B.user();
    if (!u) return Promise.reject(new Error("Sign in first."));
    var rec = { kind: kind, subject: subject, payload: fields, status: "new" };
    if (B.mode === "supabase") {
      return sb.from("enquiries").insert({ kind: kind, subject: subject, payload: fields }).then(function (r) { if (r.error) throw new Error(r.error.message); });
    }
    var d = pvLoad();
    rec.id = uid(); rec.user_id = u.id; rec.created_at = new Date().toISOString(); rec.email = u.email;
    d.enquiries.push(rec); try { pvSave(d); } catch (e) { /* non-critical */ }
    return Promise.resolve();
  };
  B.listEnquiries = function () {
    if (B.mode === "supabase") return sb.from("enquiries").select("*").order("created_at", { ascending: false }).then(function (r) { if (r.error) throw new Error(r.error.message); return r.data || []; });
    return Promise.resolve(pvLoad().enquiries.slice().reverse());
  };
  B.setEnquiryStatus = function (id, status) {
    if (B.mode === "supabase") return sb.from("enquiries").update({ status: status }).eq("id", id).then(function (r) { if (r.error) throw new Error(r.error.message); });
    var d = pvLoad(); d.enquiries.forEach(function (x) { if (x.id === id) x.status = status; }); pvSave(d);
    return Promise.resolve();
  };

  /* ---------------- merge published content into the site data ---------------- */
  var STATIC = null;
  function snapshotStatic() {
    var D = H.data;
    STATIC = {
      projects: (D.projects || []).slice(), systems: (D.systems || []).slice(), services: (D.services || []).slice(),
      items: ((D.creative && D.creative.items) || []).slice(), design: ((D.creative && D.creative.designWork) || []).slice(),
      featured: D.creative && D.creative.featured
    };
  }
  function realOnly(list) { return list.filter(function (x) { return !x.sample; }); }
  B.applyRows = function (rows) {
    if (!STATIC) snapshotStatic();
    var D = H.data, by = { project: [], system: [], service: [], creative: [], design: [] };
    rows.forEach(function (r) { if (by[r.kind]) { var o = Object.assign({}, r.data, { id: r.data.id || r.slug, _remote: true }); by[r.kind].push(o); } });
    function merge(staticList, remote) {
      if (!remote.length) return staticList.slice();
      var ids = remote.map(function (x) { return x.id; });
      return remote.concat(realOnly(staticList).filter(function (x) { return ids.indexOf(x.id) === -1; }));
    }
    D.projects = merge(STATIC.projects, by.project);
    D.systems = merge(STATIC.systems, by.system);
    D.services = merge(STATIC.services, by.service);
    var c = D.creative;
    var feat = by.creative.filter(function (x) { return x.featured; })[0];
    c.items = merge(STATIC.items, by.creative);
    c.designWork = merge(STATIC.design, by.design);
    c.featured = feat ? { type: feat.type || "spoken", title: feat.title, blurb: feat.blurb || feat.text || "", videoUrl: feat.videoUrl || "", poster: feat.poster || "", transcript: feat.text || "" } : STATIC.featured;
  };

  /* ---------------- start-up ---------------- */
  B.ready = new Promise(function (resolve) {
    function done() { resolve(); }
    function loadPublic() {
      return B.listContent({}).then(B.applyRows).catch(function (e) { if (window.console) console.warn("Published content could not be loaded:", e.message); });
    }
    var timeout = new Promise(function (r) { setTimeout(r, 6000); });
    var work;
    if (B.mode === "supabase") {
      work = initSupabase().then(loadPublic).catch(function (e) { B.error = e.message; if (window.console) console.warn(e.message); });
    } else {
      var u = pvUserFromSession();
      if (u) { state.user = u; state.admin = pvIsAdmin(u); }
      work = loadPublic();
    }
    Promise.race([work, timeout]).then(done, done);
  });
  H.ready = B.ready;
})();


;

/* ===== assets/js/render.js ===== */
/* ==========================================================================
   render.js : reusable rendering functions. Records in, HTML strings out.
   ========================================================================== */
(function () {
  "use strict";
  var H = window.HUB;
  var e = H.esc;
  var site = function () { return H.api.getSite(); };

  function img(src, alt, w, h, eager) {
    return '<img src="' + e(src) + '" alt="' + e(alt || "") + '" width="' + (w || 1600) + '" height="' + (h || 900) + '"' + (eager ? "" : ' loading="lazy" decoding="async"') + ">";
  }

  function statusBadge(st) {
    var s = H.STATUS[st] || H.STATUS.concept;
    return '<span class="status status--' + e(st) + '">' + e(s.label) + "</span>";
  }

  function sampleFlag(rec) {
    return rec && rec.sample && site().showSampleBadges ? ' <span class="sample-flag">Sample: replace</span>' : "";
  }

  function todoClass(item) {
    return item && item.todo && site().showTodoMarkers ? " todo" : "";
  }

  function chips(list) {
    if (!list || !list.length) return "";
    return '<ul class="chips">' + list.map(function (t) { return '<li class="chip">' + e(t) + "</li>"; }).join("") + "</ul>";
  }

  /* Wide list row for projects (list or grid layout) */
  function projectCard(p) {
    var url = "project.html?id=" + encodeURIComponent(p.id);
    return '<a class="proj-row reveal" href="' + url + '" aria-label="' + e(p.title) + '">' +
      '<div class="proj-row__img">' + img(p.cover, "Cover image for " + p.title, 1600, 900) + "</div>" +
      "<div><div class=\"proj-row__meta\"><span>" + e(p.category) + "</span><span>" + e(p.year || "") + "</span>" + (p.course ? "<span>" + e(p.course) + "</span>" : "") + sampleFlag(p) + "</div>" +
      "<h3>" + e(p.title) + "</h3><p>" + e(p.summary) + "</p>" + chips((p.technologies || []).slice(0, 5)) + "</div>" +
      "<div>" + statusBadge(p.status) + "</div></a>";
  }

  /* Product card for Alfred's Systems */
  function stageBar(st) {
    var n = (H.STATUS[st] || H.STATUS.concept).step, out = "";
    for (var i = 1; i <= 5; i++) out += '<i class="' + (i <= n ? "on" : "") + '"></i>';
    return '<div class="stage-bar" aria-hidden="true">' + out + "</div>";
  }
  function systemCard(s) {
    var url = "system.html?id=" + encodeURIComponent(s.id);
    return '<a class="sys-card reveal" style="--sys:' + e(s.color || "var(--accent)") + '" href="' + url + '" aria-label="' + e(s.name) + '">' +
      '<div class="sys-card__cover">' + img(s.cover, "Preview of " + s.name, 1600, 900) + "</div>" +
      '<div class="sys-card__body"><div class="sys-card__id"><span class="sys-mono">' + e(s.monogram || s.name.slice(0, 2)) + "</span>" +
      "<div><h3>" + e(s.name) + "</h3>" + sampleFlag(s) + "</div></div>" +
      "<p>" + e(s.tagline) + "</p>" +
      '<div class="sys-card__foot">' + stageBar(s.stage) + '<div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem">' + statusBadge(s.stage) + '<span class="link-arrow">Open</span></div></div></div></a>';
  }

  /* Numbered plate for a service */
  function servicePlate(s, i) {
    var n = ("0" + (i + 1)).slice(-2);
    return '<article class="svc-plate reveal"><span class="svc-plate__num">' + n + "</span><h3>" + e(s.title) + "</h3><p>" + e(s.short) + "</p>" +
      '<div class="btn-row"><a class="btn btn--sm" href="request.html?service=' + e(s.id) + '">Request a quote</a><a class="btn btn--ghost btn--sm" href="services.html?at=' + e(s.id) + '">Details</a></div></article>';
  }

  function list(items, cls) {
    if (!items || !items.length) return "";
    return '<ul class="' + (cls || "") + '">' + items.map(function (t) { return "<li>" + e(t) + "</li>"; }).join("") + "</ul>";
  }

  function gallery(shots, square) {
    if (!shots || !shots.length) return "";
    return '<div class="gallery' + (square ? " gallery--square" : "") + '" data-gallery>' +
      shots.map(function (s, i) {
        return '<button type="button" data-i="' + i + '" aria-label="Open image: ' + e(s.caption || s.alt) + '">' + img(s.src, s.alt, 1600, 1000) + "</button>";
      }).join("") + "</div>";
  }

  function emptyState(title, text, actionHtml) {
    return '<div class="empty" role="status"><h3>' + e(title) + "</h3><p>" + e(text) + "</p>" + (actionHtml || "") + "</div>";
  }

  /** Update <title>, description and social tags on detail pages. */
  function setMeta(title, desc, image) {
    document.title = title;
    function set(sel, attr, val) { var m = document.querySelector(sel); if (m && val) m.setAttribute(attr, val); }
    set('meta[name="description"]', "content", desc);
    set('meta[property="og:title"]', "content", title);
    set('meta[property="og:description"]', "content", desc);
    if (image) set('meta[property="og:image"]', "content", image);
    set('meta[name="twitter:title"]', "content", title);
    set('meta[name="twitter:description"]', "content", desc);
  }

  H.render = { img: img, statusBadge: statusBadge, sampleFlag: sampleFlag, todoClass: todoClass, chips: chips, projectCard: projectCard, systemCard: systemCard, servicePlate: servicePlate, list: list, gallery: gallery, emptyState: emptyState, stageBar: stageBar, setMeta: setMeta };
})();


;

/* ===== assets/js/ui.js ===== */
/* ==========================================================================
   ui.js : shared interface: header, footer, mode switch, command palette,
   lightbox, scroll effects, floating contact chip.
   ========================================================================== */
(function () {
  "use strict";
  var H = window.HUB;
  var e = H.esc;
  var site = H.api.getSite();
  var ICON = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8 3 12l5 4M16 8l5 4-5 4M14 5l-4 14"/></svg>',
    tools: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>',
    voice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
  };

  var NAV = [
    { label: "Innovate", items: [
      { t: "Projects", d: "Everything built so far", u: "projects.html" },
      { t: "Alfred's Systems", d: "Software as products", u: "systems.html" }] },
    { label: "Create", items: [
      { t: "Creative Corner", d: "Spoken word, quotes, writing", u: "creative.html" },
      { t: "Design work", d: "Graphics and UI/UX", u: "creative.html?at=design" },
      { t: "Send a wish", d: "Photo greeting cards", u: "wishes.html" }] },
    { label: "Solve", items: [
      { t: "Services", d: "What Alfred offers", u: "services.html" },
      { t: "Request a service", d: "Get a quote", u: "request.html" }] },
    { label: "Impact", items: [
      { t: "Tech Hub", d: "The brand and its values", u: "hub.html" },
      { t: "About Alfred", d: "Journey and mission", u: "about.html" },
      { t: "Contact", d: "Collaborate or ask", u: "contact.html" },
      { t: "Help and FAQ", d: "Accounts, requests, answers", u: "help.html" }] },
    { label: "Explore", items: [{ t: "Daily Spark", d: "A quote for today", u: "spark.html" },{ t: "Spoken Word Stage", d: "Performances and poems", u: "stage.html" },{ t: "Flyer Maker", d: "Free flyers", u: "flyer.html" },{ t: "Tech Challenge", d: "Quizzes and certificates", u: "quiz.html" },{ t: "Guest Wall", d: "Reviews and encouragement", u: "wall.html" },{ t: "Booking", d: "Coaching, performance, consultation", u: "book.html" }] },
    { label: "Students", items: [{ t: "Exam Practice", d: "NPSE, BECE, WASSCE", u: "exam.html" },{ t: "Study Planner", d: "Timetable and countdown", u: "planner.html" },{ t: "Cover Pages", d: "Limkokwing layout", u: "cover.html" },{ t: "GPA Calculator", d: "GPA and CGPA", u: "gpa.html" },{ t: "Scholarships", d: "And internships", u: "opps.html" },{ t: "CV Builder", d: "Download as PDF", u: "cv.html" }] }
  ];

  /** Mark the nav link for the page we are on (called on load and after each route change). */
  function markCurrent(file) {
    file = file || (location.pathname.split("/").pop() || "index.html");
    document.querySelectorAll("[data-u]").forEach(function (a) {
      var u = a.getAttribute("data-u");
      if (u === file) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  /* ---------- Colour theme (Midnight / Daylight) ---------- */
  var THEME_COLOR = { midnight: "#03060d", daylight: "#f5f9ff" };
  function setTheme(theme, remember) {
    document.documentElement.setAttribute("data-theme", theme);
    if (remember) { try { localStorage.setItem("hub-theme", theme); } catch (err) { /* storage unavailable */ } }
    var t = document.getElementById("theme-toggle");
    if (t) { var next = theme === "daylight" ? "Switch to Night theme" : "Switch to Day theme"; t.setAttribute("aria-label", next); t.title = next; }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", THEME_COLOR[theme] || THEME_COLOR.midnight);
  }

  /* ---------- Header ---------- */
  /* "Back" bar: shown on every page except Home. Goes to the previous page of this site, or Home. */
  var canBack = false;
  try { canBack = !!sessionStorage.getItem("hub-nav"); sessionStorage.setItem("hub-nav", "1"); } catch (x) { /* ignore */ }
  window.addEventListener("hashchange", function () { H._navs = (H._navs || 0) + 1; });
  function buildBack() {
    var main = document.getElementById("main"); if (!main || document.getElementById("back-bar")) return;
    var bar = document.createElement("div"); bar.className = "back-bar"; bar.id = "back-bar";
    bar.innerHTML = '<div class="container"><button type="button" class="back-btn" aria-label="Go back to the previous page"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg><span>Back</span></button></div>';
    main.parentNode.insertBefore(bar, main);
    bar.querySelector("button").addEventListener("click", function () {
      var can = H.bundle ? (H._navs || 0) > 0 : canBack;
      if (can && history.length > 1) history.back(); else H.go("index.html");
    });
  }

  function buildHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var groups = NAV.map(function (g, gi) {
      return '<div class="nav-group"><button type="button" aria-expanded="false" aria-controls="menu-' + gi + '">' + g.label + '</button>' +
        '<div class="menu" id="menu-' + gi + '">' + g.items.map(function (i) {
          return '<a href="' + i.u + '" data-u="' + i.u + '">' + e(i.t) + "<small>" + e(i.d) + "</small></a>";
        }).join("") + "</div></div>";
    }).join("");
    host.outerHTML =
      '<div class="signal-line" aria-hidden="true"><span></span></div>' +
      '<header class="site-header" id="site-header"><div class="container">' +
      '<a class="brand" href="index.html" aria-label="Alfred Vandi, home"><img src="/img-c85ab6f6.webp" width="38" height="38" alt=""><span>Alfred Vandi<small>Tech Hub</small></span></a>' +
      '<nav class="nav-primary" aria-label="Main">' + groups + "</nav>" +
      '<div class="header-tools">' +
      '<button class="icon-btn sun-toggle" type="button" id="theme-toggle" aria-label="Switch to Day theme"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>' +
      '<button class="icon-btn" type="button" data-open-palette aria-label="Search the site (Ctrl+K)">' + ICON.search + "</button>" +
      '<span id="account-slot"></span>' +
      '<a class="btn btn--sm cta-header" href="request.html">Request a service</a>' +
      '<button class="icon-btn menu-toggle" type="button" data-open-menu aria-label="Open menu">' + ICON.menu + "</button>" +
      "</div></div></header>" +
      '<dialog class="mobile-menu" id="mobile-menu" aria-label="Menu"><div class="mobile-menu__inner">' +
      '<div class="mobile-menu__top"><strong>Menu</strong><button class="icon-btn" type="button" data-close-menu aria-label="Close menu">' + ICON.close + "</button></div>" +
      NAV.map(function (g) { return "<div><h3>" + g.label + "</h3>" + g.items.map(function (i) { return '<a href="' + i.u + '">' + e(i.t) + "</a>"; }).join("") + "</div>"; }).join("") +
      '<a class="btn" href="request.html">Request a service</a></div></dialog>' +
      '<nav class="tabbar" aria-label="Quick">' +
      '<a href="index.html" data-u="index.html">' + ICON.home + "Home</a>" +
      '<a href="projects.html" data-u="projects.html">' + ICON.work + "Work</a>" +
      '<a href="services.html" data-u="services.html">' + ICON.tools + "Services</a>" +
      '<a href="creative.html" data-u="creative.html">' + ICON.voice + "Creative</a>" +
      '<a href="contact.html" data-u="contact.html">' + ICON.mail + "Contact</a></nav>";

    var header = document.getElementById("site-header");

    // Dropdowns
    var buttons = header.querySelectorAll(".nav-group > button");
    function closeAll() { buttons.forEach(function (b) { b.setAttribute("aria-expanded", "false"); b.nextElementSibling.classList.remove("is-open"); }); }
    buttons.forEach(function (b) {
      b.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var open = b.getAttribute("aria-expanded") === "true";
        closeAll();
        if (!open) { b.setAttribute("aria-expanded", "true"); b.nextElementSibling.classList.add("is-open"); }
      });
    });
    document.addEventListener("click", closeAll);
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closeAll(); });

    // Mobile menu
    var dlg = document.getElementById("mobile-menu");
    document.querySelector("[data-open-menu]").addEventListener("click", function () { dlg.showModal(); });
    dlg.querySelector("[data-close-menu]").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (ev) { if (ev.target.tagName === "A") dlg.close(); });

    // Theme switch
    document.getElementById("theme-toggle").addEventListener("click", function () {
      setTheme(document.documentElement.getAttribute("data-theme") === "daylight" ? "midnight" : "daylight", true);
    });
    setTheme(document.documentElement.getAttribute("data-theme") || "midnight", false);
    markCurrent();
    if (H.auth) H.auth.paint();

    // Hide on scroll down, show on scroll up; update progress line
    var last = window.scrollY, bar = document.querySelector(".signal-line");
    window.addEventListener("scroll", function () {
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.setProperty("--progress", max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
      if (y > 220 && y > last + 6) header.classList.add("is-hidden");
      else if (y < last - 6 || y < 220) header.classList.remove("is-hidden");
      last = y;
    }, { passive: true });
  }

  /* ---------- Footer ---------- */
  function buildFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    var year = new Date().getFullYear();
    host.outerHTML =
      '<footer class="site-footer"><div class="container"><div class="footer-grid">' +
      '<div class="footer-brand"><img src="/img-c85ab6f6.webp" width="120" height="120" alt="Alfred Vandi\'s Tech Hub logo" loading="lazy">' +
      '<p class="muted">' + e(site.brand) + ". Technology that solves real problems.</p>" +
      '<p><a href="mailto:' + e(site.email) + '">' + e(site.email) + "</a></p></div>" +
      '<div><h4>Explore</h4><ul><li><a href="projects.html">Projects</a></li><li><a href="systems.html">Alfred\'s Systems</a></li><li><a href="creative.html">Creative Corner</a></li><li><a href="hub.html">Tech Hub</a></li><li><a href="about.html">About</a></li></ul></div>' +
      '<div><h4>Work together</h4><ul><li><a href="services.html">Services</a></li><li><a href="request.html">Request a quote</a></li><li><a href="contact.html">Contact</a></li><li><a href="' + e(site.whatsappLink) + '" rel="noopener" target="_blank">WhatsApp</a></li></ul></div>' +
      '<div><h4>Follow</h4><div class="soc-row">' + site.socials.map(function (s) { return H.socialIcon(s.id, s.label, s.url); }).join("") + '</div>' +
      '<h4 style="margin-top:1.4rem">Help</h4><ul><li><a href="help.html">Help and FAQ</a></li><li><a href="terms.html">Terms of Service</a></li><li><a href="privacy.html">Privacy Policy</a></li></ul></div>' +
      '</div><div class="footer-bottom"><span>&copy; ' + year + " Alfred Vandi's Tech Hub. All rights reserved.</span><span class=\"footer-legal\"><a href=\"terms.html\">Terms</a><a href=\"privacy.html\">Privacy</a><a href=\"help.html\">Help</a><a href=\"admin.html\" rel=\"nofollow\">Admin</a></span></div></div></footer>";
  }

  /* ---------- Command palette ---------- */
  function buildPalette() {
    var d = document.createElement("dialog");
    d.className = "palette";
    d.setAttribute("aria-label", "Search the site");
    d.innerHTML = '<input type="search" placeholder="Search projects, systems, services, pages..." aria-label="Search" autocomplete="off"><ul role="listbox" aria-label="Results"></ul><div class="palette__hint">Enter to open &middot; Esc to close &middot; Ctrl/Cmd + K anywhere</div>';
    document.body.appendChild(d);
    var input = d.querySelector("input"), ul = d.querySelector("ul"), active = 0, results = [];
    function paint() {
      results = H.api.search(input.value);
      active = 0;
      ul.innerHTML = results.length ? results.map(function (r, i) {
        return '<li><a href="' + e(r.url) + '" class="' + (i === 0 ? "is-active" : "") + '" role="option"><span>' + e(r.title) + "</span><small>" + e(r.type) + "</small></a></li>";
      }).join("") : '<li style="padding:1rem" class="muted">No match. Try a shorter word.</li>';
    }
    function mark() { ul.querySelectorAll("a").forEach(function (a, i) { a.classList.toggle("is-active", i === active); if (i === active) a.scrollIntoView({ block: "nearest" }); }); }
    input.addEventListener("input", paint);
    input.addEventListener("keydown", function (ev) {
      var n = ul.querySelectorAll("a").length;
      if (ev.key === "ArrowDown") { ev.preventDefault(); active = (active + 1) % Math.max(n, 1); mark(); }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); active = (active - 1 + n) % Math.max(n, 1); mark(); }
      else if (ev.key === "Enter" && results[active]) { H.go(results[active].url); }
    });
    d.addEventListener("click", function (ev) { if (ev.target === d) d.close(); });
    function open() { if (!d.open) { d.showModal(); input.value = ""; paint(); input.focus(); } }
    document.addEventListener("keydown", function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") { ev.preventDefault(); open(); }
    });
    document.addEventListener("click", function (ev) { if (ev.target.closest("[data-open-palette]")) open(); });
  }

  /* ---------- Lightbox (accessible, keyboard operable) ---------- */
  var lb;
  function lightbox(items, index) {
    if (!lb) {
      lb = document.createElement("dialog");
      lb.className = "lightbox";
      lb.setAttribute("aria-label", "Image viewer");
      lb.innerHTML = '<div class="lightbox__inner"><div class="lightbox__bar"><span class="lb-cap" aria-live="polite"></span><span><button class="btn btn--ghost btn--sm lb-prev" type="button">Prev</button> <button class="btn btn--ghost btn--sm lb-next" type="button">Next</button> <button class="btn btn--ghost btn--sm lb-close" type="button">Close</button></span></div><img alt="" width="1600" height="1000"></div>';
      document.body.appendChild(lb);
      lb.addEventListener("click", function (ev) { if (ev.target === lb) lb.close(); });
      lb.querySelector(".lb-close").addEventListener("click", function () { lb.close(); });
      lb.querySelector(".lb-prev").addEventListener("click", function () { show(lb._i - 1); });
      lb.querySelector(".lb-next").addEventListener("click", function () { show(lb._i + 1); });
      lb.addEventListener("keydown", function (ev) {
        if (ev.key === "ArrowLeft") show(lb._i - 1);
        if (ev.key === "ArrowRight") show(lb._i + 1);
      });
    }
    function show(i) {
      var n = lb._items.length;
      lb._i = (i + n) % n;
      var it = lb._items[lb._i];
      var im = lb.querySelector("img");
      im.src = it.src; im.alt = it.alt || "";
      lb.querySelector(".lb-cap").textContent = (it.caption || it.alt || "") + "  (" + (lb._i + 1) + "/" + n + ")";
    }
    lb._items = items;
    show(index || 0);
    lb.showModal();
  }
  function wireGalleries(root, itemsFor) {
    (root || document).querySelectorAll("[data-gallery]").forEach(function (g) {
      g.addEventListener("click", function (ev) {
        var b = ev.target.closest("button[data-i]");
        if (b) lightbox(itemsFor(g), parseInt(b.dataset.i, 10));
      });
    });
  }

  /* ---------- Misc ---------- */
  function reveal() {
    var els = document.querySelectorAll(".reveal:not(.is-in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  function contactChip() {
    var dismissed = false;
    try { dismissed = localStorage.getItem("hub-chip") === "off"; } catch (err) { /* ignore */ }
    if (dismissed) return;
    var c = document.createElement("div");
    c.className = "contact-chip";
    c.innerHTML = '<a href="contact.html">Message Alfred</a><button type="button" aria-label="Dismiss contact shortcut">&times;</button>';
    document.body.appendChild(c);
    c.querySelector("button").addEventListener("click", function () {
      c.remove();
      try { localStorage.setItem("hub-chip", "off"); } catch (err) { /* ignore */ }
    });
    window.addEventListener("scroll", function () {
      var pg = document.body.getAttribute("data-page");
      c.classList.toggle("is-visible", window.scrollY > 700 && pg !== "contact" && pg !== "request");
    }, { passive: true });
  }

  // Broken images fall back to a placeholder (once)
  document.addEventListener("error", function (ev) {
    var t = ev.target;
    if (t && t.tagName === "IMG" && !t.dataset.fb) { t.dataset.fb = "1"; t.src = H.PLACEHOLDER; }
  }, true);

  H.ui = { lightbox: lightbox, wireGalleries: wireGalleries, reveal: reveal, setTheme: setTheme, markCurrent: markCurrent };

  function init() {
    buildHeader(); buildFooter(); buildPalette(); contactChip(); reveal();
    buildBack();
    var hf = document.createElement("a"); hf.className = "help-fab"; hf.href = "help.html"; hf.setAttribute("aria-label", "Help and FAQ"); hf.title = "Help"; hf.textContent = "?"; document.body.appendChild(hf);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();


;

/* ===== assets/js/auth.js ===== */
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
      '<img class="auth-logo" src="/img-c85ab6f6.webp" width="64" height="64" alt="">' +
      '<h2 id="auth-title">Create your free account</h2><p class="muted" id="auth-reason">An account lets Alfred know who is asking and reply to the right person.</p>' +
      '<div class="auth-tabs" role="tablist"><button type="button" role="tab" data-tab="up" aria-selected="true">Create account</button><button type="button" role="tab" data-tab="in" aria-selected="false">Sign in</button></div>' +
      '<form id="auth-form" novalidate><div class="field" data-f="name"><label for="au-name">Full name</label><input id="au-name" autocomplete="name" maxlength="80"></div>' +
      '<div class="field"><label for="au-email">Email</label><input id="au-email" type="email" autocomplete="email" maxlength="150"></div>' +
      '<div class="field"><label for="au-pw">Password</label><div class="pw-wrap"><input id="au-pw" type="password" autocomplete="new-password" maxlength="100"><button type="button" class="pw-eye" data-eye aria-label="Show password" aria-pressed="false"></button></div><div class="hint" data-f="pwhint">At least 8 characters.</div></div>' +
      '<label class="consent" data-f="terms"><input type="checkbox" id="au-terms"><span>I have read and agree to the <a href="terms.html" target="_blank">Terms of Service</a> and <a href="privacy.html" target="_blank">Privacy Policy</a>.</span></label>' +
      '<div class="error" id="au-err" role="alert" aria-live="polite"></div>' +
      '<button class="btn" type="submit" id="au-go">Create account</button>' +
      '<p class="auth-links"><button type="button" class="linkish" data-forgot hidden>Forgot password?</button></p></form>' +
      '<p class="auth-mode" id="auth-mode"></p></div>';
    document.body.appendChild(dlg);
    var eye = dlg.querySelector("[data-eye]"), pwIn = dlg.querySelector("#au-pw");
    var EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
    function showPw(on) {
      pwIn.type = on ? "text" : "password";
      eye.innerHTML = EYE + (on ? '<path d="M3 3l18 18"/>' : "") + "</svg>";
      eye.setAttribute("aria-label", on ? "Hide password" : "Show password");
      eye.setAttribute("aria-pressed", String(on));
    }
    eye.addEventListener("click", function () { showPw(pwIn.type === "password"); });
    dlg.addEventListener("close", function () { showPw(false); });
    var mode = "up";
    function setMode(m) {
      mode = m;
      showPw(false);
      var reset = m === "new";
      dlg.querySelector(".auth-tabs").hidden = reset;
      dlg.querySelector("#au-email").parentNode.hidden = reset;
      dlg.querySelector('label[for="au-pw"]').textContent = reset ? "New password" : "Password";
      dlg.querySelectorAll("[data-tab]").forEach(function (t) { t.setAttribute("aria-selected", String(t.dataset.tab === m)); });
      dlg.querySelector('[data-f="name"]').hidden = m !== "up";
      dlg.querySelector('[data-f="terms"]').hidden = m !== "up";
      dlg.querySelector('[data-f="pwhint"]').hidden = m === "in";
      dlg.querySelector("[data-forgot]").hidden = m !== "in";
      dlg.querySelector("#au-go").textContent = reset ? "Save new password" : m === "up" ? "Create account" : "Sign in";
      dlg.querySelector("#auth-title").textContent = reset ? "Set a new password" : m === "up" ? "Create your free account" : "Welcome back";
      dlg.querySelector("#au-pw").setAttribute("autocomplete", m === "in" ? "current-password" : "new-password");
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
      if (mode === "new") {
        btn.disabled = true;
        B.updatePassword(pw).then(function () {
          btn.disabled = false; pwIn.value = "";
          err.style.color = "var(--accent-2)"; err.textContent = "Password changed. You are signed in.";
          btn.hidden = true;
          setTimeout(function () { dlg.close(); btn.hidden = false; }, 1800);
        }, function (x) { btn.disabled = false; err.textContent = x.message; });
        return;
      }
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
    dlg.querySelector(mode === "new" ? "#au-pw" : mode === "in" ? "#au-email" : "#au-name").focus();
  }

  /* ---------- arriving from an email link ---------- */
  B.ready.then(function () {
    if (B.recovery && B.user()) open("new", { reason: "Choose a new password for your account." });
    else if (B.linkError || B.recovery) {
      open("in", { reason: "Enter your email, then tap Forgot password for a new link." });
      dlg.querySelector("#au-err").textContent = B.linkError || "That reset link did not work.";
    }
  });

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
    host.innerHTML = '<div class="acct"><button type="button" class="acct__btn" aria-expanded="false" aria-label="Account menu">' + (u.avatar ? '<img src="' + e(u.avatar) + '" alt="">' : "<span>" + e((u.name || "?").charAt(0).toUpperCase()) + "</span>") + '</button>' +
      '<div class="acct__menu" hidden><strong>' + e(u.name) + '</strong><small>' + e(u.email) + '</small>' +
      (u.admin ? '<a href="admin.html" data-u="admin.html">Admin desk</a>' : "") +
      (B.mode === "supabase" ? '<button type="button" data-photo>' + (u.avatar ? "Change" : "Add") + ' profile photo</button><input type="file" accept="image/*" hidden data-photo-file>' + (u.avatar ? '<button type="button" data-photo-rm>Remove photo</button>' : "") : "") +
      '<button type="button" data-out>Sign out</button></div></div>';
    var b = host.querySelector(".acct__btn"), m = host.querySelector(".acct__menu");
    b.addEventListener("click", function (ev) { ev.stopPropagation(); m.hidden = !m.hidden; b.setAttribute("aria-expanded", String(!m.hidden)); });
    document.addEventListener("click", function () { m.hidden = true; b.setAttribute("aria-expanded", "false"); });
    var pick = host.querySelector("[data-photo]"), file = host.querySelector("[data-photo-file]"), rm = host.querySelector("[data-photo-rm]");
    function failed(x) { alert("Profile photo not saved: " + x.message); }
    if (pick) { pick.addEventListener("click", function (ev) { ev.stopPropagation(); file.click(); }); file.addEventListener("click", function (ev) { ev.stopPropagation(); }); file.addEventListener("change", function () { if (file.files[0]) B.setAvatar(file.files[0]).catch(failed); }); }
    if (rm) rm.addEventListener("click", function () { B.removeAvatar().catch(failed); });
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


;

/* ===== assets/js/forms.js ===== */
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
    var url = site.formEndpoint;
    var w3 = String(site.web3formsKey || "").trim();
    if (w3) {
      url = "https://api.web3forms.com/submit";
      Object.keys(body).forEach(function (k) { if (k.charAt(0) === "_") delete body[k]; });
      body.access_key = w3;
      body.subject = subject;
      body.from_name = "Alfred Vandi's Tech Hub website";
      if (reply) body.replyto = reply;
    }
    return fetch(url, {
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


;

/* ===== linkify.js : emails, phone numbers, web addresses and page names become tappable ===== */
(function () {
  "use strict";
  var PAGES = { index: "Home", about: "About", projects: "Projects", services: "Services", request: "Request a Service", creative: "Creative", hub: "Tech Hub", contact: "Contact", help: "Help", terms: "Terms", privacy: "Privacy Policy", wishes: "Wishes", systems: "Alfred's Systems" };
  var RE = new RegExp([
    "([\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+)",                                   /* 1 email */
    "((?:https?:\\/\\/|www\\.)[^\\s<>\"'`]+|(?:[a-z0-9-]+\\.)+(?:com|org|net|app|io|sl|me)\\b(?:\\/[^\\s<>\"'`]*)?)", /* 2 web */
    "(\\+\\d[\\d ()-]{6,}\\d)",                                              /* 3 phone */
    "\\b((?:" + Object.keys(PAGES).join("|") + ")\\.html(?:\\?[\\w=&-]+)?)"  /* 4 page */
  ].join("|"), "gi");
  var SKIP = "a,button,input,textarea,select,option,label,pre,code,canvas,svg,script,style,[contenteditable]";
  function link(href, text) {
    var a = document.createElement("a");
    a.href = href; a.textContent = text; a.className = "auto-link";
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }
  function one(node) {
    var text = node.nodeValue, m, last = 0, frag = null;
    RE.lastIndex = 0;
    while ((m = RE.exec(text))) {
      var found = m[0], href, label;
      if (m[2]) found = found.replace(/[.,;:!?)\]}*]+$/, "");
      label = found;
      if (m[1]) href = "mailto:" + found;
      else if (m[2]) href = /^https?:/i.test(found) ? found : "https://" + found;
      else if (m[3]) href = /whats\s?app/i.test(text.slice(Math.max(0, m.index - 40), m.index) + node.parentNode.textContent.slice(0, 12)) ? "https://wa.me/" + found.replace(/\D/g, "") : "tel:" + found.replace(/[^\d+]/g, "");
      else { href = found; label = PAGES[found.split(".")[0].toLowerCase()] + " page"; }
      frag = frag || document.createDocumentFragment();
      frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      frag.appendChild(link(href, label));
      last = m.index + found.length;
      RE.lastIndex = last;
    }
    if (!frag) return;
    frag.appendChild(document.createTextNode(text.slice(last)));
    node.parentNode.replaceChild(frag, node);
  }
  function linkify(root) {
    if (!root || root.nodeType !== 1 || root.closest(SKIP)) return;
    var walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [], n;
    while ((n = walk.nextNode())) if (n.parentNode && !n.parentNode.closest(SKIP)) list.push(n);
    list.forEach(one);
  }
  window.HUB.linkify = linkify;
  var main = document.getElementById("main");
  if (main) {
    var opts = { childList: true, subtree: true }, watch = new MutationObserver(run);
    function run() { watch.disconnect(); linkify(main); watch.observe(main, opts); }
    run();
  }
})();

;

/* ===== assets/js/assistant.js ===== */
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
    L.push("Also on this site: Daily Spark quotes (spark.html), Spoken Word Stage (stage.html), free Flyer Maker (flyer.html), coding and cybersecurity Tech Challenge with certificate (quiz.html), Guest Wall (wall.html), Booking for coaching, performance or tech consultation (book.html).");
    L.push("Student tools: Exam Practice (exam.html), Study Planner (planner.html), Cover Page Maker (cover.html), GPA Calculator (gpa.html), Scholarship Board (opps.html), CV Builder (cv.html).");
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
    [/(dark|light|theme|colou?r|night|day)/i, function () { return "Tap the **sun icon** at the top of the page to change the colour theme."; }]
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

    /* ---------- Saved conversations ---------- */
  var loaded = Promise.resolve(), B = H.backend, LKEY = "hub-ai-chats", chats = [], chat = null, cloud = false, mic = null, speaking = null;
  function uid() { return window.crypto && crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g, function () { return (Math.random() * 16 | 0).toString(16); }); }
  function db() { return B && B.mode === "supabase" && B.user() && B.client() ? B.client() : null; }
  /* Signed-in people keep a copy on the device until the account has it, so nothing is lost if the database is not ready */
  function lkey() { return db() ? LKEY + ":" + B.user().id : LKEY; }
  function localList() { try { return JSON.parse(localStorage.getItem(lkey())) || []; } catch (x) { return []; } }
  function localPut(list) { try { localStorage.setItem(lkey(), JSON.stringify(list.slice(0, 30))); } catch (x) { /* storage full */ } }
  function localDrop(ids) { localPut(localList().filter(function (x) { return ids.indexOf(x.id) === -1; })); }
  function newest(a, b) { return String(b.updated_at).localeCompare(String(a.updated_at)); }
  function push(c) {
    return db().from("ai_chats").upsert({ id: c.id, title: c.title, messages: c.messages, updated_at: c.updated_at }).then(function (r) {
      if (r.error) { if (window.console) console.warn(r.error.message); } else localDrop([c.id]);
    });
  }
  function loadChats() {
    var sb = db(), local = localList();
    if (!sb) { cloud = false; chats = local; return Promise.resolve(); }
    return sb.from("ai_chats").select("id,title,messages,updated_at").order("updated_at", { ascending: false }).limit(50).then(function (r) {
      cloud = !r.error;
      var mine = local.map(function (c) { return c.id; });
      chats = local.concat((r.error ? [] : r.data || []).filter(function (c) { return mine.indexOf(c.id) === -1; })).sort(newest);
      if (cloud) local.forEach(push);
    }, function () { cloud = false; chats = local; });
  }
  function saveChat(c) {
    c.updated_at = new Date().toISOString();
    c.messages = c.messages.slice(-80);
    chats = [c].concat(chats.filter(function (x) { return x.id !== c.id; }));
    if (!db()) return localPut(chats);
    localPut([c].concat(localList().filter(function (x) { return x.id !== c.id; })));
    if (cloud) push(c);
  }
  function removeChats(ids) {
    var sb = db();
    var done = sb && cloud ? sb.from("ai_chats").delete().in("id", ids).then(function (r) { if (r.error) throw new Error(r.error.message); }) : Promise.resolve();
    return done.then(function () {
      localDrop(ids);
      chats = chats.filter(function (x) { return ids.indexOf(x.id) === -1; });
      ids.forEach(function (id) { delete held[id]; });
      if (chat && ids.indexOf(chat.id) > -1) newChat();
      showList();
    }, function () { alert("Could not delete. Check your internet and try again."); });
  }
  /* What the assistant remembers from this person's other conversations */
  function memory() {
    var out = "";
    chats.filter(function (c) { return !chat || c.id !== chat.id; }).slice(0, 15).forEach(function (c) {
      var turns = c.messages.slice(-8).map(function (m) { return (m.role === "user" ? "Person: " : "You: ") + m.content.replace(/```[\s\S]*?```/g, "(made a file)").slice(0, m.role === "user" ? 200 : 120); }).join(" / ");
      var line = "- " + String(c.updated_at || "").slice(0, 10) + " \"" + c.title + "\": " + turns + "\n";
      if ((out + line).length < 6000) out += line;
    });
    return out;
  }

  /* ---------- Remote AI ---------- */
  function askRemote(audio) {
    var msgs = history.slice(-16).map(function (m) { return { role: m.role, content: m.content }; });
    var ctrl = new AbortController(), timer = setTimeout(function () { ctrl.abort(); }, 65000);
    var headers = { "Content-Type": "application/json" }, body;
    if (cfg.provider === "proxy") body = { messages: msgs, context: knowledge(), memory: memory(), audio: audio || undefined, files: held[chat.id], tutor: H.tutor || undefined };
    else {
      headers.Authorization = "Bearer " + cfg.publishableKey;
      body = { model: cfg.model || "openai", max_tokens: cfg.maxTokens || 500, messages: [{ role: "system", content: SYSTEM + knowledge() + "\n\nEarlier conversations:\n" + memory() }].concat(msgs) };
    }
    return fetch(cfg.endpoint, { method: "POST", headers: headers, body: JSON.stringify(body), signal: ctrl.signal })
      .then(function (r) { clearTimeout(timer); if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (d) {
        var t = d.reply || (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || "";
        t = String(t).trim();
        if (!t) throw new Error("empty");
        return { text: t, heard: String(d.heard || "") };
      });
  }

  /* ---------- Rendering ---------- */
  function md(text) {
    var h = e(text).replace(/`([^`\n]+)`/g, "$1");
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
      else { if (list) { out.push("</ul>"); list = false; } l = l.replace(/^#{1,4}\s+(.*)$/, "<strong>$1</strong>"); out.push(l ? l + "<br>" : "<br>"); }
    });
    if (list) out.push("</ul>");
    return out.join("").replace(/(<br>)+$/, "");
  }

  /* ---------- Files and pictures the assistant makes ---------- */
  function download(blob, name) {
    var url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }
  function button(label, fn) { var b = document.createElement("button"); b.type = "button"; b.className = "ai-dl"; b.textContent = label; b.onclick = fn; return b; }
  var pdfLib = null;
  function loadPdf() {
    return pdfLib || (pdfLib = new Promise(function (ok, no) {
      var sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
      sc.onload = function () { ok(window.jspdf.jsPDF); }; sc.onerror = function () { pdfLib = null; no(); }; document.head.appendChild(sc);
    }));
  }
  function plainText(t) { return t.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/^#{1,6}\s+/gm, "").replace(/`/g, ""); }
  function makePdf(name, body) {
    loadPdf().then(function (PDF) {
      var doc = new PDF({ unit: "mm", format: "a4" }), y = 20;
      body.split("\n").forEach(function (raw) {
        var head = /^#{1,3}\s/.test(raw);
        doc.setFont("helvetica", head ? "bold" : "normal"); doc.setFontSize(head ? 15 : 11);
        doc.splitTextToSize(plainText(raw) || " ", 174).forEach(function (l) { if (y > 280) { doc.addPage(); y = 20; } doc.text(l, 18, y); y += head ? 8 : 5.6; });
      });
      download(doc.output("blob"), name);
    }, function () { alert("Could not load the PDF maker. Check your internet and try again."); });
  }
  function svgPng(svg, name) {
    var im = new Image();
    im.onload = function () {
      var w = im.naturalWidth || 1080, h = im.naturalHeight || 1080, k = 2400 / Math.max(w, h), c = document.createElement("canvas");
      c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      c.toBlob(function (b) { download(b, name); }, "image/png");
    };
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function fileCard(name, body) {
    name = (name.trim().replace(/[^\w. -]+/g, "-").slice(-60)) || "file.txt";
    var ext = (name.split(".").pop() || "txt").toLowerCase(), box = document.createElement("div");
    box.className = "ai-file";
    var label = document.createElement("strong"); label.textContent = name; box.appendChild(label);
    if (ext === "svg") {
      var svg = body.slice(body.indexOf("<svg")).replace(/<script[\s\S]*?<\/script>/gi, "");
      if (svg.indexOf("xmlns=") === -1) svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
      var im = document.createElement("img"); im.alt = name; im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); box.appendChild(im);
      box.appendChild(button("Download PNG (high quality)", function () { svgPng(svg, name.replace(/svg$/i, "png")); }));
      box.appendChild(button("Download SVG", function () { download(new Blob([svg], { type: "image/svg+xml" }), name); }));
    } else if (ext === "pdf") box.appendChild(button("Download PDF", function () { makePdf(name, body); }));
    else if (ext === "doc" || ext === "docx") box.appendChild(button("Download Word file", function () {
      var html = '<html><head><meta charset="utf-8"></head><body style="font-family:Calibri,sans-serif">' + body.split("\n").map(function (l) { var h = l.match(/^(#{1,3})\s+(.*)/); return h ? "<h" + h[1].length + ">" + e(h[2]) + "</h" + h[1].length + ">" : "<p>" + (e(plainText(l)) || "&nbsp;") + "</p>"; }).join("") + "</body></html>";
      download(new Blob(["\ufeff" + html], { type: "application/msword" }), name.replace(/docx?$/i, "doc"));
    }));
    else box.appendChild(button("Download " + ext.toUpperCase(), function () { download(new Blob([body], { type: "text/plain;charset=utf-8" }), name); }));
    return box;
  }
  function pictureCard(prompt, auto) {
    var box = document.createElement("div"); box.className = "ai-file";
    var status = document.createElement("strong"); box.appendChild(status);
    function go() {
      status.textContent = "Creating your picture..."; go.btn.hidden = true;
      var token = db() ? db().auth.getSession().then(function (r) { return r.data.session && r.data.session.access_token; }) : Promise.resolve("");
      token.then(function (t) {
        return fetch(cfg.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Authorization: t ? "Bearer " + t : "" }, body: JSON.stringify({ image: prompt }) });
      }).then(function (r) { return r.json(); }).then(function (d) {
        if (!d.data) throw new Error(d.error || "failed");
        var src = "data:" + d.mime + ";base64," + d.data, im = document.createElement("img"); im.alt = prompt.slice(0, 120); im.src = src;
        status.textContent = "Your picture"; box.appendChild(im);
        box.appendChild(button("Download picture", function () { fetch(src).then(function (x) { return x.blob(); }).then(function (b) { download(b, "ai-picture." + (/png/.test(d.mime) ? "png" : "jpg")); }); }));
      }).catch(function (x) {
        go.btn.hidden = false;
        status.textContent = x.message === "signin" ? "Please sign in to create pictures." : x.message === "off" || x.message === "billing" ? "Photo pictures are not switched on yet. Ask for a poster or illustration instead." : "The picture could not be created. Try again.";
      });
    }
    go.btn = button("Create picture", go); box.appendChild(go.btn);
    if (auto) go(); else status.textContent = "Picture request";
    return box;
  }
  /* A reply is normal text mixed with ``` blocks */
  function renderReply(d, text, fresh) {
    var re = /```([^\n`]*)\n([\s\S]*?)(?:\n```|$)/g, last = 0, m;
    function words(t) { if (!t.trim()) return; var p = document.createElement("div"); p.innerHTML = md(t.trim()); d.appendChild(p); }
    while ((m = re.exec(text))) {
      words(text.slice(last, m.index)); last = re.lastIndex;
      var info = m[1].trim(), body = m[2];
      if (/^file:/i.test(info)) d.appendChild(fileCard(info.slice(5), body));
      else if (/^image$/i.test(info)) d.appendChild(pictureCard(body, fresh));
      else if (/^(svg|xml)$/i.test(info) && body.indexOf("<svg") > -1) d.appendChild(fileCard("design.svg", body));
      else { var pre = document.createElement("pre"); pre.textContent = body; d.appendChild(pre); d.appendChild(button("Copy code", (function (code) { return function () { if (navigator.clipboard) navigator.clipboard.writeText(code); this.textContent = "Copied"; }; })(body))); }
    }
    words(text.slice(last));
  }

  /* ---------- Attachments ---------- */
  var pending = [], held = {};
  function readAs(file, how) { return new Promise(function (ok, no) { var r = new FileReader(); r.onload = function () { ok(r.result); }; r.onerror = no; r["readAs" + how](file); }); }
  function prepare(f) {
    if (/^image\//.test(f.type)) return new Promise(function (ok, no) {
      var im = new Image();
      im.onload = function () { var k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = im.width * k; c.height = im.height * k; var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(im.src); ok({ name: f.name, type: "image/jpeg", data: c.toDataURL("image/jpeg", .82).split(",")[1] }); };
      im.onerror = function () { no(new Error("That picture could not be opened. Try JPG or PNG.")); };
      im.src = URL.createObjectURL(f);
    });
    if (f.type === "application/pdf" || /\.pdf$/i.test(f.name)) {
      if (f.size > 2.5 * 1048576) return Promise.reject(new Error("That PDF is too large. The limit is 2.5 MB."));
      return readAs(f, "DataURL").then(function (u) { return { name: f.name, type: "application/pdf", data: u.split(",")[1] }; });
    }
    if (/^text\//.test(f.type) || /\.(txt|md|csv|json|html?|css|js|ts|py|java|c|cpp|cs|php|sql|xml|yml|yaml|log)$/i.test(f.name)) {
      if (f.size > 300000) return Promise.reject(new Error("That text file is too large. The limit is 300 KB."));
      return readAs(f, "Text").then(function (t) { return { name: f.name, type: "text/plain", text: t.slice(0, 100000) }; });
    }
    return Promise.reject(new Error("I can read pictures, PDF and text or code files. For Word files, save them as PDF first."));
  }
  function showPending() {
    var box = panel.querySelector(".ai-attached"); box.innerHTML = "";
    pending.forEach(function (f, i) { box.appendChild(button(f.name + "  \u00d7", function () { pending.splice(i, 1); showPending(); })); });
  }
  function attach(list) {
    Array.prototype.slice.call(list, 0, 3).forEach(function (f) {
      prepare(f).then(function (p) {
        var total = pending.concat(p).reduce(function (n, x) { return n + (x.data || x.text).length; }, 0);
        if (pending.length >= 3 || total > 3600000) return add("bot", "That is too much to send at once. Attach fewer or smaller files.");
        pending.push(p); showPending();
      }, function (x) { add("bot", x.message); });
    });
  }

  /* ---------- Read aloud (only when the person asks) ---------- */
  function hush() { if (window.speechSynthesis) speechSynthesis.cancel(); if (speaking) speaking.textContent = "Read aloud"; speaking = null; }
  function readAloud(btn, text) {
    var again = speaking === btn; hush(); if (again) return;
    var plain = text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*#`_>]/g, "");
    var parts = plain.match(/[^.!?\n]+[.!?]*/g) || [plain];
    speaking = btn; btn.textContent = "Stop reading";
    parts.forEach(function (p, i) {
      if (!p.trim()) return;
      var u = new SpeechSynthesisUtterance(p); u.rate = 1;
      if (i === parts.length - 1) u.onend = function () { if (speaking === btn) hush(); };
      speechSynthesis.speak(u);
    });
  }
  function add(role, text, html, fresh) {
    var d = document.createElement("div");
    d.className = "ai-msg ai-msg--" + (role === "user" ? "user" : "bot");
    if (html) d.innerHTML = html; else if (role === "user") d.textContent = text;
    else {
      renderReply(d, text, fresh);
      if (window.speechSynthesis) { var s = document.createElement("button"); s.type = "button"; s.className = "ai-say"; s.textContent = "Read aloud"; s.onclick = function () { readAloud(s, text.replace(/```[\s\S]*?```/g, " ")); }; d.appendChild(s); }
    }
    log.appendChild(d);
    if (H.linkify) H.linkify(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function greet() {
    add("bot", "Hi! I'm the website's AI assistant. " + (remote ? "Ask me about Alfred, his services and projects, or any other question." : "I can tell you about Alfred, his services and projects, and how to get in touch."));
  }
  function showChat() {
    hush(); log.innerHTML = ""; history = chat.messages.slice();
    greet(); history.forEach(function (m) { add(m.role === "user" ? "user" : "bot", m.content); });
    panel.classList.remove("show-list");
    panel.querySelector(".ai-suggest").hidden = history.length > 0;
  }
  function newChat() { pending = []; if (panel) showPending(); chat = { id: uid(), title: "New conversation", messages: [] }; showChat(); }
  function showList() {
    hush(); panel.classList.add("show-list");
    var box = panel.querySelector(".ai-list");
    var where = cloud ? "Saved to your account." : db() ? "Cloud saving is not set up yet." : "Saved on this device only. Sign in to keep them in your account.";
    box.innerHTML = '<p class="ai-where">' + where + '</p><button type="button" class="btn btn--sm" data-new>+ New conversation</button>' +
      (chats.length ? chats.map(function (c) { return '<div class="ai-item"><button type="button" data-open="' + e(c.id) + '"><strong>' + e(c.title) + "</strong><small>" + e(String(c.updated_at || "").slice(0, 10)) + '</small></button><button type="button" data-del="' + e(c.id) + '" aria-label="Delete conversation">Delete</button></div>'; }).join("") + '<button type="button" class="btn btn--ghost btn--sm" data-all>Delete all conversations</button>' : "<p>No past conversations yet.</p>");
  }

  function ask(q, audio, clip) {
    q = (q || "").trim().slice(0, 1000);
    if (!q && !audio && pending.length) q = "Please look at what I attached.";
    if ((!q && !audio) || busy) return;
    busy = true; hush();
    if (!chat) chat = { id: uid(), title: "New conversation", messages: [] };
    var mine = chat;
    var sent = pending; pending = []; if (sent.length) { held[mine.id] = sent; showPending(); }
    var names = sent.length ? "\n[Attached: " + sent.map(function (f) { return f.name; }).join(", ") + "]" : "";
    var bubble = add("user", (audio ? "Voice message" : q) + names);
    if (clip) { var pl = document.createElement("audio"); pl.controls = true; pl.src = URL.createObjectURL(clip); bubble.appendChild(pl); }
    var said = { role: "user", content: (audio ? "(voice message)" : q) + names };
    history.push(said);
    panel.querySelector(".ai-suggest").hidden = true;
    var typing = add("bot", "", '<span class="ai-typing" aria-label="Assistant is typing"><i></i><i></i><i></i></span>');
    function done(txt, heard) {
      typing.remove(); busy = false;
      if (heard) { said.content = heard.slice(0, 1000) + names; if (bubble.firstChild) bubble.firstChild.textContent = said.content; }
      mine.messages.push(said, { role: "assistant", content: txt });
      if (mine.title === "New conversation") mine.title = said.content.slice(0, 48);
      saveChat(mine);
      if (chat === mine) { add("bot", txt, null, true); history = mine.messages.slice(); }
    }
    if (remote) {
      loaded.then(function () { return askRemote(audio); }).then(function (r) { done(r.text, r.heard); }, function () {
        var l = q ? localAnswer(q) : "";
        done(l ? l + "\n\n(The AI service did not respond, so this is a built-in answer.)" : "Sorry, the AI service is not responding right now. " + FALLBACK);
      });
    } else {
      setTimeout(function () { done(localAnswer(q) || FALLBACK); }, 350);
    }
  }

  /* ---------- Voice messages ---------- */
  function toWav(blob) {
    var AC = window.AudioContext || window.webkitAudioContext, ctx = new AC();
    return blob.arrayBuffer().then(function (ab) { return ctx.decodeAudioData(ab); }).then(function (buf) {
      ctx.close();
      var rate = 16000, off = new OfflineAudioContext(1, Math.max(1, Math.ceil(Math.min(buf.duration, 60) * rate)), rate), src = off.createBufferSource();
      src.buffer = buf; src.connect(off.destination); src.start();
      return off.startRendering();
    }).then(function (buf) {
      var pcm = buf.getChannelData(0), v = new DataView(new ArrayBuffer(44 + pcm.length * 2));
      function str(o, s) { for (var i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); }
      str(0, "RIFF"); v.setUint32(4, 36 + pcm.length * 2, true); str(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, "data"); v.setUint32(40, pcm.length * 2, true);
      for (var i = 0; i < pcm.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, pcm[i])) * 32767, true);
      var u = new Uint8Array(v.buffer), bin = "";
      for (i = 0; i < u.length; i += 32768) bin += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
      return btoa(bin);
    });
  }
  function toggleMic(btn) {
    if (mic) { mic.stop(); return; }
    if (busy) return;
    if (!navigator.mediaDevices || !window.MediaRecorder) return add("bot", "This browser cannot record audio. Please type your question.");
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var bits = [], r = new MediaRecorder(stream), limit = setTimeout(function () { r.stop(); }, 60000);
      mic = r;
      r.ondataavailable = function (ev) { bits.push(ev.data); };
      r.onstop = function () {
        clearTimeout(limit); stream.getTracks().forEach(function (t) { t.stop(); }); mic = null; btn.classList.remove("is-rec"); btn.setAttribute("aria-label", "Record a voice message"); input.placeholder = "Type your question...";
        if (r.cancelled) return;
        var clip = new Blob(bits, { type: r.mimeType });
        toWav(clip).then(function (b64) { ask("", b64, clip); }, function () { add("bot", "I could not read that recording. Please try again."); });
      };
      r.start(); btn.classList.add("is-rec"); btn.setAttribute("aria-label", "Stop and send"); input.placeholder = "Recording... tap the mic to send";
    }, function () { add("bot", "Please allow microphone access in your browser to send a voice message."); });
  }

  /* ---------- Mount ---------- */
  function mount() {
    if (document.querySelector(".ai-fab")) return;
    fab = document.createElement("button");
    fab.type = "button"; fab.className = "ai-fab";
    fab.setAttribute("aria-haspopup", "dialog"); fab.setAttribute("aria-expanded", "false"); fab.setAttribute("aria-controls", "ai-panel");
    fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/></svg>' + e(cfg.buttonLabel || "Ask AI");
    document.body.appendChild(fab);

    var voice = remote && cfg.provider === "proxy";
    panel = document.createElement("section");
    panel.id = "ai-panel"; panel.className = "ai-panel";
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "AI assistant");
    panel.innerHTML =
      '<div class="ai-head"><div><strong>Ask the AI assistant</strong><small>Alfred Vandi\'s Tech Hub</small></div>' +
      '<button type="button" class="ai-tool" data-hist>History</button><button type="button" class="ai-tool" data-new>New</button>' +
      '<button type="button" class="icon-btn" data-ai-close aria-label="Close assistant"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
      '<div class="ai-list"></div><div class="ai-log" role="log" aria-live="polite"></div><div class="ai-suggest"></div>' +
      (voice ? '<div class="ai-tutor"><button type="button" data-tutor aria-pressed="false">\ud83c\udf93 Teach me</button><label class="sr-only" for="ai-tlang">Tutor language</label><select id="ai-tlang"><option value="english">Simple English</option><option value="krio">Krio</option></select></div>' : "") +
      '<div class="ai-attached"></div><form class="ai-form">' +
      (voice ? '<button type="button" class="ai-mic" data-attach aria-label="Attach a picture or file"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5l-8 8a5 5 0 0 1-7-7l8.500-8.500a3.300 3.300 0 0 1 4.700 4.700l-8.500 8.500a1.700 1.700 0 0 1-2.300-2.300l8-8"/></svg></button><input type="file" data-files multiple hidden accept="image/*,.pdf,.txt,.md,.csv,.json,.html,.css,.js,.ts,.py,.java,.c,.cpp,.cs,.php,.sql,.xml,.yml,.log">' : "") +
      '<label class="sr-only" for="ai-input">Your question</label><input id="ai-input" maxlength="1000" autocomplete="off" placeholder="Type your question...">' +
      (voice ? '<button type="button" class="ai-mic" data-mic aria-label="Record a voice message"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>' : "") +
      '<button class="btn btn--sm" type="submit">Send</button></form>' +
      '<p class="ai-note">AI answers can be wrong. Do not share private information. ' + (remote ? "Messages, files and voice recordings are sent to an AI service. Conversations are saved until you delete them." : "") + "</p>";
    document.body.appendChild(panel);
    log = panel.querySelector(".ai-log"); input = panel.querySelector("#ai-input");

    var chips = ["What services do you offer?", "How do I request a quote?", "Who is Alfred?"];
    if (remote) chips.push("Explain what a database is");
    panel.querySelector(".ai-suggest").innerHTML = chips.map(function (c) { return '<button type="button" class="chip">' + e(c) + "</button>"; }).join("");
    newChat();
    var who = null;
    panel.querySelector("[data-files]") && panel.querySelector("[data-files]").addEventListener("change", function () { attach(this.files); this.value = ""; });
    function refresh() {
      var now = B && B.user() ? B.user().id : "";
      return (loaded = loadChats()).then(function () { if (who !== null && who !== now) newChat(); who = now; if (panel.classList.contains("show-list")) showList(); });
    }
    if (B) { B.ready.then(refresh); B.onAuth(function () { if (who !== (B.user() ? B.user().id : "")) refresh(); }); } else refresh();

    function open() { panel.classList.add("is-open"); fab.setAttribute("aria-expanded", "true"); fab.hidden = true; document.documentElement.classList.add("ai-open"); log.scrollTop = log.scrollHeight; }
    function close() { hush(); if (mic) { mic.cancelled = true; mic.stop(); } panel.classList.remove("is-open"); fab.setAttribute("aria-expanded", "false"); fab.hidden = false; document.documentElement.classList.remove("ai-open"); fab.focus(); }
    fab.addEventListener("click", open);
    panel.addEventListener("click", function (ev) {
      var t = ev.target.closest("button"); if (!t) return;
      if (t.hasAttribute("data-ai-close")) close();
      else if (t.hasAttribute("data-new")) newChat();
      else if (t.hasAttribute("data-hist")) { if (panel.classList.contains("show-list")) panel.classList.remove("show-list"); else loadChats().then(showList); }
      else if (t.dataset.open) { chat = chats.filter(function (c) { return c.id === t.dataset.open; })[0]; showChat(); }
      else if (t.dataset.del) { if (confirm("Delete this conversation?")) removeChats([t.dataset.del]); }
      else if (t.hasAttribute("data-all")) { if (confirm("Delete ALL your conversations? This cannot be undone.")) removeChats(chats.map(function (c) { return c.id; })); }
      else if (t.hasAttribute("data-mic")) toggleMic(t);
      else if (t.hasAttribute("data-attach")) panel.querySelector("[data-files]").click();
      else if (t.classList.contains("chip")) ask(t.textContent);
    });
    panel.addEventListener("keydown", function (ev) { if (ev.key === "Escape") close(); });
    panel.querySelector("form").addEventListener("submit", function (ev) { ev.preventDefault(); if (busy) return; var v = input.value; input.value = ""; ask(v); });
    log.addEventListener("click", function (ev) { var l = ev.target.closest("a"); if (l && window.innerWidth < 700 && !/^https?:/.test(l.getAttribute("href") || "")) close(); });
  }

  H.assistant = { ask: ask, knowledge: knowledge, isRemote: remote };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();



;

/* ===== assets/js/pages.js ===== */
/* ==========================================================================
   pages.js : page-specific rendering. Each function runs only on its page,
   chosen by <body data-page="...">. All content comes from H.api.
   ========================================================================== */
(function () {
  "use strict";
  var H = window.HUB, e = H.esc, R = H.render, api = H.api, site = api.getSite();
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var P = {};

  function safe(fn) {
    try { fn(); } catch (err) {
      var m = $("#main") || document.body;
      var box = document.createElement("div");
      box.className = "container";
      box.innerHTML = R.emptyState("Something went wrong", "This section could not load. Please refresh the page.");
      m.appendChild(box);
      if (window.console) console.error(err);
    }
    if (H.ui) H.ui.reveal();
  }

  /* ---------- Home ---------- */
  P.home = function () {
    var sys = api.getSystems().filter(function (s) { return s.featured; }).slice(0, 3);
    $("#home-systems").innerHTML = sys.length ? sys.map(R.systemCard).join("") : R.emptyState("Systems coming soon", "New systems will appear here as they are built.");
    $("#home-services").innerHTML = api.getServices().map(R.servicePlate).join("");
    var n = site.now;
    $("#now-box").innerHTML =
      "<div><h3>Building</h3>" + R.list(n.building) + "</div><div><h3>Learning</h3>" + R.list(n.learning) + "</div><div><h3>Focus</h3>" + R.list(n.focus) + "</div>";
    $("#now-updated").textContent = "Updated " + n.updated;
    $("#legend").innerHTML = Object.keys(H.STATUS).map(function (k) {
      return "<div>" + R.statusBadge(k) + "<p>" + e(site.statusHelp[k]) + "</p></div>";
    }).join("");
    var proj = api.getProjects().filter(function (p) { return p.featured; }).slice(0, 3);
    $("#home-projects").innerHTML = proj.length ? proj.map(R.projectCard).join("") : "";
    var ps = $("#home-projects").closest("section"); if (ps) ps.hidden = !proj.length;
  };

  /* ---------- Projects: search, filters, sort, view ---------- */
  P.projects = function () {
    var all = api.getProjects();
    var cats = ["All"].concat(all.map(function (p) { return p.category; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort());
    var state = { q: H.param("q"), cat: H.param("cat") || "All", status: H.param("status") || "", sort: H.param("sort") || "featured", view: H.param("view") || "list" };
    var q = $("#q"), statusSel = $("#status"), sortSel = $("#sort"), results = $("#results"), count = $("#count"), catsEl = $("#cats");
    if (!all.length) {
      $(".toolbar").hidden = true;
      results.innerHTML = R.emptyState("New projects are on the way", "Alfred publishes a project here only when it is real and verified, with its true stage shown. Check back soon, or request something of your own.", '<a class="btn btn--sm" href="request.html">Request a service</a>');
      return;
    }

    catsEl.innerHTML = cats.map(function (c) { return '<button type="button" class="chip" data-cat="' + e(c) + '" aria-pressed="false">' + e(c) + "</button>"; }).join("");
    statusSel.innerHTML = '<option value="">All statuses</option>' + Object.keys(H.STATUS).map(function (k) { return '<option value="' + k + '">' + H.STATUS[k].label + "</option>"; }).join("");
    q.value = state.q; statusSel.value = state.status; sortSel.value = state.sort;

    function apply() {
      var term = state.q.trim().toLowerCase();
      var list = all.filter(function (p) {
        if (state.cat !== "All" && p.category !== state.cat) return false;
        if (state.status && p.status !== state.status) return false;
        if (!term) return true;
        return [p.title, p.summary, p.category, (p.technologies || []).join(" "), p.course || ""].join(" ").toLowerCase().indexOf(term) !== -1;
      });
      list.sort(function (a, b) {
        if (state.sort === "newest") return String(b.year).localeCompare(String(a.year));
        if (state.sort === "status") return H.STATUS[b.status].step - H.STATUS[a.status].step;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
      results.className = "proj-list" + (state.view === "grid" ? " proj-list--grid" : "");
      results.innerHTML = list.length ? list.map(R.projectCard).join("") :
        R.emptyState("No projects match", "Try fewer filters or a different word.", '<button class="btn btn--ghost btn--sm" type="button" id="reset">Clear filters</button>');
      count.textContent = list.length + " of " + all.length + " projects";
      catsEl.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.cat === state.cat)); });
      document.querySelectorAll("[data-view]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.view === state.view)); });
      var rs = $("#reset"); if (rs) rs.addEventListener("click", function () { state = { q: "", cat: "All", status: "", sort: "featured", view: state.view }; q.value = ""; statusSel.value = ""; sortSel.value = "featured"; apply(); });
      var sp = new URLSearchParams();
      if (state.q) sp.set("q", state.q); if (state.cat !== "All") sp.set("cat", state.cat); if (state.status) sp.set("status", state.status);
      if (state.sort !== "featured") sp.set("sort", state.sort); if (state.view !== "list") sp.set("view", state.view);
      H.replaceQuery(sp);
      H.ui.reveal();
    }
    q.addEventListener("input", function () { state.q = q.value; apply(); });
    statusSel.addEventListener("change", function () { state.status = statusSel.value; apply(); });
    sortSel.addEventListener("change", function () { state.sort = sortSel.value; apply(); });
    catsEl.addEventListener("click", function (ev) { var b = ev.target.closest("button[data-cat]"); if (b) { state.cat = b.dataset.cat; apply(); } });
    document.querySelectorAll("[data-view]").forEach(function (b) { b.addEventListener("click", function () { state.view = b.dataset.view; apply(); }); });
    apply();
  };

  /* ---------- Shared detail renderer for projects and systems ---------- */
  function detailBlocks(rec) {
    var out = "";
    function block(title, html) { if (html) out += '<section class="detail-block"><h2>' + title + "</h2>" + html + "</section>"; }
    if (rec.overview) block("Overview", "<p>" + e(rec.overview) + "</p>");
    block("The problem", rec.problem ? "<p>" + e(rec.problem) + "</p>" : "");
    block("The solution", rec.solution ? "<p>" + e(rec.solution) + "</p>" : "");
    block("Key functionality", R.list(rec.features, "feature-list"));
    block("Screenshots", R.gallery(rec.screenshots));
    block("Development challenges", R.list(rec.challenges, "feature-list"));
    block("Lessons learned", R.list(rec.lessons, "feature-list"));
    return out;
  }
  function linkButtons(rec) {
    var b = "";
    if (rec.demoUrl) b += '<a class="btn" href="' + e(rec.demoUrl) + '" target="_blank" rel="noopener">Live demo</a>';
    if (rec.codeUrl) b += '<a class="btn btn--ghost" href="' + e(rec.codeUrl) + '" target="_blank" rel="noopener">Source code</a>';
    return b;
  }

  P.project = function () {
    var p = api.getProject(H.param("id"));
    var root = $("#detail");
    if (!p) { root.innerHTML = '<div class="container section">' + R.emptyState("Project not found", "This project does not exist or was removed.", '<a class="btn btn--sm" href="projects.html">All projects</a>') + "</div>"; return; }
    R.setMeta(p.title + " | Alfred Vandi", p.summary, p.cover);
    var links = linkButtons(p);
    root.innerHTML =
      '<section class="detail-hero"><div class="container"><p class="breadcrumb"><a href="projects.html">Projects</a> / ' + e(p.title) + "</p>" +
      '<p class="proj-row__meta">' + R.statusBadge(p.status) + "<span>" + e(p.category) + "</span>" + (p.year ? "<span>" + e(p.year) + "</span>" : "") + (p.course ? "<span>" + e(p.course) + "</span>" : "") + R.sampleFlag(p) + "</p>" +
      "<h1>" + e(p.title) + '</h1><p class="lead" style="max-width:62ch">' + e(p.summary) + "</p>" + (links ? '<div class="btn-row">' + links + "</div>" : "") + "</div></section>" +
      '<div class="container"><div class="detail-cover">' + R.img(p.cover, "Cover image for " + p.title, 1600, 900, true) + "</div>" +
      '<div class="detail-cols"><div>' + detailBlocks(p) + '</div><aside class="detail-aside">' +
      '<div class="aside-box"><h3>Technologies</h3>' + R.chips(p.technologies) + "</div>" +
      '<div class="aside-box"><h3>Status</h3><p>' + R.statusBadge(p.status) + '</p><p class="muted" style="font-size:.9rem">' + e(site.statusHelp[p.status] || "") + "</p></div>" +
      '<div class="aside-box"><h3>Interested?</h3><p style="font-size:.9rem">Ask about this project or request something similar.</p><div class="btn-row"><a class="btn btn--sm" href="contact.html?topic=Project%20inquiry&ref=' + encodeURIComponent(p.title) + '">Ask about it</a><a class="btn btn--ghost btn--sm" href="request.html">Request a service</a></div></div>' +
      "</aside></div></div>";
    H.ui.wireGalleries(root, function () { return p.screenshots; });
  };

  /* ---------- Systems landing ---------- */
  P.systems = function () {
    var all = api.getSystems();
    var grid = $("#sys-grid"), cur = "all";
    var bar = $("#stage-filter");
    if (!all.length) { bar.hidden = true; grid.innerHTML = R.emptyState("The first systems are being built", "Each system will appear here with its problem, features and honest development stage once it is ready to show.", '<a class="btn btn--sm" href="request.html?service=software">Request a system</a>'); }
    bar.innerHTML = '<button type="button" class="chip" data-s="all" aria-pressed="true">All</button>' + Object.keys(H.STATUS).map(function (k) { return '<button type="button" class="chip" data-s="' + k + '" aria-pressed="false">' + H.STATUS[k].label + "</button>"; }).join("");
    function paint() {
      var list = all.filter(function (s) { return cur === "all" || s.stage === cur; });
      grid.innerHTML = list.length ? list.map(R.systemCard).join("") : R.emptyState("Nothing at this stage yet", "Check another stage or come back soon.");
      bar.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.s === cur)); });
      H.ui.reveal();
    }
    bar.addEventListener("click", function (ev) { var b = ev.target.closest("button"); if (b) { cur = b.dataset.s; paint(); } });
    $("#legend").innerHTML = Object.keys(H.STATUS).map(function (k) { return "<div>" + R.statusBadge(k) + "<p>" + e(site.statusHelp[k]) + "</p></div>"; }).join("");
    paint();
  };

  P.system = function () {
    var s = api.getSystem(H.param("id"));
    var root = $("#detail");
    if (!s) { root.innerHTML = '<div class="container section">' + R.emptyState("System not found", "This system does not exist or was removed.", '<a class="btn btn--sm" href="systems.html">All systems</a>') + "</div>"; return; }
    R.setMeta(s.name + " | Alfred's Systems", s.tagline + " " + s.summary, s.cover);
    var links = linkButtons(s);
    var road = (s.roadmap || []).length ? '<ul class="roadmap">' + s.roadmap.map(function (r) { return '<li class="' + (r.done ? "done" : "") + '">' + e(r.label) + "</li>"; }).join("") + "</ul>" : "";
    var body = "";
    function block(t, h) { if (h) body += '<section class="detail-block"><h2>' + t + "</h2>" + h + "</section>"; }
    block("The problem", s.problem ? "<p>" + e(s.problem) + "</p>" : "");
    block("Who it is for", s.audience ? "<p>" + e(s.audience) + "</p>" : "");
    block("The solution", s.solution ? "<p>" + e(s.solution) + "</p>" : "");
    block("Feature overview", R.list(s.features, "feature-list"));
    block("Screenshots", R.gallery(s.screenshots));
    block("Roadmap", road);
    block("Development challenges", R.list(s.challenges, "feature-list"));
    block("Lessons learned", R.list(s.lessons, "feature-list"));
    root.innerHTML =
      '<section class="detail-hero" style="--sys:' + e(s.color) + '"><div class="container"><p class="breadcrumb"><a href="systems.html">Alfred\'s Systems</a> / ' + e(s.name) + "</p>" +
      '<div class="sys-card__id" style="margin-bottom:1rem"><span class="sys-mono" style="--sys:' + e(s.color) + '">' + e(s.monogram) + "</span>" + R.statusBadge(s.stage) + R.sampleFlag(s) + "</div>" +
      "<h1>" + e(s.name) + '</h1><p class="lead" style="max-width:62ch">' + e(s.tagline) + "</p>" + (links ? '<div class="btn-row">' + links + "</div>" : "") + "</div></section>" +
      '<div class="container"><div class="detail-cover">' + R.img(s.cover, "Preview of " + s.name, 1600, 900, true) + "</div>" +
      '<div class="detail-cols"><div><section class="detail-block"><h2>Product description</h2><p>' + e(s.summary) + "</p></section>" + body + '</div><aside class="detail-aside">' +
      '<div class="aside-box"><h3>Development stage</h3>' + R.stageBar(s.stage) + '<p style="margin-top:.8rem">' + R.statusBadge(s.stage) + '</p><p class="muted" style="font-size:.9rem">' + e(site.statusHelp[s.stage] || "") + "</p></div>" +
      '<div class="aside-box"><h3>Technologies</h3>' + R.chips(s.technologies) + "</div>" +
      '<div class="aside-box"><h3>Interested?</h3><p style="font-size:.9rem">Ask about this system, or request a custom one.</p><div class="btn-row"><a class="btn btn--sm" href="contact.html?topic=Project%20inquiry&ref=' + encodeURIComponent(s.name) + '">Ask about it</a><a class="btn btn--ghost btn--sm" href="request.html?service=software">Request software</a></div></div>' +
      "</aside></div></div>";
    H.ui.wireGalleries(root, function () { return s.screenshots; });
  };

  /* ---------- Services ---------- */
  P.services = function () {
    var list = api.getServices();
    $("#svc-grid").innerHTML = list.map(R.servicePlate).join("");
    $("#svc-details").innerHTML = list.map(function (s) {
      return '<article class="svc-detail" id="' + e(s.id) + '"><h3>' + e(s.title) + "</h3><p>" + e(s.description) + "</p>" +
        '<div class="svc-detail__cols"><div><h4>What it includes</h4>' + R.list(s.includes) + "</div><div><h4>Deliverables</h4>" + R.list(s.deliverables) + "</div><div><h4>Ideal for</h4>" + R.list(s.customers) + "</div></div>" +
        '<a class="btn" href="request.html?service=' + e(s.id) + '">Request a quote: ' + e(s.title) + "</a></article>";
    }).join("");
    H.scrollAt();
    if (!H.bundle && location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 50); }
  };

  /* ---------- Creative Corner ---------- */
  function youtubeId(url) {
    var m = String(url || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    return m ? m[1] : "";
  }
  function videoBlock(item) {
    var id = youtubeId(item.videoUrl);
    var poster = item.poster ? R.img(item.poster, "Poster for " + item.title, 1600, 900) : "";
    if (id) return '<div class="video-frame" data-yt="' + id + '">' + poster + '<button class="play" type="button" aria-label="Play video: ' + e(item.title) + '"><span aria-hidden="true">&#9654;</span></button></div>';
    if (item.videoUrl) return '<a class="video-frame" href="' + e(item.videoUrl) + '" target="_blank" rel="noopener" aria-label="Watch: ' + e(item.title) + '">' + poster + '<span class="play" style="position:absolute;inset:0;display:grid;place-items:center"><span style="width:72px;height:72px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;font-size:1.6rem;padding-left:5px">&#9654;</span></span></a>';
    return '<div class="video-frame">' + poster + "</div>";
  }
  P.creative = function () {
    var c = api.getCreative(), f = c.featured;
    var fsec = $("#featured").closest("section");
    if (!f) {
      $("#featured").innerHTML = (c.items.length || c.designWork.length) ? "" : R.emptyState("New creative work is on the way", "Spoken word, messages, writing and design will be published here soon.");
      if (c.items.length || c.designWork.length) fsec.hidden = true;
    } else $("#featured").innerHTML =
      "<div>" + videoBlock(f) + '</div><div><p class="kicker">Featured' + e(f.sample && site.showSampleBadges ? "" : "") + "</p><h2>" + e(f.title) + "</h2>" + R.sampleFlag(f) + "<p class=\"lead\">" + e(f.blurb) + "</p>" +
      (f.transcript ? '<details><summary>Read the transcript</summary><p class="writing-text">' + e(f.transcript) + "</p></details>" : "") + "</div>";
    var cur = "all", bar = $("#type-filter"), grid = $("#items");
    bar.innerHTML = '<button class="chip" type="button" data-t="all" aria-pressed="true">All</button>' + Object.keys(c.types).map(function (k) { return '<button class="chip" type="button" data-t="' + k + '" aria-pressed="false">' + e(c.types[k]) + "</button>"; }).join("");
    function card(i) {
      var inner = '<span class="type">' + e(c.types[i.type] || i.type) + "</span>" + R.sampleFlag(i);
      if (i.type === "quote") return '<figure class="q-card reveal">' + inner + "<blockquote>&ldquo;" + e(i.text) + "&rdquo;</blockquote><span class=\"muted mono\" style=\"font-size:.75rem\">Alfred Vandi</span></figure>";
      if (i.type === "writing" || i.type === "reflection") return '<article class="q-card reveal">' + inner + "<h3>" + e(i.title) + "</h3><details><summary>Read</summary><p class=\"writing-text\">" + e(i.text) + "</p></details></article>";
      return '<article class="q-card reveal">' + inner + "<h3>" + e(i.title) + "</h3>" + (i.videoUrl ? videoBlock(i) : "") + "<p>" + e(i.text) + "</p></article>";
    }
    function paint() {
      var list = c.items.filter(function (i) { return cur === "all" || i.type === cur; });
      grid.innerHTML = list.length ? list.map(card).join("") : R.emptyState("Nothing here yet", "New pieces are added regularly.");
      bar.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.t === cur)); });
      H.ui.reveal();
    }
    bar.addEventListener("click", function (ev) { var b = ev.target.closest("button"); if (b) { cur = b.dataset.t; paint(); } });
    if (!H._ytBound) H._ytBound = true, document.addEventListener("click", function (ev) {
      var b = ev.target.closest(".video-frame[data-yt] .play");
      if (!b) return;
      var fr = b.parentElement;
      fr.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + fr.dataset.yt + '?autoplay=1" title="Video player" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    });
    paint();
    var lib = bar.closest("section"); if (lib) lib.hidden = !c.items.length;
    var shots = c.designWork.map(function (d) { return { src: d.image, alt: d.alt, caption: d.title + " (" + d.kind + ")" }; });
    var dsec = $("#design"); if (dsec) dsec.hidden = !shots.length;
    $("#design-gallery").innerHTML = shots.length ? R.gallery(shots, true) : "";
    H.ui.wireGalleries($("#design"), function () { return shots; });
    H.scrollAt();
  };

  /* ---------- Hub ---------- */
  P.hub = function () {
    var h = site.hub;
    $("#hub-mission").textContent = h.mission;
    var v = $("#hub-vision"); v.textContent = h.vision.text; if (h.vision.todo && site.showTodoMarkers) v.classList.add("todo");
    $("#hub-values").innerHTML = h.values.map(function (x) { return '<div class="value reveal"><h3>' + e(x.title) + "</h3><p>" + e(x.text) + "</p></div>"; }).join("");
    $("#hub-approach").innerHTML = h.approach.map(function (x) { return "<li><strong>" + e(x.title) + "</strong>" + e(x.text) + "</li>"; }).join("");
    $("#hub-services").innerHTML = api.getServices().map(function (s) { return '<li><a href="services.html?at=' + e(s.id) + '">' + e(s.title) + "</a><span class=\"muted\"> &mdash; " + e(s.short) + "</span></li>"; }).join("");
    var f = api.getSystems().filter(function (s) { return s.featured; }).slice(0, 3);
    $("#hub-featured").innerHTML = f.map(R.systemCard).join("");
  };

  /* ---------- About ---------- */
  P.about = function () {
    var a = site.about;
    $("#about-edu").textContent = a.programme + ", " + a.level + ", " + a.institution;
    $("#about-ids").innerHTML = a.identities.map(function (i) { return '<li class="chip">' + e(i) + "</li>"; }).join("");
    $("#about-story").innerHTML = a.story.map(function (p) { return '<p class="' + R.todoClass(p).trim() + '">' + e(p.text) + "</p>"; }).join("");
    $("#about-tech").innerHTML = R.list(a.interests.technical, "feature-list");
    $("#about-creative").innerHTML = R.list(a.interests.creative, "feature-list");
    $("#about-philosophy").textContent = a.philosophy;
    $("#about-mission").textContent = a.mission;
    var amb = $("#about-ambitions"); amb.textContent = a.ambitions.text; if (a.ambitions.todo && site.showTodoMarkers) amb.classList.add("todo");
    if (a.credentials && a.credentials.length) {
      $("#credentials").hidden = false;
      $("#credentials-list").innerHTML = a.credentials.map(function (c) { return "<li><strong>" + e(c.title) + "</strong>, " + e(c.issuer) + ", " + e(c.year) + (c.url ? ' <a href="' + e(c.url) + '" target="_blank" rel="noopener">Verify</a>' : "") + "</li>"; }).join("");
    }
    var n = site.now;
    $("#now-box").innerHTML = "<div><h3>Building</h3>" + R.list(n.building) + "</div><div><h3>Learning</h3>" + R.list(n.learning) + "</div><div><h3>Focus</h3>" + R.list(n.focus) + "</div>";
    $("#now-updated").textContent = "Updated " + n.updated;
  };

  /* ---------- Contact ---------- */
  P.contact = function () {
    var form = $("#contact-form"), st = $("#form-status");
    var topic = H.param("topic"), ref = H.param("ref");
    if (topic) { var sel = form.querySelector("[name=topic]"); Array.prototype.forEach.call(sel.options, function (o) { if (o.value === topic) sel.value = topic; }); }
    if (ref) form.querySelector("[name=message]").value = "I would like to ask about: " + ref + "\n\n";
    $("#direct").innerHTML =
      '<li><a href="mailto:' + e(site.email) + '"><span class="soc-label">' + H.socialTile("mail") + e(site.email) + "</span><small>Email</small></a></li>" +
      '<li><a href="' + e(site.whatsappLink) + '" target="_blank" rel="noopener"><span class="soc-label">' + H.socialTile("whatsapp") + e(site.whatsappDisplay) + "</span><small>WhatsApp</small></a></li>" +
      site.socials.map(function (s) { return '<li><a href="' + e(s.url) + '" target="_blank" rel="noopener noreferrer"><span class="soc-label">' + H.socialTile(s.id) + e(s.label) + "</span><small>Open</small></a></li>"; }).join("");
    H.auth.gate(form, [], "send a message");
    H.forms.restoreDraft(form, "contact"); H.forms.watchDraft(form, "contact");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      H.forms.clearStatus(st);
      if (!H.forms.validate(form)) return;
      var bot = H.forms.botCheck(form);
      if (bot === "bot") { H.forms.status(st, "ok", "Message sent", "<p>Thank you.</p>"); return; }
      if (bot === "fast") { H.forms.status(st, "err", "Please wait a moment", "<p>That was very quick. Please check your message and send again.</p>"); return; }
      var acct = H.backend.user();
      if (!acct) { H.auth.open("up", { reason: "Create an account to send a message." }); return; }
      var data = Object.assign(H.forms.collect(form), { "Account email": acct.email }), btn = form.querySelector("[type=submit]");
      var subject = "[" + data.Topic + "] Message from " + data.Name;
      btn.disabled = true; btn.textContent = "Sending...";
      H.forms.send(data, subject).then(function (r) {
        btn.disabled = false; btn.textContent = "Send message";
        if (r.ok) { H.backend.addEnquiry("contact", subject, data).catch(function () {}); H.forms.clearDraft("contact"); form.reset(); var em = form.querySelector("[name=email]"); if (em) em.value = acct.email; H.forms.status(st, "ok", "Message sent", "<p>Thank you. Alfred will reply by email, usually within a few days.</p>"); }
        else H.forms.status(st, "err", "Message not sent", H.forms.fallbackHtml(subject));
      });
    });
  };

  /** Run the renderer for one page (the single-file router calls this on every navigation). */
  H.pages = P;
  H.runPage = function (name) { if (P[name]) safe(P[name]); };
  if (!H.bundle) H.ready.then(function () { H.runPage(document.body.getAttribute("data-page")); });
})();


;

/* ===== assets/js/request.js ===== */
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


;

/* ===== assets/js/admin.js ===== */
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

  var DKEY = "hub-admin-draft";
  function readDraft() { try { return JSON.parse(localStorage.getItem(DKEY)); } catch (x) { return null; } }
  function dropDraft() { try { localStorage.removeItem(DKEY); } catch (x) { /* ignore */ } }

  function openEditor(rowId, draft) {
    var K = KINDS[tab];
    var row = rowId ? rows.filter(function (r) { return r.id === rowId; })[0] : { kind: tab, slug: "", data: {}, published: false };
    var d = JSON.parse(JSON.stringify(row.data || {}));
    var imgs = {}, gals = {};
    K.fields.forEach(function (f) { if (f.t === "image") imgs[f.k] = d[f.k] || ""; if (f.t === "gallery") gals[f.k] = (d[f.k] || []).slice(); });
    editing = row;
    if (draft) { Object.assign(imgs, draft.imgs); Object.assign(gals, draft.gals); }
    function keep() {
      var form = $("#adm-form"); if (!form) return;
      var data = { tab: tab, rowId: rowId, imgs: imgs, gals: gals, vals: {} };
      form.querySelectorAll("input[id],textarea[id],select[id]").forEach(function (el) { data.vals[el.id] = el.type === "checkbox" ? el.checked : el.value; });
      try { localStorage.setItem(DKEY, JSON.stringify(data)); }
      catch (x) { data.imgs = {}; data.gals = {}; try { localStorage.setItem(DKEY, JSON.stringify(data)); } catch (y) { /* storage full */ } }
    }
    function leave() { if (readDraft() && !confirm("Discard what you typed here?")) return; dropDraft(); renderList(); }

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
        var rm = box.querySelector("[data-rm]"); if (rm) rm.addEventListener("click", function () { imgs[k] = ""; paintImgs(); keep(); });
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
            .then(function () { paintImgs(); keep(); toast("Uploaded."); }, function (x) { toast(x.message, 1); });
        });
        box.querySelectorAll("[data-cap]").forEach(function (inp) { inp.addEventListener("input", function () { gals[k][+inp.dataset.cap].caption = inp.value; gals[k][+inp.dataset.cap].alt = inp.value; }); });
        box.querySelectorAll("[data-rmg]").forEach(function (b) { b.addEventListener("click", function () { gals[k].splice(+b.dataset.rmg, 1); paintImgs(); keep(); }); });
      });
    }
    function pick(file, k) {
      if (!file) return;
      toast("Uploading...");
      B.uploadImage(file, tab).then(function (u) { imgs[k] = u; paintImgs(); keep(); toast("Uploaded."); }, function (x) { toast(x.message, 1); });
    }
    paintImgs();
    var form = $("#adm-form");
    if (draft) Object.keys(draft.vals).forEach(function (id) { var el = document.getElementById(id); if (!el) return; if (el.type === "checkbox") el.checked = draft.vals[id]; else el.value = draft.vals[id]; });
    form.addEventListener("input", keep); form.addEventListener("change", keep);
    /* paste a copied screenshot straight into the form */
    form.addEventListener("paste", function (ev) {
      var files = Array.prototype.filter.call((ev.clipboardData || {}).files || [], function (f) { return /^image\//.test(f.type); });
      var k = Object.keys(gals)[0] || Object.keys(imgs)[0];
      if (!files.length || !k) return;
      ev.preventDefault(); toast("Uploading pasted image...");
      Promise.all(files.map(function (f) { return B.uploadImage(f, tab); })).then(function (urls) {
        if (gals[k]) urls.forEach(function (u) { gals[k].push({ src: u, alt: "", caption: "" }); }); else imgs[k] = urls[0];
        paintImgs(); keep(); toast("Image added.");
      }, function (x) { toast(x.message, 1); });
    });

    var slugEl = $("#f-slug"), titleKey = "f-" + K.title;
    if (!rowId) $("#" + titleKey).addEventListener("input", function () { if (!slugEl.dataset.touched) slugEl.value = B.slugify(this.value); });
    slugEl.addEventListener("input", function () { slugEl.dataset.touched = "1"; });
    $("#adm-back").addEventListener("click", leave);
    $("#adm-cancel").addEventListener("click", leave);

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
      B.saveContent(row).then(load).then(function () { dropDraft(); renderList(); toast(row.published ? "Saved and published." : "Saved as a draft."); }, function (x) { btn.disabled = false; btn.textContent = "Save"; err.textContent = x.message; });
    });
  }

  /* ---------------- start ---------------- */
  function start() {
    root = $("#admin-root"); if (!root) return;
    var who = B.user();
    if (who && who.admin && $("#adm-form", root)) return; /* editor open: leave the typing alone */
    if (!renderGate()) return;
    shell("<p>Loading...</p>");
    load().then(function () {
      var dr = readDraft();
      if (dr && KINDS[dr.tab] && (!dr.rowId || rows.some(function (r) { return r.id === dr.rowId; }))) {
        tab = dr.tab; openEditor(dr.rowId, dr); toast("Your unfinished work was restored.");
      } else renderList();
    }, function (x) { shell('<p class="error">' + e(x.message) + "</p>"); });
  }

  H.pages = H.pages || {};
  H.pages.admin = start;
  if (!H.onceAdmin) {
    H.onceAdmin = true;
    B.onAuth(function () { if (document.body.getAttribute("data-page") === "admin") start(); });
  }
  if (!H.bundle) H.ready.then(function () { if (document.body.getAttribute("data-page") === "admin") start(); });
})();


;

/* mp4-muxer by Vanilagy, MIT licence */
var Mp4Muxer=(()=>{var we=Object.defineProperty,at=Object.getOwnPropertyDescriptor,nt=Object.getOwnPropertyNames,ot=Object.prototype.hasOwnProperty,ht=(e,t)=>{for(var s in t)we(e,s,{get:t[s],enumerable:!0})},lt=(e,t,s,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of nt(t))!ot.call(e,a)&&a!==s&&we(e,a,{get:()=>t[a],enumerable:!(r=at(t,a))||r.enumerable});return e},ft=e=>lt(we({},"__esModule",{value:!0}),e),ve=(e,t,s)=>{if(!t.has(e))throw TypeError("Cannot "+s)},i=(e,t,s)=>(ve(e,t,"read from private field"),s?s.call(e):t.get(e)),d=(e,t,s)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,s)},C=(e,t,s,r)=>(ve(e,t,"write to private field"),r?r.call(e,s):t.set(e,s),s),ut=(e,t,s,r)=>({set _(a){C(e,t,a,s)},get _(){return i(e,t,r)}}),m=(e,t,s)=>(ve(e,t,"access private method"),s),Re={};ht(Re,{ArrayBufferTarget:()=>qe,FileSystemWritableFileStreamTarget:()=>Xe,Muxer:()=>vi,StreamTarget:()=>Te});var p=new Uint8Array(8),z=new DataView(p.buffer),y=e=>[(e%256+256)%256],c=e=>(z.setUint16(0,e,!1),[p[0],p[1]]),dt=e=>(z.setInt16(0,e,!1),[p[0],p[1]]),Pe=e=>(z.setUint32(0,e,!1),[p[1],p[2],p[3]]),n=e=>(z.setUint32(0,e,!1),[p[0],p[1],p[2],p[3]]),mt=e=>(z.setInt32(0,e,!1),[p[0],p[1],p[2],p[3]]),x=e=>(z.setUint32(0,Math.floor(e/2**32),!1),z.setUint32(4,e,!1),[p[0],p[1],p[2],p[3],p[4],p[5],p[6],p[7]]),ge=e=>(z.setInt16(0,2**8*e,!1),[p[0],p[1]]),A=e=>(z.setInt32(0,2**16*e,!1),[p[0],p[1],p[2],p[3]]),ye=e=>(z.setInt32(0,2**30*e,!1),[p[0],p[1],p[2],p[3]]),E=(e,t=!1)=>{let s=Array(e.length).fill(null).map((r,a)=>e.charCodeAt(a));return t&&s.push(0),s},se=e=>e&&e[e.length-1],Ce=e=>{let t;for(let s of e)(!t||s.presentationTimestamp>t.presentationTimestamp)&&(t=s);return t},O=(e,t,s=!0)=>{let r=e*t;return s?Math.round(r):r},Le=e=>{let t=e*(Math.PI/180),s=Math.cos(t),r=Math.sin(t);return[s,r,0,-r,s,0,0,0,1]},Ve=Le(0),je=e=>[A(e[0]),A(e[1]),ye(e[2]),A(e[3]),A(e[4]),ye(e[5]),A(e[6]),A(e[7]),ye(e[8])],X=e=>!e||typeof e!="object"?e:Array.isArray(e)?e.map(X):Object.fromEntries(Object.entries(e).map(([t,s])=>[t,X(s)])),V=e=>e>=0&&e<2**32,v=(e,t,s)=>({type:e,contents:t&&new Uint8Array(t.flat(10)),children:s}),w=(e,t,s,r,a)=>v(e,[y(t),Pe(s),r??[]],a),pt=e=>{let t=512;return e.fragmented?v("ftyp",[E("iso5"),n(t),E("iso5"),E("iso6"),E("mp41")]):v("ftyp",[E("isom"),n(t),E("isom"),e.holdsAvc?E("avc1"):[],E("mp41")])},Se=e=>({type:"mdat",largeSize:e}),ct=e=>({type:"free",size:e}),re=(e,t,s=!1)=>v("moov",null,[wt(t,e),...e.map(r=>vt(r,t)),s?Gt(e):null]),wt=(e,t)=>{let s=O(Math.max(0,...t.filter(l=>l.samples.length>0).map(l=>{const u=Ce(l.samples);return u.presentationTimestamp+u.duration})),Ae),r=Math.max(...t.map(l=>l.id))+1,a=!V(e)||!V(s),o=a?x:n;return w("mvhd",+a,0,[o(e),o(e),n(Ae),o(s),A(1),ge(1),Array(10).fill(0),je(Ve),Array(24).fill(0),n(r)])},vt=(e,t)=>v("trak",null,[gt(e,t),yt(e,t)]),gt=(e,t)=>{let s=Ce(e.samples),r=O(s?s.presentationTimestamp+s.duration:0,Ae),a=!V(t)||!V(r),o=a?x:n,l;return e.info.type==="video"?l=typeof e.info.rotation=="number"?Le(e.info.rotation):e.info.rotation:l=Ve,w("tkhd",+a,3,[o(t),o(t),n(e.id),n(0),o(r),Array(8).fill(0),c(0),c(0),ge(e.info.type==="audio"?1:0),c(0),je(l),A(e.info.type==="video"?e.info.width:0),A(e.info.type==="video"?e.info.height:0)])},yt=(e,t)=>v("mdia",null,[Ct(e,t),St(e.info.type==="video"?"vide":"soun"),Tt(e)]),Ct=(e,t)=>{let s=Ce(e.samples),r=O(s?s.presentationTimestamp+s.duration:0,e.timescale),a=!V(t)||!V(r),o=a?x:n;return w("mdhd",+a,0,[o(t),o(t),n(e.timescale),o(r),c(21956),c(0)])},St=e=>w("hdlr",0,0,[E("mhlr"),E(e),n(0),n(0),n(0),E("mp4-muxer-hdlr",!0)]),Tt=e=>v("minf",null,[e.info.type==="video"?bt():_t(),kt(),At(e)]),bt=()=>w("vmhd",0,1,[c(0),c(0),c(0),c(0)]),_t=()=>w("smhd",0,0,[c(0),c(0)]),kt=()=>v("dinf",null,[Et()]),Et=()=>w("dref",0,0,[n(1)],[zt()]),zt=()=>w("url ",0,1),At=e=>{const t=e.compositionTimeOffsetTable.length>1||e.compositionTimeOffsetTable.some(s=>s.sampleCompositionTimeOffset!==0);return v("stbl",null,[Ot(e),Vt(e),jt(e),$t(e),Ht(e),qt(e),t?Xt(e):null])},Ot=e=>w("stsd",0,0,[n(1)],[e.info.type==="video"?Mt(ri[e.info.codec],e):Rt(ni[e.info.codec],e)]),Mt=(e,t)=>v(e,[Array(6).fill(0),c(1),c(0),c(0),Array(12).fill(0),c(t.info.width),c(t.info.height),n(4718592),n(4718592),n(0),c(1),Array(32).fill(0),c(24),dt(65535)],[ai[t.info.codec](t),t.info.decoderConfig.colorSpace?Ut(t):null]),Bt={bt709:1,bt470bg:5,smpte170m:6},It={bt709:1,smpte170m:6,"iec61966-2-1":13},Dt={rgb:0,bt709:1,bt470bg:5,smpte170m:6},Ut=e=>v("colr",[E("nclx"),c(Bt[e.info.decoderConfig.colorSpace.primaries]),c(It[e.info.decoderConfig.colorSpace.transfer]),c(Dt[e.info.decoderConfig.colorSpace.matrix]),y((e.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),xt=e=>e.info.decoderConfig&&v("avcC",[...new Uint8Array(e.info.decoderConfig.description)]),Wt=e=>e.info.decoderConfig&&v("hvcC",[...new Uint8Array(e.info.decoderConfig.description)]),Ft=e=>{if(!e.info.decoderConfig)return null;let t=e.info.decoderConfig;if(!t.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let s=t.codec.split("."),r=Number(s[1]),a=Number(s[2]),u=(Number(s[3])<<4)+(0<<1)+Number(t.colorSpace.fullRange);return w("vpcC",1,0,[y(r),y(a),y(u),y(2),y(2),y(2),c(0)])},Nt=()=>{let s=(1<<7)+1;return v("av1C",[s,0,0,0])},Rt=(e,t)=>v(e,[Array(6).fill(0),c(1),c(0),c(0),n(0),c(t.info.numberOfChannels),c(16),c(0),c(0),A(t.info.sampleRate)],[oi[t.info.codec](t)]),Pt=e=>{let t=new Uint8Array(e.info.decoderConfig.description);return w("esds",0,0,[n(58753152),y(32+t.byteLength),c(1),y(0),n(75530368),y(18+t.byteLength),y(64),y(21),Pe(0),n(130071),n(130071),n(92307584),y(t.byteLength),...t,n(109084800),y(1),y(2)])},Lt=e=>{let t=3840,s=0;const r=e.info.decoderConfig?.description;if(r){if(r.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");const a=ArrayBuffer.isView(r)?new DataView(r.buffer,r.byteOffset,r.byteLength):new DataView(r);t=a.getUint16(10,!0),s=a.getInt16(14,!0)}return v("dOps",[y(0),y(e.info.numberOfChannels),c(t),n(e.info.sampleRate),ge(s),y(0)])},Vt=e=>w("stts",0,0,[n(e.timeToSampleTable.length),e.timeToSampleTable.map(t=>[n(t.sampleCount),n(t.sampleDelta)])]),jt=e=>{if(e.samples.every(s=>s.type==="key"))return null;let t=[...e.samples.entries()].filter(([,s])=>s.type==="key");return w("stss",0,0,[n(t.length),t.map(([s])=>n(s+1))])},$t=e=>w("stsc",0,0,[n(e.compactlyCodedChunkTable.length),e.compactlyCodedChunkTable.map(t=>[n(t.firstChunk),n(t.samplesPerChunk),n(1)])]),Ht=e=>w("stsz",0,0,[n(0),n(e.samples.length),e.samples.map(t=>n(t.size))]),qt=e=>e.finalizedChunks.length>0&&se(e.finalizedChunks).offset>=2**32?w("co64",0,0,[n(e.finalizedChunks.length),e.finalizedChunks.map(t=>x(t.offset))]):w("stco",0,0,[n(e.finalizedChunks.length),e.finalizedChunks.map(t=>n(t.offset))]),Xt=e=>w("ctts",0,0,[n(e.compositionTimeOffsetTable.length),e.compositionTimeOffsetTable.map(t=>[n(t.sampleCount),n(t.sampleCompositionTimeOffset)])]),Gt=e=>v("mvex",null,e.map(Zt)),Zt=e=>w("trex",0,0,[n(e.id),n(1),n(0),n(0),n(0)]),$e=(e,t)=>v("moof",null,[Kt(e),...t.map(Qt)]),Kt=e=>w("mfhd",0,0,[n(e)]),He=e=>{let t=0,s=0,r=0,a=0,o=e.type==="delta";return s|=+o,o?t|=1:t|=2,t<<24|s<<16|r<<8|a},Qt=e=>v("traf",null,[Jt(e),Yt(e),ei(e)]),Jt=e=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let s=e.currentChunk.samples[1]??e.currentChunk.samples[0],r={duration:s.timescaleUnitsToNextSample,size:s.size,flags:He(s)};return w("tfhd",0,t,[n(e.id),n(r.duration),n(r.size),n(r.flags)])},Yt=e=>w("tfdt",1,0,[x(O(e.currentChunk.startTimestamp,e.timescale))]),ei=e=>{let t=e.currentChunk.samples.map(D=>D.timescaleUnitsToNextSample),s=e.currentChunk.samples.map(D=>D.size),r=e.currentChunk.samples.map(He),a=e.currentChunk.samples.map(D=>O(D.presentationTimestamp-D.decodeTimestamp,e.timescale)),o=new Set(t),l=new Set(s),u=new Set(r),g=new Set(a),b=u.size===2&&r[0]!==r[1],U=o.size>1,ie=l.size>1,st=!b&&u.size>1,rt=g.size>1||[...g].some(D=>D!==0),L=0;return L|=1,L|=4*+b,L|=256*+U,L|=512*+ie,L|=1024*+st,L|=2048*+rt,w("trun",1,L,[n(e.currentChunk.samples.length),n(e.currentChunk.offset-e.currentChunk.moofOffset||0),b?n(r[0]):[],e.currentChunk.samples.map((D,ce)=>[U?n(t[ce]):[],ie?n(s[ce]):[],st?n(r[ce]):[],rt?mt(a[ce]):[]])])},ti=e=>v("mfra",null,[...e.map(ii),si()]),ii=(e,t)=>w("tfra",1,0,[n(e.id),n(63),n(e.finalizedChunks.length),e.finalizedChunks.map(r=>[x(O(r.startTimestamp,e.timescale)),x(r.moofOffset),n(t+1),n(1),n(1)])]),si=()=>w("mfro",0,0,[n(0)]),ri={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},ai={avc:xt,hevc:Wt,vp9:Ft,av1:Nt},ni={aac:"mp4a",opus:"Opus"},oi={aac:Pt,opus:Lt},hi=Symbol("isTarget"),ae=class{},qe=class extends ae{constructor(){super(...arguments),this.buffer=null}},Te=class extends ae{constructor(e){if(super(),this.options=e,typeof e!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(e.onData){if(typeof e.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(e.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(e.chunked!==void 0&&typeof e.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},Xe=class extends ae{constructor(e,t){if(super(),this.stream=e,this.options=t,!(e instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(t!==void 0&&typeof t!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(t&&t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},W,j,Ge=class{constructor(){this.pos=0,d(this,W,new Uint8Array(8)),d(this,j,new DataView(i(this,W).buffer)),this.offsets=new WeakMap}seek(e){this.pos=e}writeU32(e){i(this,j).setUint32(0,e,!1),this.write(i(this,W).subarray(0,4))}writeU64(e){i(this,j).setUint32(0,Math.floor(e/2**32),!1),i(this,j).setUint32(4,e,!1),this.write(i(this,W).subarray(0,8))}writeAscii(e){for(let t=0;t<e.length;t++)i(this,j).setUint8(t%8,e.charCodeAt(t)),t%8===7&&this.write(i(this,W));e.length%8!==0&&this.write(i(this,W).subarray(0,e.length%8))}writeBox(e){if(this.offsets.set(e,this.pos),e.contents&&!e.children)this.writeBoxHeader(e,e.size??e.contents.byteLength+8),this.write(e.contents);else{let t=this.pos;if(this.writeBoxHeader(e,0),e.contents&&this.write(e.contents),e.children)for(let a of e.children)a&&this.writeBox(a);let s=this.pos,r=e.size??s-t;this.seek(t),this.writeBoxHeader(e,r),this.seek(s)}}writeBoxHeader(e,t){this.writeU32(e.largeSize?1:t),this.writeAscii(e.type),e.largeSize&&this.writeU64(t)}measureBoxHeader(e){return 8+(e.largeSize?8:0)}patchBox(e){let t=this.pos;this.seek(this.offsets.get(e)),this.writeBox(e),this.seek(t)}measureBox(e){if(e.contents&&!e.children)return this.measureBoxHeader(e)+e.contents.byteLength;{let t=this.measureBoxHeader(e);if(e.contents&&(t+=e.contents.byteLength),e.children)for(let s of e.children)s&&(t+=this.measureBox(s));return t}}};W=new WeakMap,j=new WeakMap;var ne,F,G,Z,oe,be,li=class extends Ge{constructor(e){super(),d(this,oe),d(this,ne,void 0),d(this,F,new ArrayBuffer(2**16)),d(this,G,new Uint8Array(i(this,F))),d(this,Z,0),C(this,ne,e)}write(e){m(this,oe,be).call(this,this.pos+e.byteLength),i(this,G).set(e,this.pos),this.pos+=e.byteLength,C(this,Z,Math.max(i(this,Z),this.pos))}finalize(){m(this,oe,be).call(this,this.pos),i(this,ne).buffer=i(this,F).slice(0,Math.max(i(this,Z),this.pos))}};ne=new WeakMap,F=new WeakMap,G=new WeakMap,Z=new WeakMap,oe=new WeakSet,be=function(e){let t=i(this,F).byteLength;for(;t<e;)t*=2;if(t===i(this,F).byteLength)return;let s=new ArrayBuffer(t),r=new Uint8Array(s);r.set(i(this,G),0),C(this,F,s),C(this,G,r)};var fi=2**24,ui=2,K,N,Q,B,_,he,_e,ke,Ze,Ee,Ke,J,le,ze=class extends Ge{constructor(e){super(),d(this,he),d(this,ke),d(this,Ee),d(this,J),d(this,K,void 0),d(this,N,[]),d(this,Q,void 0),d(this,B,void 0),d(this,_,[]),C(this,K,e),C(this,Q,e.options?.chunked??!1),C(this,B,e.options?.chunkSize??fi)}write(e){i(this,N).push({data:e.slice(),start:this.pos}),this.pos+=e.byteLength}flush(){if(i(this,N).length===0)return;let e=[],t=[...i(this,N)].sort((s,r)=>s.start-r.start);e.push({start:t[0].start,size:t[0].data.byteLength});for(let s=1;s<t.length;s++){let r=e[e.length-1],a=t[s];a.start<=r.start+r.size?r.size=Math.max(r.size,a.start+a.data.byteLength-r.start):e.push({start:a.start,size:a.data.byteLength})}for(let s of e){s.data=new Uint8Array(s.size);for(let r of i(this,N))s.start<=r.start&&r.start<s.start+s.size&&s.data.set(r.data,r.start-s.start);i(this,Q)?(m(this,he,_e).call(this,s.data,s.start),m(this,J,le).call(this)):i(this,K).options.onData?.(s.data,s.start)}i(this,N).length=0}finalize(){i(this,Q)&&m(this,J,le).call(this,!0)}};K=new WeakMap,N=new WeakMap,Q=new WeakMap,B=new WeakMap,_=new WeakMap,he=new WeakSet,_e=function(e,t){let s=i(this,_).findIndex(u=>u.start<=t&&t<u.start+i(this,B));s===-1&&(s=m(this,Ee,Ke).call(this,t));let r=i(this,_)[s],a=t-r.start,o=e.subarray(0,Math.min(i(this,B)-a,e.byteLength));r.data.set(o,a);let l={start:a,end:a+o.byteLength};if(m(this,ke,Ze).call(this,r,l),r.written[0].start===0&&r.written[0].end===i(this,B)&&(r.shouldFlush=!0),i(this,_).length>ui){for(let u=0;u<i(this,_).length-1;u++)i(this,_)[u].shouldFlush=!0;m(this,J,le).call(this)}o.byteLength<e.byteLength&&m(this,he,_e).call(this,e.subarray(o.byteLength),t+o.byteLength)},ke=new WeakSet,Ze=function(e,t){let s=0,r=e.written.length-1,a=-1;for(;s<=r;){let o=Math.floor(s+(r-s+1)/2);e.written[o].start<=t.start?(s=o+1,a=o):r=o-1}for(e.written.splice(a+1,0,t),(a===-1||e.written[a].end<t.start)&&a++;a<e.written.length-1&&e.written[a].end>=e.written[a+1].start;)e.written[a].end=Math.max(e.written[a].end,e.written[a+1].end),e.written.splice(a+1,1)},Ee=new WeakSet,Ke=function(e){let s={start:Math.floor(e/i(this,B))*i(this,B),data:new Uint8Array(i(this,B)),written:[],shouldFlush:!1};return i(this,_).push(s),i(this,_).sort((r,a)=>r.start-a.start),i(this,_).indexOf(s)},J=new WeakSet,le=function(e=!1){for(let t=0;t<i(this,_).length;t++){let s=i(this,_)[t];if(!(!s.shouldFlush&&!e)){for(let r of s.written)i(this,K).options.onData?.(s.data.subarray(r.start,r.end),s.start+r.start);i(this,_).splice(t--,1)}}};var di=class extends ze{constructor(e){super(new Te({onData:(t,s)=>e.stream.write({type:"write",data:t,position:s}),chunked:!0,chunkSize:e.options?.chunkSize}))}},Ae=1e3,mi=["avc","hevc","vp9","av1"],pi=["aac","opus"],ci=2082844800,wi=["strict","offset","cross-track-offset"],h,f,fe,k,T,S,$,H,Oe,R,P,Y,Me,Qe,Be,Je,Ie,Ye,De,et,Ue,tt,ue,xe,M,I,We,it,ee,de,me,Fe,q,te,pe,Ne,vi=class{constructor(e){if(d(this,Me),d(this,Be),d(this,Ie),d(this,De),d(this,Ue),d(this,ue),d(this,M),d(this,We),d(this,ee),d(this,me),d(this,q),d(this,pe),d(this,h,void 0),d(this,f,void 0),d(this,fe,void 0),d(this,k,void 0),d(this,T,null),d(this,S,null),d(this,$,Math.floor(Date.now()/1e3)+ci),d(this,H,[]),d(this,Oe,1),d(this,R,[]),d(this,P,[]),d(this,Y,!1),m(this,Me,Qe).call(this,e),e.video=X(e.video),e.audio=X(e.audio),e.fastStart=X(e.fastStart),this.target=e.target,C(this,h,{firstTimestampBehavior:"strict",...e}),e.target instanceof qe)C(this,f,new li(e.target));else if(e.target instanceof Te)C(this,f,new ze(e.target));else if(e.target instanceof Xe)C(this,f,new di(e.target));else throw new Error(`Invalid target: ${e.target}`);m(this,De,et).call(this),m(this,Be,Je).call(this)}addVideoChunk(e,t,s,r){if(!(e instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(t&&typeof t!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(s!==void 0&&(!Number.isFinite(s)||s<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let a=new Uint8Array(e.byteLength);e.copyTo(a),this.addVideoChunkRaw(a,e.type,s??e.timestamp,e.duration,t,r)}addVideoChunkRaw(e,t,s,r,a,o){if(!(e instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(s)||s<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(r)||r<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(a&&typeof a!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(o!==void 0&&!Number.isFinite(o))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(m(this,pe,Ne).call(this),!i(this,h).video)throw new Error("No video track declared.");if(typeof i(this,h).fastStart=="object"&&i(this,T).samples.length===i(this,h).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${i(this,h).fastStart.expectedVideoChunks}).`);let l=m(this,ue,xe).call(this,i(this,T),e,t,s,r,a,o);if(i(this,h).fastStart==="fragmented"&&i(this,S)){for(;i(this,P).length>0&&i(this,P)[0].decodeTimestamp<=l.decodeTimestamp;){let u=i(this,P).shift();m(this,M,I).call(this,i(this,S),u)}l.decodeTimestamp<=i(this,S).lastDecodeTimestamp?m(this,M,I).call(this,i(this,T),l):i(this,R).push(l)}else m(this,M,I).call(this,i(this,T),l)}addAudioChunk(e,t,s){if(!(e instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(t&&typeof t!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(s!==void 0&&(!Number.isFinite(s)||s<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let r=new Uint8Array(e.byteLength);e.copyTo(r),this.addAudioChunkRaw(r,e.type,s??e.timestamp,e.duration,t)}addAudioChunkRaw(e,t,s,r,a){if(!(e instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(s)||s<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(r)||r<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(a&&typeof a!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(m(this,pe,Ne).call(this),!i(this,h).audio)throw new Error("No audio track declared.");if(typeof i(this,h).fastStart=="object"&&i(this,S).samples.length===i(this,h).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${i(this,h).fastStart.expectedAudioChunks}).`);let o=m(this,ue,xe).call(this,i(this,S),e,t,s,r,a);if(i(this,h).fastStart==="fragmented"&&i(this,T)){for(;i(this,R).length>0&&i(this,R)[0].decodeTimestamp<=o.decodeTimestamp;){let l=i(this,R).shift();m(this,M,I).call(this,i(this,T),l)}o.decodeTimestamp<=i(this,T).lastDecodeTimestamp?m(this,M,I).call(this,i(this,S),o):i(this,P).push(o)}else m(this,M,I).call(this,i(this,S),o)}finalize(){if(i(this,Y))throw new Error("Cannot finalize a muxer more than once.");if(i(this,h).fastStart==="fragmented"){for(let t of i(this,R))m(this,M,I).call(this,i(this,T),t);for(let t of i(this,P))m(this,M,I).call(this,i(this,S),t);m(this,me,Fe).call(this,!1)}else i(this,T)&&m(this,ee,de).call(this,i(this,T)),i(this,S)&&m(this,ee,de).call(this,i(this,S));let e=[i(this,T),i(this,S)].filter(Boolean);if(i(this,h).fastStart==="in-memory"){let t;for(let r=0;r<2;r++){let a=re(e,i(this,$)),o=i(this,f).measureBox(a);t=i(this,f).measureBox(i(this,k));let l=i(this,f).pos+o+t;for(let u of i(this,H)){u.offset=l;for(let{data:g}of u.samples)l+=g.byteLength,t+=g.byteLength}if(l<2**32)break;t>=2**32&&(i(this,k).largeSize=!0)}let s=re(e,i(this,$));i(this,f).writeBox(s),i(this,k).size=t,i(this,f).writeBox(i(this,k));for(let r of i(this,H))for(let a of r.samples)i(this,f).write(a.data),a.data=null}else if(i(this,h).fastStart==="fragmented"){let t=i(this,f).pos,s=ti(e);i(this,f).writeBox(s);let r=i(this,f).pos-t;i(this,f).seek(i(this,f).pos-4),i(this,f).writeU32(r)}else{let t=i(this,f).offsets.get(i(this,k)),s=i(this,f).pos-t;i(this,k).size=s,i(this,k).largeSize=s>=2**32,i(this,f).patchBox(i(this,k));let r=re(e,i(this,$));if(typeof i(this,h).fastStart=="object"){i(this,f).seek(i(this,fe)),i(this,f).writeBox(r);let a=t-i(this,f).pos;i(this,f).writeBox(ct(a))}else i(this,f).writeBox(r)}m(this,q,te).call(this),i(this,f).finalize(),C(this,Y,!0)}};return h=new WeakMap,f=new WeakMap,fe=new WeakMap,k=new WeakMap,T=new WeakMap,S=new WeakMap,$=new WeakMap,H=new WeakMap,Oe=new WeakMap,R=new WeakMap,P=new WeakMap,Y=new WeakMap,Me=new WeakSet,Qe=function(e){if(typeof e!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(e.target instanceof ae))throw new TypeError("The target must be provided and an instance of Target.");if(e.video){if(!mi.includes(e.video.codec))throw new TypeError(`Unsupported video codec: ${e.video.codec}`);if(!Number.isInteger(e.video.width)||e.video.width<=0)throw new TypeError(`Invalid video width: ${e.video.width}. Must be a positive integer.`);if(!Number.isInteger(e.video.height)||e.video.height<=0)throw new TypeError(`Invalid video height: ${e.video.height}. Must be a positive integer.`);const t=e.video.rotation;if(typeof t=="number"&&![0,90,180,270].includes(t))throw new TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(s=>typeof s!="number")))throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);if(e.video.frameRate!==void 0&&(!Number.isInteger(e.video.frameRate)||e.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${e.video.frameRate}. Must be a positive integer.`)}if(e.audio){if(!pi.includes(e.audio.codec))throw new TypeError(`Unsupported audio codec: ${e.audio.codec}`);if(!Number.isInteger(e.audio.numberOfChannels)||e.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${e.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(e.audio.sampleRate)||e.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${e.audio.sampleRate}. Must be a positive integer.`)}if(e.firstTimestampBehavior&&!wi.includes(e.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${e.firstTimestampBehavior}`);if(typeof e.fastStart=="object"){if(e.video){if(e.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(e.fastStart.expectedVideoChunks)||e.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(e.audio){if(e.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(e.fastStart.expectedAudioChunks)||e.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(e.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(e.minFragmentDuration!==void 0&&(!Number.isFinite(e.minFragmentDuration)||e.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")},Be=new WeakSet,Je=function(){if(i(this,f).writeBox(pt({holdsAvc:i(this,h).video?.codec==="avc",fragmented:i(this,h).fastStart==="fragmented"})),C(this,fe,i(this,f).pos),i(this,h).fastStart==="in-memory")C(this,k,Se(!1));else if(i(this,h).fastStart!=="fragmented"){if(typeof i(this,h).fastStart=="object"){let e=m(this,Ie,Ye).call(this);i(this,f).seek(i(this,f).pos+e)}C(this,k,Se(!0)),i(this,f).writeBox(i(this,k))}m(this,q,te).call(this)},Ie=new WeakSet,Ye=function(){if(typeof i(this,h).fastStart!="object")return;let e=0,t=[i(this,h).fastStart.expectedVideoChunks,i(this,h).fastStart.expectedAudioChunks];for(let s of t)s&&(e+=8*Math.ceil(.6666666666666666*s),e+=4*s,e+=12*Math.ceil(.6666666666666666*s),e+=4*s,e+=8*s);return e+=4096,e},De=new WeakSet,et=function(){if(i(this,h).video&&C(this,T,{id:1,info:{type:"video",codec:i(this,h).video.codec,width:i(this,h).video.width,height:i(this,h).video.height,rotation:i(this,h).video.rotation??0,decoderConfig:null},timescale:i(this,h).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),i(this,h).audio&&(C(this,S,{id:i(this,h).video?2:1,info:{type:"audio",codec:i(this,h).audio.codec,numberOfChannels:i(this,h).audio.numberOfChannels,sampleRate:i(this,h).audio.sampleRate,decoderConfig:null},timescale:i(this,h).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),i(this,h).audio.codec==="aac")){let e=m(this,Ue,tt).call(this,2,i(this,h).audio.sampleRate,i(this,h).audio.numberOfChannels);i(this,S).info.decoderConfig={codec:i(this,h).audio.codec,description:e,numberOfChannels:i(this,h).audio.numberOfChannels,sampleRate:i(this,h).audio.sampleRate}}},Ue=new WeakSet,tt=function(e,t,s){let a=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),o=s,l="";l+=e.toString(2).padStart(5,"0"),l+=a.toString(2).padStart(4,"0"),a===15&&(l+=t.toString(2).padStart(24,"0")),l+=o.toString(2).padStart(4,"0");let u=Math.ceil(l.length/8)*8;l=l.padEnd(u,"0");let g=new Uint8Array(l.length/8);for(let b=0;b<l.length;b+=8)g[b/8]=parseInt(l.slice(b,b+8),2);return g},ue=new WeakSet,xe=function(e,t,s,r,a,o,l){let u=r/1e6,g=(r-(l??0))/1e6,b=a/1e6,U=m(this,We,it).call(this,u,g,e);return u=U.presentationTimestamp,g=U.decodeTimestamp,o?.decoderConfig&&(e.info.decoderConfig===null?e.info.decoderConfig=o.decoderConfig:Object.assign(e.info.decoderConfig,o.decoderConfig)),{presentationTimestamp:u,decodeTimestamp:g,duration:b,data:t,size:t.byteLength,type:s,timescaleUnitsToNextSample:O(b,e.timescale)}},M=new WeakSet,I=function(e,t){i(this,h).fastStart!=="fragmented"&&e.samples.push(t);const s=O(t.presentationTimestamp-t.decodeTimestamp,e.timescale);if(e.lastTimescaleUnits!==null){let a=O(t.decodeTimestamp,e.timescale,!1),o=Math.round(a-e.lastTimescaleUnits);if(e.lastTimescaleUnits+=o,e.lastSample.timescaleUnitsToNextSample=o,i(this,h).fastStart!=="fragmented"){let l=se(e.timeToSampleTable);l.sampleCount===1?(l.sampleDelta=o,l.sampleCount++):l.sampleDelta===o?l.sampleCount++:(l.sampleCount--,e.timeToSampleTable.push({sampleCount:2,sampleDelta:o}));const u=se(e.compositionTimeOffsetTable);u.sampleCompositionTimeOffset===s?u.sampleCount++:e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:s})}}else e.lastTimescaleUnits=0,i(this,h).fastStart!=="fragmented"&&(e.timeToSampleTable.push({sampleCount:1,sampleDelta:O(t.duration,e.timescale)}),e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:s}));e.lastSample=t;let r=!1;if(!e.currentChunk)r=!0;else{let a=t.presentationTimestamp-e.currentChunk.startTimestamp;if(i(this,h).fastStart==="fragmented"){let o=i(this,T)??i(this,S);const l=i(this,h).minFragmentDuration??1;e===o&&t.type==="key"&&a>=l&&(r=!0,m(this,me,Fe).call(this))}else r=a>=.5}r&&(e.currentChunk&&m(this,ee,de).call(this,e),e.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),e.currentChunk.samples.push(t)},We=new WeakSet,it=function(e,t,s){const r=i(this,h).firstTimestampBehavior==="strict",a=s.lastDecodeTimestamp===-1;if(r&&a&&t!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(i(this,h).firstTimestampBehavior==="offset"||i(this,h).firstTimestampBehavior==="cross-track-offset"){s.firstDecodeTimestamp===void 0&&(s.firstDecodeTimestamp=t);let l;i(this,h).firstTimestampBehavior==="offset"?l=s.firstDecodeTimestamp:l=Math.min(i(this,T)?.firstDecodeTimestamp??1/0,i(this,S)?.firstDecodeTimestamp??1/0),t-=l,e-=l}if(t<s.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${s.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return s.lastDecodeTimestamp=t,{presentationTimestamp:e,decodeTimestamp:t}},ee=new WeakSet,de=function(e){if(i(this,h).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(e.currentChunk){if(e.finalizedChunks.push(e.currentChunk),i(this,H).push(e.currentChunk),(e.compactlyCodedChunkTable.length===0||se(e.compactlyCodedChunkTable).samplesPerChunk!==e.currentChunk.samples.length)&&e.compactlyCodedChunkTable.push({firstChunk:e.finalizedChunks.length,samplesPerChunk:e.currentChunk.samples.length}),i(this,h).fastStart==="in-memory"){e.currentChunk.offset=0;return}e.currentChunk.offset=i(this,f).pos;for(let t of e.currentChunk.samples)i(this,f).write(t.data),t.data=null;m(this,q,te).call(this)}},me=new WeakSet,Fe=function(e=!0){if(i(this,h).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let t=[i(this,T),i(this,S)].filter(u=>u&&u.currentChunk);if(t.length===0)return;let s=ut(this,Oe)._++;if(s===1){let u=re(t,i(this,$),!0);i(this,f).writeBox(u)}let r=i(this,f).pos,a=$e(s,t);i(this,f).writeBox(a);{let u=Se(!1),g=0;for(let U of t)for(let ie of U.currentChunk.samples)g+=ie.size;let b=i(this,f).measureBox(u)+g;b>=4294967296&&(u.largeSize=!0,b=i(this,f).measureBox(u)+g),u.size=b,i(this,f).writeBox(u)}for(let u of t){u.currentChunk.offset=i(this,f).pos,u.currentChunk.moofOffset=r;for(let g of u.currentChunk.samples)i(this,f).write(g.data),g.data=null}let o=i(this,f).pos;i(this,f).seek(i(this,f).offsets.get(a));let l=$e(s,t);i(this,f).writeBox(l),i(this,f).seek(o);for(let u of t)u.finalizedChunks.push(u.currentChunk),i(this,H).push(u.currentChunk),u.currentChunk=null;e&&m(this,q,te).call(this)},q=new WeakSet,te=function(){i(this,f)instanceof ze&&i(this,f).flush()},pe=new WeakSet,Ne=function(){if(i(this,Y))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")},ft(Re)})();typeof module=="object"&&typeof module.exports=="object"&&Object.assign(module.exports,Mp4Muxer);


;

/* ===== wishes.js : date-aware greeting banner, wish cards, 30s videos and share links ===== */
(function () {
  "use strict";
  var H = window.HUB, KEY = "hub-wish";
  var T = { /* colours, icons, headline, default message */
    "Christmas": ["#a3122f","#07291f","🎄❄️🎁⭐🔔","Merry Christmas","May your home be filled with joy, peace and love this Christmas."],
    "New Year": ["#1b2a6b","#05071a","🎆✨🥂🎉⭐","Happy New Year","May the new year bring you health, progress and happiness."],
    "Valentine's Day": ["#b0124a","#2a0416","❤️🌹💌💞✨","Happy Valentine's Day","You make life sweeter. Sending you all my love."],
    "Independence Day": ["#12803a","#00357a","🇸🇱🎉⭐🕊️✨","Happy Independence Day","Celebrating Sierra Leone. May our nation grow in unity, freedom and justice."],
    "Easter": ["#6a4fb3","#1f1240","🌷🐣✝️🌸✨","Happy Easter","Wishing you hope, renewal and joy."],
    "Eid": ["#0b6b4f","#04221c","🌙⭐🕌✨🤲","Eid Mubarak","May this Eid bring you peace and many blessings."],
    "Birthday": ["#c2286e","#2b0b4a","🎂🎈🎁🎉✨","Happy Birthday","Wishing you a beautiful day and many more years of joy."],
    "Wedding": ["#9a7b4f","#3b2418","💍💐🕊️💞✨","Happy Married Life","May your love grow stronger with every passing year."],
    "Anniversary": ["#8e1b4a","#24071a","❤️🌹💞🥂✨","Happy Anniversary","Celebrating you both and the love you share."],
    "Graduation": ["#0f5f8c","#06182b","🎓📜🌟🎉✨","Congratulations","Your hard work has paid off. We are proud of you."],
    "New baby": ["#2f86a6","#16324a","👶🍼🧸🎀✨","Welcome, Little One","Congratulations on your new bundle of joy."],
    "Get well": ["#2e8b57","#0c2f22","🌻💐☀️🌿✨","Get Well Soon","Thinking of you and praying for your quick recovery."],
    "Any occasion": ["#b4530a","#2a1203","🌟🎉💫🎊✨","Best Wishes","Sending you love and good wishes today."]
  };

  /* ---------- Calendar (Sierra Leone time, which is UTC all year) ---------- */
  /* Eid follows the moon: these are EXPECTED dates. Correct them here if the announced day differs. */
  var EID_FITR = ["2027-03-10", "2028-02-27", "2029-02-15", "2030-02-05"];
  var EID_ADHA = ["2027-05-16", "2028-05-05", "2029-04-24", "2030-04-13"];
  var DAY = 86400000;
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      n = h + l - 7 * m + 114;
    return Date.UTC(y, Math.floor(n / 31) - 1, n % 31 + 1);
  }
  function upcoming(now) {
    var d = new Date(now), today = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()), y = d.getUTCFullYear(), list = [];
    [y, y + 1].forEach(function (yr) {
      list.push([Date.UTC(yr, 0, 1), "New Year", "New Year's Day"], [Date.UTC(yr, 1, 14), "Valentine's Day", "Valentine's Day"],
        [easter(yr), "Easter", "Easter Sunday"], [Date.UTC(yr, 3, 27), "Independence Day", "Sierra Leone's Independence Day"],
        [Date.UTC(yr, 11, 25), "Christmas", "Christmas"]);
    });
    EID_FITR.forEach(function (s) { list.push([Date.parse(s), "Eid", "Eid al-Fitr", true]); });
    EID_ADHA.forEach(function (s) { list.push([Date.parse(s), "Eid", "Eid al-Adha", true]); });
    var next = list.filter(function (x) { return x[0] >= today; }).sort(function (p, q) { return p[0] - q[0]; })[0];
    return { key: next[1], name: next[2], lunar: !!next[3], days: Math.round((next[0] - today) / DAY), date: new Date(next[0]) };
  }
  function season() { return upcoming(Date.now()).key; }
  function banner() {
    var h = document.querySelector(".wish-hero"); if (!h) return;
    var n = upcoming(Date.now()), t = T[n.key], icons = Array.from(t[2].replace(/\uFE0F/g, ""));
    var date = n.date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    var when = n.days === 0 ? "Today is " + n.name : n.days === 1 ? n.name + " is tomorrow" : n.name + " is in " + n.days + " days";
    h.querySelector("[data-greet]").textContent = n.days === 0 ? t[3] + "!" : when;
    h.querySelector("[data-sub]").textContent = date + (n.lunar ? " (expected, subject to the moon sighting)" : "") + ". Add a photo or video and send your wish to someone you love.";
    var key = n.key + n.days;
    if (h.dataset.k === key) return;
    h.dataset.k = key; h.style.background = "radial-gradient(circle at 50% 0," + t[0] + "," + t[1] + ")";
    var spots = [[6,12],[86,10],[14,68],[80,66],[3,40],[93,42],[26,6],[68,4]];
    h.querySelector(".wish-orn").innerHTML = spots.map(function (p, i) { return '<i style="left:' + p[0] + '%;top:' + p[1] + '%;font-size:' + (1.6 + i % 3 * .7) + 'rem;animation-delay:-' + i * 1.3 + 's">' + icons[i % icons.length] + "</i>"; }).join("");
  }
  setInterval(banner, 30000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) banner(); });

  /* ---------- State ---------- */
  var photo = null, video = null, videoFile = null, videoURL = "", photoData = "", raf = 0, busy = false;
  var playing = null, lastVideo = null, lastVideoURL = "", links = {};
  function el(id) { return document.getElementById(id); }
  function val(id) { return el(id) ? el(id).value.trim() : ""; }
  function data() { return { occ: val("w-occ") || "Any occasion", to: val("w-to"), msg: val("w-msg"), from: val("w-from") }; }
  function words(d) { var t = T[d.occ]; return t[3] + (d.to ? ", " + d.to : "") + "! " + (d.msg || t[4]) + (d.from ? " From " + d.from : ""); }
  function note(m) { if (el("w-note")) el("w-note").textContent = m; }
  function mw(m) { return m.videoWidth || m.width; }
  function mh(m) { return m.videoHeight || m.height; }

  /* ---------- Drawing (all coordinates on a 1080 x 1350 card) ---------- */
  var SERIF = "Fraunces, Georgia, serif";
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function fade(s, a, b) { return Math.min(ease((s - a) / 1.2), ease((b - s) / 1.2)); }
  function lines(c, text, max) {
    var out = [], line = "";
    String(text).split(/\s+/).forEach(function (w) { if (line && c.measureText(line + " " + w).width > max) { out.push(line); line = w; } else line = line ? line + " " + w : w; });
    out.push(line); return out;
  }
  function put(c, str, y, font, colour, alpha, max) { c.globalAlpha = alpha; c.font = font; c.fillStyle = colour; c.fillText(str, 540, y + (1 - Math.min(1, alpha)) * 36, max || 960); }
  function icon(c, ch, x, y, size, rot, alpha) { c.save(); c.globalAlpha = alpha; c.translate(x, y); c.rotate(rot); c.font = size + "px serif"; c.fillStyle = "#fff"; c.fillText(ch, 0, 0); c.restore(); }
  function circle(c, m, x, y, r, zoom) {
    if (!mw(m)) return;
    c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip();
    var k = Math.max(2 * r / mw(m), 2 * r / mh(m)) * zoom;
    c.drawImage(m, x - mw(m) * k / 2, y - mh(m) * k / 2, mw(m) * k, mh(m) * k);
    c.restore(); c.strokeStyle = "#ffd36b"; c.lineWidth = 12; c.beginPath(); c.arc(x, y, r + 6, 0, 7); c.stroke();
  }
  function background(c, t, s) {
    c.globalAlpha = 1; c.textAlign = "center"; c.textBaseline = "middle";
    var g = c.createRadialGradient(540 + Math.sin(s / 4) * 250, 250, 50, 540, 700, 1200); g.addColorStop(0, t[0]); g.addColorStop(1, t[1]);
    c.fillStyle = g; c.fillRect(0, 0, 1080, 1350);
    for (var i = 0; i < 70; i++) { c.globalAlpha = .2 + .6 * Math.abs(Math.sin(s * 1.3 + i)); c.fillStyle = i % 4 ? "#fff" : "#ffd36b"; c.beginPath(); c.arc((i * 137 + Math.sin(s + i) * 30 + 1080) % 1080, (i * 211 + s * (30 + i % 50)) % 1350, 2 + i % 5, 0, 7); c.fill(); }
    c.globalAlpha = 1;
  }
  /* The still card (also the video thumbnail) */
  function card(c, s, d) {
    var t = T[d.occ], icons = Array.from(t[2].replace(/\uFE0F/g, "")), m = video || photo;
    background(c, t, s);
    if (m && mw(m)) circle(c, m, 540, 440, 300, 1);
    else { c.fillStyle = "#ffffff22"; c.beginPath(); c.arc(540, 440, 300, 0, 7); c.fill(); put(c, "Add your photo or video", 440, "40px Inter, sans-serif", "#fff", 1); }
    [[110,110],[970,110],[110,520],[970,520],[120,790],[960,790]].forEach(function (p, i) { icon(c, icons[i % icons.length], p[0], p[1], 78 + 14 * Math.sin(s * 2 + i), Math.sin(s * .8 + i) * .5, 1); });
    put(c, t[3], 835, "600 82px " + SERIF, "#ffd36b", 1, 1000);
    var y = 925;
    if (d.to) { put(c, "Dear " + d.to, y, "600 52px " + SERIF, "#fff", 1, 900); y += 72; }
    c.font = "40px Inter, sans-serif";
    lines(c, d.msg || t[4], 920).slice(0, 5).forEach(function (l) { put(c, l, y, "40px Inter, sans-serif", "#fff", 1); y += 52; });
    if (d.from) put(c, "With love, " + d.from, Math.min(y + 24, 1262), "italic 42px " + SERIF, "#ffd36b", 1, 900);
    put(c, "Made at Alfred Vandi's Tech Hub", 1318, "26px Inter, sans-serif", "#fff", .6);
    c.globalAlpha = 1;
  }
  /* One frame of the 30-second film, s = seconds from the start */
  function frame(c, s, d) {
    var t = T[d.occ], icons = Array.from(t[2].replace(/\uFE0F/g, "")), i, a;
    background(c, t, s);
    if (video) { /* the person's own video stays on screen, words around it */
      put(c, t[3], 105, "600 82px " + SERIF, "#ffd36b", ease(s / 1.5), 1000);
      var bx = 90, by = 190, bw = 900, bh = 800;
      if (mw(video)) {
        var k = Math.min(bw / mw(video), bh / mh(video)), w = mw(video) * k, h = mh(video) * k;
        c.globalAlpha = ease((s - .3) / 1.2); c.drawImage(video, bx + (bw - w) / 2, by + (bh - h) / 2, w, h);
        c.strokeStyle = "#ffd36b"; c.lineWidth = 8; c.strokeRect(bx + (bw - w) / 2, by + (bh - h) / 2, w, h);
      }
      icon(c, icons[0], 80, 105, 90, Math.sin(s * 1.5) * .4, 1); icon(c, icons[4 % icons.length], 1000, 105, 90, Math.cos(s * 1.5) * .4, 1);
      if (d.to) put(c, "Dear " + d.to, 1050, "600 54px " + SERIF, "#fff", ease((s - 2) / 1.5), 960);
      c.font = "38px Inter, sans-serif";
      var all = lines(c, d.msg || t[4], 960), pages = Math.ceil(all.length / 3), page = Math.min(pages - 1, Math.floor(Math.max(0, s - 3) / (27 / pages)));
      all.slice(page * 3, page * 3 + 3).forEach(function (l, n) { put(c, l, 1115 + n * 50, "38px Inter, sans-serif", "#fff", ease((s - 3) / 1.5)); });
      if (d.from) put(c, "With love, " + d.from, 1285, "italic 46px " + SERIF, "#ffd36b", ease((s - 5) / 1.5), 960);
    } else {
      /* Scene 1 (0-7s): icons spiral in, headline */
      a = Math.min(1, ease((7.4 - s) / 1.2));
      if (a > 0) {
        for (i = 0; i < 5; i++) { var q = ease(.35 + s / 2.5 - i * .12), ang = i * 1.256 + s * .45, r = 330 + (1 - q) * 700; icon(c, icons[i % icons.length], 540 + Math.cos(ang) * r, 640 + Math.sin(ang) * r, 130, Math.sin(s + i) * .4, a * q); }
        c.font = "600 96px " + SERIF; var head = lines(c, t[3], 700);
        head.forEach(function (l, n) { put(c, l, 640 - (head.length - 1) * 55 + n * 110, "600 96px " + SERIF, "#ffd36b", a * ease(.4 + (s - n * .3) / 1.5)); });
      }
      /* Scene 2 (6.5-14s): photo and name */
      a = fade(s, 6.5, 14.4);
      if (a > 0) {
        c.globalAlpha = a;
        if (photo) circle(c, photo, 540, 590, 370 * (.85 + .15 * ease((s - 6.5) / 2)), 1 + (s - 6.5) * .018);
        else icon(c, icons[0], 540, 590, 420 + Math.sin(s * 2) * 25, Math.sin(s) * .15, a);
        put(c, d.to ? "Dear " + d.to : "Just for you", 1110, "600 74px " + SERIF, "#fff", a * ease((s - 7.5) / 1.5));
      }
      /* Scene 3 (13.5-22s): message, line by line */
      a = fade(s, 13.5, 22.4);
      if (a > 0) {
        c.font = "52px " + SERIF; var msg = lines(c, d.msg || t[4], 880), lh = 80, top = 675 - (msg.length - 1) * lh / 2;
        msg.forEach(function (l, n) { put(c, l, top + n * lh, "52px " + SERIF, "#fff", a * ease((s - 14 - n * .7) / 1.2)); });
        icon(c, icons[1 % icons.length], 540, 200, 150, Math.sin(s * 1.5) * .25, a);
        icon(c, icons[2 % icons.length], 540, 1180, 130, Math.sin(s) * .3, a);
      }
      /* Scene 4 (21.5-30s): everything together with bursts */
      a = ease((s - 21.5) / 1.2);
      if (a > 0) {
        [[240, 300, 22], [850, 420, 23.2], [540, 180, 24.4], [200, 1050, 25.4], [880, 1000, 26.4]].forEach(function (p, n) {
          var u = (s - p[2]) / 1.6; if (u < 0 || u > 1) return;
          c.globalAlpha = (1 - u) * a; c.fillStyle = ["#ffd36b", "#ff6b81", "#7fd4ff"][n % 3];
          for (var j = 0; j < 36; j++) { var an = j * .1745, rr = 260 * Math.sqrt(u) * (j % 2 ? 1 : .65); c.beginPath(); c.arc(p[0] + Math.cos(an) * rr, p[1] + Math.sin(an) * rr + u * u * 80, 8 * (1 - u) + 2, 0, 7); c.fill(); }
        });
        put(c, t[3], 190, "600 84px " + SERIF, "#ffd36b", a);
        c.globalAlpha = a;
        if (photo) circle(c, photo, 540, 600, 290, 1.02); else icon(c, icons[0], 540, 600, 360, Math.sin(s) * .15, a);
        for (i = 0; i < 4; i++) icon(c, icons[(i + 1) % icons.length], i % 2 ? 940 : 140, i < 2 ? 420 : 800, 110, Math.sin(s * 1.4 + i) * .45, a);
        if (d.to) put(c, d.to, 990, "600 64px " + SERIF, "#fff", a);
        if (d.from) put(c, "With love, " + d.from, 1100, "italic 56px " + SERIF, "#ffd36b", a * ease((s - 23) / 1.5));
        put(c, "Made at Alfred Vandi's Tech Hub", 1300, "28px Inter, sans-serif", "#ffffff", a * .7);
      }
    }
    /* fade out */
    c.globalAlpha = ease((s - 27.2) / 2.7); c.fillStyle = "#000"; c.fillRect(0, 0, 1080, 1350); c.globalAlpha = 1;
  }

  /* ---------- Music: the whole 30 seconds is computed first, so weak phones only play one sound ---------- */
  var G3=196,B3=247,g3=392,a3=440,Bf=466,b3=494,C=523,Cs=554,D=587,E=659,F=698,Fs=740,G=784,A=880,B=988,c5=1047,d5=1175;
  var TUNES = { /* public-domain and original melodies as [frequency, beats] */
    "Christmas": [.27, [[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,.5],[E,4],[F,1],[F,1],[F,1.5],[F,.5],[F,1],[E,1],[E,1],[E,.5],[E,.5],[E,1],[D,1],[D,1],[E,1],[D,2],[G,2]]],
    "New Year": [.42, [[C,1],[F,1.5],[F,.5],[F,1],[A,1],[G,1.5],[F,.5],[G,1],[A,1],[F,1.5],[F,.5],[A,1],[c5,1],[d5,3],[d5,1],[c5,1.5],[A,.5],[A,1],[F,1],[G,1.5],[F,.5],[G,1],[A,1],[F,1.5],[D,.5],[D,1],[C,1],[F,4]]],
    "Birthday": [.4, [[g3,.75],[g3,.25],[a3,1],[g3,1],[C,1],[b3,2],[g3,.75],[g3,.25],[a3,1],[g3,1],[D,1],[C,2],[g3,.75],[g3,.25],[G,1],[E,1],[C,1],[b3,1],[a3,2],[F,.75],[F,.25],[E,1],[C,1],[D,1],[C,2]]],
    "Wedding": [.45, [[C,1],[F,.75],[F,.25],[F,2],[C,1],[G,.75],[E,.25],[F,2],[C,1],[F,.75],[A,.25],[c5,1],[A,.75],[F,.25],[F,1],[E,.75],[F,.25],[G,2]]],
    "Anniversary": [.55, [[Fs,2],[E,2],[D,2],[Cs,2],[b3,2],[a3,2],[b3,2],[Cs,2],[D,1],[Fs,1],[A,1],[G,1],[Fs,1],[D,1],[Fs,1],[E,1],[D,4]]],
    "Valentine's Day": [.55, [[E,2],[G,1],[D,2],[C,.5],[D,.5],[E,2],[G,1],[D,3],[E,2],[G,1],[d5,2],[c5,1],[G,2],[F,.5],[E,.5],[D,3]]],
    "Independence Day": [.36, [[C,1],[E,1],[G,1.5],[G,.5],[A,1],[G,1],[E,2],[F,1],[F,1],[E,1],[C,1],[D,2],[G,2],[c5,1.5],[B,.5],[A,1],[G,1],[A,1],[B,1],[c5,3]]],
    "Graduation": [.42, [[G,2],[Fs,.5],[G,.5],[A,1],[E,2],[D,2],[C,2],[b3,.5],[C,.5],[D,1],[g3,4],[a3,2],[b3,.5],[C,.5],[D,1],[G,3],[D,1],[D,4]]],
    "Eid": [.34, [[D,1],[Fs,.5],[G,.5],[A,2],[Bf,1],[A,1],[G,.5],[Fs,.5],[G,2],[Fs,1],[D,.5],[Fs,.5],[A,1],[G,1],[Fs,1],[D,3]]],
    "Easter": [.38, [[E,1],[E,1],[F,1],[G,1],[G,1],[F,1],[E,1],[D,1],[C,1],[C,1],[D,1],[E,1],[E,1.5],[D,.5],[D,2],[E,1],[E,1],[F,1],[G,1],[G,1],[F,1],[E,1],[D,1],[C,1],[C,1],[D,1],[E,1],[D,1.5],[C,.5],[C,2]]],
    "New baby": [.5, [[E,.5],[E,.5],[G,2],[E,.5],[E,.5],[G,2],[E,.5],[G,.5],[c5,1],[B,1],[A,1],[A,1],[G,1],[D,.5],[E,.5],[F,1],[D,1],[D,.5],[E,.5],[F,2],[D,.5],[F,.5],[B,.5],[A,.5],[G,1],[B,1],[c5,2]]],
    "Get well": [.4, [[C,1],[E,1],[G,1],[c5,2],[B,1],[G,1],[A,2],[F,1],[A,1],[G,2],[E,1],[D,1],[C,3]]],
    "Any occasion": [.3, [[C,.5],[E,.5],[G,.5],[c5,1.5],[A,.5],[G,1.5],[F,.5],[A,.5],[c5,.5],[d5,1.5],[c5,.5],[G,2],[E,.5],[G,.5],[c5,3]]]
  };
  var FILM = 30, RATE = 48000, cache = {};
  function music(occ) {
    if (cache[occ]) return cache[occ];
    var tune = TUNES[occ] || TUNES["Any occasion"], beat = tune[0], out = new Float32Array(RATE * FILM);
    function tone(f, at, len, vol) {
      var i0 = Math.floor(at * RATE), n = Math.min(Math.floor(len * RATE), out.length - i0), w = 2 * Math.PI * f / RATE, k = Math.pow(.004, 1 / (len * RATE)), env = vol;
      for (var i = 0; i < n; i++) { out[i0 + i] += Math.sin(w * i) * env * Math.min(1, i / 480) * Math.min(1, (n - i) / 480); env *= k; }
    }
    for (var t = .1; t < FILM - 1;) {
      tune[1].forEach(function (note_) {
        var len = note_[1] * beat;
        if (t < FILM - .6) { tone(note_[0], t, len + .5, .5); tone(note_[0] * 2, t, len * .7 + .2, .16); tone(note_[0] * 3, t, .25, .07); tone(note_[0] / 2, t, len + .3, .12); }
        t += len;
      });
      t += beat * 2;
    }
    if (occ === "Christmas") for (var s = .1; s < FILM - 2; s += beat) { tone(5200, s, .09, .03); tone(6700, s, .09, .03); tone(8100, s, .09, .02); }
    var peak = 0, i;
    for (i = 0; i < out.length; i++) peak = Math.max(peak, Math.abs(out[i]));
    for (i = 0; i < out.length; i++) out[i] *= .85 / (peak || 1) * Math.min(1, i / RATE) * Math.max(0, Math.min(1, (FILM - .1 - i / RATE) / 4.5));
    cache = {}; cache[occ] = out; return out;
  }
  /* The person's video may carry their voice: keep it loud and lower the music */
  function mix(occ) {
    var tune = music(occ), AC = window.AudioContext || window.webkitAudioContext;
    if (!video || !videoFile || !AC) return Promise.resolve(tune);
    var ctx = new AC();
    return videoFile.arrayBuffer().then(function (ab) { return new Promise(function (ok, no) { ctx.decodeAudioData(ab, ok, no); }); }).then(function (buf) {
      var out = new Float32Array(tune.length), v = buf.getChannelData(0), step = buf.sampleRate / RATE, len = Math.floor(v.length / step);
      for (var i = 0; i < out.length; i++) {
        var voice = len ? v[Math.floor((i % len) * step)] || 0 : 0, end = Math.min(1, (FILM - i / RATE) / 2.5);
        out[i] = Math.max(-1, Math.min(1, voice * end + tune[i] * .16));
      }
      ctx.close(); return out;
    }, function () { ctx.close(); return tune; });
  }

  /* ---------- Preview (play on screen) ---------- */
  function stop(msg) {
    var p = playing; if (!p) return;
    playing = null; cancelAnimationFrame(p.raf);
    try { if (p.src) p.src.stop(); } catch (x) { /* already stopped */ }
    if (p.ctx) p.ctx.close();
    if (video) video.pause();
    var b = document.querySelector('[data-share="play"]'); if (b) b.textContent = "Play preview";
    if (msg !== undefined) note(msg);
    idle();
  }
  function play() {
    if (playing) return stop("Stopped.");
    var cv = el("wish-card"), c = cv.getContext("2d"), d = data(), AC = window.AudioContext || window.webkitAudioContext;
    var p = playing = { ctx: AC ? new AC() : null, raf: 0 };
    if (p.ctx && p.ctx.resume) p.ctx.resume(); /* must happen inside the tap on phones */
    document.querySelector('[data-share="play"]').textContent = "Stop";
    cancelAnimationFrame(raf); note("Getting the music ready...");
    setTimeout(function () {
      mix(d.occ).then(function (pcm) {
        if (playing !== p) return;
        if (p.ctx) { var buf = p.ctx.createBuffer(1, pcm.length, RATE); buf.getChannelData(0).set(pcm); p.src = p.ctx.createBufferSource(); p.src.buffer = buf; p.src.connect(p.ctx.destination); p.src.start(); }
        if (video) { video.loop = true; video.currentTime = 0; video.play().catch(function () { /* picture only */ }); }
        note("Playing. Turn your volume up.");
        var t0 = performance.now();
        (function step() {
          if (playing !== p) return;
          if (!el("wish-card")) return stop();
          var s = (performance.now() - t0) / 1000;
          frame(c, Math.min(s, FILM), d);
          if (s >= FILM) return stop("Preview finished. Tap Create video to get the file.");
          p.raf = requestAnimationFrame(step);
        })();
      });
    }, 30);
  }

  /* ---------- Make the video file ---------- */
  function seek(v, t) {
    return new Promise(function (ok) {
      var done = function () { clearTimeout(limit); v.removeEventListener("seeked", done); ok(); };
      var limit = setTimeout(done, 1500);
      v.addEventListener("seeked", done); v.currentTime = t;
    });
  }
  function pause() { return new Promise(function (ok) { setTimeout(ok, 0); }); }
  function supported(Enc, cfg) { return Enc.isConfigSupported(cfg).then(function (r) { return r.supported ? cfg : null; }, function () { return null; }); }
  function first(Enc, list) { return list.reduce(function (p, cfg) { return p.then(function (found) { return found || supported(Enc, cfg); }); }, Promise.resolve(null)); }
  /* Fast path: build an MP4 frame by frame. Not tied to the screen speed, so it never stutters. */
  function encodeMp4(d, pcm, progress) {
    if (!window.VideoEncoder || !window.AudioEncoder || !window.VideoFrame || !window.Mp4Muxer) return Promise.reject(new Error("no encoder"));
    var W = 720, HGT = 900, FPS = 24, M = window.Mp4Muxer;
    var vids = ["avc1.4d001f", "avc1.42001f", "vp09.00.31.08"].map(function (k) { var o = { codec: k, width: W, height: HGT, bitrate: 1800000, framerate: FPS }; if (k.indexOf("avc") === 0) o.avc = { format: "avc" }; return o; });
    var auds = ["mp4a.40.2", "opus"].map(function (k) { return { codec: k, sampleRate: RATE, numberOfChannels: 1, bitrate: 96000 }; });
    return Promise.all([first(VideoEncoder, vids), first(AudioEncoder, auds)]).then(function (cfg) {
      var vc = cfg[0], ac = cfg[1];
      if (!vc || !ac) throw new Error("no codec");
      var muxer = new M.Muxer({ target: new M.ArrayBufferTarget(), fastStart: "in-memory", firstTimestampBehavior: "offset",
        video: { codec: vc.codec.indexOf("avc") === 0 ? "avc" : "vp9", width: W, height: HGT, frameRate: FPS },
        audio: { codec: ac.codec === "opus" ? "opus" : "aac", numberOfChannels: 1, sampleRate: RATE } });
      var fail = null;
      var ve = new VideoEncoder({ output: function (chunk, meta) { muxer.addVideoChunk(chunk, meta); }, error: function (e) { fail = e; } });
      var ae = new AudioEncoder({ output: function (chunk, meta) { muxer.addAudioChunk(chunk, meta); }, error: function (e) { fail = e; } });
      ve.configure(vc); ae.configure(ac);
      for (var i = 0; i < pcm.length; i += 4800) {
        var part = pcm.subarray(i, Math.min(pcm.length, i + 4800));
        var ad = new AudioData({ format: "f32-planar", sampleRate: RATE, numberOfFrames: part.length, numberOfChannels: 1, timestamp: Math.round(i / RATE * 1e6), data: part.slice() });
        ae.encode(ad); ad.close();
      }
      var cv = document.createElement("canvas"); cv.width = W; cv.height = HGT;
      var c = cv.getContext("2d", { alpha: false }); c.scale(W / 1080, HGT / 1350);
      var n = 0, total = FILM * FPS;
      function next() {
        if (fail) return Promise.reject(fail);
        if (!busy) return Promise.reject(new Error("cancelled"));
        if (n >= total) return Promise.resolve();
        var s = n / FPS, ready = Promise.resolve();
        if (video && isFinite(video.duration) && video.duration > 0) ready = seek(video, Math.min(s % video.duration, video.duration - .05));
        return ready.then(function () {
          frame(c, s, d);
          var vf = new VideoFrame(cv, { timestamp: Math.round(s * 1e6), duration: Math.round(1e6 / FPS) });
          ve.encode(vf, { keyFrame: n % (FPS * 2) === 0 }); vf.close(); n++;
          if (n % 12 === 0) { progress(Math.round(n / total * 100)); return pause(); }
          if (ve.encodeQueueSize > 8) return new Promise(function (ok) { setTimeout(ok, 15); });
        }).then(next);
      }
      return next().then(function () { return Promise.all([ve.flush(), ae.flush()]); }).then(function () {
        muxer.finalize(); ve.close(); ae.close();
        return new File([muxer.target.buffer], "my-wish.mp4", { type: "video/mp4" });
      });
    });
  }
  /* Older phones: record the screen animation in real time */
  function record(d, pcm, progress, ctx) {
    var cv = el("wish-card"), AC = ctx;
    var type = window.MediaRecorder && cv.captureStream && ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4", "video/webm;codecs=vp8,opus", "video/webm"].filter(function (m) { return MediaRecorder.isTypeSupported(m); })[0];
    if (!type || !AC) return Promise.reject(new Error("This browser cannot make video. Please open the site in the latest Chrome."));
    return new Promise(function (ok, no) {
      var out = ctx.createMediaStreamDestination(), buf = ctx.createBuffer(1, pcm.length, RATE), src = ctx.createBufferSource();
      buf.getChannelData(0).set(pcm); src.buffer = buf; src.connect(out);
      var c = cv.getContext("2d"); frame(c, 0, d);
      var stream = cv.captureStream(24); out.stream.getAudioTracks().forEach(function (tr) { stream.addTrack(tr); });
      var bits = [], rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 2500000 });
      rec.ondataavailable = function (ev) { if (ev.data.size) bits.push(ev.data); };
      rec.onstop = function () {
        if (video) video.pause();
        if (!busy || document.hidden) return no(new Error("Stopped because you left the screen. Please try again."));
        var ext = type.indexOf("mp4") > -1 ? "mp4" : "webm";
        ok(new File(bits, "my-wish." + ext, { type: "video/" + ext }));
      };
      if (video) { video.loop = true; video.currentTime = 0; video.play().catch(function () {}); }
      rec.start(1000); src.start();
      var t0 = performance.now();
      (function step() {
        var s = (performance.now() - t0) / 1000;
        if (!el("wish-card") || !busy || document.hidden || s >= FILM) return rec.stop();
        frame(c, s, d); progress(Math.round(s / FILM * 100)); setTimeout(step, 40);
      })();
    });
  }
  function clearVideoFile() {
    if (lastVideoURL) URL.revokeObjectURL(lastVideoURL);
    lastVideo = null; lastVideoURL = ""; delete links.video;
    if (el("w-ready")) el("w-ready").hidden = true;
  }
  function create() {
    if (busy) return;
    stop(); clearVideoFile(); busy = true; cancelAnimationFrame(raf);
    var d = data(), btn = document.querySelector('[data-share="video"]'); btn.disabled = true;
    /* phones only allow sound to be switched on during the tap itself */
    var AC = window.AudioContext || window.webkitAudioContext, ctx = AC ? new AC() : null;
    if (ctx && ctx.resume) ctx.resume();
    var progress = function (p) { note("Making your video: " + p + "%. Keep this screen open."); };
    progress(0);
    new Promise(function (ok) { setTimeout(ok, 50); }).then(function () { return mix(d.occ); }).then(function (pcm) {
      return encodeMp4(d, pcm, progress).catch(function (x) {
        if (x.message === "cancelled") throw x;
        if (window.console) console.warn("Recording instead:", x.message);
        return record(d, pcm, progress, ctx);
      });
    }).then(function (file) {
      if (ctx) ctx.close();
      busy = false; btn.disabled = false; idle();
      if (!el("w-ready")) return;
      lastVideo = file; lastVideoURL = URL.createObjectURL(file);
      el("w-player").src = lastVideoURL; el("w-ready").hidden = false;
      note(/mp4$/.test(file.name) ? "Your video is ready. Watch it, download it or share it as a link." : "Your video is ready as .webm. Some apps may not play it, so share it as a link or use the latest Chrome.");
      el("w-ready").scrollIntoView({ behavior: "smooth", block: "center" });
    }, function (x) { if (ctx) ctx.close(); busy = false; if (btn) btn.disabled = false; idle(); if (x.message !== "cancelled") note(x.message); });
  }

  /* ---------- Downloads ---------- */
  function inApp() { return /FBAN|FBAV|Instagram|Line\/|; wv\)/.test(navigator.userAgent); }
  function save(blob, name) {
    var url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    note(inApp() ? "If nothing downloads, open this site in Chrome or Safari, or use Share link and download from the link." : "Saved. Look in your Downloads folder or Gallery.");
  }
  function still() {
    var cv = document.createElement("canvas"); cv.width = 1080; cv.height = 1350;
    card(cv.getContext("2d"), 1, data());
    return new Promise(function (ok) { cv.toBlob(ok, "image/png"); });
  }

  /* ---------- Share as a link ---------- */
  var ALPHA = "abcdefghijklmnopqrstuvwxyz0123456789";
  function newId() { var a = new Uint8Array(12), s = ""; crypto.getRandomValues(a); for (var i = 0; i < 12; i++) s += ALPHA[a[i] % 36]; return s; }
  function publicUrl(path) { return H.backend.client().storage.from("wishes").getPublicUrl(path).data.publicUrl; }
  function upload(kind) {
    var B = H.backend, sb = B.client(), id = newId(), d = data(), uid = B.user().id;
    var row = { id: id, occasion: d.occ, to_name: d.to, from_name: d.from, message: d.msg || T[d.occ][4], image_path: uid + "/" + id + ".png", video_path: null };
    var bucket = sb.storage.from("wishes");
    function check(r) { if (r.error) throw new Error(r.error.message); }
    return still().then(function (png) { return bucket.upload(row.image_path, png, { contentType: "image/png" }); }).then(check).then(function () {
      if (kind !== "video") return;
      row.video_path = uid + "/" + id + (/mp4$/.test(lastVideo.name) ? ".mp4" : ".webm");
      return bucket.upload(row.video_path, lastVideo, { contentType: lastVideo.type }).then(check);
    }).then(function () { return sb.from("wishes").insert(row); }).then(check).then(function () { return { id: id, row: row }; });
  }
  function showLink(info) {
    var url = location.origin + "/api/wish?id=" + info.id, text = words(data()), u = encodeURIComponent(url), t = encodeURIComponent(text + "\n\nTap to open: " + url);
    el("w-link").hidden = false;
    el("w-url").value = url;
    el("w-wa").href = "https://wa.me/?text=" + t;
    el("w-gm").href = "https://mail.google.com/mail/?view=cm&fs=1&su=" + encodeURIComponent(T[val("w-occ")][3]) + "&body=" + t;
    el("w-fb").href = "https://www.facebook.com/sharer/sharer.php?u=" + u;
    el("w-tg").href = "https://t.me/share/url?url=" + u + "&text=" + encodeURIComponent(text);
    el("w-native").hidden = !navigator.share;
    el("w-native").onclick = function () { navigator.share({ text: text, url: url }).catch(function () {}); };
    el("w-copy").onclick = function () {
      var done = function () { note("Link copied."); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { el("w-url").select(); });
      else { el("w-url").select(); document.execCommand("copy"); done(); }
    };
    el("w-link").scrollIntoView({ behavior: "smooth", block: "center" });
    note("Your link is ready. Anyone who has it can see this wish.");
  }
  function shareLink(kind) {
    var B = H.backend;
    if (kind === "video" && !lastVideo) return note("Create the video first.");
    if (B.mode !== "supabase") return note("Share links need the live database.");
    if (!B.user()) return H.auth.open("in", { reason: "Sign in to create a share link for your wish.", then: function () { shareLink(kind); } });
    if (links[kind]) return showLink(links[kind]);
    if (busy) return;
    busy = true; note("Creating your link. Please wait...");
    upload(kind).then(function (info) { busy = false; links[kind] = info; if (el("w-link")) showLink(info); }, function (x) {
      busy = false;
      note(/bucket not found|does not exist|schema cache/i.test(x.message) ? "Share links are not switched on yet (the site owner must run upgrade.sql)." : "Could not create the link: " + x.message);
    });
  }

  /* ---------- Opening a shared link ---------- */
  function sharedId() { var m = location.hash.match(/[?&]id=([a-z0-9]{12})/); return m ? m[1] : ""; }
  function showShared() {
    var box = el("w-shared"), id = sharedId(), B = H.backend;
    if (!box || !id) return;
    box.hidden = false; box.innerHTML = "<p>Opening your wish...</p>";
    B.ready.then(function () {
      if (B.mode !== "supabase") throw new Error("offline");
      return B.client().rpc("get_wish", { p_id: id });
    }).then(function (r) {
      var w = r.data && (Array.isArray(r.data) ? r.data[0] : r.data);
      if (r.error || !w) throw new Error("missing");
      var file = w.video_path || w.image_path, url = publicUrl(file), ext = file.split(".").pop();
      box.textContent = "";
      var h = document.createElement("h2"); h.textContent = w.from_name ? w.from_name + " sent you a wish" : "You have received a wish"; box.appendChild(h);
      var m = document.createElement(w.video_path ? "video" : "img");
      if (w.video_path) { m.controls = true; m.playsInline = true; m.preload = "metadata"; m.poster = publicUrl(w.image_path); } else m.alt = w.message;
      m.src = url; box.appendChild(m);
      var row = document.createElement("div"); row.className = "btn-row";
      var dl = document.createElement("a"); dl.className = "btn"; dl.textContent = w.video_path ? "Download video" : "Download picture"; dl.href = url + "?download=my-wish." + ext; row.appendChild(dl);
      var mk = document.createElement("button"); mk.type = "button"; mk.className = "btn btn--ghost"; mk.textContent = "Make your own wish"; mk.onclick = function () { el("wish-form").scrollIntoView({ behavior: "smooth" }); }; row.appendChild(mk);
      var u = B.user();
      if (u && w.image_path.indexOf(u.id + "/") === 0) {
        var rm = document.createElement("button"); rm.type = "button"; rm.className = "btn btn--ghost"; rm.textContent = "Delete this link";
        rm.onclick = function () {
          if (!confirm("Delete this wish? The link will stop working.")) return;
          B.client().from("wishes").delete().eq("id", id).then(function (res) {
            if (res.error) return alert("Could not delete: " + res.error.message);
            B.client().storage.from("wishes").remove([w.image_path].concat(w.video_path ? [w.video_path] : []));
            links = {}; box.innerHTML = "<p>This wish has been deleted.</p>";
          });
        };
        row.appendChild(rm);
      }
      box.appendChild(row);
    }).catch(function () { box.innerHTML = "<p>This wish is no longer available. You can make your own below.</p>"; });
  }

  /* ---------- Page ---------- */
  function idle() {
    cancelAnimationFrame(raf);
    var last = 0;
    (function loop(ms) {
      if (!el("wish-card") || playing || busy) return;
      ms = ms || 0;
      if (ms - last > 50 || !ms) { last = ms; card(el("wish-card").getContext("2d"), ms / 1000, data()); }
      raf = requestAnimationFrame(loop);
    })(0);
  }
  function loadPhoto(src) { photoData = src; var im = new Image(); im.onload = function () { photo = im; }; im.src = src; }
  function dropVideo() { if (video) { video.pause(); video.removeAttribute("src"); } if (videoURL) URL.revokeObjectURL(videoURL); video = null; videoFile = null; videoURL = ""; }
  function changed() { links = {}; clearVideoFile(); if (el("w-link")) el("w-link").hidden = true; }
  function pick(f, d, keep) {
    stop(); changed();
    if (/^video\//.test(f.type)) {
      if (f.size > 100 * 1048576) return note("That video is too large. Choose one under 100 MB, about 30 seconds long.");
      dropVideo(); photo = null; photoData = ""; delete d.photo; keep();
      var v = document.createElement("video");
      v.muted = true; v.playsInline = true; v.preload = "auto"; videoURL = URL.createObjectURL(f);
      v.onloadeddata = function () {
        video = v; videoFile = f; v.currentTime = Math.min(.1, v.duration || 0);
        note(v.duration > 30.5 ? "Video added. Only the first 30 seconds will be used." : "Video added. Tap Create video.");
      };
      v.onerror = function () { note("That video could not be opened. Try an MP4."); };
      v.src = videoURL; v.load();
      return;
    }
    var im = new Image();
    im.onload = function () {
      dropVideo();
      var r = Math.min(1, 900 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = im.width * r; c.height = im.height * r;
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); d.photo = c.toDataURL("image/jpeg", .85); loadPhoto(d.photo); keep(); URL.revokeObjectURL(im.src); note("Photo added.");
    };
    im.onerror = function () { note("That photo could not be opened. Try a JPG or PNG."); };
    im.src = URL.createObjectURL(f);
  }
  function avatar() {
    if (!photoData) return note("Add your photo first.");
    var B = H.backend;
    var go = function () {
      note("Saving your profile photo...");
      fetch(photoData).then(function (r) { return r.blob(); }).then(B.setAvatar).then(function () { note("Profile photo updated."); }, function (x) { note(/bucket not found/i.test(x.message) ? "Profile photos are not switched on yet (the site owner must run upgrade.sql)." : x.message); });
    };
    if (B.mode !== "supabase") return note("Profile photos need the live database.");
    return B.user() ? go() : H.auth.open("in", { reason: "Sign in to set your profile photo.", then: go });
  }
  function act(k) {
    if (k === "play") return busy ? null : play();
    if (k === "video") return create();
    if (playing) stop();
    if (k === "vsave") return lastVideo && save(lastVideo, lastVideo.name);
    if (k === "vlink") return shareLink("video");
    if (k === "plink") return shareLink("picture");
    if (k === "save") return still().then(function (b) { save(b, "my-wish.png"); });
    if (k === "avatar") return avatar();
  }
  window.addEventListener("hashchange", function () { stop(); busy = false; });
  document.addEventListener("visibilitychange", function () { if (document.hidden && playing) stop("Stopped."); });

  H.pages = H.pages || {};
  var oldHome = H.pages.home;
  H.pages.home = function () { if (oldHome) oldHome.apply(this, arguments); banner(); };
  H.pages.wishes = function () {
    stop(); busy = false;
    var d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (x) { /* ignore */ }
    ["w-occ","w-to","w-msg","w-from"].forEach(function (id) { el(id).value = d[id] || (id === "w-occ" ? season() : ""); });
    if (!el("w-occ").value) el("w-occ").value = season();
    photo = null; photoData = ""; dropVideo(); links = {}; lastVideo = null; if (d.photo) loadPhoto(d.photo);
    banner();
    function keep() { ["w-occ","w-to","w-msg","w-from"].forEach(function (id) { d[id] = el(id).value; }); try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (x) { /* ignore */ } }
    function typed() { keep(); if (!busy) { stop(); changed(); idle(); } }
    ["w-occ","w-to","w-msg","w-from"].forEach(function (id) { el(id).addEventListener("input", typed); });
    el("w-photo").addEventListener("change", function () { if (this.files[0] && !busy) { pick(this.files[0], d, keep); idle(); } });
    document.querySelectorAll("[data-share]").forEach(function (b) { b.addEventListener("click", function () { act(b.dataset.share); }); });
    showShared(); idle();
  };
})();

;

/* ===== router.js ===== */
/* ==========================================================================
   router.js : single-file build only. Shows one "page" at a time using the URL
   hash (#/projects, #/project?id=x). Page bodies live in <script id="hub-pages">.
   ========================================================================== */
(function () {
  "use strict";
  var H = window.HUB;
  if (!H.bundle) return;
  var pages = JSON.parse(document.getElementById("hub-pages").textContent);
  var main = document.getElementById("main");

  function route() {
    var h = location.hash.replace(/^#\/?/, ""), q = h.indexOf("?");
    return (q > -1 ? h.slice(0, q) : h) || "home";
  }

  /* Rewrite "projects.html?x=1" style links into hash links (also for content added later). */
  function fix(root) {
    if (!root || !root.querySelectorAll) return;
    var list = root.matches && root.matches("a[href]") ? [root] : [];
    root.querySelectorAll("a[href]").forEach(function (a) { list.push(a); });
    list.forEach(function (a) {
      var href = a.getAttribute("href");
      if (/^(?:\.\/)?[a-z0-9-]+\.html(\?[^#]*)?$/i.test(href)) a.setAttribute("href", H.toHash(href));
    });
  }
  new MutationObserver(function (muts) {
    muts.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) fix(n); }); });
  }).observe(document.body, { childList: true, subtree: true });

  function render() {
    var r = route(), p = pages[r] || pages["404"];
    main.innerHTML = p.html;
    document.body.setAttribute("data-page", p.page);
    document.title = p.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", p.desc);
    H.forms.resetTimer();
    fix(main);
    H.ui.markCurrent((r === "home" ? "index" : r) + ".html");
    document.querySelectorAll(".nav-group .menu.is-open").forEach(function (m) { m.classList.remove("is-open"); });
    var mm = document.getElementById("mobile-menu"); if (mm && mm.open) mm.close();
    window.scrollTo(0, 0);
    H.runPage(p.page);
    if (p.page === "request") H.initRequest();
    H.scrollAt();
    H.ui.reveal();
  }

  // Skip link must not change the hash route
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest("a.skip-link");
    if (a) { ev.preventDefault(); main.setAttribute("tabindex", "-1"); main.focus(); }
  });

  var started = false;
  window.addEventListener("hashchange", function () { if (started) render(); });
  function start() { fix(document.body); H.ready.then(function () { started = true; render(); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();


;

/* ===== assets/js/intro.js ===== */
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


;

/* ===== install.js : add the site to a phone's home screen ===== */
(function () {
  "use strict";
  var H = window.HUB, KEY = "hub-install-later", offer = null, box = null;
  var ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function installed() { return window.navigator.standalone === true || (window.matchMedia && matchMedia("(display-mode: standalone)").matches); }
  if ("serviceWorker" in navigator) window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () { /* the site still works */ }); });

  function steps() {
    if (/FBAN|FBAV|Instagram|Line\/|; wv\)/.test(ua)) return "Open this site in Chrome or Safari first, then install it from there.";
    if (ios) return "Tap the Share button, then \u201cAdd to Home Screen\u201d, then \u201cAdd\u201d.";
    return "Open your browser menu (\u22ee), then tap \u201cInstall app\u201d or \u201cAdd to Home screen\u201d.";
  }
  function close(later) {
    if (box) box.remove(); box = null;
    if (later) try { localStorage.setItem(KEY, String(Date.now())); } catch (x) { /* ignore */ }
  }
  function show() {
    if (box || installed()) return;
    box = document.createElement("div"); box.className = "install-card"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Install the app");
    box.innerHTML = '<img src="/icon-192.png" alt="" width="48" height="48"><div><strong>Get the Tech Hub app</strong><p></p><div class="install-row"><button type="button" class="btn btn--sm" data-yes>Install</button><button type="button" class="btn btn--ghost btn--sm" data-no>Not now</button></div></div>';
    var p = box.querySelector("p"), yes = box.querySelector("[data-yes]");
    p.textContent = offer ? "Add it to your home screen and open it with one tap." : steps();
    yes.hidden = !offer;
    yes.onclick = function () { var o = offer; offer = null; close(false); if (o) o.prompt(); };
    box.querySelector("[data-no]").onclick = function () { close(true); };
    document.body.appendChild(box);
  }
  function maybe() {
    var last = 0; try { last = Number(localStorage.getItem(KEY)) || 0; } catch (x) { /* ignore */ }
    if (Date.now() - last > 7 * 86400000 && !document.querySelector(".ai-panel.is-open, .modal.is-open, .auth.is-open")) show();
  }
  window.addEventListener("beforeinstallprompt", function (ev) { ev.preventDefault(); offer = ev; if (box) { close(false); show(); } else setTimeout(maybe, 7000); });
  window.addEventListener("appinstalled", function () { offer = null; close(false); });
  if (ios && !installed()) setTimeout(maybe, 9000);

  /* A button on the Home page that is always there */
  H.pages = H.pages || {};
  var old = H.pages.home;
  H.pages.home = function () { if (old) old.apply(this, arguments); cta(); };
  function cta() {
    var main = document.getElementById("main");
    if (!main || installed() || main.querySelector(".install-cta")) return;
    var s = document.createElement("section"); s.className = "container install-cta";
    s.innerHTML = '<h2>Keep the Tech Hub on your phone</h2><p>Install it on your home screen and open it like any other app.</p><button type="button" class="btn">Install app</button>';
    s.querySelector("button").onclick = function () { close(false); if (offer) { var o = offer; offer = null; o.prompt(); } else show(); };
    main.appendChild(s);
  }
  /* the first page may already be showing when this script runs */
  if (/^(#\/?)?$/.test(location.hash)) cta();
})();

;
window.SPARKS={"quotes": [{"text": "No condition is permanent. Today you may struggle, but tomorrow your story can become somebody's inspiration."}, {"text": "Small small, na so big success dae grow. No underestimate u little beginning."}, {"text": "Freetown nor build in one day; even u dreams need time, patience n hard work."}, {"text": "Your background is not your boundary. Where you come from should inspire you, not limit you."}, {"text": "Even if the road rough, keep moving. Better days nor dae kam to people 'em wey give up."}, {"text": "You may not have everything today, but make sure you have a plan for tomorrow."}, {"text": "Na hard work dae open door wey poverty kin wan close."}, {"text": "Nor compete with porsin wey don reach. Learn from dem, work on you self, n reach u yon destination."}, {"text": "Your parents' struggles should not become your children's inheritance. Work hard and change the story."}, {"text": "Salone get talent, Salone get brains, Salone get potential. All we need na courage to believe in ourselves"}, {"text": "If you fall tiday, stand tomorrow. Failure na lesson, nor to u final destination."}, {"text": "No gree leh anybody laugh at your beginning wae dem nor see u ending."}, {"text": "A serious mind, a determined heart and consistent effort can take you beyond your imagination."}, {"text": "You don't need to be rich to start. Sometimes, all you need is courage, discipline and one good idea."}, {"text": "The same streets wey dae pa see you struggling tiday go witness u success tumara."}, {"text": "Nor shame for start small. Shame na wey you refuse to try because of fear."}, {"text": "Education na investment wey nobody go collect from you."}, {"text": "Some people 'em get money but nor get vision. Build u vision before chasing the money."}, {"text": "Your time will come, but make sure you are preparing while you wait."}, {"text": "One day, the people wey ask you why you dey try so hard go understand why u nor ever ever give up."}], "poems": [{"title": "Small Beginning", "text": "Small beginning, big ambition,\nOne day, na you go change the nation.\nEven when the road get confusion,\nKeep your faith and your determination."}, {"title": "Salone Pikin", "text": "Me na Salone pikin,\nWith a dream inside me heart.\nThough life nor always easy,\nR know say r go still make a start."}, {"title": "Nor Give Up", "text": "When the sun refuses to shine,\nRemember, darkness nor dae last forever.\nKeep walking, keep believing,\nYour breakthrough may be near arriving."}, {"title": "Tomorrow", "text": "Yesterday taught me lessons,\nToday gives me a chance.\nTomorrow holds my vision,\nSo I must keep advancing."}, {"title": "The Struggle", "text": "Nobody sees the silent sacrifice,\nNobody knows the hidden price.\nBut one day, when the story is told,\nThey will see the courage behind the gold."}, {"title": "Na Small Small", "text": "Na small small we dae grow,\nNa step by step we dae go.\nEven if nobody believes today,\nOur hard work go speak someday."}, {"title": "My Dream", "text": "I dream beyond the mountains,\nBeyond the streets I know.\nI carry hope within me,\nAnd determination wherever I go."}, {"title": "The Future", "text": "Don't fear the road ahead,\nDon't let yesterday define your name.\nYour future is still unwritten,\nAnd you can change the game."}, {"title": "Salone Rising", "text": "From Freetown to Makeni,\nFrom Bo to Kenema,\nLet every young mind know,\nOur future can be better.\n\nWe have the brains,\nWe have the might,\nWith unity and hard work,\nSalone can shine bright."}, {"title": "One Day", "text": "One day, my struggles will make sense,\nMy patience will become evidence.\nThat I never surrendered to the pain,\nAnd every setback was not in vain."}], "krio": [{"text": "Nor rush life. Wetin na u yon go reach u wit time."}, {"text": "Poverty go delay u dream, but na you get dae power for refuse to surrender."}, {"text": "If u nor believe in u self, wudat u expect for believe in you?"}, {"text": "Tiday u dae learn, tumar u go dae teach."}, {"text": "Leh u success make noise, not u mot."}], "extra": [{"text": "Your background is not your boundary. Keep building."}, {"text": "Every little effort counts. Never despise your beginning."}, {"text": "Let your generation inherit opportunities, not limitations."}, {"text": "Stay focused. Stay disciplined. Keep moving."}, {"text": "Think bigger. Work smarter. Build something meaningful."}], "final": [{"text": "Na we dae wait for beteh Salone, but beteh Salone also dae wait for we."}, {"text": "Make we learn, build, create, support one another n become dae change we want fr see."}, {"text": "Let us stop waiting for opportunities and start creating them. Let us believe in our talents, invest in our education, develop our skills and work together for a brighter future."}, {"text": "Our background should never determine how far we can go."}]};
;

/* ===== features.js : Daily Spark, Stage, Flyer Maker, Tech Challenge, Guest Wall, Booking ===== */
(function () {
  "use strict";
  var H = window.HUB, B = H && H.backend, P = H && H.pages;
  if (!H || !P) return;
  var SITE = "https://alfredvandi-stechhub.vercel.app/";
  var D = window.SPARKS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function param(k) { var m = location.hash.match(new RegExp("[?&]" + k + "=([^&]*)")); return m ? decodeURIComponent(m[1]) : ""; }
  function sb() { return B && B.client ? B.client() : null; }
  function user() { return B && B.user ? B.user() : null; }
  function admin() { return !!(B && B.isAdmin && B.isAdmin()); }
  function signIn(reason, then) { if (H.auth) H.auth.open("in", { reason: reason, then: then }); }
  function say(el, text, bad) { if (el) { el.textContent = text || ""; el.classList.toggle("is-bad", !!bad); } }
  function need(res) { if (res.error) throw new Error(res.error.message); return res.data; }
  var SETUP = "This part is not switched on yet. Please check back soon.";
  function friendly(err) {
    var m = String((err && err.message) || err || "");
    if (/does not exist|schema cache|not find|bucket/i.test(m)) return admin() ? "Run features.sql in Supabase to switch this on. (" + m + ")" : SETUP;
    if (/fetch|network/i.test(m)) return "No connection. Check your internet and try again.";
    return m || "Something went wrong. Please try again.";
  }
  /* rerun a page when the sign-in state changes while it is open */
  var last = "";
  function sig() { var u = user(); return u ? u.id + (u.admin ? "a" : "") : ""; }
  if (B && B.onAuth) B.onAuth(function () {
    var s = sig(); if (s === last) return; last = s;
    var p = document.body.getAttribute("data-page");
    if (/^(stage|quiz|wall|book)$/.test(p) && P[p]) P[p]();
  });

  /* ---------- canvas helpers ---------- */
  var fontsReady = null;
  function fonts() {
    if (!fontsReady) fontsReady = document.fonts ? Promise.all(['400 40px "HubAnton"', '800 40px "HubPlayfair"', '400 40px "HubScript"'].map(function (f) { return document.fonts.load(f).catch(function () {}); })) : Promise.resolve();
    return fontsReady;
  }
  var ANTON = '"HubAnton", Impact, sans-serif', SERIF = '"HubPlayfair", Georgia, serif', SCRIPT = '"HubScript", cursive', SANS = 'Inter, "Segoe UI", system-ui, sans-serif';
  function canvas(w, h) { var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
  function wrap(x, text, max) {
    var out = [];
    String(text).split("\n").forEach(function (par) {
      var line = "";
      par.split(/\s+/).forEach(function (word) {
        var t = line ? line + " " + word : word;
        if (x.measureText(t).width > max && line) { out.push(line); line = word; } else line = t;
      });
      out.push(line);
    });
    return out;
  }
  /* largest size (down from `size`) at which text fits in width w and `lines` lines (and height h) */
  function fit(x, text, font, size, w, lines, h, lh) {
    var L, s = size; lh = lh || 1.18;
    for (; s > 14; s -= 2) {
      x.font = font.replace("#", s);
      L = wrap(x, text, w);
      if (L.length <= lines && (!h || L.length * s * lh <= h) && L.every(function (l) { return x.measureText(l).width <= w; })) break;
    }
    return { size: s, lines: L, lh: s * lh };
  }
  function txt(x, text, o) { /* draws block; o.y is the top; returns bottom */
    if (!text) return o.y;
    var f = fit(x, text, o.font, o.size, o.w, o.lines || 1, o.h, o.lh);
    x.font = o.font.replace("#", f.size); x.fillStyle = o.color; x.textAlign = o.align || "center"; x.textBaseline = "top";
    f.lines.forEach(function (l, i) { x.fillText(l, o.x, o.y + i * f.lh); });
    return o.y + f.lines.length * f.lh;
  }
  function rrect(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
  function grad(x, x0, y0, x1, y1, stops) { var g = x.createLinearGradient(x0, y0, x1, y1); stops.forEach(function (c, i) { g.addColorStop(i / (stops.length - 1), c); }); return g; }
  function rnd(seed) { return function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }; }
  function logoImg() { var i = $(".site-header .brand img"); return i && i.complete && i.naturalWidth ? i : null; }
  function logo(x, cx, cy, r) {
    var i = logoImg(); if (!i) return;
    x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.clip(); x.drawImage(i, cx - r, cy - r, r * 2, r * 2); x.restore();
  }
  function blobOf(c) { return new Promise(function (res, rej) { c.toBlob(function (b) { b ? res(b) : rej(new Error("Could not make the picture.")); }, "image/png"); }); }
  function save(blob, name) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
  }
  function download(c, name, msg) { blobOf(c).then(function (b) { save(b, name); say(msg, "Saved. Look in your Downloads or Gallery."); }).catch(function (e) { say(msg, e.message, true); }); }
  function copy(text, msg) {
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () { say(msg, "Copied."); }).catch(function () { window.prompt("Copy this:", text); });
  }
  function shareLink(title, text, url, msg) {
    if (navigator.share) navigator.share({ title: title, text: text, url: url }).catch(function () {});
    else copy(text + " " + url, msg);
  }
  function shareImage(c, name, text, url, msg) {
    blobOf(c).then(function (b) {
      var file = typeof File === "function" ? new File([b], name, { type: "image/png" }) : null;
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file], text: text + " " + url }).catch(function () {});
      save(b, name); say(msg, "Your browser cannot share pictures directly, so the card was saved. Attach it to your message.");
    }).catch(function (e) { say(msg, e.message, true); });
  }
  function waLink(text) { return "https://wa.me/?text=" + encodeURIComponent(text); }

  /* ================= DAILY SPARK ================= */
  var ALL = D.quotes.concat(D.extra, D.krio, D.final, D.poems);
  var DAILY = ALL.length - D.poems.length;
  function todayIndex() { return (Math.floor(Date.now() / 86400000) * 7) % DAILY; } /* same for everyone; midnight in Sierra Leone */
  var LOOKS = [
    { bg: ["#03060d", "#07244d"], a: "#5cf20a", f: "#f2f8ff", m: "#9fb6d6" },
    { bg: ["#1eb53a", "#08702a"], a: "#ffffff", f: "#ffffff", m: "#d6f5dd" },
    { bg: ["#fff6e3", "#ffdf9e"], a: "#b4530a", f: "#2a1503", m: "#7a5a36" },
    { bg: ["#0a62f0", "#031a4a"], a: "#ffd54a", f: "#ffffff", m: "#c6d8ff" }
  ];
  function drawSpark(c, n, look) {
    var x = c.getContext("2d"), q = ALL[n], L = LOOKS[look], W = 1080, Ht = 1350;
    x.fillStyle = grad(x, 0, 0, W, Ht, L.bg); x.fillRect(0, 0, W, Ht);
    x.globalAlpha = .09; x.strokeStyle = L.a; x.lineWidth = 3;
    for (var i = 1; i < 9; i++) { x.beginPath(); x.arc(W, 0, i * 95, 0, 7); x.stroke(); }
    x.globalAlpha = 1;
    x.strokeStyle = L.a; x.lineWidth = 4; rrect(x, 40, 40, W - 80, Ht - 80, 36); x.stroke();
    x.fillStyle = L.a; x.font = "800 250px " + SERIF; x.textAlign = "left"; x.textBaseline = "top"; x.fillText("\u201C", 90, 95);
    txt(x, "DAILY SPARK", { x: W - 100, y: 125, w: 500, font: "400 # px " .replace(" px", "px") + ANTON, size: 44, color: L.a, align: "right" });
    var poem = !!q.title, size = poem ? 62 : 82, lines = poem ? 22 : 12;
    var f = fit(x, q.text, "800 #px " + SERIF, size, 880, lines, 720, 1.3);
    var y = 300 + (760 - f.lines.length * f.lh) / 2;
    if (q.title) txt(x, q.title, { x: W / 2, y: y - 70, w: 880, font: "400 #px " + ANTON, size: 46, color: L.a });
    x.font = "800 " + f.size + "px " + SERIF; x.fillStyle = L.f; x.textAlign = "center";
    f.lines.forEach(function (l, k) { x.fillText(l, W / 2, y + k * f.lh + (q.title ? 10 : 0)); });
    x.fillStyle = L.a; x.fillRect(W / 2 - 60, 1100, 120, 6);
    logo(x, 150, 1205, 55);
    x.textAlign = "left"; x.fillStyle = L.f; x.font = "700 40px " + SANS; x.fillText("Alfred Vandi", 228, 1166);
    x.fillStyle = L.m; x.font = "400 27px " + SANS; x.fillText(SITE.replace(/^https:\/\/|\/$/g, ""), 228, 1218);
  }
  P.spark = function () {
    var cv = $("#sp-card"); if (!cv) return;
    var n = parseInt(param("n"), 10), today = todayIndex();
    if (!(n >= 0 && n < ALL.length)) n = today;
    var look = n % LOOKS.length, msg = $("#sp-msg");
    function paint() {
      var q = ALL[n];
      $("#sp-label").textContent = n === today ? "Today\u2019s spark" : "From the collection";
      cv.setAttribute("aria-label", (q.title ? q.title + ". " : "") + q.text + " \u2014 Alfred Vandi");
      fonts().then(function () { drawSpark(cv, n, look); });
      var url = SITE + "#/spark?n=" + n;
      $("#sp-wa").href = waLink("\u201C" + q.text + "\u201D \u2014 Alfred Vandi\n" + url);
    }
    function url() { return SITE + "#/spark?n=" + n; }
    $("#sp-share").onclick = function () { shareImage(cv, "alfred-vandi-spark.png", "\u201C" + ALL[n].text + "\u201D \u2014 Alfred Vandi", url(), msg); };
    $("#sp-save").onclick = function () { download(cv, "alfred-vandi-spark.png", msg); };
    $("#sp-copy").onclick = function () { copy("\u201C" + ALL[n].text + "\u201D \u2014 Alfred Vandi " + url(), msg); };
    $("#sp-look").onclick = function () { look = (look + 1) % LOOKS.length; paint(); };
    $("#sp-next").onclick = function () { n = (n + 1) % ALL.length; say(msg, ""); paint(); };
    var groups = [["Quotes", D.quotes], ["Powerful quotes", D.extra], ["Krio one-liners", D.krio], ["Final message", D.final], ["Poems", D.poems]], at = 0;
    $("#sp-all").innerHTML = groups.map(function (g) {
      return "<details><summary>" + g[0] + " (" + g[1].length + ")</summary><ul>" + g[1].map(function (q) {
        var i = at++;
        return '<li><button type="button" data-n="' + i + '">' + (q.title ? "<b>" + esc(q.title) + "</b>" : esc(q.text)) + "</button></li>";
      }).join("") + "</ul></details>";
    }).join("");
    $("#sp-all").onclick = function (e) {
      var b = e.target.closest("[data-n]"); if (!b) return;
      n = +b.getAttribute("data-n"); paint(); cv.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    paint();
  };

  /* ================= FLYER MAKER ================= */
  var W = 1080, FH = 1350;
  function photoIn(x, d, X, Y, w, h, shape, fallback) {
    x.save();
    if (shape === "circle") { x.beginPath(); x.arc(X + w / 2, Y + h / 2, w / 2, 0, 7); }
    else if (shape === "arch") { x.beginPath(); x.moveTo(X, Y + h); x.lineTo(X, Y + w / 2); x.arc(X + w / 2, Y + w / 2, w / 2, Math.PI, 0); x.lineTo(X + w, Y + h); x.closePath(); }
    else rrect(x, X, Y, w, h, shape === "soft" ? 40 : 0.1);
    x.clip();
    if (d.img) {
      var s = Math.max(w / d.img.width, h / d.img.height) * (d.zoom || 1), iw = d.img.width * s, ih = d.img.height * s;
      x.drawImage(d.img, X + (w - iw) / 2, Y + (h - ih) * (d.pos == null ? .35 : d.pos), iw, ih);
    } else {
      x.fillStyle = grad(x, X, Y, X + w, Y + h, fallback); x.fillRect(X, Y, w, h);
      var r = rnd(7); x.fillStyle = "rgba(255,255,255,.16)";
      for (var i = 0; i < 16; i++) { x.beginPath(); x.arc(X + r() * w, Y + r() * h, 12 + r() * w / 7, 0, 7); x.fill(); }
    }
    x.restore();
  }
  function when(d) { return [d.date, d.time].filter(Boolean).join("  \u2022  "); }
  /* shared lower block: date/time, venue, extra, contact */
  function info(x, d, o) {
    var y = o.y, cx = o.x || W / 2, w = o.w || 940, al = o.align || "center";
    y = txt(x, when(d), { x: cx, y: y, w: w, font: "800 #px " + SANS, size: 46, color: o.a, align: al });
    y = txt(x, d.venue, { x: cx, y: y + 8, w: w, font: "600 #px " + SANS, size: 36, color: o.f, align: al, lines: 2 });
    y = txt(x, d.details, { x: cx, y: y + 12, w: w, font: "400 #px " + SANS, size: 30, color: o.m, align: al, lines: 3 });
    txt(x, d.contact, { x: cx, y: Math.max(y + 16, o.cy || 0), w: w, font: "700 #px " + SANS, size: 34, color: o.a, align: al, lines: 2 });
  }
  var T = [
    { id: "birthday", name: "Birthday Confetti",
      def: { kicker: "You are invited", title: "Happy Birthday", sub: "Grace turns 21", date: "Saturday 9 January", time: "4:00 PM", venue: "Lumley Beach, Freetown", contact: "RSVP: +232 00 000000", details: "Come with your dancing shoes" },
      draw: function (x, d) {
        x.fillStyle = grad(x, 0, 0, W, FH, ["#ff4f9a", "#8a2be2", "#2a1b7a"]); x.fillRect(0, 0, W, FH);
        var r = rnd(11), col = ["#ffd54a", "#5cf2c8", "#ffffff", "#ff8a3d", "#7ab8ff"];
        for (var i = 0; i < 170; i++) { x.save(); x.translate(r() * W, r() * FH); x.rotate(r() * 6); x.fillStyle = col[i % 5]; x.globalAlpha = .85; if (i % 3) x.fillRect(0, 0, 8, 26); else { x.beginPath(); x.arc(0, 0, 8, 0, 7); x.fill(); } x.restore(); }
        txt(x, d.kicker.toUpperCase(), { x: 540, y: 55, w: 900, font: "700 #px " + SANS, size: 34, color: "#fff" });
        txt(x, d.title, { x: 540, y: 110, w: 980, font: "400 #px " + SCRIPT, size: 150, color: "#ffd54a" });
        x.fillStyle = "#fff"; x.beginPath(); x.arc(540, 560, 256, 0, 7); x.fill();
        photoIn(x, d, 302, 322, 476, 476, "circle", ["#ffd54a", "#ff6a3d"]);
        txt(x, d.sub, { x: 540, y: 850, w: 960, font: "400 #px " + ANTON, size: 74, color: "#fff", lines: 2, h: 160 });
        info(x, d, { y: 1030, a: "#ffd54a", f: "#fff", m: "#eadcff", cy: 1260 });
      } },
    { id: "gold", name: "Gold Night",
      def: { kicker: "An evening to remember", title: "Celebration Night", sub: "Dinner, music and dancing", date: "Friday 15 January", time: "7:00 PM", venue: "Aberdeen, Freetown", contact: "Reserve: +232 00 000000", details: "Dress code: black and gold" },
      draw: function (x, d) {
        var g = ["#8a6a1f", "#ffe9a3", "#c9982f"];
        x.fillStyle = "#0b0a08"; x.fillRect(0, 0, W, FH);
        var r = rnd(5); for (var i = 0; i < 260; i++) { x.fillStyle = "rgba(255,220,130," + (r() * .7) + ")"; x.beginPath(); x.arc(r() * W, r() * FH, r() * 3.5, 0, 7); x.fill(); }
        x.strokeStyle = grad(x, 0, 0, W, FH, g); x.lineWidth = 8; x.strokeRect(34, 34, W - 68, FH - 68); x.lineWidth = 2; x.strokeRect(54, 54, W - 108, FH - 108);
        photoIn(x, d, 250, 100, 580, 640, "arch", ["#2b2314", "#8a6a1f"]);
        txt(x, d.kicker.toUpperCase(), { x: 540, y: 775, w: 880, font: "600 #px " + SANS, size: 28, color: "#e8d9ab" });
        txt(x, d.title, { x: 540, y: 820, w: 940, font: "800 #px " + SERIF, size: 96, color: grad(x, 100, 0, 980, 0, g), lines: 2, h: 190, lh: 1.1 });
        txt(x, d.sub, { x: 540, y: 1018, w: 900, font: "400 #px " + SERIF, size: 38, color: "#fff" });
        info(x, d, { y: 1085, w: 900, a: "#ffd977", f: "#fff", m: "#bfb49a" });
      } },
    { id: "stage", name: "Neon Stage",
      def: { kicker: "Live on stage", title: "Spoken Word Night", sub: "Poetry, music and truth", date: "Saturday 23 January", time: "6:00 PM", venue: "Limkokwing Campus, Freetown", contact: "Tickets: +232 00 000000", details: "Featuring Alfred Vandi and friends" },
      draw: function (x, d) {
        photoIn(x, d, 0, 0, W, FH, "rect", ["#2a0a5e", "#06122b"]);
        x.fillStyle = grad(x, 0, 0, 0, FH, ["rgba(8,2,30,.55)", "rgba(8,2,30,.05)", "rgba(8,2,30,.82)", "rgba(8,2,30,.98)"]); x.fillRect(0, 0, W, FH);
        x.save(); x.shadowColor = "#00f0ff"; x.shadowBlur = 30; x.strokeStyle = "#00f0ff"; x.lineWidth = 7; rrect(x, 40, 40, 1000, 1270, 30); x.stroke(); x.restore();
        x.fillStyle = "#ff2fb3"; rrect(x, 300, 80, 480, 72, 36); x.fill();
        txt(x, d.kicker.toUpperCase(), { x: 540, y: 96, w: 440, font: "800 #px " + SANS, size: 34, color: "#fff" });
        x.save(); x.shadowColor = "#ff2fb3"; x.shadowBlur = 36;
        txt(x, d.title.toUpperCase(), { x: 540, y: 640, w: 940, font: "400 #px " + ANTON, size: 165, color: "#fff", lines: 3, h: 360, lh: 1.14 });
        x.restore();
        txt(x, d.sub, { x: 540, y: 1012, w: 920, font: "400 #px " + SCRIPT, size: 62, color: "#00f0ff" });
        info(x, d, { y: 1100, w: 920, a: "#ffe14a", f: "#fff", m: "#d7cff5" });
      } },
    { id: "business", name: "Clean Business",
      def: { kicker: "Now open", title: "Grow Your Business", sub: "Websites, design and tech support", date: "Monday to Saturday", time: "9AM - 6PM", venue: "Wellington, Freetown", contact: "Call or WhatsApp +232 00 000000", details: "Free first consultation for new clients" },
      draw: function (x, d) {
        x.fillStyle = "#fff"; x.fillRect(0, 0, W, FH);
        photoIn(x, d, 0, 0, W, 700, "rect", ["#0a62f0", "#00b3a4"]);
        x.fillStyle = "#071a3d"; x.beginPath(); x.moveTo(0, 590); x.lineTo(W, 710); x.lineTo(W, 1350); x.lineTo(0, 1350); x.fill();
        x.fillStyle = "#5cf20a"; x.beginPath(); x.moveTo(0, 572); x.lineTo(W, 692); x.lineTo(W, 710); x.lineTo(0, 590); x.fill();
        txt(x, d.kicker.toUpperCase(), { x: 80, y: 720, w: 900, font: "800 #px " + SANS, size: 34, color: "#5cf20a", align: "left" });
        var y = txt(x, d.title, { x: 80, y: 775, w: 920, font: "400 #px " + ANTON, size: 110, color: "#fff", align: "left", lines: 2, h: 260 });
        txt(x, d.sub, { x: 80, y: y + 6, w: 920, font: "400 #px " + SANS, size: 40, color: "#cfe0ff", align: "left", lines: 2 });
        info(x, d, { x: 80, y: 1125, w: 920, align: "left", a: "#5cf20a", f: "#fff", m: "#9fb6d6" });
      } },
    { id: "sale", name: "Big Sale",
      def: { kicker: "This week only", title: "Mega Sale", sub: "Up to 50% off", date: "1 to 7 February", time: "", venue: "Shop 12, Sani Abacha Street", contact: "Order: +232 00 000000", details: "While stock lasts" },
      draw: function (x, d) {
        x.fillStyle = "#ffcc00"; x.fillRect(0, 0, W, FH);
        x.fillStyle = "#ffdb4d"; for (var i = 0; i < 24; i += 2) { x.beginPath(); x.moveTo(540, 600); x.arc(540, 600, 1500, i * Math.PI / 12, (i + 1) * Math.PI / 12); x.fill(); }
        x.fillStyle = "#d7141a"; x.fillRect(0, 0, W, 90);
        txt(x, d.kicker.toUpperCase(), { x: 540, y: 22, w: 1000, font: "800 #px " + SANS, size: 42, color: "#fff" });
        txt(x, d.title.toUpperCase(), { x: 540, y: 120, w: 1000, font: "400 #px " + ANTON, size: 210, color: "#d7141a" });
        x.fillStyle = "#111"; rrect(x, 120, 396, 840, 604, 46); x.fill();
        photoIn(x, d, 132, 408, 816, 580, "soft", ["#ff6a00", "#d7141a"]);
        x.save(); x.translate(540, 1015); x.rotate(-.04); x.fillStyle = "#d7141a"; rrect(x, -460, -62, 920, 124, 20); x.fill();
        txt(x, d.sub.toUpperCase(), { x: 0, y: -46, w: 860, font: "400 #px " + ANTON, size: 76, color: "#fff" }); x.restore();
        info(x, d, { y: 1105, a: "#a40d12", f: "#111", m: "#3b2d00" });
      } },
    { id: "faith", name: "Sunrise Gathering",
      def: { kicker: "Come and be blessed", title: "Thanksgiving Service", sub: "Theme: Gratitude and new beginnings", date: "Sunday 3 January", time: "10:00 AM", venue: "Your church or mosque, Freetown", contact: "Info: +232 00 000000", details: "All are welcome" },
      draw: function (x, d) {
        x.fillStyle = grad(x, 0, 0, 0, FH, ["#1b2a6b", "#c2557a", "#ffb457", "#fff1d0"]); x.fillRect(0, 0, W, FH);
        x.save(); x.globalAlpha = .18; x.fillStyle = "#fff"; for (var i = 0; i < 18; i += 2) { x.beginPath(); x.moveTo(540, 640); x.arc(540, 640, 900, Math.PI + i * Math.PI / 18, Math.PI + (i + 1) * Math.PI / 18); x.fill(); } x.restore();
        txt(x, d.kicker.toUpperCase(), { x: 540, y: 60, w: 900, font: "700 #px " + SANS, size: 32, color: "#ffe9b8" });
        txt(x, d.title, { x: 540, y: 120, w: 960, font: "800 #px " + SERIF, size: 98, color: "#fff", lines: 2, h: 220, lh: 1.1 });
        photoIn(x, d, 270, 370, 540, 560, "arch", ["#ffd98a", "#e8786a"]);
        txt(x, d.sub, { x: 540, y: 965, w: 920, font: "400 #px " + SCRIPT, size: 62, color: "#3a1430", lines: 2, h: 150 });
        info(x, d, { y: 1100, a: "#8a1c4a", f: "#2b1020", m: "#5a3a3a" });
      } },
    { id: "wedding", name: "Ivory Wedding",
      def: { kicker: "Together with their families", title: "Mariama & Joseph", sub: "invite you to their wedding", date: "Saturday 20 February", time: "12:00 noon", venue: "Freetown, Sierra Leone", contact: "RSVP: +232 00 000000", details: "Reception follows" },
      draw: function (x, d) {
        x.fillStyle = "#fbf6ec"; x.fillRect(0, 0, W, FH);
        function leaves(cx, cy, a0) { var r = rnd(cx + cy + 3); for (var i = 0; i < 46; i++) { var a = a0 + r() * 1.7, q = 60 + r() * 270; x.save(); x.translate(cx + Math.cos(a) * q, cy + Math.sin(a) * q); x.rotate(a + r()); x.fillStyle = i % 5 ? "rgba(92,128,96,.55)" : "rgba(196,140,120,.75)"; x.beginPath(); x.ellipse(0, 0, 36, 14, 0, 0, 7); x.fill(); x.restore(); } }
        leaves(0, 0, -.1); leaves(W, FH, Math.PI - .1);
        x.strokeStyle = "#b8924a"; x.lineWidth = 3; x.strokeRect(46, 46, W - 92, FH - 92);
        txt(x, d.kicker.toUpperCase(), { x: 540, y: 105, w: 640, font: "600 #px " + SANS, size: 26, color: "#7a6a4a" });
        photoIn(x, d, 290, 175, 500, 620, "arch", ["#e9d9c2", "#b8c4ac"]);
        txt(x, d.title, { x: 540, y: 830, w: 940, font: "400 #px " + SCRIPT, size: 130, color: "#8a6a2a" });
        txt(x, d.sub, { x: 540, y: 1000, w: 860, font: "400 #px " + SERIF, size: 36, color: "#4a4132" });
        info(x, d, { y: 1070, w: 860, a: "#8a6a2a", f: "#333026", m: "#7a7262" });
      } },
    { id: "grad", name: "Graduation",
      def: { kicker: "Class of 2027", title: "Congratulations Graduate", sub: "Aminata Kamara", date: "", time: "", venue: "BSc Information Technology", contact: "", details: "Your hard work has spoken" },
      draw: function (x, d) {
        x.fillStyle = grad(x, 0, 0, W, FH, ["#0c1f4a", "#06102a"]); x.fillRect(0, 0, W, FH);
        x.fillStyle = "#d9b25a"; x.beginPath(); x.moveTo(0, 0); x.lineTo(330, 0); x.lineTo(0, 330); x.fill(); x.beginPath(); x.moveTo(W, FH); x.lineTo(750, FH); x.lineTo(W, 1020); x.fill();
        txt(x, d.kicker.toUpperCase(), { x: 540, y: 75, w: 600, font: "800 #px " + SANS, size: 40, color: "#fff" });
        x.fillStyle = "#d9b25a"; x.beginPath(); x.arc(540, 460, 306, 0, 7); x.fill();
        photoIn(x, d, 252, 172, 576, 576, "circle", ["#2b4a8a", "#d9b25a"]);
        txt(x, d.title, { x: 540, y: 800, w: 960, font: "800 #px " + SERIF, size: 80, color: "#f4d68c", lines: 2, h: 200, lh: 1.14 });
        txt(x, d.sub, { x: 540, y: 1005, w: 940, font: "400 #px " + SCRIPT, size: 84, color: "#fff" });
        info(x, d, { y: 1130, w: 900, a: "#f4d68c", f: "#fff", m: "#b7c6e8" });
      } },
    { id: "tech", name: "Tech Training",
      def: { kicker: "Free workshop", title: "Learn To Code", sub: "HTML, CSS and JavaScript for beginners", date: "Saturday 13 February", time: "9:00 AM", venue: "Freetown", contact: "Register: +232 00 000000", details: "Bring a laptop if you have one. Limited seats." },
      draw: function (x, d) {
        x.fillStyle = "#04101c"; x.fillRect(0, 0, W, FH);
        var r = rnd(21); x.strokeStyle = "rgba(92,242,10,.22)"; x.fillStyle = "rgba(92,242,10,.45)"; x.lineWidth = 3;
        for (var i = 0; i < 46; i++) { var a = r() * W, b = r() * FH, l = 60 + r() * 200; x.beginPath(); x.moveTo(a, b); x.lineTo(a + l, b); x.lineTo(a + l + 45, b + 45); x.stroke(); x.beginPath(); x.arc(a, b, 7, 0, 7); x.fill(); }
        x.fillStyle = "#5cf20a"; rrect(x, 70, 70, 430, 70, 12); x.fill();
        txt(x, d.kicker.toUpperCase(), { x: 285, y: 87, w: 390, font: "800 #px " + SANS, size: 32, color: "#04101c" });
        var y = txt(x, d.title.toUpperCase(), { x: 70, y: 180, w: 940, font: "400 #px " + ANTON, size: 160, color: "#fff", align: "left", lines: 2, h: 370 });
        txt(x, d.sub, { x: 70, y: y + 4, w: 940, font: "600 #px " + SANS, size: 38, color: "#00d8ff", align: "left", lines: 2 });
        x.fillStyle = "#5cf20a"; rrect(x, 62, 652, 956, 420, 36); x.fill();
        photoIn(x, d, 70, 660, 940, 404, "soft", ["#0a62f0", "#04404a"]);
        info(x, d, { x: 70, y: 1105, w: 940, align: "left", a: "#5cf20a", f: "#fff", m: "#9fb6d6" });
      } }
  ];
  /* ================= MORE FLYER TEMPLATES ================= */
  (function () {
    var BIG = "400 #px " + ANTON, FINE = "800 #px " + SERIF, HAND = "400 #px " + SCRIPT;
    function S(w) { return w + " #px " + SANS; }
    function bg(x, c) { x.fillStyle = c.length ? grad(x, 0, 0, W * .5, FH, c) : c; x.fillRect(0, 0, W, FH); }
    function solid(x, c) { x.fillStyle = c; x.fillRect(0, 0, W, FH); }
    function box(x, c, X, Y, w, h, r) { x.fillStyle = c; if (r) { rrect(x, X, Y, w, h, r); x.fill(); } else x.fillRect(X, Y, w, h); }
    function disc(x, c, cx, cy, r) { x.fillStyle = c; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
    function ring(x, c, lw, cx, cy, r) { x.strokeStyle = c; x.lineWidth = lw; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); }
    function poly(x, c, p) { x.fillStyle = c; x.beginPath(); x.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.closePath(); x.fill(); }
    function dots(x, seed, n, cols, max) { var r = rnd(seed); for (var i = 0; i < n; i++) disc(x, cols[i % cols.length], r() * W, r() * FH, 1 + r() * max); }
    function rays(x, cx, cy, c, n) { x.fillStyle = c; for (var i = 0; i < n * 2; i += 2) { x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, 1800, i * Math.PI / n, (i + 1) * Math.PI / n); x.fill(); } }
    function shade(x, stops) { x.fillStyle = grad(x, 0, 0, 0, FH, stops); x.fillRect(0, 0, W, FH); }
    function t(x, s, y, o) { return txt(x, s, { x: o.x == null ? 540 : o.x, y: y, w: o.w || 960, font: o.f, size: o.s, color: o.c, align: o.al || "center", lines: o.n || 1, h: o.h, lh: o.lh }); }
    function up(s) { return String(s || "").toUpperCase(); }
    function star(x, c, cx, cy, r) { var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; p.push(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } poly(x, c, p); }
    function def(kicker, title, sub, date, time, venue, contact, details) { return { kicker: kicker, title: title, sub: sub, date: date, time: time, venue: venue, contact: contact, details: details }; }
    function add(cat, id, name, d, draw, extra) { var o = { cat: cat, id: id, name: name, def: d, draw: draw }; for (var k in extra || {}) o[k] = extra[k]; T.push(o); }
    var TEL = "+232 00 000000";

    add("Music", "release", "New Single", def("Out now", "No Wahala", "The new single by DJ Kemo", "Friday 8 January", "", "All streaming platforms", "Bookings: " + TEL, "Stream, share and support"), function (x, d) {
      bg(x, ["#14051f", "#3b0a57", "#0a0a14"]);
      disc(x, "#0b0b0d", 760, 470, 330); for (var r = 130; r < 325; r += 14) ring(x, "rgba(255,255,255,.08)", 2, 760, 470, r);
      disc(x, "#ff2e88", 760, 470, 105); disc(x, "#0b0b0d", 760, 470, 14);
      photoIn(x, d, 70, 150, 640, 640, "soft", ["#ff2e88", "#ffb000"]); x.strokeStyle = "#fff"; x.lineWidth = 6; rrect(x, 70, 150, 640, 640, 40); x.stroke();
      t(x, up(d.kicker), 55, { f: S(800), s: 46, c: "#ffd23f" });
      t(x, up(d.title), 815, { f: BIG, s: 170, c: "#fff", n: 2, h: 210, lh: 1.12 });
      t(x, d.sub, 1005, { f: HAND, s: 52, c: "#ff7ab8" });
      info(x, d, { y: 1082, a: "#ffd23f", f: "#fff", m: "#bda9cc" });
    });
    add("Music", "concert", "Live Concert", def("One night only", "Live In Concert", "Princess Ami and The Band", "Saturday 16 January", "8:00 PM", "National Stadium, Freetown", "Tickets: " + TEL, ""), function (x, d) {
      photoIn(x, d, 0, 0, W, FH, "rect", ["#10002b", "#5a189a"]);
      shade(x, ["rgba(10,0,30,.65)", "rgba(10,0,30,0)", "rgba(10,0,30,.6)", "rgba(10,0,30,.98)"]);
      x.save(); x.globalCompositeOperation = "lighter"; poly(x, "rgba(0,200,255,.16)", [80, 0, 180, 0, 650, FH, 260, FH]); poly(x, "rgba(255,0,140,.16)", [900, 0, 1000, 0, 820, FH, 430, FH]); x.restore();
      t(x, up(d.kicker), 60, { f: S(800), s: 40, c: "#00e5ff" });
      t(x, up(d.title), 760, { f: BIG, s: 185, c: "#fff", n: 2, h: 290, lh: 1.12 });
      box(x, "#ff007f", 120, 1038, 840, 80, 12); t(x, d.sub, 1056, { f: S(800), s: 40, c: "#fff", w: 800 });
      info(x, d, { y: 1142, a: "#ffe45e", f: "#fff", m: "#c9c0e8" });
    });
    add("Music", "club", "DJ Club Night", def("The weekend starts here", "Neon Night", "Music by DJ Flash", "Friday 22 January", "10:00 PM", "Aberdeen Beach Road", "VIP: " + TEL, "Ladies free before midnight"), function (x, d) {
      solid(x, "#07010f"); x.strokeStyle = "rgba(255,0,200,.35)"; x.lineWidth = 2;
      for (var i = -12; i <= 12; i++) { x.beginPath(); x.moveTo(540 + i * 30, 900); x.lineTo(540 + i * 240, FH); x.stroke(); }
      for (var y = 900, s = 14; y < FH; y += s, s *= 1.3) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); }
      x.save(); x.shadowColor = "#ff00c8"; x.shadowBlur = 45; ring(x, "#ff00c8", 12, 540, 470, 318); x.shadowColor = "#00f0ff"; ring(x, "#00f0ff", 6, 540, 470, 350); x.restore();
      photoIn(x, d, 236, 166, 608, 608, "circle", ["#3a0ca3", "#f72585"]);
      t(x, up(d.kicker), 45, { f: S(700), s: 34, c: "#00f0ff" });
      x.save(); x.shadowColor = "#ff00c8"; x.shadowBlur = 30; t(x, up(d.title), 830, { f: BIG, s: 160, c: "#fff" }); x.restore();
      t(x, d.sub, 1030, { f: HAND, s: 56, c: "#ff8ae2" });
      info(x, d, { y: 1110, a: "#00f0ff", f: "#fff", m: "#cbb8ff" });
    });
    add("Music", "festival", "Afro Festival", def("Freetown presents", "Afro Vibes Festival", "Music, dance, food and culture", "Saturday 6 February", "2:00 PM", "Lumley Beach, Freetown", "Info: " + TEL, ""), function (x, d) {
      solid(x, "#ff7a00"); rays(x, 540, 560, "#ffb703", 14);
      disc(x, "#1b4332", 540, 560, 360); photoIn(x, d, 210, 230, 660, 660, "circle", ["#d00000", "#ffba08"]);
      var c = ["#d00000", "#ffba08", "#1b4332", "#fff"]; for (var i = 0; i < 18; i++) { poly(x, c[i % 4], [i * 60, 0, i * 60 + 60, 0, i * 60 + 30, 55]); poly(x, c[(i + 2) % 4], [i * 60, FH, i * 60 + 60, FH, i * 60 + 30, FH - 55]); }
      t(x, up(d.kicker), 85, { f: S(800), s: 40, c: "#1b0b00" });
      box(x, "#1b0b00", 50, 850, 980, 440, 30);
      t(x, up(d.title), 872, { f: BIG, s: 110, c: "#ffba08", w: 920, n: 2, h: 190, lh: 1.12 });
      t(x, d.sub, 1066, { f: S(600), s: 32, c: "#fff", w: 920 });
      info(x, d, { y: 1122, w: 920, a: "#ffba08", f: "#fff", m: "#d8c3a5" });
    });
    add("Music", "gospel", "Gospel Praise", def("A night of worship", "Praise Concert", "Featuring the Voices of Grace Choir", "Sunday 14 February", "5:00 PM", "Freetown", "Info: " + TEL, "Entry is free"), function (x, d) {
      bg(x, ["#3b1d00", "#a35a00", "#1a0b00"]); rays(x, 540, 120, "rgba(255,226,150,.13)", 20);
      t(x, up(d.kicker), 55, { f: S(700), s: 34, c: "#ffe8b0" });
      t(x, d.title, 110, { f: HAND, s: 150, c: "#fff" });
      photoIn(x, d, 190, 330, 700, 640, "arch", ["#ffd166", "#9c6644"]);
      t(x, d.sub, 1000, { f: FINE, s: 46, c: "#ffd166", n: 2, h: 110 });
      info(x, d, { y: 1125, a: "#fff1c1", f: "#fff", m: "#e3c99a" });
    });

    add("Football", "match", "Match Day VS", def("Match day", "Lions FC", "Sharks FC", "Saturday 30 January", "4:00 PM", "Siaka Stevens Stadium", "Tickets: " + TEL, "League fixture"), function (x, d) {
      solid(x, "#0a1f44"); poly(x, "#b00020", [640, 0, W, 0, W, FH, 440, FH]);
      for (var i = 0; i < 9; i++) poly(x, "rgba(255,255,255,.05)", [i * 160 - 300, FH, i * 160 - 230, FH, i * 160 + 260, 0, i * 160 + 190, 0]);
      t(x, up(d.kicker), 50, { f: BIG, s: 120, c: "#fff" });
      photoIn(x, d, 50, 260, 460, 520, "soft", ["#1d4ed8", "#0b132b"]);
      photoIn(x, { img: d.img2, zoom: 1, pos: .35 }, 570, 260, 460, 520, "soft", ["#ef233c", "#3d0000"]);
      disc(x, "#ffd60a", 540, 520, 96); t(x, "VS", 462, { f: BIG, s: 88, c: "#111" });
      t(x, up(d.title), 800, { f: BIG, s: 64, c: "#fff", x: 280, w: 450, n: 2, h: 160, lh: 1.14 });
      t(x, up(d.sub), 800, { f: BIG, s: 64, c: "#fff", x: 800, w: 450, n: 2, h: 160, lh: 1.14 });
      box(x, "rgba(0,0,0,.55)", 60, 985, 960, 320, 24);
      info(x, d, { y: 1005, w: 900, a: "#ffd60a", f: "#fff", m: "#cbd5e1" });
    }, { photo2: true, labels: { kicker: "Small top line", title: "Home team", sub: "Away team", photo: "Home team photo or badge" } });
    add("Football", "player", "Player Spotlight", def("Player spotlight", "Mohamed Koroma", "Forward  \u2022  Lions FC", "Season 2026/27", "", "Goals 14  \u2022  Assists 9", "", "Speed, skill and heart"), function (x, d) {
      bg(x, ["#001233", "#0353a4", "#000814"]);
      x.save(); x.strokeStyle = "rgba(255,255,255,.16)"; x.lineWidth = 6; ring(x, x.strokeStyle, 6, 540, 620, 420); x.strokeRect(60, 60, 960, 1230); x.restore();
      photoIn(x, d, 150, 170, 780, 800, "rect", ["#0466c8", "#001845"]);
      x.fillStyle = grad(x, 0, 700, 0, 975, ["rgba(0,8,20,0)", "#000814"]); x.fillRect(150, 700, 780, 275);
      box(x, "#ffd60a", 0, 80, 720, 74); t(x, up(d.kicker), 96, { f: S(800), s: 36, c: "#001233", x: 360, w: 660 });
      t(x, up(d.title), 860, { f: BIG, s: 120, c: "#fff", n: 2, h: 230, lh: 1.12 });
      t(x, d.sub, 1095, { f: S(700), s: 40, c: "#ffd60a" });
      info(x, d, { y: 1155, a: "#8ecdf7", f: "#fff", m: "#c5d8f0" });
    }, { labels: { title: "Player name", sub: "Position and club", venue: "Stats", date: "Season" } });
    add("Football", "motm", "Man of the Match", def("Man of the match", "Ibrahim Sesay", "Lions FC 3 - 1 Sharks FC", "Saturday 30 January", "", "Two goals and one assist", "", "What a performance"), function (x, d) {
      solid(x, "#06130c"); dots(x, 9, 220, ["rgba(255,215,90,.55)", "rgba(255,255,255,.3)"], 4);
      photoIn(x, d, 90, 210, 900, 720, "soft", ["#2d6a4f", "#081c15"]); x.strokeStyle = "#e9c46a"; x.lineWidth = 8; rrect(x, 90, 210, 900, 720, 40); x.stroke();
      t(x, up(d.kicker), 60, { f: BIG, s: 92, c: "#e9c46a" });
      for (var i = 0; i < 3; i++) star(x, "#e9c46a", 460 + i * 80, 930, i === 1 ? 52 : 36);
      t(x, up(d.title), 1000, { f: BIG, s: 92, c: "#fff" });
      t(x, d.sub, 1115, { f: S(800), s: 38, c: "#74c69d" });
      info(x, d, { y: 1170, a: "#e9c46a", f: "#fff", m: "#b7d3c4" });
    }, { labels: { title: "Player name", sub: "Final score", venue: "Performance" } });
    add("Football", "signing", "New Signing", def("Official", "Welcome Abu", "Lions FC complete the signing of Abu Bangura", "", "", "Midfielder  \u2022  Two year deal", "", "#WelcomeAbu"), function (x, d) {
      solid(x, "#f8f9fa"); poly(x, "#c1121f", [0, 0, 620, 0, 330, FH, 0, FH]); poly(x, "#111", [620, 0, 700, 0, 410, FH, 330, FH]);
      photoIn(x, d, 170, 200, 740, 780, "soft", ["#c1121f", "#111111"]);
      box(x, "#111", 690, 60, 330, 90, 45); t(x, up(d.kicker), 80, { f: S(800), s: 40, c: "#fff", x: 855, w: 290 });
      box(x, "#fff", 60, 930, 960, 370, 28);
      t(x, up(d.title), 950, { f: BIG, s: 110, c: "#c1121f", w: 900 });
      t(x, d.sub, 1100, { f: S(700), s: 34, c: "#111", w: 880, n: 2, h: 90 });
      info(x, d, { y: 1195, w: 880, a: "#c1121f", f: "#111", m: "#555" });
    }, { labels: { title: "Headline", sub: "Announcement", venue: "Role and deal" } });
    add("Football", "cup", "Tournament", def("Register your team", "Champions Cup", "5-a-side community tournament", "13 to 20 March", "9:00 AM", "Wellington Community Field", "Register: " + TEL, "Trophy and prizes for winners"), function (x, d) {
      bg(x, ["#0b3d20", "#146c38", "#062313"]); ring(x, "rgba(255,255,255,.25)", 6, 540, 760, 230); box(x, "rgba(255,255,255,.25)", 0, 757, W, 6);
      t(x, up(d.kicker), 55, { f: S(800), s: 38, c: "#ffd60a" });
      t(x, up(d.title), 115, { f: BIG, s: 150, c: "#fff", n: 2, h: 280, lh: 1.12 });
      photoIn(x, d, 120, 420, 840, 520, "soft", ["#2a9d4b", "#0b3d20"]);
      x.fillStyle = "#ffd60a"; x.beginPath(); x.moveTo(850, 870); x.quadraticCurveTo(860, 1000, 920, 1000); x.quadraticCurveTo(980, 1000, 990, 870); x.fill(); box(x, "#ffd60a", 908, 995, 24, 50); box(x, "#ffd60a", 875, 1042, 90, 20, 6); ring(x, "#ffd60a", 10, 850, 910, 28); ring(x, "#ffd60a", 10, 990, 910, 28);
      t(x, d.sub, 975, { f: S(700), s: 36, c: "#fff", x: 450, w: 720, n: 2, h: 90 });
      info(x, d, { y: 1090, a: "#ffd60a", f: "#fff", m: "#bfe3cb" });
    });

    add("Occasions", "xmas", "Christmas", def("Season's greetings", "Merry Christmas", "With love from our family to yours", "25 December", "", "", "", "Peace, joy and good health"), function (x, d) {
      bg(x, ["#7a0010", "#b3001b", "#3d0008"]); dots(x, 4, 260, ["rgba(255,255,255,.8)", "rgba(255,255,255,.4)"], 4);
      [[110, 1], [970, 1]].forEach(function (p) { [0, 1, 2].forEach(function (i) { poly(x, "#0b5d2a", [p[0], 930 + i * 80, p[0] - 90 - i * 25, 1070 + i * 90, p[0] + 90 + i * 25, 1070 + i * 90]); }); star(x, "#ffd166", p[0], 915, 34); });
      t(x, up(d.kicker), 60, { f: S(700), s: 34, c: "#ffd166" });
      t(x, d.title, 120, { f: HAND, s: 160, c: "#fff" });
      ring(x, "#0b5d2a", 40, 540, 640, 318); for (var i = 0; i < 16; i++) disc(x, i % 2 ? "#ffd166" : "#e5383b", 540 + Math.cos(i * .3927) * 318, 640 + Math.sin(i * .3927) * 318, 15);
      photoIn(x, d, 240, 340, 600, 600, "circle", ["#0b5d2a", "#ffd166"]);
      t(x, d.sub, 1010, { f: FINE, s: 44, c: "#fff", w: 720, n: 2, h: 110 });
      info(x, d, { y: 1130, w: 700, a: "#ffd166", f: "#fff", m: "#ffd9dd" });
    });
    add("Occasions", "newyear", "New Year", def("Cheers to a new beginning", "Happy New Year", "2027", "Thursday 31 December", "Till dawn", "Freetown", "", "New goals. New wins."), function (x, d) {
      bg(x, ["#02010a", "#141a46", "#02010a"]);
      [[190, 230, "#ffd60a"], [880, 190, "#4cc9f0"], [920, 720, "#f72585"], [130, 760, "#80ffdb"]].forEach(function (f) { for (var i = 0; i < 28; i++) { var a = i * Math.PI / 14, r = i % 2 ? 150 : 105; x.strokeStyle = f[2]; x.lineWidth = 4; x.beginPath(); x.moveTo(f[0] + Math.cos(a) * 35, f[1] + Math.sin(a) * 35); x.lineTo(f[0] + Math.cos(a) * r, f[1] + Math.sin(a) * r); x.stroke(); disc(x, f[2], f[0] + Math.cos(a) * r, f[1] + Math.sin(a) * r, 6); } });
      t(x, up(d.kicker), 55, { f: S(700), s: 32, c: "#ffe8a3" });
      t(x, d.title, 130, { f: HAND, s: 130, c: "#fff" });
      photoIn(x, d, 270, 320, 540, 540, "circle", ["#ffd60a", "#7209b7"]); ring(x, "#ffd60a", 10, 540, 590, 280);
      t(x, d.sub, 885, { f: BIG, s: 180, c: "#ffd60a" });
      info(x, d, { y: 1120, a: "#4cc9f0", f: "#fff", m: "#c9d1ff" });
    });
    add("Occasions", "independence", "Independence Day", def("Sierra Leone", "Happy Independence", "Unity  \u2022  Freedom  \u2022  Justice", "27 April", "", "", "", "One country, one people"), function (x, d) {
      box(x, "#1eb53a", 0, 0, W, 450); box(x, "#fff", 0, 450, W, 450); box(x, "#0072c6", 0, 900, W, 450);
      disc(x, "#fff", 540, 640, 354); photoIn(x, d, 204, 304, 672, 672, "circle", ["#1eb53a", "#0072c6"]);
      t(x, up(d.kicker), 50, { f: BIG, s: 100, c: "#fff" });
      t(x, d.title, 170, { f: HAND, s: 100, c: "#fff" });
      t(x, d.sub, 1030, { f: BIG, s: 62, c: "#fff" });
      info(x, d, { y: 1145, a: "#fff", f: "#fff", m: "#dbeeff" });
    });
    add("Occasions", "eid", "Eid Mubarak", def("Blessings to you and yours", "Eid Mubarak", "May your prayers be accepted", "", "", "", "", "From our home to yours"), function (x, d) {
      bg(x, ["#04302a", "#0b6e5a", "#03201c"]); for (var i = 0; i < 40; i++) { var r = rnd(i * 13 + 5); star(x, "rgba(240,200,90,.55)", r() * W, r() * 420, 6 + r() * 12); }
      disc(x, "#f0c85a", 880, 190, 105); disc(x, "#063d34", 925, 165, 92);
      t(x, up(d.kicker), 70, { f: S(700), s: 30, c: "#f0c85a", x: 400, w: 640 });
      t(x, d.title, 140, { f: HAND, s: 140, c: "#fff", x: 440, w: 760 });
      x.fillStyle = "#f0c85a"; x.beginPath(); x.moveTo(224, 1000); x.lineTo(224, 660); x.arc(540, 660, 316, Math.PI, 0); x.lineTo(856, 1000); x.fill();
      photoIn(x, d, 240, 360, 600, 626, "arch", ["#0b6e5a", "#f0c85a"]);
      t(x, d.sub, 1040, { f: FINE, s: 44, c: "#fff", n: 2, h: 110 });
      info(x, d, { y: 1160, a: "#f0c85a", f: "#fff", m: "#bfe0d6" });
    });
    add("Occasions", "naming", "Naming Ceremony", def("Naming ceremony", "Baby Isatu", "Daughter of Mr. and Mrs. Kamara", "Saturday 9 January", "10:00 AM", "Kissy, Freetown", "Info: " + TEL, "Come and celebrate with us"), function (x, d) {
      bg(x, ["#ffe5ec", "#e0f4ff", "#fff8e1"]); dots(x, 12, 70, ["rgba(255,143,171,.45)", "rgba(116,198,240,.45)", "rgba(255,209,102,.55)"], 30);
      t(x, up(d.kicker), 70, { f: S(800), s: 40, c: "#3d5a80" });
      t(x, d.title, 140, { f: HAND, s: 150, c: "#d6336c" });
      disc(x, "#fff", 540, 620, 300); photoIn(x, d, 260, 340, 560, 560, "circle", ["#ffc2d1", "#a2d2ff"]);
      t(x, d.sub, 960, { f: FINE, s: 42, c: "#293241", n: 2, h: 110 });
      info(x, d, { y: 1085, a: "#d6336c", f: "#293241", m: "#5c677d" });
    }, { labels: { title: "Baby's name", sub: "Parents" } });
    add("Occasions", "memorial", "In Loving Memory", def("In loving memory", "Pa Joseph Conteh", "1950 - 2026", "Funeral: Friday 15 January", "10:00 AM", "St. John's Church, Freetown", "Family contact: " + TEL, "Forever in our hearts"), function (x, d) {
      bg(x, ["#15171c", "#2b2f38", "#0c0d10"]); x.strokeStyle = "#c9b27c"; x.lineWidth = 3; x.strokeRect(46, 46, 988, 1258);
      t(x, up(d.kicker), 100, { f: S(600), s: 36, c: "#c9b27c" });
      photoIn(x, d, 270, 180, 540, 590, "arch", ["#4a4e58", "#22252c"]);
      t(x, d.title, 800, { f: FINE, s: 68, c: "#fff", w: 880, n: 2, h: 130 });
      t(x, d.sub, 940, { f: S(400), s: 34, c: "#c9b27c" });
      info(x, d, { y: 1008, w: 880, a: "#e6d5a8", f: "#fff", m: "#a9adb8" });
    }, { labels: { title: "Name", sub: "Years" } });
    add("Occasions", "love", "Love and Romance", def("For someone special", "I Love You", "Every day with you is a gift", "14 February", "", "", "", "Forever yours"), function (x, d) {
      bg(x, ["#ff758f", "#c9184a", "#590d22"]);
      function heart(cx, cy, s, c) { x.fillStyle = c; x.beginPath(); x.moveTo(cx, cy + s * .9); x.bezierCurveTo(cx - s * 1.5, cy - s * .2, cx - s * .65, cy - s * 1.1, cx, cy - s * .35); x.bezierCurveTo(cx + s * .65, cy - s * 1.1, cx + s * 1.5, cy - s * .2, cx, cy + s * .9); x.fill(); }
      var r = rnd(31); for (var i = 0; i < 40; i++) heart(r() * W, r() * FH, 10 + r() * 36, "rgba(255,255,255,.2)");
      t(x, up(d.kicker), 70, { f: S(700), s: 32, c: "#ffe3ea" });
      t(x, d.title, 130, { f: HAND, s: 160, c: "#fff" });
      photoIn(x, d, 230, 340, 620, 620, "soft", ["#ffb3c1", "#a4133c"]); heart(850, 950, 80, "#fff0f3");
      t(x, d.sub, 1060, { f: FINE, s: 44, c: "#fff", n: 2, h: 100 });
      info(x, d, { y: 1175, a: "#ffd6de", f: "#fff", m: "#ffc2cf" });
    });

    add("Business", "food", "Food and Menu", def("Taste of home", "Sweet Kitchen", "Jollof rice, cassava leaves and grills", "Open daily", "8AM - 9PM", "Congo Cross, Freetown", "Order: " + TEL, "Free delivery nearby"), function (x, d) {
      solid(x, "#1c1008"); disc(x, "#e85d04", 960, 120, 330); disc(x, "#ffba08", 70, 1010, 190);
      t(x, up(d.kicker), 70, { f: S(800), s: 34, c: "#ffba08", x: 70, al: "left", w: 600 });
      t(x, up(d.title), 130, { f: BIG, s: 130, c: "#fff", x: 70, al: "left", w: 940, n: 2, h: 250, lh: 1.12 });
      disc(x, "#fff", 540, 680, 316); photoIn(x, d, 244, 384, 592, 592, "circle", ["#f48c06", "#9d0208"]);
      t(x, d.sub, 1020, { f: HAND, s: 52, c: "#ffd9a0", n: 2, h: 100 });
      info(x, d, { y: 1130, a: "#ffba08", f: "#fff", m: "#cbb8a9" });
    });
    add("Business", "salon", "Salon and Barber", def("Look sharp", "Fresh Cuts Studio", "Haircuts  \u2022  Braids  \u2022  Nails", "Monday to Saturday", "8AM - 8PM", "Lumley, Freetown", "Book: " + TEL, "10% off your first visit"), function (x, d) {
      solid(x, "#111"); photoIn(x, d, 420, 0, 660, 900, "rect", ["#3a3a3a", "#0f0f0f"]);
      x.fillStyle = grad(x, 420, 0, 700, 0, ["#111", "rgba(17,17,17,0)"]); x.fillRect(420, 0, 280, 900);
      for (var i = 0; i < 22; i++) poly(x, ["#d00000", "#fff", "#1d4ed8"][i % 3], [0, i * 70 - 60, 46, i * 70 - 100, 46, i * 70 - 40, 0, i * 70]);
      t(x, up(d.kicker), 90, { f: S(800), s: 36, c: "#e0aa3e", x: 90, al: "left", w: 420 });
      t(x, up(d.title), 160, { f: BIG, s: 130, c: "#fff", x: 90, al: "left", w: 500, n: 3, h: 520, lh: 1.12 });
      box(x, "#e0aa3e", 0, 900, W, 90); t(x, d.sub, 920, { f: S(800), s: 40, c: "#111" });
      info(x, d, { y: 1025, a: "#e0aa3e", f: "#fff", m: "#aaa" });
    });
    add("Business", "fashion", "Fashion Drop", def("New collection", "Style Season", "African prints, made in Salone", "From 1 March", "", "Wilkinson Road, Freetown", "DM or call: " + TEL, "Custom orders welcome"), function (x, d) {
      solid(x, "#efe6dc"); photoIn(x, d, 90, 90, 900, 900, "rect", ["#c97b4a", "#6b3f2a"]);
      x.strokeStyle = "#1a1a1a"; x.lineWidth = 3; x.strokeRect(60, 60, 960, 1230);
      box(x, "#1a1a1a", 90, 90, 440, 70); t(x, up(d.kicker), 108, { f: S(700), s: 30, c: "#efe6dc", x: 310, w: 400 });
      box(x, "#efe6dc", 140, 850, 800, 170); t(x, d.title, 870, { f: FINE, s: 100, c: "#1a1a1a", w: 760 });
      t(x, d.sub, 1050, { f: HAND, s: 52, c: "#8a4b2a" });
      info(x, d, { y: 1100, w: 880, a: "#8a4b2a", f: "#1a1a1a", m: "#6d625a" });
    });
    add("Business", "hiring", "We Are Hiring", def("Join our team", "We Are Hiring", "Graphic designers and web developers", "Apply by 31 January", "", "Freetown", "Email: jobs@example.com", "Send your CV and samples of your work"), function (x, d) {
      solid(x, "#3a0ca3"); disc(x, "#4361ee", 1000, 150, 380); disc(x, "#4cc9f0", 0, 1330, 260);
      t(x, up(d.kicker), 80, { f: S(800), s: 36, c: "#4cc9f0", x: 80, al: "left", w: 560 });
      t(x, up(d.title), 150, { f: BIG, s: 170, c: "#fff", x: 80, al: "left", w: 620, n: 3, h: 560, lh: 1.12 });
      photoIn(x, d, 640, 240, 380, 480, "soft", ["#f72585", "#7209b7"]);
      box(x, "#fff", 80, 760, 920, 220, 30); t(x, d.sub, 800, { f: S(800), s: 52, c: "#3a0ca3", w: 840, n: 2, h: 150 });
      info(x, d, { y: 1030, a: "#ffd60a", f: "#fff", m: "#d5ccff" });
    });
    add("Business", "seminar", "Motivational Seminar", def("Free seminar", "Rise And Lead", "Speaker: Your Name Here", "Saturday 27 February", "11:00 AM", "Freetown", "Register: " + TEL, "Limited seats. Come early."), function (x, d) {
      solid(x, "#0d0d0d"); photoIn(x, d, 0, 0, W, 850, "rect", ["#333333", "#0d0d0d"]);
      x.fillStyle = grad(x, 0, 420, 0, 850, ["rgba(13,13,13,0)", "#0d0d0d"]); x.fillRect(0, 420, W, 432);
      box(x, "#ffc300", 70, 70, 370, 70, 8); t(x, up(d.kicker), 87, { f: S(800), s: 32, c: "#0d0d0d", x: 255, w: 340 });
      t(x, up(d.title), 690, { f: BIG, s: 170, c: "#ffc300", n: 2, h: 320, lh: 1.12 });
      t(x, d.sub, 1030, { f: S(700), s: 40, c: "#fff" });
      info(x, d, { y: 1100, a: "#ffc300", f: "#fff", m: "#aaa" });
    });
    /* ---------- second batch: 24 more layouts ---------- */
    function tag(x, c, fc, s, X, Y, w) { box(x, c, X, Y, w, 68, 34); t(x, up(s), Y + 18, { f: S(800), s: 30, c: fc, x: X + w / 2, w: w - 40 }); }
    function frame(x, c, lw, m) { x.strokeStyle = c; x.lineWidth = lw; x.strokeRect(m, m, W - 2 * m, FH - 2 * m); }
    function tilt(x, cx, cy, a, f) { x.save(); x.translate(cx, cy); x.rotate(a); f(); x.restore(); }

    add("Music", "album", "Album Cover", def("The debut album", "Freetown Stories", "Kemo B", "Out 5 February", "", "All streaming platforms", "Bookings: " + TEL, "12 new tracks"), function (x, d) {
      solid(x, "#e8e2d5"); photoIn(x, d, 90, 90, 900, 900, "rect", ["#1b263b", "#e0a100"]);
      disc(x, "#111", 900, 840, 140); ring(x, "#555", 3, 900, 840, 105); ring(x, "#555", 3, 900, 840, 72); disc(x, "#e63946", 900, 840, 40);
      t(x, up(d.kicker), 34, { f: S(800), s: 30, c: "#111" });
      t(x, up(d.title), 1010, { f: BIG, s: 100, c: "#111", x: 90, al: "left", w: 900 });
      t(x, d.sub, 1128, { f: S(700), s: 40, c: "#e63946", x: 90, al: "left", w: 900 });
      info(x, d, { y: 1188, x: 90, align: "left", w: 900, a: "#111", f: "#333", m: "#666" });
    });
    add("Music", "openmic", "Spoken Word Night", def("Open mic", "Words On Fire", "Poetry and spoken word", "Friday 29 January", "6:00 PM", "Freetown", "Sign up: " + TEL, "Come with your voice"), function (x, d) {
      solid(x, "#120c08"); var g = x.createRadialGradient(540, 420, 40, 540, 420, 620); g.addColorStop(0, "rgba(255,190,90,.55)"); g.addColorStop(1, "rgba(255,190,90,0)"); x.fillStyle = g; x.fillRect(0, 0, W, FH);
      t(x, up(d.kicker), 60, { f: S(800), s: 36, c: "#ffbe5a" });
      photoIn(x, d, 220, 150, 640, 640, "circle", ["#7f4f24", "#201008"]); ring(x, "#ffbe5a", 6, 540, 470, 340);
      box(x, "#d9d9d9", 505, 650, 70, 120, 35); box(x, "#8d8d8d", 532, 765, 16, 90); box(x, "#8d8d8d", 480, 850, 120, 14, 7);
      t(x, d.title, 885, { f: HAND, s: 140, c: "#fff" });
      t(x, d.sub, 1050, { f: FINE, s: 40, c: "#ffbe5a" });
      info(x, d, { y: 1120, a: "#ffbe5a", f: "#fff", m: "#bfa98f" });
    });
    add("Music", "mixtape", "Retro Mixtape", def("Side A", "Salone Mixtape", "Mixed by DJ Flash", "Out this Friday", "", "Free download", "Bookings: " + TEL, "Play it loud"), function (x, d) {
      solid(x, "#2ec4b6"); for (var i = 0; i < 6; i++) box(x, ["#ff9f1c", "#e71d36", "#011627"][i % 3], 0, 20 + i * 18, W, 12);
      box(x, "#011627", 70, 240, 940, 590, 40); box(x, "#fdfffc", 120, 290, 840, 380, 18);
      t(x, up(d.title), 310, { f: BIG, s: 92, c: "#e71d36", w: 780 });
      photoIn(x, d, 340, 430, 400, 210, "soft", ["#ff9f1c", "#e71d36"]);
      [[230, 535], [850, 535]].forEach(function (p) { disc(x, "#011627", p[0], p[1], 80); ring(x, "#fdfffc", 14, p[0], p[1], 45); });
      poly(x, "#2b3a4a", [230, 830, 310, 720, 770, 720, 850, 830]);
      t(x, up(d.kicker), 150, { f: BIG, s: 66, c: "#011627" });
      t(x, d.sub, 880, { f: HAND, s: 76, c: "#011627" });
      box(x, "#011627", 60, 1010, 960, 300, 24);
      info(x, d, { y: 1035, w: 880, a: "#ff9f1c", f: "#fff", m: "#a9c6c2" });
    });

    add("Football", "fixtures", "Fixtures List", def("This weekend", "League Fixtures", "Lions v Sharks  |  Eagles v Stars  |  United v City  |  Rangers v Kings", "Saturday 30 January", "From 2:00 PM", "Community Field", "Info: " + TEL, "Come and support"), function (x, d) {
      bg(x, ["#04122e", "#0d2f6e"]); photoIn(x, d, 0, 0, W, 430, "rect", ["#1d4ed8", "#04122e"]);
      x.fillStyle = grad(x, 0, 150, 0, 432, ["rgba(4,18,46,0)", "#04122e"]); x.fillRect(0, 150, W, 282);
      t(x, up(d.kicker), 250, { f: S(800), s: 36, c: "#5cf20a" }); t(x, up(d.title), 300, { f: BIG, s: 120, c: "#fff" });
      String(d.sub).split("|").filter(function (s) { return s.trim(); }).slice(0, 5).forEach(function (s, i) { box(x, i % 2 ? "#132b5c" : "#fff", 90, 480 + i * 115, 900, 96, 14); t(x, up(s.trim()), 505 + i * 115, { f: BIG, s: 46, c: i % 2 ? "#fff" : "#04122e", w: 840 }); });
      info(x, d, { y: 1085, a: "#5cf20a", f: "#fff", m: "#b7c7e8" });
    }, { labels: { sub: "Matches (separate with |)" } });
    add("Football", "fulltime", "Full Time Score", def("Full time", "3 - 1", "Lions FC  v  Sharks FC", "Saturday 30 January", "", "Siaka Stevens Stadium", "", "Goals: Sesay (2), Kamara"), function (x, d) {
      photoIn(x, d, 0, 0, W, FH, "rect", ["#14532d", "#052e16"]); shade(x, ["rgba(0,0,0,.2)", "rgba(0,0,0,.25)", "rgba(0,0,0,.85)", "#000"]);
      tag(x, "#e11d48", "#fff", d.kicker, 370, 70, 340);
      t(x, d.title, 700, { f: BIG, s: 280, c: "#fff" }); box(x, "#facc15", 240, 1010, 600, 8);
      t(x, up(d.sub), 1040, { f: BIG, s: 58, c: "#facc15" });
      info(x, d, { y: 1135, a: "#fff", f: "#eee", m: "#cfcfcf" });
    }, { labels: { title: "Score", sub: "Teams", details: "Scorers" } });
    add("Football", "lineup", "Starting Line-up", def("Starting line-up", "Lions FC", "Koroma, Bangura, Sesay, Kamara, Conteh, Turay, Mansaray, Kargbo, Jalloh, Fofanah, Cole", "Saturday 30 January", "4:00 PM", "Community Field", "", ""), function (x, d) {
      solid(x, "#0f7a37"); for (var i = 0; i < 10; i += 2) box(x, "#11863d", 0, i * 135, W, 135);
      x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 5; x.strokeRect(70, 230, 940, 880); x.beginPath(); x.moveTo(70, 670); x.lineTo(1010, 670); x.stroke(); ring(x, "rgba(255,255,255,.55)", 5, 540, 670, 120); x.strokeRect(300, 230, 480, 150); x.strokeRect(300, 960, 480, 150);
      t(x, up(d.kicker), 45, { f: S(800), s: 34, c: "#d9f99d" }); t(x, up(d.title), 90, { f: BIG, s: 100, c: "#fff" });
      var n = String(d.sub).split(",").map(function (s) { return s.trim(); }).filter(Boolean), pos = [[540, 1030], [190, 880], [420, 880], [660, 880], [890, 880], [260, 640], [540, 640], [820, 640], [260, 400], [540, 360], [820, 400]];
      pos.forEach(function (p, i) { if (!n[i]) return; disc(x, "#fff", p[0], p[1], 40); t(x, String(i + 1), p[1] - 22, { f: BIG, s: 40, c: "#0f7a37", x: p[0], w: 70 }); box(x, "rgba(0,0,0,.65)", p[0] - 110, p[1] + 48, 220, 46, 10); t(x, n[i], p[1] + 58, { f: S(700), s: 26, c: "#fff", x: p[0], w: 200 }); });
      info(x, d, { y: 1150, a: "#fef08a", f: "#fff", m: "#dcfce7" });
    }, { labels: { title: "Team", sub: "11 players (separate with commas)" } });

    add("Occasions", "polaroid", "Polaroid Birthday", def("Best day ever", "Happy Birthday", "Aminata", "12 March", "", "", "", "Wishing you joy and long life"), function (x, d) {
      solid(x, "#c9a227"); dots(x, 21, 160, ["rgba(255,255,255,.45)", "rgba(0,0,0,.12)"], 7);
      tilt(x, 540, 620, -.045, function () { box(x, "rgba(0,0,0,.25)", -395, -455, 820, 930); box(x, "#fff", -410, -470, 820, 930); photoIn(x, d, -370, -430, 740, 710, "rect", ["#ff9a8b", "#6a5acd"]); txt(x, d.sub, { x: 0, y: 315, w: 720, font: HAND, size: 100, color: "#222", align: "center" }); box(x, "rgba(255,255,255,.6)", -110, -500, 220, 62); });
      t(x, d.title, 50, { f: HAND, s: 100, c: "#2b1700" }); t(x, up(d.kicker), 1110, { f: S(800), s: 32, c: "#2b1700" });
      info(x, d, { y: 1155, a: "#2b1700", f: "#2b1700", m: "#4a3200" });
    }, { labels: { sub: "Name" } });
    add("Occasions", "kids", "Kids Party", def("Party time", "Ibrahim Is 6!", "Games, cake and dancing", "Saturday 20 March", "2:00 PM", "Hill Station, Freetown", "RSVP: " + TEL, "Come dressed to play"), function (x, d) {
      solid(x, "#8ed1fc"); rays(x, 540, 640, "rgba(255,255,255,.25)", 16);
      [["#ff4d6d", 110, 180], ["#ffd60a", 970, 220], ["#7bf1a8", 140, 760], ["#b388ff", 950, 790]].forEach(function (b) { x.strokeStyle = "#345"; x.lineWidth = 3; x.beginPath(); x.moveTo(b[1], b[2] + 90); x.quadraticCurveTo(b[1] + 30, b[2] + 170, b[1], b[2] + 250); x.stroke(); disc(x, b[0], b[1], b[2], 90); disc(x, "rgba(255,255,255,.45)", b[1] - 28, b[2] - 30, 22); });
      t(x, up(d.kicker), 60, { f: BIG, s: 80, c: "#d6006c" }); t(x, up(d.title), 165, { f: BIG, s: 130, c: "#14213d", w: 700 });
      disc(x, "#fff", 540, 660, 306); photoIn(x, d, 254, 374, 572, 572, "circle", ["#ffb703", "#fb5607"]);
      box(x, "#fff", 60, 1000, 960, 320, 40); t(x, d.sub, 1020, { f: HAND, s: 58, c: "#d6006c", w: 900 });
      info(x, d, { y: 1100, w: 900, a: "#14213d", f: "#14213d", m: "#546" });
    });
    add("Occasions", "savedate", "Save The Date", def("Save the date", "Hawa & Musa", "are getting married", "Saturday 24 April", "", "Freetown", "Invitation to follow", ""), function (x, d) {
      photoIn(x, d, 0, 0, W, 820, "rect", ["#a3b18a", "#344e41"]); box(x, "#f6f1e7", 0, 820, W, 530);
      disc(x, "#f6f1e7", 540, 820, 90); t(x, "\u2665", 770, { f: FINE, s: 90, c: "#b5838d", w: 150 });
      t(x, up(d.kicker), 925, { f: S(600), s: 32, c: "#6b705c" }); t(x, d.title, 975, { f: HAND, s: 110, c: "#344e41" });
      t(x, d.sub, 1090, { f: FINE, s: 34, c: "#6b705c" });
      info(x, d, { y: 1138, a: "#344e41", f: "#344e41", m: "#888" });
    }, { labels: { title: "Couple's names" } });
    add("Occasions", "mother", "Mother's Day", def("For the queen of our home", "Thank You Mama", "Your love built everything we are", "Sunday 9 May", "", "", "", "With all our love"), function (x, d) {
      bg(x, ["#fbe4e8", "#f7c8d3"]);
      function flower(cx, cy, r, c) { for (var i = 0; i < 6; i++) disc(x, c, cx + Math.cos(i * 1.047) * r, cy + Math.sin(i * 1.047) * r, r * .75); disc(x, "#ffd166", cx, cy, r * .6); }
      flower(110, 130, 60, "#e5617f"); flower(960, 170, 45, "#fff"); flower(100, 940, 40, "#fff"); flower(970, 920, 65, "#e5617f");
      t(x, up(d.kicker), 90, { f: S(700), s: 30, c: "#9d4159", w: 700 }); t(x, d.title, 140, { f: HAND, s: 120, c: "#7a1f3d", w: 820 });
      photoIn(x, d, 200, 320, 680, 720, "arch", ["#e5989b", "#b5838d"]);
      t(x, d.sub, 1070, { f: FINE, s: 40, c: "#7a1f3d", n: 2, h: 100 });
      info(x, d, { y: 1185, a: "#9d4159", f: "#7a1f3d", m: "#9d6b78" });
    });
    add("Occasions", "ramadan", "Ramadan Kareem", def("Wishing you a blessed month", "Ramadan Kareem", "May your fasting and prayers be accepted", "", "", "", "", "From our family to yours"), function (x, d) {
      bg(x, ["#0b1036", "#22195c", "#4a2f7a"]); dots(x, 33, 140, ["rgba(255,255,255,.7)"], 3);
      [170, 540, 910].forEach(function (lx, i) { var y = i === 1 ? 40 : 120; box(x, "#d4a373", lx - 2, 0, 4, y); poly(x, "#d4a373", [lx - 40, y + 40, lx, y, lx + 40, y + 40]); box(x, "#ffd166", lx - 34, y + 40, 68, 90, 14); poly(x, "#d4a373", [lx - 40, y + 130, lx + 40, y + 130, lx, y + 170]); });
      t(x, d.title, 330, { f: HAND, s: 140, c: "#ffd166" });
      photoIn(x, d, 270, 510, 540, 500, "arch", ["#3c1f7b", "#d4a373"]);
      t(x, up(d.kicker), 1040, { f: S(700), s: 30, c: "#fff" }); t(x, d.sub, 1090, { f: FINE, s: 34, c: "#d9ccff", n: 2, h: 80 });
      info(x, d, { y: 1190, a: "#ffd166", f: "#fff", m: "#c7b8f5" });
    });
    add("Occasions", "easter", "Easter Joy", def("He is risen", "Happy Easter", "Hope, love and new life", "Sunday 28 March", "", "", "", "God bless you"), function (x, d) {
      bg(x, ["#ff9e6d", "#ffd59e", "#fff3d6"]); rays(x, 540, 760, "rgba(255,255,255,.28)", 18);
      t(x, up(d.kicker), 60, { f: S(800), s: 36, c: "#6a2c0f" }); t(x, d.title, 115, { f: HAND, s: 150, c: "#4a1d06" });
      photoIn(x, d, 140, 330, 800, 620, "soft", ["#8ecae6", "#219ebc"]);
      box(x, "#4a1d06", 100, 850, 24, 230); box(x, "#4a1d06", 55, 900, 114, 24); poly(x, "#386641", [0, 1100, 300, 980, 640, 1070, 900, 990, 1080, 1060, 1080, 1350, 0, 1350]);
      t(x, d.sub, 1090, { f: FINE, s: 46, c: "#fff" });
      info(x, d, { y: 1165, a: "#ffd59e", f: "#fff", m: "#dbe8d4" });
    });

    add("Business", "opening", "Grand Opening", def("You are invited", "Grand Opening", "Kamara Supermarket", "Saturday 6 March", "10:00 AM", "Congo Cross, Freetown", "Info: " + TEL, "Opening day discounts"), function (x, d) {
      solid(x, "#8b0000"); frame(x, "#e9c46a", 6, 34);
      poly(x, "#d62828", [0, 250, 500, 330, 500, 400, 0, 330]); poly(x, "#d62828", [1080, 250, 580, 330, 580, 400, 1080, 330]); disc(x, "#e9c46a", 540, 365, 55);
      t(x, up(d.kicker), 70, { f: S(700), s: 32, c: "#e9c46a" }); t(x, up(d.title), 130, { f: BIG, s: 140, c: "#fff" });
      photoIn(x, d, 140, 450, 800, 500, "soft", ["#e76f51", "#6d0000"]);
      t(x, d.sub, 990, { f: FINE, s: 62, c: "#e9c46a", n: 2, h: 120 });
      info(x, d, { y: 1105, a: "#fff", f: "#ffe8c2", m: "#e8b4b4" });
    }, { labels: { sub: "Business name" } });
    add("Business", "pricelist", "Price List", def("Our prices", "Fresh Cuts", "Haircut - Le 50 | Beard trim - Le 30 | Braids - Le 150 | Hair wash - Le 40 | Nails - Le 80", "Open daily", "8AM - 8PM", "Lumley, Freetown", "Book: " + TEL, ""), function (x, d) {
      solid(x, "#faf7f2"); box(x, "#1f2937", 0, 0, W, 420); photoIn(x, d, 700, 60, 320, 320, "circle", ["#f59e0b", "#b45309"]);
      t(x, up(d.kicker), 110, { f: S(800), s: 34, c: "#f59e0b", x: 70, al: "left", w: 580 }); t(x, up(d.title), 170, { f: BIG, s: 120, c: "#fff", x: 70, al: "left", w: 580, n: 2, h: 210, lh: 1.12 });
      String(d.sub).split("|").filter(function (s) { return s.trim(); }).slice(0, 6).forEach(function (s, i) { var p = s.split(" - "), y = 480 + i * 100; t(x, p[0].trim(), y, { f: S(700), s: 40, c: "#1f2937", x: 80, al: "left", w: 600 }); t(x, (p[1] || "").trim(), y, { f: S(800), s: 40, c: "#b45309", x: 1000, al: "right", w: 300 }); box(x, "#d6d3d1", 80, y + 70, 920, 3); });
      info(x, d, { y: 1110, a: "#b45309", f: "#1f2937", m: "#6b7280" });
    }, { labels: { sub: "Items: name - price, separated by |" } });
    add("Business", "repair", "Phone and PC Repair", def("Fast and trusted", "We Fix Phones", "Screens, batteries, charging ports, software", "Monday to Saturday", "8AM - 7PM", "Kissy Road, Freetown", "Call: " + TEL, "Free check before repair"), function (x, d) {
      solid(x, "#051923"); x.strokeStyle = "rgba(0,166,251,.18)"; x.lineWidth = 2; for (var i = 0; i < W; i += 60) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, FH); x.stroke(); } for (var j = 0; j < FH; j += 60) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
      t(x, up(d.kicker), 60, { f: S(800), s: 36, c: "#00a6fb" }); t(x, up(d.title), 120, { f: BIG, s: 140, c: "#fff" });
      box(x, "#00a6fb", 300, 310, 480, 660, 60); photoIn(x, d, 320, 360, 440, 560, "soft", ["#006494", "#003554"]); box(x, "#051923", 480, 325, 120, 18, 9);
      tag(x, "#ffd60a", "#051923", d.details, 190, 940, 700);
      t(x, d.sub, 1035, { f: S(700), s: 34, c: "#bfe6ff", n: 2, h: 90 });
      info(x, { date: d.date, time: d.time, venue: d.venue, contact: d.contact }, { y: 1140, a: "#00a6fb", f: "#fff", m: "#aaa" });
    });
    add("Business", "rent", "House For Rent", def("Now available", "Room For Rent", "Self-contained with water and light", "", "", "Wilberforce, Freetown", "Call: " + TEL, "Ask for price and viewing time"), function (x, d) {
      solid(x, "#fff"); photoIn(x, d, 0, 0, W, 800, "rect", ["#90be6d", "#277da1"]);
      poly(x, "#1d3557", [0, 720, 540, 800, 1080, 720, 1080, 1350, 0, 1350]); tag(x, "#e63946", "#fff", d.kicker, 60, 60, 420);
      t(x, up(d.title), 840, { f: BIG, s: 120, c: "#fff" }); t(x, d.sub, 1000, { f: S(700), s: 38, c: "#a8dadc", n: 2, h: 95 });
      info(x, d, { y: 1120, a: "#ffd166", f: "#fff", m: "#c5d5ea" });
    });

    add("School", "openday", "School Open Day", def("Admissions open", "Open Day", "Bright Future Academy", "Saturday 13 March", "9:00 AM", "Waterloo", "Info: " + TEL, "Nursery, primary and secondary"), function (x, d) {
      solid(x, "#fff8e7"); box(x, "#1d4e89", 0, 0, W, 130); t(x, up(d.kicker), 40, { f: S(800), s: 40, c: "#ffd166" });
      t(x, up(d.title), 175, { f: BIG, s: 190, c: "#1d4e89" });
      photoIn(x, d, 70, 430, 940, 500, "soft", ["#4895ef", "#1d4e89"]);
      for (var i = 0; i < 9; i++) { var px = 80 + i * 108; box(x, ["#ef476f", "#ffd166", "#06d6a0"][i % 3], px, 950, 80, 24); poly(x, "#f4a261", [px, 974, px + 80, 974, px + 40, 1006]); }
      t(x, d.sub, 1030, { f: FINE, s: 52, c: "#ef476f", n: 2, h: 100 });
      info(x, d, { y: 1125, a: "#1d4e89", f: "#14213d", m: "#667" });
    }, { labels: { sub: "School name" } });
    add("School", "classes", "Extra Classes", def("Holiday classes", "Pass Your Exams", "Maths, English, Science and ICT", "Starts 5 April", "3PM - 6PM", "Freetown", "Register: " + TEL, "NPSE, BECE and WASSCE students"), function (x, d) {
      solid(x, "#8b5e34"); box(x, "#21413a", 40, 40, 1000, 1270, 10); x.strokeStyle = "rgba(255,255,255,.2)"; x.lineWidth = 2; x.strokeRect(70, 70, 940, 1210);
      t(x, d.kicker, 100, { f: HAND, s: 80, c: "#ffe8a3" }); t(x, up(d.title), 215, { f: BIG, s: 130, c: "#fff", w: 880, n: 2, h: 280, lh: 1.14 });
      photoIn(x, d, 190, 520, 700, 420, "soft", ["#40916c", "#1b4332"]);
      t(x, d.sub, 960, { f: HAND, s: 56, c: "#a7f3d0", w: 880, n: 2, h: 100 });
      info(x, d, { y: 1070, w: 880, a: "#ffe8a3", f: "#fff", m: "#b7d3c4" });
    });
    add("School", "results", "Exam Success", def("Congratulations", "Fatmata Sesay", "Excellent WASSCE results", "Class of 2027", "", "", "", "Your hard work has paid off"), function (x, d) {
      bg(x, ["#10002b", "#3c096c"]); var r = rnd(55); for (var i = 0; i < 60; i++) star(x, "rgba(255,214,10,.5)", r() * W, r() * FH, 6 + r() * 14);
      t(x, up(d.kicker), 70, { f: BIG, s: 100, c: "#ffd60a" });
      disc(x, "#ffd60a", 540, 560, 340); disc(x, "#10002b", 540, 560, 316); photoIn(x, d, 240, 260, 600, 600, "circle", ["#7b2cbf", "#240046"]);
      poly(x, "#d00000", [380, 850, 320, 1000, 390, 975, 430, 1035, 480, 885]); poly(x, "#d00000", [700, 850, 760, 1000, 690, 975, 650, 1035, 600, 885]);
      t(x, d.title, 1050, { f: FINE, s: 68, c: "#fff" }); t(x, d.sub, 1140, { f: S(800), s: 36, c: "#ffd60a" });
      info(x, d, { y: 1190, a: "#c77dff", f: "#fff", m: "#d8c8f0" });
    }, { labels: { title: "Student's name", sub: "Achievement" } });
    add("School", "vote", "Vote For Me", def("Student union elections", "Vote Mariama", "For President", "Friday 19 March", "", "Main campus", "", "Unity, action, results"), function (x, d) {
      solid(x, "#ffd60a"); poly(x, "#003566", [0, 0, 1080, 0, 1080, 420, 0, 620]);
      photoIn(x, d, 190, 150, 700, 750, "soft", ["#0077b6", "#001d3d"]); x.strokeStyle = "#fff"; x.lineWidth = 12; rrect(x, 190, 150, 700, 750, 40); x.stroke();
      t(x, up(d.kicker), 65, { f: S(800), s: 36, c: "#fff" });
      t(x, up(d.title), 940, { f: BIG, s: 110, c: "#001d3d" });
      tag(x, "#001d3d", "#ffd60a", d.sub, 240, 1070, 600);
      info(x, d, { y: 1160, a: "#001d3d", f: "#001d3d", m: "#334" });
    }, { labels: { title: "Slogan", sub: "Position", details: "Promise" } });

    add("Community", "cleanup", "Clean-up Day", def("Community action", "Clean Our Community", "Bring a broom and a friend", "Saturday 3 April", "7:00 AM", "Meet at the junction", "Info: " + TEL, "A clean town is everyone's work"), function (x, d) {
      solid(x, "#e9f5db"); photoIn(x, d, 0, 500, W, 520, "rect", ["#718355", "#97a97c"]);
      disc(x, "#ffb703", 900, 130, 80); t(x, up(d.kicker), 70, { f: S(800), s: 36, c: "#386641", x: 70, al: "left", w: 650 });
      t(x, up(d.title), 140, { f: BIG, s: 140, c: "#1b4332", x: 70, al: "left", w: 820, n: 2, h: 320, lh: 1.12 });
      box(x, "#1b4332", 0, 1020, W, 330); t(x, d.sub, 935, { f: HAND, s: 62, c: "#fff" });
      info(x, d, { y: 1055, a: "#ffd166", f: "#fff", m: "#b7d3c4" });
    });
    add("Community", "blood", "Blood Donation", def("Give blood", "Save A Life", "Your one hour can mean their lifetime", "Saturday 17 April", "9:00 AM", "Community Health Centre", "Info: " + TEL, "Health workers will check you first"), function (x, d) {
      solid(x, "#fff"); x.fillStyle = "#c1121f"; x.beginPath(); x.moveTo(540, 240); x.bezierCurveTo(640, 420, 840, 540, 840, 720); x.arc(540, 720, 300, 0, Math.PI); x.bezierCurveTo(240, 540, 440, 420, 540, 240); x.fill();
      t(x, up(d.kicker), 55, { f: S(800), s: 40, c: "#c1121f" }); t(x, up(d.title), 110, { f: BIG, s: 120, c: "#111" });
      photoIn(x, d, 330, 510, 420, 420, "circle", ["#780000", "#e5383b"]);
      t(x, d.sub, 1045, { f: FINE, s: 32, c: "#c1121f" });
      info(x, d, { y: 1095, a: "#111", f: "#333", m: "#666" });
    });
    add("Community", "notice", "Public Notice", def("Important", "Public Notice", "General community meeting. All residents are asked to attend.", "Sunday 11 April", "4:00 PM", "Community Centre", "Contact: " + TEL, "Please be on time"), function (x, d) {
      solid(x, "#f4f1ea"); for (var i = -2; i < 24; i++) { poly(x, "#111", [i * 100, 0, i * 100 + 50, 0, i * 100 - 10, 70, i * 100 - 60, 70]); poly(x, "#111", [i * 100, 1280, i * 100 + 50, 1280, i * 100 - 10, 1350, i * 100 - 60, 1350]); }
      tag(x, "#d00000", "#fff", d.kicker, 370, 130, 340); t(x, up(d.title), 240, { f: BIG, s: 150, c: "#111" });
      box(x, "#111", 90, 440, 900, 6); t(x, d.sub, 500, { f: FINE, s: 56, c: "#222", w: 860, n: 5, h: 400, lh: 1.3 });
      if (d.img) photoIn(x, d, 420, 815, 240, 170, "soft", ["#999", "#555"]);
      box(x, "#111", 90, 1010, 900, 3);
      info(x, d, { y: 1035, a: "#d00000", f: "#111", m: "#555" });
    }, { labels: { sub: "Message" } });
    add("Community", "fundraiser", "Fundraiser", def("Together we can", "Help Us Build", "A library for our children", "Saturday 24 April", "3:00 PM", "Freetown", "Enquiries: " + TEL, "Every gift counts, big or small"), function (x, d) {
      photoIn(x, d, 0, 0, W, FH, "rect", ["#f4a261", "#264653"]); shade(x, ["rgba(38,70,83,.15)", "rgba(38,70,83,.2)", "rgba(20,40,50,.92)", "#10232c"]);
      box(x, "#e9c46a", 70, 640, 16, 300); t(x, up(d.kicker), 640, { f: S(800), s: 36, c: "#e9c46a", x: 120, al: "left", w: 880 });
      t(x, up(d.title), 700, { f: BIG, s: 130, c: "#fff", x: 120, al: "left", w: 880, n: 2, h: 240, lh: 1.12 });
      t(x, d.sub, 990, { f: FINE, s: 48, c: "#f4a261", x: 70, al: "left", w: 940, n: 2, h: 110 });
      info(x, d, { y: 1125, x: 70, align: "left", a: "#e9c46a", f: "#fff", m: "#bcd" });
    });
  })();

  var FIELDS = ["kicker", "title", "sub", "date", "time", "venue", "contact", "details"];
  var fly = { t: 0, img: null, img2: null, zoom: 1, pos: .35, v: {} };
  function drawFlyer(c, i, d) {
    var x = c.getContext("2d");
    x.save(); x.setTransform(c.width / W, 0, 0, c.height / FH, 0, 0); x.clearRect(0, 0, W, FH); T[i].draw(x, d); x.restore();
  }
  function flyData(i) {
    var d = { img: fly.img, img2: fly.img2, zoom: fly.zoom, pos: fly.pos };
    FIELDS.forEach(function (k) { d[k] = fly.v[k] != null ? fly.v[k] : T[i].def[k]; });
    return d;
  }
  P.flyer = function () {
    var cv = $("#fl-canvas"); if (!cv) return;
    var strip = $("#fl-templates"), msg = $("#fl-msg"), timer;
    strip.innerHTML = T.map(function (t, i) { return '<button type="button" data-t="' + i + '"><canvas width="216" height="270" aria-hidden="true"></canvas><span>' + t.name + "</span></button>"; }).join("");
    function paint() { drawFlyer(cv, fly.t, flyData(fly.t)); }
    function mark() { $$("button", strip).forEach(function (b, i) { b.setAttribute("aria-pressed", i === fly.t ? "true" : "false"); }); }
    var names = {}; FIELDS.forEach(function (k) { names[k] = $('label[for="fl-' + k + '"]').textContent; });
    var photoName = $('label[for="fl-photo"]').textContent;
    var CATS = ["All", "Music", "Football", "Occasions", "Business", "School", "Community"], cats = $("#fl-cats");
    function catOf(t) { return t.cat || (t.id === "business" || t.id === "sale" || t.id === "tech" ? "Business" : "Occasions"); }
    cats.innerHTML = CATS.map(function (c, i) { return '<button type="button" class="btn btn--ghost btn--sm" data-cat="' + c + '" aria-pressed="' + (i === 0) + '">' + c + "</button>"; }).join("");
    cats.onclick = function (e) {
      var b = e.target.closest("[data-cat]"); if (!b) return; var c = b.getAttribute("data-cat");
      $$("button", cats).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      $$("button", strip).forEach(function (x, i) { x.hidden = c !== "All" && catOf(T[i]) !== c; }); strip.scrollLeft = 0;
    };
    function placeholders() {
      var L = T[fly.t].labels || {};
      FIELDS.forEach(function (k) { $('label[for="fl-' + k + '"]').textContent = L[k] || names[k]; });
      $('label[for="fl-photo"]').textContent = L.photo || photoName; $("#fl-photo2-box").hidden = !T[fly.t].photo2;
      FIELDS.forEach(function (k) { var el = $("#fl-" + k); el.placeholder = T[fly.t].def[k] || "Leave empty to hide"; el.value = fly.v[k] != null ? fly.v[k] : ""; }); }
    fonts().then(function () {
      $$("canvas", strip).forEach(function (c, i) { var d = {}; FIELDS.forEach(function (k) { d[k] = T[i].def[k]; }); drawFlyer(c, i, d); });
      paint();
    });
    strip.onclick = function (e) { var b = e.target.closest("[data-t]"); if (!b) return; fly.t = +b.getAttribute("data-t"); mark(); placeholders(); paint(); };
    FIELDS.forEach(function (k) {
      $("#fl-" + k).oninput = function () {
        if (this.value === "") delete fly.v[k]; else fly.v[k] = this.value;
        clearTimeout(timer); timer = setTimeout(paint, 80);
      };
    });
    $("#fl-blank").onclick = function () {
      /* empty every box not typed in, so no sample words are left on the flyer */
      FIELDS.forEach(function (k) { if (fly.v[k] == null) fly.v[k] = ""; }); paint(); say(msg, "Sample words removed. Only what you type will show.");
    };
    $("#fl-reset").onclick = function () { fly.v = {}; fly.img = null; fly.img2 = null; $("#fl-photo2").value = ""; fly.zoom = 1; fly.pos = .35; $("#fl-photo").value = ""; $("#fl-zoom").value = 1; $("#fl-pos").value = .35; placeholders(); paint(); say(msg, ""); };
    $("#fl-photo").onchange = function () {
      var f = this.files[0]; if (!f) return;
      var img = new Image(), u = URL.createObjectURL(f);
      img.onload = function () { fly.img = img; paint(); say(msg, "Photo added. It stays on your phone."); URL.revokeObjectURL(u); };
      img.onerror = function () { say(msg, "That photo could not be opened. Try a JPG or PNG.", true); URL.revokeObjectURL(u); };
      img.src = u;
    };
    $("#fl-photo2").onchange = function () {
      var f = this.files[0]; if (!f) return;
      var img = new Image(), u = URL.createObjectURL(f);
      img.onload = function () { fly.img2 = img; paint(); say(msg, "Photo added. It stays on your phone."); URL.revokeObjectURL(u); };
      img.onerror = function () { say(msg, "That photo could not be opened. Try a JPG or PNG.", true); URL.revokeObjectURL(u); };
      img.src = u;
    };
    $("#fl-zoom").oninput = function () { fly.zoom = +this.value; paint(); };
    $("#fl-pos").oninput = function () { fly.pos = +this.value; paint(); };
    function sample() { return FIELDS.some(function (k) { return fly.v[k] == null && T[fly.t].def[k]; }); }
    function ok() { return !sample() || window.confirm("Some sample words (like the phone number) are still on the flyer. Download anyway?"); }
    $("#fl-save").onclick = function () { if (ok()) download(cv, "flyer-" + T[fly.t].id + ".png", msg); };
    $("#fl-share").onclick = function () { if (ok()) shareImage(cv, "flyer-" + T[fly.t].id + ".png", "Made with Alfred Vandi's free Flyer Maker:", SITE + "#/flyer", msg); };
    mark(); placeholders();
  };

  /* ================= SPOKEN WORD STAGE ================= */
  function ytId(u) { var m = String(u).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/); return m ? m[1] : ""; }
  function media(p) {
    var u = String(p.media_url || ""); if (!/^https:\/\//i.test(u)) return "";
    var y = ytId(u);
    if (y) return '<iframe class="st-frame" src="https://www.youtube-nocookie.com/embed/' + y + '" title="' + esc(p.title) + '" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    if (p.kind === "audio") return '<audio controls preload="none" src="' + esc(u) + '"></audio>';
    if (p.kind === "video") return '<video controls playsinline preload="metadata" src="' + esc(u) + '"></video>';
    return '<a class="btn btn--sm" href="' + esc(u) + '" target="_blank" rel="noopener">Watch or listen</a>';
  }
  P.stage = function () {
    var list = $("#st-list"), poems = $("#st-poems"); if (!list) return;
    var msg = $("#st-msg"), likes = {}, items = [], focus = param("p");
    function bar(key) {
      var l = likes[key] || { n: 0, mine: false };
      return '<div class="st-bar"><button type="button" class="st-like" data-like="' + key + '" aria-pressed="' + l.mine + '">\u2665 <span>' + l.n + '</span><span class="sr-only"> likes</span></button><button type="button" class="btn btn--ghost btn--sm" data-share="' + key + '">Share</button>' +
        (admin() && key.indexOf("poem-") !== 0 ? '<button type="button" class="btn btn--ghost btn--sm" data-del="' + key + '">Delete</button>' : "") + "</div>";
    }
    function title(key) { if (key.indexOf("poem-") === 0) return D.poems[+key.slice(5)].title; var p = items.filter(function (i) { return i.id === key; })[0]; return p ? p.title : "Spoken word"; }
    function paint() {
      list.innerHTML = items.length ? items.map(function (p) {
        return '<article class="x-card" data-key="' + p.id + '"><h3>' + esc(p.title) + "</h3>" + (p.description ? "<p>" + esc(p.description) + "</p>" : "") + media(p) + bar(p.id) + "</article>";
      }).join("") : '<p class="x-empty">Recorded performances are coming soon. Enjoy the written pieces below.</p>';
      poems.innerHTML = D.poems.map(function (q, i) { return '<article class="x-card st-poem" data-key="poem-' + i + '"><h3>' + esc(q.title) + "</h3><p>" + esc(q.text) + "</p>" + bar("poem-" + i) + "</article>"; }).join("");
    }
    function goFocus() { var el = focus && $('[data-key="' + focus.replace(/[^\w-]/g, "") + '"]'); if (el) { el.classList.add("is-focus"); el.scrollIntoView({ block: "center" }); focus = ""; } }
    function load() {
      var c = sb(); if (!c) { paint(); goFocus(); return; }
      Promise.all([c.from("stage_items").select("*").order("created_at", { ascending: false }), c.rpc("stage_like_counts")]).then(function (r) {
        if (!list.isConnected) return;
        likes = {}; (r[1].data || []).forEach(function (l) { likes[l.item] = { n: +l.total, mine: !!l.mine }; });
        items = r[0].data || []; paint(); goFocus();
        if (r[0].error || r[1].error) say(msg, friendly(r[0].error || r[1].error), true);
      }).catch(function (e) { paint(); say(msg, friendly(e), true); });
    }
    function like(key) {
      var c = sb(); if (!c) return say(msg, SETUP, true);
      if (!user()) return signIn("Sign in to like a performance.", function () { like(key); });
      var l = likes[key] || (likes[key] = { n: 0, mine: false });
      var q = l.mine ? c.from("stage_likes").delete().eq("item", key).eq("user_id", user().id) : c.from("stage_likes").insert({ item: key });
      q.then(function (r) { if (r.error && !/duplicate/i.test(r.error.message)) throw r.error; load(); }).catch(function (e) { say(msg, friendly(e), true); });
    }
    var root = $("#st-root");
    root.onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.like) like(b.dataset.like);
      if (b.dataset.share) shareLink(title(b.dataset.share), title(b.dataset.share) + " by Alfred Vandi:", SITE + "#/stage?p=" + b.dataset.share, msg);
      if (b.dataset.del && window.confirm("Delete this performance?")) {
        var p = items.filter(function (i) { return i.id === b.dataset.del; })[0], m = p && String(p.media_url).split("/object/public/stage/")[1];
        sb().from("stage_items").delete().eq("id", b.dataset.del).then(function (r) { need(r); if (m) sb().storage.from("stage").remove([decodeURIComponent(m)]); load(); }).catch(function (x) { say(msg, friendly(x), true); });
      }
    };
    var form = $("#st-form");
    $("#st-admin").hidden = !admin();
    form.onsubmit = function (e) {
      e.preventDefault();
      var c = sb(), f = $("#st-file").files[0], url = $("#st-url").value.trim(), t = $("#st-title").value.trim(), note = $("#st-fmsg"), btn = $("button", form);
      if (!c) return say(note, SETUP, true);
      if (!t || (!f && !/^https:\/\//i.test(url))) return say(note, "Add a title, then choose a file or paste a link that starts with https://", true);
      if (f && f.size > 50 * 1024 * 1024) return say(note, "That file is over 50 MB. Upload it to YouTube and paste the link instead.", true);
      var kind = f ? (/^video/.test(f.type) ? "video" : "audio") : /\.(mp4|webm|mov)(\?|$)/i.test(url) ? "video" : /\.(mp3|m4a|aac|wav|ogg)(\?|$)/i.test(url) ? "audio" : "link";
      btn.disabled = true; say(note, "Uploading. Keep this page open.");
      var up = Promise.resolve(url);
      if (f) {
        var path = Date.now() + "-" + f.name.replace(/[^\w.-]+/g, "_");
        up = c.storage.from("stage").upload(path, f, { contentType: f.type }).then(function (r) { need(r); return c.storage.from("stage").getPublicUrl(path).data.publicUrl; });
      }
      up.then(function (u) { return c.from("stage_items").insert({ title: t, description: $("#st-desc").value.trim(), media_url: u, kind: kind }); })
        .then(function (r) { need(r); form.reset(); say(note, "Published."); load(); })
        .catch(function (x) { say(note, friendly(x), true); })
        .then(function () { btn.disabled = false; });
    };
    paint(); load();
  };

  /* ================= TECH CHALLENGE ================= */
  var run = null;
  function drawCert(c, r) {
    var x = c.getContext("2d"), w = 1600, h = 1131;
    x.fillStyle = "#fdfbf4"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#061a3f"; x.fillRect(0, 0, w, 30); x.fillRect(0, h - 30, w, 30); x.fillRect(0, 0, 30, h); x.fillRect(w - 30, 0, 30, h);
    x.strokeStyle = "#b8924a"; x.lineWidth = 6; x.strokeRect(56, 56, w - 112, h - 112); x.lineWidth = 2; x.strokeRect(72, 72, w - 144, h - 144);
    logo(x, 800, 180, 74);
    txt(x, "ALFRED VANDI'S TECH HUB", { x: 800, y: 272, w: 1100, font: "700 #px " + SANS, size: 32, color: "#061a3f" });
    txt(x, "Certificate of Completion", { x: 800, y: 330, w: 1300, font: "800 #px " + SERIF, size: 86, color: "#8a6a2a" });
    txt(x, "This certifies that", { x: 800, y: 470, w: 900, font: "400 #px " + SERIF, size: 34, color: "#4a4a55" });
    txt(x, r.name, { x: 800, y: 525, w: 1200, font: "400 #px " + SCRIPT, size: 112, color: "#061a3f" });
    x.fillStyle = "#b8924a"; x.fillRect(400, 685, 800, 3);
    txt(x, "completed the " + (r.topic === "cyber" ? "Cybersecurity" : "Coding") + " Tech Challenge\nwith a score of " + r.score + " out of " + r.total, { x: 800, y: 715, w: 1100, font: "400 #px " + SERIF, size: 38, color: "#33333d", lines: 2 });
    txt(x, new Date(r.finished_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }), { x: 420, y: 885, w: 420, font: "700 #px " + SANS, size: 30, color: "#061a3f" });
    txt(x, "Alfred Vandi", { x: 1180, y: 852, w: 420, font: "400 #px " + SCRIPT, size: 64, color: "#061a3f" });
    x.fillStyle = "#061a3f"; x.fillRect(230, 935, 380, 2); x.fillRect(990, 935, 380, 2);
    txt(x, "Date", { x: 420, y: 948, w: 300, font: "400 #px " + SANS, size: 24, color: "#666" });
    txt(x, "Founder, Tech Hub", { x: 1180, y: 948, w: 380, font: "400 #px " + SANS, size: 24, color: "#666" });
    x.fillStyle = "#b8924a"; x.beginPath(); for (var i = 0; i < 48; i++) { var q = i % 2 ? 78 : 92, a = i * Math.PI / 24; x.lineTo(800 + Math.cos(a) * q, 915 + Math.sin(a) * q); } x.fill();
    x.fillStyle = "#061a3f"; x.beginPath(); x.arc(800, 915, 64, 0, 7); x.fill();
    txt(x, Math.round(r.score / r.total * 100) + "%", { x: 800, y: 894, w: 100, font: "400 #px " + ANTON, size: 40, color: "#fff" });
    txt(x, "Check this certificate: " + SITE.replace("https://", "") + "#/quiz?cert=" + r.id, { x: 800, y: 1030, w: 1400, font: "400 #px " + SANS, size: 21, color: "#666" });
  }
  P.quiz = function () {
    var box = $("#qz-box"); if (!box) return;
    var board = $("#qz-board"), msg = $("#qz-msg"), topic = run ? run.topic : "coding", c = sb();
    function showCert(id, own) {
      var el = $("#qz-cert"); if (!c) return say(msg, SETUP, true);
      c.rpc("get_certificate", { p_id: id }).then(function (r) {
        var d = need(r), row = d && d[0];
        if (!row) { el.innerHTML = '<p class="x-empty">No certificate was found with that number.</p>'; return; }
        row.id = id; el.hidden = false;
        el.innerHTML = '<h2>' + (own ? "Your certificate" : "Verified certificate") + '</h2><p>' + esc(row.name) + " scored " + row.score + "/" + row.total + ' in ' + (row.topic === "cyber" ? "Cybersecurity" : "Coding") + '.</p><canvas width="1600" height="1131" role="img" aria-label="Certificate of completion for ' + esc(row.name) + '"></canvas><div class="btn-row"><button type="button" class="btn" data-c="save">Download</button><button type="button" class="btn btn--ghost" data-c="share">Share</button></div>';
        var cv = $("canvas", el); fonts().then(function () { drawCert(cv, row); });
        el.onclick = function (e) {
          var k = e.target.getAttribute && e.target.getAttribute("data-c");
          if (k === "save") download(cv, "tech-hub-certificate.png", msg);
          if (k === "share") shareImage(cv, "tech-hub-certificate.png", own ? "I completed the Tech Challenge!" : "Tech Challenge certificate:", SITE + "#/quiz?cert=" + id, msg);
        };
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }).catch(function (e) { el.innerHTML = ""; say(msg, friendly(e), true); });
    }
    function loadBoard() {
      $$("[data-board]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.board === topic ? "true" : "false"); });
      if (!c) { board.innerHTML = '<p class="x-empty">' + SETUP + "</p>"; return; }
      c.rpc("quiz_leaderboard", { p_topic: topic }).then(function (r) {
        var d = need(r) || []; if (!board.isConnected) return;
        if (!d.length) { board.innerHTML = '<p class="x-empty">No scores yet. Be the first on the board.</p>'; return; }
        var del = function (e) { return admin() ? '<button type="button" class="lb-del" data-rm="' + e.id + '" aria-label="Remove ' + esc(e.name) + '">\u00d7</button>' : ""; };
        var pod = [1, 0, 2].filter(function (i) { return d[i]; }).map(function (i) {
          return '<div class="lb-pod lb-pod--' + (i + 1) + '">' + del(d[i]) + '<span class="lb-medal">' + ["\ud83e\udd47", "\ud83e\udd48", "\ud83e\udd49"][i] + "</span><b>" + esc(d[i].name) + "</b><em>" + d[i].score + "/" + d[i].total + "</em><small>" + d[i].seconds + "s</small></div>";
        }).join("");
        board.innerHTML = '<div class="lb-podium">' + pod + "</div>" + (d.length > 3 ? '<ol class="lb-list" start="4">' + d.slice(3).map(function (e, i) { return "<li><span>" + (i + 4) + "</span><b>" + esc(e.name) + "</b><em>" + e.score + "/" + e.total + "</em><small>" + e.seconds + "s</small>" + del(e) + "</li>"; }).join("") + "</ol>" : "");
      }).catch(function (e) { board.innerHTML = '<p class="x-empty">' + esc(friendly(e)) + "</p>"; });
    }
    function home() {
      run = null;
      var u = user();
      box.innerHTML = '<p>10 questions. Score 7 or more while signed in to earn a certificate.</p><p class="x-note">' + (u ? "Signed in as <b>" + esc(u.name || "member") + "</b>. This name shows on the public leaderboard." : "You can play without an account, but your score will not be saved.") + '</p><div class="btn-row"><button type="button" class="btn" data-start="coding">Coding quiz</button><button type="button" class="btn" data-start="cyber">Cybersecurity quiz</button>' + (u ? "" : '<button type="button" class="btn btn--ghost" data-signin>Sign in</button>') + "</div>";
    }
    function question() {
      var q = run.q[run.at];
      box.innerHTML = '<p class="x-note">Question ' + (run.at + 1) + " of " + run.q.length + '</p><div class="qz-bar"><i style="width:' + (run.at / run.q.length * 100) + '%"></i></div><h3>' + esc(q.question) + '</h3><div class="qz-opts">' + q.options.map(function (o, i) { return '<button type="button" data-a="' + i + '">' + esc(o) + "</button>"; }).join("") + '</div><button type="button" class="btn btn--ghost btn--sm" data-quit>Stop quiz</button>';
    }
    function result(r) {
      var review = run.q.map(function (q, i) {
        var right = r.answers[i] === run.a[i];
        return "<li class=\"" + (right ? "ok" : "no") + '"><b>' + esc(q.question) + "</b><span>" + (right ? "\u2713 " : "\u2717 You chose: " + esc(q.options[run.a[i]]) + " \u2014 Correct: ") + esc(q.options[r.answers[i]]) + "</span></li>";
      }).join("");
      box.innerHTML = '<h3 class="qz-score">' + r.score + " / " + r.total + "</h3><p>" + (r.certificate ? "Excellent! Your certificate is below." : r.score * 10 >= r.total * 7 ? "Great score! Sign in and play again to earn a certificate." : "Keep going. You need 7 out of 10 for a certificate.") + '</p><div class="btn-row"><button type="button" class="btn" data-start="' + run.topic + '">Play again</button><button type="button" class="btn btn--ghost" data-home>Choose another</button></div><details><summary>Review answers</summary><ul class="qz-review">' + review + "</ul></details>";
      if (r.certificate) showCert(r.certificate, true);
      loadBoard();
    }
    function start(t) {
      if (!c) return say(msg, SETUP, true);
      say(msg, ""); $("#qz-cert").innerHTML = ""; box.innerHTML = "<p>Getting your questions\u2026</p>";
      c.rpc("quiz_start", { p_topic: t }).then(function (r) {
        var d = need(r); run = { topic: t, id: d.attempt, q: d.questions, a: [], at: 0 }; topic = t; question(); loadBoard();
      }).catch(function (e) { home(); say(msg, friendly(e), true); });
    }
    function submit() {
      box.innerHTML = "<p>Marking your answers\u2026</p>";
      c.rpc("quiz_submit", { p_attempt: run.id, p_answers: run.a }).then(function (r) { result(need(r)); })
        .catch(function (e) { box.innerHTML = '<p>Your answers could not be sent.</p><button type="button" class="btn" data-retry>Try again</button>'; say(msg, friendly(e), true); });
    }
    $("#qz-root").onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.start) start(b.dataset.start);
      else if (b.hasAttribute("data-a")) { run.a[run.at++] = +b.dataset.a; if (run.at < run.q.length) question(); else submit(); }
      else if (b.hasAttribute("data-retry")) submit();
      else if (b.hasAttribute("data-quit") || b.hasAttribute("data-home")) home();
      else if (b.hasAttribute("data-signin")) signIn("Sign in to save your score.");
      else if (b.dataset.board) { topic = b.dataset.board; loadBoard(); }
      else if (b.dataset.rm && window.confirm("Remove all this player's scores for this quiz?")) c.rpc("quiz_remove", { p_attempt: b.dataset.rm }).then(function (r) { need(r); loadBoard(); }).catch(function (x) { say(msg, friendly(x), true); });
    };
    if (run && run.at < run.q.length) question(); else home();
    loadBoard();
    var cert = param("cert"); if (/^[0-9a-f-]{36}$/i.test(cert)) showCert(cert, false);
  };

  /* ================= GUEST WALL ================= */
  function stars(n) { return n ? '<span class="gw-stars" aria-label="' + n + ' out of 5">' + "\u2605\u2605\u2605\u2605\u2605".slice(0, n) + "</span>" : ""; }
  function card(p, pending) {
    return '<article class="x-card gw-card">' + stars(p.rating) + "<p>" + esc(p.message) + "</p><footer><b>" + esc(p.name) + "</b> \u00b7 " + new Date(p.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) + "</footer>" +
      (admin() ? '<div class="st-bar">' + (pending ? '<button type="button" class="btn btn--sm" data-ok="' + p.id + '">Approve</button>' : '<button type="button" class="btn btn--ghost btn--sm" data-hide="' + p.id + '">Hide</button>') + '<button type="button" class="btn btn--ghost btn--sm" data-rm="' + p.id + '">Delete</button></div>' : "") + "</article>";
  }
  P.wall = function () {
    var form = $("#gw-form"); if (!form) return;
    var list = $("#gw-list"), msg = $("#gw-msg"), c = sb(), mine = $("#gw-admin");
    function load() {
      if (!c) { list.innerHTML = '<p class="x-empty">' + SETUP + "</p>"; return; }
      c.from("guest_posts").select("*").order("created_at", { ascending: false }).limit(200).then(function (r) {
        var d = need(r) || []; if (!list.isConnected) return;
        var ok = d.filter(function (p) { return p.approved; }), wait = d.filter(function (p) { return !p.approved; });
        list.innerHTML = ok.length ? ok.map(function (p) { return card(p); }).join("") : '<p class="x-empty">No messages yet. Yours could be the first.</p>';
        mine.hidden = !admin();
        if (admin()) $("#gw-wait").innerHTML = wait.length ? wait.map(function (p) { return card(p, true); }).join("") : '<p class="x-empty">Nothing is waiting.</p>';
      }).catch(function (e) { list.innerHTML = '<p class="x-empty">' + esc(friendly(e)) + "</p>"; });
    }
    $("#gw-root").onclick = function (e) {
      var b = e.target.closest("button"); if (!b || !c) return;
      var d = b.dataset, q = null;
      if (d.ok) q = c.from("guest_posts").update({ approved: true }).eq("id", d.ok);
      if (d.hide) q = c.from("guest_posts").update({ approved: false }).eq("id", d.hide);
      if (d.rm && window.confirm("Delete this message for good?")) q = c.from("guest_posts").delete().eq("id", d.rm);
      if (q) q.then(function (r) { need(r); load(); }).catch(function (x) { say($("#gw-amsg"), friendly(x), true); });
    };
    form.onsubmit = function (e) {
      e.preventDefault();
      var name = $("#gw-name").value.trim(), text = $("#gw-text").value.trim(), btn = $("button[type=submit]", form);
      if ($("#gw-hp").value) return;
      if (!c) return say(msg, SETUP, true);
      if (!name || text.length < 3) return say(msg, "Please add your name and a short message.", true);
      btn.disabled = true; say(msg, "Sending\u2026");
      c.from("guest_posts").insert({ name: name, message: text, rating: +$("#gw-rate").value || null }).then(function (r) {
        need(r); form.reset(); say(msg, "Thank you! Your message will appear after Alfred approves it.");
        H.forms.send({ Name: name, Message: text }, "New guest wall message waiting for approval: " + SITE + "#/wall");
        load();
      }).catch(function (x) { say(msg, friendly(x), true); }).then(function () { btn.disabled = false; });
    };
    load();
  };

  /* ================= BOOKING ================= */
  var TYPES = { coaching: "Coaching", performance: "Performance", consultation: "Tech consultation" };
  function niceDay(d) { return new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }); }
  function replyLinks(b) {
    var text = "Hello " + b.name + ", about your " + TYPES[b.type].toLowerCase() + " booking on " + niceDay(b.day) + " at " + b.at_time.slice(0, 5) + " (" + b.status + "). - Alfred";
    var m = b.contact.match(/[^\s,;]+@[^\s,;]+\.[^\s,;]+/), digits = b.contact.replace(m ? m[0] : "", "").replace(/\D/g, ""), out = "";
    if (digits.length >= 8) { if (digits.charAt(0) === "0") digits = "232" + digits.slice(1); out += '<a class="btn btn--ghost btn--sm" target="_blank" rel="noopener" href="https://wa.me/' + digits + "?text=" + encodeURIComponent(text) + '">WhatsApp</a>'; }
    if (m) out += '<a class="btn btn--ghost btn--sm" href="mailto:' + esc(m[0]) + "?subject=" + encodeURIComponent("Your booking with Alfred Vandi") + "&body=" + encodeURIComponent(text) + '">Email</a>';
    return out;
  }
  P.book = function () {
    var form = $("#bk-form"); if (!form) return;
    var msg = $("#bk-msg"), c = sb(), mine = $("#bk-mine"), list = $("#bk-list"), after = $("#bk-after");
    var day = $("#bk-day"); day.min = new Date().toISOString().slice(0, 10);
    var u = user(); if (u && !$("#bk-name").value) { $("#bk-name").value = u.name || ""; $("#bk-contact").value = u.email || ""; }
    function load() {
      if (!c || !user()) { mine.hidden = true; return; }
      c.from("bookings").select("*").order("day", { ascending: false }).limit(100).then(function (r) {
        var d = need(r) || []; if (!list.isConnected) return;
        mine.hidden = !d.length && !admin();
        $("#bk-mtitle").textContent = admin() ? "All booking requests" : "Your booking requests";
        list.innerHTML = d.length ? d.map(function (b) {
          return '<article class="x-card"><span class="bk-tag bk-tag--' + b.status + '">' + b.status + "</span><h3>" + TYPES[b.type] + "</h3><p><b>" + niceDay(b.day) + " at " + esc(b.at_time.slice(0, 5)) + "</b></p>" + (admin() ? "<p>" + esc(b.name) + " \u00b7 " + esc(b.contact) + "</p>" : "") + (b.note ? "<p>" + esc(b.note) + "</p>" : "") +
            (admin() ? '<div class="st-bar"><button type="button" class="btn btn--sm" data-set="confirmed" data-id="' + b.id + '">Confirm</button><button type="button" class="btn btn--ghost btn--sm" data-set="declined" data-id="' + b.id + '">Decline</button><button type="button" class="btn btn--ghost btn--sm" data-rm="' + b.id + '">Delete</button>' + replyLinks(b) + "</div>" : "") + "</article>";
        }).join("") : '<p class="x-empty">No requests yet.</p>';
      }).catch(function (e) { mine.hidden = !admin(); list.innerHTML = '<p class="x-empty">' + esc(friendly(e)) + "</p>"; });
    }
    list.onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var q = null;
      if (b.dataset.set) q = c.from("bookings").update({ status: b.dataset.set }).eq("id", b.dataset.id);
      if (b.dataset.rm && window.confirm("Delete this booking?")) q = c.from("bookings").delete().eq("id", b.dataset.rm);
      if (q) q.then(function (r) { need(r); load(); }).catch(function (x) { say($("#bk-amsg"), friendly(x), true); });
    };
    form.onsubmit = function (e) {
      e.preventDefault();
      var v = { type: $("#bk-type").value, name: $("#bk-name").value.trim(), contact: $("#bk-contact").value.trim(), day: day.value, at_time: $("#bk-time").value, note: $("#bk-note").value.trim() };
      var btn = $("button[type=submit]", form);
      if ($("#bk-hp").value) return;
      if (!v.name || v.contact.length < 6 || !v.day || !v.at_time) return say(msg, "Please fill in your name, phone or email, date and time.", true);
      if (v.day < day.min) return say(msg, "Please choose today or a later date.", true);
      var summary = TYPES[v.type] + " booking: " + niceDay(v.day) + " at " + v.at_time + ". Name: " + v.name + ". Contact: " + v.contact + (v.note ? ". " + v.note : "");
      var wa = '<a class="btn btn--sm" target="_blank" rel="noopener" href="https://wa.me/23272453619?text=' + encodeURIComponent("Hello Alfred, " + summary) + '">Also send on WhatsApp</a>';
      btn.disabled = true; say(msg, "Sending\u2026"); after.innerHTML = "";
      var db = c ? c.from("bookings").insert(v).then(function (r) { need(r); return true; }) : Promise.reject(new Error(SETUP));
      db.then(function () { return true; }, function (x) { say(msg, friendly(x), true); return false; }).then(function (saved) {
        var mail = H.forms.send({ Type: TYPES[v.type], Name: v.name, Contact: v.contact, Date: v.day, Time: v.at_time, Note: v.note }, "New booking request from " + v.name);
        return mail.then(function (m) {
          btn.disabled = false;
          if (saved || m.ok) { say(msg, "Request sent. Alfred will contact you to confirm. It is not booked until he does."); form.reset(); load(); }
          after.innerHTML = wa;
        });
      });
    };
    load();
  };
})();

;

/* Original practice questions (not past papers). Format: [question, correct, wrong, wrong, wrong, explanation] */
window.EXAMS = {
"NPSE": { secs: 60, subjects: {
"Mathematics": [
["What is 345 + 278?","623","613","523","633","Add units, tens, then hundreds: 5+8=13, 4+7+1=12, 3+2+1=6, giving 623."],
["What is 9 × 7?","63","56","72","16","Nine groups of seven make 63."],
["A pupil buys 3 books at Le 25 each. How much is that?","Le 75","Le 28","Le 65","Le 50","3 × 25 = 75."],
["What is half of 90?","45","40","50","180","Halving means dividing by 2: 90 ÷ 2 = 45."],
["Which fraction is equal to 1/2?","4/8","2/3","3/5","1/4","Divide the top and bottom of 4/8 by 4 to get 1/2."],
["How many minutes are in 2 hours?","120","100","60","200","One hour has 60 minutes, so 2 × 60 = 120."],
["What is the perimeter of a square with sides of 6 cm?","24 cm","36 cm","12 cm","18 cm","A square has 4 equal sides: 4 × 6 = 24 cm."],
["What is 100 − 37?","63","73","67","53","Count up from 37: 3 makes 40, then 60 more makes 100. Total 63."],
["Which number is the largest?","0.7","0.07","0.17","0.69","Compare tenths first: 0.7 has 7 tenths, the most."],
["Share 48 oranges equally among 6 children. How many each?","8","6","7","9","48 ÷ 6 = 8."]],
"English": [
["Choose the correct sentence.","She goes to school every day.","She go to school every day.","She going to school every day.","She gone to school every day.","With he, she or it in the simple present, the verb takes -s or -es."],
["What is the plural of 'child'?","children","childs","childes","childrens","'Child' has an irregular plural."],
["What is the opposite of 'ancient'?","modern","old","broken","large","Ancient means very old, so its opposite is modern."],
["Which word is a noun in 'The dog runs fast'?","dog","runs","fast","The","A noun names a person, animal, place or thing."],
["What is the past tense of 'eat'?","ate","eated","eaten","eats","'Ate' is the simple past; 'eaten' needs a helper such as has or have."],
["Fill in: He is ___ honest boy.","an","a","the of","some","We use 'an' before a vowel sound. The h in 'honest' is silent."],
["Which punctuation ends a question?","?",".","!",",","A question ends with a question mark."],
["Choose the correct spelling.","because","becuase","becaus","becose","The correct spelling is b-e-c-a-u-s-e."],
["Fill in: The books are ___ the table.","on","in to","at of","by to","'On' shows something resting on a surface."],
["Which word means the same as 'happy'?","glad","angry","tired","slow","Glad and happy have nearly the same meaning."]],
"General Science": [
["Which part of a plant takes in water from the soil?","Root","Leaf","Flower","Fruit","Roots absorb water and minerals and hold the plant firm."],
["Which gas do we need to breathe in to live?","Oxygen","Carbon dioxide","Hydrogen","Helium","Our bodies use oxygen to release energy from food."],
["Which insect spreads malaria?","Female Anopheles mosquito","Housefly","Cockroach","Butterfly","The female Anopheles mosquito carries the malaria parasite from person to person."],
["Water changes into vapour when it is","heated","frozen","filtered","stirred","Heat makes water evaporate."],
["Which food gives mainly protein?","Fish","Sugar","Palm oil","Cassava","Fish is a body-building food rich in protein."],
["Which organ pumps blood round the body?","Heart","Lung","Stomach","Kidney","The heart is a muscle that pumps blood."],
["What should you do before eating?","Wash your hands with soap","Play in sand","Drink no water","Sleep","Washing with soap removes germs that cause disease."],
["Which of these is a source of light?","The Sun","The Moon","A mirror","A stone","The Sun makes its own light; the Moon only reflects it."],
["Which animal lays eggs?","Hen","Goat","Cow","Dog","Birds lay eggs; goats, cows and dogs give birth to live young."],
["Which of these can make water safer to drink?","Boiling it","Adding sand","Leaving it open","Adding salt and soil","Boiling kills most germs in water."]],
"Social Studies": [
["What is the capital city of Sierra Leone?","Freetown","Bo","Makeni","Kenema","Freetown is the capital and largest city."],
["In which year did Sierra Leone become independent?","1961","1951","1971","1991","Independence came on 27 April 1961. The country became a republic in 1971."],
["What are the colours of the Sierra Leone flag?","Green, white and blue","Red, gold and green","Red, white and blue","Green, yellow and black","Green stands for farming and nature, white for unity and justice, blue for the sea."],
["Which ocean lies on Sierra Leone's coast?","Atlantic Ocean","Indian Ocean","Pacific Ocean","Arctic Ocean","Sierra Leone is on the west coast of Africa, on the Atlantic."],
["Which of these countries shares a border with Sierra Leone?","Guinea","Ghana","Nigeria","Senegal","Sierra Leone's neighbours are Guinea and Liberia."],
["Who heads a chiefdom?","Paramount Chief","Headteacher","Mayor","Judge","A Paramount Chief is the traditional head of a chiefdom."],
["Which is a duty of a good citizen?","Obeying the law","Damaging public property","Littering the streets","Cheating others","Good citizens respect the law and other people."],
["On which side of the road do vehicles drive in Sierra Leone?","Right","Left","Middle","Either side","Sierra Leone changed to right-hand traffic in 1971."],
["What is the money used in Sierra Leone called?","Leone","Cedi","Naira","Dalasi","The currency is the Leone. The cedi is Ghana's and the naira Nigeria's."],
["A map is used mainly to","show where places are","cook food","measure weight","tell the time","Maps show the positions of places."]]
}},
"BECE": { secs: 75, subjects: {
"Mathematics": [
["Solve: 2x + 5 = 17","x = 6","x = 11","x = 8.5","x = 7","Subtract 5: 2x = 12. Divide by 2: x = 6."],
["What is 15% of 200?","30","15","20","35","15/100 × 200 = 30."],
["Find the area of a triangle with base 10 cm and height 6 cm.","30 cm²","60 cm²","16 cm²","32 cm²","Area = ½ × base × height = ½ × 10 × 6 = 30."],
["What is the LCM of 4 and 6?","12","24","2","10","12 is the smallest number both 4 and 6 divide into."],
["Simplify 3a + 4a − 2a","5a","9a","7a","1a","3 + 4 − 2 = 5."],
["The angles of a triangle add up to","180°","90°","360°","270°","This is true for every triangle on a flat surface."],
["What is the value of 2⁴?","16","8","6","24","2 × 2 × 2 × 2 = 16."],
["The mean of 4, 7 and 10 is","7","21","10","6","Add to get 21, then divide by 3."],
["Express 0.25 as a fraction.","1/4","1/25","2/5","1/2","0.25 = 25/100 = 1/4."],
["A trader buys an item for Le 80 and sells it for Le 100. What is the percentage profit?","25%","20%","80%","15%","Profit is 20. Percentage is on cost price: 20/80 × 100 = 25%."]],
"English": [
["Choose the correct passive form: 'Ama wrote a letter.'","A letter was written by Ama.","A letter is written by Ama.","A letter has wrote by Ama.","A letter was wrote by Ama.","Past tense passive is 'was' + past participle 'written'."],
["Fill in: Neither of the boys ___ present.","was","were","are","have been","'Neither of' is treated as singular in formal English."],
["Which is an adverb?","quickly","quick","quickness","quicken","An adverb describes how an action is done."],
["Fill in: I have lived here ___ 2020.","since","for","from","at","Use 'since' with a starting point and 'for' with a length of time."],
["What is the meaning of the idiom 'once in a blue moon'?","very rarely","every month","at night","very often","It describes something that hardly ever happens."],
["Choose the correct word: The news ___ good today.","is","are","were","have","'News' looks plural but takes a singular verb."],
["Which is a conjunction?","although","under","happy","slowly","A conjunction joins clauses."],
["The comparative of 'bad' is","worse","badder","worst","more bad","bad, worse, worst."],
["Fill in: If it rains, we ___ stay indoors.","will","would have","had","were","A real future condition uses 'if' + present, then 'will'."],
["Choose the correct spelling.","necessary","neccessary","necesary","neccesary","One c and two s's."]],
"Integrated Science": [
["Which is the chemical symbol for water?","H₂O","CO₂","O₂","HO₂","Each water molecule has two hydrogen atoms and one oxygen atom."],
["The process by which green plants make food is","photosynthesis","respiration","digestion","transpiration","Plants use light, water and carbon dioxide to make glucose."],
["Which is the unit of force?","newton","joule","watt","metre","Force is measured in newtons (N)."],
["Which blood cells fight disease?","White blood cells","Red blood cells","Platelets","Plasma","White blood cells defend the body against germs."],
["A substance that turns blue litmus red is","an acid","a base","a salt","neutral","Acids turn blue litmus red; bases turn red litmus blue."],
["Which planet is closest to the Sun?","Mercury","Venus","Earth","Mars","The order begins Mercury, Venus, Earth, Mars."],
["The change from solid directly to gas is called","sublimation","condensation","melting","freezing","Camphor and dry ice sublime."],
["Which vitamin helps prevent scurvy?","Vitamin C","Vitamin A","Vitamin D","Vitamin K","Citrus fruits are good sources of vitamin C."],
["Which is a renewable source of energy?","Solar","Coal","Petrol","Diesel","Sunlight does not run out on a human timescale."],
["The basic unit of living things is the","cell","tissue","organ","atom","All living things are made of cells."]],
"Social Studies": [
["How many districts does Sierra Leone have (since 2017)?","16","12","14","20","The 2017 changes increased the number to 16."],
["Which is the highest peak in Sierra Leone?","Mount Bintumani","Kilimanjaro","Sugar Loaf","Mount Nimba","Mount Bintumani (Loma Mansa) is in the north-east."],
["The three arms of government are the","executive, legislature and judiciary","police, army and courts","president, chiefs and mayors","ministers, teachers and judges","Power is shared so that no arm controls everything."],
["Which arm of government makes laws?","Legislature","Executive","Judiciary","Police","Parliament is the legislature."],
["ECOWAS is an organisation of","West African states","European states","Asian states","world banks only","It stands for the Economic Community of West African States."],
["The Bunce Island site is linked in history to","the slave trade","oil drilling","space research","railway building","Bunce Island was a major slave-trading fort in the Sierra Leone River."],
["Cutting down forests without replanting is called","deforestation","irrigation","afforestation","conservation","Deforestation causes erosion and loss of wildlife."],
["The equator divides the Earth into","Northern and Southern Hemispheres","Eastern and Western Hemispheres","day and night","land and sea","The equator is at 0° latitude."],
["Which of these is a mineral mined in Sierra Leone?","Rutile","Uranium","Coal","Copper","Sierra Leone is a notable producer of rutile, as well as diamonds and iron ore."],
["Voting in an election is","a civic right and responsibility","only for chiefs","a punishment","only for the rich","Eligible citizens vote to choose their leaders."]]
}},
"WASSCE": { secs: 90, subjects: {
"Mathematics": [
["Solve x² − 5x + 6 = 0","x = 2 or 3","x = −2 or −3","x = 1 or 6","x = −1 or 6","Factorise: (x−2)(x−3) = 0."],
["Find log₁₀ 1000","3","100","10","30","10³ = 1000."],
["Find the gradient of the line y = 4x − 7","4","−7","7","1/4","In y = mx + c, the gradient is m."],
["If sin θ = 3/5 and θ is acute, what is cos θ?","4/5","3/4","5/4","2/5","sin²θ + cos²θ = 1, so cos θ = √(1 − 9/25) = 4/5."],
["Find the 10th term of the sequence 3, 7, 11, ...","39","43","40","36","a + (n−1)d = 3 + 9 × 4 = 39."],
["A fair die is thrown once. What is the probability of an even number?","1/2","1/3","1/6","2/3","2, 4 and 6 are three of six outcomes."],
["Differentiate 3x² + 2x","6x + 2","3x + 2","6x","x³ + x²","d/dx of axⁿ is naxⁿ⁻¹."],
["Simplify √50","5√2","2√5","25√2","10√5","√50 = √25 × √2 = 5√2."],
["Find the simple interest on Le 500 at 8% per year for 3 years.","Le 120","Le 40","Le 150","Le 620","I = PRT/100 = 500 × 8 × 3 / 100 = 120."],
["If 3ˣ = 81, find x","4","3","27","5","3⁴ = 81."]],
"English Language": [
["Choose the word nearest in meaning to 'benevolent'.","kind","cruel","wealthy","careless","Benevolent means well-meaning and kind."],
["Choose the word opposite in meaning to 'scarce'.","plentiful","rare","costly","tiny","Scarce means in short supply."],
["Fill in: Had I known, I ___ earlier.","would have come","will come","would come","had come","This is a third conditional with inverted 'had'."],
["'The wind whispered through the trees' is an example of","personification","simile","hyperbole","irony","A human action is given to the wind."],
["Fill in: She is one of the students who ___ the prize.","have won","has won","is winning","was won","'Who' refers to 'students', which is plural."],
["Choose the correct expression.","The man is married to my sister.","The man is married with my sister.","The man married with my sister.","The man is marry to my sister.","The correct preposition is 'married to'."],
["Fill in: The committee insisted that he ___ present.","be","is","was","being","After 'insisted that' for a demand, use the base form."],
["Which is a compound sentence?","I called, but he did not answer.","Because he was late.","The tall man in blue.","When the rain stopped, we left.","A compound sentence joins two independent clauses."],
["The phrase 'to call off' means","to cancel","to shout","to visit","to postpone forever without saying","To call off an event is to cancel it."],
["Choose the correct spelling.","accommodation","accomodation","acommodation","acomodation","Two c's and two m's."]],
"Biology": [
["Which organelle is the main site of aerobic respiration?","Mitochondrion","Ribosome","Nucleus","Chloroplast","Mitochondria release energy from glucose using oxygen."],
["DNA is found mainly in the","nucleus","cell wall","vacuole","cytoplasm membrane","Chromosomes in the nucleus carry DNA."],
["The movement of water through a partially permeable membrane is","osmosis","diffusion of solute","active transport","transpiration","Water moves from a dilute solution to a more concentrated one."],
["Which enzyme begins starch digestion in the mouth?","Salivary amylase","Pepsin","Lipase","Trypsin","Amylase breaks starch into maltose."],
["The functional unit of the kidney is the","nephron","neuron","alveolus","villus","Nephrons filter blood and form urine."],
["Which blood vessels carry blood away from the heart?","Arteries","Veins","Capillaries","Venules","Arteries carry blood away; veins return it."],
["A cross between Tt and Tt gives what ratio of tall to short (T dominant)?","3:1","1:1","1:2:1","4:0","Offspring are TT, Tt, Tt, tt: three tall and one short."],
["Which is a vector of sleeping sickness?","Tsetse fly","Housefly","Blackfly","Sandfly","The tsetse fly carries trypanosomes."],
["In a food chain, green plants are","producers","primary consumers","decomposers","secondary consumers","They make food using sunlight."],
["Insulin lowers the level of","glucose in the blood","oxygen in the lungs","water in the cells","salt in the bones","Insulin helps cells take up glucose."]],
"Economics": [
["Economics is mainly the study of","how scarce resources are allocated","how to count money","the history of banks","how governments are elected","Wants are unlimited but resources are limited."],
["The next best alternative given up is the","opportunity cost","sunk cost","fixed cost","market price","Choosing one thing means giving up another."],
["When price rises, other things equal, quantity demanded usually","falls","rises","stays the same","doubles","This is the law of demand."],
["A sustained rise in the general price level is","inflation","deflation","devaluation","recession","Inflation reduces what money can buy."],
["Which is a factor of production?","Land","Profit","Price","Demand","The factors are land, labour, capital and enterprise."],
["The central bank of Sierra Leone is the","Bank of Sierra Leone","Rokel Commercial Bank","Sierra Leone Commercial Bank","Union Trust Bank","The Bank of Sierra Leone issues currency and guides monetary policy."],
["A tax on imported goods is a","tariff","subsidy","quota","dividend","A tariff raises the price of imports."],
["A market with only one seller is a","monopoly","duopoly","perfect market","oligopoly","Mono means one."],
["GDP measures","the value of goods and services produced in a country","only government spending","the number of workers","only exports","It covers production within a country in a period."],
["Division of labour usually leads to","higher output","less skill at tasks","no need for exchange","lower output always","Workers specialise and become faster."]],
"ICT": [
["Which device is an input device?","Keyboard","Monitor","Printer","Speaker","It sends data into the computer."],
["RAM is","temporary working memory","permanent storage","an output device","an operating system","Its contents are lost when power is off."],
["1 kilobyte in binary terms is","1024 bytes","100 bytes","8 bits","1,000,000 bytes","2¹⁰ = 1024."],
["Which is an operating system?","Linux","Excel","Chrome","Photoshop","Linux manages hardware and runs programs."],
["What does URL stand for?","Uniform Resource Locator","Universal Read Link","User Record List","Unified Router Line","It is the address of a resource on the web."],
["Convert binary 1010 to decimal.","10","8","12","5","8 + 0 + 2 + 0 = 10."],
["Which network covers a single building?","LAN","WAN","MAN","Internet","LAN means Local Area Network."],
["In a spreadsheet, formulas start with","=","#","&","@","The equals sign tells the program to calculate."],
["Which protects against unwanted network access?","Firewall","Scanner","Compiler","Modem driver","A firewall filters traffic."],
["The brain of the computer is the","CPU","hard disk","power supply","mouse","The CPU carries out instructions."]]
}}
};


;

/* ===== pdf.js : small PDF writer with a Tahoma-compatible font, plus the same drawing on screen ===== */
(function () {
  "use strict";
   /* {r:{ttf,w,a,d,c,bbox}, b:{...}}  w = widths for codes 32..255 (1000 units) */
  var SPECIAL = { "\u20ac": 128, "\u2026": 133, "\u2018": 145, "\u2019": 146, "\u201c": 147, "\u201d": 148, "\u2022": 149, "\u2013": 150, "\u2014": 151 };
  var SWAP = { "\u025b": "e", "\u0190": "E", "\u0254": "o", "\u0186": "O", "\u014b": "ng", "\u00a0": " ", "\u2212": "-" };
  function codes(s) {
    var out = [];
    Array.from(String(s == null ? "" : s).normalize("NFC")).forEach(function (ch) {
      var c = ch.codePointAt(0);
      if ((c >= 32 && c < 127) || (c >= 160 && c < 256)) out.push(c);
      else if (SPECIAL[ch]) out.push(SPECIAL[ch]);
      else if (SWAP[ch]) codes(SWAP[ch]).forEach(function (k) { out.push(k); });
      else if (c >= 32) { var p = ch.normalize("NFD").charCodeAt(0); out.push(p < 127 && p >= 32 ? p : 63); }
      else out.push(32);
    });
    return out;
  }
  function width(s, size, bold) { var w = window.PDFFONTS[bold ? "b" : "r"].w; return codes(s).reduce(function (a, c) { return a + (w[c - 32] || 500); }, 0) * size / 1000; }
  function wrap(s, size, bold, max) {
    var out = [];
    String(s).split("\n").forEach(function (par) {
      var line = "";
      par.split(/\s+/).filter(Boolean).forEach(function (word) {
        while (width(word, size, bold) > max && word.length > 1) { /* break very long words */
          var n = word.length - 1; while (n > 1 && width(word.slice(0, n), size, bold) > max) n--;
          if (line) { out.push(line); line = ""; } out.push(word.slice(0, n)); word = word.slice(n);
        }
        var t = line ? line + " " + word : word;
        if (line && width(t, size, bold) > max) { out.push(line); line = word; } else line = t;
      });
      out.push(line);
    });
    return out;
  }
  function bytes(b64) { var s = atob(b64), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
  function lat(s) { var a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 255; return a; }
  function n2(v) { return (Math.round(v * 100) / 100).toString(); }
  function lit(s) { return "(" + codes(s).map(function (c) { return String.fromCharCode(c); }).join("").replace(/[\\()]/g, "\\$&") + ")"; }

  /* pages: [{w,h,ops}]  ops (top-left origin, points):
     {t:text,x,y(baseline),s:size,b:bold,al:'center'|'right',j:justify width,white}
     {l:[x1,y1,x2,y2],lw}  {r:[x,y,w,h],fill,lw}  {img:{b64,pw,ph},x,y,w,h} */
  function textX(o) { var w = width(o.t, o.s, o.b); return o.al === "center" ? o.x - w / 2 : o.al === "right" ? o.x - w : o.x; }
  function spacing(o) { var sp = String(o.t).split(" ").length - 1; return o.j && sp ? (o.j - width(o.t, o.s, o.b)) / sp : 0; }

  function make(pages) {
    var parts = [lat("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")], len = parts[0].length, offs = [], count = 0;
    function push(a) { parts.push(a); len += a.length; }
    function obj(id, dict, stream) {
      offs[id] = len;
      if (stream) { push(lat(id + " 0 obj\n<<" + dict + " /Length " + stream.length + ">>\nstream\n")); push(stream); push(lat("\nendstream\nendobj\n")); }
      else push(lat(id + " 0 obj\n<<" + dict + ">>\nendobj\n"));
    }
    var imgs = [];
    pages.forEach(function (p) { p.ops.forEach(function (o) { if (o.img && imgs.indexOf(o.img) < 0) imgs.push(o.img); }); });
    var first = 9, pageStart = first + imgs.length;
    count = pageStart + pages.length * 2;
    obj(1, "/Type /Catalog /Pages 2 0 R");
    obj(2, "/Type /Pages /Count " + pages.length + " /Kids [" + pages.map(function (p, i) { return (pageStart + i * 2) + " 0 R"; }).join(" ") + "]");
    ["r", "b"].forEach(function (k, i) {
      var f = window.PDFFONTS[k], name = "/AAAAAA+" + (k === "b" ? "HubSans-Bold" : "HubSans"), fid = 3 + i, did = 5 + i * 2, ff = 6 + i * 2, data = bytes(f.ttf);
      obj(fid, "/Type /Font /Subtype /TrueType /BaseFont " + name + " /FirstChar 32 /LastChar 255 /Widths [" + f.w.join(" ") + "] /Encoding /WinAnsiEncoding /FontDescriptor " + did + " 0 R");
      obj(did, "/Type /FontDescriptor /FontName " + name + " /Flags 32 /FontBBox [" + f.bbox.join(" ") + "] /ItalicAngle 0 /Ascent " + f.a + " /Descent " + f.d + " /CapHeight " + f.c + " /StemV " + (k === "b" ? 140 : 80) + " /FontFile2 " + ff + " 0 R");
      obj(ff, "/Length1 " + data.length, data);
    });
    imgs.forEach(function (im, i) { obj(first + i, "/Type /XObject /Subtype /Image /Width " + im.pw + " /Height " + im.ph + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode", bytes(im.b64)); });
    pages.forEach(function (p, i) {
      var c = [], H = p.h;
      p.ops.forEach(function (o) {
        if (o.img) c.push("q " + n2(o.w) + " 0 0 " + n2(o.h) + " " + n2(o.x) + " " + n2(H - o.y - o.h) + " cm /I" + imgs.indexOf(o.img) + " Do Q");
        else if (o.l) c.push("q " + n2(o.lw) + " w 0 0 0 RG " + n2(o.l[0]) + " " + n2(H - o.l[1]) + " m " + n2(o.l[2]) + " " + n2(H - o.l[3]) + " l S Q");
        else if (o.r) c.push("q " + (o.fill ? "0 0 0 rg " : n2(o.lw) + " w 0 0 0 RG ") + n2(o.r[0]) + " " + n2(H - o.r[1] - o.r[3]) + " " + n2(o.r[2]) + " " + n2(o.r[3]) + " re " + (o.fill ? "f" : "S") + " Q");
        else if (o.t !== "") c.push("BT /F" + (o.b ? 2 : 1) + " " + n2(o.s) + " Tf " + (o.white ? "1 1 1 rg " : "0 0 0 rg ") + n2(spacing(o)) + " Tw " + n2(textX(o)) + " " + n2(H - o.y) + " Td " + lit(o.t) + " Tj ET");
      });
      var pid = pageStart + i * 2;
      var xo = imgs.length ? " /XObject <<" + imgs.map(function (x, k) { return "/I" + k + " " + (first + k) + " 0 R"; }).join(" ") + ">>" : "";
      obj(pid, "/Type /Page /Parent 2 0 R /MediaBox [0 0 " + p.w + " " + p.h + "] /Resources <</Font <</F1 3 0 R /F2 4 0 R>>" + xo + ">> /Contents " + (pid + 1) + " 0 R");
      obj(pid + 1, "", lat(c.join("\n")));
    });
    var xref = len, t = "xref\n0 " + count + "\n0000000000 65535 f \n";
    for (var k = 1; k < count; k++) t += ("000000000" + offs[k]).slice(-10) + " 00000 n \n";
    push(lat(t + "trailer\n<</Size " + count + " /Root 1 0 R>>\nstartxref\n" + xref + "\n%%EOF"));
    return new Blob(parts, { type: "application/pdf" });
  }

  /* ---------- the same pages on screen ---------- */
  var ready = null, loaded = {};
  function load() {
    if (!ready) ready = Promise.all(["r", "b"].map(function (k) {
      var f = new FontFace("HubDoc", bytes(window.PDFFONTS[k].ttf), { weight: k === "b" ? "700" : "400" });
      document.fonts.add(f); return f.load();
    })).catch(function () {});
    return ready;
  }
  function image(im) {
    if (!loaded[im.b64.length]) loaded[im.b64.length] = new Promise(function (res) { var i = new Image(); i.onload = function () { res(i); }; i.src = "data:image/jpeg;base64," + im.b64; });
    return loaded[im.b64.length];
  }
  function preview(host, pages) {
    var imgs = [];
    pages.forEach(function (p) { p.ops.forEach(function (o) { if (o.img) imgs.push(image(o.img).then(function (i) { o.el = i; })); }); });
    return Promise.all([load()].concat(imgs)).then(function () {
      host.innerHTML = "";
      pages.forEach(function (p, n) {
        var c = document.createElement("canvas"), k = 2; c.width = p.w * k; c.height = p.h * k; c.className = "doc-page";
        c.setAttribute("role", "img"); c.setAttribute("aria-label", "Preview of page " + (n + 1));
        var x = c.getContext("2d"); x.scale(k, k); x.fillStyle = "#fff"; x.fillRect(0, 0, p.w, p.h);
        p.ops.forEach(function (o) {
          if (o.img) x.drawImage(o.el, o.x, o.y, o.w, o.h);
          else if (o.l) { x.strokeStyle = "#000"; x.lineWidth = o.lw; x.beginPath(); x.moveTo(o.l[0], o.l[1]); x.lineTo(o.l[2], o.l[3]); x.stroke(); }
          else if (o.r) { if (o.fill) { x.fillStyle = "#000"; x.fillRect.apply(x, o.r); } else { x.strokeStyle = "#000"; x.lineWidth = o.lw; x.strokeRect.apply(x, o.r); } }
          else {
            x.fillStyle = o.white ? "#fff" : "#000"; x.font = (o.b ? "700 " : "400 ") + o.s + "px HubDoc, Tahoma, sans-serif"; x.textBaseline = "alphabetic";
            var at = textX(o), extra = spacing(o);
            if (extra) String(o.t).split(" ").forEach(function (w) { x.fillText(w, at, o.y); at += width(w + " ", o.s, o.b) + extra; });
            else x.fillText(o.t, at, o.y);
          }
        });
        host.appendChild(c);
      });
    });
  }
  window.HubPDF = { make: make, preview: preview, width: width, wrap: wrap };
})();


;

/* ===== students.js : Exams, Study Planner, Cover Pages, GPA, Opportunities, CV, Teach me ===== */
(function () {
  "use strict";
  var H = window.HUB, B = H && H.backend, P = H && H.pages, PDF = window.HubPDF;
  if (!H || !P) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function say(el, text, bad) { if (el) { el.textContent = text || ""; el.classList.toggle("is-bad", !!bad); } }
  function keep(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem("hub-" + k) || "null"); localStorage.setItem("hub-" + k, JSON.stringify(v)); } catch (e) { return null; } }
  function save(blob, name) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
  }
  function fname(s) { return String(s).replace(/[^\p{L}\p{N} _.-]+/gu, " ").replace(/\s+/g, "_").slice(0, 60); }
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function day(s) { return new Date(s + "T12:00:00"); }
  function nice(s, o) { return day(s).toLocaleDateString("en-GB", o || { weekday: "short", day: "numeric", month: "short", year: "numeric" }); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ================= TEACH ME (AI tutor) ================= */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-tutor]"); if (!b) return;
    setTutor(H.tutor ? "" : $("#ai-tlang").value);
  });
  document.addEventListener("change", function (e) { if (e.target.id === "ai-tlang" && H.tutor) setTutor(e.target.value); });
  function setTutor(lang) {
    H.tutor = lang || "";
    var b = $("[data-tutor]"); if (!b) return;
    b.setAttribute("aria-pressed", H.tutor ? "true" : "false");
    b.textContent = H.tutor ? "\ud83c\udf93 Teach me: ON" : "\ud83c\udf93 Teach me";
    var i = $("#ai-input"); if (i) i.placeholder = H.tutor ? "What do you want to learn?" : "Type your question...";
  }
  function openTutor(text) {
    var panel = $("#ai-panel"), fab = $(".ai-fab");
    if (fab && !(panel && panel.classList.contains("is-open"))) fab.click();
    setTimeout(function () {
      var i = $("#ai-input"); if (!i) return;
      var sel = $("#ai-tlang"); if (sel) setTutor(sel.value);
      if (text) i.value = text.slice(0, 1000);
      i.focus();
    }, 60);
  }

  /* ================= EXAM PRACTICE ================= */
  var ex = null, tick = null;
  P.exam = function () {
    var box = $("#ex-box"); if (!box) return;
    var best = keep("exam-best") || {};
    function menu() {
      clearInterval(tick); ex = null;
      box.innerHTML = Object.keys(window.EXAMS).map(function (name) {
        var E = window.EXAMS[name];
        return '<div class="x-card"><h3>' + name + " practice</h3><p class=\"x-note\">10 questions, " + Math.round(E.secs * 10 / 60) + ' minutes per paper</p><div class="btn-row">' +
          Object.keys(E.subjects).map(function (s) { var b = best[name + "/" + s]; return '<button type="button" class="btn btn--ghost btn--sm" data-go="' + name + "/" + s + '">' + s + (b != null ? " \u00b7 best " + b + "/10" : "") + "</button>"; }).join("") + "</div></div>";
      }).join("");
    }
    function start(key) {
      var p = key.split("/"), E = window.EXAMS[p[0]];
      var q = shuffle(E.subjects[p[1]].slice()).slice(0, 10).map(function (r) { return { q: r[0], right: r[1], opts: shuffle(r.slice(1, 5)), why: r[5] }; });
      ex = { key: key, q: q, a: [], at: 0, end: Date.now() + E.secs * q.length * 1000 };
      clearInterval(tick); tick = setInterval(clock, 1000); show();
    }
    function clock() {
      if (!ex || ex.done) return clearInterval(tick);
      var left = Math.max(0, Math.round((ex.end - Date.now()) / 1000)), el = $("#ex-time");
      if (el) { el.textContent = Math.floor(left / 60) + ":" + ("0" + left % 60).slice(-2); el.classList.toggle("is-low", left < 60); }
      if (!left) finish(true);
    }
    function show() {
      var q = ex.q[ex.at];
      box.innerHTML = '<div class="x-card ex-run"><div class="ex-top"><span>' + esc(ex.key.replace("/", " \u00b7 ")) + '</span><b id="ex-time" role="timer"></b></div><div class="qz-bar"><i style="width:' + ((ex.at + 1) / ex.q.length * 100) + '%"></i></div><p class="x-note">Question ' + (ex.at + 1) + " of " + ex.q.length + "</p><h3>" + esc(q.q) + '</h3><div class="qz-opts">' +
        q.opts.map(function (o, i) { return '<button type="button" data-pick="' + i + '" aria-pressed="' + (ex.a[ex.at] === o) + '">' + esc(o) + "</button>"; }).join("") +
        '</div><div class="btn-row"><button type="button" class="btn btn--ghost btn--sm" data-nav="-1"' + (ex.at ? "" : " disabled") + '>Back</button><button type="button" class="btn btn--sm" data-nav="1">' + (ex.at === ex.q.length - 1 ? "Finish" : "Next") + '</button><button type="button" class="btn btn--ghost btn--sm" data-menu>Stop</button></div></div>';
      clock();
    }
    function finish(timeUp) {
      clearInterval(tick); ex.done = true;
      var score = ex.q.filter(function (q, i) { return ex.a[i] === q.right; }).length;
      if (best[ex.key] == null || score > best[ex.key]) { best[ex.key] = score; keep("exam-best", best); }
      box.innerHTML = '<div class="x-card">' + (timeUp ? "<p><b>Time is up.</b></p>" : "") + '<h3 class="qz-score">' + score + " / " + ex.q.length + '</h3><p>Read every explanation below. That is where the learning happens.</p><div class="btn-row"><button type="button" class="btn" data-go="' + ex.key + '">Try again</button><button type="button" class="btn btn--ghost" data-menu>Other subjects</button></div></div><ul class="qz-review">' +
        ex.q.map(function (q, i) {
          var ok = ex.a[i] === q.right;
          return '<li class="' + (ok ? "ok" : "no") + '"><b>' + (i + 1) + ". " + esc(q.q) + "</b><span>" + (ok ? "\u2713 " : "\u2717 " + (ex.a[i] ? "You chose: " + esc(ex.a[i]) + ". " : "Not answered. ") + "Correct: ") + esc(q.right) + "</span><em>" + esc(q.why) + "</em>" + (ok ? "" : '<button type="button" class="btn btn--ghost btn--sm" data-teach="' + i + '">Teach me this</button>') + "</li>";
        }).join("") + "</ul>";
      box.scrollIntoView({ block: "start" });
    }
    box.onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var d = b.dataset;
      if (d.go) start(d.go);
      else if (b.hasAttribute("data-menu")) menu();
      else if (d.pick) { ex.a[ex.at] = ex.q[ex.at].opts[+d.pick]; $$("[data-pick]", box).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); }
      else if (d.nav) {
        var n = ex.at + +d.nav;
        if (n >= ex.q.length) { var left = ex.q.length - ex.a.filter(Boolean).length; if (!left || window.confirm(left + " question(s) not answered. Finish now?")) finish(); }
        else { ex.at = n; show(); }
      }
      else if (d.teach) { var q = ex.q[+d.teach]; openTutor("Teach me this " + ex.key.split("/").join(" ") + " question: " + q.q); }
    };
    $("#ex-tutor").onclick = function () { openTutor(""); };
    if (ex && !ex.done) { show(); clearInterval(tick); tick = setInterval(clock, 1000); } else menu();
  };

  /* ================= STUDY PLANNER ================= */
  function buildPlan(c) {
    var today = day(iso(new Date())), subs = c.subjects.filter(function (s) { return s.name && s.date && day(s.date) > today; });
    if (!subs.length) return null;
    var last = subs.reduce(function (a, s) { return s.date > a ? s.date : a; }, ""), out = [], done = subs.map(function () { return 0; });
    var per = Math.max(1, Math.round(c.hours * 60 / 60)), hm = c.start.split(":"), startMin = +hm[0] * 60 + +hm[1];
    for (var d = new Date(today), n = 0; iso(d) < last && n < 150; d.setDate(d.getDate() + 1), n++) {
      var ds = iso(d), next = new Date(d); next.setDate(next.getDate() + 1); var tomorrow = iso(next);
      var live = subs.map(function (s, i) { return { s: s, i: i }; }).filter(function (o) { return o.s.date > ds; });
      var urgent = live.filter(function (o) { return o.s.date === tomorrow; });
      if (d.getDay() === c.rest && !urgent.length) { out.push({ date: ds, items: [] }); continue; }
      var items = [], used = {};
      for (var k = 0; k < per; k++) {
        var pool = urgent.length && k < Math.ceil(per * .7) ? urgent : live;
        var pick = pool.map(function (o) {
          var left = Math.max(1, Math.round((day(o.s.date) - d) / 864e5));
          return { o: o, v: o.s.level * (1 + 4 / left) / (done[o.i] + 1) / (1 + (used[o.i] || 0)) };
        }).sort(function (a, b) { return b.v - a.v; })[0].o;
        done[pick.i]++; used[pick.i] = (used[pick.i] || 0) + 1;
        var m = startMin + k * 60, t = function (v) { return ("0" + Math.floor(v / 60) % 24).slice(-2) + ":" + ("0" + v % 60).slice(-2); };
        items.push({ from: t(m), to: t(m + 45), name: pick.s.name, task: pick.s.date === tomorrow ? "Final revision" : ["Read and make notes", "Practise questions", "Test yourself from memory"][(done[pick.i] - 1) % 3] });
      }
      out.push({ date: ds, items: items });
    }
    return { days: out, subs: subs };
  }
  function ics(plan) {
    var x = function (s) { return String(s).replace(/[\\;,]/g, "\\$&").replace(/\n/g, " "); }, n = 0;
    var L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Alfred Vandi Tech Hub//Study Planner//EN"];
    function ev(date, a, b, title) {
      L.push("BEGIN:VEVENT", "UID:plan-" + (n++) + "-" + Date.now() + "@techhub", "DTSTAMP:" + new Date().toISOString().replace(/[-:]|\.\d+/g, ""));
      if (a) L.push("DTSTART:" + date.replace(/-/g, "") + "T" + a.replace(":", "") + "00", "DTEND:" + date.replace(/-/g, "") + "T" + b.replace(":", "") + "00", "BEGIN:VALARM", "TRIGGER:-PT10M", "ACTION:DISPLAY", "DESCRIPTION:" + x(title), "END:VALARM");
      else L.push("DTSTART;VALUE=DATE:" + date.replace(/-/g, ""));
      L.push("SUMMARY:" + x(title), "END:VEVENT");
    }
    plan.days.forEach(function (d) { d.items.forEach(function (i) { ev(d.date, i.from, i.to < i.from ? "23:59" : i.to, "Study " + i.name + ": " + i.task); }); });
    plan.subs.forEach(function (s) { ev(s.date, "", "", "EXAM: " + s.name); });
    L.push("END:VCALENDAR");
    return new Blob([L.join("\r\n")], { type: "text/calendar" });
  }
  function flow(title, sub) { /* simple multi-page A4 text document */
    var pages = [], y;
    function page() { pages.push({ w: 595, h: 842, ops: [] }); y = 56; }
    page();
    var api = {
      pages: pages,
      room: function (h) { if (y + h > 800) page(); },
      gap: function (h) { y += h; },
      rule: function () { pages[pages.length - 1].ops.push({ l: [50, y, 545, y], lw: 1 }); y += 4; },
      text: function (t, s, o) {
        o = o || {};
        PDF.wrap(t, s, o.b, 495 - (o.indent || 0)).forEach(function (line, i) {
          api.room(s * 1.45);
          var ops = pages[pages.length - 1].ops;
          if (o.bullet && !i) ops.push({ t: "\u2022", x: 50 + (o.indent || 0) - 10, y: y + s, s: s });
          ops.push({ t: line, x: o.center ? 297.5 : 50 + (o.indent || 0), al: o.center ? "center" : "", y: y + s, s: s, b: o.b });
          y += s * 1.45;
        });
      }
    };
    if (title) { api.text(title, 18, { b: true }); if (sub) api.text(sub, 10); api.gap(4); api.rule(); api.gap(8); }
    return api;
  }
  P.planner = function () {
    var form = $("#pl-form"); if (!form) return;
    var rows = $("#pl-rows"), msg = $("#pl-msg"), out = $("#pl-out"), plan = null, all = false;
    var cfg = keep("planner") || { subjects: [{ name: "", date: "", level: 2 }], hours: 2, start: "18:00", rest: 0 };
    function row(s) {
      var d = document.createElement("div"); d.className = "x-row";
      d.innerHTML = '<input type="text" placeholder="Subject" aria-label="Subject" maxlength="40" value="' + esc(s.name) + '"><input type="date" aria-label="Exam date" value="' + esc(s.date) + '"><select aria-label="How hard is it for you?"><option value="1">Easy for me</option><option value="2">Average</option><option value="3">Hard for me</option></select><button type="button" class="x-del" aria-label="Remove subject">\u00d7</button>';
      d.children[2].value = s.level; d.children[3].onclick = function () { d.remove(); };
      rows.appendChild(d);
    }
    cfg.subjects.forEach(row);
    $("#pl-hours").value = cfg.hours; $("#pl-start").value = cfg.start; $("#pl-rest").value = cfg.rest;
    $("#pl-add").onclick = function () { row({ name: "", date: "", level: 2 }); };
    function paint() {
      var today = day(iso(new Date()));
      var list = plan.days.filter(function (d) { return d.date >= iso(today); });
      out.innerHTML = '<div class="x-grid">' + plan.subs.map(function (s) { var n = Math.round((day(s.date) - today) / 864e5); return '<div class="x-card pl-count"><b>' + n + "</b><span>day" + (n === 1 ? "" : "s") + " to " + esc(s.name) + "</span><small>" + nice(s.date) + "</small></div>"; }).join("") + "</div>" +
        '<div class="btn-row"><button type="button" class="btn" data-ics>Add to my calendar</button><button type="button" class="btn btn--ghost" data-pdf>Download PDF</button></div><p class="x-note">The calendar file gives a reminder 10 minutes before each session.</p><h2>Your daily timetable</h2>' +
        (all ? list : list.slice(0, 7)).map(function (d) { return '<div class="x-card pl-day"><h3>' + nice(d.date) + "</h3>" + (d.items.length ? "<ul>" + d.items.map(function (i) { return "<li><time>" + i.from + "\u2013" + i.to + "</time> <b>" + esc(i.name) + "</b><br><small>" + i.task + "</small></li>"; }).join("") + "</ul>" : "<p>Rest day</p>") + "</div>"; }).join("") +
        (!all && list.length > 7 ? '<button type="button" class="btn btn--ghost" data-all>Show all ' + list.length + " days</button>" : "");
    }
    out.onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-all")) { all = true; paint(); }
      if (b.hasAttribute("data-ics")) save(ics(plan), "study_plan.ics");
      if (b.hasAttribute("data-pdf")) {
        var f = flow("My Study Plan", "Made with Alfred Vandi's Tech Hub");
        plan.days.forEach(function (d) { f.room(40); f.text(nice(d.date), 11, { b: true }); (d.items.length ? d.items : [null]).forEach(function (i) { f.text(i ? i.from + " - " + i.to + "   " + i.name + " (" + i.task + ")" : "Rest day", 9.5, { indent: 10 }); }); f.gap(6); });
        save(PDF.make(f.pages), "study_plan.pdf");
      }
    };
    function make(quiet) {
      cfg = { subjects: $$(".x-row", rows).map(function (d) { return { name: d.children[0].value.trim(), date: d.children[1].value, level: +d.children[2].value }; }), hours: Math.min(8, Math.max(1, +$("#pl-hours").value || 2)), start: $("#pl-start").value || "18:00", rest: +$("#pl-rest").value };
      plan = buildPlan(cfg);
      if (!plan) { out.innerHTML = ""; if (!quiet) say(msg, "Add at least one subject with an exam date after today.", true); return; }
      keep("planner", cfg); say(msg, ""); all = false; paint();
    }
    form.onsubmit = function (e) { e.preventDefault(); make(); };
    make(true);
  };

  /* ================= COVER PAGES ================= */
  
  var FACULTY = "FACULTY OF INFORMATION AND COMMUNICATION TECHNOLOGY";
  var HONEST_I = ["I, hereby attest that contents of this attachment are my own work. Referenced works, articles, art,", "programs, papers or parts thereof are acknowledged at the end of this paper. This includes data", "excerpted from CD-ROMs, the Internet, other private networks, and other people\u2019s disk of the computer", "system."];
  var HONEST_G = ["We, hereby attest that contents of this attachment are my own work.  Referenced works, articles,", "art, programs, papers or parts thereof are acknowledged at the end of this paper.  This includes", "data excerpted from CD-ROMs, the Internet, other private networks, and other people\u2019s disk of the", "computer system."];
  function fitT(t, x, y, s, max, o) { while (s > 5 && PDF.width(t, s, o && o.b) > max) s -= .25; return Object.assign({ t: t, x: x, y: y, s: s }, o || {}); }
  function line(x1, x2, y, lw) { return { l: [x1, y, x2, y], lw: lw }; }

  function individual(v) {
    var o = [{ img: window.LU_LOGO, x: 209.6, y: 72, w: 179.9, h: 102.8 }];
    var fac = v.original ? "FALCULTY OF INFORMATION AND COMMUNICATION TECNOLOGY" : v.faculty;
    o.push(fitT(fac, 297.65, 201.1, 13.6, 470, { b: true, al: "center" }), line(70.8, 510, 214, 4.5));
    o.push(fitT(v.course, 297.65, 241.3, 14, 440, { b: true, al: "center" }), line(74.4, 513.6, 254.4, 4.5));
    function row(label, lx, vx, value, y) { if (label) o.push({ t: label, x: lx, y: y, s: 11, b: true }); o.push(fitT(value, vx, y, 11, 523 - vx)); }
    row("Title", 71.3, 172.9, ":  " + v.title, 306.4);
    row("Issue Date", 71.3, 174.9, ": " + v.issue, 328.7);
    row("Due Date", 71.3, 174.9, ": " + v.due, 351.1);
    row("Lecturer", 72, 169.9, ": " + v.lecturer, 373.4);
    row("Name of Student", 71.3, 171.4, ": " + v.name, 392.5);
    o.push({ t: "S", x: 71.3, y: 413.1, s: 11 }, { t: "tudent ID No.", x: 77.4, y: 413.1, s: 11, b: true }); row("", 0, 171.4, ": " + v.id, 413.1);
    row("Class", 71.3, 169.6, ": " + v.klass, 433.6);
    var sem = ":  " + v.semester + " of ";
    row("Semester/Year", 71.3, 168.7, sem, 452.8); o.push({ t: v.year, x: 168.7 + PDF.width(sem, 11), y: 452.8, s: 10 });
    o.push(line(71.1, 503.4, 469.4, 3));
    [486.3, 498.4, 510.4, 522.5].forEach(function (y, i) { o.push({ t: HONEST_I[i], x: i ? 72.9 : 72.3, y: y, s: 10, j: i < 3 ? 450.4 : 0 }); });
    o.push({ t: "Student\u2019s Signature :", x: 71.3, y: 548.9, s: 9 }, { t: "Date:", x: 396.2, y: 548.9, s: 10 }, line(71.1, 503.4, 565.1, 3));
    o.push({ r: [72.55, 577.55, 303.1, 171.2], lw: .5 }, { t: "LECTURER\u2019S " + (v.original ? "COMMMENTS" : "COMMENTS") + "/GRADE:", x: 77.9, y: 587.8, s: 10 });
    [["for office use only upon receive", 376.4, 589.4, 6.5], ["Remark", 376.4, 603.5, 10], ["DATE", 376.4, 671.5, 10], [":", 410, 671.5, 10], ["TIME", 376.4, 687.5, 10], [":", 411.6, 687.5, 10], ["RECEIVER\u2019S NAME :", 376.4, 703.4, 10]]
      .forEach(function (t) { o.push({ t: t[0], x: t[1], y: t[2], s: t[3] }); });
    return [{ w: 595.32, h: 841.92, ops: o }];
  }

  function group(v) {
    var size = 398.1 / PDF.width(FACULTY, 1, true);
    var o = [{ img: window.LU_LOGO, x: 237.9, y: 48.6, w: 140.8, h: 79.6 }];
    o.push(fitT(v.faculty, 308.35, 147.5, size, 436, { b: true, al: "center" }), line(86.3, 525, 157.9, 4.4));
    o.push(fitT(v.course, 317.7, 176.3, size, 430, { b: true, al: "center" }), line(88.1, 527.2, 187.5, 4.4));
    [["Title", 156.7, ": " + v.title], ["Due date", 155.8, ":  " + v.due], ["Semester", 156.9, ":  " + v.semester], ["Year", 157.5, ":  " + v.year], ["Class", 157, ":  " + v.klass], ["Lecturer", 158.3, ": " + v.lecturer], ["Group", 158.3, ": " + v.group]]
      .forEach(function (r, i) { var y = [226.7, 240.4, 254, 267.6, 281.2, 294.9, 308.4][i]; o.push({ t: r[0], x: 87.7, y: y, s: 10 }, fitT(r[2], r[1], y, 10, 525 - r[1])); });
    o.push(line(101.8, 541, 327.7, 4.5), { t: "Academic Honesty Policy Statement", x: 87.7, y: 349.7, s: 10 });
    [363.2, 376, 389, 401.8].forEach(function (y, i) { o.push({ t: HONEST_G[i], x: i ? 88.2 : 87.7, y: y, s: 10, j: i < 3 ? 434.9 : 0 }); });
    o.push(line(101.8, 541, 421.4, 4.5));
    var X = [86.35, 123.55, 237.05, 318.05, 390.05, 458.75, 552.15], pages = [{ w: 612, h: 792, ops: o }], top, y;
    function header(at) {
      top = at; o.push({ r: [86.1, at, 466.3, 36.8], fill: true });
      [["NO", 95.5], ["NAME", 129], ["SURNAME", 242.3], ["ID", 320.6], ["SIGN", 392.2], ["DATE", 459.8]].forEach(function (h) { o.push({ t: h[0], x: h[1], y: at + 23.1, s: 11, b: true, white: true }); });
      y = at + 36.8;
    }
    function close() { X.forEach(function (x) { o.push({ l: [x, top + 36.8, x, y], lw: .5 }); }); }
    header(443.9);
    v.members.forEach(function (m, i) {
      var cells = [PDF.wrap(m.first.toUpperCase(), 10, true, 103), PDF.wrap(m.last.toUpperCase(), 10, true, 72), PDF.wrap(m.id, 10, true, 62)];
      var h = Math.max(31.8, 16 + 13 * Math.max(cells[0].length, cells[1].length, cells[2].length));
      if (y + h > 740) { close(); o = []; pages.push({ w: 612, h: 792, ops: o }); header(72); }
      o.push({ t: String(i + 1), x: 91.5, y: y + 16.6, s: 10, b: true });
      cells.forEach(function (c, k) { c.forEach(function (t, j) { o.push({ t: t, x: [129, 242.4, 323.1][k], y: y + 16.6 + j * 13, s: 10, b: true }); }); });
      y += h; o.push({ l: [86.1, y, 552.4, y], lw: .5 });
    });
    close();
    return pages;
  }

  P.cover = function () {
    var root = $("#cv-root"); if (!root) return;
    var rows = $("#co-members"), msg = $("#co-msg"), prev = $("#co-preview"), timer;
    var F = ["faculty", "course", "title", "issue", "due", "lecturer", "name", "id", "klass", "semester", "year", "group"];
    var st = keep("cover") || { type: "individual", v: { faculty: FACULTY }, members: [] };
    var type = st.type;
    function memberRow(m) {
      var d = document.createElement("div"); d.className = "x-row co-row";
      d.innerHTML = '<span></span><input type="text" placeholder="First name(s)" aria-label="First names" maxlength="60" value="' + esc(m.first) + '"><input type="text" placeholder="Surname" aria-label="Surname" maxlength="40" value="' + esc(m.last) + '"><input type="text" placeholder="Student ID" aria-label="Student ID" inputmode="numeric" maxlength="20" value="' + esc(m.id) + '"><button type="button" class="x-del" aria-label="Remove member">\u00d7</button>';
      d.lastChild.onclick = function () { d.remove(); number(); later(); };
      rows.appendChild(d); number();
    }
    function number() { $$(".co-row > span", rows).forEach(function (s, i) { s.textContent = i + 1; }); }
    function read() {
      var v = {}; F.forEach(function (k) { v[k] = $("#co-" + k).value.trim(); });
      v.original = $("#co-original").checked;
      v.members = $$(".co-row", rows).map(function (d) { return { first: d.children[1].value.trim(), last: d.children[2].value.trim(), id: d.children[3].value.trim() }; }).filter(function (m) { return m.first || m.last || m.id; });
      return v;
    }
    function pages() { var v = read(); v.faculty = (v.faculty || FACULTY).toUpperCase(); v.course = v.course.toUpperCase(); return type === "group" ? group(v) : individual(v); }
    function paint() { if (!prev.isConnected) return; var v = read(); keep("cover", { type: type, v: v, members: v.members }); PDF.preview(prev, pages()); }
    function later() { clearTimeout(timer); timer = setTimeout(paint, 300); }
    function mode(t) {
      type = t;
      $$("[data-type]", root).forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.type === t ? "true" : "false"); });
      $$("[data-only]", root).forEach(function (el) { el.hidden = el.dataset.only !== t; });
      paint();
    }
    F.forEach(function (k) { if (st.v[k] != null) $("#co-" + k).value = st.v[k]; });
    $("#co-original").checked = !!st.v.original;
    (st.members.length ? st.members : [{}, {}]).forEach(function (m) { memberRow({ first: m.first || "", last: m.last || "", id: m.id || "" }); });
    root.oninput = later;
    root.onchange = later;
    $("#co-add").onclick = function () { memberRow({ first: "", last: "", id: "" }); };
    $("#co-clear").onclick = function () { if (window.confirm("Clear all the details you typed?")) { $("#co-original").checked = false; F.forEach(function (k) { $("#co-" + k).value = k === "faculty" ? FACULTY : ""; }); rows.innerHTML = ""; memberRow({ first: "", last: "", id: "" }); paint(); } };
    $$("[data-type]", root).forEach(function (b) { b.onclick = function () { mode(b.dataset.type); }; });
    $("#co-save").onclick = function () {
      var v = read(), miss = [];
      if (!v.course) miss.push("course"); if (!v.title) miss.push("title"); if (!v.lecturer) miss.push("lecturer"); if (!v.klass) miss.push("class");
      if (type === "individual") { if (!v.name) miss.push("your name"); if (!v.id) miss.push("your student ID"); }
      else if (!v.members.length || v.members.some(function (m) { return !m.first || !m.last || !m.id; })) miss.push("every member's first name, surname and ID");
      if (miss.length) return say(msg, "Please add: " + miss.join(", ") + ".", true);
      save(PDF.make(pages()), fname((type === "group" ? v.group || "Group" : v.name) + " " + (v.course.split(":")[0] || "") + " cover page") + ".pdf");
      say(msg, "Downloaded. Print it, then sign and date by hand.");
    };
    mode(type);
  };

  /* ================= GPA ================= */
  var SCALE = [["A+", 4], ["A", 4], ["A-", 3.7], ["B+", 3.3], ["B", 3], ["B-", 2.7], ["C+", 2.3], ["C", 2], ["C-", 1.7], ["D", 1], ["F", 0]];
  P.gpa = function () {
    var root = $("#gp-root"); if (!root) return;
    var st = keep("gpa") || { rows: [{}, {}, {}, {}, {}], scale: SCALE, cur: "", cred: "", target: "", next: "" };
    var rows = $("#gp-rows");
    function row(r) {
      var d = document.createElement("div"); d.className = "x-row gp-row";
      d.innerHTML = '<input type="text" placeholder="Course" aria-label="Course" value="' + esc(r.name) + '"><input type="number" min="0" max="30" step="0.5" placeholder="Credits" aria-label="Credit hours" value="' + esc(r.cr) + '"><select aria-label="Grade"><option value="">Grade</option>' + st.scale.map(function (g) { return "<option>" + esc(g[0]) + "</option>"; }).join("") + '</select><button type="button" class="x-del" aria-label="Remove course">\u00d7</button>';
      d.children[2].value = r.g || "";
      d.children[3].onclick = function () { d.remove(); calc(); };
      rows.appendChild(d);
    }
    function points(g) { var f = st.scale.filter(function (x) { return x[0] === g; })[0]; return f ? f[1] : null; }
    function calc() {
      st.rows = $$(".gp-row", rows).map(function (d) { return { name: d.children[0].value, cr: d.children[1].value, g: d.children[2].value }; });
      ["cur", "cred", "target", "next"].forEach(function (k) { st[k] = $("#gp-" + k).value; });
      keep("gpa", st);
      var cr = 0, pts = 0;
      st.rows.forEach(function (r) { var p = points(r.g), c = +r.cr; if (p != null && c > 0) { cr += c; pts += p * c; } });
      var cur = st.cur === "" ? null : +st.cur, done = +st.cred || 0, has = cur != null && done > 0;
      var total = has ? (cur * done + pts) / (done + cr) : cr ? pts / cr : null;
      $("#gp-out").innerHTML = '<div class="gp-nums"><div><b>' + (cr ? (pts / cr).toFixed(2) : "\u2013") + "</b><span>Semester GPA</span></div><div><b>" + (total != null ? total.toFixed(2) : "\u2013") + "</b><span>New CGPA</span></div></div>";
      var t = +st.target, n = +st.next, need = $("#gp-need");
      if (!t || !n || total == null) { need.textContent = "Add your grades, a target CGPA and next semester's credits."; return; }
      var base = (has ? done : 0) + cr, max = Math.max.apply(null, st.scale.map(function (g) { return g[1]; })), r = (t * (base + n) - total * base) / n;
      need.textContent = r > max + 1e-9 ? "You would need " + r.toFixed(2) + ", which is above " + max.toFixed(2) + ". One semester is not enough for that target. The best CGPA you can reach next semester is " + ((total * base + max * n) / (base + n)).toFixed(2) + "."
        : r <= 0 ? "You will stay at or above " + t.toFixed(2) + " even with a very low semester. Still aim high." : "You need a GPA of at least " + (Math.ceil(r * 100 - 1e-6) / 100).toFixed(2) + " next semester to reach a CGPA of " + t.toFixed(2) + ".";
    }
    function draw() {
      rows.innerHTML = ""; st.rows.forEach(row);
      $("#gp-scale").innerHTML = st.scale.map(function (g, i) { return '<label>' + esc(g[0]) + '<input type="number" step="0.01" min="0" max="10" data-scale="' + i + '" value="' + g[1] + '"></label>'; }).join("");
      ["cur", "cred", "target", "next"].forEach(function (k) { $("#gp-" + k).value = st[k]; });
      calc();
    }
    root.oninput = function (e) { if (e.target.dataset.scale) st.scale[+e.target.dataset.scale][1] = +e.target.value || 0; calc(); };
    root.onchange = calc;
    $("#gp-add").onclick = function () { row({}); };
    $("#gp-reset").onclick = function () { st = { rows: [{}, {}, {}, {}, {}], scale: SCALE.map(function (g) { return g.slice(); }), cur: "", cred: "", target: "", next: "" }; draw(); };
    st.scale = st.scale.map(function (g) { return g.slice(); });
    draw();
  };

  /* ================= SCHOLARSHIPS AND INTERNSHIPS ================= */
  P.opps = function () {
    var list = $("#op-list"); if (!list) return;
    var c = B && B.client ? B.client() : null, msg = $("#op-msg"), items = [], editing = "";
    var admin = !!(B && B.isAdmin && B.isAdmin()), form = $("#op-form");
    $("#op-admin").hidden = !admin;
    var F = ["kind", "title", "provider", "country", "level", "summary", "deadline", "deadline_note", "url"];
    function left(d) { return Math.round((day(d) - day(iso(new Date()))) / 864e5); }
    function paint() {
      var q = $("#op-q").value.trim().toLowerCase(), k = $("#op-kind").value;
      var show = items.filter(function (o) {
        if (!admin && (!o.approved || (o.deadline && left(o.deadline) < 0))) return false;
        return (!k || o.kind === k) && (!q || (o.title + " " + o.country + " " + o.provider + " " + o.level).toLowerCase().indexOf(q) > -1);
      }).sort(function (a, b) { return (a.approved - b.approved) || String(a.deadline || "9999").localeCompare(String(b.deadline || "9999")); });
      list.innerHTML = show.length ? show.map(function (o) {
        var n = o.deadline ? left(o.deadline) : null;
        return '<article class="x-card">' + (admin ? '<span class="bk-tag ' + (o.approved ? "bk-tag--confirmed" : "") + '">' + (o.approved ? "published" : "waiting for your approval") + "</span>" : "") +
          '<p class="x-note">' + (o.kind === "internship" ? "Internship" : "Scholarship") + " \u00b7 " + esc(o.country) + "</p><h3>" + esc(o.title) + "</h3><p>" + esc(o.summary) + "</p><p><b>" + esc(o.level) + "</b></p><p>\ud83d\uddd3 " + (o.deadline ? "Deadline " + nice(o.deadline) + (n >= 0 ? " (" + n + " days left)" : " (closed)") : "No single date") + (o.deadline_note ? "<br><small>" + esc(o.deadline_note) + "</small>" : "") + "</p>" +
          (/^https:\/\//.test(o.url) ? '<a class="btn btn--sm" target="_blank" rel="noopener" href="' + esc(o.url) + '">Official website</a>' : "") +
          (admin ? '<div class="st-bar"><button type="button" class="btn btn--sm" data-pub="' + o.id + '">' + (o.approved ? "Hide" : "Approve") + '</button><button type="button" class="btn btn--ghost btn--sm" data-edit="' + o.id + '">Edit</button><button type="button" class="btn btn--ghost btn--sm" data-rm="' + o.id + '">Delete</button></div>' : "") + "</article>";
      }).join("") : '<p class="x-empty">' + (items.length ? "Nothing matches, or the listings are still being checked." : "Listings are coming soon.") + "</p>";
    }
    function load() {
      if (!c) { paint(); return; }
      c.from("opportunities").select("*").order("created_at", { ascending: true }).then(function (r) {
        if (!list.isConnected) return;
        if (r.error) { say(msg, admin ? "Run students.sql in Supabase to switch this on." : "This part is not switched on yet.", true); }
        items = r.data || []; paint();
      }).catch(function () { say(msg, "No connection. Try again.", true); });
    }
    function done(r) { if (r.error) throw new Error(r.error.message); load(); }
    function fail(e) { say($("#op-amsg"), e.message, true); }
    $("#op-q").oninput = paint; $("#op-kind").onchange = paint;
    list.onclick = function (e) {
      var b = e.target.closest("button"); if (!b || !c) return;
      var d = b.dataset, id = d.pub || d.edit || d.rm, o = items.filter(function (x) { return String(x.id) === id; })[0]; if (!o) return;
      if (d.pub) c.from("opportunities").update({ approved: !o.approved }).eq("id", id).then(done).catch(fail);
      if (d.rm && window.confirm("Delete this listing?")) c.from("opportunities").delete().eq("id", id).then(done).catch(fail);
      if (d.edit) { editing = id; F.forEach(function (k) { $("#op-" + (k === "kind" ? "fkind" : k)).value = o[k] || ""; }); $("#op-submit").textContent = "Save changes"; form.scrollIntoView({ behavior: "smooth" }); }
    };
    form.onsubmit = function (e) {
      e.preventDefault();
      var v = {}; F.forEach(function (k) { v[k] = $("#op-" + (k === "kind" ? "fkind" : k)).value.trim(); });
      v.deadline = v.deadline || null;
      if (!v.title || !v.country || !/^https:\/\//.test(v.url)) return say($("#op-amsg"), "Add a title, country and an official link starting with https://", true);
      var q = editing ? c.from("opportunities").update(v).eq("id", editing) : c.from("opportunities").insert(v);
      q.then(function (r) { done(r); form.reset(); editing = ""; $("#op-submit").textContent = "Add (waiting for approval)"; say($("#op-amsg"), "Saved."); }).catch(fail);
    };
    load();
  };
  var was = "";
  if (B && B.onAuth) B.onAuth(function () { var u = B.user(), s = u ? u.id + u.admin : ""; if (s !== was && document.body.getAttribute("data-page") === "opps") P.opps(); was = s; });

  /* ================= CV BUILDER ================= */
  var CVF = ["name", "headline", "email", "phone", "address", "link", "summary", "education", "experience", "projects", "skills", "awards", "languages", "referees"];
  function cvPages(v) {
    var f = flow();
    f.text(v.name.toUpperCase(), 22, { b: true, center: true });
    if (v.headline) f.text(v.headline, 11.5, { center: true });
    var contact = [v.phone, v.email, v.address, v.link].filter(Boolean).join("  |  ");
    if (contact) f.text(contact, 9.5, { center: true });
    f.gap(6);
    function head(t) { f.room(60); f.gap(8); f.text(t.toUpperCase(), 11, { b: true }); f.rule(); f.gap(3); }
    function blocks(title, text) {
      if (!text.trim()) return;
      head(title);
      text.trim().split(/\n\s*\n/).forEach(function (b) {
        var l = b.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
        f.room(40); f.text(l[0], 10.5, { b: true });
        l.slice(1).forEach(function (s) { f.text(s.replace(/^[-\u2022*]\s*/, ""), 10, { bullet: true, indent: 16 }); });
        f.gap(5);
      });
    }
    function plain(title, text) { if (text.trim()) { head(title); f.text(text.trim(), 10); } }
    plain("Profile", v.summary); blocks("Education", v.education); blocks("Experience", v.experience); blocks("Projects", v.projects);
    plain("Skills", v.skills); plain("Awards and activities", v.awards); plain("Languages", v.languages); plain("Referees", v.referees);
    return f.pages;
  }
  P.cv = function () {
    var root = $("#me-root"); if (!root) return;
    var st = keep("cv") || {}, prev = $("#me-preview"), msg = $("#me-msg"), timer;
    function read() { var v = {}; CVF.forEach(function (k) { v[k] = $("#me-" + k).value.trim(); }); return v; }
    function paint() { if (!prev.isConnected) return; var v = read(); keep("cv", v); v.name = v.name || "Your Name"; PDF.preview(prev, cvPages(v)); }
    CVF.forEach(function (k) { if (st[k]) $("#me-" + k).value = st[k]; });
    root.oninput = function () { clearTimeout(timer); timer = setTimeout(paint, 400); };
    $("#me-save").onclick = function () {
      var v = read();
      if (!v.name || !(v.email || v.phone)) return say(msg, "Add your name and a phone number or email first.", true);
      save(PDF.make(cvPages(v)), fname(v.name + " CV") + ".pdf"); say(msg, "Your CV was downloaded.");
    };
    $("#me-clear").onclick = function () { if (window.confirm("Clear your CV details from this phone?")) { CVF.forEach(function (k) { $("#me-" + k).value = ""; }); paint(); } };
    paint();
  };
})();


;

/* ---------- home portrait: original beat made in the browser (no audio files) ---------- */
(function () {
  var AC = window.AudioContext || window.webkitAudioContext, ctx = null, out, noise, timer = 0, step = 0, next = 0, on = false, io = null;
  var STEP = 60 / 112 / 4; /* 16th notes at 112 BPM */
  var CHORDS = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], ROOT = [33, 29, 36, 31];
  function hz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
  function env(c, dest, t, peak, len, attack) {
    var g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + (attack || 0.004));
    g.gain.exponentialRampToValueAtTime(0.0001, t + len); g.connect(dest); return g;
  }
  function osc(c, dest, type, freq, t, peak, len, attack, slide) {
    var o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + len * .6);
    o.connect(env(c, dest, t, peak, len, attack)); o.start(t); o.stop(t + len + .05);
  }
  function hiss(c, dest, buf, t, peak, len, type, freq) {
    var s = c.createBufferSource(), f = c.createBiquadFilter(); s.buffer = buf; f.type = type; f.frequency.value = freq;
    s.connect(f); f.connect(env(c, dest, t, peak, len)); s.start(t); s.stop(t + len + .02);
  }
  function makeNoise(c) { var b = c.createBuffer(1, c.sampleRate / 2, c.sampleRate), d = b.getChannelData(0), s = 7; for (var i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741824 - 1; } return b; }
  function play(c, dest, buf, i, t) {
    var k = i % 16, bar = Math.floor(i / 16) % 4, ch = CHORDS[bar];
    if (k === 0 || k === 6 || k === 8 || (k === 14 && bar % 2)) osc(c, dest, "sine", 140, t, .8, .32, .003, 45);
    if (k === 4 || k === 12) { hiss(c, dest, buf, t, .22, .13, "bandpass", 1900); osc(c, dest, "triangle", 190, t, .16, .1); }
    if (k === 3 || k === 10) osc(c, dest, "square", 820, t, .05, .05);
    hiss(c, dest, buf, t, k % 4 === 2 ? .13 : .05, k % 4 === 2 ? .07 : .035, "highpass", 7000);
    if (k === 0 || k === 3 || k === 8 || k === 11) osc(c, dest, "sine", hz(ROOT[bar] + (k === 11 ? 7 : 0)), t, .38, .3, .012);
    if (k === 0) ch.forEach(function (n) { osc(c, dest, "triangle", hz(n), t, .05, STEP * 15.5, .25); });
    if (k === 2 || k === 5 || k === 7 || k === 10 || k === 13) osc(c, dest, "triangle", hz(ch[{ 2: 0, 5: 1, 7: 2, 10: 1, 13: 2 }[k]] + 12), t, .11, .2);
  }
  function chain(c) {
    var g = c.createGain(), comp = c.createDynamicsCompressor(); g.gain.value = .55; g.connect(comp); comp.connect(c.destination); return g;
  }
  function tick() { while (next < ctx.currentTime + .15) { play(ctx, out, noise, step++, next); next += STEP; } }
  function label() {
    var b = document.querySelector("[data-beat]"); if (!b) return;
    b.setAttribute("aria-pressed", on ? "true" : "false"); b.querySelector("span").textContent = on ? "Sound on" : "Play beat";
    b.parentNode.classList.toggle("is-beating", on);
  }
  function stop() {
    if (!on) return; on = false; clearInterval(timer); if (io) io.disconnect();
    var c = ctx; ctx = null; if (c) c.close(); label();
  }
  function start() {
    var fig = document.querySelector(".hx"); if (on || !fig || !AC) return;
    ctx = new AC(); out = chain(ctx); noise = makeNoise(ctx); step = 0; next = ctx.currentTime + .08; on = true;
    if (ctx.resume) ctx.resume();
    tick(); timer = setInterval(tick, 40);
    if (window.HubReel) HubReel.restart();
    if (window.IntersectionObserver) { io = new IntersectionObserver(function (e) { if (!e[0].isIntersecting) stop(); }, { threshold: .15 }); io.observe(fig); }
    label();
  }
  function remember(v) { try { localStorage.setItem("hub-beat", v); } catch (e) {} }
  var armed = false; try { armed = localStorage.getItem("hub-beat") === "on"; } catch (e) {}
  document.addEventListener("click", function (e) {
    var t = e.target; if (!t.closest) return;
    if (t.closest("[data-beat]")) { armed = false; if (on) { stop(); remember("off"); } else { start(); remember("on"); } return; }
    var f = t.closest("[data-hx]");
    if (f) { var p = f.parentNode.classList.toggle("is-paused"); if (p) stop(); return; }
    /* browsers only allow sound after a tap: a visitor who had it on gets it back on their first tap */
    if (armed && document.querySelector(".hx") && !t.closest("a,button,input,select,textarea,label,summary")) { armed = false; start(); }
  });
  window.addEventListener("hashchange", stop);
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); });
  document.addEventListener("play", stop, true);
  window.HubBeat = { play: play, chain: chain, noise: makeNoise, step: STEP, isOn: function () { return on; }, stop: stop };
})();

;

/* ---------- home portrait: large words that fill the whole photo ---------- */
(function () {
  var BAR = 8 * 60000 / 112, n = 0, timer = 0, seen = null, still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function fit(fig) {
    var frame = fig.querySelector(".hx-frame"), W = frame.clientWidth, H = frame.clientHeight; if (!W) return;
    Array.prototype.forEach.call(fig.querySelectorAll(".hx-scene"), function (sc) {
      var box = sc.querySelector(".hx-words"), lines = box.querySelectorAll("b"), wide = box.clientWidth, sizes = [], total = 0;
      Array.prototype.forEach.call(lines, function (l, i) {
        var s = l.firstChild; s.style.fontSize = "100px"; var f = 100 * wide / (s.offsetWidth || wide);
        if (l.className === "k") f = Math.min(f, W * .11);
        sizes[i] = f; total += f * 1.16;
      });
      /* stretch or squeeze the letters so the words fill the picture from top to bottom */
      var k = Math.max(.5, Math.min(1.75, box.clientHeight / total));
      Array.prototype.forEach.call(lines, function (l, i) {
        var s = l.firstChild, small = l.className === "k";
        s.style.fontSize = sizes[i].toFixed(1) + "px"; s.style.transform = small ? "" : "scaleY(" + k.toFixed(3) + ")";
        l.style.height = (sizes[i] * 1.16 * (small ? 1 : k)).toFixed(1) + "px";
      });
    });
  }
  function show(fig, i) {
    var sc = fig.querySelectorAll(".hx-scene"), bars = fig.querySelectorAll(".hx-bars i"); n = i % sc.length;
    Array.prototype.forEach.call(sc, function (s, k) { s.classList.toggle("on", k === n); });
    Array.prototype.forEach.call(bars, function (b, k) { b.className = k < n ? "done" : ""; if (k === n) { void b.offsetWidth; b.className = "on"; } });
  }
  function run(fig) {
    clearInterval(timer); if (still) return;
    timer = setInterval(function () {
      if (!fig.isConnected) { clearInterval(timer); return; }
      if (!fig.classList.contains("is-paused") && !document.hidden) show(fig, n + 1);
    }, BAR);
  }
  function setup() {
    var fig = document.querySelector(".hx"); if (!fig || fig === seen) return; seen = fig;
    var go = function () { if (fig.isConnected) fit(fig); };
    go(); show(fig, 0); run(fig);
    if (document.fonts) document.fonts.load('400 100px "HubAnton"').then(go, go);
    if (window.ResizeObserver) new ResizeObserver(go).observe(fig.querySelector(".hx-frame"));
    /* keep the floating buttons out of the way while the photo fills the screen */
    if (window.IntersectionObserver) new IntersectionObserver(function (e) {
      document.body.classList.toggle("reel-on", e[0].isIntersecting && e[0].intersectionRatio > .5);
    }, { threshold: [0, .5, .75] }).observe(fig);
  }
  window.HubReel = { restart: function () { var f = document.querySelector(".hx"); if (f) { f.classList.remove("is-paused"); show(f, 0); run(f); } }, show: show };
  new MutationObserver(function () { setup(); if (!document.querySelector(".hx")) document.body.classList.remove("reel-on"); }).observe(document.body, { childList: true, subtree: true });
  setup();
})();

;
/* ---------- exam questions added from the site by the owner ---------- */
(function () {
  "use strict";
  var H = window.HUB, B = H && H.backend, P = H && H.pages; if (!H || !P || !P.exam || !window.EXAMS) return;
  var base = JSON.parse(JSON.stringify(window.EXAMS)), rows = [], editing = "", open = P.exam, was = "";
  var $ = function (s) { return document.querySelector(s); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function say(t, bad) { var el = $("#eq-msg"); if (el) { el.textContent = t || ""; el.classList.toggle("is-bad", !!bad); } }
  function client() { return B && B.client ? B.client() : null; }
  var F = ["level", "subject", "question", "correct", "wrong1", "wrong2", "wrong3", "explanation"];
  function merge(list) {
    Object.keys(base).forEach(function (l) { window.EXAMS[l].subjects = JSON.parse(JSON.stringify(base[l].subjects)); });
    list.forEach(function (r) {
      var E = window.EXAMS[r.level]; if (!E || !r.published) return;
      var name = Object.keys(E.subjects).filter(function (s) { return s.toLowerCase() === String(r.subject).toLowerCase(); })[0] || r.subject;
      if (!Object.prototype.hasOwnProperty.call(E.subjects, name)) E.subjects[name] = [];
      E.subjects[name].push([r.question, r.correct, r.wrong1, r.wrong2, r.wrong3, r.explanation]);
    });
  }
  /* last downloaded questions keep working with no internet */
  try { merge(JSON.parse(localStorage.getItem("hub-questions") || "[]")); } catch (e) {}
  function problem(v) {
    if (!base[v.level]) return "Choose NPSE, BECE or WASSCE.";
    if (F.some(function (k) { return !v[k]; })) return "Fill in every box.";
    var o = [v.correct, v.wrong1, v.wrong2, v.wrong3].map(function (x) { return x.toLowerCase(); });
    if (o.some(function (x, i) { return o.indexOf(x) !== i; })) return "The four answers must all be different.";
    return "";
  }
  function list() {
    var box = $("#eq-list"); if (!box) return;
    var hidden = rows.filter(function (r) { return !r.published; }).length;
    $("#eq-count").textContent = rows.length + " added by you, " + hidden + " hidden";
    box.innerHTML = rows.map(function (r) {
      return '<article class="x-card"><p class="x-note">' + esc(r.level + " \u00b7 " + r.subject) + (r.published ? "" : " \u00b7 hidden") + "</p><p><b>" + esc(r.question) + "</b></p><p>\u2713 " + esc(r.correct) + "<br>\u2717 " + [r.wrong1, r.wrong2, r.wrong3].map(esc).join("<br>\u2717 ") + "</p><p><small>" + esc(r.explanation) + '</small></p><div class="st-bar"><button type="button" class="btn btn--sm" data-pub="' + r.id + '">' + (r.published ? "Hide" : "Publish") + '</button><button type="button" class="btn btn--ghost btn--sm" data-edit="' + r.id + '">Edit</button><button type="button" class="btn btn--ghost btn--sm" data-rm="' + r.id + '">Delete</button></div></article>';
    }).join("");
  }
  function load() {
    var c = client(); if (!c) return;
    c.from("exam_questions").select("*").order("created_at", { ascending: false }).then(function (r) {
      if (r.error) { if (B.isAdmin()) say("Run questions.sql in Supabase to switch this on.", true); return; }
      rows = r.data || []; merge(rows);
      try { localStorage.setItem("hub-questions", JSON.stringify(rows.filter(function (x) { return x.published; }))); } catch (e) {}
      list();
      /* redraw the subject buttons, but never in the middle of a paper or its answers */
      if (document.body.getAttribute("data-page") === "exam" && !$(".ex-run") && !$(".qz-score")) open();
    }).catch(function () {});
  }
  function done(r) { if (r.error) throw new Error(/duplicate/i.test(r.error.message) ? "One of these questions is already saved." : r.error.message); load(); }
  function fail(e) { say(e.message, true); }
  function reset() { editing = ""; ["question", "correct", "wrong1", "wrong2", "wrong3", "explanation"].forEach(function (k) { $("#eq-" + k).value = ""; }); $("#eq-submit").textContent = "Save question"; }
  function wire() {
    var panel = $("#eq-admin"); if (!panel) return;
    var admin = !!(B && B.isAdmin && B.isAdmin()); panel.hidden = !admin; if (!admin) return;
    $("#eq-form").onsubmit = function (e) {
      e.preventDefault(); var c = client(); if (!c) return;
      var v = {}; F.forEach(function (k) { v[k] = $("#eq-" + k).value.trim(); }); v.published = $("#eq-published").checked;
      var bad = problem(v); if (bad) return say(bad, true);
      (editing ? c.from("exam_questions").update(v).eq("id", editing) : c.from("exam_questions").insert(v))
        .then(function (r) { done(r); reset(); say("Saved."); }).catch(fail);
    };
    $("#eq-add-many").onclick = function () {
      var c = client(); if (!c) return;
      var level = $("#eq-level").value, subject = $("#eq-subject").value.trim(), out = [];
      var lines = $("#eq-many").value.split("\n").map(function (l) { return l.trim(); }).filter(Boolean);
      if (!subject) return say("Type the subject at the top first.", true);
      if (!lines.length) return say("Paste at least one line.", true);
      for (var i = 0; i < lines.length; i++) {
        var p = lines[i].split("|").map(function (x) { return x.trim(); });
        var v = { level: level, subject: subject, question: p[0], correct: p[1], wrong1: p[2], wrong2: p[3], wrong3: p[4], explanation: p[5], published: $("#eq-published").checked };
        var bad = p.length !== 6 ? "Use six parts separated by |" : problem(v);
        if (bad) return say("Line " + (i + 1) + ": " + bad + " Nothing was saved.", true);
        out.push(v);
      }
      c.from("exam_questions").insert(out).then(function (r) { done(r); $("#eq-many").value = ""; say(out.length + " question(s) saved."); }).catch(fail);
    };
    $("#eq-list").onclick = function (e) {
      var b = e.target.closest("button"), c = client(); if (!b || !c) return;
      var d = b.dataset, id = d.pub || d.edit || d.rm, q = rows.filter(function (x) { return String(x.id) === id; })[0]; if (!q) return;
      if (d.pub) c.from("exam_questions").update({ published: !q.published }).eq("id", id).then(done).catch(fail);
      if (d.rm && window.confirm("Delete this question?")) c.from("exam_questions").delete().eq("id", id).then(done).catch(fail);
      if (d.edit) { editing = id; F.forEach(function (k) { $("#eq-" + k).value = q[k]; }); $("#eq-published").checked = q.published; $("#eq-submit").textContent = "Save changes"; $("#eq-form").scrollIntoView({ behavior: "smooth" }); }
    };
    list();
  }
  P.exam = function () { open.apply(this, arguments); wire(); load(); };
  if (B && B.onAuth) B.onAuth(function () { var u = B.user(), s = u ? u.id + u.admin : ""; if (s !== was && document.body.getAttribute("data-page") === "exam") { wire(); load(); } was = s; });
  if (document.body.getAttribute("data-page") === "exam") { wire(); load(); }
})();
/* ---------- the PDF letters are downloaded only when a PDF tool is opened ---------- */
(function () {
  "use strict";
  var P = window.HUB && window.HUB.pages, wait = null; if (!P) return;
  function fonts() {
    if (window.PDFFONTS) return Promise.resolve();
    if (!wait) wait = new Promise(function (ok, no) { var s = document.createElement("script"); s.src = window.PDF_FONTS_URL; s.onload = ok; s.onerror = function () { wait = null; s.remove(); no(); }; document.head.appendChild(s); });
    return wait;
  }
  ["planner", "cover", "cv"].forEach(function (name) {
    var run = P[name]; if (!run) return;
    P[name] = function () {
      if (window.PDFFONTS) return run.apply(this, arguments);
      fonts().then(function () { if (document.body.getAttribute("data-page") === name) run(); }).catch(function () { window.alert("This tool needs internet the first time you open it. Please try again."); });
    };
    if (document.body.getAttribute("data-page") === name) P[name]();
  });
})();

;
/* ---------- Ad Maker: turns captions, photos and clips into a vertical video with the site's beat ---------- */
(function () {
  "use strict";
  var H = window.HUB, B = H && H.backend, P = H && H.pages; if (!H || !P) return;
  var W = 720, HT = 1280, SEC = 8 * 60 / 112, SITE = "alfredvandi-stechhub.vercel.app";
  var $ = function (s) { return document.querySelector(s); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var PRESET = [
    ["FEELING STUCK?", "Exams, assignments, applications. Where do you start?"],
    ["MEET ALFRED VANDI'S TECH HUB", "Free tools for students and creators"],
    ["PRACTISE AND UNDERSTAND", "NPSE, BECE and WASSCE questions with explanations"],
    ["YOUR AI TUTOR", "Simple English or Krio. Hints first, then a test"],
    ["STUDY SMARTER", "Study planner, GPA calculator, cover pages and CV builder"],
    ["CHASE OPPORTUNITIES", "Scholarships and internships. No application fee from us"],
    ["CREATE AND CELEBRATE", "Flyer designs and wish videos from your phone"],
    ["LEARN. CREATE. CONNECT.", "Visit today"]
  ];
  var scenes = null, voice = null, job = null, result = null;
  function fresh() { return PRESET.map(function (p) { return { t: p[0], s: p[1], m: null }; }); }
  function load() {
    try { var a = JSON.parse(localStorage.getItem("hub-ad")); if (a && a.length) return a.map(function (x) { return { t: String(x.t || ""), s: String(x.s || ""), m: null }; }); } catch (e) {}
    return fresh();
  }
  function save() { try { localStorage.setItem("hub-ad", JSON.stringify(scenes.map(function (x) { return { t: x.t, s: x.s }; }))); } catch (e) {} }
  function say(t, bad) { var el = $("#ad-msg"); if (el) { el.textContent = t || ""; el.classList.toggle("is-bad", !!bad); } }

  function image(src) { var i = new Image(); i.src = src; return i; }
  var photo = null, logo = null;
  function assets() {
    if (!photo) {
      var src = ""; try { var d = document.createElement("template"); d.innerHTML = JSON.parse(document.getElementById("hub-pages").textContent).home.html; src = d.content.querySelector(".hx-frame img").getAttribute("src"); } catch (e) {}
      photo = image(src);
      var l = document.querySelector(".hx-orbit img") || document.querySelector("header img"); var ls = l ? l.getAttribute("src") : "";
      if (!ls) { try { var t = document.createElement("template"); t.innerHTML = JSON.parse(document.getElementById("hub-pages").textContent).home.html; ls = t.content.querySelector(".hx-orbit img").getAttribute("src"); } catch (e) {} }
      logo = image(ls);
    }
    var wait = [photo, logo].map(function (i) { return i.decode ? i.decode().catch(function () {}) : null; });
    if (document.fonts) wait.push(document.fonts.load('400 80px "HubAnton"').catch(function () {}));
    return Promise.all(wait);
  }

  function size(el) { return el ? [el.videoWidth || el.naturalWidth || 0, el.videoHeight || el.naturalHeight || 0] : [0, 0]; }
  function cover(c, el, x, y, w, h, zoom) {
    var s = size(el); if (!s[0]) return; var k = Math.max(w / s[0], h / s[1]) * (zoom || 1);
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.drawImage(el, x + (w - s[0] * k) / 2, y + (h - s[1] * k) * .35, s[0] * k, s[1] * k); c.restore();
  }
  function wrap(c, text, max) {
    var out = [], line = "";
    String(text).split(/\s+/).filter(Boolean).forEach(function (w) { var t = line ? line + " " + w : w; if (line && c.measureText(t).width > max) { out.push(line); line = w; } else line = t; });
    if (line) out.push(line); return out;
  }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); }
  /* one frame: scene i, t seconds into it */
  function draw(c, i, t) {
    var sc = scenes[i], last = i === scenes.length - 1, p = t / SEC, el = sc.m && sc.m.el;
    var s = size(el), phone = sc.m && !sc.m.video && s[1] / s[0] > 1.7;
    c.fillStyle = "#01050e"; c.fillRect(0, 0, W, HT);
    if (phone) {
      c.globalAlpha = .28; cover(c, el, 0, 0, W, HT, 1.3); c.globalAlpha = 1;
      var ph = 760, pw = ph * s[0] / s[1], px = (W - pw) / 2, py = 120 + (1 - ease(t / .7)) * 90;
      c.fillStyle = "#101826"; c.fillRect(px - 12, py - 12, pw + 24, ph + 24); c.strokeStyle = "#35bdff"; c.lineWidth = 3; c.strokeRect(px - 12, py - 12, pw + 24, ph + 24);
      cover(c, el, px, py, pw, ph, 1);
    } else cover(c, el || photo, 0, 0, W, HT, 1 + .09 * p);
    var g = c.createLinearGradient(0, 0, 0, HT); g.addColorStop(0, "rgba(1,5,14,.35)"); g.addColorStop(.45, "rgba(1,5,14," + (phone ? .1 : .25) + ")"); g.addColorStop(.72, "rgba(1,5,14,.85)"); g.addColorStop(1, "rgba(1,5,14,.97)");
    c.fillStyle = g; c.fillRect(0, 0, W, HT);
    c.textAlign = "center"; c.textBaseline = "alphabetic";
    var fs = phone ? 76 : 112, lines;
    do { c.font = "400 " + fs + 'px "HubAnton", Impact, sans-serif'; lines = wrap(c, sc.t.toUpperCase(), 640); fs -= 4; }
    while (fs > 36 && (lines.length > (phone ? 2 : 4) || lines.some(function (l) { return c.measureText(l).width > 650; })));
    var lh = (fs + 4) * 1.14, sub; c.font = "700 34px Inter, system-ui, sans-serif"; sub = wrap(c, sc.s, 620).slice(0, 3);
    var y = (last ? 960 : 1130) - sub.length * 46 - (lines.length - 1) * lh - 34;
    lines.forEach(function (l, n) {
      var a = ease((t - n * .14) / .55); c.globalAlpha = a; c.font = "400 " + (fs + 4) + 'px "HubAnton", Impact, sans-serif';
      c.fillStyle = n % 2 ? "#5cf20a" : "#fff"; c.shadowColor = "rgba(0,0,0,.7)"; c.shadowBlur = 18;
      c.fillText(l, W / 2 + (n % 2 ? 1 : -1) * (1 - a) * 420, y + n * lh);
    });
    c.globalAlpha = ease((t - .6) / .5); c.fillStyle = "#fff"; c.font = "700 34px Inter, system-ui, sans-serif";
    sub.forEach(function (l, n) { c.fillText(l, W / 2, y + (lines.length - 1) * lh + 64 + n * 46); });
    c.shadowBlur = 0; c.globalAlpha = 1;
    if (size(logo)[0]) {
      var r = last ? 92 : 46, cx = last ? W / 2 : W - 72, cy = last ? 1070 : 72, flip = last ? 1 : Math.max(.08, Math.abs(Math.cos(Math.min(1, t / 1.2) * Math.PI)));
      c.save(); c.translate(cx, cy); c.scale(flip, 1); c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = "#000"; c.fill(); c.clip(); c.drawImage(logo, -r, -r, r * 2, r * 2); c.restore();
    }
    if (last) { c.fillStyle = "#35bdff"; c.font = "700 32px Inter, system-ui, sans-serif"; c.fillText(($("#ad-link") && $("#ad-link").value) || SITE, W / 2, 1215); }
    c.fillStyle = "#5cf20a"; c.fillRect(0, HT - 8, W * (i + p) / scenes.length, 8);
  }

  function stop(msg) {
    var j = job; if (!j) return; job = null; clearInterval(j.timer);
    if (j.rec && j.rec.state !== "inactive") { j.cancel = !j.done; j.rec.stop(); }
    scenes.forEach(function (s) { if (s.m && s.m.video) s.m.el.pause(); });
    if (j.voice) j.voice.pause();
    setTimeout(function () { j.ac.close(); }, 300);
    if (j.lock) j.lock.release().catch(function () {});
    buttons(false); if (msg) say(msg, true);
  }
  function buttons(busy) { if ($("#ad-play")) { $("#ad-play").disabled = busy; $("#ad-make").disabled = busy; $("#ad-stop").hidden = !busy; } }
  function mime() {
    if (!window.MediaRecorder) return null;
    return ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1,mp4a", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"].filter(function (m) { return MediaRecorder.isTypeSupported(m); })[0] || null;
  }
  function run(record) {
    var cv = $("#ad-canvas"), AC = window.AudioContext || window.webkitAudioContext; if (job || !cv || !AC || !window.HubBeat) return;
    if (!scenes.some(function (s) { return s.t.trim(); })) return say("Add at least one headline first.", true);
    var type = mime(); if (record && (!type || !cv.captureStream)) return say("This browser cannot record video. Open the site in Chrome.", true);
    if (window.HubBeat.stop) HubBeat.stop();
    var ac = new AC(); if (ac.resume) ac.resume();
    var j = job = { ac: ac, cancel: false }; buttons(true); say(record ? "Making your video. Keep this screen open." : "Playing preview.");
    var clips = scenes.filter(function (s) { return s.m && s.m.video; });
    /* phones only let a clip play later if it was started by this tap */
    clips.forEach(function (s) { var v = s.m.el; v.muted = true; var q = v.play(); if (q) q.then(function () { if (!v.dataset.live) v.pause(); }).catch(function () {}); });
    var player = null; if (voice) { player = j.voice = new Audio(voice); ac.createMediaElementSource(player).connect(j.mix = ac.createGain()); }
    assets().then(function () {
      if (job !== j) return;
      var out = ac.createGain(), music = ac.createGain(), sink = record ? ac.createMediaStreamDestination() : null;
      music.gain.value = player ? .2 : .55; music.connect(out); if (j.mix) j.mix.connect(out);
      out.connect(ac.destination); if (sink) out.connect(sink);
      var c = cv.getContext("2d"), noise = HubBeat.noise(ac), step = 0, start = ac.currentTime + .15, next = start, cur = -1, total = scenes.length * SEC, chunks = [];
      draw(c, 0, 0);
      if (record) {
        var stream = cv.captureStream(30); sink.stream.getAudioTracks().forEach(function (tr) { stream.addTrack(tr); });
        j.rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 4000000 });
        j.rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
        j.rec.onstop = function () { if (!j.cancel && chunks.length) finish(new Blob(chunks, { type: type.split(";")[0] })); };
        j.rec.start(500);
        if (navigator.wakeLock) navigator.wakeLock.request("screen").then(function (l) { j.lock = l; }).catch(function () {});
      }
      if (player) player.play().catch(function () { say("The voice recording could not be played.", true); });
      j.timer = setInterval(function () {
        if (!cv.isConnected) return stop();
        while (next < ac.currentTime + .2 && next < start + total) { HubBeat.play(ac, music, noise, step++, next); next += HubBeat.step; }
        var now = Math.max(0, ac.currentTime - start);
        if (now >= total) { j.done = true; stop(); if (!record) say("Preview finished."); return; }
        var i = Math.floor(now / SEC);
        if (i !== cur) {
          if (cur >= 0 && scenes[cur].m && scenes[cur].m.video) scenes[cur].m.el.pause();
          cur = i; var m = scenes[i].m; if (m && m.video) { m.el.dataset.live = "1"; m.el.loop = true; m.el.currentTime = 0; m.el.play().catch(function () {}); }
        }
        draw(c, i, now - i * SEC);
      }, 1000 / 30);
    }).catch(function () { stop("Something went wrong. Please try again."); });
  }
  function finish(blob) {
    var ext = blob.type.indexOf("mp4") > -1 ? "mp4" : "webm"; if (result) URL.revokeObjectURL(result.url);
    result = { blob: blob, url: URL.createObjectURL(blob), name: "Tech_Hub_Ad." + ext };
    var box = $("#ad-result"); if (!box) return;
    box.hidden = false; $("#ad-video").src = result.url; $("#ad-save").href = result.url; $("#ad-save").download = result.name;
    var file = window.File ? new File([blob], result.name, { type: blob.type }) : null, share = $("#ad-share");
    share.hidden = !(file && navigator.canShare && navigator.canShare({ files: [file] }));
    share.onclick = function () { navigator.share({ files: [file], text: "Visit https://" + SITE }).catch(function () {}); };
    say(ext === "mp4" ? "Your video is ready below." : "Your video is ready. It is a .webm file: if WhatsApp refuses it, convert it in CapCut.");
    box.scrollIntoView({ behavior: "smooth" });
  }

  function list() {
    var box = $("#ad-scenes"); if (!box) return;
    box.innerHTML = scenes.map(function (s, i) {
      return '<article class="x-card" data-i="' + i + '"><p class="x-note">Scene ' + (i + 1) + (i === scenes.length - 1 ? " (closing, with your logo and link)" : "") + '</p><div class="field"><label for="ad-t' + i + '">Headline</label><input type="text" id="ad-t' + i + '" data-k="t" maxlength="60" value="' + esc(s.t) + '"></div><div class="field"><label for="ad-s' + i + '">Small text</label><input type="text" id="ad-s' + i + '" data-k="s" maxlength="90" value="' + esc(s.s) + '"></div><div class="field"><label for="ad-m' + i + '">Photo, screenshot or video clip</label><input type="file" id="ad-m' + i + '" accept="image/*,video/*"><small>' + (s.m ? "Added: " + esc(s.m.name) : "None yet: your home photo is used") + '</small></div><div class="st-bar"><button type="button" class="btn btn--ghost btn--sm" data-up' + (i ? "" : " disabled") + '>Move up</button><button type="button" class="btn btn--ghost btn--sm" data-del' + (scenes.length > 1 ? "" : " disabled") + ">Remove</button></div></article>";
    }).join("");
    $("#ad-length").textContent = scenes.length + " scenes, about " + Math.round(scenes.length * SEC) + " seconds";
    still(0);
  }
  function still(i) { var cv = $("#ad-canvas"); if (!cv || job) return; assets().then(function () { if (!job && scenes[i]) draw(cv.getContext("2d"), i, SEC * .7); }); }
  function media(i, file) {
    if (!file) return; var url = URL.createObjectURL(file), video = /^video\//.test(file.type), el;
    var done = function () { if (!scenes[i]) return; scenes[i].m = { el: el, video: video, name: file.name, url: url }; list(); still(i); };
    if (video) { el = document.createElement("video"); el.muted = true; el.playsInline = true; el.preload = "auto"; el.onloadeddata = done; }
    else { el = new Image(); el.onload = done; }
    el.onerror = function () { say("That file could not be opened.", true); }; el.src = url; if (video) el.load();
  }
  function wire() {
    var panel = $("#ad-tool"); if (!panel) return;
    var admin = !!(B && B.isAdmin && B.isAdmin()); panel.hidden = !admin; $("#ad-locked").hidden = admin; if (!admin) return;
    if (!scenes) scenes = load();
    var box = $("#ad-scenes");
    box.oninput = function (e) { var k = e.target.dataset.k; if (!k) return; var i = +e.target.closest("article").dataset.i; scenes[i][k] = e.target.value; save(); still(i); };
    box.onchange = function (e) { if (e.target.type === "file") media(+e.target.closest("article").dataset.i, e.target.files[0]); };
    box.onclick = function (e) {
      var b = e.target.closest("button"); if (!b || job) return; var i = +b.closest("article").dataset.i;
      if (b.hasAttribute("data-up") && i) scenes.splice(i - 1, 0, scenes.splice(i, 1)[0]);
      if (b.hasAttribute("data-del") && scenes.length > 1) scenes.splice(i, 1);
      save(); list();
    };
    $("#ad-add").onclick = function () { if (job || scenes.length >= 15) return; scenes.splice(scenes.length - 1, 0, { t: "NEW SCENE", s: "", m: null }); save(); list(); };
    $("#ad-reset").onclick = function () { if (!job && window.confirm("Put back the Tech Hub scenes? Your text and files here will be cleared.")) { scenes = fresh(); save(); list(); } };
    $("#ad-voice").onchange = function () { var f = this.files[0]; if (voice) URL.revokeObjectURL(voice); voice = f ? URL.createObjectURL(f) : null; };
    $("#ad-link").oninput = function () { still(scenes.length - 1); };
    $("#ad-play").onclick = function () { run(false); };
    $("#ad-make").onclick = function () { run(true); };
    $("#ad-stop").onclick = function () { stop("Stopped."); };
    voice = null; list(); buttons(false);
  }
  P.ads = wire;
  window.addEventListener("hashchange", function () { stop(); });
  document.addEventListener("visibilitychange", function () { if (document.hidden && job) stop("Stopped because you left the screen. Tap the button again and stay on this page."); });
  if (B && B.onAuth) B.onAuth(function () { var el = $("#ad-tool"); if (el && el.hidden && B.isAdmin()) wire(); });
  if (document.body.getAttribute("data-page") === "ads") wire();
})();
