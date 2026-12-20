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
  B.user = function () { return state.user ? { id: state.user.id, email: state.user.email, name: state.user.name, admin: state.admin } : null; };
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
  function initSupabase() {
    return (window.supabase ? Promise.resolve() : loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js")).then(function () {
      sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true } });
      sb.auth.onAuthStateChange(function (_ev, session) { setSbUser(session && session.user).then(emit); });
      return sb.auth.getSession().then(function (r) { return setSbUser(r.data && r.data.session && r.data.session.user); });
    });
  }
  function setSbUser(u) {
    if (!u) { state.user = null; state.admin = false; return Promise.resolve(); }
    state.user = { id: u.id, email: u.email, name: (u.user_metadata && u.user_metadata.full_name) || u.email.split("@")[0] };
    return sb.rpc("is_admin").then(function (r) { state.admin = r.data === true; }, function () { state.admin = false; });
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
